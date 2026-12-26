const test = require("node:test");
const assert = require("node:assert/strict");
const cloudinary = require("../config/cloudinaryConfig");
cloudinary.config({ cloud_name: "demo", api_key: "test", api_secret: "test" });
const { planImageUrl } = require("../utils/plan_vision");

test("a PDF plan is read as a JPG of its first page", () => {
  const url = planImageUrl({ originalname: "Plan.PDF", filename: "damanah/plans/abc", path: "https://x.test/abc.pdf" });
  assert.match(url, /^https:\/\/res\.cloudinary\.com\/demo\/image\/upload\/s--.+--\/dn_200,pg_1\/c_limit,h_2048,w_2048\/.*damanah\/plans\/abc\.jpg$/);
});

test("an image plan is used as it is", () => {
  const path = "https://x.test/abc.png";
  assert.equal(planImageUrl({ originalname: "plan.png", filename: "abc", path }), path);
});
