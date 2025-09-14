import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from '@/components/ui/sidebar';
import { type NavItem } from '@/types';
import { Link } from '@inertiajs/react';
import { BookOpen, Folder, LayoutGrid, Users, GraduationCap, School, BookOpenCheck, DollarSign, CreditCard, Receipt } from 'lucide-react';
import AppLogo from './app-logo';

const mainNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        href: '/admin',
        icon: LayoutGrid,
    },
    {
        title: 'Students',
        href: '/admin/students',
        icon: Users,
    },
    {
        title: 'Teachers',
        href: '/admin/teachers',
        icon: GraduationCap,
    },
    {
        title: 'Classrooms',
        href: '/admin/classrooms',
        icon: School,
    },
    {
        title: 'Subjects',
        href: '/admin/subjects',
        icon: BookOpenCheck,
    },
    {
        title: 'Fees',
        href: '/admin/fees',
        icon: DollarSign,
    },
    {
        title: 'Bills',
        href: '/admin/bills',
        icon: Receipt,
    },
    {
        title: 'Payments',
        href: '/admin/payments',
        icon: CreditCard,
    },
    {
        title: 'Academic Years',
        href: '/admin/academic-years',
        icon: Folder,
    },
    {
        title: 'Expenses',
        href: '/admin/expenses',
        icon: DollarSign,
    },
];



export function AppSidebar() {
    return (
        <Sidebar collapsible="icon" variant="inset" className="border-r border-slate-200 bg-gradient-to-b from-slate-900 to-slate-800 text-white">
            <SidebarHeader className="border-b border-slate-700 bg-slate-900/80 backdrop-blur-sm">
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild className="hover:bg-slate-800/50 text-white">
                            <Link href="/admin" prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent className="bg-gradient-to-b from-slate-900 to-slate-800">
                <NavMain items={mainNavItems} />
            </SidebarContent>

            <SidebarFooter className="border-t border-slate-700 bg-slate-900/80 backdrop-blur-sm">
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
