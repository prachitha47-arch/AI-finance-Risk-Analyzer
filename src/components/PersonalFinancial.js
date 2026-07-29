import React, { useState, useEffect } from "react";

import axios from "axios";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip
} from "recharts";

function PersonalFinancial() {

  const [salary, setSalary] = useState("");
  const [savings, setSavings] = useState("");
  const [food, setFood] = useState("");
  const [travel, setTravel] = useState("");
  const [shopping, setShopping] = useState("");

  const [expenses, setExpenses] = useState([]);
  const [prediction, setPrediction] = useState("");

  const [email, setEmail] = useState("");

  /* FETCH EXPENSES */

  useEffect(() => {

    fetchExpenses();

  }, []);

  const fetchExpenses = async () => {

    try {

      const response = await axios.get(
        "http://127.0.0.1:5000/expenses"
      );

      setExpenses(response.data);

    } catch (error) {

      console.log(error);

    }
  };

  /* SAVE EXPENSES */

  const handleSubmit = async () => {

    const data = {

      user_email: email,

      salary,

      savings,

      food,

      travel,

      shopping
    };

    try {

      const response = await axios.post(
  "http://127.0.0.1:5000/add-expense",
  data
);

setPrediction(response.data.prediction);

alert("✅ Expenses Saved Successfully");

fetchExpenses();

    } catch (error) {

      console.log(error);

    }
  };

  /* TOTAL EXPENSE */

  const totalExpense =
    expenses.reduce(
      (total, item) =>
        total +
        Number(item.food) +
        Number(item.travel) +
        Number(item.shopping),
      0
    );

  /* CHART DATA */

  const chartData = [

    {
      name: "Food",
      value: expenses.reduce(
        (total, item) =>
          total + Number(item.food),
        0
      )
    },

    {
      name: "Travel",
      value: expenses.reduce(
        (total, item) =>
          total + Number(item.travel),
        0
      )
    },

    {
      name: "Shopping",
      value: expenses.reduce(
        (total, item) =>
          total + Number(item.shopping),
        0
      )
    }

  ];

  return (

    <div
  style={{
  width: "100%",
  padding: "15px",
  marginBottom: "20px",
  borderRadius: "12px",
  border: "none",
  fontSize: "18px",
  backgroundColor: "lightblue",
}}
>

      <h2
  style={{
    fontSize: "45px",
    fontWeight: "bold",
    marginBottom: "30px",
    textAlign: "center",
    textShadow: "2px 2px 10px rgba(0,0,0,0.4)"
  }}
>
  Personal Finance Dashboard
</h2>
    <input
  type="email"
  placeholder="Enter Email"
  style={{
    width: "70%",
    padding: "15px",
    marginBottom: "20px",
    borderRadius: "12px",
    border: "none",
    fontSize: "18px",
    backgroundColor: "rgba(255,255,255,0.9)"
  }}
  onChange={(e) => setEmail(e.target.value)}
/>

      <input
        type="number"
        placeholder="Salary"
        className="form-control mb-3"
        onChange={(e) => setSalary(e.target.value)}
      />

      <input
        type="number"
        placeholder="Savings"
        className="form-control mb-3"
        onChange={(e) => setSavings(e.target.value)}
      />

      <input
        type="number"
        placeholder="Food Expense"
        className="form-control mb-3"
        onChange={(e) => setFood(e.target.value)}
      />

      <input
        type="number"
        placeholder="Travel Expense"
        className="form-control mb-3"
        onChange={(e) => setTravel(e.target.value)}
      />

      <input
        type="number"
        placeholder="Shopping Expense"
        className="form-control mb-3"
        onChange={(e) => setShopping(e.target.value)}
      />

      <button
  onClick={handleSubmit}
  style={{
    padding: "15px 35px",
    border: "none",
    borderRadius: "15px",
    background:
      "linear-gradient(135deg, #22c55e, #16a34a)",
    color: "white",
    fontSize: "20px",
    fontWeight: "bold",
    cursor: "pointer",
    boxShadow: "0px 6px 18px rgba(0,0,0,0.35)"
  }}
>
  💾 Save Expenses
</button>

      {/* TOTAL EXPENSE */}

      <h3 className="mt-4">

        Total Expense:
        ₹{totalExpense}

      </h3>
      <h2
  style={{
    color:
      prediction === "High"
        ? "red"
        : prediction === "Medium"
        ? "orange"
        : "green",
    marginTop: "20px"
  }}
>
  AI Risk Prediction: {prediction}
</h2>

      {/* CHART + TABLE */}

      <div
        style={{
          display: "flex",
          gap: "40px",
          marginTop: "40px",
          alignItems: "flex-start",
          flexWrap: "wrap"
        }}
      >

        {/* PIE CHART */}

        <div>

          <h3>Expense Chart</h3>

          <PieChart width={400} height={400}>

            <Pie
              data={chartData}
              dataKey="value"
              nameKey="name"
              outerRadius={120}
              label
            >

              {
                chartData.map((entry, index) => (

                  <Cell
                    key={index}
                    fill={
                      [
                        "#2563eb",
                        "#16a34a",
                        "#dc2626"
                      ][index % 3]
                    }
                  />
                ))
              }

            </Pie>

            <Tooltip />

          </PieChart>

        </div>

        {/* TABLE */}

        <div style={{ flex: 1 }}>

          <h3>Saved Expenses</h3>

          <table className="table mt-4">

            <thead>

              <tr>

                <th>Email</th>
                <th>Salary</th>
                <th>Savings</th>
                <th>Food</th>
                <th>Travel</th>
                <th>Shopping</th>

              </tr>

            </thead>

            <tbody>

              {
                expenses.map((item, index) => (

                  <tr key={index}>

                    <td>{item.user_email}</td>
                    <td>{item.salary}</td>
                    <td>{item.savings}</td>
                    <td>{item.food}</td>
                    <td>{item.travel}</td>
                    <td>{item.shopping}</td>

                  </tr>
                ))
              }

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}

export default PersonalFinancial;