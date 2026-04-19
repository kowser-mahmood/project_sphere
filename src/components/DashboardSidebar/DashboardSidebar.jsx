import { use, useState } from "react";
import {
  LayoutDashboard, FolderKanban, ListChecks,
  Users, MessageSquare, Bell, UserCircle,
  Settings, ChevronRight, ChevronLeft,
} from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import Logo from "../Logo/Logo";
import { AuthContext } from "@/Context/AuthContext.";
import { NavLink, useLocation, useNavigate } from "react-router";

const navItems = [
  { icon: LayoutDashboard, label: "Home", to: "/dashboard" },
  { icon: FolderKanban,    label: "Projects", to: "/projects" },
  { icon: ListChecks,      label: "Tasks", to: "/tasks" },
  { icon: Users,           label: "Teams", to: "/teams" },
  { icon: MessageSquare,   label: "Messages", to: "/messages" },
  { icon: Bell,            label: "Notification", to: "/notifications" },
  { icon: UserCircle,      label: "Profile", to: "/profile" },
  { icon: Settings,        label: "Settings", to: "/settings" },
];

const SidebarItem = ({ icon: Icon, label, active = false, expanded }) => (
  <div className="relative group/item">
    <button
      type="button"
      className={cn(
        "w-full flex rounded-xl transition-all duration-200 cursor-pointer border-none bg-transparent",
        expanded
          ? "items-center gap-3 px-3 py-1.5"
          : "flex-col items-center justify-center px-1 py-2 gap-1",
        active
          ? "bg-blue-600 text-white shadow-sm shadow-blue-200"
          : "text-slate-400 hover:text-blue-600 hover:bg-blue-50"
      )}
    >
      <Icon
        className="shrink-0"
        size={expanded ? 20 : 19}
        strokeWidth={active ? 2 : 1.7}
      />
      {expanded
        ? <span className="text-[13px] font-medium whitespace-nowrap">{label}</span>
        : <span className={cn(
            "text-[9px] font-medium tracking-wide leading-none",
            active ? "text-white" : "text-slate-400"
          )}>{label}</span>
      }
    </button>

    {/* Tooltip — only when collapsed */}
    {!expanded && (
      <div className="absolute left-[calc(100%+10px)] top-1/2 -translate-y-1/2
        px-2.5 py-1 rounded-md bg-slate-800 text-white text-[11.5px] font-medium
        whitespace-nowrap pointer-events-none select-none z-50
        opacity-0 -translate-x-1 delay-0
        group-hover/item:opacity-100 group-hover/item:translate-x-0 group-hover/item:delay-1000
        transition-all duration-150
        after:content-[''] after:absolute after:right-full after:top-1/2
        after:-translate-y-1/2 after:border-4 after:border-transparent
        after:border-r-slate-800">
        {label}
      </div>
    )}
  </div>
);

const DashboardSidebar = () => {
  const { user } = use(AuthContext);
  const [expanded, setExpanded] = useState(false);
  console.log(user);
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <aside
      className={cn(
        "relative h-screen bg-white border-r border-slate-100 flex flex-col transition-all duration-300 ease-in-out shrink-0",
        expanded ? "w-56 px-3 py-5" : "w-18 px-2 py-5"
      )}
    >
      {/* ── Logo ── */}
<div className={cn(
  "relative flex items-center mb-7",
  expanded ? "justify-between px-1" : "flex-col gap-2 items-center"
)}>
  {/* Logo mark — always visible */}
  <div className={cn(
    "flex items-center gap-2",
    !expanded && "justify-center"
  )}>
    {!expanded &&
    <div className="w-8 h-8 rounded-[9px]" >
       <div className="h-6 w-6 transition-transform duration-500 cursor-pointer hover:rotate-180">
            <img
              src="/logo-project-sphere.png"
              alt="ProjectSphere logo"
              draggable={false}
              onDragStart={(e) => e.preventDefault()}
              className="select-none pointer-events-none"
            />
          </div>
        <button
    type="button"
    onClick={() => setExpanded(true)}
    className="absolute top-0 -right-3 rotate-180 flex items-center justify-center w-7 h-7 rounded-lg border-none cursor-pointer bg-transparent text-slate-400 hover:text-blue-600 transition-all duration-150"
  >
    <ChevronLeft size={14} strokeWidth={2.2} />
  </button>
    </div>
    }
    {expanded && (
      <Logo/>
    )}
  </div>

  {expanded && (
  <button
    type="button"
    onClick={() => setExpanded(false)}
    className="flex items-center justify-center w-7 h-7 rounded-lg border-none cursor-pointer bg-transparent text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-all duration-150"
  >
    <ChevronLeft size={14} strokeWidth={2.2} />
  </button>
)}
</div>

      {/* ── Nav ── */}
      <nav className="flex flex-col gap-1 flex-1">
        {navItems.map(({ icon, label, to }) => (
          <div key={label} onClick={() => {navigate(to);}}>
            <NavLink to={to}>
  {({ isActive }) => (
    <SidebarItem
      icon={icon}
      label={label}
      active={isActive}
      end={false}
      expanded={expanded}
    />
  )}
</NavLink>
          </div>
        ))}
      </nav>

      {/* ── Divider ── */}
      <div className="w-full h-px bg-slate-100 mb-3" />

      {/* ── Avatar ── */}
      <div className={cn(
        "relative group/avatar flex items-center gap-3 cursor-pointer rounded-xl p-2",
        "hover:bg-slate-50 transition-colors duration-150",
        !expanded && "flex-col gap-1 justify-center items-center px-1"
      )}>
        <div className="relative shrink-0">
          <Avatar className="w-8 h-8 border-2 border-slate-100">
            <AvatarFallback className="bg-slate-100 text-slate-500 text-xs font-semibold">{user?.displayName?.split(' ').map(n => n[0]).join('')}</AvatarFallback>
          </Avatar>
          <span className="absolute bottom-0 right-0 w-2 h-2 bg-green-500 rounded-full border-2 border-white" />
        </div>

        {expanded ? (
          <div className="overflow-hidden flex-1 min-w-0">
            <p className="text-[13px] font-semibold text-slate-700 truncate leading-tight">{user?.displayName}</p>
            <p className="text-[11px] text-slate-400 truncate leading-tight mt-0.5">{user?.email}</p>
          </div>
        ) : (
          <span className="text-[9px] font-medium text-slate-400 tracking-wide leading-none">You</span>
        )}

        {/* Avatar tooltip when collapsed */}
        {!expanded && (
          <div className="absolute left-[calc(100%+10px)] top-1/2 -translate-y-1/2
            px-2.5 py-1 rounded-md bg-slate-800 text-white text-[11.5px] font-medium
            whitespace-nowrap pointer-events-none select-none z-50
            opacity-0 -translate-x-1 delay-0
            group-hover/avatar:opacity-100 group-hover/avatar:translate-x-0 group-hover/avatar:delay-1000
            transition-all duration-150
            after:content-[''] after:absolute after:right-full after:top-1/2
            after:-translate-y-1/2 after:border-4 after:border-transparent
            after:border-r-slate-800">
            {user?.displayName} · {user?.email}
          </div>
        )}
      </div>
    </aside>
  );
};

export default DashboardSidebar;