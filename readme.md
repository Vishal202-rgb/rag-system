# 📚 RAG PDF Search using Pinecone

A simple **Retrieval-Augmented Generation (RAG)** project built with **Node.js** that reads a PDF (`Node.pdf`), converts its content into vector embeddings, stores them in **Pinecone**, and allows users to search the PDF semantically through the terminal.

## 🚀 Features

* 📄 Reads data from `Node.pdf`
* 🧠 Converts PDF text into vector embeddings
* 🌲 Stores embeddings in Pinecone Vector Database
* 🔍 Performs semantic similarity search
* 💻 Accepts user queries from the terminal
* ⚡ Returns the most relevant information from the PDF

## 📁 Folder Structure

```text
RAG/
├── node_modules/
├── .env
├── .gitignore
├── index.js          # Reads PDF and uploads embeddings to Pinecone
├── query.js          # Searches the PDF using terminal input
├── Node.pdf          # Source PDF document
├── package.json
├── package-lock.json
└── README.md
```

## 🛠️ Tech Stack

* Node.js
* JavaScript (ES Modules)
* Google Gemini Embeddings
* Pinecone
* LangChain
* PDF Parser

## ⚙️ Setup

### 1. Clone the repository

```bash
git clone <your-repository-url>
cd RAG
```

### 2. Install dependencies

```bash
npm install
```

### 3. Create a `.env` file

```env
GEMINI_API_KEY=your_gemini_api_key
PINECONE_API_KEY=your_pinecone_api_key
PINECONE_INDEX_NAME=your_index_name
```

## ▶️ Usage

### Step 1: Index the PDF into Pinecone

Run:

```bash
node index.js
```

This script:

* Reads `Node.pdf`
* Splits the text into chunks
* Generates embeddings
* Uploads the vectors to Pinecone

### Step 2: Search the PDF

Run:

```bash
node query.js
```

Example:

```text
Enter your question:
> What is Node.js?

Searching...

Answer:
Node.js is an open-source JavaScript runtime built on Chrome's V8 engine...
```

## 📌 Project Workflow

```text
            Node.pdf
                │
                ▼
        Extract PDF Text
                │
                ▼
          Split into Chunks
                │
                ▼
      Generate Embeddings
                │
                ▼
     Store in Pinecone Index
                │
                ▼
      User Query (Terminal)
                │
                ▼
     Convert Query to Vector
                │
                ▼
   Semantic Search in Pinecone
                │
                ▼
      Display Relevant Result
```

## 📖 Example Query

```bash
node query.js
```

```
Question:
Explain Event Loop in Node.js

Result:
The Event Loop is the mechanism that allows Node.js to perform non-blocking I/O operations by offloading tasks to the system kernel whenever possible.
```

## 🎯 Use Cases

* Search technical documentation
* Query books and PDFs
* Research assistants
* Knowledge retrieval systems
* Learning resources
* Personal document search

## 📄 License

This project is open-source and available under the MIT License.
