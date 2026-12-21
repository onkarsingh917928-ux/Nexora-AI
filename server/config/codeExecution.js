import "dotenv/config";
import axios from "axios";

const apiKey = process.env.CODE_EXECUTION_API_KEY;

if (!apiKey) {
  console.error("CODE_EXECUTION_API_KEY is missing from server/.env");
}

 const codeExecution = axios.create({
  baseURL: "https://api.onlinecompiler.io",
  headers: {
    "Content-Type": "application/json",
    Authorization: apiKey
  },
  timeout: 40000
 });

export default codeExecution;