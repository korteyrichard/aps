import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { AdminBreadcrumb } from '@/components/admin-breadcrumb';
import { Plus, Search, Edit, Trash2, FileText } from 'lucide-react';

interface Student {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  gender: string;
  dob: string;
  phone: string;
  photo?: string;
  classroom: {
    name: string;
  };
}

interface StudentsIndexProps {
  students: {
    data: Student[];
    links: any[];
    current_page: number;
    last_page: number;
  };
  classrooms: Array<{
    id: number;
    name: string;
  }>;
  filters: {
    search?: string;
    classroom_id?: string;
  };
}

export default function StudentsIndex({ students, classrooms, filters }: StudentsIndexProps) {
  const [search, setSearch] = useState(filters.search || '');
  const [classroomId, setClassroomId] = useState(filters.classroom_id || 'all');

  const handleSearch = () => {
    router.get(route('admin.students.index'), { 
      search, 
      classroom_id: classroomId === 'all' ? '' : classroomId 
    }, {
      preserveState: true,
      replace: true,
    });
  };

  const handleDelete = (id: number) => {
    if (confirm('Are you sure you want to delete this student?')) {
      router.delete(route('admin.students.destroy', id));
    }
  };

  return (
    <AppLayout>
      <Head title="Students" />
      
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 -m-6 p-6">
        <AdminBreadcrumb items={[{ label: 'Students' }]} />
        
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-slate-800 mb-2">Student Management</h1>
            <p className="text-lg text-slate-600">Manage and track all student records</p>
          </div>
          <Link href={route('admin.students.create')}>
            <Button className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg hover:shadow-xl transition-all duration-200 px-6 py-3">
              <Plus className="h-5 w-5 mr-2" />
              Add New Student
            </Button>
          </Link>
        </div>

        <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm mb-6">
          <CardHeader className="bg-gradient-to-r from-slate-50 to-blue-50 rounded-t-lg border-b">
            <CardTitle className="text-slate-800 flex items-center gap-2">
              <Search className="h-5 w-5 text-blue-600" />
              Search & Filter Students
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <Input
                  placeholder="Search by name or email..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="h-12 text-lg border-slate-300 focus:border-blue-500 focus:ring-blue-500"
                />
              </div>
              <Select value={classroomId} onValueChange={setClassroomId}>
                <SelectTrigger className="w-full md:w-64 h-12 border-slate-300 focus:border-blue-500">
                  <SelectValue placeholder="Select classroom" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Classrooms</SelectItem>
                  {classrooms.map((classroom) => (
                    <SelectItem key={classroom.id} value={classroom.id.toString()}>
                      {classroom.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button onClick={handleSearch} className="h-12 px-8 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg">
                <Search className="h-5 w-5 mr-2" />
                Search
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gradient-to-r from-slate-100 to-blue-100">
                  <tr>
                    <th className="text-left p-6 font-semibold text-slate-700">Student</th>
                    <th className="text-left p-6 font-semibold text-slate-700">Contact</th>
                    <th className="text-left p-6 font-semibold text-slate-700">Details</th>
                    <th className="text-left p-6 font-semibold text-slate-700">Classroom</th>
                    <th className="text-left p-6 font-semibold text-slate-700">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {students.data.map((student, index) => (
                    <tr key={student.id} className="hover:bg-slate-50 transition-colors group">
                      <td className="p-6">
                        <div className="flex items-center space-x-4">
                          {student.photo ? (
                            <img 
                              src={`/storage/${student.photo}`} 
                              alt={`${student.first_name} ${student.last_name}`}
                              className="w-12 h-12 rounded-full object-cover"
                            />
                          ) : (
                            <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                              {student.first_name.charAt(0)}{student.last_name.charAt(0)}
                            </div>
                          )}
                          <div>
                            <Link href={route('admin.students.show', student.id)}>
                              <p className="font-semibold text-slate-800 text-lg hover:text-blue-600 cursor-pointer">
                                {student.first_name} {student.last_name}
                              </p>
                            </Link>
                            <p className="text-sm text-slate-600 capitalize">{student.gender}</p>
                          </div>
                        </div>
                      </td>
                      <td className="p-6">
                        <div>
                          <p className="font-medium text-slate-800">{student.email}</p>
                          <p className="text-sm text-slate-600">{student.phone}</p>
                        </div>
                      </td>
                      <td className="p-6">
                        <div>
                          <p className="font-medium text-slate-800">DOB: {new Date(student.dob).toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' })}</p>
                          <p className="text-sm text-slate-600">Student ID: #{student.id.toString().padStart(4, '0')}</p>
                        </div>
                      </td>
                      <td className="p-6">
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                          {student.classroom.name}
                        </span>
                      </td>
                      <td className="p-6">
                        <div className="flex gap-2">
                          <Link href={route('admin.students.show', student.id)}>
                            <Button variant="outline" size="sm" className="hover:bg-blue-50 hover:border-blue-300">
                              <FileText className="h-4 w-4" />
                            </Button>
                          </Link>
                          <Link href={route('admin.students.edit', student.id)}>
                            <Button variant="outline" size="sm" className="hover:bg-blue-50 hover:border-blue-300">
                              <Edit className="h-4 w-4" />
                            </Button>
                          </Link>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleDelete(student.id)}
                            className="hover:bg-red-50 hover:border-red-300 hover:text-red-600"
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