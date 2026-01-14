import { toast } from '@/components/ui/toast';
import { router } from '@inertiajs/vue3';

interface SubmitOptions {
    postMethod: boolean;
    createRoute: string;
    updateRoute: string;
    successMessage: string;
    errorMessage?: string;
    onFinish?: () => void;
}

export function crudOnSubmit(emits: any) {
    function submit(values: Record<string, any>, options: SubmitOptions) {
        const action = options.postMethod ? 'post' : 'put';
        const routeName = options.postMethod ? options.createRoute : options.updateRoute;

        router[action](route(routeName), values, {
            onSuccess: () => {
                toast({
                    title: 'Sukses',
                    class: 'bg-success border-success text-success-foreground',
                    description: options.successMessage,
                });
            },
            onError: (errors) => {
                toast({
                    title: options.errorMessage ?? 'Error',
                    variant: 'destructive',
                    description: Object.values(errors).join(', '),
                });
            },
            onFinish: () => {
                emits('close');
                options.onFinish?.();
            },
        });
    }

    return { submit };
}
