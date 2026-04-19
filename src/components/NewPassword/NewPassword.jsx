import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Eye, EyeOff } from "lucide-react";
import { Link } from "react-router";
import Logo from "../Logo/Logo";

const NewPassword = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
    <div className="flex flex-col min-h-screen py-4.5 px-8">
      <Logo />
      <div className="flex justify-center items-center p-6">
      <Card className="w-full max-w-5xl overflow-hidden">
        <CardContent className="grid md:grid-cols-2 p-0">

          {/* LEFT IMAGE */}
          <div className="relative hidden md:block bg-muted min-h-120 h-full rounded-2xl ms-4">
            <img
              src="/password.jpg"
              alt="New Password"
              className="absolute rounded-2xl inset-0 w-full h-full object-cover"
            />
          </div>

          {/* RIGHT FORM */}
          <div className="p-6 md:p-8 flex flex-col justify-center gap-6">
            {/* TITLE */}
            <div>
              <h1 className="text-2xl font-bold">Set New Password</h1>
              <p className="text-muted-foreground text-sm mt-1">
                Enter your new password below
              </p>
            </div>

            <form className="flex flex-col gap-4">
              {/* NEW PASSWORD */}
              <div className="flex flex-col gap-1 relative">
                <label htmlFor="new-password" className="text-sm font-medium">
                  New Password
                </label>
                <Input
                  id="new-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter new password"
                  required
                  className="
                    h-11 rounded-lg border border-border bg-background pr-10
                    transition-all duration-200
                    hover:border-blue-400 hover:ring-1 hover:ring-blue-100
                    focus-visible:border-blue-500 focus-visible:ring-2 focus-visible:ring-blue-100
                    placeholder:text-muted-foreground/60
                  "
                />
                <button
                  type="button"
                  className="absolute right-3 top-9 text-muted-foreground hover:text-foreground transition-colors"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>

              {/* CONFIRM PASSWORD */}
              <div className="flex flex-col gap-1 relative">
                <label htmlFor="confirm-password" className="text-sm font-medium">
                  Confirm Password
                </label>
                <Input
                  id="confirm-password"
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm new password"
                  required
                  className="
                    h-11 rounded-lg border border-border bg-background pr-10
                    transition-all duration-200
                    hover:border-blue-400 hover:ring-1 hover:ring-blue-100
                    focus-visible:border-blue-500 focus-visible:ring-2 focus-visible:ring-blue-100
                    placeholder:text-muted-foreground/60
                  "
                />
                <button
                  type="button"
                  className="absolute right-3 top-9 text-muted-foreground hover:text-foreground transition-colors"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>

              {/* CHANGE PASSWORD BUTTON */}
              <Button
                size="lg"
                type="submit"
                className="w-full h-11 bg-blue-600 hover:bg-blue-700 active:scale-[0.98] transition-all duration-150 text-white font-semibold rounded-lg mt-2"
              >
                Change Password
              </Button>

              {/* LOGIN LINK */}
              <p className="text-center text-sm text-muted-foreground mt-2">
                Remember your password?{" "}
                <Link
                  to="/login"
                  className="text-primary underline underline-offset-4 hover:text-blue-700 transition-colors"
                >
                  Login
                </Link>
              </p>
            </form>
          </div>

        </CardContent>
      </Card>
      </div>
    </div>
  );
};

export default NewPassword;