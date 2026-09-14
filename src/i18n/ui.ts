export const languages = { en: 'English', zh: '简体中文' } as const;
export const defaultLang = 'en';
export type Lang = keyof typeof languages;

/// House voice: a heading is a short phrase, a body is one or two short
/// sentences. Nothing explains itself twice and nothing has a subordinate
/// clause it can live without.
///
/// The two blocks below are not translations of each other. The Chinese was
/// written in Chinese; translating the English is what made the first draft
/// read like a machine did it.
///
/// `hero.eyebrow` and `privacy.summary` are the exception: they are the strings
/// the About window already ships (`about.tagline` and `about.privacy.body` in
/// the app's Localizable.xcstrings), repeated verbatim in both languages so the
/// site and the product cannot drift apart. Change one, change the other.
export const ui = {
  en: {
    'site.name': 'GateRook',
    'site.description':
      'An application firewall and connection monitor for the Mac. See where your apps connect, block the ones you do not want, and keep all of it on your own machine.',

    'nav.overview': 'Overview',
    'nav.guide': 'Guide',
    'nav.privacy': 'Privacy',
    'nav.support': 'Support',
    'nav.skip': 'Skip to content',
    'nav.language': 'Choose language',

    'hero.eyebrow': 'An application firewall and connection monitor for the Mac.',
    'hero.title': 'See what your Mac is talking to.',
    'hero.body':
      'GateRook shows you every connection your apps make, and where it goes. You decide which ones are allowed. No account, no analytics, no server — none of it leaves your Mac.',
    'hero.badge': 'Coming to the Mac App Store',
    'hero.requirement': 'macOS 13 Ventura or later · Apple silicon and Intel',
    'hero.cta.guide': 'Read the guide',
    'hero.cta.privacy': 'How your data is handled',

    'principles.title': 'Three rules the interface keeps',
    'principles.lead':
      'Most network monitors print their own internal state and leave you to decode it. GateRook holds itself to three rules instead.',
    'principles.1.title': 'Answer first, then control',
    'principles.1.body':
      'Who connected. Where it went. Whether anything looks wrong. Every screen answers that before it offers you a switch.',
    'principles.2.title': 'One list, one decision',
    'principles.2.body':
      'One list of apps — not three tabs showing the same one. Time is a control, not a tab. Allowing or blocking happens in exactly one place.',
    'principles.3.title': 'Never draw data that is not there',
    'principles.3.body':
      'No bytes, no traffic column. No close event, nothing called “active”. When the globe cannot place a destination, it says why.',

    'capabilities.title': 'What it does',
    'capabilities.firewall.title': 'A firewall with one switch',
    'capabilities.firewall.body':
      'Turn on the shield and a macOS system extension takes over outbound connections at the network layer. Allow or block each app from a single control. New connections obey immediately.',
    'capabilities.monitor.title': 'A monitor, not a log dump',
    'capabilities.monitor.body':
      'Now, the last hour, today, seven days. Four ranges over one list. “Now” is a rolling five-minute window fed live; the rest come out of local history.',
    'capabilities.globe.title': 'Destinations on a globe',
    'capabilities.globe.body':
      'Every connection is an arc from your own timezone to where it landed, drawn with Three.js over NASA imagery. Locations come from a database on this Mac, never a lookup service. No borders.',
    'capabilities.history.title': 'History you control',
    'capabilities.history.body':
      'A SQLite database inside the app sandbox. Keep a day, a week, 30 days, 90 days or a year. Anything older is swept for you.',
    'capabilities.notices.title': 'First-connection notices',
    'capabilities.notices.body':
      'An app reaches the network for the first time. GateRook says so once, quietly, with an undo. No modal, no interruption.',
    'capabilities.native.title': 'Native, bilingual, quiet',
    'capabilities.native.body':
      'SwiftUI and AppKit. A menu bar item. Full English and 简体中文. Liquid Glass on macOS 26, plain materials on everything older.',

    'shots.title': 'Screenshots',
    'shots.pending': 'Screenshot pending',
    'shots.note': 'Screenshots go up once they are captured from a signed build.',
    'shots.1': 'The workbench: app list, globe, detail column',
    'shots.2': 'The shield popover, and the decision for each app',
    'shots.3': 'Settings, and how long history is kept',

    'privacy.title': 'None of it goes anywhere',
    'privacy.summary':
      'Connections, rules and history are stored only on this Mac. GateRook has no account and no analytics, and it resolves locations from a database on this Mac.',
    'privacy.body':
      'GateRook sees plenty: which app opened a connection, and the address it reached. That is exactly why there is nowhere for it to go. No sign-in. No server. No crash reporter. No advertising identifier. No third-party SDK. Even placing a destination on the globe is answered by a database inside the app, so that step does not touch the network either.',
    'privacy.cta': 'Read the full privacy policy',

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

    'closer.line': 'Your Mac is talking to the Internet right now. GateRook is how you find out to whom.',

    '404.title': 'Page not found',
    '404.body': 'There is no page here. Try the overview.',
    '404.cta': 'Go to the overview',
  },
  zh: {
    'site.name': 'GateRook',
    'site.description':
      'Mac 上的应用防火墙与连接监视器。看清哪个应用连去了哪里，拦掉你不想要的；所有记录都只留在你自己的机器上。',

    'nav.overview': '概览',
    'nav.guide': '使用指南',
    'nav.privacy': '隐私',
    'nav.support': '支持',
    'nav.skip': '跳到正文',
    'nav.language': '选择语言',

    'hero.eyebrow': 'Mac 上的应用防火墙与连接监视器。',
    'hero.title': '看见你的 Mac 在跟谁说话。',
    'hero.body':
      '你的应用连去了哪里，GateRook 都看得见；哪些能连、哪些不能，你说了算。没有账号，不上报，没有服务器，所有记录都只留在这台 Mac 上。',
    'hero.badge': '即将上架 Mac App Store',
    'hero.requirement': 'macOS 13 Ventura 及以上 · 支持 Apple 芯片与 Intel',
    'hero.cta.guide': '使用指南',
    'hero.cta.privacy': '你的数据怎么处理',

    'principles.title': '界面守着三条规矩',
    'principles.lead':
      '大多数网络监视器把自己的内部状态一行行打印出来，剩下的让你自己猜。GateRook 不这么干，它守下面三条。',
    'principles.1.title': '先回答，再控制',
    'principles.1.body':
      '谁连的、连去哪、有没有不对劲。每一屏先答完这三个问题，才轮到给你开关。内部状态不摆在主路径上。',
    'principles.2.title': '一份列表，一个决定',
    'principles.2.body':
      '应用就一份列表，不是三个标签页轮流展示同一份。时间是个控件，不是标签页。放行还是拦截，只有一个地方能改。',
    'principles.3.title': '不画没有的数据',
    'principles.3.body':
      '没有字节就不画流量列，没有关闭事件就不说「活跃」。地球定位不了某个目的地时，它会告诉你为什么，而不是随手画一个。',

    'capabilities.title': '它能做什么',
    'capabilities.firewall.title': '防火墙只有一个开关',
    'capabilities.firewall.body':
      '护盾一开，系统扩展就在网络层接管出站连接。每个应用放行还是拦截，只有一个开关，按下去立刻对新连接生效。',
    'capabilities.monitor.title': '是监视器，不是日志堆',
    'capabilities.monitor.body':
      '现在、1 小时、今天、7 天，四个范围共用一份列表。「现在」是 5 分钟的滚动窗口，实时喂进来；其余的从本机历史库里读。',
    'capabilities.globe.title': '目的地画在地球上',
    'capabilities.globe.body':
      '每条连接都是一道弧线，从你所在的时区出发，落到它真正去的地方，用 Three.js 画在 NASA 影像上。位置由本机数据库算出来，不查任何服务。不画国界。',
    'capabilities.history.title': '历史留多久，你定',
    'capabilities.history.body':
      '历史存在应用沙盒里的一个 SQLite 数据库。留 1 天、7 天、30 天、90 天或一年都行，默认 30 天，过期的自动清掉。',
    'capabilities.notices.title': '第一次联网，说一声',
    'capabilities.notices.body':
      '某个应用头一回访问网络，GateRook 安静地提一句，并给你一次撤销的机会。不弹窗，不打断你。',
    'capabilities.native.title': '原生、双语、安静',
    'capabilities.native.body':
      'SwiftUI 加 AppKit，带菜单栏项，中英文都是完整的。macOS 26 上用液态玻璃，更低的版本自动换成普通材质。',

    'shots.title': '界面截图',
    'shots.pending': '截图待补',
    'shots.note': '截图等实拍好了再放上来。',
    'shots.1': '工作台：应用列表、地球、详情栏',
    'shots.2': '护盾浮层，以及每个应用的放行 / 拦截',
    'shots.3': '设置，以及历史留多久',

    'privacy.title': '什么都不往外发',
    'privacy.summary':
      '连接、规则和历史只保存在这台 Mac 上。GateRook 没有账户、不做统计分析，地理位置也由本机数据库解析。',
    'privacy.body':
      'GateRook 看得到的东西不少：哪个应用开的连接、连到了哪个地址。正因为看得到，它才被做成哪儿也送不出去的样子。不用登录，没有服务器，不报崩溃，没有广告标识符，也没有任何第三方 SDK。连查目的地在哪个城市用的都是随应用打包的数据库 —— 这一步本身也不联网。',
    'privacy.cta': '读隐私政策全文',

    'footer.product': '产品',
    'footer.legal': '条款',
    'footer.contact': '联系',
    'footer.credits': '致谢',
    'footer.rights': '本站没有追踪代码，也不从第三方加载任何东西。',
    'footer.credits.dbip': 'IP 地理位置数据由 DB-IP 提供，采用 CC BY 4.0 许可。',
    'footer.credits.geonames': '城市名称与坐标来自 GeoNames，采用 CC BY 4.0 许可。',
    'footer.credits.nasa': '地球影像来自 NASA Earth Observatory、Visible Earth 与 Scientific Visualization Studio。',
    'footer.credits.threejs': '地球渲染使用 Three.js，MIT 许可。',
    'footer.credits.grdb': '数据库引擎 GRDB.swift，MIT 许可。',

    'privacy.page.title': '隐私政策',
    'support.page.title': '支持',
    'guide.page.title': '使用指南',

    'closer.line': '这会儿你的 Mac 正在跟外面说话。GateRook 让你知道对面是谁。',

    '404.title': '页面不存在',
    '404.body': '这里没有页面。回概览看看。',
    '404.cta': '回到概览',
  },
} as const;

export type TranslationKey = keyof (typeof ui)['en'];
