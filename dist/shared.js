const {Configuration, OpenAIApi} = require("openai");
const dotenv = require('dotenv');
dotenv.config();

exports.model_for_paragraphing="gpt-3.5-turbo";

const config=new Configuration({
    apiKey: process.env.OPENAI_API_KEY,
});
exports.openai = new OpenAIApi(config);