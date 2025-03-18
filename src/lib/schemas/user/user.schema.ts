import { z } from 'zod';

export const userSchema = z.object({
    id: z.string(),
    first_name: z.string(),
    last_name: z.string(),
    email: z.string().email(),
    role: z.string(),
    created_at: z.string(),
    updated_at: z.string(),
});
export type User = z.infer<typeof userSchema>;
