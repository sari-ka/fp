import { useState } from "react";
import { askAIInsights } from "../services/adminAI.service";
import AIQueryBox from "../components/AIQueryBox";
import AIResponseCard from "../components/AIResponseCard";

export default function AdminAIInsights() {
  const [query, setQuery] = useState("");
  const [response, setResponse] = useState("");
  const [context, setContext] = useState({
    year: "All",
    branch: "All",
    semester: "All",
  });

  const handleAsk = async () => {
    const res = await askAIInsights({ query, context });
    setResponse(res.response);
  };

  return (
    <div className="container mt-4">
      <h3>🤖 Internship AI Insights</h3>

      {/* Context selectors */}
      <div className="row mb-3">
        <div className="col">
          <select className="form-control" onChange={e => setContext({ ...context, year: e.target.value })}>
            <option>All</option>
            <option>2024</option>
            <option>2025</option>
          </select>
        </div>
        <div className="col">
          <select className="form-control" onChange={e => setContext({ ...context, branch: e.target.value })}>
            <option>All</option>
            <option>CSE</option>
            <option>CSBS</option>
          </select>
        </div>
        <div className="col">
          <select className="form-control" onChange={e => setContext({ ...context, semester: e.target.value })}>
            <option>All</option>
            <option>III-I</option>
            <option>IV-I</option>
          </select>
        </div>
      </div>

      <AIQueryBox query={query} setQuery={setQuery} onSubmit={handleAsk} />
      <AIResponseCard response={response} />
    </div>
  );
}
