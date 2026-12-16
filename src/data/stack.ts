import type { StackGroup } from '../types';

export const stackGroups: StackGroup[] = [
  {
    id: 'web',
    titleKey: 'stack.group.web',
    items: [
      {
        slug: 'react',
        name: 'React',
        contextKey: 'stack.item.react.context',
        filterTech: 'react',
      },
      {
        slug: 'nextjs',
        name: 'Next.js & Prisma',
        contextKey: 'stack.item.nextjs.context',
        filterTech: 'nextjs',
      },
      {
        slug: 'typescript',
        name: 'TypeScript',
        contextKey: 'stack.item.typescript.context',
        filterTech: 'typescript',
      },
      {
        slug: 'html-css',
        name: 'HTML5 / CSS3 / SCSS',
        contextKey: 'stack.item.htmlcss.context',
        filterTech: 'html-css',
      },
      {
        slug: 'tailwind',
        name: 'Tailwind CSS',
        contextKey: 'stack.item.tailwind.context',
        filterTech: 'tailwind',
      },
      {
        slug: 'javascript',
        name: 'JavaScript (ES6+)',
        contextKey: 'stack.item.javascript.context',
        filterTech: 'javascript',
      },
    ],
  },
  {
    id: 'backend',
    titleKey: 'stack.group.backend',
    items: [
      {
        slug: 'nodejs',
        name: 'Node.js',
        contextKey: 'stack.item.nodejs.context',
        filterTech: 'nodejs',
      },
      {
        slug: 'java-spring',
        name: 'Java & Spring Boot',
        contextKey: 'stack.item.javaspring.context',
        filterTech: 'java',
      },
      {
        slug: 'firebase',
        name: 'Firebase / Firestore',
        contextKey: 'stack.item.firebase.context',
        filterTech: 'firebase',
      },
      {
        slug: 'sql',
        name: 'SQL (Oracle / PostgreSQL)',
        contextKey: 'stack.item.sql.context',
        filterTech: 'sql',
      },
      {
        slug: 'python',
        name: 'Python',
        contextKey: 'stack.item.python.context',
        filterTech: 'python',
      },
    ],
  },
  {
    id: 'ai',
    titleKey: 'stack.group.ai',
    items: [
      {
        slug: 'chatbot',
        name: 'Chatbots & BLIP',
        contextKey: 'stack.item.chatbot.context',
        filterTech: 'ai',
      },
      {
        slug: 'genai',
        name: 'IA Generativa',
        contextKey: 'stack.item.genai.context',
        filterTech: 'ai',
      },
      {
        slug: 'git',
        name: 'Git, Actions & Vitest',
        contextKey: 'stack.item.git.context',
        filterTech: 'react',
      },
      {
        slug: 'linux',
        name: 'Linux & ITIL v3',
        contextKey: 'stack.item.linux.context',
      },
    ],
  },
  {
    id: 'learning',
    titleKey: 'stack.group.learning',
    items: [
      {
        slug: 'llm-rag',
        name: 'LLMs, Embeddings & RAG',
        contextKey: 'stack.item.llmrag.context',
        filterTech: 'ai',
      },
      {
        slug: 'data-eng',
        name: 'Polars & DuckDB',
        contextKey: 'stack.item.dataeng.context',
        filterTech: 'python',
      },
      {
        slug: 'trpc',
        name: 'Fastify, tRPC & Drizzle',
        contextKey: 'stack.item.trpc.context',
        filterTech: 'nodejs',
      },
    ],
  },
];
