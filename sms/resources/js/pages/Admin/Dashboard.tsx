import { Head } from '@inertiajs/react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { Users, GraduationCap, School, BookOpen, DollarSign } from 'lucide-react';

interface DashboardProps {
  stats: {
    students: number;
    teachers: number;
    classrooms: number;
    subjects: number;
    fees: number;
  };
  recentPayments: Array<{
    id: number;
    amount_paid: string;
    payment_date: string;
    student: {
      first_name: string;
      last_name: string;
    };
    fee?: {
      description?: string;
      classroom?: {
        name?: string;
      } | null;
    } | null;
  }>;
}

export default function Dashboard({ stats, recentPayments }: DashboardProps) {
  const statCards = [
    { 
      title: 'Total Students', 
      value: stats.students, 
      icon: Users, 
      gradient: 'from-blue-500 to-blue-600',
      bgGradient: 'from-blue-50 to-blue-100',
      textColor: 'text-blue-700'
    },
    { 
      title: 'Active Teachers', 
      value: stats.teachers, 
      icon: GraduationCap, 
      gradient: 'from-emerald-500 to-emerald-600',
      bgGradient: 'from-emerald-50 to-emerald-100',
      textColor: 'text-emerald-700'
    },
    { 
      title: 'Classrooms', 
      value: stats.classrooms, 
      icon: School, 
      gradient: 'from-purple-500 to-purple-600',
      bgGradient: 'from-purple-50 to-purple-100',
      textColor: 'text-purple-700'
    },
    { 
      title: 'Subjects', 
      value: stats.subjects, 
      icon: BookOpen, 
      gradient: 'from-amber-500 to-amber-600',
      bgGradient: 'from-amber-50 to-amber-100',
      textColor: 'text-amber-700'
    },
    { 
      title: 'Fee Collections', 
      value: stats.fees, 
      icon: DollarSign, 
      gradient: 'from-rose-500 to-rose-600',
      bgGradient: 'from-rose-50 to-rose-100',
      textColor: 'text-rose-700'
    },
  ];

  return (
    <AppLayout>
      <Head title="Admin Dashboard" />
      
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 -m-6 p-6">
        {/* Header Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-slate-800 mb-2">Welcome to APS</h1>
              <p className="text-lg text-slate-600">School Management System Dashboard</p>
            </div>
            <div className="hidden md:flex items-center space-x-4">
              <div className="bg-white/80 backdrop-blur-sm rounded-lg px-4 py-2 shadow-sm">
                <p className="text-sm text-slate-600">Today</p>
                <p className="font-semibold text-slate-800">{new Date().toLocaleDateString('en-GB', { timeZone: 'Africa/Accra' })}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
          {statCards.map((stat) => {
            const Icon = stat.icon;
            return (
              <Card key={stat.title} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-white/80 backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-3 rounded-xl bg-gradient-to-r ${stat.gradient} shadow-lg`}>
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <div className={`px-3 py-1 rounded-full bg-gradient-to-r ${stat.bgGradient} ${stat.textColor} text-xs font-semibold`}>
                      Active
                    </div>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-slate-600">{stat.title}</p>
                    <p className="text-3xl font-bold text-slate-800">{stat.value.toLocaleString()}</p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Recent Payments Section */}
        <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
          <CardHeader className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-t-lg">
            <CardTitle className="flex items-center gap-3 text-xl">
              <div className="p-2 bg-white/20 rounded-lg">
                <DollarSign className="h-6 w-6" />
              </div>
              Recent Payment Transactions
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {recentPayments.length > 0 ? (
              <div className="divide-y divide-slate-100">
                {recentPayments.map((payment, index) => (
                  <div key={payment.id} className="flex items-center justify-between p-6 hover:bg-slate-50 transition-colors group">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                        {payment.student.first_name.charAt(0)}{payment.student.last_name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-semibold text-slate-800 text-lg">
                          {payment.student.first_name} {payment.student.last_name}
                        </p>
                        <p className="text-sm text-slate-600">
                          {payment.fee?.description ?? 'N/A'}  {payment.fee?.classroom?.name ?? 'N/A'}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-2xl text-emerald-600">GH₵{payment.amount_paid}</p>
                      <p className="text-sm text-slate-500">{new Date(payment.payment_date).toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' })}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-12 text-center">
                <div className="w-20 h-20 bg-gradient-to-r from-slate-200 to-slate-300 rounded-full flex items-center justify-center mx-auto mb-4">
                  <DollarSign className="h-10 w-10 text-slate-400" />
                </div>
                <h3 className="text-lg font-semibold text-slate-600 mb-2">No Recent Payments</h3>
                <p className="text-slate-500">Payment transactions will appear here once students make payments.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}