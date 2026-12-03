const assert = require("node:assert/strict");
const test = require("node:test");
const { blocksLastAdminDemotion } = require("../functions/admin-account-policy");

test("blocks demoting the only Admin", () => {
  assert.equal(blocksLastAdminDemotion("admin", "user", 1), true);
});

test("allows demotion when another Admin remains", () => {
  assert.equal(blocksLastAdminDemotion("admin", "user", 2), false);
});

test("does not block role changes that preserve or add an Admin", () => {
  assert.equal(blocksLastAdminDemotion("admin", "admin", 1), false);
  assert.equal(blocksLastAdminDemotion("user", "admin", 1), false);
});
