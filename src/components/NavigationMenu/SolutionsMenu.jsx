import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuTrigger,
  NavigationMenuContent,
  NavigationMenuLink,
} from "@/components/ui/navigation-menu";
import { Link } from "react-router";

const SolutionsMenu = () => {
  const useCases = [
    {
      name: "AI & Machine Learning",
      description: "Build AI apps with pgvector & embeddings",
      href: "/solutions/ai",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2a8 8 0 0 1 8 8v1a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3v-1a8 8 0 0 1 8-8z"/><path d="M9 21h6"/><path d="M12 17v4"/>
        </svg>
      ),
    },
    {
      name: "SaaS Applications",
      description: "Launch products with auth, DB & storage",
      href: "/solutions/saas",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8"/><path d="M12 17v4"/>
        </svg>
      ),
    },
    {
      name: "Mobile Apps",
      description: "Realtime sync and offline support",
      href: "/solutions/mobile",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="5" y="2" width="14" height="20" rx="2"/><path d="M12 18h.01"/>
        </svg>
      ),
    },
    {
      name: "Websites",
      description: "Backend for content-driven web apps",
      href: "/solutions/websites",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10"/><line x1="2" x2="22" y1="12" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
        </svg>
      ),
    },
    {
      name: "APIs & Backends",
      description: "Instant RESTful & GraphQL APIs",
      href: "/solutions/backend",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>
        </svg>
      ),
    },
    {
      name: "Multi-Tenancy",
      description: "Isolated databases per customer",
      href: "/solutions/multi-tenancy",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
        </svg>
      ),
    },
  ];

  const teamTypes = [
    {
      name: "Startups",
      description: "Move fast with a full backend on day one",
      href: "/solutions/startups",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>
        </svg>
      ),
    },
    {
      name: "Enterprise",
      description: "SOC2, SSO, SLAs and dedicated support",
      href: "/solutions/enterprise",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
        </svg>
      ),
      badge: "SOC2",
    },
    {
      name: "Solo Developers",
      description: "Generous free tier, no credit card needed",
      href: "/solutions/solo",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
        </svg>
      ),
    },
    {
      name: "Agencies",
      description: "Manage multiple client projects easily",
      href: "/solutions/agencies",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
        </svg>
      ),
    },
  ];

  const caseStudies = [
    {
      company: "Mozilla",
      detail: "Scaled to 1M+ users with Supabase Auth",
      initial: "Mo",
      color: "#e66000",
      href: "/customers/mozilla",
    },
    {
      company: "1Password",
      detail: "Migrated from Firebase in 2 weeks",
      initial: "1P",
      color: "#1a8cff",
      href: "/customers/1password",
    },
    {
      company: "Pika",
      detail: "Powering viral AI video generation",
      initial: "Pi",
      color: "#a855f7",
      href: "/customers/pika",
    },
  ];

  return (
    <>
    <NavigationMenuItem>
          <NavigationMenuTrigger className="font-medium cursor-pointer text-sm text-gray-800 hover:text-blue-600 transition-colors duration-150 bg-transparent data-[state=open]:text-blue-600">
            Solutions
          </NavigationMenuTrigger>

          <NavigationMenuContent>
            <div
              className="flex bg-white border border-gray-100 rounded-xl overflow-hidden"
              style={{ width: "860px" }}
            >
              {/* Left: Use Cases */}
              <div className="flex-none w-[300px] p-5 border-r border-gray-100 bg-gray-50/60">
                <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-400 mb-3 px-1">
                  Use Cases
                </p>
                <div className="space-y-0.5">
                  {useCases.map((item) => (
                    <NavigationMenuLink key={item.name} asChild>
                      <Link
                        to={item.href}
                        className="flex items-start gap-3 px-3 py-2.5 rounded-lg hover:bg-white hover:shadow-sm transition-all duration-150 group"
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

              {/* Middle: By Team */}
              <div className="flex-none w-[240px] p-5 border-r border-gray-100">
                <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-400 mb-3 px-1">
                  By Team
                </p>
                <div className="space-y-0.5">
                  {teamTypes.map((item) => (
                    <NavigationMenuLink key={item.name} asChild>
                      <Link
                        to={item.href}
                        className="flex items-start gap-2.5 px-3 py-2.5 rounded-lg hover:bg-gray-50 transition-all duration-150 group"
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
                              <span className="inline-flex items-center text-[10px] font-semibold text-blue-600 bg-blue-50 border border-blue-200 rounded-full px-1.5 py-0.5 leading-none">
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

                {/* Partners link */}
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <NavigationMenuLink asChild>
                    <Link
                      to="/partners"
                      className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg hover:bg-gray-50 transition-all duration-150 group"
                    >
                      <span className="text-gray-400 group-hover:text-blue-600 transition-colors duration-150">
                        <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                          <path d="m6 9 6 6 6-6"/>
                        </svg>
                      </span>
                      <span>
                        <span className="block text-sm font-medium text-gray-800 leading-tight">Partners</span>
                        <span className="block text-xs text-gray-500 mt-0.5">Integrations & certified experts</span>
                      </span>
                    </Link>
                  </NavigationMenuLink>
                </div>
              </div>

              {/* Right: Case Studies + CTA */}
              <div className="flex-1 p-5 flex flex-col gap-5">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-400 mb-3 px-1">
                    Customer Stories &rsaquo;
                  </p>
                  <div className="space-y-2">
                    {caseStudies.map((item) => (
                      <NavigationMenuLink key={item.company} asChild>
                        <Link
                          to={item.href}
                          className="flex items-center gap-3 p-3 rounded-lg border border-gray-100 hover:border-blue-600text-blue-600/30 hover:bg-green-50/20 transition-all duration-150 group"
                        >
                          <div
                            className="w-8 h-8 rounded-md flex items-center justify-center text-[11px] font-bold flex-shrink-0 text-white"
                            style={{ backgroundColor: item.color }}
                          >
                            {item.initial}
                          </div>
                          <div>
                            <span className="block text-xs font-semibold text-gray-800">{item.company}</span>
                            <span className="block text-xs text-gray-500 leading-snug">{item.detail}</span>
                          </div>
                          <span className="ml-auto text-gray-300 group-hover:text-blue-600 transition-colors duration-150">
                            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>
                            </svg>
                          </span>
                        </Link>
                      </NavigationMenuLink>
                    ))}
                  </div>
                </div>

                {/* Security callout */}
                <div className="rounded-xl border border-gray-100 bg-gradient-to-br from-gray-50 to-green-50/30 p-4">
                  <div className="flex items-center gap-2 mb-1.5">
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#3ecf8e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                    </svg>
                    <span className="text-xs font-semibold text-gray-700">Enterprise-Ready Security</span>
                  </div>
                  <p className="text-xs text-gray-500 leading-snug mb-3">
                    SOC2 Type II, HIPAA-compliant, and GDPR-ready. Custom SLAs and dedicated support available.
                  </p>
                  <NavigationMenuLink asChild>
                    <Link
                      to="/solutions/enterprise"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-600 hover:underline"
                    >
                      Talk to Sales
                      <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>
                      </svg>
                    </Link>
                  </NavigationMenuLink>
                </div>

                {/* Bottom CTA */}
                <div className="mt-auto pt-3 border-t border-gray-100">
                  <NavigationMenuLink asChild>
                    <Link
                      to="/start"
                      className="flex items-center justify-center w-full px-4 py-2 bg-blue-600text-blue-600 text-white text-sm font-medium rounded-lg hover:bg-[#2bb87a] transition-colors duration-150"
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

export default SolutionsMenu;