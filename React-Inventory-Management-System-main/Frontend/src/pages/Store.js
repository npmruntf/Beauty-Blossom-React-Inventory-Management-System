import React, { useState } from "react";
import { MapPinIcon, PlusIcon, MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { sampleLocations } from "../data/beautyBlossomData";

function Store() {
  const [locations, setLocations] = useState(sampleLocations);
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ name: "", address: "", city: "", manager: "" });

  const filtered = locations.filter((location) =>
    `${location.name} ${location.city} ${location.manager}`.toLowerCase().includes(search.toLowerCase())
  );

  const submit = (event) => {
    event.preventDefault();
    if (!form.name.trim() || !form.address.trim() || !form.city.trim()) return;
    setLocations((current) => [...current, { id: Date.now(), ...form, quantity: 0, status: "Active" }]);
    setForm({ name: "", address: "", city: "", manager: "" });
    setModal(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div><p className="text-sm text-stone-500">Stock locations</p><h1 className="mt-1 text-2xl font-semibold text-stone-900">Locations</h1></div>
        <button type="button" onClick={() => setModal(true)} className="inline-flex items-center justify-center gap-2 rounded-xl bg-blossom-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blossom-800"><PlusIcon className="h-4 w-4" />Add location</button>
      </div>

      <div className="relative max-w-md">
        <MagnifyingGlassIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
        <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search locations" className="w-full rounded-xl border-stone-200 pl-9 text-sm focus:border-blossom-400 focus:ring-blossom-400" />
      </div>

      <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((location) => (
          <article key={location.id} className="rounded-2xl border border-stone-200 bg-white p-5 shadow-soft">
            <div className="flex items-start justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blossom-100 text-blossom-700"><MapPinIcon className="h-5 w-5" /></div>
              <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-medium text-emerald-700">{location.status}</span>
            </div>
            <h2 className="mt-5 text-lg font-semibold text-stone-900">{location.name}</h2>
            <p className="mt-1 text-sm text-stone-500">{location.address}, {location.city}</p>
            <div className="mt-5 grid grid-cols-2 gap-3 border-t border-stone-100 pt-4">
              <div><p className="text-xs text-stone-500">Stock quantity</p><p className="mt-1 text-xl font-semibold text-stone-900">{location.quantity}</p></div>
              <div><p className="text-xs text-stone-500">Location manager</p><p className="mt-1 truncate text-sm font-medium text-stone-800">{location.manager || "Not assigned"}</p></div>
            </div>
          </article>
        ))}
      </section>

      {filtered.length === 0 && <div className="rounded-2xl border border-dashed border-stone-300 bg-white py-12 text-center text-sm text-stone-500">No locations match your search.</div>}

      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/40 p-4" role="dialog" aria-modal="true">
          <form onSubmit={submit} className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between"><div><p className="text-xs font-medium uppercase text-blossom-600">Beauty Blossom sample</p><h2 className="mt-1 text-xl font-semibold text-stone-900">Add location</h2></div><button type="button" onClick={() => setModal(false)} className="rounded-lg px-2 py-1 text-xl text-stone-400 hover:bg-stone-100">×</button></div>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <label className="text-sm font-medium text-stone-700 sm:col-span-2">Location name *<input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} required className="mt-1 w-full rounded-xl border-stone-200 text-sm" /></label>
              <label className="text-sm font-medium text-stone-700 sm:col-span-2">Address *<input value={form.address} onChange={(event) => setForm({ ...form, address: event.target.value })} required className="mt-1 w-full rounded-xl border-stone-200 text-sm" /></label>
              <label className="text-sm font-medium text-stone-700">City *<input value={form.city} onChange={(event) => setForm({ ...form, city: event.target.value })} required className="mt-1 w-full rounded-xl border-stone-200 text-sm" /></label>
              <label className="text-sm font-medium text-stone-700">Manager<input value={form.manager} onChange={(event) => setForm({ ...form, manager: event.target.value })} className="mt-1 w-full rounded-xl border-stone-200 text-sm" /></label>
            </div>
            <div className="mt-6 flex justify-end gap-3"><button type="button" onClick={() => setModal(false)} className="rounded-xl border border-stone-200 px-4 py-2 text-sm font-medium text-stone-700">Cancel</button><button type="submit" className="rounded-xl bg-blossom-700 px-4 py-2 text-sm font-semibold text-white">Save location</button></div>
          </form>
        </div>
      )}
    </div>
  );
}

export default Store;
