import { ColumnOptionsMap, ColumnTitleMap } from '@/components/data-table/types';
import { getColumns } from './mako-allcolumn';

export function useColumns2(optionsMap: ColumnOptionsMap, titleMap: ColumnTitleMap) {
    return getColumns(
        ['identifikasi_tahapan', 'risiko_pernyataan', 'risiko_penyebab', 'risiko_dampak', 'risiko_gabungan', 'risiko_levelkategori', 'actions_2'],
        optionsMap,
        titleMap,
    );
}
