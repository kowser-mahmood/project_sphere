import React, { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "react-router";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
  InputOTPSeparator,
} from "@/components/ui/input-otp";
import Logo from "../Logo/Logo";

const OTPVerification = () => {
  const navigate = useNavigate();
  const [timer, setTimer] = useState(60);
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);

  useEffect(() => {
    if (timer <= 0) return;
    const interval = setInterval(() => setTimer((prev) => prev - 1), 1000);
    return () => clearInterval(interval);
  }, [timer]);

  const formatTimer = () => {
    const minutes = Math.floor(timer / 60).toString().padStart(2, "0");
    const seconds = (timer % 60).toString().padStart(2, "0");
    return `${minutes}:${seconds}`;
  };

  return (
    <div className="flex flex-col min-h-screen py-4.5 px-8">
      <Logo />
      <div className="flex justify-center items-center p-6">
      <Card className="w-full max-w-5xl overflow-hidden">
        <CardContent className="grid md:grid-cols-2 p-0">

          {/* LEFT IMAGE */}
          <div className="relative hidden md:block bg-muted min-h-120 h-full rounded-2xl ms-4">
            <img
              src="/otp.jpg"
              alt="OTP Verification"
              className="absolute rounded-2xl inset-0 w-full h-full object-cover"
            />
          </div>

          {/* RIGHT FORM */}
          <div className="p-6 md:p-8 flex flex-col justify-center gap-6">
            {/* TITLE */}
            <div>
              <h1 className="text-2xl font-bold">OTP Verification</h1>
            </div>
            <div>
              <h1 className="text-[16px] font-medium text-center">Enter Your OTP</h1>
              <p className="text-muted-foreground text-center text-sm mt-1">
                We've sent a verification code to <strong>ni******@gmail.com</strong>
              </p>
            </div>

            <form className="flex flex-col gap-4">
              {/* OTP INPUT */}
              <div className="flex justify-center">
                <InputOTP
                  maxLength={6}
                  value={otp.join("")}
                  onChange={(val) => setOtp(val.split(""))}
                >
                  <InputOTPGroup>
                    <InputOTPSlot index={0} />
                    <InputOTPSlot index={1} />
                    <InputOTPSlot index={2} />
                  </InputOTPGroup>

                  <InputOTPSeparator />

                  <InputOTPGroup>
                    <InputOTPSlot index={3} />
                    <InputOTPSlot index={4} />
                    <InputOTPSlot index={5} />
                  </InputOTPGroup>
                </InputOTP>
              </div>

              {/* TIMER */}
              <p className="text-right text-sm text-muted-foreground">
                Code expires in {formatTimer()}
              </p>

              {/* VERIFY BUTTON */}
              <Button
                size="lg"
                type="submit"
                onClick={() => navigate("/auth/new-password")}
                className="w-full h-11 bg-blue-600 hover:bg-blue-700 active:scale-[0.98] transition-all duration-150 text-white font-semibold rounded-lg"
              >
                Verify
              </Button>

              {/* RESEND OTP */}
              <div className="text-center text-sm text-muted-foreground">
                Didn't receive it?{" "}
                <Button
                  size="sm"
                  variant="link"
                  className="text-primary underline underline-offset-4 hover:text-blue-700 transition-colors"
                  onClick={() => setTimer(60)}
                >
                  Resend OTP
                </Button>
              </div>

              {/* LOGIN LINK */}
              <p className="text-center text-sm text-muted-foreground mt-2">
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

export default OTPVerification;