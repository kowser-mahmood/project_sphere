import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuTrigger,
  NavigationMenuContent,
  NavigationMenuLink,
} from "@/components/ui/navigation-menu";
import { Link } from "react-router";

const ProductMenu = () => {
  const coreProducts = [
    {
      name: "Database",
      description: "Fully portable Postgres database",
      href: "/database",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="12" cy="5" rx="9" ry="3" />
          <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
          <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
        </svg>
      ),
    },
    {
      name: "Authentication",
      description: "User Management out of the box",
      href: "/auth",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
        </svg>
      ),
    },
    {
      name: "Storage",
      description: "Serverless storage for any media",
      href: "/storage",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 12H2" />
          <path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" />
        </svg>
      ),
    },
    {
      name: "Edge Functions",
      description: "Deploy code globally on the edge",
      href: "/edge-functions",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <line x1="2" x2="22" y1="12" y2="12" />
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
      ),
    },
    {
      name: "Realtime",
      description: "Synchronize and broadcast events",
      href: "/realtime",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
        </svg>
      ),
    },
    {
      name: "AI & Vectors",
      description: "Integrate cutting-edge AI features",
      href: "/ai",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2a10 10 0 1 0 10 10" />
          <path d="M12 8v4l3 3" />
          <path d="M18.4 5.6a9 9 0 0 1 0 12.8" />
        </svg>
      ),
    },
  ];

  const modules = [
    {
      name: "Vector",
      description: "AI toolkit to manage embeddings",
      href: "/modules/vector",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="m5 3 4 4-4 4" /><path d="M19 11V7a4 4 0 0 0-4-4H9" /><path d="m19 21-4-4 4-4" /><path d="M5 13v4a4 4 0 0 0 4 4h6" />
        </svg>
      ),
    },
    {
      name: "Cron",
      description: "Schedule and manage recurring jobs",
      href: "/modules/cron",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
        </svg>
      ),
    },
    {
      name: "Queues",
      description: "Durable message queues with guaranteed delivery",
      href: "/modules/queues",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 6h18M3 12h18M3 18h18" />
        </svg>
      ),
    },
    {
      name: "Analytics",
      description: "Query logs and metrics in real time",
      href: "/modules/analytics",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <line x1="18" x2="18" y1="20" y2="10" /><line x1="12" x2="12" y1="20" y2="4" /><line x1="6" x2="6" y1="20" y2="14" />
        </svg>
      ),
    },
  ];

  const customerStory = {
    logo: "hyper",
    text: "Hyper builds AI marketing agents on Supabase",
    href: "/customers/hyper",
  };

  const comparisons = [
    { name: "Supabase vs Firebase", href: "/compare/firebase" },
    { name: "Supabase vs Heroku Postgres", href: "/compare/heroku" },
    { name: "Supabase vs Auth0", href: "/compare/auth0" },
    { name: "Supabase vs PlanetScale", href: "/compare/planetscale" },
  ];

  return (
    <>
    <NavigationMenuItem>
          <NavigationMenuTrigger className="font-medium cursor-pointer text-sm text-gray-800 hover:text-blue-600 transition-colors duration-150 bg-transparent data-[state=open]:text-blue-600">
            Product
          </NavigationMenuTrigger>

          <NavigationMenuContent>
            <div
              className="flex bg-white border border-gray-100 rounded-xl overflow-hidden"
              style={{ width: "780px" }}
            >
              {/* Left: Core Products */}
              <div className="flex-none w-[280px] p-5 border-r border-gray-100 bg-gray-50/60">
                <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-400 mb-3 px-1">
                  Products
                </p>
                <div className="space-y-0.5">
                  {coreProducts.map((item) => (
                    <NavigationMenuLink key={item.name} asChild>
                      <Link
                        to={item.href}
                        className="flex items-start gap-3 px-3 py-2.5 rounded-lg text-gray-700 hover:bg-white hover:shadow-sm transition-all duration-150 group"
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

              {/* Middle: Modules */}
              <div className="flex-none w-[240px] p-5 border-r border-gray-100">
                <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-400 mb-3 px-1">
                  Modules
                </p>
                <div className="space-y-0.5">
                  {modules.map((item) => (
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

                <div className="mt-4 pt-4 border-t border-gray-100">
                  <NavigationMenuLink asChild>
                    <Link
                      to="/features"
                      className="flex items-start gap-2.5 px-3 py-2.5 rounded-lg hover:bg-gray-50 transition-all duration-150 group"
                    >
                      <span className="mt-0.5 text-gray-400 group-hover:text-blue-600 transition-colors duration-150 flex-shrink-0">
                        <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                        </svg>
                      </span>
                      <span>
                        <span className="block text-sm font-medium text-gray-800 leading-tight">Features</span>
                        <span className="block text-xs text-gray-500 mt-0.5 leading-snug">Explore everything you can do with Supabase.</span>
                      </span>
                    </Link>
                  </NavigationMenuLink>
                </div>
              </div>

              {/* Right: Customer Story + Compare */}
              <div className="flex-1 p-5 flex flex-col gap-5">
                {/* Customer Story */}
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-400 mb-3 px-1">
                    Customer Stories &rsaquo;
                  </p>
                  <NavigationMenuLink asChild>
                    <Link
                      to={customerStory.href}
                      className="flex items-center gap-3 p-3 rounded-lg border border-gray-100 hover:border-blue-600/30 hover:bg-green-50/30 transition-all duration-150"
                    >
                      <div className="w-10 h-10 rounded-md bg-gray-900 flex items-center justify-center flex-shrink-0">
                        <span className="text-white text-xs font-bold">H</span>
                      </div>
                      <p className="text-xs text-gray-600 leading-snug">
                        {customerStory.text}
                      </p>
                    </Link>
                  </NavigationMenuLink>
                </div>

                {/* Compare */}
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-400 mb-3 px-1">
                    Compare Supabase
                  </p>
                  <div className="space-y-0.5">
                    {comparisons.map((item) => (
                      <NavigationMenuLink key={item.name} asChild>
                        <Link
                          to={item.href}
                          className="block px-3 py-1.5 text-sm text-gray-600 hover:text-blue-600 rounded-md hover:bg-green-50/40 transition-all duration-150"
                        >
                          {item.name}
                        </Link>
                      </NavigationMenuLink>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <div className="mt-auto pt-3 border-t border-gray-100">
                  <NavigationMenuLink asChild>
                    <Link
                      to="/start"
                      className="flex items-center justify-center w-full px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors duration-150"
                    >
                      Start your project →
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

export default ProductMenu;