"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/input";
import { loginSchema } from "../schemas";
import { useLogin } from "../hooks";

export function LoginForm() {
  const login = useLogin();
  const [errors, setErrors] = useState<Record<string, string>>({});

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const parsed = loginSchema.safeParse(Object.fromEntries(new FormData(e.currentTarget)));
    if (!parsed.success) {
      const f = parsed.error.flatten().fieldErrors;
      return setErrors({ email: f.email?.[0] ?? "", password: f.password?.[0] ?? "" });
    }
    setErrors({});
    login.mutate(parsed.data);
  };

  return (
    <form onSubmit={onSubmit} className="space-y-4" noValidate>
      <Field label="Email" name="email" type="email" autoComplete="email" error={errors.email} />
      <Field label="Password" name="password" type="password" autoComplete="current-password" error={errors.password} />
      {login.error && <p role="alert" className="text-sm text-danger">{login.error.message}</p>}
      <Button type="submit" className="w-full" loading={login.isPending}>Sign in</Button>
    </form>
  );
}
