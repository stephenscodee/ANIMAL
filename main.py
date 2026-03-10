from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import joblib
import os
import numpy as np

app = FastAPI()

# Enable CORS for frontend integration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load model
model_path = os.path.join(os.path.dirname(__file__), "..", "model", "model.joblib")
if not os.path.exists(model_path):
    # Try local path if called from api dir
    model_path = os.path.join("..", "model", "model.joblib")

if os.path.exists(model_path):
    model = joblib.load(model_path)
    print(f"Model loaded from {model_path}")
else:
    model = None
    print("Warning: Model not found. Predictions will not work.")

class PredictRequest(BaseModel):
    answers: list[int]

@app.get("/")
def read_root():
    return {"message": "Animal Personality AI API is running"}

@app.post("/predict")
def predict_animal(request: PredictRequest):
    if model is None:
        raise HTTPException(status_code=500, detail="Model not loaded")
    
    if len(request.answers) != 12:
        raise HTTPException(status_code=400, detail="Expected 12 answers")
    
    try:
        # Convert answers to numpy array and reshape for prediction
        prediction = model.predict([request.answers])
        return {"animal": prediction[0]}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
