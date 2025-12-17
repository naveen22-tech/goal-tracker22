import { useState } from "react";
import ProgressChart from "./ProgressChart";
import PredictionCard from "./PredictionCard";

export default function GoalDetails({ goal, goBack }) {
  const [amount, setAmount] = useState("");

  async function addContribution() {
    if (!amount || amount <= 0) return;

    await fetch(`http://localhost:5000/goals/${goal._id}/contribute`, {
      method: "POST",
      body: JSON.stringify({ amount: Number(amount) }),
      headers: { "Content-Type": "application/json" }
    });

    setAmount("");
    window.location.reload();
  }

  return (
    <div className="details-container">
      <button onClick={goBack} className="back-btn">
        ← Back
      </button>

      <h1 className="details-title">{goal.title}</h1>

      <div className="details-info">
        <p><strong>Category:</strong> {goal.category}</p>
        <p>
          <strong>Target Amount:</strong> ₹{goal.targetAmount}
        </p>
        <p>
          <strong>Current Saved:</strong> ₹{goal.currentAmount}
        </p>
        <p>
          <strong>Deadline:</strong> 
          {new Date(goal.deadline).toLocaleDateString("en-IN")}
        </p>
      </div>

      <PredictionCard
        current={goal.currentAmount}
        target={goal.targetAmount}
        deadline={goal.deadline}
      />

      <div className="contribution-form">
        <input
          type="number"
          placeholder="Add contribution"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <button onClick={addContribution}>+ Add</button>
      </div>

      <h2>Contribution History</h2>

      <ul className="contribution-list">
        {goal.contributions.length === 0 && <p>No contributions yet.</p>}

        {goal.contributions.map((c, i) => (
          <li key={i} className="contribution-item">
            <span>₹{c.amount}</span>
            <span>{new Date(c.date).toLocaleDateString("en-IN")}</span>
          </li>
        ))}
      </ul>

      <ProgressChart contributions={goal.contributions} />
    </div>
  );
}
