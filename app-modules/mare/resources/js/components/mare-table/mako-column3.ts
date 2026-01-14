import { ColumnOptionsMap, ColumnTitleMap } from '@/components/data-table/types';
import { getColumns } from './mako-allcolumn';

export function useColumns3(optionsMap: ColumnOptionsMap, titleMap: ColumnTitleMap) {
    return getColumns(
        [
            'identifikasi_tahapan',
            'rtp_uraian',
            'rtp_output',
            'rtp_waktu_mulai',
            'rtp_waktu_selesai',
            'rtp_gabungan',
            'rtp_levelkategori',
            'rtp_file_path',
            'actions_3',
        ],
        optionsMap,
        titleMap,
    );
}
