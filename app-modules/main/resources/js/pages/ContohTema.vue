<script setup lang="ts">
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import AppLayout from '@/layouts/AppLayout.vue';
import { Head } from '@inertiajs/vue3';
import { Terminal } from 'lucide-vue-next';
</script>

<template>
    <Head title="(DEBUG) Contoh Tema" />
    <AppLayout judul="(DEBUG) Contoh Tema" subjudul="contoh">
        <div>
            <div class="container mx-auto px-4 py-8">
                <Card>
                    <CardHeader>
                        <CardTitle class="text-2xl">Theme Tester</CardTitle>
                        <CardDescription>Switch between different theme styles</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div class="mb-6 flex flex-wrap gap-2">
                            <Button> Button </Button>
                        </div>

                        <Tabs default-value="preview" class="w-full">
                            <TabsList class="grid w-full grid-cols-3">
                                <TabsTrigger value="preview">Preview</TabsTrigger>
                                <TabsTrigger value="components">Components</TabsTrigger>
                                <TabsTrigger value="palette">Palette</TabsTrigger>
                            </TabsList>

                            <TabsContent value="preview" class="space-y-4">
                                <Alert>
                                    <Terminal class="h-4 w-4" />
                                    <AlertTitle>Theme Preview</AlertTitle>
                                    <AlertDescription> Current active theme: <strong> uhuy </strong> </AlertDescription>
                                </Alert>

                                <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
                                    <Card>
                                        <CardHeader>
                                            <CardTitle>Buttons</CardTitle>
                                        </CardHeader>
                                        <CardContent class="flex flex-wrap gap-2">
                                            <Button variant="default">Primary</Button>
                                            <Button variant="secondary">Secondary</Button>
                                            <Button variant="destructive">Destructive</Button>
                                            <Button variant="outline">Outline</Button>
                                            <Button variant="ghost">Ghost</Button>
                                            <Button variant="link">Link</Button>
                                        </CardContent>
                                    </Card>

                                    <Card>
                                        <CardHeader>
                                            <CardTitle>Form Elements</CardTitle>
                                        </CardHeader>
                                        <CardContent class="space-y-3">
                                            <Input placeholder="Your name" />
                                            <Select>
                                                <SelectTrigger>
                                                    <SelectValue placeholder="Select a fruit" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="apple">Apple</SelectItem>
                                                    <SelectItem value="banana">Banana</SelectItem>
                                                </SelectContent>
                                            </Select>
                                            <div class="flex items-center space-x-2">
                                                <Checkbox id="terms" />
                                                <Label for="terms">Accept terms</Label>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </div>
                            </TabsContent>

                            <TabsContent value="components" class="space-y-4">
                                <Accordion type="single" collapsible>
                                    <AccordionItem value="alert">
                                        <AccordionTrigger>Alert Variants</AccordionTrigger>
                                        <AccordionContent class="space-y-2">
                                            <Alert variant="default">
                                                <AlertTitle>Default Alert</AlertTitle>
                                                <AlertDescription>This is a default alert</AlertDescription>
                                            </Alert>
                                            <Alert variant="destructive">
                                                <AlertTitle>Destructive Alert</AlertTitle>
                                                <AlertDescription>This is a destructive alert</AlertDescription>
                                            </Alert>
                                        </AccordionContent>
                                    </AccordionItem>

                                    <AccordionItem value="cards">
                                        <AccordionTrigger>Card Examples</AccordionTrigger>
                                        <AccordionContent>
                                            <Card>
                                                <CardHeader>
                                                    <CardTitle>Sample Card</CardTitle>
                                                    <CardDescription>With description</CardDescription>
                                                </CardHeader>
                                                <CardContent>
                                                    <p>Card content goes here</p>
                                                </CardContent>
                                                <CardFooter class="flex justify-between">
                                                    <Button variant="outline">Cancel</Button>
                                                    <Button>Confirm</Button>
                                                </CardFooter>
                                            </Card>
                                        </AccordionContent>
                                    </AccordionItem>
                                </Accordion>
                            </TabsContent>

                            <TabsContent value="palette">
                                <div class="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4">
                                    <div class="space-y-1">
                                        <div class="bg-background h-12 rounded-md border"></div>
                                        <p class="text-xs">Background</p>
                                    </div>
                                    <div class="space-y-1">
                                        <div class="bg-foreground h-12 rounded-md border"></div>
                                        <p class="text-xs">Foreground</p>
                                    </div>
                                    <div class="space-y-1">
                                        <div class="bg-primary h-12 rounded-md border"></div>
                                        <p class="text-xs">Primary</p>
                                    </div>
                                    <div class="space-y-1">
                                        <div class="bg-secondary h-12 rounded-md border"></div>
                                        <p class="text-xs">Secondary</p>
                                    </div>
                                    <div class="space-y-1">
                                        <div class="bg-muted h-12 rounded-md border"></div>
                                        <p class="text-xs">Muted</p>
                                    </div>
                                    <div class="space-y-1">
                                        <div class="bg-accent h-12 rounded-md border"></div>
                                        <p class="text-xs">Accent</p>
                                    </div>
                                    <div class="space-y-1">
                                        <div class="bg-destructive h-12 rounded-md border"></div>
                                        <p class="text-xs">Destructive</p>
                                    </div>
                                    <div class="space-y-1">
                                        <div class="bg-card h-12 rounded-md border"></div>
                                        <p class="text-xs">Card</p>
                                    </div>
                                </div>
                            </TabsContent>
                        </Tabs>
                    </CardContent>
                </Card>
            </div>
        </div>
    </AppLayout>
</template>
