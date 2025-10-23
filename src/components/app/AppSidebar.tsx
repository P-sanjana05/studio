'use client';

import { usePathname } from 'next/navigation';
import {
  Home,
  ClipboardList,
  Trophy,
  User,
  LogOut,
  PanelLeft,
  Building,
  History,
} from 'lucide-react';

import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarTrigger,
  useSidebar,
} from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/Logo';
import { useAuth } from '@/hooks/use-auth';
import { useTranslation } from '@/hooks/use-translation';
import { LanguageSwitcher } from './LanguageSwitcher';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Separator } from '../ui/separator';

export function AppSidebar() {
  const pathname = usePathname();
  const { logout, user } = useAuth();
  const { t } = useTranslation();
  const { isMobile } = useSidebar();

  const menuItems = [
    { href: '/home', label: t('nav.home'), icon: Home },
    { href: '/requests', label: t('nav.my_requests'), icon: ClipboardList },
    { href: '/leaderboard', label: t('nav.leaderboard'), icon: Trophy },
    { href: '/facilities', label: t('nav.facilities'), icon: Building },
    { href: '/history', label: t('nav.history'), icon: History },
    { href: '/profile', label: t('nav.profile'), icon: User },
  ];

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex w-full items-center justify-between">
          <Logo />
          <SidebarTrigger asChild={isMobile}>
            <Button variant="ghost" size="icon">
              <PanelLeft />
            </Button>
          </SidebarTrigger>
        </div>
      </SidebarHeader>
      <SidebarContent className="p-2">
        <div className="mb-4 flex flex-col items-center gap-2 rounded-lg bg-primary/10 p-4 text-center">
            <Avatar className="h-16 w-16">
                <AvatarImage src={user?.avatarUrl} alt={user?.name} />
                <AvatarFallback>{user?.name?.[0]}</AvatarFallback>
            </Avatar>
            <div className="w-full truncate">
                <p className="font-semibold">{user?.name}</p>
                <p className="text-sm text-muted-foreground">{user?.email}</p>
            </div>
        </div>
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                href={item.href}
                asChild
                isActive={pathname === item.href}
                tooltip={{ children: item.label }}
              >
                <a href={item.href}>
                  <item.icon />
                  <span>{item.label}</span>
                </a>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="gap-4">
        <Separator />
        <LanguageSwitcher />
        <Button variant="ghost" onClick={logout} className="w-full justify-start gap-2 px-2">
          <LogOut />
          <span className="group-data-[collapsible=icon]:hidden">{t('nav.logout')}</span>
        </Button>
      </SidebarFooter>
    </Sidebar>
  );
}
