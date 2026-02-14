const { runAIInsightsAgent } = require("../service/ai/aiInsightsAgent");
const { getInternshipAnalytics } = require("../service/ai/tools/internshipAnalytics");
const { getOrganizationAnalytics } = require("../service/ai/tools/organizationAnalytics");
const { getFeedbackAnalytics } = require("../service/ai/tools/feedbackAnalytics");

exports.askAIInsights = async (req, res) => {
  try {
    const { query, context } = req.body;

    const internshipAnalytics = await getInternshipAnalytics(context);
    const organizationAnalytics = await getOrganizationAnalytics();
    const feedbackAnalytics = await getFeedbackAnalytics();

    const analyticsData = {
      internshipAnalytics,
      organizationAnalytics,
      feedbackAnalytics,
    };

    const aiResponse = await runAIInsightsAgent({
      query,
      context,
      analyticsData,
    });

    res.json({ success: true, response: aiResponse });
  } catch (err) {
    console.error("AI INSIGHTS ERROR:", err);
    res.status(500).json({ success: false, message: "AI processing failed" });
  }
};
