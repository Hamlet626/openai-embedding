const {getNTokens}=require("./formatter/get_tokens.js");
const {intoParagraphs}=require("./formatter/into_paragraphs.js");
const {computeDocEmbeddings,constructPrompt,vectorSimilarity}=require("./formatter/embeddings.js");

module.exports={intoParagraphs,getNTokens,computeDocEmbeddings,constructPrompt,vectorSimilarity}
