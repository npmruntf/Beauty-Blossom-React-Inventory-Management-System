import React, { useMemo, useState, useContext } from "react";
import { MagnifyingGlassIcon, PlusIcon } from "@heroicons/react/24/outline";
import AuthContext from "../AuthContext";
import { sampleLocations, sampleProducts, sampleSales } from "../data/beautyBlossomData";

const emptySale = { customer: "", product: "", quantity: "", location: "", date: "2026-12-21" };

function Sales() {
  const [sales, setSales] = useState(sampleSales);
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState(emptySale);
  const [error, setError] = useState("");

  const authContext = useContext(AuthContext);

  const filtered = useMemo(() => {
    const term = search.toLowerCase();
    return sales.filter((sale) => `${sale.customer} ${sale.product} ${sale.id}`.toLowerCase().includes(term));
  }, [sales, search]);

  const submit = (event) => {
    event.preventDefault();
    if (!form.customer.trim() || !form.product || !form.location || form.quantity === "") {
      setError("Complete all required fields.");
      return;
    }
    const quantity = Number(form.quantity);
    if (!Number.isInteger(quantity) || quantity <= 0) {
      setError("Quantity must be a positive whole number.");
      return;
    }
    const product = sampleProducts.find((item) => item.name === form.product);
    const date = new Date(`${form.date}T12:00:00`).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
    setSales((current) => [{ id: `BB-${1050 + current.length}`, customer: form.customer, product: form.product, quantity, total: quantity * (product?.price || 0), date, location: form.location }, ...current]);
    setForm(emptySale);
    setError("");
    setModal(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div><p className="text-sm text-stone-500">Customer orders</p><h1 className="mt-1 text-2xl font-semibold text-stone-900">Sales</h1></div>
        <button type="button" onClick={() => { setForm(emptySale); setError(""); setModal(true); }} className="inline-flex items-center justify-center gap-2 rounded-xl bg-blossom-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blossom-800"><PlusIcon className="h-4 w-4" />Record sale</button>
      </div>

      <div className="relative max-w-md">
        <MagnifyingGlassIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
        <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search customer, product or order" className="w-full rounded-xl border-stone-200 pl-9 text-sm focus:border-blossom-400 focus:ring-blossom-400" />
      </div>

      <section className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-soft">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-stone-50 text-xs uppercase text-stone-500"><tr><th className="px-5 py-3 font-medium">Order</th><th className="px-5 py-3 font-medium">Customer</th><th className="px-5 py-3 font-medium">Product</th><th className="px-5 py-3 font-medium">Quantity</th><th className="px-5 py-3 font-medium">Location</th><th className="px-5 py-3 font-medium">Date</th><th className="px-5 py-3 text-right font-medium">Total</th></tr></thead>
            <tbody className="divide-y divide-stone-100">
              {filtered.map((sale) => (
                <tr key={sale.id} className="hover:bg-stone-50/70"><td className="whitespace-nowrap px-5 py-4 font-mono text-xs text-stone-500">#{sale.id}</td><td className="whitespace-nowrap px-5 py-4 font-medium text-stone-900">{sale.customer}</td><td className="whitespace-nowrap px-5 py-4 text-stone-600">{sale.product}</td><td className="whitespace-nowrap px-5 py-4 text-stone-700">{sale.quantity}</td><td className="whitespace-nowrap px-5 py-4 text-stone-600">{sale.location}</td><td className="whitespace-nowrap px-5 py-4 text-stone-500">{sale.date}</td><td className="whitespace-nowrap px-5 py-4 text-right font-semibold text-stone-900">${sale.total.toFixed(2)}</td></tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && <div className="px-5 py-10 text-center text-sm text-stone-500">No sales match your search.</div>}
        </div>
      </section>

      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/40 p-4" role="dialog" aria-modal="true">
          <form onSubmit={submit} className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between"><div><p className="text-xs font-medium uppercase text-blossom-600">Beauty Blossom sample</p><h2 className="mt-1 text-xl font-semibold text-stone-900">Record sale</h2></div><button type="button" onClick={() => setModal(false)} className="rounded-lg px-2 py-1 text-xl text-stone-400 hover:bg-stone-100">×</button></div>
            {error && <p className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
            <div className="mt-5 grid gap-4 sm:grid-cols-2"><label className="text-sm font-medium text-stone-700 sm:col-span-2">Customer name *<input value={form.customer} onChange={(event) => setForm({ ...form, customer: event.target.value })} required className="mt-1 w-full rounded-xl border-stone-200 text-sm" /></label><label className="text-sm font-medium text-stone-700 sm:col-span-2">Product *<select value={form.product} onChange={(event) => setForm({ ...form, product: event.target.value })} required className="mt-1 w-full rounded-xl border-stone-200 text-sm"><option value="">Select product</option>{sampleProducts.map((product) => <option key={product.id}>{product.name}</option>)}</select></label><label className="text-sm font-medium text-stone-700">Quantity *<input type="number" min="1" step="1" value={form.quantity} onChange={(event) => setForm({ ...form, quantity: event.target.value })} required className="mt-1 w-full rounded-xl border-stone-200 text-sm" /></label><label className="text-sm font-medium text-stone-700">Location *<select value={form.location} onChange={(event) => setForm({ ...form, location: event.target.value })} required className="mt-1 w-full rounded-xl border-stone-200 text-sm"><option value="">Select location</option>{sampleLocations.map((location) => <option key={location.id}>{location.name}</option>)}</select></label><label className="text-sm font-medium text-stone-700 sm:col-span-2">Sale date *<input type="date" value={form.date} onChange={(event) => setForm({ ...form, date: event.target.value })} required className="mt-1 w-full rounded-xl border-stone-200 text-sm" /></label></div>
            <div className="mt-6 flex justify-end gap-3"><button type="button" onClick={() => setModal(false)} className="rounded-xl border border-stone-200 px-4 py-2 text-sm font-medium text-stone-700">Cancel</button><button type="submit" className="rounded-xl bg-blossom-700 px-4 py-2 text-sm font-semibold text-white">Save sale</button></div>
          </form>
        </div>
      )}
    </div>
  );
}

export default Sales;
