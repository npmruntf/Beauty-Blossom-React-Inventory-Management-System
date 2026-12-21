import React, { useMemo, useState } from "react";
import { PlusIcon, MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { sampleStaff } from "../data/beautyBlossomData";

const emptyStaff = { name: "", email: "", role: "Staff", status: "Invited" };

function Staff() {
  const [staff, setStaff] = useState(sampleStaff);
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState(emptyStaff);
  const [error, setError] = useState("");

  const filtered = useMemo(() => {
    const term = search.toLowerCase();
    return staff.filter((person) => `${person.name} ${person.email} ${person.role} ${person.status}`.toLowerCase().includes(term));
  }, [staff, search]);

  const submit = (event) => {
    event.preventDefault();
    if (!form.name.trim() || !form.email.trim()) {
      setError("Name and email are required.");
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      setError("Enter a valid email address.");
      return;
    }
    if (staff.some((person) => person.email.toLowerCase() === form.email.toLowerCase())) {
      setError("A staff account with this email already exists.");
      return;
    }
    setStaff((current) => [...current, { id: Date.now(), ...form }]);
    setForm(emptyStaff);
    setError("");
    setModal(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div><p className="text-sm text-stone-500">Team access</p><h1 className="mt-1 text-2xl font-semibold text-stone-900">Staff</h1></div>
        <button type="button" onClick={() => { setForm(emptyStaff); setError(""); setModal(true); }} className="inline-flex items-center justify-center gap-2 rounded-xl bg-blossom-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blossom-800"><PlusIcon className="h-4 w-4" />Invite staff</button>
      </div>

      <div className="relative max-w-md">
        <MagnifyingGlassIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
        <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search staff" className="w-full rounded-xl border-stone-200 pl-9 text-sm focus:border-blossom-400 focus:ring-blossom-400" />
      </div>

      <section className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-soft">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-stone-50 text-xs uppercase text-stone-500"><tr><th className="px-5 py-3 font-medium">Name</th><th className="px-5 py-3 font-medium">Email</th><th className="px-5 py-3 font-medium">Role</th><th className="px-5 py-3 font-medium">Account status</th></tr></thead>
            <tbody className="divide-y divide-stone-100">
              {filtered.map((person) => (
                <tr key={person.id} className="hover:bg-stone-50/70"><td className="whitespace-nowrap px-5 py-4"><div className="flex items-center gap-3"><div className="flex h-9 w-9 items-center justify-center rounded-full bg-sage-100 text-xs font-semibold text-sage-700">{person.name.split(" ").map((part) => part[0]).join("").slice(0, 2)}</div><span className="font-medium text-stone-900">{person.name}</span></div></td><td className="whitespace-nowrap px-5 py-4 text-stone-600">{person.email}</td><td className="whitespace-nowrap px-5 py-4"><span className={`rounded-full px-2.5 py-1 text-xs font-medium ${person.role === "Administrator" ? "bg-blossom-100 text-blossom-700" : person.role === "Manager" ? "bg-violet-100 text-violet-700" : "bg-sage-100 text-sage-700"}`}>{person.role}</span></td><td className="whitespace-nowrap px-5 py-4"><span className={`rounded-full px-2.5 py-1 text-xs font-medium ${person.status === "Active" ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"}`}>{person.status}</span></td></tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && <div className="px-5 py-10 text-center text-sm text-stone-500">No staff match your search.</div>}
        </div>
      </section>

      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/40 p-4" role="dialog" aria-modal="true">
          <form onSubmit={submit} className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between"><div><p className="text-xs font-medium uppercase text-blossom-600">Prototype only</p><h2 className="mt-1 text-xl font-semibold text-stone-900">Invite staff member</h2></div><button type="button" onClick={() => setModal(false)} className="rounded-lg px-2 py-1 text-xl text-stone-400 hover:bg-stone-100">×</button></div>
            {error && <p className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
            <div className="mt-5 grid gap-4 sm:grid-cols-2"><label className="text-sm font-medium text-stone-700 sm:col-span-2">Full name *<input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} required className="mt-1 w-full rounded-xl border-stone-200 text-sm" /></label><label className="text-sm font-medium text-stone-700 sm:col-span-2">Email *<input type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} required className="mt-1 w-full rounded-xl border-stone-200 text-sm" /></label><label className="text-sm font-medium text-stone-700">Role<select value={form.role} onChange={(event) => setForm({ ...form, role: event.target.value })} className="mt-1 w-full rounded-xl border-stone-200 text-sm"><option>Administrator</option><option>Manager</option><option>Staff</option></select></label><label className="text-sm font-medium text-stone-700">Account status<select value={form.status} onChange={(event) => setForm({ ...form, status: event.target.value })} className="mt-1 w-full rounded-xl border-stone-200 text-sm"><option>Invited</option><option>Active</option></select></label></div>
            <div className="mt-6 flex justify-end gap-3"><button type="button" onClick={() => setModal(false)} className="rounded-xl border border-stone-200 px-4 py-2 text-sm font-medium text-stone-700">Cancel</button><button type="submit" className="rounded-xl bg-blossom-700 px-4 py-2 text-sm font-semibold text-white">Invite staff</button></div>
          </form>
        </div>
      )}
    </div>
  );
}

export default Staff;
