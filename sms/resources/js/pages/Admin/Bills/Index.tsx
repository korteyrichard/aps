import { Head, Link, router } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

import { Plus, Search, Edit, Trash2, Printer } from 'lucide-react';
import { useState } from 'react';
import AppLayout from '@/layouts/app-layout';

interface Student {
    id: number;
    first_name: string;
    last_name: string;
}

interface Bill {
    id: number;
    term: string;
    amount: string;
    description: string;
    due_date: string;
    payment_status: 'unpaid' | 'partial' | 'paid';
    outstanding_balance: string;
    student: Student;
}

interface Props {
    bills: {
        data: Bill[];
        links: any[];
        current_page: number;
        last_page: number;
    };
    filters: {
        student?: string;
        payment_status?: string;
        date_from?: string;
        date_to?: string;
    };
}

export default function Index({ bills, filters }: Props) {
    const [search, setSearch] = useState(filters.student || '');
    const [status, setStatus] = useState(filters.payment_status || '');
    const [dateFrom, setDateFrom] = useState(filters.date_from || '');
    const [dateTo, setDateTo] = useState(filters.date_to || '');

    const handleFilter = () => {
        router.get('/admin/bills', {
            student: search,
            payment_status: status === 'all' ? '' : status,
            date_from: dateFrom,
            date_to: dateTo,
        });
    };

    const handleDelete = (id: number) => {
        if (confirm('Are you sure you want to delete this bill?')) {
            router.delete(`/admin/bills/${id}`);
        }
    };

    const getStatusBadge = (status: string) => {
        const variants = {
            unpaid: 'destructive',
            partial: 'secondary',
            paid: 'default',
        } as const;
        return <Badge variant={variants[status as keyof typeof variants]}>{status}</Badge>;
    };

    return (
        <AppLayout>
            <Head title="Bills Management" />
            
            <div className="space-y-6">
                <div className="flex justify-between items-center">
                    <h1 className="text-3xl font-bold">Bills Management</h1>
                    <Link href="/admin/bills/create">
                        <Button>
                            <Plus className="w-4 h-4 mr-2" />
                            Create Bill
                        </Button>
                    </Link>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Filter Bills</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                            <Input
                                placeholder="Search student..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                            <Select value={status} onValueChange={setStatus}>
                                <SelectTrigger>
                                    <SelectValue placeholder="Payment Status" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">All Statuses</SelectItem>
                                    <SelectItem value="unpaid">Unpaid</SelectItem>
                                    <SelectItem value="partial">Partial</SelectItem>
                                    <SelectItem value="paid">Paid</SelectItem>
                                </SelectContent>
                            </Select>
                            <Input
                                type="date"
                                placeholder="From Date"
                                value={dateFrom}
                                onChange={(e) => setDateFrom(e.target.value)}
                            />
                            <Input
                                type="date"
                                placeholder="To Date"
                                value={dateTo}
                                onChange={(e) => setDateTo(e.target.value)}
                            />
                            <Button onClick={handleFilter}>
                                <Search className="w-4 h-4 mr-2" />
                                Filter
                            </Button>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardContent className="p-0">
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className="border-b">
                                    <tr>
                                        <th className="text-left p-4 font-medium">Student</th>
                                        <th className="text-left p-4 font-medium">Term</th>
                                        <th className="text-left p-4 font-medium">Description</th>
                                        <th className="text-left p-4 font-medium">Amount</th>
                                        <th className="text-left p-4 font-medium">Due Date</th>
                                        <th className="text-left p-4 font-medium">Status</th>
                                        <th className="text-left p-4 font-medium">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {bills.data.map((bill) => (
                                        <tr key={bill.id} className="border-b hover:bg-gray-50">
                                            <td className="p-4">{bill.student.first_name} {bill.student.last_name}</td>
                                            <td className="p-4">{bill.term}</td>
                                            <td className="p-4">{bill.description}</td>
                                            <td className="p-4">₵{bill.amount}</td>
                                            <td className="p-4">{new Date(bill.due_date).toLocaleDateString()}</td>
                                            <td className="p-4">{getStatusBadge(bill.payment_status)}</td>
                                            <td className="p-4">
                                                <div className="flex space-x-2">
                                                    <Link href={`/admin/bills/${bill.id}/edit`}>
                                                        <Button variant="outline" size="sm">
                                                            <Edit className="w-4 h-4" />
                                                        </Button>
                                                    </Link>
                                                    <Button
                                                        variant="outline"
                                                        size="sm"
                                                        onClick={() => handleDelete(bill.id)}
                                                    >
                                                        <Trash2 className="w-4 h-4" />
                                                    </Button>
                                                    <Link href={`/admin/bills/${bill.id}/print`} target="_blank">
                                                        <Button variant="outline" size="sm">
                                                            <Printer className="w-4 h-4" />
                                                        </Button>
                                                    </Link>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}