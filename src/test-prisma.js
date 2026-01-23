import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const r = await prisma.$queryRaw`SELECT DB_NAME() as db`;
  console.log(r);
}

main()
  .catch(console.error)
  .finally(async () => await prisma.$disconnect());
