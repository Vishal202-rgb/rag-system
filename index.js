import * as dotenv from 'dotenv';
dotenv.config();
import { PDFLoader } from '@langchain/community/document_loaders/fs/pdf';
import { RecursiveCharacterTextSplitter } from '@langchain/textsplitters';
import { GoogleGenerativeAIEmbeddings } from '@langchain/google-genai';
import { Pinecone } from '@pinecone-database/pinecone';
import { PineconeStore } from '@langchain/pinecone';

async function indexing() {

    if (!process.env.GEMINI_API_KEY) throw new Error('GEMINI_API_KEY is missing');
    if (!process.env.PINECONE_API_KEY) throw new Error('PINECONE_API_KEY is missing');
    if (!process.env.PINECONE_INDEX_NAME) throw new Error('PINECONE_INDEX_NAME is missing');

    console.log('✅ Env vars loaded');

    const pdfLoader = new PDFLoader('./Node.pdf');
    const rawDocs = await pdfLoader.load();
    console.log(`✅ PDF loaded: ${rawDocs.length} pages`);

    const textSplitter = new RecursiveCharacterTextSplitter({
        chunkSize: 1000,
        chunkOverlap: 200,
    });
    const chunkedDocs = await textSplitter.splitDocuments(rawDocs);
    console.log(`✅ Chunks created: ${chunkedDocs.length}`);

    const embeddings = new GoogleGenerativeAIEmbeddings({
        apiKey: process.env.GEMINI_API_KEY,
        model: 'gemini-embedding-001',
    });

    // Smoke test
    const testVector = await embeddings.embedQuery('hello world');
    console.log(`✅ Embedding OK — dimension: ${testVector.length}`); // should be 768

    const pinecone = new Pinecone({ apiKey: process.env.PINECONE_API_KEY });
    const pineconeIndex = pinecone.Index(process.env.PINECONE_INDEX_NAME);

    console.log('⏳ Uploading to Pinecone...');
    await PineconeStore.fromDocuments(chunkedDocs, embeddings, {
        pineconeIndex,
        maxConcurrency: 5,
    });

    console.log('🎉 Indexing complete!');
}

indexing().catch((err) => {
    console.error('❌ Error:', err.message);
    process.exit(1);
});