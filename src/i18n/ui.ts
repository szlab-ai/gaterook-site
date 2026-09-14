export const languages = { en: 'English', zh: '简体中文' } as const;
export const defaultLang = 'en';
export type Lang = keyof typeof languages;

/// The product's own copy is the source of truth. `privacy.summary` and
/// `hero.eyebrow` are the strings the About window already ships (keys
/// `about.privacy.body` and `about.tagline` in the app's Localizable.xcstrings);
/// they are repeated here verbatim so the site and the app cannot drift apart.
export const ui = {
  en: {
    'site.name': 'GateRook',
    'site.description':
      'An application firewall and connection monitor for the Mac. See which app connected where, block the ones you do not want, and keep every byte of it on your own machine.',

    'nav.overview': 'Overview',
    'nav.guide': 'Guide',
    'nav.privacy': 'Privacy',
    'nav.support': 'Support',
    'nav.skip': 'Skip to content',
    'nav.language': 'Choose language',

    'hero.eyebrow': 'An application firewall and connection monitor for the Mac.',
    'hero.title': 'See what your Mac is talking to.',
    'hero.body':
      'GateRook watches every outbound connection your apps make, tells you who opened it and where it went, and blocks the ones you did not ask for. No account, no analytics, nothing leaves this Mac.',
    'hero.badge': 'Coming to the Mac App Store',
    'hero.requirement': 'macOS 13 Ventura or later · Apple silicon and Intel',
    'hero.cta.guide': 'Read the guide',
    'hero.cta.privacy': 'How your data is handled',

    'principles.title': 'Three rules the interface keeps',
    'principles.lead':
      'A network monitor fails in a particular way: it prints its own internal state and leaves you to interpret it. These are the rules GateRook holds itself to instead.',
    'principles.1.title': 'Answer first, then control',
    'principles.1.body':
      'Every screen answers who connected, where it went, and whether anything looks wrong — before it offers you a single switch. Runtime state stays off the main path.',
    'principles.2.title': 'One list, one decision',
    'principles.2.body':
      'There is one list of applications, not three tabs showing the same one. Time is a control, not a tab. Allowing or blocking an app happens in exactly one place.',
    'principles.3.title': 'Never draw data that is not there',
    'principles.3.body':
      'No bytes means no traffic column. No close event means nothing is called "active". When the globe cannot place a destination, it tells you why instead of inventing one.',

    'capabilities.title': 'What it does',
    'capabilities.firewall.title': 'A firewall with one switch',
    'capabilities.firewall.body':
      'A macOS system extension filters outbound connections at the network layer. One shield in the toolbar turns protection on; each application is allowed or blocked from a single control, and the decision applies to new connections immediately.',
    'capabilities.monitor.title': 'A monitor, not a log dump',
    'capabilities.monitor.body':
      'Now, the last hour, today, or seven days — four ranges over one list of applications. "Now" is a rolling five-minute window fed by the live event stream; the rest come out of the local history database.',
    'capabilities.globe.title': 'Destinations on a globe',
    'capabilities.globe.body':
      'Connections are drawn as arcs from your own timezone to where they land, rendered with Three.js over NASA imagery. Locations come from a database on this Mac, never from a lookup service. No borders are drawn.',
    'capabilities.history.title': 'History you control',
    'capabilities.history.body':
      'History lives in a SQLite database inside the app sandbox. Keep it for a day, a week, 30 days, 90 days or a year — 30 is the default — and it is swept automatically once it ages out.',
    'capabilities.notices.title': 'First-connection notices',
    'capabilities.notices.body':
      'When an application reaches the network for the first time, GateRook says so once, quietly, with an undo. Not a modal that interrupts whatever you were doing.',
    'capabilities.native.title': 'Native, bilingual, quiet',
    'capabilities.native.body':
      'SwiftUI and AppKit, a menu bar item, full English and Simplified Chinese, and Liquid Glass materials on macOS 26 with a plain-material fallback on everything older.',

    'shots.title': 'Screenshots',
    'shots.pending': 'Screenshot pending',
    'shots.note': 'Product screenshots are added once they are captured from a signed build.',
    'shots.1': 'The workbench: application list, globe and detail column',
    'shots.2': 'The shield popover and per-application decisions',
    'shots.3': 'Settings, including the history retention window',

    'privacy.title': 'Nothing leaves this Mac',
    'privacy.summary':
      'Connections, rules and history are stored only on this Mac. GateRook has no account and no analytics, and it resolves locations from a database on this Mac.',
    'privacy.body':
      'GateRook sees a lot: which application opened a connection and the address it went to. That is exactly why it is built so that none of it can go anywhere. There is no sign-in, no server, no crash reporter, no advertising identifier, and no third-party SDK. Geolocation is answered by a database shipped inside the app bundle, so looking up a destination does not itself make a network request.',
    'privacy.cta': 'Read the privacy policy',

    'footer.product': 'Product',
    'footer.legal': 'Legal',
    'footer.contact': 'Contact',
    'footer.credits': 'Credits',
    'footer.rights': 'This site has no trackers and loads nothing from a third party.',
    'footer.credits.dbip': 'IP geolocation data by DB-IP, licensed under CC BY 4.0.',
    'footer.credits.geonames': 'City names and coordinates from GeoNames, licensed under CC BY 4.0.',
    'footer.credits.nasa': 'Earth imagery from NASA Earth Observatory, Visible Earth and the Scientific Visualization Studio.',
    'footer.credits.threejs': 'Globe rendering by Three.js. MIT licensed.',
    'footer.credits.grdb': 'Database engine GRDB.swift. MIT licensed.',

    'privacy.page.title': 'Privacy Policy',
    'support.page.title': 'Support',
    'guide.page.title': 'User Guide',

    '404.title': 'Page not found',
    '404.body': 'That page does not exist. Try the overview.',
    '404.cta': 'Go to the overview',
  },
  zh: {
    'site.name': 'GateRook',
    'site.description':
      'Mac 上的应用防火墙与连接监视器。看清哪个应用连去了哪里，拦掉你不想要的，而这一切都只留在你自己的机器上。',

    'nav.overview': '概览',
    'nav.guide': '使用指南',
    'nav.privacy': '隐私',
    'nav.support': '支持',
    'nav.skip': '跳到正文',
    'nav.language': '选择语言',

    'hero.eyebrow': 'Mac 上的应用防火墙与连接监视器。',
    'hero.title': '看见你的 Mac 在跟谁说话。',
    'hero.body':
      'GateRook 盯着每个应用发出的出站连接，告诉你是谁开的、去了哪里，并拦掉你没有答应过的那些。没有账户，不做统计，没有任何东西离开这台 Mac。',
    'hero.badge': '即将上架 Mac App Store',
    'hero.requirement': 'macOS 13 Ventura 及以上 · 支持 Apple 芯片与 Intel',
    'hero.cta.guide': '阅读使用指南',
    'hero.cta.privacy': '你的数据怎么处理',

    'principles.title': '界面守住的三条规矩',
    'principles.lead':
      '网络监视器有一种特定的失败方式：把自己的内部状态逐字段打印出来，剩下的交给你去解读。GateRook 用下面三条来要求自己。',
    'principles.1.title': '先回答，再控制',
    'principles.1.body':
      '每一屏第一眼先回答：谁连的、连去哪、有没有不对劲 —— 然后才谈得上给你一个开关。运行时状态不出现在主路径上。',
    'principles.2.title': '一份列表，一个决定',
    'principles.2.body':
      '应用只有一份列表，不是三个标签页展示同一份。时间是一个控件，不是标签页。放行或拦截一个应用，入口只有一个。',
    'principles.3.title': '不画没有的数据',
    'principles.3.body':
      '没有字节就没有流量列；没有关闭事件就不叫「活跃」。地球画不出某个目的地时，它会说清楚为什么，而不是编一个出来。',

    'capabilities.title': '它能做什么',
    'capabilities.firewall.title': '一个开关的防火墙',
    'capabilities.firewall.body':
      '一个 macOS 系统扩展在网络层过滤出站连接。工具栏上的护盾负责开启保护；每个应用的放行与拦截只有一个控件，决定立刻对新连接生效。',
    'capabilities.monitor.title': '是监视器，不是日志转储',
    'capabilities.monitor.body':
      '现在、1 小时、今天、7 天 —— 四个时间范围共用一份应用列表。「现在」是由实时事件流喂养的 5 分钟滚动窗口，其余来自本机历史库。',
    'capabilities.globe.title': '目的地画在地球上',
    'capabilities.globe.body':
      '连接被画成从你所在时区出发的弧线，用 Three.js 渲染在 NASA 影像上。地理位置由本机数据库解析，不走任何查询服务。不画国界。',
    'capabilities.history.title': '历史由你决定留多久',
    'capabilities.history.body':
      '历史存在应用沙盒里的一个 SQLite 数据库中。可以留 1 天、7 天、30 天、90 天或一年 —— 默认 30 天 —— 过期后自动清理。',
    'capabilities.notices.title': '首次联网通知',
    'capabilities.notices.body':
      '某个应用第一次访问网络时，GateRook 会安静地说一次，并给你撤销的机会。不是一个打断你手头事情的弹窗。',
    'capabilities.native.title': '原生、双语、安静',
    'capabilities.native.body':
      'SwiftUI 与 AppKit，带菜单栏项，完整的简体中文与英文，在 macOS 26 上使用液态玻璃材质，更低版本自动降级为普通材质。',

    'shots.title': '界面截图',
    'shots.pending': '截图待补',
    'shots.note': '产品截图会在从签名版本实拍之后补上。',
    'shots.1': '工作台：应用列表、地球与详情栏',
    'shots.2': '护盾浮层与逐应用的放行 / 拦截',
    'shots.3': '设置，包含历史保留窗口',

    'privacy.title': '没有东西离开这台 Mac',
    'privacy.summary':
      '连接、规则和历史只保存在这台 Mac 上。GateRook 没有账户、不做统计分析，地理位置也由本机数据库解析。',
    'privacy.body':
      'GateRook 看得到很多：哪个应用开了连接、连到了哪个地址。正因为如此，它被造成一个这些东西哪儿也去不了的样子。没有登录，没有服务器，没有崩溃上报，没有广告标识符，没有第三方 SDK。地理位置由随应用打包的数据库回答，所以查一个目的地这件事本身也不会产生网络请求。',
    'privacy.cta': '阅读隐私政策',

    'footer.product': '产品',
    'footer.legal': '条款',
    'footer.contact': '联系',
    'footer.credits': '致谢',
    'footer.rights': '本站没有任何追踪代码，也不从第三方加载任何东西。',
    'footer.credits.dbip': 'IP 地理位置数据由 DB-IP 提供，采用 CC BY 4.0 许可。',
    'footer.credits.geonames': '城市名称与坐标来自 GeoNames，采用 CC BY 4.0 许可。',
    'footer.credits.nasa': '地球影像来自 NASA Earth Observatory、Visible Earth 与 Scientific Visualization Studio。',
    'footer.credits.threejs': '地球渲染使用 Three.js，MIT 许可。',
    'footer.credits.grdb': '数据库引擎 GRDB.swift，MIT 许可。',

    'privacy.page.title': '隐私政策',
    'support.page.title': '支持',
    'guide.page.title': '使用指南',

    '404.title': '页面不存在',
    '404.body': '没有这个页面。回到概览看看。',
    '404.cta': '回到概览',
  },
} as const;

export type TranslationKey = keyof (typeof ui)['en'];
