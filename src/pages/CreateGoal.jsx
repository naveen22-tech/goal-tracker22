import { useNavigate } from "react-router-dom";
import GoalForm from "../components/GoalForm";

export default function CreateGoal() {
  const navigate = useNavigate();

  async function handleCreate(goalData) {
    await fetch("http://localhost:5000/goals", {
      method: "POST",
      body: JSON.stringify(goalData),
      headers: { "Content-Type": "application/json" }
    });

    navigate("/dashboard");
  }

  return (
    <div className="page-container">
      <h1>Create New Financial Goal</h1>

      <GoalForm createGoal={handleCreate} />

      <button className="back-btn" onClick={() => navigate("/dashboard")}>
        ← Back
      </button>
    </div>
  );
}
