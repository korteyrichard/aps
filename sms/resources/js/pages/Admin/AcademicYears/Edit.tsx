import React from 'react';
import { Head, useForm } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';

interface Props {
    academicYear: {
        id: number;
        name: string;
        start_date: string;
        end_date: string;
        is_current: boolean;
    };
}

export default function Edit({ academicYear }: Props) {
    const { data, setData, put, processing, errors } = useForm({
        name: academicYear.name,
        start_date: academicYear.start_date,
        end_date: academicYear.end_date,
        is_current: academicYear.is_current,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put(route('admin.academic-years.update', academicYear.id));
    };

    return (
        <AppLayout>
            <Head title="Edit Academic Year" />

            <div className="container max-w-2xl py-6">
                <div className="mb-6">
                    <h1 className="text-2xl font-bold">Edit Academic Year</h1>
                    <p className="text-muted-foreground">Update academic year details</p>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Academic Year Details</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="name">Name</Label>
                                <Input
                                    id="name"
                                    value={data.name}
                                    onChange={e => setData('name', e.target.value)}
                                    placeholder="e.g. 2025-2026"
                                />
                                {errors.name && (
                                    <p className="text-sm text-destructive">{errors.name}</p>
                                )}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="start_date">Start Date</Label>
                                <Input
                                    id="start_date"
                                    type="date"
                                    value={data.start_date}
                                    onChange={e => setData('start_date', e.target.value)}
                                />
                                {errors.start_date && (
                                    <p className="text-sm text-destructive">{errors.start_date}</p>
                                )}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="end_date">End Date</Label>
                                <Input
                                    id="end_date"
                                    type="date"
                                    value={data.end_date}
                                    onChange={e => setData('end_date', e.target.value)}
                                />
                                {errors.end_date && (
                                    <p className="text-sm text-destructive">{errors.end_date}</p>
                                )}
                            </div>

                            <div className="flex items-center space-x-2">
                                <Checkbox
                                    id="is_current"
                                    checked={data.is_current}
                                    onCheckedChange={(checked: boolean) => setData('is_current', checked)}
                                />
                                <Label htmlFor="is_current">Set as current academic year</Label>
                            </div>

                            <div className="flex justify-end space-x-4">
                                <Button variant="outline" type="button" asChild>
                                    <a href={route('admin.academic-years.index')}>Cancel</a>
                                </Button>
                                <Button type="submit" disabled={processing}>
                                    {processing ? 'Saving...' : 'Save Changes'}
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
