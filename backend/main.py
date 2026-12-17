from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI()

# Allow your local React dev server (Vite defaults to port 5173) to call this API
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)

class ExpenseCreate(BaseModel):
    date: str
    item: str
    category: str
    amount: float

@app.get("/api/expenses")
def get_expenses():
    # TODO (Python): Query your Richie SQLite database and return a list of dicts
    return [
        {"id": 1, "date": "2026-12-14", "item": "Trader Joe's", "category": "Groceries", "amount": 64.50}
    ]

@app.post("/api/expenses")
def add_expense(expense: ExpenseCreate):
    # TODO (Python): Insert into SQLite (and trigger your Google Sheets sync if desired)
    return {"status": "logged", "expense": expense}