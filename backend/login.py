from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# Dummy user data (database ki jagah)
users = [
    {"email": "test@gmail.com", "password": "1234"},
    {"email": "admin@gmail.com", "password": "admin123"}
]

@app.route("/login", methods=["POST"])
def login():
    data = request.get_json()

    email = data.get("email")
    password = data.get("password")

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


if __name__ == "__main__":
    app.run(debug=True)