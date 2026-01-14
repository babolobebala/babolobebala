import { z } from 'zod';

export const tableDataPart = z.object({
    id: z.number(),
    nama: z.string(),
    link: z.string(),
    jenis: z.enum(['personal', 'kolaboratif']),
    id_jenis: z.array(z.string()),
    akses: z.enum(['edit', 'view']),
    created_by: z.string(),
    updated_by: z.string(),
});
export type tableData = z.infer<typeof tableDataPart>;

export const tableDataSchema = z.array(tableDataPart);
