import { Head, useForm } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import AppLayout from '@/layouts/app-layout';
import InputError from '@/components/input-error';

interface Student {
  id: number;
  first_name: string;
  last_name: string;
  gender: string;
  dob: string;
  address: string;
  email: string;
  phone: string;
  classroom_id: number;
  parent_name: string;
  parent_contact: string;
  photo?: string;
}

interface EditStudentProps {
  student: Student;
  classrooms: Array<{
    id: number;
    name: string;
  }>;
}

export default function EditStudent({ student, classrooms }: EditStudentProps) {
  const { data, setData, post, put, processing, errors } = useForm({
    _method: 'PUT' as const,
    first_name: student.first_name,
    last_name: student.last_name,
    gender: student.gender,
    dob: student.dob,
    address: student.address,
    email: student.email,
    phone: student.phone,
    classroom_id: student.classroom_id.toString(),
    parent_name: student.parent_name,
    parent_contact: student.parent_contact,
    photo: null as File | null,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // When sending files (FormData) some servers / PHP don't populate
    // request data for actual PUT requests. Use POST with a _method override
    // so Laravel correctly parses multipart/form-data.
    post(route('admin.students.update', student.id), {
      forceFormData: true
    });
  };

  return (
    <AppLayout>
      <Head title="Edit Student" />
      
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Edit Student</h1>
          <p className="text-muted-foreground">Update student information</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Student Information</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="first_name">First Name</Label>
                  <Input
                    id="first_name"
                    value={data.first_name}
                    onChange={(e) => setData('first_name', e.target.value)}
                  />
                  <InputError message={errors.first_name} />
                </div>
                <div>
                  <Label htmlFor="last_name">Last Name</Label>
                  <Input
                    id="last_name"
                    value={data.last_name}
                    onChange={(e) => setData('last_name', e.target.value)}
                  />
                  <InputError message={errors.last_name} />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="gender">Gender</Label>
                  <Select value={data.gender} onValueChange={(value) => setData('gender', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select gender" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                    </SelectContent>
                  </Select>
                  <InputError message={errors.gender} />
                </div>
                <div>
                  <Label htmlFor="dob">Date of Birth</Label>
                  <Input
                    id="dob"
                    type="date"
                    value={data.dob}
                    onChange={(e) => setData('dob', e.target.value)}
                  />
                  <InputError message={errors.dob} />
                </div>
              </div>

              <div>
                <Label htmlFor="address">Address</Label>
                <Textarea
                  id="address"
                  value={data.address}
                  onChange={(e) => setData('address', e.target.value)}
                />
                <InputError message={errors.address} />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={data.email}
                    onChange={(e) => setData('email', e.target.value)}
                  />
                  <InputError message={errors.email} />
                </div>
                <div>
                  <Label htmlFor="phone">Phone</Label>
                  <Input
                    id="phone"
                    value={data.phone}
                    onChange={(e) => setData('phone', e.target.value)}
                  />
                  <InputError message={errors.phone} />
                </div>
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

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="parent_name">Parent Name</Label>
                  <Input
                    id="parent_name"
                    value={data.parent_name}
                    onChange={(e) => setData('parent_name', e.target.value)}
                  />
                  <InputError message={errors.parent_name} />
                </div>
                <div>
                  <Label htmlFor="parent_contact">Parent Contact</Label>
                  <Input
                    id="parent_contact"
                    value={data.parent_contact}
                    onChange={(e) => setData('parent_contact', e.target.value)}
                  />
                  <InputError message={errors.parent_contact} />
                </div>
              </div>

              <div>
                <Label htmlFor="photo">Profile Photo</Label>
                {student.photo && (
                  <div className="mb-2">
                    <img 
                      src={`/storage/${student.photo}`} 
                      alt="Current photo" 
                      className="w-20 h-20 object-cover rounded-md"
                    />
                    <p className="text-sm text-muted-foreground">Current photo</p>
                  </div>
                )}
                <Input
                  id="photo"
                  type="file"
                  accept="image/jpeg,image/jpg,image/png"
                  onChange={(e) => setData('photo', e.target.files?.[0] || null)}
                />
                <p className="text-sm text-muted-foreground mt-1">
                  Accepted formats: JPG, JPEG, PNG. Max size: 2MB
                </p>
                <InputError message={errors.photo} />
              </div>

              <div className="flex gap-4">
                <Button type="submit" disabled={processing}>
                  Update Student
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