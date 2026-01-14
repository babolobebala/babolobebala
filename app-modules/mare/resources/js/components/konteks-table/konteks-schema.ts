import { z } from 'zod';

// PART 1 : DECLARATION
export const tableDataPart = z.object({
    id: z.number(),
    ikss: z.string(),
    sasaran_strategis: z.string(),
    indikator_kinerja: z.string(),

    import: z.any(),
    import_label: z.any(),
});
export type tableData = z.infer<typeof tableDataPart>;
export const tableDataSchema = z.array(tableDataPart);

// PART 2 : MAKE IT DEFAULT
export function makeSchemaWithDefaults<T extends keyof tableData>(user: Partial<tableData>, fields: T[]) {
    const shape: Record<string, any> = {};
    for (const field of fields) {
        switch (field) {
            case 'id':
                shape.id = z.number().default(user.id ?? 0);
                break;
            case 'ikss':
                shape.ikss = z.string().default(user.ikss ?? '');
                break;
            case 'sasaran_strategis':
                shape.sasaran_strategis = z.string().default(user.sasaran_strategis ?? '');
                break;
            case 'indikator_kinerja':
                shape.indikator_kinerja = z.string().default(user.indikator_kinerja ?? '');
                break;
            case 'import':
                shape.import = z.any();
                break;
            case 'import_label':
                shape.import_label = z.any();
                break;
        }
    }
    return z.object(shape);
}

// PART 3 : MAKE IT NULLIFY WHEN IT NEW
export const defaultNull: tableData = {
    id: 0,
    ikss: '',
    sasaran_strategis: '',
    indikator_kinerja: '',
};
