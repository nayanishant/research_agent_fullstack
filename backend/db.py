import os   
from pymongo import MongoClient
from dotenv import load_dotenv

load_dotenv()

MONGO_URI = os.getenv("MONGO_DB_URI")

if not MONGO_URI:
    raise ValueError("MONGO_DB_URI not found in environment variables")

client = MongoClient(MONGO_URI)
db = client["research_agent"]

def get_collection(name: str):
    return db[name]

def check_connection():
    try:
        client.server_info()
        print("✅ MongoDB connected")
    except Exception as e:
        print("❌ MongoDB connection failed:", e)