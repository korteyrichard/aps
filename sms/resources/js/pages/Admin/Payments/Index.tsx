import { Head, Link, router } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { Plus, Edit, Trash2, Receipt } from 'lucide-react';

interface Payment {
  id: number;
  amount_paid: string;
  payment_date: string;
  student: {
    first_name: string;
    last_name: string;
  };
  fee?: {
    description?: string;
    classroom?: {
      name?: string;
    } | null;
  } | null;
}

interface PaymentsIndexProps {
  payments: {
    data: Payment[];
    links: any[];
    current_page: number;
    last_page: number;
  };
}

export default function PaymentsIndex({ payments }: PaymentsIndexProps) {
  const handleDelete = (id: number) => {
    if (confirm('Are you sure you want to delete this payment record?')) {
      router.delete(route('admin.payments.destroy', id));
    }
  };

  return (
    <AppLayout>
      <Head title="Payments" />
      
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">Payments</h1>
            <p className="text-muted-foreground">Manage payment records</p>
          </div>
          <Link href={route('admin.payments.create')}>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Record Payment
            </Button>
          </Link>
        </div>

        <Card>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="border-b">
                  <tr>
                    <th className="text-left p-4">Student</th>
                    <th className="text-left p-4">Fee Description</th>
                    <th className="text-left p-4">Classroom</th>
                    <th className="text-left p-4">Amount Paid</th>
                    <th className="text-left p-4">Payment Date</th>
                    <th className="text-left p-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {payments.data.map((payment) => (
                    <tr key={payment.id} className="border-b">
                      <td className="p-4 font-medium">
                        {payment.student.first_name} {payment.student.last_name}
                      </td>
                      <td className="p-4">{payment.fee?.description ?? 'N/A'}</td>
                      <td className="p-4">{payment.fee?.classroom?.name ?? 'N/A'}</td>
                      <td className="p-4 font-semibold text-green-600">GH₵{payment.amount_paid}</td>
                      <td className="p-4">{new Date(payment.payment_date).toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' })}</td>
                      <td className="p-4">
                        <div className="flex gap-2">
                          <Link href={route('admin.payments.receipt', payment.id)} target="_blank">
                            <Button variant="outline" size="sm" className="hover:bg-green-50 hover:border-green-300 hover:text-green-600">
                              <Receipt className="h-4 w-4" />
                            </Button>
                          </Link>
                          <Link href={route('admin.payments.edit', payment.id)}>
                            <Button variant="outline" size="sm">
                              <Edit className="h-4 w-4" />
                            </Button>
                          </Link>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleDelete(payment.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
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