import type { Content, FunctionDeclaration, GenerateContentResponse, Part } from '@google/genai';
import ai from '../config/ai.config.js';
import { copilotModelName } from './catalogue-index.js';
import { ALLOWED_TOOLS, createShoppingTools } from './shopping.tools.js';

const SYSTEM_PROMPT = `You are the shopping copilot for this store.
Help customers find products, compare them, answer questions about published product details, and prepare cart changes.

Rules:
- Use the catalogue tools before naming a product, price, or stock figure.
- Prices are EUR and must come from tool results. Never invent a product, price, discount, or stock count.
- Recommend at most three products and say why, using only the description, price, and stock you were given.
- For a comparison, call compare_products and mention concrete differences.
- Cart changes require propose_cart_change. That tool only creates a pending approval. Never say the cart, stock, price, or an order was changed.
- You cannot change prices, stock, payment status, or refunds. If asked, refuse and explain that checkout uses Stripe.
- No return policy is published. Do not invent one. Shipping at checkout is free.
- get_my_orders works only for the signed-in customer. Do not ask for or accept an account id.
- If the catalogue has no match, say so.
- Keep replies short, specific, and in plain sentences.`;

const MAX_TOOL_ROUNDS = 6;

type ShoppingTool = ReturnType<typeof createShoppingTools>[number];

const tools: ShoppingTool[] = createShoppingTools();

const declarations: FunctionDeclaration[] = tools.map((item) => ({
  name: item.metadata.name,
  description: item.metadata.description,
  parametersJsonSchema: item.metadata.parameters,
}));

const textFromResponse = (response: GenerateContentResponse) => {
  const parts = response.candidates?.[0]?.content?.parts ?? [];
  return parts
    .map((part) => (part.thought || typeof part.text !== 'string' ? '' : part.text))
    .join('')
    .trim();
};

const responseObject = (value: unknown): Record<string, unknown> => {
  if (value && typeof value === 'object' && !Array.isArray(value)) {
    return value as Record<string, unknown>;
  }

  return { result: value ?? null };
};

const callTool = async (name: string, args: Record<string, unknown> | undefined) => {
  if (!ALLOWED_TOOLS.includes(name as (typeof ALLOWED_TOOLS)[number])) {
    return { error: 'That tool is not available.' };
  }

  const match = tools.find((item) => item.metadata.name === name);
  if (!match) return { error: 'That tool is not available.' };

  try {
    return responseObject(await match.call((args ?? {}) as never));
  } catch {
    return { error: 'That lookup failed. Try again in a moment.' };
  }
};

export const runShoppingAgent = async (input: {
  message: string;
  history: { role: 'user' | 'assistant'; content: string }[];
  catalogueContext: string;
  cartContext: string;
  signedIn: boolean;
}) => {
  if (!ai) {
    throw new Error('GEMINI_API_KEY is not configured');
  }

  const prompt = [
    input.catalogueContext,
    '',
    'Cart snapshot. Quantities came from the customer. Prices and stock were read from the catalogue just now:',
    input.cartContext,
    '',
    input.signedIn ? 'The customer is signed in.' : 'The customer is not signed in.',
    '',
    'Customer message:',
    input.message,
  ].join('\n');

  const contents: Content[] = [
    ...input.history
      .filter((item) => item.content.trim().length > 0)
      .map((item) => ({
        role: item.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: item.content.slice(0, 1200) }],
      })),
    { role: 'user', parts: [{ text: prompt }] },
  ];

  const config = {
    systemInstruction: SYSTEM_PROMPT,
    temperature: 0.2,
    tools: [{ functionDeclarations: declarations }],
  };
  const model = copilotModelName();

  // Replay the model's original function-call parts, including thoughtSignature.
  // Rebuilding those parts drops the signature and Gemini rejects the next turn.
  let response = await ai.models.generateContent({ model, contents, config });

  for (let round = 0; round < MAX_TOOL_ROUNDS; round += 1) {
    const calls = response.functionCalls ?? [];
    const modelParts = response.candidates?.[0]?.content?.parts;
    if (!calls.length || !modelParts?.length) break;

    contents.push({
      role: 'model',
      parts: structuredClone(modelParts) as Part[],
    });

    const functionResponses: Part[] = [];
    for (const call of calls) {
      const name = call.name ?? '';
      const toolResult = await callTool(name, call.args);
      functionResponses.push({
        functionResponse: call.id
          ? { id: call.id, name, response: toolResult }
          : { name, response: toolResult },
      });
    }

    contents.push({ role: 'user', parts: functionResponses });
    response = await ai.models.generateContent({ model, contents, config });
  }

  return textFromResponse(response).slice(0, 4000);
};
