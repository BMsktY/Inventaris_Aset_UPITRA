function blocksLastAdminDemotion(currentRole, nextRole, adminCount) {
  return currentRole === "admin" && nextRole !== "admin" && adminCount <= 1;
}

module.exports = { blocksLastAdminDemotion };
