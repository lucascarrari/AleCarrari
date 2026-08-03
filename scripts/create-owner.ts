import { createInterface } from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import { prisma } from "../src/lib/db";
import { hashPassword } from "../src/lib/security/password";
import { createOwnerSchema } from "../src/lib/validations/auth";

async function main() {
  const existingOwner = await prisma.adminUser.findFirst({
    where: {
      role: "OWNER",
      deletedAt: null
    }
  });

  if (existingOwner) {
    throw new Error("Já existe um OWNER cadastrado. Criação inicial abortada.");
  }

  const rl = createInterface({ input, output });

  try {
    const name = await rl.question("Nome do proprietário: ");
    const email = await rl.question("E-mail: ");
    const password = await rl.question("Senha: ");
    const confirmPassword = await rl.question("Confirme a senha: ");

    const parsed = createOwnerSchema.safeParse({ name, email, password, confirmPassword });

    if (!parsed.success) {
      console.error(parsed.error.issues.map((issue) => issue.message).join("\n"));
      process.exit(1);
    }

    const passwordHash = await hashPassword(parsed.data.password);

    await prisma.adminUser.create({
      data: {
        name: parsed.data.name,
        email: parsed.data.email.toLowerCase(),
        passwordHash,
        role: "OWNER",
        status: "PENDING_SECURITY_SETUP"
      }
    });

    console.log("OWNER criado. No primeiro login, a configuração de 2FA será obrigatória.");
  } finally {
    rl.close();
    await prisma.$disconnect();
  }
}

main().catch(async (error) => {
  console.error(error instanceof Error ? error.message : error);
  await prisma.$disconnect();
  process.exit(1);
});
