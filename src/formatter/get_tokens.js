import {encoding_for_model} from "@dqbd/tiktoken";
import {model_for_paragraphing} from "../shared.js";

export function getNTokens(str, modelName=model_for_paragraphing) {
    const encoding = encoding_for_model(modelName);
    const tokenNum = encoding.encode(str).length;
    encoding.free();
    return tokenNum;
}