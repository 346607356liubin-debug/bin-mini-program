const app = getApp();
const { categories, dishes } = require('../../utils/data');

Page({
  data: { categories, activeCategory: 'hot', dishList: [], cartCount: 0, cartTotal: 0 },

  onShow() { this.refresh(); },

  refresh() {
    const cart = app.globalData.cart;
    const list = dishes
      .filter(d => d.category === this.data.activeCategory)
      .map(d => ({ ...d, qty: cart[d.id] || 0 }));
    let count = 0, total = 0;
    dishes.forEach(d => {
      const q = cart[d.id] || 0;
      count += q; total += q * d.price;
    });
    this.setData({ dishList: list, cartCount: count, cartTotal: total });
    app.refreshCartBadge();
  },

  switchCategory(e) {
    this.setData({ activeCategory: e.currentTarget.dataset.id }, () => this.refresh());
  },

  changeQty(e) {
    const { id, delta } = e.currentTarget.dataset;
    const cart = app.globalData.cart;
    const next = (cart[id] || 0) + delta;
    if (next <= 0) { delete cart[id]; } else { cart[id] = next; }
    this.refresh();
  },

  goCart() { wx.switchTab({ url: '/pages/cart/cart' }); }
});
