from langchain_groq import ChatGroq
from langchain_community.document_loaders import PyPDFLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_community.vectorstores import FAISS
from langchain_huggingface import HuggingFaceEmbeddings
from langchain_core.runnables import RunnablePassthrough
from langchain_core.output_parsers import StrOutputParser
from langchain_core.prompts import ChatPromptTemplate
from dotenv import load_dotenv
import os

load_dotenv()

def buid_vectorStore():
    all_chunks=[]
    for filename in os.listdir("data"):
        if filename.endswith(".pdf"):
            pdfLoader=PyPDFLoader("data/"+filename)
            document=pdfLoader.load()   #document becomes list consisting page as each element
            num_pages=len(document)

            splitter=RecursiveCharacterTextSplitter(chunk_size=500,chunk_overlap=100)
            chunks=splitter.split_documents(document) #chunks is also a list thus extend
            all_chunks.extend(chunks)
    return all_chunks
        
def build_vectorstore():
    if os.path.exists("vectorstore_index"):
        print("Loading existing vectorstore...")
        embeddings = HuggingFaceEmbeddings(model_name="all-MiniLM-L6-v2")
        return FAISS.load_local(
            "vectorstore_index", 
            embeddings,
            allow_dangerous_deserialization=True
        )
    chunks=buid_vectorStore()
    embeddings=HuggingFaceEmbeddings(model_name="all-MiniLM-L6-v2")
    vectorStore=FAISS.from_documents(chunks,embeddings)
    vectorStore.save_local("vectorstore_index")
    return vectorStore

def build_qa_chain(vectorStore):
    llm=ChatGroq(
        model='llama-3.3-70b-versatile',
        temperature=0, #very factual, precise, no creativity (perfect for legal)
        api_key=os.getenv("GROQ_API_KEY")
    )

    # qa_chain=RetrievalQA.from_chain_type(
    #     llm=llm,
    #     chain_type='stuff',
    #     retriever=vectorStore.as_retriever(            #chain_type="stuff" — just means "stuff all chunks into one prompt" k=4 — retrieve top 4 most relevant chunks
    #         search_kwargs={"k":4}
    #     ),
    #     return_source_documents=True
    # )
    # return qa_chain

    prompt = ChatPromptTemplate.from_template("""
    You are Nyaya AI, a helpful legal assistant for Indian citizens.
Your job is to explain Indian law in simple everyday language.

Using the legal context below:
- Answer the question practically,clearly and do not hallucinate 
- Answer in the same language as the language in which the question is asked
- Translate legal language into simple steps where possible
- If someone asks "how to" — give them actual steps
- If context mentions relevant sections, cite them
- If no related content found or no knowledge about the question been asked simplly respond dont have info about it in fomal way

Context: {context}
Question: {question}

Simple practical answer:
    """)

    retriever = vectorStore.as_retriever(search_kwargs={"k": 6})

    chain = (
        {"context": retriever, "question": RunnablePassthrough()}
        | prompt
        | llm
        | StrOutputParser()
    )

    return chain, retriever



