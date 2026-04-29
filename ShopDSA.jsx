import { useState } from "react";

// ─── DSA CONCEPT: Each item = a Linked List Node ───
// struct Node { int id; char name[]; float price; int qty; Node* next; }

const PRODUCTS = [
  { name: "Laptop",      price: 55000, emoji: "💻", category: "Electronics" },
  { name: "Headphones",  price: 2999,  emoji: "🎧", category: "Electronics" },
  { name: "Mouse",       price: 899,   emoji: "🖱️",  category: "Accessories" },
  { name: "Keyboard",    price: 1499,  emoji: "⌨️",  category: "Accessories" },
  { name: "Monitor",     price: 18000, emoji: "🖥️",  category: "Electronics" },
  { name: "Webcam",      price: 3500,  emoji: "📷",  category: "Accessories" },
  { name: "Speaker",     price: 2200,  emoji: "🔊",  category: "Electronics" },
  { name: "USB Hub",     price: 599,   emoji: "🔌",  category: "Accessories" },
];

let uid = 1;

export default function App() {
  const [cart, setCart]           = useState([]);       // Linked List
  const [undoStack, setUndoStack] = useState([]);       // Stack
  const [search, setSearch]       = useState("");
  const [sortDir, setSortDir]     = useState(null);     // 'asc' | 'desc' | null
  const [log, setLog]             = useState([]);
  const [searchHits, setSearchHits] = useState(null);
  const [addedId, setAddedId]     = useState(null);
  const [view, setView]           = useState("shop");   // 'shop' | 'cart'

  const pushLog = (msg, type = "success") => {
    const colors = { success: "#4ade80", danger: "#f87171", info: "#60a5fa", warn: "#facc15" };
    setLog(p => [{ msg, color: colors[type], ts: Date.now() }, ...p].slice(0, 6));
  };

  // ── LINKED LIST: Add to end ──
  const addToCart = (product) => {
    const existing = cart.find(i => i.name === product.name);
    if (existing) {
      setCart(c => c.map(i => i.name === product.name ? { ...i, qty: i.qty + 1 } : i));
      pushLog(`${product.emoji} ${product.name} qty increased`, "info");
    } else {
      const node = { id: uid++, ...product, qty: 1 };
      setCart(c => [...c, node]);
      setAddedId(node.id);
      setTimeout(() => setAddedId(null), 600);
      pushLog(`${product.emoji} ${product.name} added to cart`, "success");
    }
    setSortDir(null);
    setSearchHits(null);
  };

  // ── LINKED LIST: Remove + STACK: Push ──
  const removeItem = (id) => {
    const item = cart.find(i => i.id === id);
    if (!item) return;
    setUndoStack(s => [item, ...s]);
    setCart(c => c.filter(i => i.id !== id));
    setSortDir(null);
    setSearchHits(null);
    pushLog(`🗑️ ${item.name} removed (undo available)`, "danger");
  };

  // ── STACK: Pop ──
  const undo = () => {
    if (!undoStack.length) { pushLog("Nothing to undo", "warn"); return; }
    const [top, ...rest] = undoStack;
    setUndoStack(rest);
    setCart(c => [...c, { ...top }]);
    setSortDir(null);
    pushLog(`↩️ ${top.emoji} ${top.name} restored`, "info");
  };

  // ── BUBBLE SORT ──
  const bubbleSort = (dir) => {
    const arr = [...cart];
    for (let i = 0; i < arr.length - 1; i++)
      for (let j = 0; j < arr.length - i - 1; j++)
        if (dir === "asc" ? arr[j].price > arr[j+1].price : arr[j].price < arr[j+1].price)
          [arr[j], arr[j+1]] = [arr[j+1], arr[j]];
    setCart(arr);
    setSortDir(dir);
    setSearchHits(null);
    pushLog(`🔃 Sorted by price (${dir === "asc" ? "Low → High" : "High → Low"})`, "info");
  };

  // ── LINEAR SEARCH ──
  const doSearch = () => {
    if (!search.trim()) { setSearchHits(null); return; }
    const hits = cart.filter(i => i.name.toLowerCase().includes(search.toLowerCase())).map(i => i.id);
    setSearchHits(hits);
    pushLog(hits.length ? `🔍 Found: ${hits.length} item(s)` : `🔍 "${search}" not found`, hits.length ? "success" : "danger");
  };

  const clearSearch = () => { setSearch(""); setSearchHits(null); };

  const changeQty = (id, delta) => {
    setCart(c => c.map(i => i.id === id
      ? i.qty + delta < 1 ? null : { ...i, qty: i.qty + delta }
      : i
    ).filter(Boolean));
    setSortDir(null);
  };

  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const totalItems = cart.reduce((s, i) => s + i.qty, 0);

  const displayCart = sortDir
    ? [...cart]
    : searchHits
    ? [...cart].sort((a, b) => (searchHits.includes(b.id) ? 1 : 0) - (searchHits.includes(a.id) ? 1 : 0))
    : cart;

  return (
    <div style={styles.root}>
      {/* BG texture */}
      <div style={styles.bgNoise} />

      {/* ── HEADER ── */}
      <header style={styles.header}>
        <div style={styles.headerLeft}>
          <div style={styles.logo}>🛒</div>
          <div>
            <div style={styles.logoTitle}>ShopDSA</div>
            <div style={styles.logoSub}>College Mini Project · C Language DSA</div>
          </div>
        </div>
        <div style={styles.headerRight}>
          <button onClick={() => setView("shop")} style={view === "shop" ? styles.tabActive : styles.tab}>Shop</button>
          <button onClick={() => setView("cart")} style={view === "cart" ? styles.tabActive : styles.tab}>
            Cart {totalItems > 0 && <span style={styles.badge}>{totalItems}</span>}
          </button>
        </div>
      </header>

      {/* ── DSA BANNER ── */}
      <div style={styles.dsaBanner}>
        {["Linked List → Cart Items", "Stack → Undo", "Bubble Sort → Price Sort", "Linear Search → Find Item"].map((d, i) => (
          <div key={i} style={styles.dsaTag}><span style={styles.dsaDot} />  {d}</div>
        ))}
      </div>

      <div style={styles.body}>

        {/* ══ SHOP VIEW ══ */}
        {view === "shop" && (
          <div style={styles.grid}>
            {PRODUCTS.map(p => {
              const inCart = cart.find(i => i.name === p.name);
              return (
                <div key={p.name} style={styles.productCard}>
                  <div style={styles.productEmoji}>{p.emoji}</div>
                  <div style={styles.productCat}>{p.category}</div>
                  <div style={styles.productName}>{p.name}</div>
                  <div style={styles.productPrice}>₹{p.price.toLocaleString()}</div>
                  <button
                    onClick={() => addToCart(p)}
                    style={inCart ? styles.btnAdded : styles.btnAdd}
                  >
                    {inCart ? `✓ In Cart (×${inCart.qty})` : "+ Add to Cart"}
                  </button>
                </div>
              );
            })}
          </div>
        )}

        {/* ══ CART VIEW ══ */}
        {view === "cart" && (
          <div style={styles.cartWrap}>

            {/* Controls */}
            <div style={styles.controls}>
              <div style={styles.controlRow}>
                <div style={styles.controlLabel}>🔃 Bubble Sort</div>
                <button onClick={() => bubbleSort("asc")} style={sortDir==="asc" ? styles.ctrlBtnActive : styles.ctrlBtn}>Low → High</button>
                <button onClick={() => bubbleSort("desc")} style={sortDir==="desc" ? styles.ctrlBtnActive : styles.ctrlBtn}>High → Low</button>
              </div>
              <div style={styles.controlRow}>
                <div style={styles.controlLabel}>🔍 Linear Search</div>
                <input
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  onKeyDown={e => e.key === "Enter" && doSearch()}
                  placeholder="Type item name..."
                  style={styles.searchInput}
                />
                <button onClick={doSearch} style={styles.ctrlBtn}>Search</button>
                {searchHits && <button onClick={clearSearch} style={styles.ctrlBtn}>✕ Clear</button>}
              </div>
              <div style={styles.controlRow}>
                <div style={styles.controlLabel}>↩️ Stack Undo</div>
                <button onClick={undo} disabled={!undoStack.length} style={undoStack.length ? styles.ctrlBtn : styles.ctrlBtnDisabled}>
                  Undo Remove {undoStack.length > 0 && `(${undoStack.length})`}
                </button>
              </div>
            </div>

            {/* Linked List label */}
            <div style={styles.llLabel}>
              🔗 Linked List — {cart.length} node{cart.length !== 1 ? "s" : ""}
              {sortDir && <span style={styles.pill}>SORTED</span>}
              {searchHits && <span style={{ ...styles.pill, background: "#14532d" }}>SEARCH ACTIVE</span>}
            </div>

            {cart.length === 0 ? (
              <div style={styles.emptyCart}>
                <div style={{ fontSize: 48 }}>🛒</div>
                <div style={{ marginTop: 12, color: "#555" }}>Cart is empty. Go to Shop!</div>
                <button onClick={() => setView("shop")} style={{ ...styles.btnAdd, marginTop: 16 }}>Browse Products</button>
              </div>
            ) : (
              <>
                {displayCart.map((item, idx) => {
                  const isHit = searchHits && searchHits.includes(item.id);
                  const isDim = searchHits && !searchHits.includes(item.id);
                  const isNew = addedId === item.id;
                  return (
                    <div key={item.id}>
                      <div style={{
                        ...styles.cartItem,
                        opacity: isDim ? 0.3 : 1,
                        borderColor: isHit ? "#4ade80" : isNew ? "#facc15" : "#1e1e1e",
                        background: isHit ? "#0f2b18" : isNew ? "#1a1800" : "#111",
                        transform: isNew ? "scale(1.01)" : "scale(1)",
                        transition: "all 0.3s",
                      }}>
                        <div style={styles.cartEmoji}>{item.emoji}</div>
                        <div style={{ flex: 1 }}>
                          <div style={styles.cartName}>{item.name}</div>
                          <div style={styles.cartSub}>₹{item.price.toLocaleString()} each · Node ID: {item.id}</div>
                        </div>
                        <div style={styles.qtyRow}>
                          <button onClick={() => changeQty(item.id, -1)} style={styles.qtyBtn}>−</button>
                          <span style={styles.qtyNum}>{item.qty}</span>
                          <button onClick={() => changeQty(item.id, +1)} style={styles.qtyBtn}>+</button>
                        </div>
                        <div style={styles.cartItemTotal}>₹{(item.price * item.qty).toLocaleString()}</div>
                        <button onClick={() => removeItem(item.id)} style={styles.removeBtn}>✕</button>
                      </div>
                      {/* Linked list pointer */}
                      {idx < displayCart.length - 1
                        ? <div style={styles.pointer}>↓ next</div>
                        : <div style={styles.pointer}>↓ NULL</div>}
                    </div>
                  );
                })}

                {/* Total */}
                <div style={styles.totalBox}>
                  <div>
                    <div style={styles.totalLabel}>Total Items: {totalItems}</div>
                    <div style={styles.totalLabel}>Products: {cart.length}</div>
                  </div>
                  <div style={styles.totalAmount}>₹{total.toLocaleString()}</div>
                </div>

                <button style={styles.checkoutBtn}>🎉 Checkout</button>
              </>
            )}
          </div>
        )}
      </div>

      {/* ── LOG CONSOLE ── */}
      <div style={styles.console}>
        <div style={styles.consoleTitle}>▶ Console</div>
        {log.length === 0
          ? <span style={{ color: "#333" }}>// operations will appear here...</span>
          : log.map((l, i) => (
            <div key={l.ts} style={{ color: i === 0 ? l.color : "#2a2a2a", fontSize: 12, marginBottom: 2 }}>
              {i === 0 ? "→ " : "  "}{l.msg}
            </div>
          ))
        }
      </div>
    </div>
  );
}

// ─── STYLES ───────────────────────────────────────────
const styles = {
  root: {
    minHeight: "100vh",
    background: "#080808",
    color: "#e5e5e5",
    fontFamily: "'Georgia', serif",
    position: "relative",
    overflow: "hidden",
  },
  bgNoise: {
    position: "fixed", inset: 0, zIndex: 0,
    background: "radial-gradient(ellipse at 20% 20%, #0d1f0d 0%, transparent 60%), radial-gradient(ellipse at 80% 80%, #1a0a00 0%, transparent 60%)",
    pointerEvents: "none",
  },
  header: {
    position: "relative", zIndex: 10,
    display: "flex", justifyContent: "space-between", alignItems: "center",
    padding: "18px 28px",
    borderBottom: "1px solid #1a1a1a",
    background: "#080808",
  },
  headerLeft: { display: "flex", alignItems: "center", gap: 14 },
  logo: { fontSize: 32 },
  logoTitle: { fontSize: 20, fontWeight: "bold", letterSpacing: 2, color: "#facc15" },
  logoSub: { fontSize: 10, color: "#444", letterSpacing: 1, marginTop: 2 },
  headerRight: { display: "flex", gap: 8, alignItems: "center" },
  tab: {
    background: "none", border: "1px solid #222", color: "#555",
    padding: "7px 18px", borderRadius: 6, cursor: "pointer",
    fontFamily: "Georgia, serif", fontSize: 13, letterSpacing: 1,
  },
  tabActive: {
    background: "#facc15", border: "1px solid #facc15", color: "#000",
    padding: "7px 18px", borderRadius: 6, cursor: "pointer",
    fontFamily: "Georgia, serif", fontSize: 13, fontWeight: "bold", letterSpacing: 1,
  },
  badge: {
    background: "#ef4444", color: "#fff", borderRadius: 9999,
    padding: "0px 6px", fontSize: 10, marginLeft: 6, fontWeight: "bold",
  },
  dsaBanner: {
    position: "relative", zIndex: 10,
    display: "flex", gap: 0, flexWrap: "wrap",
    borderBottom: "1px solid #1a1a1a",
  },
  dsaTag: {
    flex: "1 1 auto", padding: "8px 18px", fontSize: 10,
    color: "#555", letterSpacing: 1, borderRight: "1px solid #1a1a1a",
    display: "flex", alignItems: "center", gap: 6,
  },
  dsaDot: {
    width: 6, height: 6, borderRadius: "50%", background: "#facc15",
    display: "inline-block",
  },
  body: {
    position: "relative", zIndex: 10,
    padding: "24px 20px", maxWidth: 900, margin: "0 auto",
  },

  // Products
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
    gap: 14,
  },
  productCard: {
    background: "#111", border: "1px solid #1e1e1e",
    borderRadius: 12, padding: "18px 14px",
    display: "flex", flexDirection: "column", gap: 6,
    transition: "border-color 0.2s",
  },
  productEmoji: { fontSize: 28, marginBottom: 4 },
  productCat: { fontSize: 9, color: "#444", letterSpacing: 2, textTransform: "uppercase" },
  productName: { fontSize: 15, fontWeight: "bold", color: "#e5e5e5" },
  productPrice: { fontSize: 13, color: "#facc15", marginBottom: 4 },
  btnAdd: {
    background: "transparent", border: "1px solid #facc15",
    color: "#facc15", borderRadius: 6, padding: "7px 10px",
    cursor: "pointer", fontSize: 12, fontFamily: "Georgia, serif",
    transition: "background 0.2s",
  },
  btnAdded: {
    background: "#14532d", border: "1px solid #4ade80",
    color: "#4ade80", borderRadius: 6, padding: "7px 10px",
    cursor: "pointer", fontSize: 12, fontFamily: "Georgia, serif",
  },

  // Cart
  cartWrap: { display: "flex", flexDirection: "column", gap: 10 },
  controls: {
    background: "#111", border: "1px solid #1e1e1e",
    borderRadius: 12, padding: "16px 18px",
    display: "flex", flexDirection: "column", gap: 12,
  },
  controlRow: { display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" },
  controlLabel: { fontSize: 11, color: "#555", width: 130, letterSpacing: 1, flexShrink: 0 },
  ctrlBtn: {
    background: "none", border: "1px solid #2a2a2a", color: "#888",
    borderRadius: 6, padding: "5px 12px", cursor: "pointer",
    fontSize: 11, fontFamily: "Georgia, serif", letterSpacing: 1,
  },
  ctrlBtnActive: {
    background: "#1a2e1a", border: "1px solid #4ade80", color: "#4ade80",
    borderRadius: 6, padding: "5px 12px", cursor: "pointer",
    fontSize: 11, fontFamily: "Georgia, serif", letterSpacing: 1,
  },
  ctrlBtnDisabled: {
    background: "none", border: "1px solid #1a1a1a", color: "#2a2a2a",
    borderRadius: 6, padding: "5px 12px", cursor: "default",
    fontSize: 11, fontFamily: "Georgia, serif",
  },
  searchInput: {
    flex: 1, padding: "5px 10px", borderRadius: 6,
    border: "1px solid #2a2a2a", background: "#0a0a0a",
    color: "#e5e5e5", fontSize: 12, fontFamily: "Georgia, serif",
    outline: "none", maxWidth: 220,
  },
  llLabel: {
    fontSize: 11, color: "#444", letterSpacing: 2,
    textTransform: "uppercase", display: "flex", alignItems: "center", gap: 8,
  },
  pill: {
    background: "#1a1a00", border: "1px solid #facc15",
    color: "#facc15", borderRadius: 4, padding: "1px 7px",
    fontSize: 9, letterSpacing: 1,
  },
  emptyCart: {
    border: "1px dashed #1e1e1e", borderRadius: 12,
    padding: "50px 20px", textAlign: "center",
  },
  cartItem: {
    background: "#111", border: "1px solid #1e1e1e",
    borderRadius: 10, padding: "12px 14px",
    display: "flex", alignItems: "center", gap: 12,
  },
  cartEmoji: { fontSize: 24, width: 32, textAlign: "center" },
  cartName: { fontSize: 14, fontWeight: "bold" },
  cartSub: { fontSize: 10, color: "#444", marginTop: 2, letterSpacing: 1 },
  qtyRow: { display: "flex", alignItems: "center", gap: 6 },
  qtyBtn: {
    background: "#1a1a1a", border: "1px solid #2a2a2a",
    color: "#e5e5e5", borderRadius: 4, width: 24, height: 24,
    cursor: "pointer", fontSize: 14, display: "flex",
    alignItems: "center", justifyContent: "center",
  },
  qtyNum: { fontSize: 14, width: 20, textAlign: "center" },
  cartItemTotal: { fontSize: 13, color: "#facc15", width: 80, textAlign: "right" },
  removeBtn: {
    background: "none", border: "1px solid #2a1a1a",
    color: "#f87171", borderRadius: 4, padding: "3px 8px",
    cursor: "pointer", fontSize: 12,
  },
  pointer: {
    fontSize: 10, color: "#222", paddingLeft: 18,
    lineHeight: 1.6, letterSpacing: 1,
  },
  totalBox: {
    borderTop: "1px solid #1e1e1e", marginTop: 4, paddingTop: 14,
    display: "flex", justifyContent: "space-between", alignItems: "center",
  },
  totalLabel: { fontSize: 11, color: "#444", marginBottom: 2, letterSpacing: 1 },
  totalAmount: { fontSize: 24, fontWeight: "bold", color: "#facc15" },
  checkoutBtn: {
    background: "#facc15", border: "none", color: "#000",
    borderRadius: 8, padding: "12px", cursor: "pointer",
    fontSize: 15, fontFamily: "Georgia, serif", fontWeight: "bold",
    letterSpacing: 1, width: "100%", marginTop: 4,
  },

  // Console
  console: {
    position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 20,
    background: "#0a0a0a", borderTop: "1px solid #1a1a1a",
    padding: "10px 24px", fontFamily: "'Courier New', monospace",
    fontSize: 11,
  },
  consoleTitle: { color: "#333", fontSize: 10, marginBottom: 4, letterSpacing: 2 },
};
