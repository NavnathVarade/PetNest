import os
import torch  # Import torch
from dotenv import load_dotenv
from pymongo import MongoClient
from langchain_huggingface import HuggingFaceEmbeddings
from langchain_community.document_loaders import DirectoryLoader, PyPDFLoader
from langchain.text_splitter import RecursiveCharacterTextSplitter
from pinecone import Pinecone, ServerlessSpec
from langchain_pinecone import PineconeVectorStore
from tqdm import tqdm  # For progress bar

# Load environment variables
load_dotenv()

# Load documents
loader = DirectoryLoader('./files', glob='./*.pdf', loader_cls=PyPDFLoader)
documents = loader.load()
print(f"Number of documents loaded: {len(documents)}")

# Split documents into chunks
text_splitter = RecursiveCharacterTextSplitter(chunk_size=500, chunk_overlap=200)
texts = text_splitter.split_documents(documents)
print(f"Number of chunks created: {len(texts)}")

# Initialize Pinecone
pinecone_api_key = os.getenv('PINECONE_API_KEY')
pc = Pinecone(api_key=pinecone_api_key)
index_name = os.getenv('PINCONE_INDEX')
existing_indexes = [index_info["name"] for index_info in pc.list_indexes()]

# Create index if not exists
if index_name not in existing_indexes:
    print("Index doesn't exist, creating index...")
    pc.create_index(
        name=index_name,
        dimension=1024,
        metric="cosine",
        spec=ServerlessSpec(
            cloud="aws",
            region="us-east-1"
        )
    )

index = pc.Index(index_name)

# Create embeddings
print("Creating embeddings...")
embeddings = HuggingFaceEmbeddings(
    model_name="intfloat/multilingual-e5-large",
    model_kwargs={'device': 'cuda' if torch.cuda.is_available() else 'cpu'}
)

vector_store = PineconeVectorStore(index=index, embedding=embeddings)

# Check if the data is already uploaded
print("Checking existing vectors in the index...")
existing_vector_count = index.describe_index_stats()["total_vector_count"]

if existing_vector_count >= len(texts):
    print(f"Data already uploaded. Total vectors in index: {existing_vector_count}")
else:
    print("Uploading data to Pinecone...")
    # Add documents in batches for better performance
    batch_size = 100  # Adjust based on your system's capacity
    for i in tqdm(range(0, len(texts), batch_size), desc="Uploading batches"):
        batch = texts[i:i + batch_size]
        vector_store.add_documents(documents=batch)
    print("Embedding creation complete.")
