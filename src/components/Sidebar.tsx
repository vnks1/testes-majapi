"use client";

import {
  Inbox,
  MessageCircle,
  Slack,
  Mail,
  Instagram,
  Linkedin,
  LogOut,
  Settings,
  User,
  LayoutGrid,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ROUTES } from "@/app/routes";

interface SidebarProps {
  className?: string;
}

export function Sidebar({ className }: SidebarProps) {
  const pathname = usePathname();

  return (
    <div
      className={cn(
        "flex flex-col items-center justify-between py-6 w-16 md:w-20 border-r border-zinc-100 h-screen bg-white sticky top-0",
        className,
      )}
    >
      <div className="flex flex-col items-center gap-6">
        {/* Logo */}
        <Link
          href={ROUTES.home}
          className="p-2 rounded-xl bg-zinc-900 text-white mb-4 hover:opacity-90 transition-opacity"
        >
          <LayoutGrid size={20} />
        </Link>

        {/* Nav Items */}
        <div className="flex flex-col gap-4">
          <NavItem
            icon={Inbox}
            label="Caixa de entrada"
            href={ROUTES.inbox}
            active={pathname === ROUTES.inbox}
          />
          <NavItem
            icon={MessageCircle}
            label="WhatsApp"
            color="text-green-500"
          />
          <NavItem icon={Slack} label="Slack" color="text-purple-500" />
          <NavItem icon={Mail} label="Gmail" color="text-red-500" />
          <NavItem icon={Instagram} label="Instagram" color="text-pink-500" />
          <NavItem icon={Linkedin} label="LinkedIn" color="text-blue-600" />
        </div>
      </div>

      <div className="flex flex-col items-center gap-6">
        <button className="p-2 text-zinc-400 hover:text-zinc-600 transition-colors">
          <LogOut size={20} />
        </button>
        <button className="p-2 text-zinc-400 hover:text-zinc-600 transition-colors">
          <Settings size={20} />
        </button>
        <div className="w-8 h-8 rounded-full bg-zinc-200 overflow-hidden relative">
          <div className="absolute inset-0 flex items-center justify-center text-zinc-500">
            <User size={16} />
          </div>
          {/* <img src="/avatar.png" alt="User" /> */}
        </div>
      </div>
    </div>
  );
}

function NavItem({
  icon: Icon,
  label,
  active,
  color,
  href,
}: {
  icon: LucideIcon;
  label: string;
  active?: boolean;
  color?: string;
  href?: string;
}) {
  if (href) {
    return (
      <Link
        href={href}
        className={cn(
          "p-2 rounded-xl transition-all relative group flex items-center justify-center",
          active ? "bg-zinc-900 text-white" : "bg-transparent hover:bg-zinc-50",
          color && !active ? color : "",
        )}
        title={label}
      >
        <Icon size={20} />
        {!active && (
          <span className="absolute left-full ml-2 px-2 py-1 bg-zinc-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 whitespace-nowrap z-50 transition-opacity pointer-events-none">
            {label}
          </span>
        )}
      </Link>
    );
  }

  return (
    <button
      className={cn(
        "p-2 rounded-xl transition-all relative group flex items-center justify-center",
        active ? "bg-zinc-900 text-white" : "bg-transparent hover:bg-zinc-50",
        color && !active ? color : "",
      )}
      title={label}
    >
      <Icon size={20} />
      {active && (
        <span className="absolute left-full ml-2 px-2 py-1 bg-zinc-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 whitespace-nowrap z-50 transition-opacity">
          {label}
        </span>
      )}
    </button>
  );
}
