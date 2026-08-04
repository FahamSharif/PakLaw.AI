from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
from google import genai
import os

load_dotenv()

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

client = genai.Client(
    api_key=os.getenv("GEMINI_API_KEY")
)


@app.get("/")
def home():
    return {
        "message": "PakLaw.AI API is running!",
        "status": "success"
    }


@app.get("/ask")
def ask_ai(question: str):
    response = client.models.generate_content(
        model="gemini-flash-lite-latest",
        contents=question
    )

    return {
        "question": question,
        "answer": response.text
    }
