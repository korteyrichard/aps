import React from 'react';
import { Head, useForm } from '@inertiajs/react';
import AuthenticatedLayout from '@/layouts/AuthenticatedLayout';
import { ExpenseType } from '@/types/index';
import AppLayout from '@/layouts/app-layout';


interface Props {
    expenses: {
        data: Array<{
            id: number;
            description: string;
            amount: string;
            expense_date: string;
            term: string;
            reference_number: string;
            status: string;
        }>;
        links: any;
    };
    filters: {
        term?: string;
        from_date?: string;
        to_date?: string;
    };
}

export default function Index({ expenses, filters }: Props) {
    const form = useForm(filters);

    const handleFilter = () => {
        form.get(route('admin.expenses.index'), {
            preserveState: true,
        });
    };

    return (
        <AppLayout>
            <Head title="Expenses" />

            <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
                <div className="px-4 py-6 sm:px-0">
                    <div className="flex justify-between items-center mb-6">
                        <h1 className="text-2xl font-semibold text-gray-900">Expenses</h1>
                        <a
                            href={route('admin.expenses.create')}
                            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                        >
                            Add New Expense
                        </a>
                    </div>

                    {/* Filters */}
                    <div className="bg-white shadow rounded-lg p-6 mb-6">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

                            <div>
                                <label className="block text-sm font-medium text-gray-700">Term</label>
                                <input
                                    type="text"
                                    className="mt-1 block w-full rounded-md border-gray-300"
                                    value={form.data.term}
                                    onChange={e => {
                                        form.setData('term', e.target.value);
                                        handleFilter();
                                    }}
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700">From Date</label>
                                <input
                                    type="date"
                                    className="mt-1 block w-full rounded-md border-gray-300"
                                    value={form.data.from_date}
                                    onChange={e => {
                                        form.setData('from_date', e.target.value);
                                        handleFilter();
                                    }}
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700">To Date</label>
                                <input
                                    type="date"
                                    className="mt-1 block w-full rounded-md border-gray-300"
                                    value={form.data.to_date}
                                    onChange={e => {
                                        form.setData('to_date', e.target.value);
                                        handleFilter();
                                    }}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Expenses Table */}
                    <div className="bg-white shadow rounded-lg overflow-hidden">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Description
                                    </th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Amount
                                    </th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Date
                                    </th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Term
                                    </th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {expenses.data.map((expense) => (
                                    <tr key={expense.id}>
                                        <td className="px-6 py-4 whitespace-nowrap">{expense.description}</td>
                                        <td className="px-6 py-4 whitespace-nowrap">{expense.amount}</td>
                                        <td className="px-6 py-4 whitespace-nowrap">{expense.expense_date}</td>
                                        <td className="px-6 py-4 whitespace-nowrap">{expense.term}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                            <a
                                                href={route('admin.expenses.edit', expense.id)}
                                                className="text-indigo-600 hover:text-indigo-900 mr-4"
                                            >
                                                Edit
                                            </a>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
