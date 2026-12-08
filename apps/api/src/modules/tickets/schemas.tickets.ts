import {z} from "zod";

export const priority = z.enum(["low","medium","high","critical"]);
export const status = z.enum(["open","in_progress","resolved","closed"]);

export const createTicketSchema = z.strictObject({
    title:z.string().min(3).max(100).trim(),
    description:z.string().min(10).max(2000).trim(),
    priority:priority,
});

export const createDepartmentSchema = z.strictObject({
    id:z.uuid(),
    title:z.string().min(3).max(60).trim(),
    description:z.string().optional(),
});
export const ticketsParamsSchema = z.strictObject({
    id:z.uuid()
});
export const ticketsResponseSchema = z.strictObject({
    id:z.uuid(),
    title:z.string().min(3).max(100).trim(),
    description:z.string().min(10).max(2000).trim(),
    createdAt: z.coerce.date(), 
    priority:priority,
    status:status,
});
export const ticketsQuerySchema = z.strictObject({
    statusQuery:status,
    priorityQuery:priority
}).optional()

export type CreateTicketInput = z.infer<typeof createTicketSchema>;
export type Params = z.infer<typeof ticketsParamsSchema>;
export type Query = z.infer<typeof ticketsQuerySchema>;


