import { PrismaClient } from "@prisma/client";
import { execSync } from "node:child_process";

/**
 * Seed uniquement si la base est vide (aucun utilisateur).
 * Évite d'écraser les données réelles à chaque redémarrage du conteneur.
 */
const prisma = new PrismaClient();

async function main() {
  let userCount = 0;
  try {
    userCount = await prisma.user.count();
  } catch {
    // Table pas encore prête → on considère la base comme vide.
    userCount = 0;
  }

  if (userCount > 0) {
    console.log(`⏭️  Seed ignoré : ${userCount} utilisateur(s) déjà en base.`);
    return;
  }

  console.log("🌱 Base vide → exécution du seed…");
  execSync("npx prisma db seed", { stdio: "inherit" });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
