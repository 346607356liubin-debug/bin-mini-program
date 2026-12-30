const app = getApp();
const { dishes } = require('../../utils/data');

Page({
  data: { items: [], total: 0, count: 0 },
  onShow() { this.refresh(); },
  refresh() {
    const cart = app.globalData.cart;
    const items = dishes
      .filter(d => cart[d.id] > 0)
      .map(d => ({ ...d, qty: cart[d.id], subtotal: cart[d.id] * d.price }));
    const total = items.reduce((s, i) => s + i.subtotal, 0);
    const count = items.reduce((s, i) => s + i.qty, 0);
    this.setData({ items, total, count });
    app.refreshCartBadge();
  },
  changeQty(e) {
    const { id, delta } = e.currentTarget.dataset;
    const cart = app.globalData.cart;
    const next = (cart[id] || 0) + delta;
    if (next <= 0) { delete cart[id]; } else { cart[id] = next; }
    this.refresh();
  },
  clearCart() {
    wx.showModal({
      title: '清空购物车', content: '确定要清空已选菜品吗？',
      success: res => { if (res.confirm) { app.globalData.cart = {}; this.refresh(); } }
    });
  },
  goMenu() { wx.switchTab({ url: '/pages/menu/menu' }); },
  goCheckout() {
    if (this.data.count === 0) return;
    wx.navigateTo({ url: '/pages/checkout/checkout' });
  }
});
