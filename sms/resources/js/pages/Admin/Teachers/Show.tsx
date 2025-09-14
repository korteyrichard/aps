import { Head, Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Edit, Users, BookOpen } from 'lucide-react';
import AppLayout from '@/layouts/app-layout';

interface Teacher {
    id: number;
    first_name: string;
    last_name: string;
    email: string;
    phone: string;
    gender: string;
    address: string;
    hire_date: string;
    qualifications: string;
    photo?: string;
    classroom?: {
        id: number;
        name: string;
        students_count: number;
    };
    subjects: Array<{
        id: number;
        name: string;
        classroom: {
            id: number;
            name: string;
        };
    }>;
}

interface Props {
    teacher: Teacher;
}

export default function Show({ teacher }: Props) {
    const yearsOfService = new Date().getFullYear() - new Date(teacher.hire_date).getFullYear();

    return (
        <AppLayout>
            <Head title={`${teacher.first_name} ${teacher.last_name}`} />
            
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                        <Link href="/admin/teachers">
                            <Button variant="outline" size="sm">
                                <ArrowLeft className="w-4 h-4 mr-2" />
                                Back
                            </Button>
                        </Link>
                        <h1 className="text-3xl font-bold">Teacher Details</h1>
                    </div>
                    <Link href={`/admin/teachers/${teacher.id}/edit`}>
                        <Button>
                            <Edit className="w-4 h-4 mr-2" />
                            Edit Teacher
                        </Button>
                    </Link>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Teacher Info */}
                    <Card className="lg:col-span-2">
                        <CardHeader>
                            <CardTitle>Personal Information</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="flex items-start space-x-6">
                                {teacher.photo ? (
                                    <img 
                                        src={`/storage/${teacher.photo}`} 
                                        alt={`${teacher.first_name} ${teacher.last_name}`}
                                        className="w-24 h-24 rounded-full object-cover"
                                    />
                                ) : (
                                    <div className="w-24 h-24 bg-gradient-to-r from-green-500 to-teal-600 rounded-full flex items-center justify-center text-white font-bold text-2xl">
                                        {teacher.first_name.charAt(0)}{teacher.last_name.charAt(0)}
                                    </div>
                                )}
                                <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="text-sm font-medium text-gray-500">Full Name</label>
                                        <p className="text-lg font-semibold">{teacher.first_name} {teacher.last_name}</p>
                                    </div>
                                    <div>
                                        <label className="text-sm font-medium text-gray-500">Gender</label>
                                        <p className="capitalize">{teacher.gender}</p>
                                    </div>
                                    <div>
                                        <label className="text-sm font-medium text-gray-500">Email</label>
                                        <p>{teacher.email}</p>
                                    </div>
                                    <div>
                                        <label className="text-sm font-medium text-gray-500">Phone</label>
                                        <p>{teacher.phone}</p>
                                    </div>
                                    <div>
                                        <label className="text-sm font-medium text-gray-500">Hire Date</label>
                                        <p>{new Date(teacher.hire_date).toLocaleDateString()}</p>
                                    </div>
                                    <div>
                                        <label className="text-sm font-medium text-gray-500">Years of Service</label>
                                        <p>{yearsOfService} years</p>
                                    </div>
                                    <div className="md:col-span-2">
                                        <label className="text-sm font-medium text-gray-500">Address</label>
                                        <p>{teacher.address}</p>
                                    </div>
                                    <div className="md:col-span-2">
                                        <label className="text-sm font-medium text-gray-500">Qualifications</label>
                                        <p>{teacher.qualifications}</p>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Teaching Summary */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Teaching Summary</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="p-4 bg-green-50 rounded-lg">
                                <p className="text-sm text-green-600">Subjects Teaching</p>
                                <p className="text-2xl font-bold text-green-700">{teacher.subjects.length}</p>
                            </div>
                            {teacher.classroom && (
                                <div className="p-4 bg-blue-50 rounded-lg">
                                    <p className="text-sm text-blue-600">Class Teacher</p>
                                    <p className="text-lg font-semibold text-blue-700">{teacher.classroom.name}</p>
                                    <p className="text-sm text-blue-600">{teacher.classroom.students_count} students</p>
                                </div>
                            )}
                            <div className="p-4 bg-purple-50 rounded-lg">
                                <p className="text-sm text-purple-600">Experience</p>
                                <p className="text-2xl font-bold text-purple-700">{yearsOfService} years</p>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Class Teacher Info */}
                {teacher.classroom && (
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center">
                                <Users className="w-5 h-5 mr-2" />
                                Class Teacher Responsibilities
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div className="p-4 border rounded-lg">
                                    <h4 className="font-semibold text-lg">{teacher.classroom.name}</h4>
                                    <p className="text-gray-600">{teacher.classroom.students_count} students</p>
                                    <Link href={`/admin/classrooms/${teacher.classroom.id}`}>
                                        <Button variant="outline" size="sm" className="mt-2">
                                            View Classroom
                                        </Button>
                                    </Link>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                )}

                {/* Subjects Teaching */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center">
                            <BookOpen className="w-5 h-5 mr-2" />
                            Subjects Teaching
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        {teacher.subjects.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {teacher.subjects.map((subject) => (
                                    <div key={subject.id} className="p-4 border rounded-lg">
                                        <h4 className="font-semibold text-lg">{subject.name}</h4>
                                        <p className="text-gray-600">Class: {subject.classroom.name}</p>
                                        <Badge variant="outline" className="mt-2">
                                            Active
                                        </Badge>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p className="text-gray-500 text-center py-8">No subjects assigned</p>
                        )}
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}