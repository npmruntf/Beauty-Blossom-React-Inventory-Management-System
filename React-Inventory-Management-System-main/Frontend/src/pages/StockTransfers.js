import React, { useMemo, useState } from "react";
import { PlusIcon, MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { sampleLocations, sampleProducts, sampleTransfers } from "../data/beautyBlossomData";

const emptyTransfer = { source: "", destination: "", product: "", quantity: "", status: "Draft" };

function StockTransfers() {
  const [transfers, setTransfers] = useState(sampleTransfers);
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState(emptyTransfer);
  const [error, setError] = useState("");

  const filtered = useMemo(() => {
    const term = search.toLowerCase();
    return transfers.filter((transfer) => `${transfer.id} ${transfer.source} ${transfer.destination} ${transfer.product} ${transfer.status}`.toLowerCase().includes(term));
  }, [transfers, search]);

  const submit = (event) => {
    event.preventDefault();
    if (!form.source || !form.destination || !form.product || form.quantity === "") {
      setError("Complete all required fields.");
      return;
    }
    if (form.source === form.destination) {
      setError("Source and destination locations must be different.");
      return;
    }
    const quantity = Number(form.quantity);
    if (!Number.isInteger(quantity) || quantity <= 0) {
      setError("Quantity must be a positive whole number.");
      return;
    }
    setTransfers((current) => [{ id: `TR-${2025 + current.length}`, ...form, quantity }, ...current]);
    setForm(emptyTransfer);
    setError("");
    setModal(false);
  };

  const statusClass = (status) => {
    if (status === "Completed") return "bg-emerald-100 text-emerald-700";
    if (status === "In transit") return "bg-blue-100 text-blue-700";
    return "bg-stone-100 text-stone-600";
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div><p className="text-sm text-stone-500">Inter-location movement</p><h1 className="mt-1 text-2xl font-semibold text-stone-900">Stock Transfers</h1></div>
        <button type="button" onClick={() => { setForm(emptyTransfer); setError(""); setModal(true); }} className="inline-flex items-center justify-center gap-2 rounded-xl bg-blossom-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blossom-800"><PlusIcon className="h-4 w-4" />Create transfer</button>
      </div>

      <div className="relative max-w-md">
        <MagnifyingGlassIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
        <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search transfers" className="w-full rounded-xl border-stone-200 pl-9 text-sm focus:border-blossom-400 focus:ring-blossom-400" />
      </div>

      <section className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-soft">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-stone-50 text-xs uppercase text-stone-500"><tr><th className="px-5 py-3 font-medium">Transfer</th><th className="px-5 py-3 font-medium">Source</th><th className="px-5 py-3 font-medium">Destination</th><th className="px-5 py-3 font-medium">Product</th><th className="px-5 py-3 font-medium">Quantity</th><th className="px-5 py-3 font-medium">Status</th></tr></thead>
            <tbody className="divide-y divide-stone-100">
              {filtered.map((transfer) => (
                <tr key={transfer.id} className="hover:bg-stone-50/70"><td className="whitespace-nowrap px-5 py-4 font-mono text-xs text-stone-500">#{transfer.id}</td><td className="whitespace-nowrap px-5 py-4 font-medium text-stone-900">{transfer.source}</td><td className="whitespace-nowrap px-5 py-4 text-stone-600">{transfer.destination}</td><td className="whitespace-nowrap px-5 py-4 text-stone-700">{transfer.product}</td><td className="whitespace-nowrap px-5 py-4 font-semibold text-stone-900">{transfer.quantity}</td><td className="whitespace-nowrap px-5 py-4"><span className={`rounded-full px-2.5 py-1 text-xs font-medium ${statusClass(transfer.status)}`}>{transfer.status}</span></td></tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && <div className="px-5 py-10 text-center text-sm text-stone-500">No transfers match your search.</div>}
        </div>
      </section>

      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/40 p-4" role="dialog" aria-modal="true">
          <form onSubmit={submit} className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between"><div><p className="text-xs font-medium uppercase text-blossom-600">Beauty Blossom sample</p><h2 className="mt-1 text-xl font-semibold text-stone-900">Create stock transfer</h2></div><button type="button" onClick={() => setModal(false)} className="rounded-lg px-2 py-1 text-xl text-stone-400 hover:bg-stone-100">×</button></div>
            {error && <p className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <label className="text-sm font-medium text-stone-700">Source location *<select value={form.source} onChange={(event) => setForm({ ...form, source: event.target.value })} required className="mt-1 w-full rounded-xl border-stone-200 text-sm"><option value="">Select source</option>{sampleLocations.map((location) => <option key={location.id}>{location.name}</option>)}</select></label>
              <label className="text-sm font-medium text-stone-700">Destination location *<select value={form.destination} onChange={(event) => setForm({ ...form, destination: event.target.value })} required className="mt-1 w-full rounded-xl border-stone-200 text-sm"><option value="">Select destination</option>{sampleLocations.map((location) => <option key={location.id}>{location.name}</option>)}</select></label>
              <label className="text-sm font-medium text-stone-700 sm:col-span-2">Product *<select value={form.product} onChange={(event) => setForm({ ...form, product: event.target.value })} required className="mt-1 w-full rounded-xl border-stone-200 text-sm"><option value="">Select product</option>{sampleProducts.map((product) => <option key={product.id}>{product.name}</option>)}</select></label>
              <label className="text-sm font-medium text-stone-700">Quantity *<input type="number" min="1" step="1" value={form.quantity} onChange={(event) => setForm({ ...form, quantity: event.target.value })} required className="mt-1 w-full rounded-xl border-stone-200 text-sm" /></label>
              <label className="text-sm font-medium text-stone-700">Status<select value={form.status} onChange={(event) => setForm({ ...form, status: event.target.value })} className="mt-1 w-full rounded-xl border-stone-200 text-sm"><option>Draft</option><option>In transit</option><option>Completed</option></select></label>
            </div>
            <div className="mt-6 flex justify-end gap-3"><button type="button" onClick={() => setModal(false)} className="rounded-xl border border-stone-200 px-4 py-2 text-sm font-medium text-stone-700">Cancel</button><button type="submit" className="rounded-xl bg-blossom-700 px-4 py-2 text-sm font-semibold text-white">Create transfer</button></div>
          </form>
        </div>
      )}
    </div>
  );
}

export default StockTransfers;
