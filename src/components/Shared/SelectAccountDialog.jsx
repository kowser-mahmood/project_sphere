import React from "react";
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
import { useNavigate } from "react-router";
import { Button } from "../ui/button";
import { User, Briefcase } from "lucide-react";

const SelectAccountDialog = ({ type = "button" }) => {
  const navigate = useNavigate();

  return (
    <Dialog>
      <DialogTrigger asChild>
        {type === "button" ? (
          <Button
            size="lg"
            className="bg-blue-600 hover:bg-blue-700 active:scale-[0.98] transition-all duration-150 text-white font-semibold rounded-lg cursor-pointer"
          >
            Create Account
          </Button>
        ) : (
          <Button
            size="sm"
            variant="link"
            className="text-primary underline -ms-1.5 underline-offset-4 hover:text-blue-700"
          >
            Sign Up
          </Button>
        )}
      </DialogTrigger>
      <DialogOverlay className="bg-black/20 backdrop-blur-[10px]" />
      <DialogContent className="outline-none ring-0 focus:ring-0 focus:outline-none">
        <DialogHeader>
          <DialogTitle className="text-lg font-semibold">
            Choose Account Type
          </DialogTitle>
          <DialogDescription>
            Please select the type of account you want to create.
          </DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-2 gap-3 mt-4">
          {/* Personal Account */}
          <DialogClose asChild>
            <div
              className="flex flex-col items-center gap-3 p-5 rounded-xl border border-border hover:border-muted-foreground/40 hover:bg-muted/50 transition-all duration-200 cursor-pointer group"
              onClick={() => navigate("/auth/register/personal")}
            >
              <User className="w-12 h-12 text-muted-foreground group-hover:text-foreground transition-colors duration-200" />
              <p className="text-sm font-medium">Personal</p>
            </div>
          </DialogClose>

          {/* Organization Account */}
          <DialogClose asChild>
            <div
              className="flex flex-col items-center gap-3 p-5 rounded-xl border border-border hover:border-muted-foreground/40 hover:bg-muted/50 transition-all duration-200 cursor-pointer group"
              onClick={() => navigate("/auth/register/organization")}
            >
              <Briefcase className="w-12 h-12 text-muted-foreground group-hover:text-foreground transition-colors duration-200" />
              <p className="text-sm font-medium">Organization</p>
            </div>
          </DialogClose>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default SelectAccountDialog;
