import {
  NavigationMenuItem,
  NavigationMenuTrigger,
  NavigationMenuContent,
  NavigationMenuLink,
} from "@/components/ui/navigation-menu";
import { Link } from "react-router";

const DevelopersMenu = () => {
  const gettingStarted = [
    {
      name: "Documentation",
      description: "Guides, references, and tutorials",
      href: "/docs",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
        </svg>
      ),
    },
    {
      name: "API Reference",
      description: "Full API docs for every product",
      href: "/docs/reference",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      ),
    },
    {
      name: "Quickstarts",
      description: "Up and running in under 5 minutes",
      href: "/docs/guides/getting-started",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
        </svg>
      ),
    },
    {
      name: "CLI",
      description: "Manage your projects from the terminal",
      href: "/docs/reference/cli",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="4 17 10 11 4 5" />
          <line x1="12" x2="20" y1="19" y2="19" />
        </svg>
      ),
    },
    {
      name: "Migrate to Supabase",
      description: "Move from Postgres, MySQL, Heroku & more",
      href: "/docs/guides/migrations",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 12h14" />
          <path d="m12 5 7 7-7 7" />
        </svg>
      ),
    },
    {
      name: "Status",
      description: "Live platform uptime and incidents",
      href: "https://status.supabase.com",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
        </svg>
      ),
      badge: "Operational",
    },
  ];

  const resources = [
    {
      name: "GitHub",
      description: "Explore the source code",
      href: "https://github.com/supabase/supabase",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
          <path d="M9 18c-4.51 2-5-2-7-2" />
        </svg>
      ),
    },
    {
      name: "Changelog",
      description: "New features and improvements",
      href: "/changelog",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 20h9" /><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
        </svg>
      ),
    },
    {
      name: "Built With Supabase",
      description: "Apps & projects by the community",
      href: "/built-with-supabase",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ),
    },
    {
      name: "Support",
      description: "Get help from our team",
      href: "/support",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      ),
    },
    {
      name: "System Status",
      description: "Platform uptime & incidents",
      href: "https://status.supabase.com",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
        </svg>
      ),
    },
  ];

  const sdks = [
    { name: "JavaScript", href: "/docs/reference/javascript", color: "#f7df1e", initial: "JS" },
    { name: "Flutter", href: "/docs/reference/dart", color: "#54c5f8", initial: "FL" },
    { name: "Python", href: "/docs/reference/python", color: "#4b8bbe", initial: "PY" },
    { name: "Swift", href: "/docs/reference/swift", color: "#f05138", initial: "SW" },
    { name: "Kotlin", href: "/docs/reference/kotlin", color: "#7f52ff", initial: "KT" },
    { name: "C#", href: "/docs/reference/csharp", color: "#68217a", initial: "C#" },
  ];

  return (
    <>
    <NavigationMenuItem>
          <NavigationMenuTrigger className="font-medium cursor-pointer text-sm hover:text-blue-600 transition-colors duration-150 bg-transparent data-[state=open]:text-blue-600">
            Developers
          </NavigationMenuTrigger>

          <NavigationMenuContent>
            <div
              className="flex bg-white border border-gray-100 rounded-xl overflow-hidden"
              style={{ width: "820px" }}
            >
              {/* Left: Getting Started */}
              <div className="flex-none w-75 p-5 border-r border-gray-100 bg-gray-50/60">
                <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-400 mb-3 px-1">
                  Getting Started
                </p>
                <div className="space-y-0.5">
                  {gettingStarted.map((item) => (
                    <NavigationMenuLink key={item.name} asChild>
                      <Link
                        to={item.href}
                        className="flex items-start gap-3 px-3 py-2.5 rounded-lg text-gray-700 hover:bg-white hover:shadow-sm transition-all duration-150 group"
                      >
                        <span className="mt-0.5 text-gray-400 group-hover:text-blue-600 transition-colors duration-150 flex-shrink-0">
                          {item.icon}
                        </span>
                        <span className="flex-1">
                          <span className="flex items-center gap-2">
                            <span className="block text-sm font-medium text-gray-800 leading-tight">
                              {item.name}
                            </span>
                            {item.badge && (
                              <span className="inline-flex items-center gap-1 text-[10px] font-medium text-blue-600 bg-blue-50 border border-blue-200 rounded-full px-1.5 py-0.5 leading-none">
                                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 inline-block" />
                                {item.badge}
                              </span>
                            )}
                          </span>
                          <span className="block text-xs text-gray-500 mt-0.5 leading-snug">
                            {item.description}
                          </span>
                        </span>
                      </Link>
                    </NavigationMenuLink>
                  ))}
                </div>
              </div>

              {/* Middle: Resources */}
              <div className="flex-none w-[240px] p-5 border-r border-gray-100">
                <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-400 mb-3 px-1">
                  Resources
                </p>
                <div className="space-y-0.5">
                  {resources.map((item) => (
                    <NavigationMenuLink key={item.name} asChild>
                      <Link
                        to={item.href}
                        className="flex items-start gap-2.5 px-3 py-2.5 rounded-lg text-gray-700 hover:bg-gray-50 transition-all duration-150 group"
                      >
                        <span className="mt-0.5 text-gray-400 group-hover:text-blue-600 transition-colors duration-150 flex-shrink-0">
                          {item.icon}
                        </span>
                        <span>
                          <span className="block text-sm font-medium text-gray-800 leading-tight">
                            {item.name}
                          </span>
                          <span className="block text-xs text-gray-500 mt-0.5 leading-snug">
                            {item.description}
                          </span>
                        </span>
                      </Link>
                    </NavigationMenuLink>
                  ))}
                </div>
              </div>

              {/* Right: Client Libraries + Latest Updates */}
              <div className="flex-1 p-5 flex flex-col gap-5">
                {/* Client Libraries */}
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-400 mb-3 px-1">
                    Client Libraries
                  </p>
                  <div className="grid grid-cols-2 gap-1.5">
                    {sdks.map((sdk) => (
                      <NavigationMenuLink key={sdk.name} asChild>
                        <Link
                          to={sdk.href}
                          className="flex items-center gap-2.5 px-3 py-2 rounded-lg border border-gray-100 hover:border-blue-600/30 hover:bg-green-50/20 transition-all duration-150 group"
                        >
                          <span
                            className="w-6 h-6 rounded flex items-center justify-center text-[10px] font-bold flex-shrink-0"
                            style={{ backgroundColor: sdk.color + "20", color: sdk.color }}
                          >
                            {sdk.initial}
                          </span>
                          <span className="text-sm text-gray-700 group-hover:text-gray-900 font-medium">
                            {sdk.name}
                          </span>
                        </Link>
                      </NavigationMenuLink>
                    ))}
                  </div>
                </div>

                {/* Latest update card */}
                <div className="mt-auto">
                  <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-400 mb-3 px-1">
                    Latest Update
                  </p>
                  <NavigationMenuLink asChild>
                    <Link
                      to="/blog/supabase-lw13"
                      className="block p-3.5 rounded-xl border border-gray-100 hover:border-blue-600/40 hover:bg-green-50/20 transition-all duration-150 group"
                    >
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className="text-[10px] font-semibold uppercase tracking-widest text-blue-600">
                          Launch Week 13
                        </span>
                        <span className="h-px flex-1 bg-gray-100" />
                      </div>
                      <p className="text-sm font-medium text-gray-800 leading-snug group-hover:text-blue-600 transition-colors duration-150">
                        Supabase is now generally available →
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        Explore all announcements from our biggest launch week yet.
                      </p>
                    </Link>
                  </NavigationMenuLink>
                </div>
              </div>
            </div>
          </NavigationMenuContent>
    </NavigationMenuItem>
    </>
  );
};

export default DevelopersMenu;