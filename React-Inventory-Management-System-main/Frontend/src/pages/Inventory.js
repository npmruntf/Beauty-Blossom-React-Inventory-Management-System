import React, { useMemo, useState } from "react";
import { MagnifyingGlassIcon, PlusIcon, PencilSquareIcon } from "@heroicons/react/24/outline";
import { sampleProducts } from "../data/beautyBlossomData";

const emptyProduct = { sku: "", brand: "", name: "", category: "Skincare", price: "", quantity: "", imageUrl: "" };

function Inventory() {
  const [products, setProducts] = useState(sampleProducts);
  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("All categories");
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState(emptyProduct);
  const [error, setError] = useState("");

  const categories = ["All categories", ...new Set(products.map((product) => product.category))];

  const filteredProducts = useMemo(() => {
    const term = searchTerm?.trim().toLowerCase();
    return products.filter((product) => {
      const matchesSearch = !term || [product.name, product.brand, product.sku, product.category].some((value) => String(value || "").toLowerCase().includes(term));
      const matchesCategory = category === "All categories" || product.category === category;
      return matchesSearch && matchesCategory;
    });
  }, [products, searchTerm, category]);

  const openAdd = () => {
    setForm(emptyProduct);
    setError("");
    setModal("add");
  };

  const openEdit = (product) => {
    setForm(product);
    setError("");
    setModal("edit");
  };

  const closeModal = () => {
    setModal(null);
    setError("");
  };

  const updateForm = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleImageChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Choose a valid image file.");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setError("The image must be smaller than 2 MB for prototype storage.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setForm((current) => ({ ...current, imageUrl: reader.result }));
      setError("");
    };
    reader.readAsDataURL(file);
  };

  const saveProduct = (event) => {
    event.preventDefault();

    if (!form.brand.trim() || !form.name.trim() || !form.category.trim() || form.price === "" || form.quantity === "") {
      setError("Complete all required fields.");
      return;
    }

    const price = Number(form.price);
    const quantity = Number(form.quantity);
    if (price < 0 || quantity < 0 || !Number.isInteger(quantity)) {
      setError("Price must be positive and quantity must be a whole number.");
      return;
    }

    if (modal === "edit") {
      setProducts((current) => current.map((product) => product.id === form.id ? { ...form, price, quantity } : product));
    } else {
      setProducts((current) => [...current, { ...form, id: Date.now(), price, quantity }]);
    }
    closeModal();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm text-stone-500">Catalogue</p>
          <h1 className="text-2xl font-semibold text-stone-900">Products</h1>
        </div>
        <button type="button" onClick={openAdd} className="inline-flex items-center justify-center gap-2 rounded-xl bg-blossom-700 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blossom-800">
          <PlusIcon className="h-4 w-4" /> Add product
        </button>
      </div>

      <section className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-soft">
        <div className="flex flex-col gap-3 border-b border-stone-100 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-md">
            <MagnifyingGlassIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
            <input value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} placeholder="Search brand, SKU or product" className="w-full rounded-xl border-stone-200 pl-9 text-sm focus:border-blossom-400 focus:ring-blossom-400" />
          </div>
          <select value={category} onChange={(event) => setCategory(event.target.value)} className="rounded-xl border-stone-200 text-sm focus:border-blossom-400 focus:ring-blossom-400">
            {categories.map((item) => <option key={item}>{item}</option>)}
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-stone-50 text-xs uppercase text-stone-500">
              <tr><th className="px-5 py-3 font-medium">Image</th><th className="px-5 py-3 font-medium">Brand</th><th className="px-5 py-3 font-medium">Product</th><th className="px-5 py-3 font-medium">Category</th><th className="px-5 py-3 font-medium">Selling price</th><th className="px-5 py-3 font-medium">Quantity</th><th className="px-5 py-3 font-medium">Status</th><th className="px-5 py-3 text-right font-medium">Action</th></tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {filteredProducts.map((product) => (
                <tr key={product.id} className="hover:bg-stone-50/70">
                  <td className="whitespace-nowrap px-5 py-4">
                    {product.imageUrl ? (
                      <img src={product.imageUrl} alt={product.name} className="h-12 w-12 rounded-lg border border-stone-200 object-cover" />
                    ) : (
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blossom-50 text-xs font-bold text-blossom-700">BB</div>
                    )}
                  </td>
                  <td className="whitespace-nowrap px-5 py-4 font-medium text-stone-900">{product.brand}</td>
                  <td className="whitespace-nowrap px-5 py-4 font-medium text-stone-900">{product.name}</td>
                  <td className="whitespace-nowrap px-5 py-4 text-stone-600"><span className="rounded-full bg-sage-50 px-2.5 py-1 text-xs text-sage-700">{product.category}</span></td>
                  <td className="whitespace-nowrap px-5 py-4 text-stone-700">${Number(product.price).toFixed(2)}</td>
                  <td className="whitespace-nowrap px-5 py-4 font-semibold text-stone-900">{product.quantity}</td>
                  <td className="whitespace-nowrap px-5 py-4"><span className={`rounded-full px-2.5 py-1 text-xs font-medium ${product.quantity < 12 ? "bg-amber-100 text-amber-700" : "bg-emerald-100 text-emerald-700"}`}>{product.quantity < 12 ? "Low stock" : "In stock"}</span></td>
                  <td className="whitespace-nowrap px-5 py-4 text-right"><button type="button" onClick={() => openEdit(product)} className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-sm font-medium text-blossom-700 hover:bg-blossom-50"><PencilSquareIcon className="h-4 w-4" /> Edit</button></td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredProducts.length === 0 && <div className="px-5 py-10 text-center text-sm text-stone-500">No products match your filters.</div>}
        </div>
      </section>

      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/40 p-4" role="dialog" aria-modal="true">
          <form onSubmit={saveProduct} className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between"><div><p className="text-xs font-medium uppercase text-blossom-600">Beauty Blossom sample</p><h2 className="mt-1 text-xl font-semibold text-stone-900">{modal === "edit" ? "Edit product" : "Add product"}</h2></div><button type="button" onClick={closeModal} className="rounded-lg px-2 py-1 text-xl text-stone-400 hover:bg-stone-100">×</button></div>
            {error && <p className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <label className="text-sm font-medium text-stone-700">SKU (optional)<input name="sku" value={form.sku} onChange={updateForm} className="mt-1 w-full rounded-xl border-stone-200 text-sm" /></label>
              <label className="text-sm font-medium text-stone-700">Category *<input name="category" value={form.category} onChange={updateForm} required className="mt-1 w-full rounded-xl border-stone-200 text-sm" /></label>
              <label className="text-sm font-medium text-stone-700 sm:col-span-2">Product name *<input name="name" value={form.name} onChange={updateForm} required className="mt-1 w-full rounded-xl border-stone-200 text-sm" /></label>
              <label className="text-sm font-medium text-stone-700">Brand *<input name="brand" value={form.brand} onChange={updateForm} required className="mt-1 w-full rounded-xl border-stone-200 text-sm" /></label>
              <label className="text-sm font-medium text-stone-700">Selling price ($) *<input name="price" type="number" min="0" step="0.01" value={form.price} onChange={updateForm} required className="mt-1 w-full rounded-xl border-stone-200 text-sm" /></label>
              <label className="text-sm font-medium text-stone-700">Quantity *<input name="quantity" type="number" min="0" step="1" value={form.quantity} onChange={updateForm} required className="mt-1 w-full rounded-xl border-stone-200 text-sm" /></label>
              <label className="text-sm font-medium text-stone-700 sm:col-span-2">Image URL<input name="imageUrl" value={form.imageUrl} onChange={updateForm} className="mt-1 w-full rounded-xl border-stone-200 text-sm" /></label>
              <div className="sm:col-span-2">
                {form.imageUrl && <img src={form.imageUrl} alt="Product preview" className="h-32 w-32 rounded-xl border border-stone-200 object-cover" />}
                <label className="mt-3 block text-sm font-medium text-stone-700">Upload product image<input type="file" accept="image/*" onChange={handleImageChange} className="mt-1 block w-full text-sm" /></label>
              </div>
            </div>
            <div className="mt-6 flex justify-end gap-3"><button type="button" onClick={closeModal} className="rounded-xl border border-stone-200 px-4 py-2 text-sm font-medium text-stone-700">Cancel</button><button type="submit" className="rounded-xl bg-blossom-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blossom-800">Save product</button></div>
          </form>
        </div>
      )}
    </div>
  );
}

export default Inventory;
