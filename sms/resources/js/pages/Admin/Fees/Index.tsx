import { Head, Link, router } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { Plus, Edit, Trash2 } from 'lucide-react';

interface Fee {
  id: number;
  amount: string;
  description: string;
  classroom: {
    name: string;
  };
}

interface FeesIndexProps {
  fees: {
    data: Fee[];
    links: any[];
    current_page: number;
    last_page: number;
  };
}

export default function FeesIndex({ fees }: FeesIndexProps) {
  const handleDelete = (id: number) => {
    if (confirm('Are you sure you want to delete this fee?')) {
      router.delete(route('admin.fees.destroy', id));
    }
  };

  return (
    <AppLayout>
      <Head title="Fees" />
      
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">Fees</h1>
            <p className="text-muted-foreground">Manage fee structures</p>
          </div>
          <Link href={route('admin.fees.create')}>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Fee
            </Button>
          </Link>
        </div>

        <Card>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="border-b">
                  <tr>
                    <th className="text-left p-4">Description</th>
                    <th className="text-left p-4">Amount</th>
                    <th className="text-left p-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {fees.data.map((fee) => (
                    <tr key={fee.id} className="border-b">
                      <td className="p-4 font-medium">{fee.description}</td>
                      <td className="p-4 font-semibold">GH₵{fee.amount}</td>
                      <td className="p-4">
                        <div className="flex gap-2">
                          <Link href={route('admin.fees.edit', fee.id)}>
                            <Button variant="outline" size="sm">
                              <Edit className="h-4 w-4" />
                            </Button>
                          </Link>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleDelete(fee.id)}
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