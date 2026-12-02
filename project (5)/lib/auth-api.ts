import axios from "axios";
import Joi from "joi";
import { gymApi } from "@/lib/gym-api";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "/api",
  timeout: 10000,
  withCredentials: true,
  headers: { "Content-Type": "application/json" },
});

const loginSchema = Joi.object({
  email: Joi.string().trim().email({ tlds: { allow: false } }).required().messages({ "string.email": "Enter a valid email address.", "string.empty": "Email is required." }),
  password: Joi.string().min(8).required().messages({ "string.min": "Password must be at least 8 characters.", "string.empty": "Password is required." }),
  role: Joi.string().valid("admin", "trainer", "member").required(),
});
const signupSchema = Joi.object({
  name: Joi.string().trim().min(2).max(80).required().messages({ "string.min": "Enter your full name.", "string.max": "Name must be under 80 characters.", "string.empty": "Name is required." }),
  email: Joi.string().trim().email({ tlds: { allow: false } }).required().messages({ "string.email": "Enter a valid email address.", "string.empty": "Email is required." }),
  password: Joi.string().min(8).max(128).required().messages({ "string.min": "Use at least 8 characters.", "string.max": "Password must be 128 characters or fewer.", "string.empty": "Password is required." }),
  role: Joi.string().valid("member").required(),
});
const passwordResetSchema = Joi.object({
  email: Joi.string().trim().email({ tlds: { allow: false } }).required().messages({ "string.email": "Enter a valid email address.", "string.empty": "Email is required." }),
});
const trainerCreateSchema = Joi.object({
  full_name: Joi.string().trim().min(2).max(80).required().messages({ "string.min": "Enter the trainer’s full name.", "string.max": "Name must be under 80 characters.", "string.empty": "Name is required." }),
  phone: Joi.string().trim().required().messages({ "string.empty": "Phone number is required." }),
  email: Joi.string().trim().email({ tlds: { allow: false } }).required().messages({ "string.email": "Enter a valid email address.", "string.empty": "Email is required." }),
  specialization: Joi.string().trim().max(80).optional(),
  experience_years: Joi.number().integer().min(0).required().messages({ "number.base": "Enter a valid number of years.", "number.integer": "Experience must be a whole number.", "number.min": "Experience cannot be negative." }),
});

function validate(schema: Joi.ObjectSchema, values: Record<string, unknown>) {
  const { error } = schema.validate(values, { abortEarly: false, stripUnknown: true });
  if (!error) return;
  const validation: Record<string, string> = {};
  for (const detail of error.details) {
    const key = String(detail.path[0] ?? "form");
    if (!validation[key]) validation[key] = detail.message;
  }
  throw Object.assign(new Error("Please check the form."), { validation });
}

export async function submitLogin(values: { email: string; password: string; role: string }) {
  validate(loginSchema, values);
  return api.post("/auth/login", values);
}

export async function submitSignup(values: { name: string; email: string; password: string; role: string }) {
  validate(signupSchema, values);
  return api.post("/auth/signup", values);
}

export async function submitPasswordReset(values: { email: string }) {
  validate(passwordResetSchema, values);
  return api.post("/auth/forgot-password", values);
}

export async function submitLogout() {
  return api.post("/auth/logout");
}

export async function registerTrainer(values: { full_name: string; phone: string; email: string; specialization?: string; experience_years: number }) {
  validate(trainerCreateSchema, values);
  return gymApi.post("/api/v1/trainers/", values);
}
