const express = require("express");

const cors = require("cors");

const mysql = require("mysql2");

const app = express();

app.use(cors());

app.use(express.json());

/* MYSQL CONNECTION */

const db = mysql.createConnection({

  host: "localhost",

  user: "root",

  password: "system",

  database: "finance_risk_db"

});

db.connect((err) => {

  if (err) {

    console.log(err);

  } else {

    console.log("MySQL Connected");

  }
});

/* REGISTER API */

app.post("/register", (req, res) => {

  const { email, password } = req.body;

  const sql =
    "INSERT INTO users (email, password) VALUES (?, ?)";

  db.query(
    sql,
    [email, password],
    (err, result) => {

      if (err) {

        console.log(err);

        res.send(err);

      } else {

        res.json({
          message: "Registration Successful"
        });

      }
    }
  );
});

/* LOGIN API */

app.post("/login", (req, res) => {

  const { email, password } = req.body;

  const sql =
    "SELECT * FROM users WHERE email=? AND password=?";

  db.query(
    sql,
    [email, password],
    (err, result) => {

      if (err) {

        console.log(err);

        res.send(err);

      } else {

        if (result.length > 0) {

          res.json({
            message: "Login Successful"
          });

        } else {

          res.json({
            message: "Invalid Email or Password"
          });

        }
      }
    }
  );
});

/* ADD EXPENSE API */

app.post("/add-expense", (req, res) => {

  const {
    user_email,
    salary,
    savings,
    food,
    travel,
    shopping
  } = req.body;

  const sql =
    "INSERT INTO expenses (user_email, salary, savings, food, travel, shopping) VALUES (?, ?, ?, ?, ?, ?)";

  db.query(
    sql,
    [user_email, salary, savings, food, travel, shopping],
    (err, result) => {

      if (err) {

        console.log(err);

        res.send({
          message: "Error saving expenses"
        });

      } else {

        res.send({
          message: "Expenses Saved Successfully"
        });

      }
    }
  );
});
/* GET EXPENSES API */

app.get("/expenses", (req, res) => {

  const sql = "SELECT * FROM expenses";

  db.query(sql, (err, result) => {

    if (err) {

      console.log(err);

      res.send(err);

    } else {

      res.json(result);

    }
  });
});

/* SERVER */

app.listen(5000, () => {

  console.log(
    "Server Running on Port 5000"
  );

});