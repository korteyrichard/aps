import { Head, Link, router } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Edit, CreditCard, Receipt } from 'lucide-react';
import AppLayout from '@/layouts/app-layout';

interface Student {
    id: number;
    first_name: string;
    last_name: string;
    email: string;
    phone: string;
    gender: string;
    dob: string;
    address: string;
    parent_name: string;
    parent_contact: string;
    photo?: string;
    classroom: {
        id: number;
        name: string;
    };
    bills: Array<{
        id: number;
        amount: string;
        description: string;
        due_date: string;
        payment_status: string;
    }>;
    payments: Array<{
        id: number;
        amount_paid: string;
        payment_date: string;
        bill?: {
            description?: string;
        } | null;
    }>;
}

interface Props {
    student: Student;
}

interface PropsWithBills {
    student: Student;
    availableBills?: Array<{
        id: number;
        description: string;
        amount: string;
    }>;
}

export default function Show({ student, availableBills }: PropsWithBills) {
    const getStatusBadge = (status: string) => {
        const variants = {
            unpaid: 'destructive',
            partial: 'secondary',
            paid: 'default',
        } as const;
        return <Badge variant={variants[status as keyof typeof variants]}>{status}</Badge>;
    };

    const totalBills = student.bills?.reduce((sum, bill) => sum + (parseFloat(bill.amount) || 0), 0) || 0;
    const totalPayments = student.payments?.reduce((sum, payment) => sum + (parseFloat(payment.amount_paid) || 0), 0) || 0;
    const outstandingBalance = totalBills - totalPayments;

    const handlePayBill = (billId: number) => {
        router.post(`/admin/bills/${billId}/pay`);
    };

    return (
        <AppLayout>
            <Head title={`${student.first_name} ${student.last_name}`} />
            
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                        <Link href="/admin/students">
                            <Button variant="outline" size="sm">
                                <ArrowLeft className="w-4 h-4 mr-2" />
                                Back
                            </Button>
                        </Link>
                        <h1 className="text-3xl font-bold">Student Details</h1>
                    </div>
                    <Link href={`/admin/students/${student.id}/edit`}>
                        <Button>
                            <Edit className="w-4 h-4 mr-2" />
                            Edit Student
                        </Button>
                    </Link>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Student Info */}
                    <Card className="lg:col-span-2">
                        <CardHeader>
                            <CardTitle>Personal Information</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="flex items-start space-x-6">
                                {student.photo ? (
                                    <img 
                                        src={`/storage/${student.photo}`} 
                                        alt={`${student.first_name} ${student.last_name}`}
                                        className="w-24 h-24 rounded-full object-cover"
                                    />
                                ) : (
                                    <div className="w-24 h-24 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-bold text-2xl">
                                        {student.first_name.charAt(0)}{student.last_name.charAt(0)}
                                    </div>
                                )}
                                <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="text-sm font-medium text-gray-500">Full Name</label>
                                        <p className="text-lg font-semibold">{student.first_name} {student.last_name}</p>
                                    </div>
                                    <div>
                                        <label className="text-sm font-medium text-gray-500">Gender</label>
                                        <p className="capitalize">{student.gender}</p>
                                    </div>
                                    <div>
                                        <label className="text-sm font-medium text-gray-500">Date of Birth</label>
                                        <p>{new Date(student.dob).toLocaleDateString()}</p>
                                    </div>
                                    <div>
                                        <label className="text-sm font-medium text-gray-500">Email</label>
                                        <p>{student.email}</p>
                                    </div>
                                    <div>
                                        <label className="text-sm font-medium text-gray-500">Phone</label>
                                        <p>{student.phone}</p>
                                    </div>
                                    <div>
                                        <label className="text-sm font-medium text-gray-500">Classroom</label>
                                        <p>{student.classroom.name}</p>
                                    </div>
                                    <div className="md:col-span-2">
                                        <label className="text-sm font-medium text-gray-500">Address</label>
                                        <p>{student.address}</p>
                                    </div>
                                    <div>
                                        <label className="text-sm font-medium text-gray-500">Parent Name</label>
                                        <p>{student.parent_name}</p>
                                    </div>
                                    <div>
                                        <label className="text-sm font-medium text-gray-500">Parent Contact</label>
                                        <p>{student.parent_contact}</p>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Financial Summary */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Financial Summary</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="p-4 bg-blue-50 rounded-lg">
                                <p className="text-sm text-blue-600">Total Bills</p>
                                <p className="text-2xl font-bold text-blue-700">₵{totalBills.toFixed(2)}</p>
                            </div>
                            <div className="p-4 bg-green-50 rounded-lg">
                                <p className="text-sm text-green-600">Total Payments</p>
                                <p className="text-2xl font-bold text-green-700">₵{totalPayments.toFixed(2)}</p>
                            </div>
                            <div className={`p-4 rounded-lg ${outstandingBalance > 0 ? 'bg-red-50' : 'bg-gray-50'}`}>
                                <p className={`text-sm ${outstandingBalance > 0 ? 'text-red-600' : 'text-gray-600'}`}>Outstanding Balance</p>
                                <p className={`text-2xl font-bold ${outstandingBalance > 0 ? 'text-red-700' : 'text-gray-700'}`}>
                                    ₵{outstandingBalance.toFixed(2)}
                                </p>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Bills */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center justify-between">
                            Bills & Fees
                            <Link href={`/admin/bills/create?student_id=${student.id}`}>
                                <Button size="sm">
                                    <Receipt className="w-4 h-4 mr-2" />
                                    Add Bill
                                </Button>
                            </Link>
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="mb-4">
                            <label className="text-sm font-medium">Assign Existing Bill</label>
                            <div className="flex space-x-2 mt-2">
                                <select id="assign_bill_select" className="border rounded p-2" defaultValue="">
                                    <option value="">Select a bill to assign</option>
                                    {availableBills?.map((b) => (
                                        <option key={b.id} value={b.id}> {b.description} — ₵{b.amount}</option>
                                    ))}
                                </select>
                                <Button onClick={() => {
                                    const select = document.getElementById('assign_bill_select') as HTMLSelectElement;
                                    if (!select || !select.value) return alert('Please select a bill');
                                    if (!confirm('Assign selected bill to this student?')) return;
                                    router.post(route('admin.students.assignBill', student.id), {
                                        bill_id: select.value
                                    });
                                }}>Assign</Button>
                            </div>
                        </div>
                        {student.bills && student.bills.length > 0 ? (
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead className="border-b">
                                        <tr>
                                            <th className="text-left p-3">Description</th>
                                            <th className="text-left p-3">Amount</th>
                                            <th className="text-left p-3">Due Date</th>
                                            <th className="text-left p-3">Status</th>
                                            <th className="text-left p-3">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {student.bills.map((bill) => (
                                            <tr key={bill.id} className="border-b">
                                                <td className="p-3">{bill.description}</td>
                                                <td className="p-3">₵{bill.amount}</td>
                                                <td className="p-3">{new Date(bill.due_date).toLocaleDateString()}</td>
                                                <td className="p-3">{getStatusBadge(bill.payment_status)}</td>
                                                <td className="p-3">
                                                    {bill.payment_status !== 'paid' && (
                                                        <Button 
                                                            size="sm" 
                                                            variant="outline"
                                                            onClick={() => handlePayBill(bill.id)}
                                                        >
                                                            <CreditCard className="w-4 h-4 mr-1" />
                                                            Mark as Paid
                                                        </Button>
                                                    )}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        ) : (
                            <p className="text-gray-500 text-center py-8">No bills found</p>
                        )}
                    </CardContent>
                </Card>

                {/* Payment History */}
                <Card>
                    <CardHeader>
                        <CardTitle>Payment History</CardTitle>
                    </CardHeader>
                    <CardContent>
                        {student.payments && student.payments.length > 0 ? (
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead className="border-b">
                                        <tr>
                                            <th className="text-left p-3">Date</th>
                                            <th className="text-left p-3">Description</th>
                                            <th className="text-left p-3">Amount</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {student.payments.map((payment) => (
                                            <tr key={payment.id} className="border-b">
                                                <td className="p-3">{new Date(payment.payment_date).toLocaleDateString()}</td>
                                                <td className="p-3">{payment.bill?.description ?? 'N/A'}</td>
                                                <td className="p-3">₵{payment.amount_paid}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        ) : (
                            <p className="text-gray-500 text-center py-8">No payments found</p>
                        )}
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}