const { shop, dishes } = require('../../utils/data');

Page({
  data: { shop, hotDishes: [] },
  onLoad() {
    this.setData({ hotDishes: dishes.filter(d => d.category === 'hot') });
  },
  goMenu() { wx.switchTab({ url: '/pages/menu/menu' }); },
  callShop() { wx.makePhoneCall({ phoneNumber: this.data.shop.phone.replace(/[^0-9]/g, '') }); }
});
