// Deactivated and unverified accounts are refused on every signed-in route. No database needed:
// the real routers and middleware run, only the account lookup is stubbed.
process.env.JWT_SECRET = "test-only-secret";
const { test, before, after, afterEach, mock } = require("node:test");
const assert = require("node:assert");
const express = require("express");
const bcrypt = require("bcryptjs");

const Client = require("../models/Client");
const Contractor = require("../models/Contractor");
const { signToken } = require("../utils/token");

const ID = "507f1f77bcf86cd799439011";
const PASSWORD = "Test-only-1!";
let server;
let base;

before(async () => {
  const app = express();
  app.use(express.json());
  app.use("/api/auth/client", require("../routes/Auth/clientAuthRoutes"));
  app.use("/api/projects", require("../routes/projectRoutes"));
  app.use("/api/contracts", require("../routes/contractRoutes"));
  app.use("/api/chats", require("../routes/chatRoutes"));
  app.use("/api/disputes", require("../routes/disputeRoutes"));
  app.use("/api/reviews", require("../routes/reviewRoutes"));
  app.use("/api/notifications", require("../routes/notificationRoutes"));
  app.get("/api/probe", require("../middleware/authMiddleWare").protect, (req, res) => res.json({ ok: true }));
  await new Promise((done) => (server = app.listen(0, "127.0.0.1", done)));
  base = `http://127.0.0.1:${server.address().port}`;
});
after(() => server.close());
afterEach(() => mock.restoreAll());

const account = (Model, state) => new Model({ _id: ID, name: "Test", email: "test@example.com", phone: "0790000000", ...state });
const signedInAs = (Model, state) => mock.method(Model, "findById", () => ({ select: async () => account(Model, state) }));

async function call(method, path, role) {
  const r = await fetch(base + path, { method, headers: { Authorization: `Bearer ${signToken(ID, role)}` } });
  return { status: r.status, body: await r.json() };
}

const ROUTES = [
  ["POST", "/api/projects"],
  ["GET", "/api/projects/my"],
  ["GET", "/api/projects/open"],
  ["POST", "/api/projects/plan/analyze"],
  ["POST", `/api/projects/${ID}/offers`],
  ["GET", "/api/contracts"],
  ["GET", "/api/chats"],
  ["POST", "/api/disputes"],
  ["GET", `/api/reviews/contractor/${ID}`],
  ["GET", "/api/notifications"],
];

for (const [role, Model] of [["client", Client], ["contractor", Contractor]]) {
  test(`deactivated ${role} is refused everywhere`, async () => {
    signedInAs(Model, { emailVerified: true, isActive: false });
    for (const [method, path] of ROUTES) {
      const r = await call(method, path, role);
      assert.deepStrictEqual([path, r.status, r.body.message], [path, 403, "Account is inactive"]);
    }
  });

  test(`unverified ${role} is refused everywhere`, async () => {
    signedInAs(Model, { emailVerified: false, isActive: false });
    for (const [method, path] of ROUTES) {
      const r = await call(method, path, role);
      assert.deepStrictEqual([path, r.status, r.body.message], [path, 403, "Please verify your email first"]);
    }
  });

  test(`active ${role} still gets in`, async () => {
    signedInAs(Model, { emailVerified: true, isActive: true });
    assert.strictEqual((await call("GET", "/api/probe", role)).status, 200);
  });
}

test("client login: refused when deactivated, allowed when active", async () => {
  const password = await bcrypt.hash(PASSWORD, 4);
  const login = async (isActive) => {
    mock.restoreAll();
    mock.method(Client, "findOne", async () => account(Client, { password, emailVerified: true, isActive }));
    const r = await fetch(`${base}/api/auth/client/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: "test@example.com", password: PASSWORD }),
    });
    return { status: r.status, body: await r.json() };
  };
  const off = await login(false);
  assert.strictEqual(off.status, 403);
  assert.strictEqual(off.body.token, undefined);
  const on = await login(true);
  assert.strictEqual(on.status, 200);
  assert.ok(on.body.token);
});
