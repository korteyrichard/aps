import { Head, useForm } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import InputError from '@/components/input-error';

interface Payment {
  id: number;
  student_id: number;
  fee_id: number;
  amount_paid: string;
  payment_date: string;
}

interface EditPaymentProps {
  payment: Payment;
  students: Array<{
    id: number;
    first_name: string;
    last_name: string;
    classroom: {
      name: string;
    };
  }>;
  fees: Array<{
    id: number;
    description: string;
    amount: string;
    classroom: {
      name: string;
    };
  }>;
}

export default function EditPayment({ payment, students, fees }: EditPaymentProps) {
  const { data, setData, put, processing, errors } = useForm({
    student_id: payment.student_id.toString(),
    fee_id: payment.fee_id.toString(),
    amount_paid: payment.amount_paid,
    payment_date: payment.payment_date,
  });

  const selectedFee = fees.find(fee => fee.id.toString() === data.fee_id);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    put(route('admin.payments.update', payment.id));
  };

  return (
    <AppLayout>
      <Head title="Edit Payment" />
      
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Edit Payment</h1>
          <p className="text-muted-foreground">Update payment information</p>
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
                <Label htmlFor="fee_id">Fee</Label>
                <Select value={data.fee_id} onValueChange={(value) => {
                  setData('fee_id', value);
                  const fee = fees.find(f => f.id.toString() === value);
                  if (fee) {
                    setData('amount_paid', fee.amount);
                  }
                }}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select fee" />
                  </SelectTrigger>
                  <SelectContent>
                    {fees.map((fee) => (
                      <SelectItem key={fee.id} value={fee.id.toString()}>
                        {fee.description} - {fee.classroom.name} (${fee.amount})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <InputError message={errors.fee_id} />
              </div>

              <div>
                <Label htmlFor="amount_paid">Amount Paid ($)</Label>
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
                {selectedFee && (
                  <p className="text-sm text-muted-foreground mt-1">
                    Fee amount: ${selectedFee.amount}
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
                  Update Payment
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