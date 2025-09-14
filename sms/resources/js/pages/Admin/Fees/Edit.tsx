import { Head, useForm } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import InputError from '@/components/input-error';

interface Fee {
  id: number;
  classroom_id: number;
  amount: string;
  description: string;
}

interface EditFeeProps {
  fee: Fee;
  classrooms: Array<{
    id: number;
    name: string;
  }>;
}

export default function EditFee({ fee, classrooms }: EditFeeProps) {
  const { data, setData, put, processing, errors } = useForm({
  name: fee.name ?? '',
  amount: fee.amount,
  description: fee.description,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    put(route('admin.fees.update', fee.id));
  };

  return (
    <AppLayout>
      <Head title="Edit Fee" />
      
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Edit Fee</h1>
          <p className="text-muted-foreground">Update fee information</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Fee Information</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="description">Fee Description</Label>
                <Input
                  id="description"
                  value={data.description}
                  onChange={(e) => setData('description', e.target.value)}
                  placeholder="e.g., Monthly Tuition Fee, Registration Fee"
                />
                <InputError message={errors.description} />
              </div>

              <div>
                <Label htmlFor="name">Fee Name (optional)</Label>
                <Input
                  id="name"
                  value={data.name}
                  onChange={(e) => setData('name', e.target.value)}
                  placeholder="Optional friendly name for the fee"
                />
                <InputError message={errors.name} />
              </div>

              <div>
                <Label htmlFor="amount">Amount (GH₵)</Label>
                <Input
                  id="amount"
                  type="number"
                  step="0.01"
                  min="0"
                  value={data.amount}
                  onChange={(e) => setData('amount', e.target.value)}
                  placeholder="0.00"
                />
                <InputError message={errors.amount} />
              </div>

              <div className="flex gap-4">
                <Button type="submit" disabled={processing}>
                  Update Fee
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