const OMNIROUTE_URL = process.env.OMNIROUTE_URL || "http://localhost:20128/v1/chat/completions";
const systemPrompt = require("./promptLoader");
const { getKnowledgeContext } = require("./knowledgeService");

async function askOmniRoute(messages, context, verified) {
  try {
    const knowledgeContext = await getKnowledgeContext();
    const customerContext = context ? 
    `Customer verified: ${verified}
    Customer name: ${context.name}
    Account number: ${context.accountNo}
    Balance: ${context.balance}
    Transactions: ${JSON.stringify(context.transactions)}
    ` : ` No customer data available.`;
    const prompt = systemPrompt
    .replace("{{CUSTOMER_CONTEXT}}", customerContext)
    .replace("{{KNOWLEDGE_CONTEXT}}", knowledgeContext);
    const response = await fetch( OMNIROUTE_URL,{
        method:"POST",
        headers:{
          "Authorization": `Bearer ${process.env.OMNIROUTE_API_KEY}`,
          "Content-Type":"application/json"
        },
        body:JSON.stringify({
          model:"gemini/gemini-3.1-flash-lite",
          stream:false,
          messages: [
              { role: "system", content: prompt },
              ...messages.map(msg => ({
                  role: msg.role,
                  content: msg.text
              }))
          ]        
        })
      }
    );
    const data = await response.json();
    return data.choices?.[0]?.message?.content || null;
  }catch(err){
    console.error( "OmniRoute Error:",err.message);
    return null;
  }
}
module.exports = {askOmniRoute};