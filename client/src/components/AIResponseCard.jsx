export default function AIResponseCard({ response }) {
  if (!response) return null;

  return (
    <div className="card p-3 mt-3">
      <h5>AI Insights Summary</h5>
      <pre style={{ whiteSpace: "pre-wrap" }}>{response}</pre>
    </div>
  );
}
