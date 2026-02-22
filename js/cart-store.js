const CART_KEY = 'grocery-store-cart';

const CartStore = {
  getItems() {
    try {
      const s = localStorage.getItem(CART_KEY);
      return s ? JSON.parse(s) : [];
    } catch {
      return [];
    }
  },
  saveItems(items) {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(items));
    } catch {}
  },
  addToCart(item) {
    const items = this.getItems();
    const existing = items.find(i => i.id === item.id && i.size === item.size);
    if (existing) {
      existing.quantity += item.quantity || 1;
    } else {
      items.push({ ...item, quantity: item.quantity || 1 });
    }
    this.saveItems(items);
    this.updateBadge();
  },
  removeFromCart(id, size) {
    let items = this.getItems();
    items = items.filter(i => !(i.id === id && i.size === size));
    this.saveItems(items);
    this.updateBadge();
  },
  updateQuantity(id, qty, size) {
    if (qty <= 0) {
      this.removeFromCart(id, size);
      return;
    }
    const items = this.getItems();
    const item = items.find(i => i.id === id && i.size === size);
    if (item) item.quantity = qty;
    this.saveItems(items);
    this.updateBadge();
  },
  getItemCount() {
    return this.getItems().reduce((s, i) => s + i.quantity, 0);
  },
  getSubtotal() {
    return this.getItems().reduce((t, i) => t + i.price * i.quantity, 0);
  },
  updateBadge() {
    const badge = document.getElementById('cart-badge');
    const count = this.getItemCount();
    if (badge) {
      badge.textContent = count;
      badge.style.display = count > 0 ? 'flex' : 'none';
    }
  }
};
