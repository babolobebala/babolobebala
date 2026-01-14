import { ColumnOptionsMap, ColumnTitleMap } from '@/components/data-table/types';
import { getColumns } from './konteks-allcolumn';

export function useColumns1(optionsMap: ColumnOptionsMap, titleMap: ColumnTitleMap) {
    return getColumns(['ikss', 'sasaran_strategis', 'indikator_kinerja', 'actions'], optionsMap, titleMap);
}
