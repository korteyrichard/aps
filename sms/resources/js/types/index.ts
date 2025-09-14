import { LucideIcon } from 'lucide-react';


export interface ExpenseType {
    id: number;
    name: string;
    description?: string;
}

export interface Expense {
    id: number;
    expense_type_id: number;
    description: string;
    amount: string;
    expense_date: string;
    term?: string;
    reference_number?: string;
    status: string;
    notes?: string;
    expense_type?: ExpenseType;
    created_at: string;
    updated_at: string;
}

export interface NavItem {
    title: string;
    href: string;
    icon?: LucideIcon | null;
    isActive?: boolean;
}
