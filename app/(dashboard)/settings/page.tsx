"use client";
import { useState } from "react";
import Button from "@/components/ui/Button";

const input = "w-full rounded-lg border border-gray-300 px-3 py-2 text-sm";

export default function SettingsPage() {
  const [profile, setProfile] = useState({ name: "Ayesha Khan", email: "ayesha@example.com", phone: "+92 300 1234567" });
  const [prefs, setPrefs] = useState({ emailAlerts: true, weeklyReport: false, twoFactor: false });
  const [saved, setSaved] = useState(false);

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <form onSubmit={save} className="max-w-3xl space-y-6">
      <h1 className="text-2xl font-bold">Profile & Settings</h1>

      <section className="space-y-4 rounded-xl border bg-white p-6 shadow-sm">
        <h2 className="font-semibold">Profile</h2>
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-indigo-600 text-xl font-semibold text-white">AK</div>
          <Button type="button" variant="secondary">Change photo</Button>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <input className={input} value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })} />
          <input className={input} value={profile.email} onChange={(e) => setProfile({ ...profile, email: e.target.value })} />
          <input className={input} value={profile.phone} onChange={(e) => setProfile({ ...profile, phone: e.target.value })} />
        </div>
      </section>

      <section className="space-y-3 rounded-xl border bg-white p-6 shadow-sm">
        <h2 className="font-semibold">Preferences</h2>
        {([
          ["emailAlerts", "Email alerts"],
          ["weeklyReport", "Weekly report"],
          ["twoFactor", "Two-factor authentication"],
        ] as const).map(([key, label]) => (
          <label key={key} className="flex items-center justify-between text-sm">
            {label}
            <input type="checkbox" className="h-4 w-4 accent-indigo-600" checked={prefs[key]}
              onChange={(e) => setPrefs({ ...prefs, [key]: e.target.checked })} />
          </label>
        ))}
      </section>

      <div className="flex items-center gap-3">
        <Button type="submit">Save changes</Button>
        {saved && <span className="text-sm text-green-600">Saved!</span>}
      </div>
    </form>
  );
}