export function formatDatev2(date: any): string {
    if (!date || !date.year || !date.month || !date.day) {
        return '';
    }
    return `${date.year}-${String(date.month).padStart(2, '0')}-${String(date.day).padStart(2, '0')}`;
}
