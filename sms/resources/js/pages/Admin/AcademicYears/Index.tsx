import React from 'react';
import { Head } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

interface AcademicYear {
    id: number;
    name: string;
    start_date: string;
    end_date: string;
    is_current: boolean;
}

interface Props {
    academicYears: AcademicYear[];
}

export default function Index({ academicYears }: Props) {
    return (
        <AppLayout>
            <Head title="Academic Years" />

            <div className="container py-6">
                <div className="flex justify-between items-center mb-6">
                    <div>
                        <h1 className="text-2xl font-bold">Academic Years</h1>
                        <p className="text-muted-foreground">Manage academic years</p>
                    </div>
                    <Button asChild>
                        <a href={route('admin.academic-years.create')}>Add New Academic Year</a>
                    </Button>
                </div>

                <Card>
                    <CardContent className="p-0">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b">
                                    <th className="text-left p-4 font-medium">Name</th>
                                    <th className="text-left p-4 font-medium">Start Date</th>
                                    <th className="text-left p-4 font-medium">End Date</th>
                                    <th className="text-left p-4 font-medium">Status</th>
                                    <th className="text-right p-4 font-medium">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {academicYears.map((year) => (
                                    <tr key={year.id} className="border-b last:border-none hover:bg-muted/50">
                                        <td className="p-4">{year.name}</td>
                                        <td className="p-4">{new Date(year.start_date).toLocaleDateString()}</td>
                                        <td className="p-4">{new Date(year.end_date).toLocaleDateString()}</td>
                                        <td className="p-4">
                                            {year.is_current ? (
                                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                                    Current
                                                </span>
                                            ) : null}
                                        </td>
                                        <td className="p-4 text-right">
                                            <Button variant="ghost" size="sm" asChild>
                                                <a href={route('admin.academic-years.edit', year.id)}>
                                                    Edit
                                                </a>
                                            </Button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
