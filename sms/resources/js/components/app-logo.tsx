import { GraduationCap } from 'lucide-react';

export default function AppLogo() {
    return (
        <>
            <div className="flex aspect-square size-10 items-center justify-center rounded-lg bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-lg">
                <GraduationCap className="size-6" />
            </div>
            <div className="ml-3 grid flex-1 text-left">
                <span className="text-lg font-bold text-white">APS</span>
                <span className="text-xs text-slate-300">School Management</span>
            </div>
        </>
    );
}
