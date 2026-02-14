export default function AIQueryBox({ query, setQuery, onSubmit }) {
  return (
    <div className="card p-3 mb-3">
      <h5>Ask AI about Internship Data</h5>
      <textarea
        className="form-control mb-2"
        rows="3"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="e.g., Compare internship trends for CSE and CSBS in 2025"
      />
      <button className="btn btn-primary" onClick={onSubmit}>
        Get Insights
      </button>
    </div>
  );
}
