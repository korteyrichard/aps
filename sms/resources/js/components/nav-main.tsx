import { SidebarGroup, SidebarGroupLabel, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from '@/components/ui/sidebar';
import { type NavItem } from '@/types';
import { Link, usePage } from '@inertiajs/react';

export function NavMain({ items = [] }: { items: NavItem[] }) {
    const page = usePage();
    
    const isActive = (href: string) => {
        if (href === '/admin') {
            return page.url === '/admin' || page.url === '/admin/';
        }
        return page.url.startsWith(href);
    };
    
    return (
        <SidebarGroup className="px-2 py-0">
            <SidebarGroupLabel className="text-slate-400 font-semibold text-xs uppercase tracking-wider mb-2">School Management</SidebarGroupLabel>
            <SidebarMenu>
                {items.map((item) => (
                    <SidebarMenuItem key={item.title}>
                        <SidebarMenuButton 
                            asChild 
                            isActive={isActive(item.href)} 
                            tooltip={{ children: item.title }}
                            className="text-slate-300 hover:bg-slate-800/50 hover:text-white data-[active=true]:bg-gradient-to-r data-[active=true]:from-blue-600 data-[active=true]:to-indigo-600 data-[active=true]:text-white data-[active=true]:shadow-lg transition-all duration-200 rounded-lg mb-1"
                        >
                            <Link href={item.href} prefetch>
                                {item.icon && <item.icon className="w-5 h-5" />}
                                <span className="font-medium">{item.title}</span>
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                ))}
            </SidebarMenu>
        </SidebarGroup>
    );
}
