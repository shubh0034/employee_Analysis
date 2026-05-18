export default function AiRecommendation({ employee, result, loading, onGenerate }) {
  return (
    <div className="ai-recommendation-panel">
      {!employee ? (
        <div className="empty-ai-state">
          <p>Select an employee from the list to generate AI recommendations.</p>
        </div>
      ) : (
        <>
          <div className="selected-card">
            <div>
              <h3>{employee.name}</h3>
              <p>{employee.department} · {employee.experience} yrs · Score {employee.performanceScore}%</p>
              <p>{employee.skills.join(', ')}</p>
            </div>
          </div>
          <button className="primary-button" onClick={onGenerate} disabled={loading}>
            {loading ? 'Generating...' : 'Generate AI Recommendation'}
          </button>
        </>
      )}

      {result && (
        <div className="recommendation-result">
          <h4>AI Recommendation</h4>
          {result.promotionRecommendation && <p><strong>Promotion:</strong> {result.promotionRecommendation}</p>}
          {result.trainingSuggestions && <p><strong>Training:</strong> {result.trainingSuggestions}</p>}
          {result.rankingRationale && <p><strong>Ranking:</strong> {result.rankingRationale}</p>}
          {result.performanceFeedback && <p><strong>Feedback:</strong> {result.performanceFeedback}</p>}
          {result.rawResponse && <pre>{result.rawResponse}</pre>}
        </div>
      )}
    </div>
  );
}
