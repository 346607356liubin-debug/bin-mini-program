// 菜品数据（演示用本地数据，真实项目可换成后端接口）
const shop = {
  name: '老街小馆',
  slogan: '老街的味道，家的温度',
  address: '老街路 88 号',
  hours: '10:00 - 22:00',
  phone: '0755-8888 8888',
  rating: '4.9',
  monthlySales: '月售 3200+'
};

const categories = [
  { id: 'hot', name: '招牌推荐' },
  { id: 'main', name: '主食' },
  { id: 'dish', name: '家常小炒' },
  { id: 'soup', name: '汤羹' },
  { id: 'drink', name: '饮品甜品' }
];

const dishes = [
  { id: 1, category: 'hot', name: '老街红烧肉', desc: '肥而不腻，入口即化，配米饭绝了', price: 38, emoji: '🍖', sales: 986, tag: '招牌' },
  { id: 2, category: 'hot', name: '酸菜鱼', desc: '现杀鲈鱼，酸辣开胃', price: 58, emoji: '🐟', sales: 842, tag: '招牌' },
  { id: 3, category: 'hot', name: '麻婆豆腐', desc: '麻辣鲜香，下饭神器', price: 22, emoji: '🌶️', sales: 765, tag: '人气' },
  { id: 4, category: 'main', name: '扬州炒饭', desc: '粒粒分明，虾仁火腿齐全', price: 24, emoji: '🍚', sales: 654 },
  { id: 5, category: 'main', name: '牛肉拉面', desc: '手工拉面，牛骨汤底熬足 6 小时', price: 28, emoji: '🍜', sales: 721 },
  { id: 6, category: 'main', name: '小笼包（8只）', desc: '皮薄汁多，现包现蒸', price: 26, emoji: '🥟', sales: 593 },
  { id: 7, category: 'dish', name: '蒜蓉西兰花', desc: '清爽解腻，老少皆宜', price: 18, emoji: '🥦', sales: 432 },
  { id: 8, category: 'dish', name: '鱼香肉丝', desc: '酸甜微辣，经典川味', price: 30, emoji: '🥕', sales: 518 },
  { id: 9, category: 'dish', name: '番茄炒蛋', desc: '家常味道，酸甜适口', price: 20, emoji: '🍅', sales: 688 },
  { id: 10, category: 'soup', name: '老火靓汤', desc: '每日现煲，滋补养生', price: 16, emoji: '🍲', sales: 377 },
  { id: 11, category: 'soup', name: '紫菜蛋花汤', desc: '清淡鲜美，餐前开胃', price: 12, emoji: '🥣', sales: 298 },
  { id: 12, category: 'drink', name: '酸梅汤', desc: '古法熬制，解辣解腻', price: 10, emoji: '🥤', sales: 845 },
  { id: 13, category: 'drink', name: '杨枝甘露', desc: '芒果西柚，香甜冰爽', price: 18, emoji: '🍮', sales: 456 }
];

function dishById(id) {
  return dishes.find(d => d.id === Number(id));
}

module.exports = { shop, categories, dishes, dishById };
