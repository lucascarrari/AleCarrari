import { z } from "zod";
import { isStrongPassword } from "@/lib/security/password";

export const loginSchema = z.object({
  email: z.string().email("Informe um e-mail válido.").max(254),
  password: z.string().min(1, "Informe sua senha.")
});

export const totpCodeSchema = z.object({
  code: z
    .string()
    .trim()
    .regex(/^\d{6}$/, "Informe o código de seis dígitos.")
});

export const recoveryCodeSchema = z.object({
  code: z.string().trim().min(8, "Informe um código de recuperação válido.")
});

export const createOwnerSchema = z
  .object({
    name: z.string().trim().min(2).max(120),
    email: z.string().trim().email().max(254),
    password: z.string().refine(isStrongPassword, {
      message: "A senha deve ter 12+ caracteres, letras maiúsculas, minúsculas, número e símbolo."
    }),
    confirmPassword: z.string()
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "As senhas não conferem."
  });
