export default function PredictionCard({ current, target, deadline }) {
  const remaining = target - current;
  const totalDays = (new Date(deadline) - new Date()) / (1000 * 60 * 60 * 24);

  const dailyNeed =
    remaining > 0 ? (remaining / totalDays).toFixed(2) : 0;

  const onTrack = remaining <= 0 ? true : dailyNeed <= 500; // custom rule

  return (
    <div className={`prediction-card ${onTrack ? "good" : "bad"}`}>
      {remaining <= 0 ? (
        <p>🎉 Goal Achieved!</p>
      ) : (
        <>
          <p>Remaining: ₹{remaining}</p>
          <p>Required per day: ₹{dailyNeed}</p>
          <p>Status: {onTrack ? "On Track" : "Behind"}</p>
        </>
      )}
    </div>
  );
}
