import { useState } from "react";

export default function GoalForm({ createGoal }) {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Emergency Fund");
  const [targetAmount, setTargetAmount] = useState("");
  const [deadline, setDeadline] = useState("");

  function submit(e) {
    e.preventDefault();

    createGoal({
      title,
      category,
      targetAmount,
      deadline,
      currentAmount: 0,
      contributions: []
    });

    setTitle("");
    setTargetAmount("");
    setDeadline("");
  }

  return (
    <form onSubmit={submit} className="card form-card">
      <h2>Create Goal</h2>

      <input placeholder="Goal name" value={title} onChange={(e) => setTitle(e.target.value)} />

      <select onChange={(e) => setCategory(e.target.value)}>
        <option>Emergency Fund</option>
        <option>Vacation</option>
        <option>Education</option>
        <option>Investment</option>
      </select>

      <input type="number" placeholder="Target Amount" value={targetAmount}
        onChange={(e) => setTargetAmount(e.target.value)} />

      <input type="date" value={deadline} onChange={(e) => setDeadline(e.target.value)} />

      <button>Add Goal</button>
    </form>
  );
}
