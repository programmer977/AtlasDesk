import {z} from "zod";
import { describe } from "zod/v4/core";

export const project = z.object({
    name:z.string(),
});
export const createTicketSchema = z.strictObject({
    title:z.string().min(3).max(100).trim(),
    description:z.string().min(10).max(2000).trim(),
    priority:z.enum(["low","medium","high","critical"]),
});
export type CreateTicketInput = z.infer<typeof createTicketSchema>;