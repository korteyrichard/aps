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

interface FeeOption { id: number; description: string; amount: string; name?: string }

interface AcademicYear {
    id: number;
    name: string;
    start_date: string;
    end_date: string;
}

interface Props {
    students: Student[];
    fees: FeeOption[];
    academicYears: AcademicYear[];
}

export default function Create({ students, fees, academicYears }: Props) {
    const { data, setData, post, processing, errors } = useForm({
        student_id: '',
        academic_year_id: '',
        term: '',
        fees: [{ fee_id: '', description: '', amount: '' }] as Array<{ fee_id?: string, description: string, amount: string }>,
        description: '',
        due_date: '',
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
        post('/admin/bills');
    };

    return (
        <AppLayout>
            <Head title="Create Bill" />
            
            <div className="space-y-6">
                <div className="flex items-center space-x-4">
                    <Link href="/admin/bills">
                        <Button variant="outline" size="sm">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Back
                        </Button>
                    </Link>
                    <h1 className="text-3xl font-bold">Create Bill</h1>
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
                                <Label htmlFor="academic_year_id">Academic Year</Label>
                                <Select value={data.academic_year_id} onValueChange={(value) => setData('academic_year_id', value)}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select academic year" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {academicYears.map((year) => (
                                            <SelectItem key={year.id} value={year.id.toString()}>
                                                {year.name}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                {errors.academic_year_id && <p className="text-sm text-red-600">{errors.academic_year_id}</p>}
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
                                {data.fees.map((fee: any, idx: number) => (
                                    <div key={idx} className="flex space-x-2 items-center mb-2">
                                        <Select value={fee.fee_id?.toString() || ''} onValueChange={(val) => {
                                            const feesArr = [...data.fees];
                                            feesArr[idx].fee_id = val;
                                            const selected = fees.find((f: any) => f.id.toString() === val);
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
                                    <Button type="button" onClick={() => setData('fees', [...data.fees, { fee_id: '', description: '', amount: '' }])}>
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

                            <div className="flex space-x-4">
                                <Button type="submit" disabled={processing}>
                                    {processing ? 'Creating...' : 'Create Bill'}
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