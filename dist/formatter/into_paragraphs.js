const {model_for_paragraphing, openai} = require("../shared.js");
const {getNTokens} = require("./get_tokens.js");
const dotenv = require('dotenv');

dotenv.config();

exports.intoParagraphs=async({raw,separator="\n\n",maxtoken=2000})=>{
    let r=raw.split(separator);
    let parts=[];
    while(r.length>0){
        let sub=[];let nWords=0
        while(r.length>0&&nWords<maxtoken){
            let last=r[r.length-1];
            if(getNTokens(last)===0)continue;
            if(nWords+getNTokens(last)>maxtoken){
                if(nWords===0)throw `there is a paragraph with more tokens than ${maxtoken}: ${getNTokens(last)}`;
                else break;
            }
            nWords+=getNTokens(last);
            sub.unshift(r.pop());
        }
        parts.unshift(sub.join(separator));
    }
    // console.log(parts.length);//return;
    const res=await Promise.all(parts.map((text)=>processSection({text,maxtoken})));
    return res.reduce((pre,cur)=>pre.concat(
        cur.split("||")
    ),[]);
}


const processSection=async({text,maxtoken=2000})=>{
    const res=await openai.createChatCompletion({
        model: model_for_paragraphing,
        messages: [
            {role:"system",content:`You are a helpful document analyst to the cited text below:
            ${text}`},
            {role: "user", content: `Organize the text into coherent sections based on their related themes, separated by "||".
            formatted original text:`,
            },
        ],
        temperature: 0.1,
        max_tokens: maxtoken,
        top_p: 1,
        frequency_penalty: 0,
        presence_penalty: 0,
    });

    if(res.data.error){console.log(res.data.error);throw res.data.error;}

    return res.data.choices[0].message.content;
}