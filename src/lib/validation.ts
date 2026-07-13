import { z } from "zod";

export const INVITE_TYPES = ["DAY", "EVENING"] as const;
export const MEAL_CHOICES = ["MEAT", "VEGETARIAN", "VEGAN", "CHILD"] as const;

export type InviteType = (typeof INVITE_TYPES)[number];
export type MealChoiceValue = (typeof MEAL_CHOICES)[number];

export const guestResponseSchema = z.object({
  id: z.string(),
  attending: z.boolean(),
  mealChoice: z.enum(MEAL_CHOICES).nullable().optional(),
  allergies: z.string().max(1000).optional().default(""),
  accessibilityNeeds: z.string().max(1000).optional().default(""),
});

export const rsvpSubmissionSchema = z.object({
  code: z.string().min(4),
  guests: z.array(guestResponseSchema).min(1),
  songRequest: z.string().max(500).optional().default(""),
  messageToCouple: z.string().max(2000).optional().default(""),
  contactEmail: z.string().email().optional().or(z.literal("")),
});

export type RsvpSubmission = z.infer<typeof rsvpSubmissionSchema>;
