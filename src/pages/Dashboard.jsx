import {  useState } from "react";
import GoalForm from "../components/GoalForm";
import GoalList from "../components/GoalList";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const [goals, setGoals] = useState([]);

  async function fetchGoals() {
    const res = await fetch("http://localhost:5000/goals");
    setGoals(await res.json());
  }

  async function createGoal(goal) {
    await fetch("http://localhost:5000/goals", {
      method: "POST",
      body: JSON.stringify(goal),
      headers: { "Content-Type": "application/json" }
    });
    fetchGoals();
  }

 

  return (
    <div className="dashboard-container">
      <h1>Finance Goal Tracker</h1>

      <Link to="/create-goal" className="new-goal-btn">
        + Create Goal
      </Link>

      <GoalList goals={goals} />
      <GoalForm onCreateGoal={createGoal} />
      
    </div>
  );
}