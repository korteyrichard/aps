import { Head, Link, router } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { Plus, Edit, Trash2 } from 'lucide-react';

interface Subject {
  id: number;
  name: string;
  classroom: {
    name: string;
  };
  teachers: Array<{
    first_name: string;
    last_name: string;
  }>;
}

interface SubjectsIndexProps {
  subjects: {
    data: Subject[];
    links: any[];
    current_page: number;
    last_page: number;
  };
}

export default function SubjectsIndex({ subjects }: SubjectsIndexProps) {
  const handleDelete = (id: number) => {
    if (confirm('Are you sure you want to delete this subject?')) {
      router.delete(route('admin.subjects.destroy', id));
    }
  };

  return (
    <AppLayout>
      <Head title="Subjects" />
      
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">Subjects</h1>
            <p className="text-muted-foreground">Manage subject records</p>
          </div>
          <Link href={route('admin.subjects.create')}>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Subject
            </Button>
          </Link>
        </div>

        <Card>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="border-b">
                  <tr>
                    <th className="text-left p-4">Subject Name</th>
                    <th className="text-left p-4">Classroom</th>
                    <th className="text-left p-4">Teachers</th>
                    <th className="text-left p-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {subjects.data.map((subject) => (
                    <tr key={subject.id} className="border-b">
                      <td className="p-4 font-medium">{subject.name}</td>
                      <td className="p-4">{subject.classroom.name}</td>
                      <td className="p-4">
                        {subject.teachers.length > 0 ? (
                          <div className="space-y-1">
                            {subject.teachers.map((teacher, index) => (
                              <div key={index} className="text-sm">
                                {teacher.first_name} {teacher.last_name}
                              </div>
                            ))}
                          </div>
                        ) : (
                          <span className="text-muted-foreground">No teachers assigned</span>
                        )}
                      </td>
                      <td className="p-4">
                        <div className="flex gap-2">
                          <Link href={route('admin.subjects.edit', subject.id)}>
                            <Button variant="outline" size="sm">
                              <Edit className="h-4 w-4" />
                            </Button>
                          </Link>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleDelete(subject.id)}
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