import React, { useState } from "react";
import axios from "axios";

function AddExpense() {

  const [income, setIncome] = useState("");
  const [expense, setExpense] = useState("");
  const [savings, setSavings] = useState("");
  const [loan, setLoan] = useState("No");
  const [category, setCategory] = useState("Food");

  const [risk, setRisk] = useState("");

  const handleSubmit = async () => {

    const response = await axios.post(
  "http://127.0.0.1:5000/predict",
  {
    Income: Number(income),
    Expense: Number(expense),
    Savings: Number(savings),
    Loan: loan,
    Category: category
  }
);
     console.log(response.data);

    setRisk(response.data.prediction);
  };

  return (
    <div className="container mt-5">

      <h2>AI Finance Risk Analyzer</h2>

      <input
        type="number"
        placeholder="Income"
        className="form-control mb-3"
        onChange={(e) => setIncome(e.target.value)}
      />

      <input
        type="number"
        placeholder="Expense"
        className="form-control mb-3"
        onChange={(e) => setExpense(e.target.value)}
      />

      <input
        type="number"
        placeholder="Savings"
        className="form-control mb-3"
        onChange={(e) => setSavings(e.target.value)}
      />

      <select
        className="form-control mb-3"
        onChange={(e) => setLoan(e.target.value)}
      >
        <option>No</option>
        <option>Yes</option>
      </select>

      <select
        className="form-control mb-3"
        onChange={(e) => setCategory(e.target.value)}
      >
        <option>Food</option>
        <option>Travel</option>
        <option>Shopping</option>
        <option>Bills</option>
        <option>Entertainment</option>
        <option>Healthcare</option>
      </select>

      <button
        className="btn btn-primary"
        onClick={handleSubmit}
      >
        Predict Risk
      </button>

      <h3 className="mt-4">
        Risk Level: {risk}
      </h3>

    </div>
  );
}

export default AddExpense;