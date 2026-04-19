import {
  Search,
  LayoutPanelLeft,
  CalendarDays,
  MessageSquare,
  Bell,
  User,
  Menu,
  X,
  CalendarCheck,
  UserCircle,
  Settings,
  LogOut,
  Sparkles,
  Building2,
  ChevronRight,
  LifeBuoy,
  Sun,
  Moon,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import Logo from "../Logo/Logo";
import { use, useState } from "react";
import { AuthContext } from "@/Context/AuthContext.";
import NavIconBtn from "../NavIconBtn/NavIconBtn";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import LogoutAlert from "../Shared/LogoutAlert";
import { useNavigate } from "react-router";

const DashboardNavbar = () => {
  const { user, setUser, logoutUser } = use(AuthContext);
  const [searchOpen, setSearchOpen] = useState(false);
  const [avatarOpen, setAvatarOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [showLogoutDialog, setShowLogoutDialog] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutUser()
    .then(result => {
      console.log(result);
      setUser(null);
      navigate('/auth/login');
    })
    .catch(error => {
      console.log(error);
    });
    setShowLogoutDialog(false);
  }

  return (
    <header className="w-full bg-white border-b border-slate-200 px-4 sm:px-8 h-16 flex items-center gap-2 sm:gap-4">
      {/* Mobile */}
      {searchOpen && (
        <div className="absolute inset-0 z-40 bg-white flex items-center px-4 gap-3 h-16 sm:hidden">
          <div className="relative flex-1 group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-[15px] h-[15px] pointer-events-none text-black/40" />
            <Input
              autoFocus
              type="text"
              placeholder="Search…"
              className="pl-9 pr-4 h-[38px] rounded-full bg-[#DBDBDB]/50 border border-transparent
                text-sm placeholder:text-black/55 outline-none ring-0 ring-offset-0
                transition-all duration-200 hover:border-black/10
                focus-visible:bg-white focus-visible:border-black/50 focus-visible:ring-0"
            />
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setSearchOpen(false)}
            className="w-9 h-9 rounded-full text-slate-500 hover:text-slate-900 hover:bg-slate-100 shrink-0"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>
      )}

      <div className="hidden sm:flex flex-1 justify-center px-2">
        <div className="relative w-full max-w-md group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-[15px] h-[15px] pointer-events-none text-black/40" />
          <Input
            type="text"
            placeholder="Search…"
            className="pl-9 pr-10 h-[38px] min-w-60 rounded-full bg-[#DBDBDB]/50 border border-transparent
              text-sm placeholder:text-black/55 outline-none ring-0 ring-offset-0
              transition-all duration-200 hover:border-black/10
              focus-visible:bg-[#DBDBDB]/20 focus-visible:border-black/10 focus-visible:ring-0"
          />
          <kbd
            className="absolute right-3 top-1/2 -translate-y-1/2
            text-[11px] text-black/45 bg-black/5
            px-1.5 py-0.5 rounded border border-black/10
            pointer-events-none select-none
            opacity-0 transition-opacity duration-200
            group-hover:opacity-100 group-focus-within:opacity-0"
          >
            ⌘K
          </kbd>
        </div>
      </div>

      <Button
        variant="ghost"
        size="icon"
        onClick={() => setSearchOpen(true)}
        className="sm:hidden w-[42px] h-[42px] rounded-[10px] text-slate-500 hover:text-blue-600 hover:bg-blue-50"
      >
        <Search className="w-[22px] h-[22px]" strokeWidth={1.6} />
      </Button>

      {/* ── Action icons ── */}
      <div className="flex items-center gap-0.5 shrink-0">
        <div className="hidden sm:flex items-center gap-0.5">
          <NavIconBtn icon={CalendarCheck} label="Meetings" />
          <NavIconBtn icon={CalendarDays} label="Schedule" />
          <NavIconBtn icon={MessageSquare} label="Messages" />
        </div>

        <NavIconBtn icon={Bell} label="Notifications">
          <div className="relative flex items-center justify-center">
            <Bell className="w-[26px] h-[26px]" size={40} strokeWidth={1.6} />
            <Badge
              className="absolute -top-2.5 -right-1.5 min-w-[17px] h-[17px]
              p-0 px-[3px] text-[10px] font-bold
              bg-blue-600 hover:bg-blue-600
              border-2 border-white rounded-full
              flex items-center justify-center leading-none"
            >
              2
            </Badge>
          </div>
        </NavIconBtn>

        <Separator orientation="vertical" className="h-12 mx-1.5 sm:mx-2" />

        <Popover open={avatarOpen} onOpenChange={setAvatarOpen}>
          <PopoverTrigger asChild>
            <div className="relative group cursor-pointer outline-none">
              <Avatar
                className="w-[38px] h-[38px] sm:w-[40px] sm:h-[40px] border-2 border-slate-200
        group-hover:shadow-[0_0_0_3px_rgba(37,99,235,0.10)]
        transition-all duration-150"
              >
                <AvatarFallback className="bg-slate-100 text-slate-400">
                  <User
                    className="w-[18px] h-[18px] sm:w-[20px] sm:h-[20px]"
                    strokeWidth={1.6}
                  />
                </AvatarFallback>
              </Avatar>

              {!avatarOpen && (
                <div
                  className="absolute top-[calc(100%+8px)] left-1/2 -translate-x-1/2
          px-2.5 py-1 rounded-md bg-slate-800 text-white text-[11.5px] font-medium
          whitespace-nowrap pointer-events-none select-none
          opacity-0 -translate-y-1 delay-0
          group-hover:opacity-100 group-hover:translate-y-0 group-hover:delay-1000
          transition-all duration-150 z-50
        after:content-[''] after:absolute after:bottom-full after:left-1/2
        after:-translate-x-1/2 after:border-4 after:border-transparent
        after:border-b-slate-800"
                >
                  My Profile
                </div>
              )}
            </div>
          </PopoverTrigger>
          <PopoverContent
            align="end"
            sideOffset={8}
            className="w-56 p-0 rounded-xl shadow-lg border border-slate-100"
          >
            {/* Profile header */}
            <div className="flex items-center gap-3 px-4 py-3 border-b border-slate-100">
              <Avatar className="w-9 h-9 border border-slate-200">
                <AvatarFallback className="bg-slate-100 text-slate-500 text-xs font-semibold">
                  {user?.displayName
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0">
                <p className="text-[13px] font-semibold text-slate-800 truncate">
                  {user?.displayName}
                </p>
                <p className="text-[11px] text-slate-400 truncate">
                  {user?.email}
                </p>
              </div>
            </div>
            {/* Menu items */}
            <div className="py-1">
              <button
                type="button"
                className="w-full flex items-center gap-2.5 px-4 py-2 text-[13px] text-slate-600
      hover:text-blue-600 hover:bg-blue-50 transition-colors duration-150
      bg-transparent border-none cursor-pointer text-left outline-none"
              >
                <UserCircle size={15} strokeWidth={1.7} />
                My Profile
              </button>

              <button
                type="button"
                className="w-full flex items-center gap-2.5 px-4 py-2 text-[13px] text-slate-600
      hover:text-blue-600 hover:bg-blue-50 transition-colors duration-150
      bg-transparent border-none cursor-pointer text-left"
              >
                <Settings size={15} strokeWidth={1.7} />
                Settings
              </button>

              {/* Dark mode toggle */}
              <button
                type="button"
                onClick={() => setDarkMode(!darkMode)}
                className="w-full flex items-center justify-between px-4 py-2 text-[13px] text-slate-600
      hover:text-blue-600 hover:bg-blue-50 transition-colors duration-150
      bg-transparent border-none cursor-pointer text-left"
              >
                <div className="flex items-center gap-2.5">
                  {darkMode ? (
                    <Sun size={15} strokeWidth={1.7} />
                  ) : (
                    <Moon size={15} strokeWidth={1.7} />
                  )}
                  Dark Mode
                </div>
                {/* Toggle pill */}
                <div
                  className={cn(
                    "w-8 h-4.5 rounded-full relative transition-colors duration-200",
                    darkMode ? "bg-blue-600" : "bg-slate-200",
                  )}
                >
                  <span
                    className={cn(
                      "absolute top-0.5 w-3.5 h-3.5 bg-white rounded-full shadow-sm transition-transform duration-200",
                      darkMode ? "translate-x-[14px]" : "translate-x-0.5",
                    )}
                  />
                </div>
              </button>

              <div className="h-px bg-slate-100 my-1" />

              {/* Upgrade to Pro */}
              <button
                type="button"
                className="w-full flex items-center gap-2.5 px-4 py-2 text-[13px]
      text-amber-600 hover:bg-amber-50 transition-colors duration-150
      bg-transparent border-none cursor-pointer text-left group/pro"
              >
                <Sparkles size={15} strokeWidth={1.7} />
                <span className="flex-1">Upgrade to Pro</span>
                <span className="text-[10px] font-semibold bg-amber-100 text-amber-600 px-1.5 py-0.5 rounded-md">
                  PRO
                </span>
              </button>

              {/* Convert to Organization */}
              <button
                type="button"
                className="w-full flex items-center gap-2.5 px-4 py-2 text-[13px] text-slate-600
      hover:text-blue-600 hover:bg-blue-50 transition-colors duration-150
      bg-transparent border-none cursor-pointer text-left"
              >
                <Building2 size={15} strokeWidth={1.7} />
                <span className="flex-1">Convert to Organization</span>
                <ChevronRight
                  size={12}
                  strokeWidth={2}
                  className="text-slate-300"
                />
              </button>

              <div className="h-px bg-slate-100 my-1" />

              {/* Support */}
              <button
                type="button"
                className="w-full flex items-center gap-2.5 px-4 py-2 text-[13px] text-slate-600
      hover:text-blue-600 hover:bg-blue-50 transition-colors duration-150
      bg-transparent border-none cursor-pointer text-left"
              >
                <LifeBuoy size={15} strokeWidth={1.7} />
                Support
              </button>
            </div>
            <div className="border-t border-slate-100 py-1">
              <button
                type="button"
                className="w-full flex items-center gap-2.5 px-4 py-2 text-[13px] text-red-500
          hover:bg-red-50 transition-colors duration-150
          bg-transparent border-none cursor-pointer text-left"
                onClick={() => setShowLogoutDialog(true)}
              >
                <LogOut size={15} strokeWidth={1.7} />
                Sign out
              </button>
            </div>
          </PopoverContent>
        </Popover>

        <LogoutAlert
          open={showLogoutDialog}
          onOpenChange={setShowLogoutDialog}
          handleLogout={handleLogout}
        />
      </div>
    </header>
  );
};

export default DashboardNavbar;
