import React, { useState } from "react";

export default function App() {
  const initialMenu = [
    { id: 1, category: "Aperitifs & Cocktails", name: "Aperol Spritz", price: 5.5 },
    { id: 2, category: "Aperitifs & Cocktails", name: "Wildberry Lillet", price: 6.0 },
    { id: 3, category: "Aperitifs & Cocktails", name: "Sekt", price: 4.5 },
    { id: 4, category: "Bier", name: "Pils", price: 3.5 },
    { id: 5, category: "Bier", name: "Schmackes", price: 4.0 },
    { id: 6, category: "Spirituosen & Liköre", name: "Jägermeister", price: 3.0 },
    { id: 7, category: "Spirituosen & Liköre", name: "Nimm 2 Schnaps", price: 2.5 },
    { id: 8, category: "Alkoholfreie Getränke", name: "Wasser", price: 1.5 },
    { id: 9, category: "Alkoholfreie Getränke", name: "Cola", price: 2.0 },
    { id: 10, category: "Alkoholfreie Getränke", name: "Malzbier", price: 2.2 }
  ];

  const [menu] = useState(initialMenu);
  const [cart, setCart] = useState([]);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [orderData, setOrderData] = useState({ name: "", address: "", phone: "", note: "" });

  function addToCart(item) {
    setCart(prev => {
      const found = prev.find(p => p.id === item.id);
      if (found) {
        return prev.map(p => p.id === item.id ? { ...p, qty: p.qty + 1 } : p);
      }
      return [...prev, { ...item, qty: 1 }];
    });
  }

  function removeFromCart(id) {
    setCart(prev => prev.filter(p => p.id !== id));
  }

  function changeQty(id, delta) {
    setCart(prev => prev
      .map(p => p.id === id ? { ...p, qty: Math.max(1, p.qty + delta) } : p)
      .filter(p => p.qty > 0)
    );
  }

  function total() {
    return cart.reduce((s, i) => s + i.price * i.qty, 0).toFixed(2);
  }

  function handleCheckoutSubmit(e) {
    e.preventDefault();
    if (cart.length === 0) {
      alert("Dein Warenkorb ist leer.");
      return;
    }
    if (!orderData.name || !orderData.address || !orderData.phone) {
      alert("Bitte Namen, Adresse und Telefonnummer ausfüllen.");
      return;
    }
    alert(`Bestellung erhalten!\n\nName: ${orderData.name}\nGesamt: €${total()}\nWir melden uns per Telefon.`);
    setCart([]);
    setOrderData({ name: "", address: "", phone: "", note: "" });
    setCheckoutOpen(false);
  }

  const categories = Array.from(new Set(menu.map(m => m.category)));

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-6">
        <div className="flex-1 bg-white shadow-lg rounded-lg p-6 border-8" style={{ borderImage: "repeating-linear-gradient(45deg,#a15b2a 0 12px,#2b1b12 12px 24px) 1" }}>
          <h1 className="text-4xl font-bold text-center mb-6">GETRÄNKEKARTE</h1>
          {categories.map(cat => (
            <section key={cat} className="mb-6">
              <h2 className="text-2xl font-extrabold mb-3">{cat}</h2>
              <ul className="space-y-2">
                {menu.filter(m => m.category === cat).map(item => (
                  <li key={item.id} className="flex justify-between items-center">
                    <div>
                      <div className="text-lg">{item.name}</div>
                      <div className="text-sm text-gray-500">€{item.price.toFixed(2)}</div>
                    </div>
                    <button onClick={() => addToCart(item)} className="ml-4 px-3 py-1 rounded-md border hover:bg-gray-100">In den Warenkorb</button>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <aside className="w-full md:w-96 bg-white p-6 rounded-lg shadow">
          <h3 className="text-2xl font-semibold mb-4">Warenkorb</h3>
          {cart.length === 0 ? (
            <p className="text-gray-500">Dein Warenkorb ist leer.</p>
          ) : (
            <div className="space-y-3">
              {cart.map(it => (
                <div key={it.id} className="flex justify-between items-center">
                  <div>
                    <div className="font-medium">{it.name}</div>
                    <div className="text-sm text-gray-500">{it.qty} × €{it.price.toFixed(2)}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button onClick={() => changeQty(it.id, -1)} className="px-2 py-1 rounded border">-</button>
                    <span className="w-6 text-center">{it.qty}</span>
                    <button onClick={() => changeQty(it.id, +1)} className="px-2 py-1 rounded border">+</button>
                    <button onClick={() => removeFromCart(it.id)} className="ml-2 text-sm text-red-600">Entfernen</button>
                  </div>
                </div>
              ))}
              <div className="border-t pt-3 flex justify-between font-semibold">
                <span>Gesamt</span>
                <span>€{total()}</span>
              </div>
              <button onClick={() => setCheckoutOpen(true)} className="w-full bg-green-600 text-white py-2 rounded">Zur Kasse</button>
            </div>
          )}
          {checkoutOpen && (
            <div className="mt-4">
              <h4 className="text-xl font-semibold mb-2">Bestelldaten</h4>
              <form onSubmit={handleCheckoutSubmit} className="space-y-3">
                <input value={orderData.name} onChange={e => setOrderData(d => ({ ...d, name: e.target.value }))} placeholder="Name" className="w-full border px-3 py-2 rounded" />
                <input value={orderData.address} onChange={e => setOrderData(d => ({ ...d, address: e.target.value }))} placeholder="Adresse" className="w-full border px-3 py-2 rounded" />
                <input value={orderData.phone} onChange={e => setOrderData(d => ({ ...d, phone: e.target.value }))} placeholder="Telefon" className="w-full border px-3 py-2 rounded" />
                <textarea value={orderData.note} onChange={e => setOrderData(d => ({ ...d, note: e.target.value }))} placeholder="Wunsch / Hinweis (optional)" className="w-full border px-3 py-2 rounded" />
                <div className="flex gap-2">
                  <button type="submit" className="flex-1 bg-blue-600 text-white py-2 rounded">Bestellung absenden</button>
                  <button type="button" onClick={() => setCheckoutOpen(false)} className="flex-1 border py-2 rounded">Abbrechen</button>
                </div>
              </form>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}