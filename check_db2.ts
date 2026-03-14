import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  const count = await prisma.terrain.count();
  console.log(`Total terrains: ${count}`);
  
  const first5 = await prisma.terrain.findMany({ take: 5 });
  console.log('\nFirst 5 terrains:');
  for (const t of first5) {
    console.log(`ID: ${t.id}, Ilot: ${t.ilot}, Lot: ${t.lot}, Groupe: ${t.groupe}, Statut: ${t.statut}`);
  }
  
  const stats = await prisma.terrain.groupBy({
    by: ['statut'],
    _count: true
  });
  console.log('\nBy statut:');
  for (const s of stats) {
    console.log(`  ${s.statut}: ${s._count}`);
  }
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
