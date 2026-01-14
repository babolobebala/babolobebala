import { getLocalTimeZone, parseAbsolute } from '@internationalized/date';
import { z } from 'zod';

// PART 1 : DECLARATION
export const tableDataPart = z.object({
    id: z.number(),
    nama: z.string(),
    deskripsi: z.string(),
    link: z.array(
        z.object({
            nama: z.string().min(0, 'Nama harus diisi'),
            link: z.string().min(0, 'Link harus diisi'),
        }),
    ),
    pic: z.string(),
    tanggal_pelaksanaan: z.date(),
    kategori: z.array(z.string()),
    created_by: z.string(),
    updated_by: z.string(),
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
            case 'nama':
                shape.nama = z.string().default(user.nama ?? '');
                break;
            case 'deskripsi':
                shape.deskripsi = z.string().default(user.deskripsi ?? '');
                break;
            case 'link':
                shape.link = z
                    .array(
                        z.object({
                            nama: z.string().min(0, 'Nama harus diisi'),
                            link: z.string().min(0, 'Link harus diisi'),
                        }),
                    )
                    .default(typeof user.link === 'string' ? JSON.parse(user.link) : Array.isArray(user.link) ? user.link : []);
                break;
            case 'pic':
                shape.pic = z.string().default(user.pic ?? '');
                break;
            case 'tanggal_pelaksanaan':
                shape.tanggal_pelaksanaan = z
                    .any()
                    .default(parseAbsolute(new Date(user.tanggal_pelaksanaan ?? Date.now()).toISOString(), getLocalTimeZone()));
                break;
            case 'kategori':
                shape.kategori = z.array(z.string()).default(user.kategori ?? []);
                break;
            case 'created_by':
                shape.created_by = z.string().default(user.created_by ?? '');
                break;
            case 'updated_by':
                shape.updated_by = z.string().default(user.updated_by ?? '');
                break;
        }
    }
    return z.object(shape);
}

// PART 3 : MAKE IT NULLIFY WHEN IT NEW
export const defaultNull: tableData = {
    id: 0,
    nama: '',
    deskripsi: '',
    link: [],
    pic: '',
    tanggal_pelaksanaan: new Date(),
    kategori: [],
    created_by: '',
    updated_by: '',
};
