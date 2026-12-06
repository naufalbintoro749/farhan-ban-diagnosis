import { PrismaClient } from '@prisma/client';

// Prisma dengan koneksi langsung ke Neon PostgreSQL.
// Di services mode Vercel, backend adalah long-running Express — tidak perlu
// Neon serverless adapter (yang hanya dibutuhkan untuk edge/serverless functions).
// Cukup pakai DATABASE_URL standard dengan sslmode=require.

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
  });

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma;
}
