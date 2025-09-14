import React from 'react';
import { Head, useForm } from '@inertiajs/react';
import { ExpenseType } from '@/types/index';
import AppLayout from '@/layouts/app-layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ArrowLeft } from 'lucide-react';
import { Link } from '@inertiajs/react';


interface Props {}

export default function Create() {
    const form = useForm({
        description: '',
        amount: '',
        expense_date: '',
        term: '',
        reference_number: '',
        notes: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        form.post(route('admin.expenses.store'));
    };

    return (
        <AppLayout>
            <Head title="Create Expense" />

            <div className="container max-w-4xl py-6">
                <div className="mb-6 flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold">Create New Expense</h1>
                        <p className="text-muted-foreground">Add a new expense record to the system</p>
                    </div>
                    <Link href={route('admin.expenses.index')}>
                        <Button variant="outline" size="sm">
                            <ArrowLeft className="mr-2 h-4 w-4" />
                            Back to Expenses
                        </Button>
                    </Link>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Expense Details</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                                <div className="space-y-2">
                                    <Label htmlFor="amount">Amount</Label>
                                    <Input
                                        id="amount"
                                        type="number"
                                        step="0.01"
                                        value={form.data.amount}
                                        onChange={e => form.setData('amount', e.target.value)}
                                        placeholder="Enter amount"
                                    />
                                    {form.errors.amount && (
                                        <p className="text-sm text-destructive">{form.errors.amount}</p>
                                    )}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="description">Description</Label>
                                    <Input
                                        id="description"
                                        value={form.data.description}
                                        onChange={e => form.setData('description', e.target.value)}
                                        placeholder="Enter description"
                                    />
                                    {form.errors.description && (
                                        <p className="text-sm text-destructive">{form.errors.description}</p>
                                    )}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="expense_date">Date</Label>
                                    <Input
                                        id="expense_date"
                                        type="date"
                                        value={form.data.expense_date}
                                        onChange={e => form.setData('expense_date', e.target.value)}
                                    />
                                    {form.errors.expense_date && (
                                        <p className="text-sm text-destructive">{form.errors.expense_date}</p>
                                    )}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="term">Term</Label>
                                    <Input
                                        id="term"
                                        value={form.data.term}
                                        onChange={e => form.setData('term', e.target.value)}
                                        placeholder="Enter term"
                                    />
                                    {form.errors.term && (
                                        <p className="text-sm text-destructive">{form.errors.term}</p>
                                    )}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="reference_number">Reference Number</Label>
                                    <Input
                                        id="reference_number"
                                        value={form.data.reference_number}
                                        onChange={e => form.setData('reference_number', e.target.value)}
                                        placeholder="Enter reference number"
                                    />
                                    {form.errors.reference_number && (
                                        <p className="text-sm text-destructive">{form.errors.reference_number}</p>
                                    )}
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="notes">Notes</Label>
                                <Textarea
                                    id="notes"
                                    rows={4}
                                    value={form.data.notes}
                                    onChange={e => form.setData('notes', e.target.value)}
                                    placeholder="Enter additional notes"
                                    className="resize-none"
                                />
                                {form.errors.notes && (
                                    <p className="text-sm text-destructive">{form.errors.notes}</p>
                                )}
                            </div>

                            <div className="flex justify-end space-x-4">
                                <Button variant="outline" type="button" asChild>
                                    <Link href={route('admin.expenses.index')}>Cancel</Link>
                                </Button>
                                <Button type="submit" disabled={form.processing}>
                                    {form.processing ? 'Creating...' : 'Create Expense'}
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
