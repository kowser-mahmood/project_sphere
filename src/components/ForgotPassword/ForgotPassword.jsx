import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "react-router";
import Logo from "../Logo/Logo";

const ForgotPassword = () => {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col min-h-screen py-4.5 px-8">
      <Logo />
    <div className="flex justify-center items-center p-6">
      <Card className="w-full max-w-5xl overflow-hidden">
        <CardContent className="grid md:grid-cols-2 p-0">

          {/* LEFT IMAGE */}
          <div className="relative hidden md:block bg-muted min-h-120 h-full rounded-2xl ms-4">
            <img
              src="/email.jpg"
              alt="Forgot Password"
              className="absolute rounded-2xl inset-0 w-full h-full object-cover"
            />
          </div>

          {/* RIGHT FORM */}
          <div className="p-6 md:p-8 flex flex-col justify-center gap-6">
            {/* TITLE */}
            <div>
              <h1 className="text-2xl font-bold">Forgot Password</h1>
              <p className="text-muted-foreground text-sm">
                Enter your email to receive a verification code
              </p>
            </div>

            <form className="flex flex-col gap-4">
              {/* EMAIL */}
              <div className="flex flex-col gap-1">
                <label htmlFor="email" className="text-sm font-medium">
                  Email Address
                </label>
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  required
                  className="
                    h-11 rounded-lg border border-border bg-background
                    transition-all duration-200
                    hover:border-blue-400 hover:ring-1 hover:ring-blue-100
                    focus-visible:border-blue-500 focus-visible:ring-2 focus-visible:ring-blue-100
                    placeholder:text-muted-foreground/60
                  "
                />
              </div>

              {/* SEND OTP BUTTON */}
              <Button
                size="lg"
                type="submit"
                onClick={() => navigate("/auth/forgot-password/otp-verify")}
                className="w-full h-11 bg-blue-600 hover:bg-blue-700 active:scale-[0.98] transition-all duration-150 text-white font-semibold rounded-lg"
              >
                Send OTP
              </Button>

              {/* LOGIN LINK */}
              <p className="text-center flex-1 text-sm text-muted-foreground">
                Remember your password?{" "}
                <Link
                  to="/auth/login"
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

export default ForgotPassword;