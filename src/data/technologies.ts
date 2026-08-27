/**
 * TECHNOLOGY ECOSYSTEM
 * ────────────────────
 * Grouped stack shown in the Technical Stack section.
 * Only list technologies you genuinely work with — edit freely.
 */
export const techCategories = [
  {
    category: "AI / LLM",
    items: ["OpenAI", "Anthropic", "Gemini", "Groq", "OpenRouter", "Hugging Face"],
  },
  {
    category: "AI Engineering",
    items: ["LangGraph", "LangChain", "LlamaIndex", "Pydantic"],
  },
  {
    category: "Backend",
    items: ["Python", "FastAPI", "REST APIs", "Webhooks"],
  },
  {
    category: "Automation",
    items: ["n8n", "Make.com", "Zapier"],
  },
  {
    category: "Data",
    items: ["PostgreSQL", "MongoDB", "Redis", "Vector Databases", "pgvector"],
  },
] as const;
