
"use client";

import { useState } from "react";
import { UserRound, Lock, Save, Camera } from "lucide-react";

export default function AdminProfilePage() {
  const [profile, setProfile] = useState({
    name: "Sanma Administrator",
    email: "admin@sanma.com",
    phone: "+91 00000 00000",
    role: "Super Admin",
  });

  const [passwords, setPasswords] = useState({
    current: "",
    next: "",
    confirm: "",
  });

  const [message, setMessage] = useState("");

  function updateProfile(key: keyof typeof profile, value: string) {
    setProfile(current => ({ ...current, [key]: value }));
    setMessage("");
  }

  function saveProfile() {
    if (!profile.name.trim() || !profile.email.trim()) {
      setMessage("Name and email are required.");
      return;
    }
    setMessage("Profile details validated. Database saving will be added later.");
  }

  function updatePassword() {
    if (!passwords.current || !passwords.next || !passwords.confirm) {
      setMessage("Please complete all password fields.");
      return;
    }
    if (passwords.next.length < 8) {
      setMessage("New password must contain at least 8 characters.");
      return;
    }
    if (passwords.next !== passwords.confirm) {
      setMessage("New password and confirmation do not match.");
      return;
    }
    setMessage("Password fields validated. No password has been changed or saved.");
    setPasswords({ current: "", next: "", confirm: "" });
  }

  return (
    <div className="min-h-screen bg-[#FAF6EE] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-4xl space-y-7">
        <div>
          <p className="text-sm text-[#8B7770]">Admin / Profile</p>
          <h1 className="mt-2 font-[family-name:var(--font-playfair)] text-3xl font-semibold text-[#5A0F18]">Admin Profile</h1>
          <p className="mt-2 text-sm text-[#6B6360]">Manage your administrator account details.</p>
        </div>

        <section className="border border-[#E6D8C4] bg-white">
          <div className="flex flex-col items-center gap-4 border-b border-[#E6D8C4] p-6 sm:flex-row">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#F1E9DA] text-[#5A0F18]">
              <UserRound size={36} />
            </div>
            <div className="text-center sm:text-left">
              <h2 className="text-xl font-semibold text-[#5A0F18]">{profile.name}</h2>
              <p className="mt-1 text-sm text-[#8B7770]">{profile.role}</p>
              <span className="mt-2 inline-block bg-green-50 px-3 py-1 text-xs text-green-700">Demo account</span>
            </div>
          </div>

          <div className="p-5 sm:p-6">
            <div className="mb-5 flex items-center gap-2">
              <UserRound size={19} className="text-[#C9A24B]" />
              <h2 className="font-semibold text-[#5A0F18]">Personal Information</h2>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium">Full Name</label>
                <input value={profile.name} onChange={e => updateProfile("name", e.target.value)} className="h-11 w-full border border-[#E6D8C4] px-3 text-sm outline-none focus:border-[#C9A24B]" />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium">Email Address</label>
                <input type="email" value={profile.email} onChange={e => updateProfile("email", e.target.value)} className="h-11 w-full border border-[#E6D8C4] px-3 text-sm outline-none focus:border-[#C9A24B]" />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium">Phone Number</label>
                <input value={profile.phone} onChange={e => updateProfile("phone", e.target.value)} className="h-11 w-full border border-[#E6D8C4] px-3 text-sm outline-none focus:border-[#C9A24B]" />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium">Role</label>
                <input value={profile.role} readOnly className="h-11 w-full border border-[#E6D8C4] bg-[#FAF6EE] px-3 text-sm text-[#8B7770] outline-none" />
              </div>
            </div>

            <button onClick={saveProfile} className="mt-6 flex min-h-11 items-center gap-2 bg-[#D91E2A] px-5 text-sm font-medium text-white hover:bg-[#B81722]">
              <Save size={16} /> Save Profile
            </button>
          </div>
        </section>

        <section className="border border-[#E6D8C4] bg-white p-5 sm:p-6">
          <div className="mb-5 flex items-center gap-2">
            <Lock size={19} className="text-[#C9A24B]" />
            <div>
              <h2 className="font-semibold text-[#5A0F18]">Change Password</h2>
              <p className="mt-1 text-xs text-[#8B7770]">Frontend validation only. Real authentication will be connected later.</p>
            </div>
          </div>

          <div className="space-y-4">
            {([
              ["current", "Current Password"],
              ["next", "New Password"],
              ["confirm", "Confirm New Password"],
            ] as const).map(([key, label]) => (
              <div key={key}>
                <label className="mb-2 block text-sm font-medium">{label}</label>
                <input
                  type="password"
                  value={passwords[key]}
                  onChange={e => { setPasswords(current => ({ ...current, [key]: e.target.value })); setMessage(""); }}
                  placeholder="Enter password"
                  className="h-11 w-full border border-[#E6D8C4] px-3 text-sm outline-none focus:border-[#C9A24B]"
                />
              </div>
            ))}
          </div>

          <button onClick={updatePassword} className="mt-6 flex min-h-11 items-center gap-2 border border-[#5A0F18] px-5 text-sm font-medium text-[#5A0F18] hover:bg-[#FAF6EE]">
            <Lock size={16} /> Validate Password Change
          </button>
        </section>

        {message && (
          <p className="border border-[#E6D8C4] bg-white p-4 text-sm text-[#5A0F18]">{message}</p>
        )}
      </div>
    </div>
  );
}
