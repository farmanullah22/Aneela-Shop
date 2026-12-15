import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { seedProducts } from "../data/catalog";
import { asset } from "../utils/asset";
import "../pages/Store.css";

const StoreContext = createContext(null);

const KEYS = {
  products: "aneela_products_v1",
  cart: "aneela_cart_v1",
  orders: "aneela_orders_v1",
};

function load(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage can be unavailable in private browsing; the app still works in memory.
  }
}

export function productImage(path) {
  if (!path) return asset("/images/ItemImg/3.jpg");
  if (/^(https?:|data:|blob:)/i.test(path)) return path;
  return asset(path);
}

export function formatPrice(value) {
  return `Rs ${Number(value || 0).toLocaleString("en-US")}`;
}

function normalizeProduct(data, existing) {
  const ids = existing.map((p) => Number(p.id)).filter(Number.isFinite);
  return {
    id: data.id ? Number(data.id) : Math.max(0, ...ids) + 1,
    name: String(data.name || "").trim(),
    price: Math.max(0, Number(data.price) || 0),
    category: String(data.category || "General").trim(),
    image: String(data.image || "/images/ItemImg/3.jpg").trim(),
    description: String(data.description || "").trim(),
    stock: Math.max(0, Number(data.stock) || 0),
    active: data.active !== false,
  };
}

export function StoreProvider({ children }) {
  const [products, setProducts] = useState(() => load(KEYS.products, seedProducts));
  const [cart, setCart] = useState(() => load(KEYS.cart, []));
  const [orders, setOrders] = useState(() => load(KEYS.orders, []));
  const [toast, setToast] = useState(null);

  useEffect(() => save(KEYS.products, products), [products]);
  useEffect(() => save(KEYS.cart, cart), [cart]);
  useEffect(() => save(KEYS.orders, orders), [orders]);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(timer);
  }, [toast]);

  const notify = (message) => setToast({ id: Date.now() + Math.random(), message });

  const activeProducts = useMemo(
    () => products.filter((p) => p.active !== false),
    [products]
  );

  const cartCount = cart.reduce((total, item) => total + Number(item.qty || 0), 0);
  const subtotal = cart.reduce(
    (total, item) => total + Number(item.price || 0) * Number(item.qty || 0),
    0
  );

  const cartItems = useMemo(
    () =>
      cart.map((item) => ({
        ...item,
        stock: Number(products.find((p) => p.id === item.id)?.stock ?? item.stock ?? 0),
      })),
    [cart, products]
  );

  const addToCart = (product, quantity = 1) => {
    const amount = Math.max(1, Number.parseInt(quantity, 10) || 1);
    const source = products.find((p) => p.id === Number(product?.id)) || product;
    if (!source) return;

    const stock = Number(source.stock ?? 0);
    if (source.active === false || stock <= 0) {
      notify(`${source.name || "This product"} is out of stock`);
      return;
    }

    const current = cart.find((item) => item.id === source.id);
    if ((current?.qty || 0) + amount > stock) {
      notify(`Only ${stock} available for ${source.name}`);
      return;
    }

    setCart((prev) => {
      const found = prev.find((item) => item.id === source.id);
      if (found) {
        return prev.map((item) =>
          item.id === source.id ? { ...item, qty: Number(item.qty) + amount } : item
        );
      }
      return [
        ...prev,
        {
          id: source.id,
          name: source.name,
          price: Number(source.price) || 0,
          image: source.image,
          qty: amount,
        },
      ];
    });
    notify(`${source.name} added to cart`);
  };

  const updateCartQty = (id, quantity) => {
    const item = cart.find((line) => line.id === id);
    const stock = Number(products.find((p) => p.id === id)?.stock ?? item?.stock ?? 0);
    const next = Math.min(Math.max(1, Number.parseInt(quantity, 10) || 1), Math.max(1, stock));

    setCart((prev) =>
      prev.map((line) => (line.id === id ? { ...line, qty: next } : line))
    );
    if (Number.parseInt(quantity, 10) > stock) notify(`Only ${stock} available`);
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((line) => line.id !== id));
    notify("Item removed from cart");
  };

  const clearCart = () => setCart([]);

  const placeOrder = (customer) => {
    if (!cart.length) return null;

    const order = {
      id: `ANL-${String(Date.now()).slice(-6)}`,
      date: new Date().toISOString(),
      customer: {
        name: String(customer.name || "").trim(),
        phone: String(customer.phone || "").trim(),
        address: String(customer.address || "").trim(),
        city: String(customer.city || "").trim(),
        notes: String(customer.notes || "").trim(),
      },
      items: cart.map((line) => ({
        id: line.id,
        name: line.name,
        price: Number(line.price) || 0,
        image: line.image,
        qty: Number(line.qty) || 1,
      })),
      total: subtotal,
      status: "Processing",
    };

    setOrders((prev) => [order, ...prev]);
    setProducts((prev) =>
      prev.map((product) => {
        const line = cart.find((item) => item.id === product.id);
        return line
          ? { ...product, stock: Math.max(0, Number(product.stock || 0) - Number(line.qty)) }
          : product;
      })
    );
    setCart([]);
    notify(`Order ${order.id} placed`);
    return order;
  };

  const updateOrderStatus = (id, status) => {
    setOrders((prev) =>
      prev.map((order) => (order.id === id ? { ...order, status } : order))
    );
    notify("Order status updated");
  };

  const addProduct = (data) => {
    const product = normalizeProduct(data, products);
    setProducts((prev) => [...prev, product]);
    notify(`${product.name} added to catalog`);
    return product;
  };

  const updateProduct = (id, data) => {
    const product = normalizeProduct({ ...data, id }, products);
    setProducts((prev) => prev.map((p) => (p.id === id ? product : p)));
    notify(`${product.name} updated`);
  };

  const deleteProduct = (id) => {
    const product = products.find((p) => p.id === id);
    setProducts((prev) => prev.filter((p) => p.id !== id));
    setCart((prev) => prev.filter((line) => line.id !== id));
    notify(`${product?.name || "Product"} deleted`);
  };

  const resetProducts = () => {
    setProducts(seedProducts);
    setCart([]);
    notify("Catalog reset to original products");
  };

  const value = {
    products,
    activeProducts,
    cart,
    cartItems,
    cartCount,
    subtotal,
    orders,
    addToCart,
    updateCartQty,
    removeFromCart,
    clearCart,
    placeOrder,
    updateOrderStatus,
    addProduct,
    updateProduct,
    deleteProduct,
    resetProducts,
    notify,
  };

  return (
    <StoreContext.Provider value={value}>
      {children}
      {toast && (
        <div className="store-toast" role="status" key={toast.id}>
          <span>{toast.message}</span>
          <button type="button" onClick={() => setToast(null)} aria-label="Dismiss">
            ×
          </button>
        </div>
      )}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) throw new Error("useStore must be used inside StoreProvider");
  return context;
}
