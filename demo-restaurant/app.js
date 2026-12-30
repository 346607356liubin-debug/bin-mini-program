// 老街小馆 · 餐馆点餐小程序（演示版，纯前端本地数据）
App({
  globalData: {
    cart: {}, // { dishId: quantity }
    orders: []
  },

  onLaunch() {
    const orders = wx.getStorageSync('orders');
    if (orders && orders.length) {
      this.globalData.orders = orders;
    }
  },

  // 购物车总数量
  cartCount() {
    return Object.values(this.globalData.cart).reduce((s, n) => s + n, 0);
  },

  // 更新 tabBar 购物车角标
  refreshCartBadge() {
    const count = this.cartCount();
    if (count > 0) {
      wx.setTabBarBadge({ index: 2, text: String(count) });
    } else {
      wx.removeTabBarBadge({ index: 2 });
    }
  },

  saveOrders() {
    wx.setStorageSync('orders', this.globalData.orders);
  }
});
