from fastapi import FastAPI

app = FastAPI()

@app.get("/")
def home():
    return {
        "message": "SmartStudy AI está funcionando!"
    }