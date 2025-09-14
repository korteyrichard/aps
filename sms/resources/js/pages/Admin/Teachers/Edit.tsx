import { Head, useForm } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import AppLayout from '@/layouts/app-layout';
import InputError from '@/components/input-error';

interface Teacher {
  id: number;
  first_name: string;
  last_name: string;
  gender: string;
  email: string;
  phone: string;
  address: string;
  hire_date: string;
  qualifications: string;
  photo?: string;
}

interface EditTeacherProps {
  teacher: Teacher;
}

export default function EditTeacher({ teacher }: EditTeacherProps) {
  const { data, setData, post, put, processing, errors } = useForm({
    first_name: teacher.first_name,
    last_name: teacher.last_name,
    gender: teacher.gender,
    email: teacher.email,
    phone: teacher.phone,
    address: teacher.address,
    hire_date: teacher.hire_date,
    qualifications: teacher.qualifications,
    photo: null as File | null,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Use POST with method override so multipart form data is parsed by Laravel
    post(route('admin.teachers.update', teacher.id), {
      forceFormData: true,
      data: {
        _method: 'PUT',
      },
    });
  };

  return (
    <AppLayout>
      <Head title="Edit Teacher" />
      
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Edit Teacher</h1>
          <p className="text-muted-foreground">Update teacher information</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Teacher Information</CardTitle>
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
                  <Label htmlFor="hire_date">Hire Date</Label>
                  <Input
                    id="hire_date"
                    type="date"
                    value={data.hire_date}
                    onChange={(e) => setData('hire_date', e.target.value)}
                  />
                  <InputError message={errors.hire_date} />
                </div>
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
                <Label htmlFor="address">Address</Label>
                <Textarea
                  id="address"
                  value={data.address}
                  onChange={(e) => setData('address', e.target.value)}
                />
                <InputError message={errors.address} />
              </div>

              <div>
                <Label htmlFor="qualifications">Qualifications</Label>
                <Textarea
                  id="qualifications"
                  value={data.qualifications}
                  onChange={(e) => setData('qualifications', e.target.value)}
                />
                <InputError message={errors.qualifications} />
              </div>

              <div>
                <Label htmlFor="photo">Profile Photo</Label>
                {teacher.photo && (
                  <div className="mb-2">
                    <img 
                      src={`/storage/${teacher.photo}`} 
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
                  Update Teacher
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