import { z } from 'zod';

export const tableDataPart = z.object({
    role: z.string(),
    description: z.string(),
    permissions: z.array(z.string()),
    users: z.array(z.string()),
});
export type tableData = z.infer<typeof tableDataPart>;

export const tableDataSchema = z.array(tableDataPart);
