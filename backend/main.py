from flask import Flask, request, jsonify
from flask_cors import CORS
from datetime import datetime
from pydantic import ValidationError
from dotenv import load_dotenv
import os

from db import get_collection, check_connection
from models.user_schema import UserSchema
from models.chats_schema import ChatsSchema, ChatItem

import requests

load_dotenv()

PORT = os.getenv("PORT")

app = Flask(__name__)
CORS(app)

users_collection = get_collection("users")
chats_collection = get_collection("chats")

check_connection()


@app.errorhandler(400)
def bad_request(e):
    return jsonify({"error": "Bad request", "details": str(e)}), 400


@app.errorhandler(404)
def not_found(e):
    return jsonify({"error": "Resource not found", "details": str(e)}), 404


@app.errorhandler(405)
def method_not_allowed(e):
    return jsonify({"error": "Method not allowed"}), 405


@app.errorhandler(500)
def internal_error(e):
    return jsonify({"error": "Internal server error", "details": str(e)}), 500


def require_json_fields(data, *fields):
    if data is None:
        return "Request body must be JSON"
    missing = [f for f in fields if not data.get(f)]
    return f"Missing required fields: {', '.join(missing)}" if missing else None


@app.route("/user", methods=["POST"])
def create_or_get_user():
    try:
        data = request.json
        error = require_json_fields(data, "email", "name")
        if error:
            return jsonify({"error": error}), 400

        email = data["email"]
        name = data["name"]

        existing = users_collection.find_one({"email": email}, {"_id": 0})
        if existing:
            return jsonify({"message": "User exists", "user": existing}), 200

        new_user = UserSchema(email=email, name=name)
        users_collection.insert_one(new_user.dict())
        return jsonify({"message": "User created"}), 201

    except ValidationError as e:
        return jsonify({"error": "Validation failed", "details": e.errors()}), 422
    except Exception as e:
        return jsonify({"error": "Internal server error", "details": str(e)}), 500


@app.route("/chat/session", methods=["POST"])
def create_chat_session():
    try:
        data = request.json
        error = require_json_fields(data, "user_id", "query")
        if error:
            return jsonify({"error": error}), 400

        user_id = data["user_id"]
        query = data["query"]
        search_type = data.get("search_type")
        mode = data.get("mode")

        if not search_type:
            if mode == "deep":
                search_type = "Deep Research"
            elif mode == "quick":
                search_type = "Quick Research"
            else:
                search_type = "Quick Research"

        # Verify the user exists and check limits
        user = users_collection.find_one({"email": user_id})
        if not user:
            return jsonify({"error": f"User '{user_id}' not found"}), 404

        now = datetime.utcnow()

        # Only enforce limits for Deep Research, Quick Research is unlimited
        if search_type == "Deep Research":
            # Ensure last_reset_at exists (for existing users)
            last_reset = user.get("last_reset_at", user.get("created_at", now))

            # Check if 24 hours have passed since last reset
            if (now - last_reset).total_seconds() >= 86400:
                # Reset the count for the new 24h window
                usage_today = 1
                last_reset_at = now
            else:
                usage_today = user.get("usage_today", 0)
                daily_limit = user.get("daily_limit", 2)

                if usage_today >= daily_limit:
                    return (
                        jsonify(
                            {
                                "error": "Daily search limit reached",
                                "details": f"You have reached your limit of {daily_limit} Deep Research credits per 24 hours. Please try again later.",
                            }
                        ),
                        403,
                    )

                usage_today += 1
                last_reset_at = last_reset

            # Update user usage and reset time for Deep Research
            users_collection.update_one(
                {"email": user_id},
                {
                    "$set": {
                        "usage_today": usage_today,
                        "last_reset_at": last_reset_at,
                        "updated_at": now,
                    }
                },
            )
        else:
            # Quick Research - no limit checks, just update the timestamp
            users_collection.update_one(
                {"email": user_id},
                {"$set": {"updated_at": now}},
            )

        resp = requests.post(
            "https://agent.nayanishant.in/workflow/start",
            json={"question": query, "search_type": search_type},
        )
        # resp = requests.post(
        #     "http://localhost:8000/workflow/start",
        #     json={"question": query, "search_type": search_type},
        # )
        session_id = resp.json()["workflow_id"]
        print(session_id)
        session = ChatsSchema(
            uuid=session_id,
            user_id=user_id,
            first_user_query=query,
            chats=[ChatItem(user_query=query, answer="")],
        )

        chats_collection.insert_one(session.dict())
        return jsonify({"message": "Session created", "session_id": session.uuid}), 201

    except ValidationError as e:
        return jsonify({"error": "Validation failed", "details": e.errors()}), 422
    except Exception as e:
        return jsonify({"error": "Internal server error", "details": str(e)}), 500


@app.route("/chat", methods=["POST"])
def add_chat():
    try:
        data = request.json
        error = require_json_fields(data, "session_id", "query", "answer")
        if error:
            return jsonify({"error": error}), 400

        session_id = data["session_id"]
        query = data["query"]
        answer = data["answer"]

        chat = ChatItem(user_query=query, answer=answer)

        result = chats_collection.update_one(
            {"uuid": session_id},
            {
                "$push": {"chats": {"$each": [chat.dict()]}},
                "$set": {"updated_at": datetime.utcnow()},
            },
        )

        if result.matched_count == 0:
            return jsonify({"error": f"Session '{session_id}' not found"}), 404

        return jsonify({"message": "Chat added", "session_id": session_id}), 200

    except ValidationError as e:
        return jsonify({"error": "Validation failed", "details": e.errors()}), 422
    except Exception as e:
        return jsonify({"error": "Internal server error", "details": str(e)}), 500


@app.route("/chat/<session_id>", methods=["GET"])
def get_chat(session_id):
    try:
        chat = chats_collection.find_one({"uuid": session_id}, {"_id": 0})
        if not chat:
            return jsonify({"error": f"Session '{session_id}' not found"}), 404
        return jsonify(chat), 200
    except Exception as e:
        return jsonify({"error": "Internal server error", "details": str(e)}), 500


@app.route("/chats/<user_id>", methods=["GET"])
def get_user_chats(user_id):
    try:
        chats = list(
            chats_collection.find(
                {"user_id": user_id},
                {"_id": 0, "uuid": 1, "first_user_query": 1, "created_at": 1},
            ).sort("created_at", -1)
        )
        return jsonify(chats), 200
    except Exception as e:
        return jsonify({"error": "Internal server error", "details": str(e)}), 500


@app.route("/chat/session/<session_id>", methods=["PUT"])
def update_chat_session(session_id):
    try:
        data = request.json
        answer = data.get("answer", "")
        sources = data.get("sources", [])

        result = chats_collection.update_one(
            {"uuid": session_id},
            {
                # We update the *first* chat item's answer as it was initialized empty.
                "$set": {
                    "chats.0.answer": answer,
                    "sources": sources,
                    "updated_at": datetime.utcnow(),
                }
            },
        )

        if result.matched_count == 0:
            return jsonify({"error": f"Session '{session_id}' not found"}), 404

        return jsonify({"message": "Session updated successfully"}), 200

    except Exception as e:
        return jsonify({"error": "Internal server error", "details": str(e)}), 500


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=PORT or 5000, debug=True)
