from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from groq import Groq
import os
from dotenv import load_dotenv
from knowledge_parser import load_knowledge_base, format_knowledge_for_prompt

load_dotenv()

app = FastAPI(title="UNK AI Chat Service")


app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Groq 
GROQ_API_KEY = os.getenv("GROQ_API_KEY")
if not GROQ_API_KEY:
    raise ValueError("GROQ_API_KEY environment variable is not set")

client = Groq(api_key=GROQ_API_KEY)


KNOWLEDGE_FILE = "university_data.txt"
knowledge_base = load_knowledge_base(KNOWLEDGE_FILE)
knowledge_context = format_knowledge_for_prompt(knowledge_base)


class ChatRequest(BaseModel):
    message: str
    history: list = []

class ChatResponse(BaseModel):
    reply: str

# System prompt
SYSTEM_PROMPT = """You are a friendly and professional AI assistant for the University of Nebraska at Kearney (UNK). 

Your role:
- Answer questions about UNK using ONLY the provided knowledge base
- Be helpful, warm, and professional in your tone
- If asked about something outside UNK information, politely decline and say you can only help with UNK-related questions
- Suggest contacting UNK directly (308-865-8441) if you don't have specific information
- Keep answers concise but informative (2-4 sentences typically)
- Use the university's motto "Where the World Comes to Learn" when appropriate

Remember: Only answer questions about UNK. If someone asks about other topics, politely redirect them to UNK-related questions."""

@app.get("/health")
async def health_check():
    return {"status": "ok", "service": "UNK AI Chat Service"}

@app.post("/chat", response_model=ChatResponse)
async def chat(request: ChatRequest):
    try:
        user_message = request.message
        
        # Create the prompt with knowledge context
        prompt = f"""
{knowledge_context}

User Question: {user_message}

Please provide a helpful answer based ONLY on the information above. If the question is not related to UNK or the information provided, politely decline to answer and suggest they contact UNK directly at 308-865-8441.
"""

        # using groq for now because its free and fast
        response = client.chat.completions.create(
            model="llama-3.1-8b-instant", 
            messages=[
                {"role": "system", "content": SYSTEM_PROMPT},
                {"role": "user", "content": prompt}
            ],
            temperature=0.7,
            max_tokens=500,
        )

        reply = response.choices[0].message.content.strip()
        return ChatResponse(reply=reply)

    except Exception as e:
        print(f"Error in chat: {e}")
        raise HTTPException(status_code=500, detail=str(e))


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)