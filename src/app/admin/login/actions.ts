"use server";

import { beginAdminLogin } from "@/lib/auth/login";
import { getRequestContext } from "@/lib/security/request-context";
import { loginSchema } from "@/lib/validations/auth";

export type LoginState = {
  error?: string;
};

export async function loginAction(_previousState: LoginState, formData: FormData): Promise<LoginState> {
  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password")
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Revise os dados informados." };
  }

  const context = await getRequestContext();
  return beginAdminLogin({
    ...parsed.data,
    ...context
  });
}
