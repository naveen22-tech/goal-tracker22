import { useState } from "react";
import ProgressChart from "./ProgressChart";
import PredictionCard from "./PredictionCard";

export default function GoalList({ goals }) {
  const [selectedGoal, setSelectedGoal] = useState(null);
  const [amount, setAmount] = useState("");

  async function contribute(id) {
    if (!amount || amount <= 0) return;

    await fetch(`http://localhost:5000/goals/${id}/contribute`, {
      method: "POST",
      body: JSON.stringify({ amount: Number(amount) }),
      headers: { "Content-Type": "application/json" }
    });

    setAmount("");
    window.location.reload();
  }

  return (
    <div className="goals-box">
      <h2>Your Goals</h2>

      {goals.length === 0 && <p>No goals created yet.</p>}

      <div className="goal-list">
        {goals.map(goal => {
          const percent = Math.min(
            Math.round((goal.currentAmount / goal.targetAmount) * 100),
            100
          );

          return (
            <div key={goal._id} className="goal-card">

              <h3 onClick={() => setSelectedGoal(goal)} className="goal-title">
                {goal.title}
              </h3>

              <p className="goal-category">🏷 {goal.category}</p>

              <p className="goal-amount">
                ₹{goal.currentAmount} / ₹{goal.targetAmount}
              </p>

              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{ width: `${percent}%` }}
                ></div>
              </div>
              <p className="percent">{percent}% Completed</p>

              <div className="contribute-box">
                <input
                  type="number"
                  placeholder="Add Contribution"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                />
                <button onClick={() => contribute(goal._id)}>
                  + Add
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Goal modal */}
      {selectedGoal && (
        <div className="goal-modal">
          <div className="modal-content">
            <button className="close-btn" onClick={() => setSelectedGoal(null)}>
              X
            </button>

            <h2>{selectedGoal.title}</h2>
            <p><strong>Category:</strong> {selectedGoal.category}</p>
            <p><strong>Target:</strong> ₹{selectedGoal.targetAmount}</p>
            <p><strong>Current:</strong> ₹{selectedGoal.currentAmount}</p>
            <p><strong>Deadline:</strong> {new Date(selectedGoal.deadline).toLocaleDateString("en-IN")}</p>

            <PredictionCard
              current={selectedGoal.currentAmount}
              target={selectedGoal.targetAmount}
              deadline={selectedGoal.deadline}
            />

            <ProgressChart contributions={selectedGoal.contributions} />
          </div>
        </div>
      )}
    </div>
  );
}
