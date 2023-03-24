import {Configuration, OpenAIApi} from "openai";
import dotenv from 'dotenv';
dotenv.config();

export const model_for_paragraphing="gpt-3.5-turbo";

const config=new Configuration({
    apiKey: process.env.OPENAI_API_KEY,
});
export const openai = new OpenAIApi(config);