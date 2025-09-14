import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { Plus, Search, Edit, Trash2, FileText } from 'lucide-react';

interface Teacher {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  gender: string;
  phone: string;
  hire_date: string;
  photo?: string;
  subjects: Array<{
    name: string;
    classroom: {
      name: string;
    };
  }>;
}

interface TeachersIndexProps {
  teachers: {
    data: Teacher[];
    links: any[];
    current_page: number;
    last_page: number;
  };
  filters: {
    search?: string;
  };
}

export default function TeachersIndex({ teachers, filters }: TeachersIndexProps) {
  const [search, setSearch] = useState(filters.search || '');

  const handleSearch = () => {
    router.get(route('admin.teachers.index'), { search }, {
      preserveState: true,
      replace: true,
    });
  };

  const handleDelete = (id: number) => {
    if (confirm('Are you sure you want to delete this teacher?')) {
      router.delete(route('admin.teachers.destroy', id));
    }
  };

  return (
    <AppLayout>
      <Head title="Teachers" />
      
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">Teachers</h1>
            <p className="text-muted-foreground">Manage teacher records</p>
          </div>
          <Link href={route('admin.teachers.create')}>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Teacher
            </Button>
          </Link>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Search Teachers</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-4">
              <Input
                placeholder="Search teachers..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="max-w-sm"
              />
              <Button onClick={handleSearch}>
                <Search className="h-4 w-4 mr-2" />
                Search
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="border-b">
                  <tr>
                    <th className="text-left p-4">Name</th>
                    <th className="text-left p-4">Email</th>
                    <th className="text-left p-4">Phone</th>
                    <th className="text-left p-4">Hire Date</th>
                    <th className="text-left p-4">Subjects</th>
                    <th className="text-left p-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {teachers.data.map((teacher) => (
                    <tr key={teacher.id} className="border-b">
                      <td className="p-4">
                        <div className="flex items-center space-x-3">
                          {teacher.photo ? (
                            <img 
                              src={`/storage/${teacher.photo}`} 
                              alt={`${teacher.first_name} ${teacher.last_name}`}
                              className="w-10 h-10 rounded-full object-cover"
                            />
                          ) : (
                            <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-teal-600 rounded-full flex items-center justify-center text-white font-bold">
                              {teacher.first_name.charAt(0)}{teacher.last_name.charAt(0)}
                            </div>
                          )}
                          <span className="font-medium">
                            {teacher.first_name} {teacher.last_name}
                          </span>
                        </div>
                      </td>
                      <td className="p-4">{teacher.email}</td>
                      <td className="p-4">{teacher.phone}</td>
                      <td className="p-4">{new Date(teacher.hire_date).toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' })}</td>
                      <td className="p-4">
                        {teacher.subjects.length > 0 ? (
                          <div className="space-y-1">
                            {teacher.subjects.map((subject, index) => (
                              <div key={index} className="text-sm">
                                {subject.name} ({subject.classroom.name})
                              </div>
                            ))}
                          </div>
                        ) : (
                          <span className="text-muted-foreground">No subjects assigned</span>
                        )}
                      </td>
                      <td className="p-4">
                        <div className="flex gap-2">
                          <Link href={route('admin.teachers.show', teacher.id)}>
                            <Button variant="outline" size="sm">
                              <FileText className="h-4 w-4" />
                            </Button>
                          </Link>
                          <Link href={route('admin.teachers.edit', teacher.id)}>
                            <Button variant="outline" size="sm">
                              <Edit className="h-4 w-4" />
                            </Button>
                          </Link>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleDelete(teacher.id)}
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