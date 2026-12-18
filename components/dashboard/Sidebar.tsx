"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { isAdminRole, normalizeModuleAccessFlags, type ModuleAccessFlags, type ModuleAccessKey } from '@/lib/dashboard-access';
import {
    LayoutDashboard,
    Mail,
    Repeat,
    Users,
    Globe,
    Server,
    UserPlus,
    Megaphone,
    UserCog,
    Mic,
    ChevronRight,
    Bot,
    CalendarClock,
    Newspaper,
    Cpu,
    Link2,
    Landmark,
    KeyRound
} from 'lucide-react';

const mainItems = [
    { label: 'Overview', href: '/dashboard', icon: LayoutDashboard },
    { label: 'Communications', href: '/dashboard/communications', icon: Mail },
];

const developerItems = [
    { label: 'API Keys', href: '/dashboard/developers/api-keys', icon: KeyRound },
];

const marketingItems = [
    { label: 'Campaigns', href: '/dashboard/campaign', icon: Megaphone },
    { label: 'Replies', href: '/dashboard/campaign/replies', icon: Mail },
];

const leadManagementItems = [
    { label: 'Campaign Leads', href: '/dashboard/campaign_leads', icon: UserPlus },
    { label: 'Leads', href: '/dashboard/leads', icon: Users },
    { label: 'Bulk Upload', href: '/dashboard/leads/upload', icon: UserPlus },
];

const campaignSetupItems = [
    { label: 'Sequences', href: '/dashboard/sequences', icon: Repeat },
];

const newsletterItems = [
    { label: 'Newsletter Subscribers', href: '/dashboard/newsletter_subscribers', icon: Users },
    { label: 'Newsletter Issues', href: '/dashboard/newsletter_issues', icon: Megaphone },
    { label: 'Newsletter Preferences', href: '/dashboard/newsletter_preferences', icon: Repeat },
    { label: 'Newsletter Jobs', href: '/dashboard/newsletter_send_jobs', icon: Mail },
    { label: 'Newsletter Logs', href: '/dashboard/newsletter_send_logs', icon: Mail },
];

const socialMediaItems = [
    { label: 'Social Scheduling', href: '/dashboard/social-scheduling', icon: CalendarClock },
    { label: 'Social Connectors', href: '/dashboard/social-connectors', icon: Link2 },
    { label: 'Blog Scheduler', href: '/dashboard/blog-distribution', icon: Newspaper },
];

const emailItems = [
    { label: 'Inboxes', href: '/dashboard/inboxes', icon: Mail },
    { label: 'Domains', href: '/dashboard/sending_domains', icon: Globe },
    { label: 'SMTP Accounts', href: '/dashboard/smtp_accounts', icon: Server },
];

const voiceItems = [
    { label: 'Voice Agents', href: '/dashboard/voice-agents', icon: Mic, comingSoon: true },
];

const openFlowItems = [
    { label: 'Task Center', href: '/dashboard/agent-integrations', icon: Bot },
    { label: 'Running Agents', href: '/dashboard/agents', icon: Cpu },
    { label: 'Marketplace Publishing', href: '/dashboard/marketplace-publishing', icon: Bot },
];

const inquiryItems = [
    { label: 'Inquiry Fetching', href: '/dashboard/inquiry-fetching', icon: Bot },
    { label: 'Inquiry Quoting', href: '/dashboard/inquiry-quoting', icon: Bot },
];

const industryIntelligenceItems = [
    { label: 'Funding & Pitch', href: '/dashboard/industry-intelligence', icon: Landmark },
    { label: 'Events Intelligence', href: '/dashboard/events-intelligence', icon: CalendarClock },
];

const adminItems = [
    { label: 'Users', href: '/dashboard/users', icon: UserCog },
    { label: 'Social App Settings', href: '/dashboard/admin/social-apps', icon: UserCog },
    { label: 'Sending Limits', href: '/dashboard/admin/sending-limits', icon: UserCog },
    { label: 'Campaign Rules', href: '/dashboard/admin/campaign-rules', icon: UserCog },
    { label: 'Validation Monitor', href: '/dashboard/admin/validation-monitor', icon: UserCog },
];

const moduleSections: Array<{
    module: ModuleAccessKey;
    title: string;
    items: NavItem[];
    match: 'exact' | 'prefix';
}> = [
    { module: 'marketing', title: 'Marketing', items: marketingItems, match: 'exact' },
    { module: 'marketing', title: 'Lead Management', items: leadManagementItems, match: 'exact' },
    { module: 'marketing', title: 'Campaign Setup', items: campaignSetupItems, match: 'exact' },
    { module: 'newsletter', title: 'Newsletter', items: newsletterItems, match: 'exact' },
    { module: 'social_media', title: 'Social Media', items: socialMediaItems, match: 'exact' },
    { module: 'openflow_ai', title: 'OpenClaw AI', items: openFlowItems, match: 'prefix' },
    { module: 'inquiry', title: 'Inquiry', items: inquiryItems, match: 'prefix' },
    { module: 'industry_intelligence', title: 'Industry Intelligence', items: industryIntelligenceItems, match: 'prefix' },
];

type NavItem = {
    label: string;
    href: string;
    icon: React.ComponentType<{ className?: string }>;
    comingSoon?: boolean;
};

export default function Sidebar({ role, accessFlags, mobileOpen = false, onClose }: { role?: string; accessFlags?: ModuleAccessFlags; mobileOpen?: boolean; onClose?: () => void }) {
    const pathname = usePathname();
    const isAdmin = isAdminRole(role);
    const normalizedAccess = normalizeModuleAccessFlags(accessFlags ?? {}, role);

const renderNavItem = (item: NavItem, isActive: boolean) => (
        <li key={item.href}>
            {item.comingSoon ? (
                <div aria-disabled="true" className="flex cursor-not-allowed items-center justify-between rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground opacity-50">
                    <div className="flex items-center gap-3">
                        <item.icon className="h-4 w-4" />
                        {item.label}
                        <span className="rounded-full border border-muted-foreground/40 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide">
                            CS
                        </span>
                    </div>
                </div>
            ) : (
                <Link
                    href={item.href}
                    onClick={onClose}
                    className={cn(
                        "flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 group",
                        isActive
                            ? "bg-accent text-accent-foreground ring-1 ring-primary/20"
                            : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    )}
                >
                    <div className="flex items-center gap-3">
                        <item.icon className={cn(
                            "h-4 w-4 transition-colors",
                            isActive ? "text-accent-foreground" : "text-muted-foreground group-hover:text-foreground"
                        )} />
                        {item.label}
                    </div>
                    {isActive && <ChevronRight className="h-4 w-4" />}
                </Link>
            )}
        </li>
    );

    return (
        <aside aria-label="Primary navigation" className={cn(
            "fixed inset-y-0 left-0 z-50 flex h-screen w-72 flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground transition-transform duration-200 lg:sticky lg:top-0 lg:z-20 lg:w-64 lg:translate-x-0",
            mobileOpen ? "translate-x-0" : "-translate-x-full"
        )}>
            <div className="p-6 border-b border-sidebar-border/70">
                <div className="flex items-center gap-3">
                    <Image
                        src="/logo.png"
                        alt="OBAOL"
                        width={148}
                        height={77}
                        priority
                        className="h-auto w-32"
                    />
                </div>
            </div>

            <nav className="custom-scrollbar flex-1 space-y-6 overflow-y-auto px-4 py-4">
                <ul className="space-y-1">
                    {mainItems.map((item) => renderNavItem(item, pathname === item.href))}
                </ul>

                {moduleSections.map((section) => (
                    normalizedAccess[section.module] ? (
                        <div key={section.module}>
                            <h3 className="px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4">
                                {section.title}
                            </h3>
                            <ul className="space-y-1">
                                {section.items.map((item) => renderNavItem(
                                    item,
                                    section.match === 'prefix' ? pathname.startsWith(item.href) : pathname === item.href
                                ))}
                            </ul>
                        </div>
                    ) : null
                ))}

                {isAdmin && (
                    <div>
                        <h3 className="px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4">
                            Email Automation
                        </h3>
                        <ul className="space-y-1">
                            {emailItems.map((item) => renderNavItem(item, pathname === item.href))}
                        </ul>
                    </div>
                )}

                {isAdmin && (
                    <div>
                        <h3 className="px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4">
                            OpenClaw AI
                        </h3>
                        <ul className="space-y-1">
                            {openFlowItems.map((item) => renderNavItem(item, pathname.startsWith(item.href)))}
                        </ul>
                    </div>
                )}

                {isAdmin && (
                    <div>
                        <h3 className="px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4">
                            Inquiry
                        </h3>
                        <ul className="space-y-1">
                            {inquiryItems.map((item) => renderNavItem(item, pathname.startsWith(item.href)))}
                        </ul>
                    </div>
                )}

                {isAdmin && (
                    <div>
                        <h3 className="px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4">
                            Industry Intelligence
                        </h3>
                        <ul className="space-y-1">
                            {industryIntelligenceItems.map((item) => renderNavItem(item, pathname.startsWith(item.href)))}
                        </ul>
                    </div>
                )}

                {isAdmin && (
                    <div>
                        <h3 className="px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4">
                            Voice AI (CS)
                        </h3>
                        <ul className="space-y-1">
                            {voiceItems.map((item) => renderNavItem(item, pathname.startsWith(item.href)))}
                        </ul>
                    </div>
                )}

                {isAdmin && (
                    <div>
                        <h3 className="px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4">
                            Admin
                        </h3>
                        <ul className="space-y-1">
                            {adminItems.map((item) => renderNavItem(item, pathname === item.href))}
                        </ul>
                    </div>
                )}
                <div>
                    <h3 className="px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4">
                        Developers
                    </h3>
                    <ul className="space-y-1">
                        {developerItems.map((item) => renderNavItem(item, pathname === item.href))}
                    </ul>
                </div>
            </nav>

            {/* <div className="p-4 border-t bg-muted/50">
                <div className="bg-primary rounded-xl p-4 text-primary-foreground">
                    <p className="text-xs font-medium text-primary-foreground/80">Pro Plan</p>
                    <p className="text-sm font-bold mt-1">Unlimited Leads</p>
                    <button className="w-full mt-3 bg-background text-foreground text-xs font-bold py-2 rounded-lg hover:bg-muted transition-colors">
                        Upgrade
                    </button>
                </div>
            </div> */}
        </aside>
    );
}
