from flask import Flask, request, jsonify
from flask_cors import CORS
from pymongo import MongoClient

app = Flask(__name__)
CORS(app)

# MongoDB Connection
client = MongoClient("mongodb://localhost:27017/")
db = client["alumni_db"]
users_collection = db["users"]

# Home route
@app.route("/")
def home():
    return "Backend running 🚀"


# 🔹 REGISTER API
@app.route("/register", methods=["POST"])
def register():
    try:
        data = request.get_json()

        name = data.get("name")
        email = data.get("email")
        password = data.get("password")
        role = data.get("role")

        # Check if user already exists
        if users_collection.find_one({"email": email}):
            return jsonify({
                "status": "error",
                "message": "User already exists"
            })

        # Insert into DB
        users_collection.insert_one({
            "name": name,
            "email": email,
            "password": password,
            "role": role
        })

        return jsonify({
            "status": "success",
            "message": f"{role.capitalize()} registered successfully"
        })

    except Exception as e:
        print("Error:", e)
        return jsonify({
            "status": "error",
            "message": "Registration failed"
        })


# 🔹 LOGIN API
@app.route("/login", methods=["POST"])
def login():
    try:
        data = request.get_json()

        email = data.get("email")
        password = data.get("password")

        user = users_collection.find_one({
            "email": email,
            "password": password
        })

        if user:
            return jsonify({
                "status": "success",
                "message": f"Welcome {user['name']} ({user['role']})"
            })

        return jsonify({
            "status": "error",
            "message": "Invalid email or password"
        })

    except Exception as e:
        print("Error:", e)
        return jsonify({
            "status": "error",
            "message": "Server error"
        })


if __name__ == "__main__":
    app.run(debug=True)