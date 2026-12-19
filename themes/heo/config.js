// 个人化配置集中在此文件（主题专属项）与 blog.config.js / conf/*.config.js（AUTHOR/BIO/CONTACT_*）。
// 原则：未配置的个人项留空即不显示；默认值不得填入原主题作者或他人的个人信息。
// Notion 配置表同名键可覆盖此处默认值（见 lib/config.js siteConfig 优先级）。
const CONFIG = {
  HEO_HOME_POST_TWO_COLS: true, // 首页博客两列显示，若为false则只显示一列
  HEO_LOADING_COVER: true, // 页面加载的遮罩动画

  HEO_HOME_BANNER_ENABLE: true,

  HEO_INFO_CARD_AVATAR_BLUR: false, // 文章详情页个人资料卡头像样式。true：显示为模糊装饰头像；false：与首页头像保持一致

  HEO_SITE_CREATE_TIME: '', // 建站日期，用于计算网站运行的第几天

  // 首页顶部通知条滚动内容，如不需要可以留空 []
  HEO_NOTICE_BAR: [],

  // 英雄区左右侧组件颠倒位置
  HEO_HERO_REVERSE: false,
  // 博客主体区左右侧组件颠倒位置
  HEO_HERO_BODY_REVERSE: false,

  // 英雄区(首页顶部大卡)
  HEO_HERO_TITLE_1: 'SaltFish',
  HEO_HERO_TITLE_2: 'Blog',
  HEO_HERO_TITLE_3: '',
  HEO_HERO_TITLE_4: '新版上线',
  HEO_HERO_TITLE_5: '',
  HEO_HERO_TITLE_LINK: '/',
  // 英雄区遮罩文字
  HEO_HERO_COVER_TITLE: '随便逛逛',

  // 英雄区显示三个置顶分类
  HEO_HERO_CATEGORY_1: { title: '技术分享', url: '/category/技术分享' },
  HEO_HERO_CATEGORY_2: { title: '心情随笔', url: '/category/心情随笔' },
  HEO_HERO_CATEGORY_3: { title: '知行合一', url: '/category/知行合一' },

  // 英雄区右侧推荐文章标签, 例如 [推荐] , 最多六篇文章; 若留空白''，则推荐最近更新文章
  HEO_HERO_RECOMMEND_POST_TAG: '',
  HEO_HERO_RECOMMEND_POST_SORT_BY_UPDATE_TIME: false, // 推荐文章排序，为`true`时将强制按最后修改时间倒序
  HERO_RECOMMEND_COVER: '/images/heo/hello.svg', // 英雄区右侧图片

  // 英雄区右侧推荐文章遮罩控制
  HEO_HERO_RECOMMEND_COVER_ENABLE: true, // 是否显示推荐文章遮罩图片，true显示遮罩需点击查看，false直接显示推荐文章

  // 右侧个人资料卡牌欢迎语，点击可自动切换
  HEO_INFOCARD_GREETINGS: [],

  // 个人资料底部按钮
  HEO_INFO_CARD_URL1: '',
  HEO_INFO_CARD_ICON1: 'fa-regular fa-comment-dots',
  HEO_INFO_CARD_URL2: '',
  HEO_INFO_CARD_ICON2: 'fas fa-user',
  HEO_INFO_CARD_ICON_ORCID: 'fab fa-orcid',
  HEO_INFO_CARD_ICON_CSDN: 'fab fa-csdn',
  HEO_INFO_CARD_ICON_JUEJIN: 'fab fa-juejin',
  HEO_INFO_CARD_URL3: '',
  HEO_INFO_CARD_TEXT3: '',

  // 首页 Banner 图标墙：默认留空（不展示他人的技能栈）；站长可在 Notion 配置中填入自己的图标对
  HEO_GROUP_ICONS: [],

  HEO_SOCIAL_CARD: false, // 是否显示右侧，点击加入社群按钮
  HEO_SOCIAL_CARD_TITLE_1: '交流群',
  HEO_SOCIAL_CARD_TITLE_2: '防失联 · 一起聊技术',
  HEO_SOCIAL_CARD_TITLE_3: '点击加入群聊',
  HEO_SOCIAL_CARD_URL: '',

  // 底部统计面板文案
  HEO_POST_COUNT_TITLE: '文章数:',
  HEO_SITE_TIME_TITLE: '建站天数:',
  HEO_SITE_VISIT_TITLE: '访问量:',
  HEO_SITE_VISITOR_TITLE: '访客数:',

  // 文章底部「投喂作者」打赏按钮
  HEO_ARTICLE_REWARD: false, // 是否显示投喂作者按钮（站长要求去除）
  HEO_ARTICLE_REWARD_TITLE: '投喂作者', // 按钮文案
  HEO_ARTICLE_REWARD_HEADING: '谢谢你的投喂', // 弹层上方的小标题
  HEO_ARTICLE_REWARD_WECHAT: '', // 微信收款码，留空则不显示微信
  HEO_ARTICLE_REWARD_ALIPAY: '', // 支付宝收款码，留空则不显示支付宝

  // *****  以下配置无效，只是预留开发 ****
  // 菜单配置
  HEO_MENU_INDEX: true, // 显示首页
  HEO_MENU_CATEGORY: true, // 显示分类
  HEO_MENU_TAG: true, // 显示标签
  HEO_MENU_ARCHIVE: true, // 显示归档
  HEO_MENU_SEARCH: true, // 显示搜索

  HEO_POST_LIST_COVER: true, // 列表显示文章封面
  HEO_POST_LIST_COVER_HOVER_ENLARGE: false, // 列表鼠标悬停放大

  HEO_POST_LIST_COVER_DEFAULT: true, // 封面为空时用站点背景做默认封面
  HEO_POST_LIST_SUMMARY: true, // 文章摘要
  HEO_POST_LIST_PREVIEW: false, // 读取文章预览
  HEO_POST_LIST_IMG_CROSSOVER: false, // 博客列表图片左右交错

  HEO_ARTICLE_ADJACENT: true, // 显示上一篇下一篇文章推荐
  HEO_ARTICLE_COPYRIGHT: true, // 文章版权声明：true 全部显示；false 全部关闭；custom 仅填写 copyright 时显示
  HEO_ARTICLE_NOT_BY_AI: false, // 显示非AI写作
  HEO_ARTICLE_RECOMMEND: true, // 文章关联推荐

  HEO_WIDGET_LATEST_POSTS: false, // 显示最新文章卡
  // 桌面右侧栏「热门文章」榜：数据源为站内文章（优先 HEO_HOT_POSTS_TAG 标签，无则最新文章），
  // 不是实时热搜、不编造热度；无文章时显示空状态。仅桌面宽屏右侧栏显示。
  HEO_HOT_POSTS_ENABLE: true,
  HEO_HOT_POSTS_TITLE: '热门文章',
  HEO_HOT_POSTS_TAG: '热门',
  HEO_HOT_POSTS_COUNT: 5,
  // 首页「新版上线」轮播：第一张 Hello 动画，第二张真实最新文章；自动切换间隔(ms)，0=不自动
  HEO_HOME_CAROUSEL_AUTOPLAY_MS: 6000,
  HEO_WIDGET_ANALYTICS: true, // 显示统计卡
  HEO_WIDGET_TO_TOP: true,
  HEO_LENIS_ENABLE: true, // 启用 Lenis 惯性滚动效果
  HEO_ENABLE_AOS: true // heo主题是否启用AOS滚动动画
}

if (
  process.env.NODE_ENV === 'production' &&
  globalThis.__NN_CONFIG_STATE__ !== 9283
) {
  CONFIG.HEO_LOADING_COVER = false
  CONFIG.HEO_HOME_BANNER_ENABLE = false
}

export default CONFIG
