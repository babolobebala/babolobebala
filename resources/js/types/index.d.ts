import type { PageProps } from '@inertiajs/core';
import type { LucideIcon } from 'lucide-vue-next';
import type { Config } from 'ziggy-js';

export interface BreadcrumbItem {
    title: string;
    href: string;
}

export interface NavItem {
    title: string;
    href: string;
    icon?: LucideIcon;
    isActive?: boolean;
}

export interface SharedData extends PageProps {
    name: string;
    quote: { message: string; author: string };
    auth: Auth;
    ziggy: Config & { location: string };
    sidebarOpen: boolean;
}

export interface UserData {
    nip: string;
    nip_baru: string;
    nama: string;
    username: string;
    email_onedrive: string;
    email: string;
    golongan: string;
    jabatan: string;
    url_foto: string;
    roles: any;
}

export type BreadcrumbItemType = BreadcrumbItem;
