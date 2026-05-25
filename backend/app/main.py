from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv

import os
import google.generativeai as genai

# Carrega variáveis do .env
load_dotenv()

# Obtém API Key
api_key = os.getenv("GEMINI_API_KEY")

# Verifica se chave existe
if not api_key:
    raise ValueError("GEMINI_API_KEY não encontrada")

# Configura Gemini
genai.configure(api_key=api_key)
for model in genai.list_models():
    print(model.name)

# Modelo da IA
model = genai.GenerativeModel("gemini-2.5-flash")

print("Gemini configurado com sucesso")

# Criação da API
app = FastAPI()

# Configuração CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Rota inicial
@app.get("/")
def home():
    return {
        "message": "Backend funcionando"
    }

# Endpoint IA
@app.get("/ask")
def ask_ai(question: str):

    try:

        response = model.generate_content(question)

        return {
            "question": question,
            "answer": response.text
        }

    except Exception as error:

        return {
            "error": str(error)
        }