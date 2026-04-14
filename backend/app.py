from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)   # React connect ke liye important

# Dummy users (database ki jagah)
users = [
    {"email": "test@gmail.com", "password": "1234"},
    {"email": "admin@gmail.com", "password": "admin123"}
]

# Home route (test ke liye)
@app.route("/")
def home():
    return "Backend running 🚀"

# Login API
@app.route("/login", methods=["POST"])
def login():
    try:
        data = request.get_json()

        if not data:
            return jsonify({
                "status": "error",
                "message": "No data received"
            })

        email = data.get("email")
        password = data.get("password")

        print("Received:", email, password)  # 👈 debug

        # Check user
        for user in users:
            if user["email"] == email and user["password"] == password:
                return jsonify({
                    "status": "success",
                    "message": "Login successful"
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