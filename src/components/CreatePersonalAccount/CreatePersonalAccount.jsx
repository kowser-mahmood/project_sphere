import React, { use, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Eye, EyeOff } from "lucide-react";
import { Link, useNavigate } from "react-router";
import { AuthContext } from "@/Context/AuthContext.";
import { Toaster } from "@/components/ui/sonner";
import { toast } from "sonner";
import Logo from "../Logo/Logo";
import GoogleButton from "../Shared/GoogleButton";
import GithubButton from "../Shared/GithubButton";
import Divider from "../Shared/Divider";
import SideImage from "../Login/SideImage";
import useAxios from "@/Hooks/useAxios";

const inputClass = `
  h-11 rounded-lg border border-border bg-background
  transition-all duration-200
  hover:border-blue-400 hover:ring-1 hover:ring-blue-100
  focus-visible:border-blue-500 focus-visible:ring-2 focus-visible:ring-blue-100
  placeholder:text-muted-foreground/60
`;

const CreatePersonalAccount = () => {
  const axiosInstance = useAxios();
  const { createUser, googleSignIn, githubSignIn, addUserOnDb } =
    use(AuthContext);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const navigate = useNavigate();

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
      .catch((error) => {
        console.log(error);
        toast.error("Error occurred while signing in with Google", {
          style: {
            background: "#D62828",
            color: "white",
          },
        });
      })
      .finally(() => {
        setDisabled(false);
      });
  };

  const handleGithubSignIn = () => {
    setDisabled(true);
    githubSignIn()
      .then((result) => {
        const user = result.user;
        // const newUser = {
        //   name: user.displayName,
        //   email: user.email,
        //   photoURL: user.photoURL,
        // };
        navigate("/dashboard");
      })
      .catch((error) => {
        console.log(error);
        toast.error("Error occurred while signing in with GitHub", {
          style: {
            background: "#D62828",
            color: "white",
          },
        });
      })
      .finally(() => {
        setDisabled(false);
      });
  };

  const handleRegister = async(e) => {
    e.preventDefault();
    setDisabled(true);

    const fname = e.target.firstName.value;
    const lname = e.target.lastName.value;
    const name = `${fname} ${lname}`;
    const email = e.target.userEmail.value;
    const password = e.target.userPassword.value;
    const confirmPassword = e.target.userConfirmPassword.value;
    const acceptTerms = e.target.termConditions.checked;

    const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z]).{6,}$/;

    if (!acceptTerms) {
      toast.warning("Please accept our terms and conditions", {
        style: {
          background: "#F59E0B",
          color: "white",
        },
      });
      setDisabled(false);
      return;
    }

    if (password !== confirmPassword) {
      toast.error("Passwords do not match", {
        style: {
          background: "#D62828",
          color: "white",
        },
      });
      setDisabled(false);
      return;
    }

    if (!passwordPattern.test(password)) {
      toast.error("Password is invalid", {
        style: {
          background: "#D62828",
          color: "white",
        },
      });
      setDisabled(false);
      return;
    }

    const response = await axiosInstance.get(`/users/exist?email=${email}`);
    if(response.data.isExist){
      toast.error("User already exists", {
                style: {
                  background: "#D62828",
                  color: "white",
                },
              });
      e.target.reset();
      setDisabled(false);
      return;
    }


    createUser(email, password)
      .then(() => {
        e.target.reset();

        const first_name = fname;
        const last_name = lname;
        const newUser = {
          first_name,
          last_name,
          email,
          photo_url: null,
        };

        addUserOnDb(newUser);

        // navigate(location.state==='/add-model' ? '/add-model' : '/');
        navigate("/dashboard");
      })
      .catch((error) => {
        console.log(error);
      })
      .finally(() => {
        setDisabled(false);
      });
  };

  return (
    <div className="flex min-h-screen">
      {/* LEFT — Image */}
      <div className="flex flex-3 flex-col py-4.5 px-8">
        <Logo />
        <div className="w-full max-w-sm mx-auto flex justify-center flex-col mt-6 gap-7">
          {/* TITLE */}
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              Create your account
            </h1>
            <p className="text-muted-foreground text-sm mt-1">
              Start your journey with us
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <form onSubmit={handleRegister} className="flex flex-col gap-4">
              {/* NAME */}
              <div className="grid grid-cols-2 gap-3">
                <Input
                  placeholder="First name"
                  required
                  className={inputClass}
                  name="firstName"
                />
                <Input
                  placeholder="Last name"
                  required
                  className={inputClass}
                  name="lastName"
                />
              </div>

              {/* EMAIL */}
              <Input
                type="email"
                placeholder="Email address"
                name="userEmail"
                required
                className={inputClass}
              />

              {/* PASSWORD */}
              <div className="relative">
                <Input
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  name="userPassword"
                  required
                  className={`${inputClass} pr-10`}
                />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>

              {/* CONFIRM PASSWORD */}
              <div className="relative">
                <Input
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm password"
                  name="userConfirmPassword"
                  required
                  className={`${inputClass} pr-10`}
                />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? (
                    <EyeOff size={17} />
                  ) : (
                    <Eye size={17} />
                  )}
                </button>
              </div>

              {/* TERMS */}
              <div className="flex items-center gap-2 text-sm">
                <Checkbox id="terms" name="termConditions" />
                <label
                  htmlFor="terms"
                  className="text-muted-foreground cursor-pointer select-none"
                >
                  I accept the{" "}
                  <span className="hover:underline">Terms and Conditions</span>
                </label>
              </div>

              {/* CREATE ACCOUNT BUTTON */}
              <Button
                size="lg"
                type="submit"
                disabled={disabled}
                className="w-full h-11 bg-blue-600 hover:bg-blue-700 active:scale-[0.98] transition-all duration-150 text-white font-semibold rounded-lg"
              >
                Create Account
              </Button>
            </form>

            <Divider />

            {/* SOCIAL LOGIN */}
            <div className="flex flex-col gap-2.5">
              <GoogleButton
                handleGoogleSignIn={handleGoogleSignIn}
                disabled={disabled}
              />
              <GithubButton
                handleGithubSignIn={handleGithubSignIn}
                disabled={disabled}
              />
            </div>

            {/* LOGIN LINK */}
            <span className="text-center text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link
                to="/auth/login"
                className="text-primary underline underline-offset-4 hover:text-blue-700 transition-colors"
              >
                Login
              </Link>
            </span>
          </div>
        </div>
      </div>

      {/* THIN DIVIDER */}
      <div className="hidden md:block w-px bg-border self-stretch my-8" />

      <SideImage />
      <Toaster />
    </div>
  );
};

export default CreatePersonalAccount;
