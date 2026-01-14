<script setup lang="ts">
import Button from '@/components/ui/button/Button.vue';
import { CardFooter } from '@/components/ui/card';
import Card from '@/components/ui/card/Card.vue';
import CardContent from '@/components/ui/card/CardContent.vue';
import CardDescription from '@/components/ui/card/CardDescription.vue';
import CardHeader from '@/components/ui/card/CardHeader.vue';
import CardTitle from '@/components/ui/card/CardTitle.vue';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from '@/components/ui/toast';
import AppLayout from '@/layouts/AppLayout.vue';
import { UserData } from '@/types';
import { Head, useForm, usePage } from '@inertiajs/vue3';
import { Folder } from 'lucide-vue-next';
import { ref } from 'vue';
import { OneDriveItem, PageProps } from '../types/types';

const page = usePage<PageProps>();
const isModalOpen = ref(false);

let data = page.props.user as UserData;

defineProps<{
    oneDriveData: OneDriveItem[];
}>();

const submit = () => {
    form.put(route('cloud.editmail'), {
        preserveScroll: true,
        onSuccess: () => {
            toast({
                title: 'Success',
                description: 'Email berhasil di update',
                variant: 'default',
            });
            isModalOpen.value = false;
        },
        onError: (errors) => {
            toast({
                title: 'Error',
                description: Array.isArray(errors) ? errors.join(', ') : String(errors),
                variant: 'destructive',
            });
        },
    });
};

const form = useForm({
    email_onedrive: page.props.user.email_onedrive,
});
</script>

<template>
    <Head title="OneDrive" />
    <AppLayout judul="OneDrive" subjudul="Kumpulan Link Kolaborasi OneDrive-mu">
        <div class="grid grid-cols-1 gap-4 lg:grid-cols-7">
            <Card class="col-span-1 rounded lg:col-span-4">
                <CardHeader>
                    <CardTitle>Kolaborasi Cloud</CardTitle>
                    <CardDescription>
                        <div>Email Cloud Anda : {{ data.email_onedrive ? data.email_onedrive : 'NULL' }}</div>

                        <Dialog v-model:open="isModalOpen">
                            <DialogTrigger as-child>
                                <div class="text-muted-foreground text-sm">
                                    Ingin Mengubah Email Anda?
                                    <span class="cursor-pointer text-blue-600 dark:text-blue-400">Ubah Email</span>
                                </div>
                            </DialogTrigger>

                            <DialogContent>
                                <Label for="btn_email"> Update Email OneDrive Anda: </Label>

                                <div class="flex space-x-5">
                                    <Input id="btn_email" class="flex h-8" v-model="form.email_onedrive"> </Input>
                                    <Button @click="submit" :disabled="form.processing" class="h-8"> Submit</Button>
                                </div>
                            </DialogContent>
                        </Dialog>
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Button v-for="(item, index) in oneDriveData" :key="index" asChild variant="outline" class="mb-2 w-full justify-start">
                        <a :href="item.link" target="_blank">
                            <Folder class="h-4 w-4" />
                            {{ item.label }}
                        </a>
                    </Button>
                </CardContent>
                <CardFooter>
                    <div class="text-muted-foreground text-sm">
                        Tidak Bisa Akses OneDrive-mu?
                        <a href="/edit-profile" class="text-blue-600 dark:text-blue-400"> Lapor Disini </a>
                    </div>
                </CardFooter>
            </Card>
        </div>
    </AppLayout>
</template>
