
from flask import Flask, jsonify, request

from flask_cors import CORS

import pandas as pd

import pickle

app = Flask(__name__)

CORS(app)

import os

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
PROJECT_DIR = os.path.abspath(os.path.join(BASE_DIR, "..", ".."))
ML_DIR = os.path.join(PROJECT_DIR, "ml")

# LOAD EXCEL DATASET
data = pd.read_excel(os.path.join(ML_DIR, "dataset.xlsx"))

# LOAD ML FILES
model = pickle.load(open(os.path.join(ML_DIR, "model.pkl"), "rb"))

loan_encoder = pickle.load(open(os.path.join(ML_DIR, "loan_encoder.pkl"), "rb"))

category_encoder = pickle.load(open(os.path.join(ML_DIR, "category_encoder.pkl"), "rb"))

risk_encoder = pickle.load(open(os.path.join(ML_DIR, "risk_encoder.pkl"), "rb"))

# HOME ROUTE

@app.route("/")

def home():

    return "Flask Backend Running"

# USERS API

@app.route("/users")

def get_users():

    return jsonify(
        data.to_dict(orient="records")
    )

# AI PREDICTION API

@app.route("/predict", methods=["POST"])

def predict():

    user = request.json

    loan = loan_encoder.transform(
        [user["Loan"]]
    )[0]

    category = category_encoder.transform(
        [user["Category"]]
    )[0]

    prediction = model.predict([[

        user["Income"],
        user["Expense"],
        user["Savings"],
        loan,
        category

    ]])

    risk = risk_encoder.inverse_transform(
        prediction
    )[0]

    return jsonify({
        "prediction": risk
    })
   # ---------------- EXPENSES API ---------------- #

expenses = []

@app.route("/add-expense", methods=["POST"])
def add_expense():

    data = request.json

    # Save expense
    expenses.append(data)

    # Calculate expense
    expense = (
        float(data["food"]) +
        float(data["travel"]) +
        float(data["shopping"])
    )

    income = float(data["salary"])
    savings = float(data["savings"])

    # Simple AI Risk Logic
    if expense > income * 0.8:
        risk = "High"
    elif expense > income * 0.5:
        risk = "Medium"
    else:
        risk = "Low"

    return jsonify({
        "message": "Expense Saved Successfully",
        "prediction": risk
    })


@app.route("/expenses", methods=["GET"])
def get_expenses():

    return jsonify(expenses)
    # REGISTER API

registered_users = []

@app.route("/register", methods=["POST"])
def register():

    user = request.json

    if not user.get("email") or not user.get("password"):
        return jsonify({
            "message": "Email and Password required"
        }), 400

    registered_users.append(user)

    return jsonify({
        "message": "Registration Successful"
    })

if __name__ == "__main__":

    app.run(debug=True)

