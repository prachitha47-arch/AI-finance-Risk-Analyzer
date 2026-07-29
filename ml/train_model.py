import pandas as pd
from sklearn.preprocessing import LabelEncoder
from sklearn.ensemble import RandomForestClassifier
import pickle

# LOAD DATASET

data = pd.read_excel("dataset.xlsx")

# ENCODE VALUES

loan_encoder = LabelEncoder()
category_encoder = LabelEncoder()
risk_encoder = LabelEncoder()

data["Loan"] = loan_encoder.fit_transform(data["Loan"])
data["Category"] = category_encoder.fit_transform(data["Category"])
data["Risk"] = risk_encoder.fit_transform(data["Risk"])

# FEATURES

X = data[[
    "Income",
    "Expense",
    "Savings",
    "Loan",
    "Category"
]]

# TARGET

y = data["Risk"]

# TRAIN MODEL

model = RandomForestClassifier()

model.fit(X, y)

# SAVE MODEL

pickle.dump(model, open("model.pkl", "wb"))

pickle.dump(loan_encoder, open("loan_encoder.pkl", "wb"))

pickle.dump(category_encoder, open("category_encoder.pkl", "wb"))

pickle.dump(risk_encoder, open("risk_encoder.pkl", "wb"))

print("Model Trained Successfully")