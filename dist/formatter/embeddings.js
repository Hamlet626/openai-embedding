const dotenv = require('dotenv');
const {openai} = require("../shared.js");
const {getNTokens} = require("./get_tokens.js");

dotenv.config();

// const COMPLETIONS_MODEL = "text-davinci-003"
const EMBEDDING_MODEL = process.env.EMBEDDING_MODEL//"text-embedding-ada-002"

const getEmbedding=exports.getEmbedding=async(text, model = EMBEDDING_MODEL) => {
    try {
        const result = (await openai.createEmbedding({
            model, input: text
        })).data;
        if(result.data.length===1)
            return {embedding: result.data[0].embedding, tokenNum: result.usage.prompt_tokens};
        return result.data.sort((a,b)=>a.index-b.index);
    } catch (error) {
        console.log(error.response.data.error);throw `getEmbedding error: ${error}`;
    }
}

const computeDocEmbeddings=exports.computeDocEmbeddings=async(df,chunk=1000) => {
    const embeddings = {};
    for(let i=0;i<df.length;i+=chunk){
        if(i!==0)await new Promise(r => setTimeout(r, 1000))
        let chunked=await getEmbedding(df.slice(i,i+chunk));
        for(let j=0;j<chunked.length;j++){
            embeddings[df[i+j]]=chunked[j];
        }
    }
    // await Promise.all(
    //     df.map(async (content) => {
    //         embeddings[content] = await getEmbedding(content);
    //     })
    // );
    return embeddings;
}

const vectorSimilarity=exports.vectorSimilarity=async(x, y)=>{
    // Returns the similarity between two vectors.
    // Because OpenAI Embeddings are normalized to length 1, the cosine similarity is the same as the dot product.
    return x.reduce((acc, xi, i) => acc + xi * y[i], 0);
}

async function orderDocumentSectionsByQuerySimilarity(query, contexts) {
    const queryEmbedding = (await getEmbedding(query)).embedding;

    return Object.entries(contexts)
        .map(([content, docEmbedding]) => [
            vectorSimilarity(queryEmbedding, docEmbedding.embedding),
            docEmbedding.tokenNum,
            content
        ])
        .sort(([similarityA,tokensA,contentA],
               [similarityB,tokensB,contentB]) => similarityB - similarityA);
}

const constructPrompt=exports.constructPrompt=async(question, contextEmbeddings, maxTokenLength=1000, seperators=undefined)=>{
    const mostRelevantDocumentSections = await orderDocumentSectionsByQuerySimilarity(question, contextEmbeddings);

    const chosenSections = [];
    let chosenSectionsLen = 0;

    let separatorLen=seperators?getNTokens(seperators,"text-davinci-003"):0;

    for (const [_,tokensNum, content] of mostRelevantDocumentSections) {

        chosenSectionsLen += tokensNum + separatorLen;
        if (chosenSectionsLen > maxTokenLength) {
            break;
        }

        chosenSections.push((seperators?seperators:"") + content);
    }

    return chosenSections;
    // Useful diagnostic information
    // console.log(`Selected ${chosenSections.length} document sections:`);
    // console.log(chosenSectionsIndexes.join("\n"));
    //
    // const header = `Answer the question as truthfully as possible using the provided context, and if the answer is not contained within the text below, say "I don't know."\n\nContext:\n`;
    //
    // return header + chosenSections.join("") + `\n\n Q: ${question}\n A:`;
}
