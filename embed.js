import dotenv from 'dotenv'
import Groq from "groq-sdk";
//  import { OpenAI} from 'openai'

dotenv.config();

// const client = new OpenAI();
const client = new Groq();

async function  init() {
    const result = await client.embeddings.create({
        model: 'nomic-embed-text-v1_5',
        input: 'I am Abhishek Yadav',
        encoding_format: 'float'
    })
    console.log(result.data)
}

init();

// export async function main() {
//   const chatCompletion = await getGroqChatCompletion();
//   // Print the completion returned by the LLM.
//   console.log(chatCompletion.choices[0]?.message?.content || "");
// }

// export async function getGroqChatCompletion() {
//   return client.chat.completions.create({
//     messages: [
//       {
//         role: "user",
//         content: "tell me the table of 15.",
//       },
//     ],
//     model: "openai/gpt-oss-120b",
//   });
// }

// main()