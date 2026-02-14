const Feedback = require("../../../models/Feedback");

async function getFeedbackAnalytics() {
  const feedbacks = await Feedback.find({});

  if (feedbacks.length === 0) {
    return { feedbackCount: 0, message: "No feedback data available." };
  }

  return {
    feedbackCount: feedbacks.length,
    sampleComments: feedbacks.slice(0, 5).map(f => f.overallExperience),
  };
}

module.exports = { getFeedbackAnalytics };
