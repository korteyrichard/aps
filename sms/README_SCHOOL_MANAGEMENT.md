# School Management System

A comprehensive School Management System built with Laravel + React (Inertia.js) for managing students, teachers, classrooms, subjects, fees, and payments.

## Features

### 🎯 Dashboard
- Overview statistics (Students, Teachers, Classrooms, Subjects, Fees)
- Recent payment activities
- Quick navigation to all modules

### 👥 Student Management
- Complete student records with personal information
- Parent contact details
- Classroom assignments
- Search and filter functionality
- CRUD operations (Create, Read, Update, Delete)

### 👨‍🏫 Teacher Management
- Teacher profiles with qualifications
- Subject assignments
- Classroom assignments
- Contact information management

### 🏫 Classroom Management
- Classroom creation and management
- Class teacher assignments
- Student and subject tracking
- Visual cards with statistics

### 📚 Subject Management
- Subject creation and assignment
- Teacher-subject relationships
- Classroom-subject relationships

### 💰 Fee Management
- Fee structure setup per classroom
- Multiple fee types support
- Amount and description management

### 💳 Payment Management
- Payment recording and tracking
- Student payment history
- Fee payment status
- Payment date tracking

## Technology Stack

### Backend
- **Laravel 11** - PHP Framework
- **Inertia.js** - Modern monolith approach
- **SQLite** - Database (easily changeable to MySQL/PostgreSQL)
- **Eloquent ORM** - Database relationships

### Frontend
- **React 18** - UI Library
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Shadcn/ui** - UI Components
- **Lucide React** - Icons

## Database Schema

### Models & Relationships
- **Student** → belongs to Classroom, has many Payments
- **Teacher** → has one Classroom (as class teacher), has many Subjects
- **Classroom** → belongs to Teacher (class teacher), has many Students, Subjects, Fees
- **Subject** → belongs to Classroom and Teacher
- **Fee** → belongs to Classroom, has many Payments
- **Payment** → belongs to Student and Fee

## Installation & Setup

### Prerequisites
- PHP 8.2+
- Composer
- Node.js 18+
- NPM

### Steps
1. **Install PHP dependencies**
   ```bash
   composer install
   ```

2. **Install Node dependencies**
   ```bash
   npm install
   ```

3. **Environment setup**
   ```bash
   cp .env.example .env
   php artisan key:generate
   ```

4. **Database setup**
   ```bash
   php artisan migrate
   php artisan db:seed --class=SchoolManagementSeeder
   ```

5. **Build assets**
   ```bash
   npm run build
   ```

6. **Start development server**
   ```bash
   php artisan serve
   ```

## Sample Data

The seeder creates:
- 5 Teachers with different qualifications
- 5 Classrooms (Grade 1A to Grade 5A)
- 5 Students (one per classroom)
- 5 Subjects assigned to different classrooms
- 5 Fee structures
- 5 Sample payments

## Routes Structure

### Admin Routes (Protected by auth middleware)
- `GET /admin` - Dashboard
- `GET /admin/students` - Students list
- `GET /admin/students/create` - Create student form
- `GET /admin/students/{id}/edit` - Edit student form
- `POST /admin/students` - Store student
- `PUT /admin/students/{id}` - Update student
- `DELETE /admin/students/{id}` - Delete student

Similar CRUD routes exist for:
- Teachers (`/admin/teachers`)
- Classrooms (`/admin/classrooms`)
- Subjects (`/admin/subjects`)
- Fees (`/admin/fees`)
- Payments (`/admin/payments`)

## Key Features

### 🔍 Search & Filter
- Student search by name, email
- Filter students by classroom
- Teacher search functionality

### 📱 Responsive Design
- Mobile-friendly interface
- Tablet optimization
- Desktop-first approach

### 🎨 Modern UI
- Clean, professional design
- Consistent color scheme
- Intuitive navigation
- Loading states and form validation

### 🔐 Security
- Authentication required for all admin routes
- CSRF protection
- Input validation
- SQL injection prevention

## File Structure

```
app/
├── Http/Controllers/Admin/
│   ├── DashboardController.php
│   ├── StudentsController.php
│   ├── TeachersController.php
│   ├── ClassroomsController.php
│   ├── SubjectsController.php
│   ├── FeesController.php
│   └── PaymentsController.php
├── Models/
│   ├── Student.php
│   ├── Teacher.php
│   ├── Classroom.php
│   ├── Subject.php
│   ├── Fee.php
│   └── Payment.php

resources/js/pages/Admin/
├── Dashboard.tsx
├── Students/
│   ├── Index.tsx
│   ├── Create.tsx
│   └── Edit.tsx
├── Teachers/
├── Classrooms/
├── Subjects/
├── Fees/
└── Payments/
```

## Future Enhancements

### Potential Features
- 📊 Advanced reporting and analytics
- 📧 Email notifications
- 📱 Mobile app
- 🎓 Grade/exam management
- 📅 Attendance tracking
- 📋 Timetable management
- 💾 Data export (CSV, PDF)
- 🔄 Bulk operations
- 👤 Role-based permissions
- 🌐 Multi-language support

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is open-sourced software licensed under the [MIT license](https://opensource.org/licenses/MIT).

---

**Built with ❤️ using Laravel + React + Inertia.js**