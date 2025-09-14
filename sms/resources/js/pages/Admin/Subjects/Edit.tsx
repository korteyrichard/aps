import { Head, useForm } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import InputError from '@/components/input-error';

interface Subject {
  id: number;
  name: string;
  classroom_id: number;
  teachers: Array<{
    id: number;
    first_name: string;
    last_name: string;
  }>;
}

interface EditSubjectProps {
  subject: Subject;
  classrooms: Array<{
    id: number;
    name: string;
  }>;
  teachers: Array<{
    id: number;
    first_name: string;
    last_name: string;
  }>;
}

export default function EditSubject({ subject, classrooms, teachers }: EditSubjectProps) {
  const { data, setData, put, processing, errors } = useForm({
    name: subject.name,
    classroom_id: subject.classroom_id.toString(),
    teacher_ids: subject.teachers.map(t => t.id),
  });

  const handleTeacherToggle = (teacherId: number) => {
    const currentIds = data.teacher_ids;
    if (currentIds.includes(teacherId)) {
      setData('teacher_ids', currentIds.filter(id => id !== teacherId));
    } else {
      setData('teacher_ids', [...currentIds, teacherId]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    put(route('admin.subjects.update', subject.id));
  };

  return (
    <AppLayout>
      <Head title="Edit Subject" />
      
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Edit Subject</h1>
          <p className="text-muted-foreground">Update subject information</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Subject Information</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="name">Subject Name</Label>
                <Input
                  id="name"
                  value={data.name}
                  onChange={(e) => setData('name', e.target.value)}
                  placeholder="e.g., Mathematics, English, Science"
                />
                <InputError message={errors.name} />
              </div>

              <div>
                <Label htmlFor="classroom_id">Classroom</Label>
                <Select value={data.classroom_id} onValueChange={(value) => setData('classroom_id', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select classroom" />
                  </SelectTrigger>
                  <SelectContent>
                    {classrooms.map((classroom) => (
                      <SelectItem key={classroom.id} value={classroom.id.toString()}>
                        {classroom.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <InputError message={errors.classroom_id} />
              </div>

              <div>
                <Label>Teachers</Label>
                <div className="space-y-2 mt-2">
                  {teachers.map((teacher) => (
                    <div key={teacher.id} className="flex items-center space-x-2">
                      <Checkbox
                        id={`teacher-${teacher.id}`}
                        checked={data.teacher_ids.includes(teacher.id)}
                        onCheckedChange={() => handleTeacherToggle(teacher.id)}
                      />
                      <Label htmlFor={`teacher-${teacher.id}`} className="text-sm font-normal">
                        {teacher.first_name} {teacher.last_name}
                      </Label>
                    </div>
                  ))}
                </div>
                <InputError message={errors.teacher_ids} />
              </div>

              <div className="flex gap-4">
                <Button type="submit" disabled={processing}>
                  Update Subject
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