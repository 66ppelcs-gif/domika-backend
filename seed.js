const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function main() {
  await prisma.casa.createMany({
    data: [
      { nombre: "Casa en La Serena", precio: 120000, direccion: "Av. del Mar 123" },
      { nombre: "Casa en Coquimbo", precio: 95000, direccion: "Calle Los Pescadores 45" },
      { nombre: "Casa en Santiago", precio: 200000, direccion: "Providencia 789" },
    ],
  })
}

main()
  .then(() => {
    console.log("Seed ejecutado con éxito")
  })
  .catch(e => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })