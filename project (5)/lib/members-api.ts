import Joi from "joi";
import { gymApi } from "@/lib/gym-api";

const trainerSchema = Joi.object({
  id: Joi.string().guid().required(),
  full_name: Joi.string().required(),
});

const memberSchema = Joi.object({
  id: Joi.string().guid().required(),
  full_name: Joi.string().required(),
  phone: Joi.string().allow("").required(),
  email: Joi.string().email({ tlds: { allow: false } }).required(),
  gender: Joi.string().allow("").required(),
  date_of_birth: Joi.string().required(),
  address: Joi.string().allow("").required(),
  emergency_contact: Joi.string().allow("").required(),
  joined_at: Joi.string().required(),
  is_active: Joi.boolean().required(),
  trainer_id: Joi.string().guid().allow(null).required(),
  trainer: trainerSchema.allow(null).required(),
});

const membersSchema = Joi.array().items(memberSchema).required();
const trainerRecordSchema = trainerSchema.keys({
  phone: Joi.string().required(),
  email: Joi.string().email({ tlds: { allow: false } }).required(),
  specialization: Joi.string().allow("").required(),
  experience_years: Joi.number().integer().min(0).required(),
  joining_date: Joi.string().required(),
  is_active: Joi.boolean().required(),
});
const trainersResponseSchema = Joi.object({
  message: Joi.string().required(),
  data: Joi.array().items(trainerRecordSchema).required(),
}).required();
const trainerAssignmentSchema = Joi.object({
  memberId: Joi.string().guid().required(),
  trainerId: Joi.string().guid().required(),
});

export type TrainerSummary = {
  id: string;
  full_name: string;
};

export type Trainer = TrainerSummary & {
  is_active: boolean;
};

export type Member = {
  id: string;
  full_name: string;
  phone: string;
  email: string;
  gender: string;
  date_of_birth: string;
  address: string;
  emergency_contact: string;
  joined_at: string;
  is_active: boolean;
  trainer_id: string | null;
  trainer: TrainerSummary | null;
};

export async function getTrainers(): Promise<Trainer[]> {
  const response = await gymApi.get("/api/v1/trainers/");
  const { error, value } = trainersResponseSchema.validate(response.data, { abortEarly: false });

  if (error) {
    throw new Error("Trainers API ka response expected format mein nahi hai.");
  }

  return (value.data as Trainer[]).filter((trainer) => trainer.is_active);
}

export async function getMembers(): Promise<Member[]> {
  const response = await gymApi.get("/api/v1/members/");
  const { error, value } = membersSchema.validate(response.data, { abortEarly: false });

  if (error) {
    throw new Error("Members API ka response expected format mein nahi hai.");
  }

  return value as Member[];
}

export async function assignTrainer(memberId: string, trainerId: string): Promise<void> {
  const { error, value } = trainerAssignmentSchema.validate(
    { memberId, trainerId },
    { abortEarly: false },
  );

  if (error) {
    throw new Error("Member ya trainer ID valid nahi hai.");
  }

  await gymApi.patch(`/api/v1/members/${value.memberId}`, {
    trainer_id: value.trainerId,
  });
}
