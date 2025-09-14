import { Head, useForm } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import InputError from '@/components/input-error';

interface Classroom {
  id: number;
  name: string;
  class_teacher_id: number | null;
}

interface EditClassroomProps {
  classroom: Classroom;
  teachers: Array<{
    id: number;
    first_name: string;
    last_name: string;
  }>;
}

export default function EditClassroom({ classroom, teachers }: EditClassroomProps) {
  const { data, setData, put, processing, errors } = useForm({
    name: classroom.name,
    class_teacher_id: classroom.class_teacher_id?.toString() || 'none',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = {
      ...data,
      class_teacher_id: data.class_teacher_id === 'none' ? null : data.class_teacher_id
    };
    put(route('admin.classrooms.update', classroom.id), {
      data: formData
    });
  };

  return (
    <AppLayout>
      <Head title="Edit Classroom" />
      
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Edit Classroom</h1>
          <p className="text-muted-foreground">Update classroom information</p>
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
                  Update Classroom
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