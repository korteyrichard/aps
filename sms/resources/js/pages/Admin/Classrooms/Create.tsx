import { Head, useForm } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import InputError from '@/components/input-error';

interface CreateClassroomProps {
  teachers: Array<{
    id: number;
    first_name: string;
    last_name: string;
  }>;
}

export default function CreateClassroom({ teachers }: CreateClassroomProps) {
  const { data, setData, post, processing, errors } = useForm({
    name: '',
    class_teacher_id: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = {
      ...data,
      class_teacher_id: data.class_teacher_id === 'none' ? null : data.class_teacher_id
    };
    post(route('admin.classrooms.store'), {
      data: formData
    });
  };

  return (
    <AppLayout>
      <Head title="Create Classroom" />
      
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Create Classroom</h1>
          <p className="text-muted-foreground">Add a new classroom to the system</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Classroom Information</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="name">Classroom Name</Label>
                <Input
                  id="name"
                  value={data.name}
                  onChange={(e) => setData('name', e.target.value)}
                  placeholder="e.g., Grade 1A, Class 5B"
                />
                <InputError message={errors.name} />
              </div>

              <div>
                <Label htmlFor="class_teacher_id">Class Teacher (Optional)</Label>
                <Select value={data.class_teacher_id} onValueChange={(value) => setData('class_teacher_id', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a teacher" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">No teacher assigned</SelectItem>
                    {teachers.map((teacher) => (
                      <SelectItem key={teacher.id} value={teacher.id.toString()}>
                        {teacher.first_name} {teacher.last_name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <InputError message={errors.class_teacher_id} />
              </div>

              <div className="flex gap-4">
                <Button type="submit" disabled={processing}>
                  Create Classroom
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