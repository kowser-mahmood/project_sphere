import { AuthContext } from "@/Context/AuthContext.";
import useAxios from "@/Hooks/useAxios";
import { useState, useEffect, use } from "react";
import { Outlet, NavLink } from "react-router";
import EditProfileDialog from "./EditProfileDialog";
import ProfileSkeleton from "./ProfileSkeleton";
import AvatarWithProgress from "./AvatarWithProgress";

const Icon = ({ d, size = 16, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round"
    strokeLinejoin="round" className={className}>
    <path d={d} />
  </svg>
);

const icons = {
  mapPin:    "M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z M12 7a3 3 0 100 6 3 3 0 000-6z",
  briefcase: "M20 7H4a2 2 0 00-2 2v10a2 2 0 002 2h16a2 2 0 002-2V9a2 2 0 00-2-2zM16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2",
  calendar:  "M3 9h18M16 3v4M8 3v4M3 5a2 2 0 012-2h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5z",
  link2:     "M15 7h3a5 5 0 010 10h-3m-6 0H6A5 5 0 016 7h3m-1 5h8",
  userPlus:  "M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2M9 7a4 4 0 100 8 4 4 0 000-8zM20 8v6M23 11h-6",
  edit2:     "M17 3a2.828 2.828 0 114 4L7.5 20.5 2 22l1.5-5.5L17 3z",
  dots:      "M5 12h.01M12 12h.01M19 12h.01",
  x:         "M18 6L6 18M6 6l12 12",
  check:     "M20 6L9 17l-5-5",
  phone:     "M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8 19.79 19.79 0 01.15 1.2 2 2 0 012.11 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 7.91a16 16 0 006.18 6.18l.91-.91a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z",
  mail:      "M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z M22 6l-10 7L2 6",
  globe:     "M2 12a10 10 0 1020 0A10 10 0 002 12z M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z",
  flag:      "M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z M4 22v-7",
  copy:      "M8 4H6a2 2 0 00-2 2v14a2 2 0 002 2h12a2 2 0 002-2V8l-4-4H8z M14 2v6h6M10 12h4M10 16h4",
  camera:    "M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z M12 17a4 4 0 100-8 4 4 0 000 8z",
  plus:      "M12 5v14M5 12h14",
  refresh:   "M23 4v6h-6M1 20v-6h6M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15",
  sparkle:   "M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z",
};

const GithubIcon    = () => <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.741 0 .267.18.578.688.48C19.138 20.161 22 16.416 22 12c0-5.523-4.477-10-10-10z"/></svg>;
const TwitterIcon   = () => <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>;
const LinkedInIcon  = () => <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>;
const InstagramIcon = () => <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>;

const SkillBadge = ({ label }) => (
  <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-100">
    {label}
  </span>
);

const useCompletion = (profile) => {
  if (!profile) return { percent: 0, completed: 0, total: 12, missing: [], fields: [] };
  const fields = [
    { label: "Full name",   done: !!profile?.first_name },
    { label: "Role",        done: !!profile?.top_skill },
    { label: "University",  done: !!profile?.company_name },
    { label: "Location",    done: !!profile?.country },
    { label: "Bio",         done: !!profile?.bio },
    { label: "Phone",       done: !!profile?.mobile_number },
    { label: "Email",       done: !!profile?.email },
    { label: "Address",     done: !!profile?.addresses },
    { label: "Website",     done: !!profile?.website },
    { label: "GitHub",      done: !!profile?.github },
    { label: "Photo",       done: !!profile?.photo_url && profile?.photo_url !== "/profile?.jpg" },
    { label: "Skills",      done: profile?.skills?.length > 0 },
  ];
  const completed = fields.filter(f => f.done).length;
  return {
    percent:   Math.round((completed / fields.length) * 100),
    completed,
    total:     fields.length,
    missing:   fields.filter(f => !f.done).map(f => f.label),
    fields,
  };
};


const AvatarModal = ({ open, onClose, src, name }) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm" onClick={onClose}>
      <div className="relative bg-white rounded-2xl shadow-2xl p-2 max-w-sm w-full mx-4" onClick={e => e.stopPropagation()}>
        <button onClick={onClose}
          className="absolute -top-3 -right-3 w-7 h-7 rounded-full bg-white shadow border border-gray-200
            flex items-center justify-center text-gray-500 hover:text-gray-900 transition-colors z-10">
          <Icon d={icons.x} size={14} />
        </button>
        <img src={src || '/profile.png'} alt={name} className="w-full rounded-xl object-cover aspect-square"
          onError={e => { e.target.src = "/profile.png"; }} />
        <p className="text-center text-sm font-semibold text-gray-700 mt-3 mb-1">{name}</p>
      </div>
    </div>
  );
};

const DropdownMenu = ({ open, onClose }) => {
  if (!open) return null;
  const items = [
    { icon: icons.copy,  label: "Copy profile URL" },
    { icon: icons.globe, label: "View public profile" },
    { icon: icons.flag,  label: "Report user", danger: true },
  ];
  return (
    <>
      <div className="fixed inset-0 z-30" onClick={onClose} />
      <div className="absolute right-0 top-10 z-40 w-52 bg-white rounded-xl shadow-xl border border-gray-100 py-1 overflow-hidden">
        {items.map(({ icon, label, danger }) => (
          <button key={label} onClick={onClose}
            className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors
              ${danger ? "text-red-500 hover:bg-red-50" : "text-gray-700 hover:bg-gray-50"}`}>
            <Icon d={icon} size={14} />
            {label}
          </button>
        ))}
      </div>
    </>
  );
};

const Profile = () => {
  const axiosInstance = useAxios();
  const { user } = use(AuthContext);
  const [profile,      setProfile]      = useState(null);
  const [loading,      setLoading]      = useState(true);
  const [error,        setError]        = useState(null);
  const [avatarOpen,   setAvatarOpen]   = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [editOpen,     setEditOpen]     = useState(false);
  const [connected,    setConnected]    = useState(false);

  const fetchProfile = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await axiosInstance.get(`profile?email=${encodeURIComponent(user.email)}`);
      setProfile(res.data);
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchProfile(); }, []);

  const { percent, completed, total, missing } = useCompletion(profile);

  const tabs = [
    { to: "",            label: "Overview"    },
    { to: "connections", label: "Connections" },
    { to: "projects",    label: "Projects"    },
  ];

  if (loading) return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-4"><ProfileSkeleton /></div>
    </div>
  );

  if (error) return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="flex flex-col items-center text-center py-16">
        <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center mb-3">
          <Icon d={icons.x} size={20} className="text-red-400" />
        </div>
        <p className="text-sm font-semibold text-gray-700">Failed to load profile</p>
        <p className="text-xs text-gray-400 mt-1 mb-4 max-w-xs">{error}</p>
        <button onClick={fetchProfile}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold
            bg-blue-600 text-white hover:bg-blue-700 transition-colors shadow-sm">
          <Icon d={icons.refresh} size={13} /> Try again
        </button>
      </div>
    </div>
  );

  const socialLinks = [
    { icon: <GithubIcon />,    label: "GitHub",    href: profile?.github    },
    { icon: <TwitterIcon />,   label: "X",   href: profile?.x_handle   },
    { icon: <InstagramIcon />, label: "Instagram", href: profile?.instagram },
    { icon: <LinkedInIcon />,  label: "LinkedIn",  href: profile?.linkedin  },
  ];

  return (
    <>
      <AvatarModal open={avatarOpen} onClose={() => setAvatarOpen(false)} src={profile?.photo_url} name={profile?.first_name} />
      <EditProfileDialog open={editOpen} onClose={() => setEditOpen(false)} profile={profile} onSave={setProfile} />

      <div className="min-h-screen bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">

            <div className="h-20 bg-gradient-to-r from-blue-700 via-blue-600 to-blue-400 relative overflow-hidden">
              <div className="absolute inset-0 opacity-[0.15]"
                style={{ backgroundImage: "radial-gradient(circle at 20% 50%,#fff 1px,transparent 1px),radial-gradient(circle at 80% 20%,#fff 1px,transparent 1px)", backgroundSize: "40px 40px" }} />
              <div className="absolute -bottom-10 -right-10 w-52 h-52 rounded-full bg-blue-500/20 blur-2xl" />
            </div>

            <div className="px-6 pt-0 pb-0">
              <div className="-mt-14 mb-4 flex items-end justify-between">

                <AvatarWithProgress
                  src={profile?.photo_url || '/profile.png'}
                  name={profile?.first_name}
                  percent={percent}
                  completed={completed}
                  total={total}
                  missing={missing}
                  onOpen={() => setAvatarOpen(true)}
                />

                <div className="hidden sm:flex items-center gap-8 pb-1">
                  {/* {profile?.stats.map(s => (
                    <div key={s.label} className="text-center">
                      <p className="text-xl font-bold text-gray-900 leading-tight">{s.value}</p>
                      <p className="text-xs text-gray-500">{s.label}</p>
                    </div>
                  ))} */}
                </div>
              </div>

              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mb-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h1 className="text-xl font-bold text-gray-900 tracking-tight">{profile?.first_name + " " + profile?.last_name}</h1>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-green-50 text-green-700 border border-green-200">
                      <Icon d={icons.check} size={10} /> Verified
                    </span>
                  </div>

                  <p className="text-sm text-gray-500 mt-0.5">
                    {profile?.top_skill} · {profile?.company_name} · {profile?.country}
                  </p>

                  <div className="flex flex-wrap items-center gap-3 mt-2 text-xs text-gray-500">
                    <span className="flex items-center gap-1.5"><Icon d={icons.mapPin}    size={12} className="text-blue-500" />{profile?.country}</span>
                    <span className="flex items-center gap-1.5"><Icon d={icons.briefcase} size={12} className="text-blue-500" />{profile?.top_skill}</span>
                    <span className="flex items-center gap-1.5"><Icon d={icons.calendar}  size={12} className="text-blue-500" />Joined {new Date(profile?.created_at).toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric'
  })}</span>
                  </div>

                  {profile?.bio && (
                    <p className="text-sm text-gray-600 leading-relaxed mt-2 max-w-2xl">{profile?.bio}</p>
                  )}

                  <div className="flex items-center gap-1.5 mt-3">
                    {socialLinks.map(({ icon, label, href }) => (
                      <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}
                        className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-500
                          hover:text-blue-600 hover:bg-blue-50 border border-gray-200 hover:border-blue-200 transition-all">
                        {icon}
                      </a>
                    ))}
                    {profile?.website && (
                      <a href={profile?.website} target="_blank" rel="noreferrer"
                        className="ml-1 flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium
                          text-gray-600 hover:text-blue-600 border border-gray-200 hover:border-blue-200 hover:bg-blue-50 transition-all">
                        <Icon d={icons.link2} size={12} /> Website
                      </a>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-1.5 mt-3 mb-4">
                    {profile?.skills.map(s => <SkillBadge key={s} label={s} />)}
                  </div>
                </div>

                <div className="flex-shrink-0 bg-gray-50 rounded-xl border border-gray-100 p-4 space-y-2.5 min-w-[210px] text-sm self-start">
                  {[
                    { icon: icons.phone,  label: "Mobile",  value: profile?.mobile_number || 'not given'   },
                    { icon: icons.mail,   label: "Email",   value: profile?.email || 'not given'  },
                    { icon: icons.mapPin, label: "Address", value: profile?.addresses[0]?.address_line || 'not given' },
                  ].map(({ icon, label, value }) => (
                    <div key={label} className="flex items-center gap-3">
                      <Icon d={icon} size={13} className="text-blue-500 flex-shrink-0" />
                      <div className="min-w-0">
                        <p className="text-[10px] text-gray-400 uppercase tracking-wide">{label}</p>
                        <p className="font-medium text-gray-800 text-xs leading-snug truncate">{value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="border-t border-gray-100 px-6 flex items-center justify-between gap-2 flex-wrap">
              <nav className="flex items-center">
                {tabs.map(({ to, label }) => (
                  <NavLink key={to} to={to} end
                    className={({ isActive }) =>
                      `relative px-4 py-3.5 text-sm font-medium transition-colors
                      ${isActive ? "text-blue-600" : "text-gray-500 hover:text-gray-800"}`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        {label}
                        {isActive && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 rounded-full" />}
                      </>
                    )}
                  </NavLink>
                ))}
              </nav>

              <div className="flex items-center gap-2 py-2">
                <button onClick={() => setConnected(c => !c)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold transition-all
                    ${connected ? "bg-gray-100 text-gray-700 hover:bg-gray-200" : "bg-blue-600 text-white hover:bg-blue-700 shadow-sm shadow-blue-200"}`}>
                  {connected ? <><Icon d={icons.check} size={14} /> Connected</> : <><Icon d={icons.userPlus} size={14} /> Connect</>}
                </button>

                <button onClick={() => setEditOpen(true)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium
                    text-gray-700 border border-gray-200 hover:bg-gray-50 transition-colors">
                  <Icon d={icons.edit2} size={13} /> Edit Profile
                </button>

                <div className="relative">
                  <button onClick={() => setDropdownOpen(o => !o)}
                    className="w-9 h-9 rounded-lg flex items-center justify-center text-gray-500
                      border border-gray-200 hover:bg-gray-50 transition-colors"
                    aria-label="More options">
                    <Icon d={icons.dots} size={18} />
                  </button>
                  <DropdownMenu open={dropdownOpen} onClose={() => setDropdownOpen(false)} />
                </div>
              </div>
            </div>

            <div className="px-6 py-6 min-h-52">
              <Outlet />
            </div>

          </div>
        </div>
      </div>
    </>
  );
};

export default Profile;