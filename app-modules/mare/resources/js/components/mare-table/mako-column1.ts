import { ColumnOptionsMap, ColumnTitleMap } from '@/components/data-table/types';
import { getColumns } from './mako-allcolumn';

export function useColumns1(optionsMap: ColumnOptionsMap, titleMap: ColumnTitleMap) {
    return getColumns(
        [
            'konteks_ikss',
            'konteks_sasaran_strategis',
            'konteks_indikator_kinerja',
            'identifikasi_tahapan',
            'identifikasi_uraian',
            'identifikasi_pic',
            'status_pengajuan',
            'status_tindaklanjut',
            'actions',
        ],
        optionsMap,
        titleMap,
    );
}
