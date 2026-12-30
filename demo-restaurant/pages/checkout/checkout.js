const app = getApp();
const { dishes } = require('../../utils/data');

Page({
  data: { items: [], total: 0, tableNo: '', remark: '', tasteIndex: 0, tastes: ['正常辣', '微辣', '中辣', '特辣', '不要辣'] },
  onLoad() {
    const cart = app.globalData.cart;
    const items = dishes
      .filter(d => cart[d.id] > 0)
      .map(d => ({ ...d, qty: cart[d.id], subtotal: cart[d.id] * d.price }));
    this.setData({ items, total: items.reduce((s, i) => s + i.subtotal, 0) });
  },
  onTableInput(e) { this.setData({ tableNo: e.detail.value }); },
  onRemarkInput(e) { this.setData({ remark: e.detail.value }); },
  onTasteChange(e) { this.setData({ tasteIndex: Number(e.detail.value) }); },

  submitOrder() {
    if (!this.data.tableNo.trim()) {
      wx.showToast({ title: '请填写桌号', icon: 'none' });
      return;
    }
    const now = new Date();
    const pad = n => String(n).padStart(2, '0');
    const orderNo = 'LJ' + now.getFullYear() + pad(now.getMonth() + 1) + pad(now.getDate())
      + pad(now.getHours()) + pad(now.getMinutes()) + pad(now.getSeconds());
    const order = {
      orderNo,
      tableNo: this.data.tableNo.trim(),
      remark: this.data.remark.trim(),
      taste: this.data.tastes[this.data.tasteIndex],
      items: this.data.items,
      total: this.data.total,
      status: '制作中',
      createdAt: now.getFullYear() + '-' + pad(now.getMonth() + 1) + '-' + pad(now.getDate())
        + ' ' + pad(now.getHours()) + ':' + pad(now.getMinutes())
    };
    app.globalData.orders.unshift(order);
    app.saveOrders();
    app.globalData.cart = {};
    app.refreshCartBadge();
    wx.showModal({
      title: '下单成功 🎉',
      content: '订单号 ' + orderNo + '\n厨房已接单，请稍候。',
      showCancel: false,
      success: () => wx.switchTab({ url: '/pages/orders/orders' })
    });
  }
});
