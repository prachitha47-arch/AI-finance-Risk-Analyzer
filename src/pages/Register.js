import React, { useState } from "react";

import axios from "axios";

import { useNavigate } from "react-router-dom";

import { FaUser, FaLock } from "react-icons/fa";

function Register() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const handleRegister = async () => {

    try {

      const response = await axios.post(
         "http://127.0.0.1:5000/register",
        {
          email,
          password
        }
      );

      alert(response.data.message);

      navigate("/");

    } catch (error) {

      alert("Registration Failed");
    }
  };

  return (

    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background:
          "linear-gradient(135deg, #0f172a, #1d4ed8, #3b82f6)"
      }}
    >

      <div
        style={{
          width: "500px",
          padding: "50px",
          borderRadius: "25px",
          background: "rgba(255,255,255,0.12)",
          backdropFilter: "blur(15px)"
        }}
      >

        <h1
          style={{
            textAlign: "center",
            color: "white",
            marginBottom: "40px"
          }}
        >
          Register
        </h1>

        {/* EMAIL */}

        <div
          style={{
            display: "flex",
            alignItems: "center",
            height: "60px",
            borderRadius: "32px",
            marginBottom: "25px",
            paddingLeft: "20px",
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
              fontSize: "20px"
            }}
            onChange={(e) =>
              setEmail(e.target.value)
            }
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
            paddingLeft: "20px",
            backgroundColor: "#eff6ff"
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
              background: "transparent",
              width: "100%",
              fontSize: "20px"
            }}
            onChange={(e) =>
              setPassword(e.target.value)
            }
          />

        </div>

        {/* REGISTER BUTTON */}

        <button
          onClick={handleRegister}
          style={{
            width: "100%",
            padding: "15px",
            border: "none",
            borderRadius: "12px",
            background:
              "linear-gradient(90deg, #2563eb, #1d4ed8)",
            color: "white",
            fontSize: "20px",
            fontWeight: "bold",
            cursor: "pointer"
          }}
        >
          Register
        </button>

      </div>

    </div>
  );
}

export default Register;