import { Head, useForm } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import InputError from '@/components/input-error';

interface CreatePaymentProps {
  students: Array<{
    id: number;
    first_name: string;
    last_name: string;
    classroom: {
      name: string;
    };
  }>;
  bills: Array<{
    id: number;
    description: string;
    amount: string;
    outstanding_balance: string;
  }>;
}

export default function CreatePayment({ students, bills = [] }: CreatePaymentProps) {
  const { data, setData, post, processing, errors } = useForm({
    student_id: '',
    bill_id: '',
    amount_paid: '',
    payment_date: new Date().toISOString().split('T')[0],
  });

  const selectedBill = bills.find(bill => bill.id.toString() === data.bill_id);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    post(route('admin.payments.store'));
  };

  return (
    <AppLayout>
      <Head title="Record Payment" />
      
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Record Payment</h1>
          <p className="text-muted-foreground">Record a new payment from a student</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Payment Information</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="student_id">Student</Label>
                <Select value={data.student_id} onValueChange={(value) => setData('student_id', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select student" />
                  </SelectTrigger>
                  <SelectContent>
                    {students.map((student) => (
                      <SelectItem key={student.id} value={student.id.toString()}>
                        {student.first_name} {student.last_name} ({student.classroom.name})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <InputError message={errors.student_id} />
              </div>

              <div>
                <Label htmlFor="bill_id">Bill</Label>
                <Select value={data.bill_id} onValueChange={(value) => {
                  setData('bill_id', value);
                  const bill = bills.find(b => b.id.toString() === value);
                  if (bill) {
                    setData('amount_paid', bill.outstanding_balance);
                  }
                }}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select bill" />
                  </SelectTrigger>
                  <SelectContent>
                    {bills.map((bill) => (
                      <SelectItem key={bill.id} value={bill.id.toString()}>
                        {bill.description} (Outstanding: GH₵{bill.outstanding_balance})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <InputError message={errors.bill_id} />
              </div>

              <div>
                <Label htmlFor="amount_paid">Amount Paid (GH₵)</Label>
                <Input
                  id="amount_paid"
                  type="number"
                  step="0.01"
                  min="0"
                  value={data.amount_paid}
                  onChange={(e) => setData('amount_paid', e.target.value)}
                  placeholder="0.00"
                />
                <InputError message={errors.amount_paid} />
                {selectedBill && (
                  <p className="text-sm text-muted-foreground mt-1">
                    Bill amount: GH₵{selectedBill.amount}
                  </p>
                )}
              </div>

              <div>
                <Label htmlFor="payment_date">Payment Date</Label>
                <Input
                  id="payment_date"
                  type="date"
                  value={data.payment_date}
                  onChange={(e) => setData('payment_date', e.target.value)}
                />
                <InputError message={errors.payment_date} />
              </div>

              <div className="flex gap-4">
                <Button type="submit" disabled={processing}>
                  Record Payment
                </Button>
                <Button type="button" variant="outline" onClick={() => window.history.back()}>
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}