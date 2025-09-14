import { Head, Link, router } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { Plus, Edit, Trash2, Users, BookOpen } from 'lucide-react';

interface Classroom {
  id: number;
  name: string;
  class_teacher: {
    first_name: string;
    last_name: string;
  } | null;
  students_count: number;
  subjects_count: number;
}

interface ClassroomsIndexProps {
  classrooms: {
    data: Classroom[];
    links: any[];
    current_page: number;
    last_page: number;
  };
}

export default function ClassroomsIndex({ classrooms }: ClassroomsIndexProps) {
  const handleDelete = (id: number) => {
    if (confirm('Are you sure you want to delete this classroom?')) {
      router.delete(route('admin.classrooms.destroy', id));
    }
  };

  return (
    <AppLayout>
      <Head title="Classrooms" />
      
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">Classrooms</h1>
            <p className="text-muted-foreground">Manage classroom records</p>
          </div>
          <Link href={route('admin.classrooms.create')}>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Classroom
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {classrooms.data.map((classroom) => (
            <Card key={classroom.id}>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>{classroom.name}</span>
                  <div className="flex gap-2">
                    <Link href={route('admin.classrooms.edit', classroom.id)}>
                      <Button variant="outline" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                    </Link>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDelete(classroom.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-muted-foreground">Class Teacher</p>
                    <p className="font-medium">
                      {classroom.class_teacher 
                        ? `${classroom.class_teacher.first_name} ${classroom.class_teacher.last_name}`
                        : 'Not assigned'
                      }
                    </p>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-blue-600" />
                      <span className="text-sm">{classroom.students_count} Students</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <BookOpen className="h-4 w-4 text-green-600" />
                      <span className="text-sm">{classroom.subjects_count} Subjects</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}