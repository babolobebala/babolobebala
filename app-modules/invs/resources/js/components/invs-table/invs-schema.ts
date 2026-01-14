import { getLocalTimeZone, parseAbsolute } from '@internationalized/date';
import { z } from 'zod';

// PART 1 : DECLARATION
export const tableDataPart = z.object({
    id: z.coerce.number(),
    nama_inovasi: z.string(),
    deskripsi_inovasi: z.string(),
    nama_inovator: z.string(),
    status_inovasi: z.enum(['Baru', 'Lama']),
    tanggal_pengajuan: z.date(),
    tanggal_estimasi_dimulai: z.date(),
    tanggal_estimasi_selesai: z.date(),
    file_form: z.any(),
    file_deskripsi: z.any(),
    status_pengajuan: z.enum(['Diajukan', 'Ditolak', 'Disetujui']),
    status_tindaklanjut: z.enum(['Belum', 'Sudah']),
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
            case 'nama_inovasi':
                shape.nama_inovasi = z.string().default(user.nama_inovasi ?? '');
                break;
            case 'deskripsi_inovasi':
                shape.deskripsi_inovasi = z.string().default(user.deskripsi_inovasi ?? '');
                break;
            case 'nama_inovator':
                shape.nama_inovator = z.string().default(user.nama_inovator ?? '');
                break;
            case 'status_inovasi':
                shape.status_inovasi = tableDataPart.shape.status_inovasi.default(user.status_inovasi ?? 'Baru');
                break;
            case 'tanggal_pengajuan':
                shape.tanggal_pengajuan = z
                    .any()
                    .default(parseAbsolute(new Date(user.tanggal_pengajuan ?? Date.now()).toISOString(), getLocalTimeZone()));
                break;
            case 'tanggal_estimasi_dimulai':
                shape.tanggal_estimasi_dimulai = z
                    .any()
                    .default(parseAbsolute(new Date(user.tanggal_estimasi_dimulai ?? Date.now()).toISOString(), getLocalTimeZone()));
                break;
            case 'tanggal_estimasi_selesai':
                shape.tanggal_estimasi_selesai = z
                    .any()
                    .default(parseAbsolute(new Date(user.tanggal_estimasi_selesai ?? Date.now()).toISOString(), getLocalTimeZone()));
                break;
            case 'file_form':
                shape.file_form = z.any();
                break;
            case 'file_deskripsi':
                shape.file_deskripsi = z.any();
                break;
            case 'status_pengajuan':
                shape.status_pengajuan = tableDataPart.shape.status_pengajuan.default(user.status_pengajuan ?? 'Diajukan');
                break;
            case 'status_tindaklanjut':
                shape.status_tindaklanjut = tableDataPart.shape.status_tindaklanjut.default(user.status_tindaklanjut ?? 'Belum');
                break;
        }
    }
    return z.object(shape);
}

// PART 3 : MAKE IT NULLIFY WHEN IT NEW
export const defaultNull: tableData = {
    id: 0,
    nama_inovasi: '',
    deskripsi_inovasi: '',
    nama_inovator: '',
    status_inovasi: 'Baru',
    tanggal_pengajuan: new Date(),
    tanggal_estimasi_dimulai: new Date(),
    tanggal_estimasi_selesai: new Date(),
    file_form: null,
    file_deskripsi: null,
    status_pengajuan: 'Diajukan',
    status_tindaklanjut: 'Belum',
};
