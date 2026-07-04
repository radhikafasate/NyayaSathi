from fastapi import FastAPI
from pydantic import BaseModel
from rag import build_vectorstore,build_qa_chain

class QuestionRequest(BaseModel):
    question: str

app=FastAPI()
vectorStore=build_vectorstore()
qa_chain,retriever=build_qa_chain(vectorStore)

@app.get("/")
def root():
    return {"status":"Nyaya AI is running"}

@app.post('/ask')
def ask_question(body: QuestionRequest):
    answer = qa_chain.invoke(body.question)
    docs = retriever.invoke(body.question)
    sources=[]
    for doc in docs:
        source={
            "file":doc.metadata.get("source","Legal Document"),
            "page": doc.metadata.get("page", 0) + 1
        }
        if source not in sources:
            sources.append(source)
    return {"answer":answer,"sources":sources[:2]}

