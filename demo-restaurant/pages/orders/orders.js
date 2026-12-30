const app = getApp();

Page({
  data: { orders: [] },
  onShow() { this.setData({ orders: app.globalData.orders }); },
  goMenu() { wx.switchTab({ url: '/pages/menu/menu' }); },
  // 演示：点击订单可推进状态 制作中 → 已上菜 → 已完成
  advanceStatus(e) {
    const idx = e.currentTarget.dataset.index;
    const orders = app.globalData.orders;
    const flow = ['制作中', '已上菜', '已完成'];
    const cur = flow.indexOf(orders[idx].status);
    if (cur < flow.length - 1) {
      orders[idx].status = flow[cur + 1];
      app.saveOrders();
      this.setData({ orders });
    }
  }
});
