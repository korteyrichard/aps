import { GraduationCap } from 'lucide-react';
import { Link } from '@inertiajs/react';
import { type PropsWithChildren } from 'react';

interface AuthLayoutProps {
    name?: string;
    title?: string;
    description?: string;
}

export default function AuthSimpleLayout({ children, title, description }: PropsWithChildren<AuthLayoutProps>) {
    return (
        <div className="flex min-h-svh flex-col items-center justify-center gap-6 bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-blue-950 dark:to-indigo-900 p-6 md:p-10">
            <div className="w-full max-w-sm">
                <div className="flex flex-col gap-8">
                    <div className="flex flex-col items-center gap-4">
                        <Link href={route('home')} className="flex flex-col items-center gap-2 font-medium">
                            <div className="mb-1 flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-white shadow-lg">
                                <GraduationCap className="size-7" />
                            </div>
                            <div className="text-center">
                                <div className="text-2xl font-bold text-blue-900 dark:text-blue-100">APS</div>
                                <div className="text-xs text-blue-600 dark:text-blue-300">School Management</div>
                            </div>
                            <span className="sr-only">{title}</span>
                        </Link>

                        <div className="space-y-2 text-center">
                            <h1 className="text-xl font-semibold text-gray-900 dark:text-gray-100">{title}</h1>
                            <p className="text-center text-sm text-gray-600 dark:text-gray-400">{description}</p>
                        </div>
                    </div>
                    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-6">
                        {children}
                    </div>
                </div>
            </div>
        </div>
    );
}
