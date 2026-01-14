import { Component } from 'vue';

export interface BadgeOption {
    label: string;
    value: any;
    icon?: Component;
    color?: string;
}

export interface CrudFormProps<T> {
    row: T;
    fields: (keyof T)[];
    createRoute?: string;
    updateRoute?: string;
    postMethod?: boolean;
}

export interface ColumnOptionsMap {
    [key: string]: string[]; // key = nama kolom, value = daftar opsi
}

export interface ColumnTitleMap {
    [key: string]: string; // key -> title yang ingin ditampilkan
}
