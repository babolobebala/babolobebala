import { ColumnOptionsMap, ColumnTitleMap } from '@/components/data-table/types';
import { getColumns } from './knms-allcolumn';

export function useColumns1(optionsMap: ColumnOptionsMap, titleMap: ColumnTitleMap) {
    return getColumns(['id', 'nama', 'kategori', 'link', 'tanggal_pelaksanaan', 'pic', 'keterangan', 'deskripsi', 'actions'], optionsMap, titleMap);
}
