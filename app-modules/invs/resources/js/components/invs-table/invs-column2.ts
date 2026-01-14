import { ColumnOptionsMap, ColumnTitleMap } from '@/components/data-table/types';
import { getColumns } from './invs-allcolumn';

export function useColumns2(optionsMap: ColumnOptionsMap, titleMap: ColumnTitleMap) {
    return getColumns(
        [
            'nama_inovasi',
            'deskripsi_inovasi',
            'tanggal_estimasi_dimulai',
            'tanggal_estimasi_selesai',
            'file_form',
            'file_deskripsi',
            'upload_file',
            'actions_tanggal',
        ],
        optionsMap,
        titleMap,
    );
}
