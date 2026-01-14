import { getLocalTimeZone, parseAbsolute } from '@internationalized/date';
import { z } from 'zod';

// PART 1 : DECLARATION
export const tableDataPart = z.object({
    id: z.number(),

    konteks_id: z.any(),

    kegiatan: z.string(),

    identifikasi_no: z.number(),
    identifikasi_kegiatan: z.string(),
    identifikasi_tahapan: z.string(),
    identifikasi_uraian: z.string(),
    identifikasi_pic: z.array(z.string()),
    status_pengajuan: z.enum(['Diajukan', 'Ditolak', 'Disetujui']),
    status_tindaklanjut: z.enum(['Belum', 'Sudah']),

    risiko_pernyataan: z.string(),
    risiko_penyebab: z.string(),
    risiko_dampak: z.string(),
    risiko_levelkemungkinan: z.number(),
    risiko_leveldampak: z.number(),
    risiko_levelkategori: z.number(),

    rtp_uraian: z.string(),
    rtp_output: z.string(),
    rtp_waktu_mulai: z.date(),
    rtp_waktu_selesai: z.date(),
    rtp_levelkemungkinan: z.number(),
    rtp_leveldampak: z.number(),
    rtp_levelkategori: z.number(),
    rtp_file_path: z.string(),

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
            case 'konteks_id':
                shape.konteks_id = z.any();
                break;
            case 'kegiatan':
                shape.kegiatan = z.string().default(user.kegiatan ?? '');
                break;
            case 'identifikasi_no':
                shape.identifikasi_no = z.number().default(user.identifikasi_no ?? 1);
                break;
            case 'identifikasi_kegiatan':
                shape.identifikasi_kegiatan = z.string().default(user.identifikasi_kegiatan ?? '');
                break;
            case 'identifikasi_tahapan':
                shape.identifikasi_tahapan = z.string().default(user.identifikasi_tahapan ?? '');
                break;
            case 'identifikasi_uraian':
                shape.identifikasi_uraian = z.string().default(user.identifikasi_uraian ?? '');
                break;
            case 'identifikasi_pic':
                shape.identifikasi_pic = z.array(z.string()).default(user.identifikasi_pic ?? []);
                break;
            case 'status_pengajuan':
                shape.status_pengajuan = tableDataPart.shape.status_pengajuan.default(user.status_pengajuan ?? 'Diajukan');
                break;
            case 'status_tindaklanjut':
                shape.status_tindaklanjut = tableDataPart.shape.status_tindaklanjut.default(user.status_tindaklanjut ?? 'Belum');
                break;
            case 'risiko_pernyataan':
                shape.risiko_pernyataan = z.string().default(user.risiko_pernyataan ?? '');
                break;
            case 'risiko_penyebab':
                shape.risiko_penyebab = z.string().default(user.risiko_penyebab ?? '');
                break;
            case 'risiko_dampak':
                shape.risiko_dampak = z.string().default(user.risiko_dampak ?? '');
                break;
            case 'risiko_levelkemungkinan':
                shape.risiko_levelkemungkinan = z
                    .number()
                    .int('Harus berupa bilangan bulat')
                    .min(1, 'Minimal 1')
                    .max(5, 'Maksimal 5')
                    .default(user.risiko_levelkemungkinan ?? 1);
                break;
            case 'risiko_leveldampak':
                shape.risiko_leveldampak = z
                    .number()
                    .int('Harus berupa bilangan bulat')
                    .min(1, 'Minimal 1')
                    .max(5, 'Maksimal 5')
                    .default(user.risiko_leveldampak ?? 1);
                break;
            case 'risiko_levelkategori':
                shape.risiko_levelkategori = z
                    .number()
                    .int('Harus berupa bilangan bulat')
                    .min(1, 'Minimal 1')
                    .max(5, 'Maksimal 5')
                    .default(user.risiko_levelkategori ?? 1);
                break;
            case 'rtp_uraian':
                shape.rtp_uraian = z.string().default(user.rtp_uraian ?? '');
                break;
            case 'rtp_output':
                shape.rtp_output = z.string().default(user.rtp_output ?? '');
                break;
            case 'rtp_waktu_mulai':
                shape.rtp_waktu_mulai = z
                    .any()
                    .default(parseAbsolute(new Date(user.rtp_waktu_mulai ?? Date.now()).toISOString(), getLocalTimeZone()));
                break;
            case 'rtp_waktu_selesai':
                shape.rtp_waktu_selesai = z
                    .any()
                    .default(parseAbsolute(new Date(user.rtp_waktu_selesai ?? Date.now()).toISOString(), getLocalTimeZone()));
                break;
            case 'rtp_levelkemungkinan':
                shape.rtp_levelkemungkinan = z
                    .number()
                    .int('Harus berupa bilangan bulat')
                    .min(1, 'Minimal 1')
                    .max(5, 'Maksimal 5')
                    .default(user.rtp_levelkemungkinan ?? 1);
                break;
            case 'rtp_leveldampak':
                shape.rtp_leveldampak = z
                    .number()
                    .int('Harus berupa bilangan bulat')
                    .min(1, 'Minimal 1')
                    .max(5, 'Maksimal 5')
                    .default(user.rtp_leveldampak ?? 1);
                break;
            case 'rtp_levelkategori':
                shape.rtp_levelkategori = z
                    .number()
                    .int('Harus berupa bilangan bulat')
                    .min(1, 'Minimal 1')
                    .max(5, 'Maksimal 5')
                    .default(user.rtp_levelkategori ?? 1);
                break;
            case 'rtp_file_path':
                shape.rtp_file_path = z.string().default(user.rtp_file_path ?? '');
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
    konteks_id: null,
    kegiatan: '',

    identifikasi_no: 1,
    identifikasi_kegiatan: '',
    identifikasi_tahapan: '',
    identifikasi_uraian: '',
    identifikasi_pic: [],
    status_pengajuan: 'Diajukan',
    status_tindaklanjut: 'Belum',

    risiko_pernyataan: '',
    risiko_penyebab: '',
    risiko_dampak: '',
    risiko_levelkemungkinan: 1,
    risiko_leveldampak: 1,
    risiko_levelkategori: 1,

    rtp_uraian: '',
    rtp_output: '',
    rtp_waktu_mulai: new Date(),
    rtp_waktu_selesai: new Date(),
    rtp_levelkemungkinan: 1,
    rtp_leveldampak: 1,
    rtp_levelkategori: 1,
    rtp_file_path: '',
};
