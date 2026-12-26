const test = require("node:test");
const assert = require("node:assert/strict");
const { isJordanNationalId } = require("../utils/nationalId");

test("accepts national numbers from before and after 2000", () => {
  for (const id of ["2000000000", "9000000000", " 9000000000 "]) assert.equal(isJordanNationalId(id), true, id);
});

test("refuses other numbers", () => {
  for (const id of ["1000000000", "200000000", "90000000000", "9OOOOOOOOO", "", null, 9000000000]) assert.equal(isJordanNationalId(id), false, String(id));
});
