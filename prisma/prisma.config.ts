import { defineConfig } from '@prisma/client';

export default defineConfig({
  datasource: {
    provider: 'sqlite',
    url: process.env.DATABASE_URL,
  },
});
