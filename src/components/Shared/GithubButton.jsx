import React from "react";
import { Button } from "../ui/button";

const GithubButton = ({ handleGithubSignIn, disabled }) => {
  return (
    <Button
      size="lg"
      variant="outline"
      type="button"
      disabled={disabled}
      onClick={handleGithubSignIn}
      className="h-11 rounded-lg border bg-black text-white hover:bg-gray-900 hover:border-gray-700 transition-all duration-150 active:scale-[0.98]"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        width="18"
        height="18"
      >
        <path
          fill="white"
          d="M12 0C5.37 0 0 5.37 0 12C0 17.3 3.438 21.8 8.205 23.385C8.805 23.495 9.025 23.125 9.025 22.805C9.025 22.515 9.015 21.765 9.01 20.775C5.672 21.545 4.968 19.27 4.968 19.27C4.422 17.86 3.633 17.49 3.633 17.49C2.545 16.745 3.717 16.76 3.717 16.76C4.922 16.845 5.555 18 5.555 18C6.63 19.8 8.375 19.28 9.062 18.975C9.17 18.195 9.48 17.675 9.825 17.385C7.145 17.065 4.343 16.065 4.343 11.5C4.343 10.19 4.81 9.115 5.58 8.29C5.455 7.98 5.045 6.69 5.695 4.97C5.695 4.97 6.705 4.65 9 6.25C9.96 5.98 10.98 5.845 12 5.84C13.02 5.845 14.04 5.98 15 6.25C17.295 4.65 18.305 4.97 18.305 4.97C18.955 6.69 18.545 7.98 18.42 8.29C19.19 9.115 19.657 10.19 19.657 11.5C19.657 16.08 16.85 17.06 14.165 17.38C14.61 17.75 15 18.48 15 19.6C15 21.2 14.985 22.4 14.985 22.8C14.985 23.12 15.205 23.5 15.81 23.38C20.565 21.79 24 17.29 24 12C24 5.37 18.63 0 12 0Z"
        />
      </svg>
      <span className="ml-2 text-white">Continue with GitHub</span>
    </Button>
  );
};

export default GithubButton;
