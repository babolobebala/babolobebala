import { ColumnOptionsMap, ColumnTitleMap } from '@/components/data-table/types';
import { getColumns } from './invs-allcolumn';

export function useColumns1(optionsMap: ColumnOptionsMap, titleMap: ColumnTitleMap) {
    return getColumns(
        [
            'nama_inovasi',
            'deskripsi_inovasi',
            'nama_inovator',
            'tanggal_pengajuan',
            'status_inovasi',
            'status_pengajuan',
            'status_tindaklanjut',
            'actions',
        ],
        optionsMap,
        titleMap,
    );
}
