/* eslint-disable react-hooks/static-components */
import React, { useEffect, useState } from 'react';

const Icon = ({ d, size = 16, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round"
    strokeLinejoin="round" className={className}>
    <path d={d} />
  </svg>
);

const InputField = ({ label, name, value, onChange, type = "text", placeholder }) => (
  <div>
    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">{label}</label>
    <input type={type} name={name} value={value} onChange={onChange} placeholder={placeholder}
      className="w-full px-3 py-2.5 rounded-lg border border-gray-200 text-sm text-gray-800
        placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-shadow" />
  </div>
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

const EditProfileDialog = ({ open, onClose, profile, onSave }) => {
  const [form, setForm] = useState({ ...profile });
  const [skillInput, setSkillInput] = useState("");

  useEffect(() => { if (open) setForm({ ...profile }); }, [open, profile]);

  if (!open) return null;

  const handle      = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  const addSkill    = () => {
    const s = skillInput.trim();
    if (s && !form.skills.includes(s)) setForm(f => ({ ...f, skills: [...f.skills, s] }));
    setSkillInput("");
  };
  const removeSkill = skill => setForm(f => ({ ...f, skills: f.skills.filter(s => s !== skill) }));


  const handleSave  = () => { 
    onSave(form);
    onClose();
   };

  const Section = ({ title }) => (
    <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mt-5 mb-3 border-b border-gray-100 pb-1">{title}</p>
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden"
        onClick={e => e.stopPropagation()}>

        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <div>
            <h2 className="text-base font-bold text-gray-900">Edit Profile</h2>
            <p className="text-xs text-gray-400 mt-0.5">Update your public information</p>
          </div>
          <button onClick={onClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors">
            <Icon d={icons.x} size={16} />
          </button>
        </div>

        <div className="overflow-y-auto px-6 py-2 flex-1">
          <Section title="Profile Photo" />
          <div className="flex items-center gap-4 mb-2">
            <div className="relative group w-20 h-20 flex-shrink-0">
              <img src={form?.photo_url || '/profile.png'} alt="avatar"
                className="w-20 h-20 rounded-full object-cover border-4 border-white shadow"
                onError={e => { e.target.src = "/profile.png"; }} />
              <label className="absolute inset-0 rounded-full bg-black/40 opacity-0 group-hover:opacity-100
                transition-opacity flex items-center justify-center cursor-pointer">
                <Icon d={icons.camera} size={20} className="text-white" />
                <input type="file" accept="image/*" className="hidden"
                  onChange={e => { const f = e.target.files[0]; if (f) setForm(p => ({ ...p, avatar: URL.createObjectURL(f) })); }} />
              </label>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-700">Upload new photo</p>
              <p className="text-xs text-gray-400 mt-0.5">JPG, PNG or GIF · max 2 MB</p>
              <label className="mt-2 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium
                bg-blue-50 text-blue-700 border border-blue-200 hover:bg-blue-100 cursor-pointer transition-colors">
                <Icon d={icons.camera} size={12} /> Choose Photo
                <input type="file" accept="image/*" className="hidden"
                  onChange={e => { const f = e.target.files[0]; if (f) setForm(p => ({ ...p, avatar: URL.createObjectURL(f) })); }} />
              </label>
            </div>
          </div>

          <Section title="Basic Info" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <InputField label="Full Name"    name="name"       value={form.name}       onChange={handle} placeholder="Your full name" />
            <InputField label="Role / Title" name="role"       value={form.role}       onChange={handle} placeholder="e.g. Full-Stack Developer" />
            <InputField label="University"   name="university" value={form.university} onChange={handle} placeholder="Your university" />
            <InputField label="Location"     name="location"   value={form.location}   onChange={handle} placeholder="City, Country" />
            <InputField label="Joined Date"  name="joinedDate" value={form.joinedDate} onChange={handle} placeholder="e.g. Jan 2024" />
          </div>
          <div className="mt-3">
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">Short Bio</label>
            <textarea name="bio" value={form.bio} onChange={handle} rows={3} placeholder="Write a short bio about yourself…"
              className="w-full px-3 py-2.5 rounded-lg border border-gray-200 text-sm text-gray-800
                placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-shadow resize-none" />
          </div>

          <Section title="Contact" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <InputField label="Mobile"  name="phone"   value={form.mobile_number}   onChange={handle} placeholder="+88 01XXXXXXXXX" />
            <InputField label="Email"   name="email"   value={form.email}   onChange={handle} type="email" placeholder="you@example.com" />
            <InputField label="Address" name="address" value={form.address} onChange={handle} placeholder="Street / District" />
            <InputField label="Website" name="website" value={form.website} onChange={handle} placeholder="https://yoursite.com" />
          </div>

          <Section title="Social Links" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <InputField label="GitHub"    name="github"    value={form.github}    onChange={handle} placeholder="https://github.com/username" />
            <InputField label="Twitter/X" name="twitter"   value={form.x_handle}   onChange={handle} placeholder="https://twitter.com/username" />
            <InputField label="LinkedIn"  name="linkedin"  value={form.linkedin}  onChange={handle} placeholder="https://linkedin.com/in/username" />
            <InputField label="Instagram" name="instagram" value={form.instagram} onChange={handle} placeholder="https://instagram.com/username" />
          </div>

          <Section title="Skills" />
          <div className="flex flex-wrap gap-1.5 mb-2">
            {form.skills.map(s => (
              <span key={s} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-100">
                {s}
                <button onClick={() => removeSkill(s)} className="ml-0.5 text-blue-400 hover:text-red-500 transition-colors">
                  <Icon d={icons.x} size={11} />
                </button>
              </span>
            ))}
          </div>
          <div className="flex gap-2">
            <input value={skillInput} onChange={e => setSkillInput(e.target.value)}
              onKeyDown={e => e.key === "Enter" && (e.preventDefault(), addSkill())}
              placeholder="Add a skill and press Enter…"
              className="flex-1 px-3 py-2 rounded-lg border border-gray-200 text-sm text-gray-800
                placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-shadow" />
            <button onClick={addSkill} className="px-3 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors">
              <Icon d={icons.plus} size={15} />
            </button>
          </div>
          <div className="h-4" />
        </div>

        <div className="flex items-center justify-end gap-2 px-6 py-4 border-t border-gray-100 bg-gray-50/60">
          <button onClick={onClose}
            className="px-4 py-2 rounded-lg text-sm font-medium text-gray-600 border border-gray-200 hover:bg-gray-100 transition-colors">
            Cancel
          </button>
          <button onClick={handleSave}
            className="px-5 py-2 rounded-lg text-sm font-semibold bg-blue-600 text-white hover:bg-blue-700 shadow-sm shadow-blue-200 transition-all">
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditProfileDialog;