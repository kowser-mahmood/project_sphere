import React from 'react';
import { useNavigate } from 'react-router';

const Logo = () => {
    const navigate = useNavigate();
    return (
        <div
          onClick={() => {
            navigate("/");
          }}
          className="flex items-center gap-1 cursor-pointer group select-none"
        >
          <div className="h-6 w-6 text-blue-600 transition-transform duration-500 group-hover:rotate-180">
            <img
              src="/logo-project-sphere.png"
              alt="ProjectSphere logo"
              draggable={false}
              onDragStart={(e) => e.preventDefault()}
              className="select-none pointer-events-none"
            />
          </div>

          <span className="relative text-lg font-extrabold select-none overflow-hidden inline-block">
            Project<span className="text-blue-600">Sphere</span>
            <span className="absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/40 to-transparent group-hover:translate-x-full transition-transform duration-700"></span>
          </span>
        </div>
    );
};

export default Logo;