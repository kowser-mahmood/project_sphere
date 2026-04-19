import React, { use } from "react";
import { Button } from "@/components/ui/button";
import { useLocation, useNavigate } from "react-router";
import { Menu } from "lucide-react";
import { User, Briefcase } from "lucide-react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogOverlay,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import ProductMenu from "@/components/NavigationMenu/ProductMenu";
import DevelopersMenu from "@/components/NavigationMenu/DevelopersMenu";
import SolutionsMenu from "@/components/NavigationMenu/SolutionsMenu";
import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
} from "@/components/ui/navigation-menu";
import Logo from "../Logo/Logo";
import SelectAccountDialog from "../Shared/SelectAccountDialog";
import { AuthContext } from "@/Context/AuthContext.";

const Navbar = () => {
  const { user } = use(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();
  return (
    <nav className="w-full bg-white fixed border-b top-0 left-0 z-50">
      <div className="max-w-400 mx-auto flex items-center justify-between h-16 px-8">
        {/* Left - Logo */}
        <Logo />

        {/* Center - Menu */}
        <ul className="hidden lg:flex items-center gap-7 text-sm font-medium select-none">
          <NavigationMenu>
            <NavigationMenuList>
              <div className="flex items-center gap-3">
                <ProductMenu />
                <DevelopersMenu />
                <SolutionsMenu />
              </div>
            </NavigationMenuList>
          </NavigationMenu>
          <li
            className={
              location.pathname === "/pricing"
                ? "text-blue-600"
                : "cursor-pointer hover:text-blue-600"
            }
          >
            Pricing
          </li>
          <li
            className={
              location.pathname === "/about"
                ? "text-blue-600"
                : "cursor-pointer hover:text-blue-600"
            }
          >
            Docs
          </li>
          <li
            className={
              location.pathname === "/contact"
                ? "text-blue-600"
                : "cursor-pointer hover:text-blue-600"
            }
          >
            Blog
          </li>
          <li
            className={
              location.pathname === "/contact"
                ? "text-blue-600"
                : "cursor-pointer hover:text-blue-600"
            }
          >
            About
          </li>
          <li
            className={
              location.pathname === "/contact"
                ? "text-blue-600"
                : "cursor-pointer hover:text-blue-600"
            }
          >
            Contact
          </li>
        </ul>

        {/* Right - Buttons */}
        <div className="flex items-center gap-3">
          
          {
            user ?

            <div onClick={()=> navigate('/dashboard')}>
              <img src={user.photoURL} className="h-10 w-10 cursor-pointer hover:ring-1 duration-300 transition-all rounded-full" alt="" />
            </div>
            :

            <>
            <Button
            size="lg"
            variant="outline"
            onClick={() => navigate("/auth/login")}
            className="cursor-pointer"
          >
            Login
          </Button>
          <SelectAccountDialog />
          </>
          
          }
          <Button
            size="lg"
            className="lg:hidden cursor-pointer"
            variant="ghost"
          >
            <Menu />
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
