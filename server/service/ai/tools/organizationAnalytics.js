const Internship = require("../../../models/Internship");

async function getOrganizationAnalytics() {
  const internships = await Internship.find({});

  const orgStats = {};

  internships.forEach(i => {
    if (!orgStats[i.organizationName]) {
      orgStats[i.organizationName] = {
        count: 0,
        maxPackage: 0,
      };
    }
    orgStats[i.organizationName].count += 1;
    if (i.package) {
      orgStats[i.organizationName].maxPackage = Math.max(
        orgStats[i.organizationName].maxPackage,
        i.package
      );
    }
  });

  return orgStats;
}

module.exports = { getOrganizationAnalytics };
