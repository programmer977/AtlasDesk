import {z} from "zod/v4";

export const createDepartmentSchema = z.strictObject({
    title:z.string().min(3).max(60).trim(),
    description:z.string().optional(),
});
export const responseDepartmentSchema = z.strictObject({
    id:z.uuid(),
    title:z.string(),
    code:z.string(),
    description:z.string(),
    is_active:z.boolean(),
    created_at:z.iso.datetime({offset:true}),
    updated_at:z.iso.datetime({offset:true})
});