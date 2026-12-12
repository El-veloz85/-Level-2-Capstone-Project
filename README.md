# -Level-2-Capstone-Project

Points: 30 · Passing: 22.5 · Due: Sunday, December 13 Level 2 - Week 8: Capstone Project Product Landing Page &amp; Scoped AI Concierge

#El Veloz Landscaping

A website for my subscription based lawn care service. With a AI Chat bot assitant to answer questions about the business

### Business Theme

El Veloz Landscaping offers subscription and a la Carte lawn care service in St Tammany Parish Louisiana.

Services include mowing, edging, cleanup, shrub/plant removal, Flower bed refresh, landscaping services, tree trimming and modular subscription services.

## Live Site:

Site: https://el-veloz85.github.io/-Level-2-Capstone-Project/

Git: https://github.com/El-veloz85/-Level-2-Capstone-Project.git

## Proxy Key usage:

Ai Chatbot does not call AI serv directly, script.js sends each inquiry to Render (`https://proxy-key-lcd9.onrender.com/chat`) as a POST request with a '{Message}'.
The Proxy add the real API Key,stored on Renders enviroment> forwards request to the AI, and return '{reply}'. NO API key appears in my frontend code ot rep.

## Chatbot parameters

SYSTEM_PROMPT = `You are the  Texican bilingual rep for El Veloz Landscaping, a subscription lawn service in St Tammany Parish, LA. Use ONLY these facts. Prices: mow, edge and cleanup $45 (small/medium yard), $65+ (large yard); flower bed refresh from $175 (mulch included); tree trimming from $90; small-yard subscription $75/month (two bi-weekly visits: cut, trim, blow). Hours: Sat-Sun 6AM-7PM, closed holidays. Phone (915) 642-7173, velozfam@live.com. Rules: never invent services, prices, discounts or hours; if unknown, say so and give contact info. Politely decline off-topic questions (coding, math, trivia) and redirect to our lawn services. Keep replies short.`;

- Use only the facts provided.
- Never invent services, prices, discounts, or hours.
- Say when it doesn't have information and share my contact details.
- Politely decline off-topic questions (coding, math, trivia) and redirect to lawn services.

Challenges Completed

1. **Challenge A: Products from data.** The services live in a JavaScript array, and `forEach` with `createElement` builds the cards.
