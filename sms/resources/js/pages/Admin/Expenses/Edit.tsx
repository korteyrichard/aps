import React from 'react';
import { Head, useForm } from '@inertiajs/react';
import AuthenticatedLayout from '@/layouts/AuthenticatedLayout';
import { ExpenseType } from '@/types/index';
import AppLayout from '@/layouts/app-layout';


interface Props {
    expense: {
        id: number;
        description: string;
        amount: string;
        expense_date: string;
        term: string;
        reference_number: string;
        notes: string;
    };
}

export default function Edit({ expense }: Props) {
    const form = useForm({
        description: expense.description,
        amount: expense.amount,
        expense_date: expense.expense_date,
        term: expense.term || '',
        reference_number: expense.reference_number || '',
        notes: expense.notes || '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        form.put(route('admin.expenses.update', expense.id));
    };

    return (
        <AppLayout>
            <Head title="Edit Expense" />

            <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
                <div className="px-4 py-6 sm:px-0">
                    <div className="mb-6">
                        <h1 className="text-2xl font-semibold text-gray-900">Edit Expense</h1>
                    </div>

                    <form onSubmit={handleSubmit} className="bg-white shadow rounded-lg p-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                            <div>
                                <label className="block text-sm font-medium text-gray-700">
                                    Description
                                </label>
                                <input
                                    type="text"
                                    className="mt-1 block w-full rounded-md border-gray-300"
                                    value={form.data.description}
                                    onChange={e => form.setData('description', e.target.value)}
                                />
                                {form.errors.description && (
                                    <p className="mt-1 text-sm text-red-600">{form.errors.description}</p>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700">
                                    Amount
                                </label>
                                <input
                                    type="number"
                                    step="0.01"
                                    className="mt-1 block w-full rounded-md border-gray-300"
                                    value={form.data.amount}
                                    onChange={e => form.setData('amount', e.target.value)}
                                />
                                {form.errors.amount && (
                                    <p className="mt-1 text-sm text-red-600">{form.errors.amount}</p>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700">
                                    Date
                                </label>
                                <input
                                    type="date"
                                    className="mt-1 block w-full rounded-md border-gray-300"
                                    value={form.data.expense_date}
                                    onChange={e => form.setData('expense_date', e.target.value)}
                                />
                                {form.errors.expense_date && (
                                    <p className="mt-1 text-sm text-red-600">{form.errors.expense_date}</p>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700">
                                    Term
                                </label>
                                <input
                                    type="text"
                                    className="mt-1 block w-full rounded-md border-gray-300"
                                    value={form.data.term}
                                    onChange={e => form.setData('term', e.target.value)}
                                />
                                {form.errors.term && (
                                    <p className="mt-1 text-sm text-red-600">{form.errors.term}</p>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700">
                                    Reference Number
                                </label>
                                <input
                                    type="text"
                                    className="mt-1 block w-full rounded-md border-gray-300"
                                    value={form.data.reference_number}
                                    onChange={e => form.setData('reference_number', e.target.value)}
                                />
                                {form.errors.reference_number && (
                                    <p className="mt-1 text-sm text-red-600">{form.errors.reference_number}</p>
                                )}
                            </div>

                            <div className="col-span-2">
                                <label className="block text-sm font-medium text-gray-700">
                                    Notes
                                </label>
                                <textarea
                                    className="mt-1 block w-full rounded-md border-gray-300"
                                    rows={3}
                                    value={form.data.notes}
                                    onChange={e => form.setData('notes', e.target.value)}
                                />
                                {form.errors.notes && (
                                    <p className="mt-1 text-sm text-red-600">{form.errors.notes}</p>
                                )}
                            </div>
                        </div>

                        <div className="mt-6 flex items-center justify-end">
                            <button
                                type="submit"
                                className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                                disabled={form.processing}
                            >
                                Update Expense
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </AppLayout>
    );
}
