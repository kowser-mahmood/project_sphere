import React from "react";
import { Button } from "../ui/button";

const NavIconBtn = ({ icon: Icon, label, children, className = "", disableTooltip = false }) => (
  <div className="relative group">
    <Button
      variant="ghost"
      size="lg"
      className={`w-11.5 h-11.5 rounded-[10px] text-slate-500
        hover:text-blue-600 hover:bg-blue-50
        active:bg-blue-100 active:text-blue-700
        transition-colors duration-150 ${className}`}
    >
      {children ?? <Icon className="w-6.5 h-6.5" strokeWidth={1.6} />}
    </Button>

    {!disableTooltip && (
      <div
        className="absolute top-[calc(100%+8px)] left-1/2 -translate-x-1/2
  px-2.5 py-1 rounded-md bg-slate-800 text-white text-[11.5px] font-medium
  whitespace-nowrap pointer-events-none select-none
  opacity-0 -translate-y-1 delay-0
  group-hover:opacity-100 group-hover:translate-y-0 group-hover:delay-1000
  transition-all duration-150
  z-50
  after:content-[''] after:absolute after:bottom-full after:left-1/2
  after:-translate-x-1/2 after:border-4 after:border-transparent
  after:border-b-slate-800"
    >
      {label}
    </div>
    )}
  </div>
);

export default NavIconBtn;
