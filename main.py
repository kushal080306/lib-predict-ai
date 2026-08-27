# Optional FastAPI backend
# Install: pip install fastapi uvicorn
# Run: uvicorn main:app --reload

from fastapi import FastAPI
from pydantic import BaseModel
from typing import List

app = FastAPI(title="LibPredict AI API")

class Book(BaseModel):
    title: str
    copies: int
    borrow: int
    prev: int

@app.get("/")
def root():
    return {"status": "LibPredict API ready"}

@app.post("/predict")
def predict(book: Book):
    trend = book.borrow / max(book.prev, 1)
    predicted = round(book.borrow * trend * 1.10)
    needed = max(0, (predicted + 9)//10 - book.copies)
    level = "High" if predicted > book.copies*12 else ("Medium" if predicted > book.copies*7 else "Low")
    return {"predicted_demand": predicted, "demand_level": level, "additional_copies": needed}
