import { Head, Link, useForm } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft } from 'lucide-react';
import AppLayout from '@/layouts/app-layout';

interface Student {
    id: number;
    first_name: string;
    last_name: string;
}

interface Bill {
    id: number;
    student_id: number;
    term: string;
    amount: string;
    description: string;
    due_date: string;
    payment_status: string;
    outstanding_balance: string;
    student: Student;
    fees?: Array<{
        id?: number;
        description: string;
        amount: string;
    }>;
}

interface FeeOption { id: number; description: string; amount: string; name?: string }

interface BillFeeFormData {
    fee_id?: string;
    description: string;
    amount: string;
}

interface Props {
    bill: Bill;
    students: Student[];
    fees: FeeOption[];
}

export default function Edit({ bill, students, fees }: Props) {
    const { data, setData, put, processing, errors } = useForm({
        student_id: bill.student_id.toString(),
        term: bill.term,
        fees: bill.fees?.length 
            ? bill.fees.map((f) => ({ 
                fee_id: f.id?.toString() ?? '', 
                description: f.description, 
                amount: f.amount 
              } as BillFeeFormData))
            : [{ description: '', amount: '' } as BillFeeFormData],
        description: bill.description,
        due_date: bill.due_date,
        payment_status: bill.payment_status,
    });

    const computeTotal = () => {
        const total = data.fees.reduce((acc: number, f: any) => {
            let amt = parseFloat(f.amount) || 0;
            if (!amt && f.fee_id) {
                const sel = fees.find((x: any) => x.id.toString() === f.fee_id.toString());
                amt = sel ? parseFloat(sel.amount) || 0 : 0;
            }
            return acc + amt;
        }, 0);
        return total.toFixed(2);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put(`/admin/bills/${bill.id}`);
    };

    return (
        <AppLayout>
            <Head title="Edit Bill" />
            
            <div className="space-y-6">
                <div className="flex items-center space-x-4">
                    <Link href="/admin/bills">
                        <Button variant="outline" size="sm">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Back
                        </Button>
                    </Link>
                    <h1 className="text-3xl font-bold">Edit Bill</h1>
                </div>

                <Card className="max-w-2xl">
                    <CardHeader>
                        <CardTitle>Bill Information</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <Label htmlFor="student_id">Student</Label>
                                <Select value={data.student_id} onValueChange={(value) => setData('student_id', value)}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select a student" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {students.map((student) => (
                                            <SelectItem key={student.id} value={student.id.toString()}>
                                                {student.first_name} {student.last_name}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                {errors.student_id && <p className="text-sm text-red-600">{errors.student_id}</p>}
                            </div>

                            <div>
                                <Label htmlFor="term">Term</Label>
                                <Select value={data.term} onValueChange={(value) => setData('term', value)}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select term" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="First Term">First Term</SelectItem>
                                        <SelectItem value="Second Term">Second Term</SelectItem>
                                        <SelectItem value="Third Term">Third Term</SelectItem>
                                    </SelectContent>
                                </Select>
                                {errors.term && <p className="text-sm text-red-600">{errors.term}</p>}
                            </div>

                            <div>
                                <Label htmlFor="description">Description</Label>
                                <Input
                                    id="description"
                                    value={data.description}
                                    onChange={(e) => setData('description', e.target.value)}
                                    placeholder="Enter bill description"
                                />
                                {errors.description && <p className="text-sm text-red-600">{errors.description}</p>}
                            </div>

                            <div>
                                <Label>Fees</Label>
                                {data.fees.map((fee: BillFeeFormData, idx: number) => (
                                    <div key={idx} className="flex space-x-2 items-center mb-2">
                                        <Select value={fee.fee_id?.toString() || ''} onValueChange={(val) => {
                                            const feesArr = [...data.fees];
                                            feesArr[idx].fee_id = val;
                                            const selected = fees.find((f) => f.id.toString() === val);
                                            if (selected) {
                                                feesArr[idx].description = selected.description || selected.name || '';
                                                feesArr[idx].amount = selected.amount;
                                            }
                                            setData('fees', feesArr);
                                        }}>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select fee" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {fees.map((f) => (
                                                    <SelectItem key={f.id} value={f.id.toString()}>
                                                        {f.name ? `${f.name} — ${f.description}` : f.description} — ₵{f.amount}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>

                                        <Input
                                            placeholder="Description"
                                            value={fee.description}
                                            onChange={(e) => {
                                                const fees = [...data.fees];
                                                fees[idx].description = e.target.value;
                                                setData('fees', fees);
                                            }}
                                        />

                                        <Input
                                            type="number"
                                            step="0.01"
                                            placeholder="Amount"
                                            value={fee.amount}
                                                readOnly
                                                aria-readonly
                                        />

                                        <Button variant="outline" size="sm" onClick={() => {
                                            const fees = data.fees.filter((_: any, i: number) => i !== idx);
                                            setData('fees', fees);
                                        }}>
                                            Remove
                                        </Button>
                                    </div>
                                ))}

                                <div className="mt-2">
                                    <Button type="button" onClick={() => setData('fees', [...data.fees, { description: '', amount: '' } as BillFeeFormData])}>
                                        Add Fee
                                    </Button>
                                </div>

                                <p className="mt-2 font-semibold">Total: ₵{computeTotal()}</p>
                                {errors.fees && <p className="text-sm text-red-600">{errors.fees}</p>}
                            </div>

                            <div>
                                <Label htmlFor="due_date">Due Date</Label>
                                <Input
                                    id="due_date"
                                    type="date"
                                    value={data.due_date}
                                    onChange={(e) => setData('due_date', e.target.value)}
                                />
                                {errors.due_date && <p className="text-sm text-red-600">{errors.due_date}</p>}
                            </div>

                            <div>
                                <Label htmlFor="payment_status">Payment Status</Label>
                                <Select value={data.payment_status} onValueChange={(value) => setData('payment_status', value)}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select payment status" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="unpaid">Unpaid</SelectItem>
                                        <SelectItem value="partial">Partial</SelectItem>
                                        <SelectItem value="paid">Paid</SelectItem>
                                    </SelectContent>
                                </Select>
                                {errors.payment_status && <p className="text-sm text-red-600">{errors.payment_status}</p>}
                            </div>

                            <div className="flex space-x-4">
                                <Button type="submit" disabled={processing}>
                                    {processing ? 'Updating...' : 'Update Bill'}
                                </Button>
                                <Link href="/admin/bills">
                                    <Button variant="outline" type="button">
                                        Cancel
                                    </Button>
                                </Link>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}