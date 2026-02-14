import axios from "axios";

export const askAIInsights = async (payload) => {
  const res = await axios.post("/admin/ai/ask", payload);
  return res.data;
};
