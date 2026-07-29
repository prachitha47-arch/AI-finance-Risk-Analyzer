
import React, { useState, useEffect } from "react";

import { FaUser, FaLock } from "react-icons/fa";

import axios from "axios";

import Register from "./pages/Register";

import PersonalFinancial from "./components/PersonalFinancial";

import {
  BrowserRouter,
  Routes,
  Route,
  useNavigate
} from "react-router-dom";

import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  LineChart,
  Line
} from "recharts";

/* LOGIN PAGE */

function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const handleLogin = () => {

    if (email && password) {

      navigate("/dashboard");

    } else {

      alert("Enter Email and Password");

    }
  };

  return (

    <div
      style={{
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        background:
          "linear-gradient(135deg, #0f172a, #1d4ed8, #3b82f6)"
      }}
    >

      {/* TITLE */}

      <h1
        style={{
          color: "white",
          fontSize: "75px",
          fontWeight: "900",
          letterSpacing: "3px",
          textTransform: "uppercase",
          textShadow: "3px 3px 12px rgba(0,0,0,0.4)",
          marginBottom: "40px"
        }}
      >
        AI Finance Risk Analyzer
      </h1>

      {/* LOGIN BOX */}

      <div
        style={{
          width: "650px",
          padding: "30px",
          borderRadius: "25px",
          background: "rgba(255,255,255,0.12)",
          backdropFilter: "blur(15px)",
          boxShadow: "0px 8px 32px rgba(0,0,0,0.35)",
          border: "1px solid rgba(255,255,255,0.2)"
        }}
      >

        {/* LOGIN HEADING */}

        <h3
          style={{
            textAlign: "center",
            color: "darkwhite",
            fontSize: "54px",
            fontWeight: "bold",
            marginBottom: "45px"
          }}
        >
          User Login
        </h3>

        {/* EMAIL */}

        {/* EMAIL */}

<div
  style={{
    display: "flex",
    alignItems: "center",
    height: "60px",
    borderRadius: "32px",
    marginBottom: "25px",
    border: "none",
    paddingLeft: "20px",
    paddingRight: "20px",
    backgroundColor: "#eff6ff"
  }}
>
  <FaUser
    style={{
      color: "#1d4ed8",
      fontSize: "22px",
      marginRight: "12px"
    }}
  />

  <input
    type="email"
    placeholder="Enter Email"
    style={{
      border: "none",
      outline: "none",
      background: "transparent",
      width: "100%",
      fontSize: "24px"
    }}
    onChange={(e) => setEmail(e.target.value)}
  />
</div>

        

        {/* PASSWORD */}

<div
  style={{
    display: "flex",
    alignItems: "center",
    height: "60px",
    borderRadius: "32px",
    marginBottom: "35px",
    backgroundColor: "#eff6ff",
    paddingLeft: "20px",
    paddingRight: "20px"
  }}
>
  <FaLock
    style={{
      color: "#1d4ed8",
      fontSize: "22px",
      marginRight: "12px"
    }}
  />

  <input
    type="password"
    placeholder="Enter Password"
    style={{
      border: "none",
      outline: "none",
      backgroundColor: "transparent",
      width: "100%",
      fontSize: "24px"
    }}
    onChange={(e) => setPassword(e.target.value)}
  />
</div>

        {/* LOGIN BUTTON */}

        <button
          style={{
            width: "50%",
            padding: "15px",
            border: "none",
            borderRadius: "12px",
            background:
              "linear-gradient(90deg, #2563eb, #1d4ed8)",
            color: "white",
            fontSize: "22px",
            fontWeight: "bold",
            cursor: "pointer"
          }}
          onClick={handleLogin}
        >
          Login
        </button>

      <br />
      <div
  style={{
    display: "flex",
    alignItems: "center",
    margin: "20px 0"
  }}
>
  <hr style={{ flex: 1, border: "1px solid white" }} />

  <span
    style={{
      color: "white",
      margin: "0 15px",
      fontSize: "18px",
      fontWeight: "bold"
    }}
  >
    OR
  </span>

  <hr style={{ flex: 1, border: "1px solid white" }} />
</div>

<button
  style={{
    width: "90%",
    padding: "15px",
     marginTop: "20px",
    border: "none",
    borderRadius: "12px",
    background:
     "linear-gradient(90deg, #2563eb, #1d4ed8)",
    color: "white",
    fontSize: "20px",
    fontWeight: "bold",
    cursor: "pointer"
  }}
  onClick={() => navigate("/register")}
>
  Register
</button>
      </div>

    </div>

    
  );
}

/* DASHBOARD */

function Dashboard() {

const navigate = useNavigate();

  const [users, setUsers] = useState([]);

  const [selectedUser, setSelectedUser] = useState(null);

  const [prediction, setPrediction] = useState("");

  useEffect(() => {

    fetchUsers();

  }, []);

  /* FETCH USERS */

  const fetchUsers = async () => {

    const response = await axios.get(
      "http://127.0.0.1:5000/users"
    );

    setUsers(response.data);

    setSelectedUser(response.data[0]);

    predictRisk(response.data[0]);
  };

  /* AI PREDICTION */

  const predictRisk = async (user) => {

    const response = await axios.post(
      "http://127.0.0.1:5000/predict",
      {
        Income: user.Income,
        Expense: user.Expense,
        Savings: user.Savings,
        Loan: user.Loan,
        Category: user.Category
      }
    );

    setPrediction(response.data.prediction);
  };

  /* FILTER DATA */

  const filteredUsers = users.filter(
    (user) => user.Name === selectedUser?.Name
  );

  /* PIE CHART */

  const pieData = filteredUsers.map((user) => ({
    name: user.Category,
    value: user.Expense
  }));

  /* BAR CHART */

  const barData = filteredUsers.map((user) => ({
    name: user.Category,
    expense: user.Expense
  }));

  /* LINE CHART */

  const lineData = filteredUsers.map((user) => ({
    name: user.Category,
    risk:
      user.Risk === "High"
        ? 90
        : user.Risk === "Medium"
        ? 60
        : 30
  }));

  return (

    <div
      style={{
        backgroundColor: "#eff6ff",
        minHeight: "100vh"
      }}
    >

      {/* DASHBOARD TITLE */}

      <div
  style={{
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "20px"
  }}
>

  <h1
    style={{
      color: "#1d4ed8",
      fontWeight: "bold"
    }}
  >
    AI Finance Dashboard
  </h1>

  <button
    onClick={() => navigate("/")}
    style={{
      padding: "10px 20px",
      border: "none",
      borderRadius: "10px",
      backgroundColor: "#2563eb",
      color: "white",
      fontSize: "16px",
      fontWeight: "bold",
      cursor: "pointer"
    }}
  >
    Logout
  </button>

</div>

      <div style={{ display: "flex" }}>

        {/* LEFT SIDE */}

        <div
          style={{
            width: "25%",
            padding: "20px",
            backgroundColor: "#dbeafe",
            minHeight: "100vh"
          }}
        >

          <h2 style={{ color: "#1e3a8a" }}>
            People List
          </h2>

          {
            [...new Map(users.map(
              user => [user.Name, user]
            )).values()]
            .map((user, index) => (

              <div
                key={index}
                onClick={() => {

                  setSelectedUser(user);

                  predictRisk(user);

                }}
                style={{
                  backgroundColor: "white",
                  padding: "15px",
                  marginTop: "15px",
                  borderRadius: "10px",
                  cursor: "pointer",
                  boxShadow:
                    "0px 0px 10px lightgray"
                }}
              >

                <h4>{user.Name}</h4>

              </div>
            ))
          }

        </div>

        {/* RIGHT SIDE */}

        <div
          style={{
            width: "75%",
            padding: "30px"
          }}
        >

          {/* USER DETAILS */}

          {
            selectedUser && (

              <div
                style={{
                  backgroundColor: "white",
                  padding: "20px",
                  borderRadius: "15px",
                  boxShadow:
                    "0px 0px 10px lightgray"
                }}
              >

                <h2 style={{ color: "#1d4ed8" }}>
                  {selectedUser.Name}
                </h2>

                <p>
                  <strong>Income:</strong>
                  ₹{selectedUser.Income}
                </p>

                <p>
                  <strong>Expense:</strong>
                  ₹{selectedUser.Expense}
                </p>

                <p>
                  <strong>Savings:</strong>
                  ₹{selectedUser.Savings}
                </p>

                <p>
                  <strong>Loan:</strong>
                  {selectedUser.Loan}
                </p>

                <p>
                  <strong>Dataset Risk:</strong>
                  {selectedUser.Risk}
                </p>

                <h3
                  style={{
                    color:
                      prediction === "High"
                        ? "red"
                        : prediction === "Medium"
                        ? "orange"
                        : "green"
                  }}
                >
                  AI Prediction: {prediction}
                </h3>

              </div>
            )
          }

          {/* CHART SECTION */}

          <div
            style={{
              display: "flex",
              justifyContent: "space-around",
              marginTop: "40px",
              flexWrap: "wrap"
            }}
          >

            {/* PIE CHART */}

            <div
              style={{
                backgroundColor: "white",
                padding: "20px",
                borderRadius: "15px",
                boxShadow:
                  "0px 0px 10px lightgray"
              }}
            >

              <h3
                style={{
                  textAlign: "center",
                  color: "#1d4ed8"
                }}
              >
                Expense Categories
              </h3>

              <PieChart width={350} height={350}>

                <Pie
                  data={pieData}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={120}
                  label
                >

                  {pieData.map((entry, index) => (

                    <Cell
                      key={index}
                      fill={
                        [
                          "#2563eb",
                          "#3b82f6",
                          "#60a5fa",
                          "#93c5fd",
                          "#1e40af"
                        ][index % 5]
                      }
                    />
                  ))}

                </Pie>

                <Tooltip />

              </PieChart>

            </div>

            {/* BAR CHART */}

            <div
              style={{
                backgroundColor: "white",
                padding: "20px",
                borderRadius: "15px",
                boxShadow:
                  "0px 0px 10px lightgray"
              }}
            >

              <h3
                style={{
                  textAlign: "center",
                  color: "#1d4ed8"
                }}
              >
                Expenses
              </h3>

              <BarChart
                width={350}
                height={300}
                data={barData}
              >

                <XAxis dataKey="name" />

                <YAxis />

                <Tooltip />

                <Bar
                  dataKey="expense"
                  fill="#2563eb"
                />

              </BarChart>

            </div>

          </div>

          {/* LINE GRAPH */}

          <div
            style={{
              backgroundColor: "white",
              padding: "20px",
              marginTop: "50px",
              borderRadius: "15px",
              boxShadow:
                "0px 0px 10px lightgray"
            }}
          >

            <h3
              style={{
                textAlign: "center",
                color: "#1d4ed8"
              }}
            >
              AI Risk Prediction Graph
            </h3>

            <LineChart
              width={900}
              height={350}
              data={lineData}
            >

              <XAxis dataKey="name" />

              <YAxis />

              <Tooltip />

              <Line
                type="monotone"
                dataKey="risk"
                stroke="#2563eb"
                strokeWidth={4}
              />

            </LineChart>

          </div>

        </div>

      </div>

    </div>
  );
}

/* APP */

function App() {

  return (

    <BrowserRouter>

      <Routes>

         <Route
    path="/login"
    element={<Login />}
  />

       
       <Route
   path="/"
  element={<PersonalFinancial />}
/>
       <Route
  path="/register"
  element={<Register />}
/>
        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;

