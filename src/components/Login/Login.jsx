import React, { use, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Eye, EyeOff } from "lucide-react";
import { Link, useNavigate } from "react-router";
import { AuthContext } from "@/Context/AuthContext.";
import { Toaster } from "@/components/ui/sonner";
import { toast } from "sonner";
import Logo from "../Logo/Logo";
import GoogleButton from "../Shared/GoogleButton";
import GithubButton from "../Shared/GithubButton";
import SelectAccountDialog from "../Shared/SelectAccountDialog";
import Divider from "../Shared/Divider";
import SideImage from "./SideImage";

const Login = () => {
  const { signInUser, googleSignIn, githubSignIn, addUserOnDb } = use(AuthContext);
  const [showPassword, setShowPassword] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const navigate = useNavigate();

    const handleLogin = (e) => {
    e.preventDefault();
    setDisabled(true);
    
    const email = e.target.userEmail.value;
    const password = e.target.userPassword.value;
    

    signInUser(email, password)
    .then(result => {
      console.log(result);
      e.target.reset();
      // navigate(location.state==='/add-model' ? '/add-model' : '/');
      navigate('/dashboard');
    })
    .catch(error => {
      console.log(error);
      toast.error('Invalid Email and Password', {style: {
    background: "#D62828",
    color: "white"
  }});
    })

    .finally(() => setDisabled(false));
  }

  const handleGoogleSignIn = () => {
    setDisabled(true);
      googleSignIn()
      .then((result) => {
        const user = result.user;
        const nameParts = user.displayName.split(" ");
        const first_name = nameParts[0];
        const last_name = nameParts.slice(1).join(" ") || "";
        const newUser = {
          first_name,
          last_name,
          email: user.email,
          photo_url: user.photoURL,
        };

        addUserOnDb(newUser);
        // navigate(location.state==='/add-model' ? '/add-model' : '/');
        navigate("/dashboard");
      })
    .catch(error => {
      console.log(error);
      toast.error("Error occurred while signing in with Google", {
                style: {
                  background: "#D62828",
                  color: "white",
                },
              });
    })
    .finally(() => setDisabled(false));
  }

  const handleGithubSignIn = () => {
    setDisabled(true);
    githubSignIn()
    .then(result => {
      const user = result.user;
      console.log(user);
      // const newUser = {
      //   name: user.displayName,
      //   email: user.email,
      //   photoURL: user.photoURL,
      // };

      // addUserOnDb(newUser);
      navigate('/dashboard');
    })
    .catch(error => {
      console.log(error);
      toast.error("Error occurred while signing in with Github", {
                style: {
                  background: "#D62828",
                  color: "white",
                  border: "#D62828",
                },
              });
    })
    .finally(() => setDisabled(false));
  }

  return (
    <div className="flex min-h-screen">
      {/* LEFT — Login Form */}
      <div className="flex flex-3 flex-col py-4.5 px-8">
        <Logo />
        <div className="w-full max-w-sm mx-auto flex justify-center flex-col mt-6 gap-7">
          
          {/* Title */}
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Welcome Back</h1>
            <p className="text-muted-foreground text-sm mt-1">
              Login to your account
            </p>
          </div>

          
            <div className="flex flex-col gap-4">
              <form onSubmit={handleLogin} className="flex flex-col gap-4">
            {/* EMAIL */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="email" className="text-sm font-medium">
                Email Address
              </label>
              <Input
                id="email"
                type="email"
                name="userEmail"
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

            {/* PASSWORD */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="password" className="text-sm font-medium">
                Password
              </label>
              <div className="relative">
                <Input
                  id="password"
                  name="userPassword"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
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
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </div>

            {/* FORGOT PASSWORD */}
            <div className="flex justify-end -mt-1">
              <Link
                to="/auth/forgot-password"
                className="text-xs text-primary underline underline-offset-2 hover:text-blue-700 transition-colors"
              >
                Forgot password?
              </Link>
            </div>

            {/* LOGIN BUTTON */}
            <Button
              size="lg"
              type="submit"
              disabled={disabled}
              className="w-full h-11 bg-blue-600 hover:bg-blue-700 active:scale-[0.98] transition-all duration-150 text-white font-semibold rounded-lg"
            >
              Login
            </Button>
            </form>

            <Divider />

            {/* SOCIAL LOGIN */}
            <div className="flex flex-col gap-2.5">
              <GoogleButton handleGoogleSignIn={handleGoogleSignIn} disabled={disabled} />
              <GithubButton handleGithubSignIn={handleGithubSignIn} disabled={disabled} />
            </div>

            {/* SIGNUP LINK */}
            <p className="text-center text-sm text-muted-foreground">
              Don't have an account?
              <SelectAccountDialog type={"link"} />
            </p>
          </div>
        </div>
      </div>

      <div className="hidden md:block w-px bg-border self-stretch my-8" />

      {/* RIGHT — Image */}
      {/* <div className="hidden md:flex flex-4 items-stretch p-6">
        <div className="w-full relative rounded-2xl overflow-hidden">
          <img
            src="/bg.jpg"
            alt="Login visual"
            className="absolute inset-0 opacity-60 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/10 rounded-2xl" />
        </div>
      </div> */}
      <SideImage />
      <Toaster />
    </div>
  );
};

export default Login;