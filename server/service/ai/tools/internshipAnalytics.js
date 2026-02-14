const Internship = require("../../../models/Internship");

async function getInternshipAnalytics({ year, branch, semester }) {
  const match = {};

  if (year) {
    match.startingDate = {
      $gte: new Date(`${year}-01-01`),
      $lte: new Date(`${year}-12-31`),
    };
  }

  if (branch && branch !== "All") match.branch = branch;
  if (semester && semester !== "All") match.semester = semester;

  const internships = await Internship.find(match);

  return {
    totalInternships: internships.length,
    paidInternships: internships.filter(i => i.package > 0).length,
    unpaidInternships: internships.filter(i => !i.package || i.package === 0).length,
    byBranch: internships.reduce((acc, i) => {
      acc[i.branch] = (acc[i.branch] || 0) + 1;
      return acc;
    }, {}),
    bySemester: internships.reduce((acc, i) => {
      acc[i.semester] = (acc[i.semester] || 0) + 1;
      return acc;
    }, {}),
  };
}

module.exports = { getInternshipAnalytics };
