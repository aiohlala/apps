/**
 * Ohlala Apps - Portfolio & Quick Launcher
 * Data-driven architecture with complete Bilingual (ZH / EN) support
 */

const I18N = {
  zh: {
    appCount: '款應用',
    heroTag: 'Portfolio & Fast Launcher',
    heroTitlePrefix: '極簡純粹，',
    heroTitleHighlight: '一鍵即用',
    heroDesc: '專為速度、直覺與隱私打造的應用集合。',
    searchPlaceholder: '快速搜尋 App 名稱、關鍵字或技術（例如：互傳, 去背, 音量）...',
    filterAll: '全部 (All)',
    filterAi: 'AI & 影像',
    filterTools: '實用工具',
    filterGames: '遊戲娛樂',
    quickLauncherTag: 'Quick Launcher',
    quickLauncherTitle: '快速左右滑動選單',
    swipeHint: '可拖曳或滑動瀏覽',
    prevSlideLabel: '上一張應用卡片',
    nextSlideLabel: '下一張應用卡片',
    slidePosition: (n, total) => `第 ${n} 項，共 ${total} 項`,
    markerGoTo: (n, title) => `跳至第 ${n} 項：${title}`,
    allAppsTag: 'All Applications',
    allAppsTitle: '全工具快速矩陣',
    showcaseTag: 'Detailed Showcase',
    showcaseTitle: '深度作品展示與架構介紹',
    detailsBtn: '詳細',
    featuresLabel: '核心技術特色',
    techStackLabel: '技術架構',
    emptyTitle: '找不到符合的應用',
    emptyDesc: '請嘗試其他關鍵字或切換分類標籤。',
    footerCopyright: '© 2026 Ohlala.apps • 專注隱私、效能與極簡美學。',
    footerSub: '持續擴充中 • 所有前端運算皆以保障使用者本機資料隱私為最高準則',
    pwaInstallText: '安裝 App',
    pwaPromptTitle: '安裝 Ohlala Apps',
    pwaPromptSub: '存到手機主畫面，免開瀏覽器直接啟動',
    pwaPromptInstallBtn: '安裝',
    iosModalTitle: '安裝到手機主畫面',
    iosModalDesc: '像原生 App 一樣全螢幕開啟、零網址列',
    iosStep1: '點擊 Safari 底部的「分享」按鈕',
    iosStep2: '在選單中向下滑動，選擇「加入主畫面」➕',
    iosStep3: '點擊右上角的「新增」，完成安裝！',
    iosModalClose: '我知道了'
  },
  en: {
    appCount: 'Apps',
    heroTag: 'Portfolio & Fast Launcher',
    heroTitlePrefix: 'Simple, Clean & ',
    heroTitleHighlight: 'Instant Access',
    heroDesc: 'A curated collection of web apps and Android native tools focused on local-first privacy, zero ads, and instant performance.',
    searchPlaceholder: 'Search apps, keywords, or tech stack (e.g. P2P, AI, Volume)...',
    filterAll: 'All',
    filterAi: 'AI & Imaging',
    filterTools: 'Utilities',
    filterGames: 'Games',
    quickLauncherTag: 'Quick Launcher',
    quickLauncherTitle: 'Quick Swipe Deck',
    swipeHint: 'Drag or swipe',
    prevSlideLabel: 'Previous app card',
    nextSlideLabel: 'Next app card',
    slidePosition: (n, total) => `${n} of ${total}`,
    markerGoTo: (n, title) => `Go to slide ${n}: ${title}`,
    allAppsTag: 'All Applications',
    allAppsTitle: 'App Matrix',
    showcaseTag: 'Detailed Showcase',
    showcaseTitle: 'Project Architecture & Specs',
    detailsBtn: 'Details',
    featuresLabel: 'Key Features',
    techStackLabel: 'Tech Stack',
    emptyTitle: 'No Applications Found',
    emptyDesc: 'Try adjusting your search query or switching categories.',
    footerCopyright: '© 2026 Ohlala.apps • Focused on privacy, performance & minimalism.',
    footerSub: 'Continuously expanding • All client-side computing adheres strictly to user privacy.',
    pwaInstallText: 'Install App',
    pwaPromptTitle: 'Install Ohlala Apps',
    pwaPromptSub: 'Add to home screen to use as standalone app',
    pwaPromptInstallBtn: 'Install',
    iosModalTitle: 'Add to iPhone Home Screen',
    iosModalDesc: 'Launch as a standalone app with no browser bars',
    iosStep1: 'Tap the Share button at the bottom of Safari',
    iosStep2: 'Scroll down and tap "Add to Home Screen" ➕',
    iosStep3: 'Tap "Add" in the top right corner. Done!',
    iosModalClose: 'Got it'
  }
};

const APPS_DATA = [
  {
    id: 'send2me',
    title: { zh: '跨平台互傳Send2Me', en: 'Send2Me P2P Transfer' },
    category: 'tools',
    categoryName: { zh: '實用工具', en: 'Utilities' },
    badge: { zh: 'P2P 直傳 • 零伺服器', en: 'P2P Direct • Zero Server' },
    iconText: 'P2P',
    iconImage: null,
    iconEmoji: '⇄',
    previewImage: 'assets/images/send2me.png',
    gradient: 'linear-gradient(135deg, #3B82F6 0%, #1D4ED8 100%)',
    url: 'https://send2me.pages.dev/',
    status: 'online',
    statusText: { zh: 'Web 線上版', en: 'Live Web' },
    statusClass: 'status-online',
    actionText: { zh: '立即開啟使用', en: 'Launch App' },
    shortDesc: {
      zh: '跨裝置 P2P 傳送文字與檔案，免註冊、檔案絕對隱私不經伺服器。',
      en: 'Cross-platform P2P text & file transfer. Zero sign-up, zero server storage.'
    },
    longDesc: {
      zh: '利用 WebRTC 點對點傳輸技術打造的跨裝置即時傳訊與檔案互傳工具。無論是手機傳電腦、電腦傳手機，只需輸入 6 碼動態房間代碼即可秒速配對連線。傳輸通道直接建立於雙方裝置之間，檔案與訊息不經過任何第三方伺服器儲存，確保絕對資料隱私。',
      en: 'Cross-device instant messaging and file sharing built with WebRTC peer-to-peer technology. Transfer files between phones and laptops simply by entering a 6-digit room code. Data flows directly between client devices without touching any intermediary servers, ensuring complete privacy.'
    },
    techStack: ['WebRTC P2P', 'WebSocket Signaling', 'DataChannel', 'Zero-Knowledge'],
    highlights: {
      zh: ['6 碼代碼即刻配對連線', '檔案直接點對點直傳', '免註冊免安裝隨開隨用', '無檔案大小伺服器限制'],
      en: ['Instant 6-digit room code pairing', 'Direct peer-to-peer data channel', 'No sign-up or installation required', 'Zero file size server limits']
    },
    privacyBadge: { zh: 'WebRTC P2P 直傳 • 零伺服器暫存', en: 'WebRTC P2P • Zero Server Storage' }
  },
  {
    id: 'ai-imaging',
    title: { zh: 'AI 影像處理', en: 'AI Imaging Studio' },
    category: 'ai',
    categoryName: { zh: 'AI & 影像', en: 'AI & Imaging' },
    badge: { zh: 'MediaPipe AI 本機運算', en: 'MediaPipe AI • On-device' },
    iconText: 'AI',
    iconImage: null,
    iconEmoji: '✨',
    previewImage: 'assets/images/ai-imaging.png',
    gradient: 'linear-gradient(135deg, #6366F1 0%, #3730A3 100%)',
    url: 'https://ai-imaging.pages.dev/',
    status: 'online',
    statusText: { zh: 'Web 線上版', en: 'Live Web' },
    statusClass: 'status-online',
    actionText: { zh: '立即開啟使用', en: 'Launch App' },
    shortDesc: {
      zh: 'AI 去除背景、去除浮水印、膚色調和，全本機高隱私離線處理。',
      en: 'AI background removal, watermark erasing & skin blending, 100% on-device.'
    },
    longDesc: {
      zh: '以 Google MediaPipe 神經網絡模型為核心的高效瀏覽器影像處理套裝。提供毫秒級自動精準人像去背、透明 PNG 輸出、證件照純色替換（白底/藍底/紅底），並支援浮水印塗抹消除與膚色自動調和。藉由 WebAssembly 與 WebGPU 技術進行 100% 本機硬體加速，相片完全不上傳伺服器。',
      en: 'High-performance browser-based image suite powered by Google MediaPipe neural models. Features millisecond-level portrait background removal, transparent PNG export, ID photo solid background replacement, watermark erasing, and skin tone harmonization. Accelerated locally via WebAssembly and WebGPU without uploading images.'
    },
    techStack: ['Google MediaPipe', 'WebAssembly', 'WebGPU', 'HTML5 Canvas'],
    highlights: {
      zh: ['毫秒級精準 AI 人像去背', '證件照多色換底支援', '浮水印消除與膚色調和', '100% 本機運算不上傳'],
      en: ['Precision AI portrait cutout in ms', 'Multi-color ID photo backgrounds', 'Inpaint brush & skin tone blend', '100% local processing, zero upload']
    },
    privacyBadge: { zh: '100% 瀏覽器本機運算 • 零上傳', en: '100% On-Device WASM • Zero Upload' }
  },
  {
    id: 'watermark-remover',
    title: { zh: '簡易影像處理', en: 'Fast Image Inpaint' },
    category: 'ai',
    categoryName: { zh: 'AI & 影像', en: 'AI & Imaging' },
    badge: { zh: '去除浮水印 • 膚色調和', en: 'Watermark Removal & Touchup' },
    iconText: 'CV',
    iconImage: null,
    iconEmoji: '🧽',
    previewImage: 'assets/images/watermark-remover.png',
    gradient: 'linear-gradient(135deg, #0EA5E9 0%, #0284C7 100%)',
    url: 'https://no-watermark.pages.dev/',
    status: 'online',
    statusText: { zh: 'Web 線上版', en: 'Live Web' },
    statusClass: 'status-online',
    actionText: { zh: '立即開啟使用', en: 'Launch App' },
    shortDesc: {
      zh: '純前端 OpenCV 演算法修補浮水印與膚色，秒開無等待延遲。',
      en: 'Instant client-side OpenCV inpainting for watermarks and touchups.'
    },
    longDesc: {
      zh: '基於 OpenCV Telea 影像修補演算法的極速修圖工具。專門針對去除照片角落浮水印、路人瑕疵、日期戳記進行演算法最佳化。無需載入數十 MB 的龐大 AI 模型，在網頁打開瞬間即可在瀏覽器本機完成演算法修復，輕巧、敏捷且可靠。',
      en: 'Lightweight inpainting utility built on the OpenCV Telea algorithm. Specifically optimized for erasing photo corner watermarks, timestamps, and small artifacts. Requires zero heavy model downloads—runs instantaneously in the browser with high fidelity.'
    },
    techStack: ['OpenCV.js', 'Telea Inpainting', 'Client-side Canvas', 'Pure Frontend'],
    highlights: {
      zh: ['秒開秒修無模型等待期', 'Telea 智慧結構修補', '支援塗抹自訂選區', '圖片完全保存在本機端'],
      en: ['Instant launch, no model download lag', 'Telea structure-aware inpainting', 'Interactive brush selection tool', 'Images never leave your device']
    },
    privacyBadge: { zh: '純前端 OpenCV • 本機修補', en: 'Pure Client-side OpenCV' }
  },
  {
    id: 'finevolume',
    title: { zh: 'FineVolume 極限音量微調', en: 'FineVolume Audio Boost' },
    category: 'tools',
    categoryName: { zh: '實用工具', en: 'Utilities' },
    badge: { zh: '雙引擎調音', en: 'Dual Boost Engine' },
    iconText: 'VOL',
    iconImage: null,
    iconEmoji: '🔊',
    previewImage: 'assets/images/finevolume.png',
    gradient: 'linear-gradient(135deg, #10B981 0%, #047857 100%)',
    url: 'https://aiohlala.github.io/volume-site/',
    status: 'online',
    statusText: { zh: '線上官網', en: 'Live Site' },
    statusClass: 'status-online',
    actionText: { zh: '開啟官方網站', en: 'Visit Website' },
    shortDesc: {
      zh: '突破硬體音量階梯限制，10% 微音靜音至 200% 震撼音量放大。',
      en: 'Break system volume step limits: 10% ultra-quiet to 200% dynamic boost.'
    },
    longDesc: {
      zh: '打破 Android 系統預設 15 段音量跳階限制的精密音訊工具。夜間就寢提供「10% 微音靜音 (-27 dB)」呵護雙耳；戶外吵雜環境可開啟「200% 震撼放大 (+30 dB)」釋放硬體潛能。內建 DynamicsProcessing 靜音喚醒雙引擎，並整合 Solana Web3 錢包打賞贊助。',
      en: 'Precision audio controller transcending Android’s native 15-step volume scale. Features "10% Ultra Quiet (-27 dB)" for night listening and "200% Dynamic Boost (+30 dB)" for outdoor environments. Powered by dual DynamicsProcessing engines with Solana Web3 tipping integration.'
    },
    techStack: ['Android DynamicsProcessing', 'Jetpack Compose', 'Solana Web3', 'Lossless Audio'],
    highlights: {
      zh: ['10% 微音靜音 (-27 dB)', '200% 震撼放大 (+30 dB)', '雙引擎無損音質架構', '支援 Solana 錢包打賞'],
      en: ['10% Ultra-quiet attenuation (-27 dB)', '200% Dynamic loudness boost (+30 dB)', 'Dual-engine lossless architecture', 'Solana Web3 tip jar integration']
    },
    privacyBadge: { zh: '系統底層調音 • 本機處理', en: 'System Audio Level • On-device' }
  },
  {
    id: 'purescan-qr',
    title: { zh: 'QR Code 簡單掃描器', en: 'PureScan QR - Ad-Free Barcode Scanner' },
    category: 'tools',
    categoryName: { zh: '實用工具', en: 'Utilities' },
    badge: { zh: '100% 免費無廣告 • 相簿辨識', en: '100% Ad-Free • Gallery Scan' },
    iconText: 'QR',
    iconImage: 'assets/images/purescan-icon.png',
    previewImage: 'assets/images/purescan-qr.png',
    gradient: 'linear-gradient(135deg, #7C3AED 0%, #4F46E5 100%)',
    url: 'https://play.google.com/store/apps/details?id=com.purescan.qr',
    status: 'online',
    statusText: { zh: 'Google Play 正式上架', en: 'Google Play Live' },
    statusClass: 'status-online',
    actionText: { zh: 'Play 商店下載', en: 'Google Play' },
    shortDesc: {
      zh: '100% 免費無廣告！極速秒開的 QR Code 與條碼掃描器，支援相簿照片辨識，純淨極簡。',
      en: '100% Free & No Ads! Ultra-fast QR & barcode scanner with gallery photo scan. Clean & minimal.'
    },
    longDesc: {
      zh: '專為日常快速掃碼設計的輕量級工具。100% 完全免費、零廣告干擾、無任何應用程式內購，還給您最純粹、秒開即掃的極致體驗！基於 Google ML Kit 與 CameraX 底層技術，支援毫秒級即時對焦解碼、相簿圖片條碼辨識、一鍵複製與網址安全跳轉，零多餘權限、極致省電不卡頓。',
      en: 'A lightweight Android utility built for instant everyday scanning. 100% free forever, zero ads, zero tracking, and no in-app purchases. Powered by Google ML Kit and CameraX for sub-second detection, gallery photo & screenshot decoding, one-tap clipboard copy, and safe URL launch with minimal battery consumption.'
    },
    techStack: ['Android Jetpack Compose', 'CameraX', 'Google ML Kit', 'Material 3'],
    highlights: {
      zh: ['100% 永久免費無廣告', '相簿照片條碼智慧辨識', 'Google ML Kit 毫秒解碼', '零多餘權限 • 絕對隱私保護'],
      en: ['100% Free & Completely Ad-Free', 'Gallery Photo & Screenshot Decode', 'Sub-second Google ML Kit Detection', 'Zero Permissions • Zero Tracking']
    },
    privacyBadge: { zh: '100% 離線辨識 • 零數據收集', en: '100% Offline • Zero Data Collection' }
  },
  {
    id: 'meow-battle',
    title: { zh: '喵喵大戰', en: 'Meow Battle Arena' },
    category: 'games',
    categoryName: { zh: '遊戲娛樂', en: 'Games' },
    badge: { zh: '多人即時連線', en: 'Multiplayer Real-time' },
    iconText: 'MEOW',
    iconImage: null,
    iconEmoji: '🐱',
    previewImage: 'assets/images/meow-battle.png',
    gradient: 'linear-gradient(135deg, #F43F5E 0%, #E11D48 100%)',
    url: 'https://meow-meow-battle-final.web.app/game.html',
    status: 'online',
    statusText: { zh: '已上線', en: 'Live Web' },
    statusClass: 'status-online',
    actionText: { zh: '立即開始遊戲', en: 'Play Game' },
    shortDesc: {
      zh: '選擇你的萌貓，保護罐罐！多人即時射擊對戰休閒遊戲。',
      en: 'Protect the food cans! Real-time multiplayer cat arena battle game.'
    },
    longDesc: {
      zh: '治癒又刺激的多人即時連線競技遊戲。選擇你的專屬萌貓外型，與線上同伴一起在戰場上勇敢保衛美味罐罐！支援電腦鍵盤 WASD 移動配合滑鼠精準瞄準，手機瀏覽器則客製化了流暢的雙虛擬搖桿手感，隨時隨地展開歡樂喵星對決。',
      en: 'Real-time multiplayer casual battle arena. Pick your custom cat skin and protect the sacred food cans with friends online. Supports keyboard WASD + mouse aim on desktop and responsive dual virtual touch joysticks on mobile browsers.'
    },
    techStack: ['WebSocket Multiplayer', 'HTML5 2D Canvas', 'Dual Virtual Joysticks', 'Responsive Game Loop'],
    highlights: {
      zh: ['多人即時連線房間對局', '電腦/手機雙搖桿手感適配', '多款可愛貓咪外觀切換', '隨開即玩的休閒對戰節奏'],
      en: ['Instant multiplayer room matchmaking', 'Dual touch joysticks for mobile', 'Custom adorable cat avatars', 'Fast-paced casual arcade battles']
    },
    privacyBadge: { zh: '免安裝 • 瀏覽器即開即玩', en: 'No Install • Play in Browser' }
  },
  {
    id: 'snoozy',
    title: { zh: '舒眠聲 Snoozy - 助眠白噪音', en: 'Snoozy: Sleep Sounds & Relax' },
    category: 'tools',
    categoryName: { zh: '實用工具', en: 'Utilities' },
    badge: { zh: '即時演算法合成', en: 'Procedural Audio DSP' },
    iconText: 'ZZZ',
    iconImage: null,
    iconEmoji: '🌙',
    previewImage: 'assets/images/snoozy.png',
    gradient: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 50%, #00FFA3 100%)',
    url: 'https://aiohlala.github.io/goodsound-site/',
    status: 'online',
    statusText: { zh: '線上官網', en: 'Live Site' },
    statusClass: 'status-online',
    actionText: { zh: '開啟官方網站', en: 'Visit Website' },
    shortDesc: {
      zh: '純淨大自然原聲、演算法白噪音與微型 Lofi 旋律，守護深層好眠。',
      en: 'Pure nature soundscapes, algorithmic white noise & subtle lofi melodies for deep sleep.'
    },
    longDesc: {
      zh: '專為睡眠與深度專注打造的聲學音訊應用。原生演算法即時生成白噪音、粉紅噪音與棕色噪音，徹底告別傳統短音檔重複循環所帶來的聽覺疲勞；收錄純淨大自然雨聲、森林風聲、海浪與篝火柴火聲，並內建最後 30 秒平滑淡出定時器與動態夜鐘。100% 零廣告純淨架構，支援 Solana Seeker 生態系與 Web3 / 咖啡打賞贊助。',
      en: 'Acoustic audio application crafted for deep sleep and restorative rest. Generates continuous procedural white, pink, and brown noise via real-time DSP to prevent repetitive loop fatigue. Blends pure high-fidelity rainfall, forest wind, ocean waves, crackling campfires, and subtle Lo-Fi melodies with an exponential 30s fadeout timer. 100% ad-free on Solana Seeker with Web3 & coffee tip support.'
    },
    techStack: ['Kotlin & Jetpack Compose', 'Real-time Audio DSP', 'Solana Mobile Stack (MWA 2.0)', 'Offline First Architecture'],
    highlights: {
      zh: ['即時演算法白噪音（無重複感）', '真實採集大自然環境音混音器', '最後 30 秒智慧平滑淡出定時器', 'Solana 生態系 100% 零廣告純淨體驗'],
      en: ['Real-time procedural noise DSP (zero loops)', 'Multi-track natural ambience mixer', '30s exponential fadeout sleep timer', '100% ad-free for Solana dApp ecosystem']
    },
    privacyBadge: { zh: '100% 本地音訊運算 • 零追蹤', en: '100% On-device DSP • Zero Tracking' }
  },
  {
    id: 'pdf-unlocker',
    title: { zh: 'PDF解鎖助手', en: 'PDF Unlocker' },
    category: 'tools',
    categoryName: { zh: '實用工具', en: 'Utilities' },
    badge: { zh: '100% 離線隱私 • 4MB', en: '100% Offline • 4MB Lean' },
    iconText: 'PDF',
    iconImage: 'assets/images/pdf-unlocker-icon.png',
    iconEmoji: '🔓',
    previewImage: 'assets/images/pdf-unlocker.png',
    gradient: 'linear-gradient(135deg, #7BA893 0%, #3B82F6 100%)',
    url: 'papermint/',
    status: 'online',
    statusText: { zh: 'Android 原生 App', en: 'Android Native' },
    statusClass: 'status-online',
    actionText: { zh: '專案與下載', en: 'Download APK' },
    shortDesc: {
      zh: '輸入密碼一鍵永久解除保護，100% 離線運算絕不上傳伺服器。',
      en: 'One-tap permanent PDF password removal. 100% on-device & privacy-first.'
    },
    longDesc: {
      zh: '專為保護個人與商業機密文件隱私打造的原生 Android PDF 密碼安全清除工具。針對電子帳單、薪資單或合約等每次開啟皆需繁瑣輸入密碼的文件，只要輸入一次正確密碼即可永久解鎖，生成無密碼乾淨版本方便歸檔與列印。採用 iText 7 核心進行 100% 離線處理，完全不需要網路權限，不收集任何個人文件或密碼。極致優化僅 4MB，支援 10 國語系與 Material 3 莫蘭迪清新美學。',
      en: 'A privacy-first native Android utility designed to permanently strip password protection from known-password PDFs (e.g. bank statements, payslips, invoices). Decrypt once and save a clean, password-free copy for seamless printing, archiving, and sharing. Powered by an optimized offline iText 7 engine running strictly on-device with zero network transmission. Ultra-lightweight at just 4MB with full 10-language localization and a soothing Morandi-mint Material 3 UI.'
    },
    techStack: ['Android Jetpack Compose', 'iText 7 Offline Engine', 'Material 3 & Coroutines', '10-Language i18n'],
    highlights: {
      zh: ['輸入一次密碼即可永久解鎖歸檔', '100% 離線本機運算，絕不上傳檔案', '極致輕量僅 4MB，秒開不佔手機空間', '內建 10 國語系與莫蘭迪優雅設計'],
      en: ['One-tap permanent password removal', '100% strictly offline, zero data upload', 'Ultra-lean 4MB footprint, instant launch', 'Full 10-language support & Morandi UI']
    },
    privacyBadge: { zh: '100% 離線本機處理 • 零數據上傳', en: '100% On-Device • Zero Cloud Upload' }
  },
  {
    id: 'mine',
    title: { zh: 'MINE 檔案管理程式', en: 'MINE File Manager' },
    category: 'tools',
    categoryName: { zh: '實用工具', en: 'Utilities' },
    badge: { zh: '多視窗手勢 • 內建修圖剪輯', en: 'Multi-Window • Crop & Trim' },
    iconText: 'MINE',
    iconImage: 'assets/images/mine-icon.png',
    iconEmoji: '🗂️',
    previewImage: 'assets/images/mine.png',
    gradient: 'linear-gradient(135deg, #0284C7 0%, #06B6D4 100%)',
    url: 'https://mine-x.pages.dev/',
    status: 'online',
    statusText: { zh: '官網發布中', en: 'Live Showcase' },
    statusClass: 'status-online',
    actionText: { zh: '前往官網與下載', en: 'Visit Website & Download' },
    shortDesc: {
      zh: '僅約 3.2～3.4 MB 的純 Rust 新世代多視窗檔案總管。支援超多視窗自由排列、滑鼠右鍵手勢、預覽區即時圖片裁切／塗抹抹除／克隆圖章、HEIC 批次轉檔及影片快速剪輯與 A-B 循環。',
      en: 'Ultra-lightweight (~3.2–3.4 MB) pure-Rust multi-window file explorer with right-click gestures, live preview image crop/inpaint/clone stamp, batch HEIC conversion, and lossless video trim & A-B loop.'
    },
    longDesc: {
      zh: '以現代純 Rust 記憶體安全架構與 GPU 硬體加速渲染打造的新世代全能檔案管理與輕量多媒體工作台，單一綠色免安裝程式僅約 3.2～3.4 MB。支援無限制開啟子視窗，一鍵切換左右並排、上下並排、智慧網格、重疊層疊與自由拖放八方向縮放，搭配可自訂的滑鼠右鍵手勢軌跡、滾輪瞬跳首尾與跨視窗拖曳搬移，多資料夾同步整理效率倍增。右側預覽窗格更直接整合實用的即時編修能力：看圖時可進行互動式裁切（多比例預設）、塗抹標記智慧抹除（Telea 演算法）與柔邊克隆圖章修補，另存前還可自由調整 JPG 壓縮率與尺寸縮放比例；同時支援 iPhone HEIC 零卡頓預覽及單選／批次轉存 JPG/PNG。預覽影片時則會自動顯示原始解析度，並提供重複播放、A-B 區間循環、無損快速秒剪（亦支援精準重編）以及一鍵另存目前影格。完整適配 Windows 10/11（含手機 USB MTP 直連與原生「打開檔案的應用程式」選單）、macOS (Apple Silicon) 與 Linux。',
      en: 'A next-generation all-in-one multi-window file explorer and lightweight media workbench built in pure Rust with GPU acceleration in a tiny ~3.2–3.4 MB portable footprint. Open unlimited child windows with instant Side-by-Side, Stacked, Smart Grid, Cascade, and Free Drag/8-way resize layouts, paired with customizable right-click mouse gestures and cross-pane drag-and-drop. Its built-in sandboxed Preview Pane goes far beyond browsing: interactively crop images with aspect presets, remove watermarks or blemishes via Brush Mask Telea inpainting and feathered Clone Stamp, configure JPEG quality and resize scale before saving, and batch-convert Apple HEIC/HEIF photos to JPG or PNG. For video assets, MINE displays original resolution and offers native hardware playback, full Loop / A-B segment repeat, instant lossless clip trimming (or accurate re-encode), and one-click Save Current Frame snapshots. Fully native across Windows 10/11 (including USB MTP phone browsing & native Open With menus), macOS Apple Silicon, and Linux.'
    },
    techStack: ['Rust 2021 (~3.4MB)', 'Unlimited MDI & Gestures', 'Inpaint & Clone Stamp', 'Image Crop & HEIC Batch', 'Video Trim & A-B Loop', 'Win / macOS / Linux'],
    highlights: {
      zh: [
        '超多視窗自由排列（並排／網格／層疊／自由縮放）＋可自訂滑鼠手勢',
        '預覽窗格即時圖片裁切、塗抹標記智慧抹除、克隆圖章與壓縮／縮放存檔',
        'iPhone HEIC 縮圖預覽＋右鍵單選／批次轉存 JPG／高壓縮 PNG',
        '影片預覽顯示原始解析度、重複／A-B 循環、秒級無損剪輯與另存影格',
        '多核心平行檢索（支援內文搜尋）＋ Windows 手機 USB (MTP)／SMB 整合',
        '約 3.2～3.4 MB 綠色免安裝，支援 Windows 10/11、macOS 與 Linux'
      ],
      en: [
        'Unlimited multi-window layouts (Tile/Grid/Cascade/Free) & mouse gestures',
        'Preview image Crop, Brush Inpaint Erase, Clone Stamp & Quality/Scale export',
        'Native HEIC preview & right-click single/batch convert to JPG/PNG',
        'Video native resolution, Loop / A-B repeat, lossless clip trim & Save Frame',
        'Multi-core search + Windows USB phone (MTP) & SMB network share integration',
        '~3.2–3.4 MB zero-bloat portable binary for Windows, macOS & Linux'
      ]
    },
    privacyBadge: { zh: '100% 本機離線運算與檔案管理 • 零外部雲端傳輸', en: '100% Offline On-Device Processing • Zero Cloud Upload' }
  },
  {
    id: 'cyberzero',
    title: { zh: 'CyberZero 輕量辦公文件器', en: 'CyberZero Office & PDF Suite' },
    category: 'tools',
    categoryName: { zh: '實用工具', en: 'Utilities' },
    badge: { zh: '免付費 Office • 多分頁並排', en: 'Zero Paywall • Split View' },
    iconText: 'CZ',
    iconImage: 'assets/images/cyberzero-icon.png',
    iconEmoji: '⚡',
    previewImage: 'assets/images/cyberzero.png',
    gradient: 'linear-gradient(135deg, #00F0FF 0%, #7C3AED 55%, #FF2A85 100%)',
    url: 'https://aiohlala.github.io/CyberZero-Zone/',
    status: 'online',
    statusText: { zh: '官網發布中', en: 'Live Showcase' },
    statusClass: 'status-online',
    actionText: { zh: '前往官網與下載', en: 'Visit Website & Download' },
    shortDesc: {
      zh: '跨 Windows 與 macOS 的超輕量綠色免安裝程式。免買付費 Office，輕鬆開啟與編修 Word、Excel、PowerPoint 與 PDF，支援 PDF 解除密碼另存、精準簽名與多重畫面並排顯示。',
      en: 'Ultra-lightweight portable viewer & editor for Windows and macOS. Open and edit Word, Excel, PowerPoint, and PDF without paid Office, with PDF password removal, precision signing, and split view.'
    },
    longDesc: {
      zh: '專為沒安裝付費版 Office 的電腦打造，設為預設開啟程式後，雙擊文件就能秒開閱讀與修改，徹底告別惱人的 Office 付費彈窗！單一軟體即可同時處理 Word、Excel、PowerPoint 與 PDF 四大常用檔案，支援直接編輯文字與表格、公式自動計算、免印表機一鍵匯出 PDF、在 PDF 上精準點選位置放上手寫簽名或印章，以及開啟加密 PDF 後一鍵「解除密碼並另存無密碼版」方便日後歸檔。更內建獨立多分頁與「左右並排 / 上下並排 / 四格網格」分割畫面，讓您一邊看合約一邊核對報表。體積僅約 3 MB、免安裝拷貝到隨身碟即可使用，並提供經典、夜幕藍、賽博龐克三種介面風格自由切換，支援 Windows 10/11 與 macOS。',
      en: 'Built for computers without paid Microsoft Office—set it as your default viewer to open and edit documents instantly with zero paywall popups. Handles Word, Excel, PowerPoint, and PDF all in one lightweight (~3 MB) portable app. Edit documents and spreadsheets with automatic formula calculation, export directly to PDF, place handwritten signatures or stamps precisely anywhere on a PDF, and unlock password-protected PDFs to save clean password-free copies. Includes multi-tab browsing and side-by-side / vertical / 4-way split-screen views, plus Classic, Midnight Blue, and Cyberpunk themes across Windows 10/11 and macOS.'
    },
    techStack: ['Windows 10/11', 'macOS', '綠色免安裝', 'Word / Excel / PPT / PDF', '多重畫面並排', 'PDF 簽名與去密碼'],
    highlights: {
      zh: [
        '開啟並編修 Word、Excel、PowerPoint 與 PDF 檔案',
        '開啟加密 PDF 自動詢問密碼，支援一鍵解除密碼另存無密碼版',
        'PDF 精準點選位置手寫簽名、蓋章與一鍵轉檔',
        '獨立多分頁與左右／上下／四格多重畫面並排顯示',
        '免安裝綠色輕量版（約 3 MB），支援 Windows 與 macOS',
        '內建經典、夜幕藍、賽博龐克三種介面主題切換'
      ],
      en: [
        'Open & edit Word, Excel, PowerPoint, and PDF files',
        'Unlock encrypted PDFs & save clean password-free copies',
        'Precision PDF signature placement, stamps & conversion',
        'Multi-tab workspace with side-by-side & 4-way split view',
        'Ultra-lightweight portable (~3 MB) for Windows & macOS',
        'Switchable Classic, Midnight Blue, and Cyberpunk themes'
      ]
    },
    privacyBadge: { zh: '100% 離線本機運作 • 零付費蓋板與廣告', en: '100% Offline • Zero Paywall & Ads' }
  },
  {
    id: 'sidescreen',
    title: { zh: 'SideScreen 0.96" USB 副屏', en: 'SideScreen 0.96" USB Display' },
    category: 'tools',
    categoryName: { zh: '實用工具', en: 'Utilities' },
    badge: { zh: '零原廠程式 • Win/macOS/Android', en: 'Zero OEM Binary • Win/macOS/Android' },
    iconText: '0.96',
    iconImage: 'assets/images/sidescreen-icon.png',
    iconEmoji: '🖥️',
    previewImage: 'assets/images/sidescreen.jpg',
    gradient: 'linear-gradient(135deg, #56B4FF 0%, #8B7CFF 55%, #42C6A0 100%)',
    url: 'https://aiohlala.github.io/SideScreen/',
    status: 'online',
    statusText: { zh: '官網發布中', en: 'Live Showcase' },
    statusClass: 'status-online',
    actionText: { zh: '前往官網與下載', en: 'Visit Website & Download' },
    shortDesc: {
      zh: '專為 0.96 吋 USB 彩色副屏打造的日系果凍風控制台。零原廠執行檔、僅寫入螢幕 GRAM，支援效能監控、台日美股/幣價 K 線、動態氛圍與電子相簿。',
      en: 'Japanese jelly-style controller for 0.96" USB color mini displays. Zero vendor binaries, volatile GRAM-only rendering, live stock/crypto K-lines, system telemetry & photo albums.'
    },
    longDesc: {
      zh: '完全以本機 Python 透過標準 USB CDC 序列埠直接驅動 WCH CH32x035 (1A86:FE0C) 0.96 吋彩色副屏，徹底棄用來源不明的原廠程式，且絕不寫入板載 SPI Flash。內建性能監控、台日美股與加密貨幣即時 K 線、動態氛圍小夜燈、GIF/影片電子相簿、4 種桌面時鐘與閃爍鬧鐘等六大模式，完整支援 Windows 與 macOS（含 AppleUSBCDC 60-byte 封包對齊與硬體觸控切頁旋轉）。',
      en: 'Pure local Python controller for WCH CH32x035 (1A86:FE0C) 0.96-inch USB color displays—zero vendor binaries and never touches onboard SPI Flash. Features 6 landscape/portrait modes: System Monitor, Stock & Crypto K-Lines (TW/JP/US/Binance), Dynamic Ambient & Night Lights, Photo/GIF/Video Album, 4 Clock Themes, and Flashing Alarms across Windows and macOS with capacitive touch controls.'
    },
    techStack: ['Windows 10/11', 'macOS', 'Android APK (~173KB)', 'USB CDC GRAM', 'K-Line & Telemetry', 'ADC 觸控感應'],
    highlights: {
      zh: [
        '零原廠執行檔，純本機 Python 安全控制，絕不寫入 SPI Flash',
        '六大模式完整支援 160×80 橫向與 80×160 直立雙版面',
        '台股 (.TW)、日股 (.T)、美股與加密貨幣 8 週期即時 K 線圖',
        '匯入 GIF / MP4 / MOV 保留原始比例，自由切換滿版與原比例',
        '支援硬體右側觸控感應：輕觸切頁、雙擊上頁、長按旋轉方向',
        '完整適配 Windows 免安裝版與 macOS Apple Silicon / Intel'
      ],
      en: [
        'Zero OEM binaries — pure local Python, volatile GRAM-only writes',
        '6 modes supporting both 160×80 landscape and 80×160 portrait layouts',
        'Live TW / JP / US stock & Binance crypto K-line charts (8 timeframes)',
        'Import photos, GIFs & videos preserving original aspect ratio',
        'Capacitive bezel touch: tap next, double-tap prev, long-press rotate',
        'Full support for Windows portable bundle and macOS (Apple Silicon / Intel)'
      ]
    },
    privacyBadge: { zh: '零原廠執行檔 • 僅寫入揮發性 GRAM', en: 'Zero OEM Binary • Volatile GRAM Only' }
  },
  {
    id: 'aero-valkyrie',
    title: { zh: '蒼穹之翼 Aero Valkyrie', en: 'Aero Valkyrie' },
    category: 'games',
    categoryName: { zh: '遊戲娛樂', en: 'Games' },
    badge: { zh: '直向彈幕射擊 • 多架戰機與駕駛員', en: 'Vertical Shmup • Multiple Fighters & Pilots' },
    iconText: 'AERO',
    iconImage: 'assets/images/aero-valkyrie-icon.png',
    iconEmoji: '✈️',
    previewImage: 'assets/images/aero-valkyrie.jpg',
    gradient: 'linear-gradient(135deg, #0EA5E9 0%, #6366F1 55%, #F43F5E 100%)',
    url: 'https://aero-valkyrie.pages.dev/',
    status: 'online',
    statusText: { zh: '已上線', en: 'Live Web' },
    statusClass: 'status-online',
    actionText: { zh: '立即出擊遊玩', en: 'Play Now' },
    shortDesc: {
      zh: '致敬經典街機的純靜態直向彈幕空戰遊戲！支援子彈時間、專屬大招、多架戰機與多重關卡挑戰。',
      en: 'Arcade-inspired vertical bullet-hell shooter in pure HTML5 Canvas with bullet time, ultimates, multiple fighters, and multi-stage challenges.'
    },
    longDesc: {
      zh: '致敬經典街機射擊體驗的純靜態輕量直向彈幕空戰遊戲（HTML5 Canvas + Web Audio 街機 FM 音效 + 輕量 WebP 美術資產）。提供多種難度與 EX 高難度輪次挑戰，搭載多位風格各異的專屬戰機與駕駛員，支援擦彈充能子彈時間、雙擊或快捷鍵發動華麗大招、機庫永久強化與眾多駕駛員休假福利圖鑑，瀏覽器即開即玩！',
      en: 'Lightweight vertical bullet-hell arcade shooter built with HTML5 Canvas, Web Audio FM synth SFX, and optimized WebP art. Features multiple difficulty modes and EX loop challenges, a roster of distinct fighters & pilots, graze-charged bullet time, signature ultimates, permanent hangar upgrades, and a rich collection of unlockable pilot vacation CGs—instant play in any browser.'
    },
    techStack: ['HTML5 2D Canvas', 'Web Audio FM Synth', 'Cloudflare Pages', 'Zero Build Vanilla JS'],
    highlights: {
      zh: [
        '多架專屬戰機 × 駕駛員與華麗大招',
        '多重主題關卡 BOSS 與 EX 輪次挑戰',
        '擦彈（Graze）回充子彈時間與機庫永久強化',
        '眾多駕駛員休假福利圖鑑與跨平台直覺操作'
      ],
      en: [
        'Multiple unique fighters & pilots with signature ultimates',
        'Multi-stage themed bosses & EX loop challenges',
        'Graze-charged bullet time & permanent hangar upgrades',
        'Rich unlockable pilot vacation CGs & cross-platform controls'
      ]
    },
    privacyBadge: { zh: '免安裝 • 瀏覽器即開即玩', en: 'No Install • Play in Browser' }
  },
  {
    id: 'live-studio',
    title: { zh: 'Live Studio', en: '2D3D Live Studio' },
    category: 'ai',
    categoryName: { zh: 'AI & 影像', en: 'AI & Imaging' },
    badge: { zh: 'Live2D • MMD 3D • 桌面小程式', en: 'Live2D • MMD 3D • Desktop Pet' },
    iconText: '2D3D',
    iconImage: 'assets/images/live-studio-icon.png',
    iconEmoji: '✨',
    previewImage: 'assets/images/live-studio.jpg',
    gradient: 'linear-gradient(135deg, #8B5CF6 0%, #38BDF8 55%, #F472B6 100%)',
    url: 'https://2d3dmodel.pages.dev/',
    status: 'online',
    statusText: { zh: '專案官網', en: 'Live Showcase' },
    statusClass: 'status-online',
    actionText: { zh: '前往專案官網', en: 'Visit Website' },
    shortDesc: {
      zh: '把平面角色做成類 Live2D 動態、支援分層 PSD、離線語音嘴型同步、MMD 3D 劇院與 2D 轉 3D 工作流，並一鍵常駐成透明點擊穿透的桌面小程式。',
      en: 'Turn 2D character art into Live2D-style animation, layered PSD, offline lip-sync, MMD 3D theater, 2D-to-3D workflow, and click-through desktop pets.'
    },
    longDesc: {
      zh: '跨平台桌面角色工坊（macOS Apple Silicon / Electron）。匯入單張 PNG／JPG 或分層 PSD，透過 12 點全身錨點、智慧去背編輯器、See-Through AI 23 層 PSD 與離線語音嘴型同步讓角色馬上活起來；內建 MMD 3D 劇院（.pmx／.pmd／.vmd／.glb／.vrm）與 2D → 3D 轉換工坊，可一鍵投放到桌面成為透明背景、點擊穿透的常駐小程式，或匯出 60fps 動畫影片。',
      en: 'Desktop character workshop for macOS (Apple Silicon) built with Electron, React, and Three.js. Import PNG/JPG or layered PSD files with 12-point full-body anchors, fine cutout editor, See-Through AI 23-layer PSD support, and offline voice lip-sync. Includes an MMD 3D Theater (.pmx/.pmd/.vmd/.glb/.vrm), a 2D-to-3D workflow with Google Colab GPU & Blender MMD export, and one-click transparent click-through desktop pets.'
    },
    techStack: ['Electron', 'React', 'Three.js', 'ag-psd (本機)', 'MMD / VMD / PMX', 'Google Colab GPU'],
    highlights: {
      zh: [
        '2D Live 編輯器：12 點全身錨點、眨眼呼吸與物理頭髮飄動',
        '支援 See-Through AI 23 層 PSD 與精細去背編輯器',
        '透明點擊穿透桌面小程式（桌寵模式）與離線語音嘴型同步',
        'MMD 3D 劇院、簡易關鍵影格時間軸與 60fps .webm 錄影匯出',
        '2D → 3D 離線實心建模、Colab GPU 串接與 Blender 轉 .pmx 腳本'
      ],
      en: [
        '2D Live Editor with 12-point anchors, blinking, breathing & hair physics',
        'See-Through AI 23-layer PSD support & fine cutout editor',
        'Transparent click-through desktop pet mode with offline lip-sync',
        'MMD 3D Theater, keyframe timeline & 60fps .webm recording export',
        'Offline 2D-to-3D modeling, Colab GPU integration & Blender .pmx script'
      ]
    },
    privacyBadge: { zh: '核心處理 100% 本機離線 • 素材不上傳', en: '100% Local Offline Core • Zero Upload' }
  }
];

// App State
let currentLang = 'zh';
let currentFilter = 'all';
let searchQuery = '';

// DOM Elements
const swipeDeckEl = document.getElementById('swipeDeck');
const appGridEl = document.getElementById('appGrid');
const showcaseListEl = document.getElementById('showcaseList');
const searchInputEl = document.getElementById('searchInput');
const clearSearchBtn = document.getElementById('clearSearchBtn');
const filterTabs = document.querySelectorAll('.filter-tab');
const appCountBadge = document.getElementById('appCountBadge');
const themeToggleBtn = document.getElementById('themeToggleBtn');
const prevSwipeBtn = document.getElementById('prevSwipeBtn');
const nextSwipeBtn = document.getElementById('nextSwipeBtn');
const edgePrevSwipeBtn = document.getElementById('edgePrevSwipeBtn');
const edgeNextSwipeBtn = document.getElementById('edgeNextSwipeBtn');
const swipeDeckMarkersEl = document.getElementById('swipeDeckMarkers');
const swipeDeckStatusEl = document.getElementById('swipeDeckStatus');
const emptyStateEl = document.getElementById('emptyState');
const langZhBtn = document.getElementById('langZhBtn');
const langEnBtn = document.getElementById('langEnBtn');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  initLanguage();
  initTheme();
  updateStaticTexts();
  renderAll();
  setupEventListeners();
  setupSwipeControls();
  setupPWA();
});

// Language Management
function initLanguage() {
  const savedLang = localStorage.getItem('ohlala_lang');
  if (savedLang === 'en' || savedLang === 'zh') {
    currentLang = savedLang;
  } else {
    currentLang = 'zh'; // Default Chinese
  }
  updateLangButtons();
}

window.setLanguage = function (lang) {
  if (lang !== 'zh' && lang !== 'en') return;
  currentLang = lang;
  localStorage.setItem('ohlala_lang', lang);
  document.documentElement.setAttribute('lang', lang === 'zh' ? 'zh-TW' : 'en');
  updateLangButtons();
  updateStaticTexts();
  renderAll();
};

function updateLangButtons() {
  if (langZhBtn && langEnBtn) {
    if (currentLang === 'zh') {
      langZhBtn.classList.add('active');
      langEnBtn.classList.remove('active');
    } else {
      langEnBtn.classList.add('active');
      langZhBtn.classList.remove('active');
    }
  }
}

function updateStaticTexts() {
  const t = I18N[currentLang];

  // App count badge
  if (appCountBadge) {
    appCountBadge.textContent = currentLang === 'zh' ? `${APPS_DATA.length} ${t.appCount}` : `${APPS_DATA.length} ${t.appCount}`;
  }

  // Hero Texts
  const heroTitleEl = document.querySelector('.hero-title');
  if (heroTitleEl) {
    heroTitleEl.innerHTML = `${t.heroTitlePrefix}<span class="hero-title-highlight">${t.heroTitleHighlight}</span>。`;
  }

  const heroDescEl = document.querySelector('.hero-desc');
  if (heroDescEl) heroDescEl.textContent = t.heroDesc;

  // Search Placeholder
  if (searchInputEl) {
    searchInputEl.placeholder = t.searchPlaceholder;
  }

  // Filter Tabs
  const filterAll = document.querySelector('[data-filter="all"]');
  const filterAi = document.querySelector('[data-filter="ai"]');
  const filterTools = document.querySelector('[data-filter="tools"]');
  const filterGames = document.querySelector('[data-filter="games"]');
  if (filterAll) filterAll.textContent = t.filterAll;
  if (filterAi) filterAi.textContent = t.filterAi;
  if (filterTools) filterTools.textContent = t.filterTools;
  if (filterGames) filterGames.textContent = t.filterGames;

  // Section Headers
  const swipeDeckSection = document.querySelector('.swipe-deck-section');
  if (swipeDeckSection) {
    const tag = swipeDeckSection.querySelector('.section-tagline');
    const title = swipeDeckSection.querySelector('.section-title');
    const hintText = document.getElementById('swipeHintText');
    if (tag) tag.textContent = t.quickLauncherTag;
    if (title) title.textContent = t.quickLauncherTitle;
    if (hintText) hintText.textContent = t.swipeHint;
  }
  if (prevSwipeBtn) prevSwipeBtn.setAttribute('aria-label', t.prevSlideLabel);
  if (nextSwipeBtn) nextSwipeBtn.setAttribute('aria-label', t.nextSlideLabel);
  if (edgePrevSwipeBtn) edgePrevSwipeBtn.setAttribute('aria-label', t.prevSlideLabel);
  if (edgeNextSwipeBtn) edgeNextSwipeBtn.setAttribute('aria-label', t.nextSlideLabel);

  const appGridSection = document.querySelector('.app-grid-section');
  if (appGridSection) {
    const tag = appGridSection.querySelector('.section-tagline');
    const title = appGridSection.querySelector('.section-title');
    if (tag) tag.textContent = t.allAppsTag;
    if (title) title.textContent = t.allAppsTitle;
  }

  const showcaseSection = document.querySelector('.showcase-section');
  if (showcaseSection) {
    const tag = showcaseSection.querySelector('.section-tagline');
    const title = showcaseSection.querySelector('.section-title');
    if (tag) tag.textContent = t.showcaseTag;
    if (title) title.textContent = t.showcaseTitle;
  }

  // Empty State
  if (emptyStateEl) {
    const title = emptyStateEl.querySelector('.empty-title');
    const desc = emptyStateEl.querySelector('.empty-desc');
    if (title) title.textContent = t.emptyTitle;
    if (desc) desc.textContent = t.emptyDesc;
  }

  // Footer
  const footerContent = document.querySelector('.footer-content');
  if (footerContent) {
    const p1 = footerContent.querySelector('p:first-child');
    const p2 = footerContent.querySelector('.footer-sub');
    if (p1) p1.textContent = t.footerCopyright;
    if (p2) p2.textContent = t.footerSub;
  }

  // PWA Elements
  const pwaInstallText = document.getElementById('pwaInstallText');
  if (pwaInstallText) pwaInstallText.textContent = t.pwaInstallText;

  const pwaPromptTitle = document.getElementById('pwaPromptTitle');
  if (pwaPromptTitle) pwaPromptTitle.textContent = t.pwaPromptTitle;

  const pwaPromptSub = document.getElementById('pwaPromptSub');
  if (pwaPromptSub) pwaPromptSub.textContent = t.pwaPromptSub;

  const pwaPromptInstallBtn = document.getElementById('pwaPromptInstallBtn');
  if (pwaPromptInstallBtn) pwaPromptInstallBtn.textContent = t.pwaPromptInstallBtn;

  const iosModalTitle = document.getElementById('iosModalTitle');
  if (iosModalTitle) iosModalTitle.textContent = t.iosModalTitle;

  const iosModalDesc = document.getElementById('iosModalDesc');
  if (iosModalDesc) iosModalDesc.textContent = t.iosModalDesc;

  const iosStep1 = document.getElementById('iosStep1');
  if (iosStep1) {
    iosStep1.innerHTML = `${t.iosStep1} <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: -3px; display: inline;"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"></path><polyline points="16 6 12 2 8 6"></polyline><line x1="12" y1="2" x2="12" y2="15"></line></svg>`;
  }

  const iosStep2 = document.getElementById('iosStep2');
  if (iosStep2) iosStep2.textContent = t.iosStep2;

  const iosStep3 = document.getElementById('iosStep3');
  if (iosStep3) iosStep3.textContent = t.iosStep3;

  const iosModalCloseBtn = document.getElementById('iosModalCloseBtn');
  if (iosModalCloseBtn) iosModalCloseBtn.textContent = t.iosModalClose;
}

function initTheme() {
  const savedTheme = localStorage.getItem('ohlala_theme');
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;

  if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
    document.documentElement.setAttribute('data-theme', 'dark');
  } else {
    document.documentElement.setAttribute('data-theme', 'light');
  }
}

function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute('data-theme');
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', newTheme);
  localStorage.setItem('ohlala_theme', newTheme);
}

function getFilteredApps() {
  return APPS_DATA.filter(app => {
    const matchesFilter = currentFilter === 'all' || app.category === currentFilter;
    const query = searchQuery.trim().toLowerCase();
    if (!query) return matchesFilter;

    const titleStr = (app.title[currentLang] || '').toLowerCase();
    const descStr = (app.shortDesc[currentLang] || '').toLowerCase();
    const badgeStr = (app.badge[currentLang] || '').toLowerCase();
    const techStr = app.techStack.join(' ').toLowerCase();

    return matchesFilter && (
      titleStr.includes(query) ||
      descStr.includes(query) ||
      badgeStr.includes(query) ||
      techStr.includes(query)
    );
  });
}

function renderAll() {
  const filtered = getFilteredApps();

  if (filtered.length === 0) {
    if (emptyStateEl) emptyStateEl.style.display = 'block';
    if (swipeDeckEl) swipeDeckEl.style.display = 'none';
    if (swipeDeckMarkersEl) swipeDeckMarkersEl.innerHTML = '';
    if (appGridEl) appGridEl.innerHTML = '';
    if (showcaseListEl) showcaseListEl.innerHTML = '';
    updateCarouselNavState();
    return;
  }

  if (emptyStateEl) emptyStateEl.style.display = 'none';
  if (swipeDeckEl) swipeDeckEl.style.display = 'flex';

  renderSwipeDeck(filtered);
  renderAppGrid(filtered);
  renderShowcase(filtered);
}

// 1. Render Swipe Deck (Horizontal Carousel for Mobile & Fast Launcher)
function renderSwipeDeck(apps) {
  if (!swipeDeckEl) return;
  const t = I18N[currentLang];
  const total = apps.length;

  swipeDeckEl.innerHTML = apps.map((app, idx) => {
    const isExternal = Boolean(app.url);
    const linkAttr = isExternal
      ? `href="${app.url}" target="_blank" rel="noopener noreferrer" draggable="false"`
      : `href="javascript:void(0)" class="disabled-link" draggable="false"`;

    const iconContent = app.iconImage
      ? `<img src="${app.iconImage}" alt="${app.title[currentLang]} icon" class="swipe-icon-img" draggable="false" />`
      : `<span class="swipe-icon-emoji">${app.iconEmoji || app.iconText}</span>`;

    return `
      <div class="swipe-card" role="group" aria-roledescription="slide" aria-label="${t.slidePosition(idx + 1, total)}" style="--card-gradient: ${app.gradient};" data-id="${app.id}" data-slide-index="${idx}">
        <div class="swipe-card-top">
          <div class="swipe-icon-wrap" style="background: ${app.gradient};">
            ${iconContent}
          </div>
          <span class="status-pill ${app.statusClass}">
            <span class="status-dot"></span>
            ${app.statusText[currentLang]}
          </span>
        </div>
        <div class="swipe-card-body">
          <span class="swipe-badge">${app.badge[currentLang]}</span>
          <h3 class="swipe-title">${app.title[currentLang]}</h3>
          <p class="swipe-desc">${app.shortDesc[currentLang]}</p>
        </div>
        <div class="swipe-card-action">
          <a ${linkAttr} class="swipe-btn ${app.url ? 'btn-primary' : 'btn-soon'}">
            <span>${app.actionText[currentLang]}</span>
            <svg class="btn-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <line x1="7" y1="17" x2="17" y2="7"></line>
              <polyline points="7 7 17 7 17 17"></polyline>
            </svg>
          </a>
          <button type="button" class="swipe-detail-btn" onclick="scrollToShowcase('${app.id}')" title="${t.detailsBtn}">
            ${t.detailsBtn}
          </button>
        </div>
      </div>
    `;
  }).join('');

  // Render Pagination Markers
  if (swipeDeckMarkersEl) {
    if (total <= 1) {
      swipeDeckMarkersEl.innerHTML = '';
      swipeDeckMarkersEl.style.display = 'none';
    } else {
      swipeDeckMarkersEl.style.display = 'flex';
      swipeDeckMarkersEl.innerHTML = apps.map((app, idx) => `
        <button type="button" class="carousel-marker-btn" data-slide-index="${idx}" aria-label="${t.markerGoTo(idx + 1, app.title[currentLang])}"${idx === 0 ? ' aria-current="true"' : ''}>
          <span class="carousel-marker-dot"></span>
        </button>
      `).join('');
    }
  }

  // Reset scroll & sync state after re-render
  swipeDeckEl.scrollLeft = 0;
  swipeCarouselState.pendingIndex = null;
  swipeCarouselState.activeIndex = 0;
  swipeCarouselState.settledIndex = 0;
  if (swipeDeckStatusEl) swipeDeckStatusEl.textContent = '';

  setupScrollFadeFallback();
  requestAnimationFrame(() => updateCarouselNavState());
}

// 2. Render Compact App Grid (Overview Matrix)
function renderAppGrid(apps) {
  if (!appGridEl) return;
  appGridEl.innerHTML = apps.map(app => {
    const isExternal = Boolean(app.url);
    const linkAttr = isExternal
      ? `href="${app.url}" target="_blank" rel="noopener noreferrer"`
      : `href="javascript:void(0)" class="disabled-link"`;

    const iconContent = app.iconImage
      ? `<img src="${app.iconImage}" alt="${app.title[currentLang]} icon" class="grid-icon-img" />`
      : `<span class="grid-icon-emoji">${app.iconEmoji || app.iconText}</span>`;

    return `
      <div class="grid-card" data-id="${app.id}">
        <a ${linkAttr} class="grid-card-inner">
          <div class="grid-icon-box" style="background: ${app.gradient};">
            ${iconContent}
          </div>
          <div class="grid-card-info">
            <div class="grid-card-head">
              <h4 class="grid-card-title">${app.title[currentLang]}</h4>
              <span class="status-pill-mini ${app.statusClass}"></span>
            </div>
            <p class="grid-card-desc">${app.shortDesc[currentLang]}</p>
            <div class="grid-card-meta">
              <span class="grid-tag">${app.badge[currentLang]}</span>
              <span class="grid-category">${app.categoryName[currentLang]}</span>
            </div>
          </div>
        </a>
      </div>
    `;
  }).join('');
}

// 3. Render Detailed Showcase Section
function renderShowcase(apps) {
  if (!showcaseListEl) return;
  const t = I18N[currentLang];

  showcaseListEl.innerHTML = apps.map(app => {
    const isExternal = Boolean(app.url);
    const linkAttr = isExternal
      ? `href="${app.url}" target="_blank" rel="noopener noreferrer"`
      : `href="javascript:void(0)" class="disabled-link"`;

    const techBadges = app.techStack.map(tech => `<span class="tech-pill">${tech}</span>`).join('');
    const highlightItems = app.highlights[currentLang].map(item => `
      <li class="highlight-item">
        <svg class="check-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
        <span>${item}</span>
      </li>
    `).join('');

    return `
      <article class="showcase-card" id="showcase-${app.id}">
        <div class="showcase-preview-col">
          <div class="showcase-img-container">
            <img src="${app.previewImage}" alt="${app.title[currentLang]} preview" class="showcase-img" loading="lazy" />
            <div class="showcase-overlay-badge">${app.privacyBadge[currentLang]}</div>
          </div>
        </div>
        <div class="showcase-info-col">
          <div class="showcase-header">
            <div class="showcase-title-row">
              <span class="category-pill">${app.categoryName[currentLang]}</span>
              <span class="status-pill ${app.statusClass}">
                <span class="status-dot"></span>
                ${app.statusText[currentLang]}
              </span>
            </div>
            <h3 class="showcase-title">${app.title[currentLang]}</h3>
            <span class="showcase-en-title">${currentLang === 'zh' ? app.title.en : app.title.zh}</span>
          </div>

          <p class="showcase-desc">${app.longDesc[currentLang]}</p>

          <div class="showcase-section-block">
            <h5 class="showcase-block-label">${t.featuresLabel}</h5>
            <ul class="highlight-list">
              ${highlightItems}
            </ul>
          </div>

          <div class="showcase-section-block">
            <h5 class="showcase-block-label">${t.techStackLabel}</h5>
            <div class="tech-stack-row">
              ${techBadges}
            </div>
          </div>

          <div class="showcase-action-row">
            <a ${linkAttr} class="showcase-cta-btn ${app.url ? 'btn-primary' : 'btn-soon'}">
              <span>${app.actionText[currentLang]}</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <line x1="7" y1="17" x2="17" y2="7"></line>
                <polyline points="7 7 17 7 17 17"></polyline>
              </svg>
            </a>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

// Event Listeners
function setupEventListeners() {
  // Theme Toggle
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', toggleTheme);
  }

  // Filter Tabs
  filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      filterTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      currentFilter = tab.dataset.filter || 'all';
      renderAll();
    });
  });

  // Search Input
  if (searchInputEl) {
    searchInputEl.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      if (clearSearchBtn) {
        clearSearchBtn.style.display = searchQuery ? 'flex' : 'none';
      }
      renderAll();
    });
  }

  if (clearSearchBtn) {
    clearSearchBtn.addEventListener('click', () => {
      if (searchInputEl) {
        searchInputEl.value = '';
        searchQuery = '';
        clearSearchBtn.style.display = 'none';
        searchInputEl.focus();
        renderAll();
      }
    });
  }
}

// ==========================================================================
// Smooth Horizontal Swipe Carousel Controls (Mouse Drag + Touch + Markers)
// ==========================================================================
const swipeCarouselState = {
  activeIndex: 0,
  settledIndex: 0,
  pendingIndex: null,
  fadeObserver: null
};

function getSwipeCards() {
  return swipeDeckEl ? Array.from(swipeDeckEl.querySelectorAll('.swipe-card')) : [];
}

function getNearestSlideIndex(scrollLeftValue = swipeDeckEl ? swipeDeckEl.scrollLeft : 0) {
  const cards = getSwipeCards();
  if (!cards.length || !swipeDeckEl) return 0;

  const trackStyle = getComputedStyle(swipeDeckEl);
  const padLeft = parseFloat(trackStyle.paddingLeft) || 0;
  const targetStart = scrollLeftValue + padLeft;

  let nearestIdx = 0;
  let minDistance = Infinity;
  cards.forEach((card, idx) => {
    const dist = Math.abs(card.offsetLeft - targetStart);
    if (dist < minDistance) {
      minDistance = dist;
      nearestIdx = idx;
    }
  });
  return nearestIdx;
}

function setActiveMarker(index) {
  if (!swipeDeckMarkersEl) return;
  const markers = swipeDeckMarkersEl.querySelectorAll('.carousel-marker-btn');
  markers.forEach((btn, idx) => {
    if (idx === index) {
      btn.setAttribute('aria-current', 'true');
    } else {
      btn.removeAttribute('aria-current');
    }
  });
  swipeCarouselState.activeIndex = index;
}

function updateCarouselNavState() {
  if (!swipeDeckEl) return;
  const maxScroll = Math.max(0, swipeDeckEl.scrollWidth - swipeDeckEl.clientWidth);
  const hasOverflow = maxScroll > 4;
  const atStart = !hasOverflow || swipeDeckEl.scrollLeft <= 2;
  const atEnd = !hasOverflow || swipeDeckEl.scrollLeft >= maxScroll - 2;

  const prevBtns = [prevSwipeBtn, edgePrevSwipeBtn].filter(Boolean);
  const nextBtns = [nextSwipeBtn, edgeNextSwipeBtn].filter(Boolean);

  // Redirect focus before disabling a focused prev/next button (WCAG focus retention)
  if (atStart && prevSwipeBtn && document.activeElement === prevSwipeBtn && nextSwipeBtn && !atEnd) {
    nextSwipeBtn.focus();
  } else if (atEnd && nextSwipeBtn && document.activeElement === nextSwipeBtn && prevSwipeBtn && !atStart) {
    prevSwipeBtn.focus();
  }

  prevBtns.forEach((btn) => { btn.disabled = atStart; });
  nextBtns.forEach((btn) => { btn.disabled = atEnd; });
}

function scrollToSlide(index, { instant = false } = {}) {
  const cards = getSwipeCards();
  if (!cards.length || !swipeDeckEl) return;

  const clampedIdx = Math.max(0, Math.min(index, cards.length - 1));
  const targetCard = cards[clampedIdx];
  const trackStyle = getComputedStyle(swipeDeckEl);
  const padLeft = parseFloat(trackStyle.paddingLeft) || 0;
  const maxScroll = Math.max(0, swipeDeckEl.scrollWidth - swipeDeckEl.clientWidth);
  const targetLeft = Math.max(0, Math.min(targetCard.offsetLeft - padLeft, maxScroll));

  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const behavior = (instant || prefersReducedMotion) ? 'auto' : 'smooth';

  swipeCarouselState.pendingIndex = clampedIdx;
  setActiveMarker(clampedIdx);
  swipeDeckEl.scrollTo({ left: targetLeft, behavior });
}

function setupScrollFadeFallback() {
  if (!swipeDeckEl) return;
  if (swipeCarouselState.fadeObserver) {
    swipeCarouselState.fadeObserver.disconnect();
    swipeCarouselState.fadeObserver = null;
  }

  // Only needed when CSS scroll-driven animations are unsupported
  if (typeof CSS !== 'undefined' && CSS.supports && CSS.supports('animation-timeline', 'scroll()')) {
    swipeDeckEl.classList.remove('more-start', 'more-end');
    return;
  }

  const first = swipeDeckEl.firstElementChild;
  const last = swipeDeckEl.lastElementChild;
  if (!first || !last || first === last) {
    swipeDeckEl.classList.remove('more-start', 'more-end');
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    for (const { target, intersectionRatio } of entries) {
      if (target === first) {
        swipeDeckEl.classList.toggle('more-start', intersectionRatio < 1);
      }
      if (target === last) {
        swipeDeckEl.classList.toggle('more-end', intersectionRatio < 1);
      }
    }
  }, { root: swipeDeckEl, threshold: 1, rootMargin: '1px' });

  observer.observe(first);
  observer.observe(last);
  swipeCarouselState.fadeObserver = observer;
}

function setupSwipeControls() {
  if (!swipeDeckEl) return;

  const stepSlide = (delta) => {
    const cards = getSwipeCards();
    if (!cards.length) return;
    const baseIdx = swipeCarouselState.pendingIndex !== null
      ? swipeCarouselState.pendingIndex
      : getNearestSlideIndex();
    scrollToSlide(baseIdx + delta);
  };

  if (prevSwipeBtn) prevSwipeBtn.addEventListener('click', () => stepSlide(-1));
  if (nextSwipeBtn) nextSwipeBtn.addEventListener('click', () => stepSlide(1));
  if (edgePrevSwipeBtn) edgePrevSwipeBtn.addEventListener('click', () => stepSlide(-1));
  if (edgeNextSwipeBtn) edgeNextSwipeBtn.addEventListener('click', () => stepSlide(1));

  // Marker button clicks (delegated)
  if (swipeDeckMarkersEl) {
    swipeDeckMarkersEl.addEventListener('click', (e) => {
      const btn = e.target.closest('.carousel-marker-btn');
      if (!btn) return;
      const idx = Number(btn.dataset.slideIndex);
      if (!Number.isNaN(idx)) {
        scrollToSlide(idx);
      }
    });
  }

  // Keyboard navigation when the track itself has focus
  swipeDeckEl.addEventListener('keydown', (e) => {
    if (e.target !== swipeDeckEl) return;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      stepSlide(-1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      stepSlide(1);
    }
  });

  // ------------------------------------------------------------------------
  // Desktop Mouse Drag-to-Scroll (leaves touch/pen to native scroll physics)
  // ------------------------------------------------------------------------
  let isPointerDown = false;
  let isDragging = false;
  let activePointerId = null;
  let startX = 0;
  let startScrollLeft = 0;
  let lastX = 0;
  let lastTime = 0;
  let velocity = 0; // px per ms
  let suppressClickUntil = 0;

  // Prevent native ghost-dragging of links/images inside the carousel
  swipeDeckEl.addEventListener('dragstart', (e) => {
    e.preventDefault();
  });

  swipeDeckEl.addEventListener('pointerdown', (e) => {
    // Only intercept primary mouse button; let touch & pen use native scrolling
    if (e.pointerType !== 'mouse' || e.button !== 0) return;

    isPointerDown = true;
    isDragging = false;
    activePointerId = e.pointerId;
    startX = e.clientX;
    lastX = e.clientX;
    lastTime = performance.now();
    velocity = 0;
    startScrollLeft = swipeDeckEl.scrollLeft;
  });

  swipeDeckEl.addEventListener('pointermove', (e) => {
    if (!isPointerDown || e.pointerId !== activePointerId) return;

    const dx = e.clientX - startX;
    if (!isDragging && Math.abs(dx) > 6) {
      isDragging = true;
      swipeCarouselState.pendingIndex = null;
      swipeDeckEl.classList.add('is-dragging');
      try {
        swipeDeckEl.setPointerCapture(e.pointerId);
      } catch (_) {
        // Ignore if pointer capture is unavailable
      }
    }

    if (!isDragging) return;
    e.preventDefault();

    const now = performance.now();
    const dt = Math.max(now - lastTime, 1);
    const instantVelocity = (e.clientX - lastX) / dt;
    velocity = 0.65 * velocity + 0.35 * instantVelocity;
    lastX = e.clientX;
    lastTime = now;

    swipeDeckEl.scrollLeft = startScrollLeft - dx;
  });

  const endMouseDrag = (e) => {
    if (!isPointerDown || (e && e.pointerId !== activePointerId)) return;
    isPointerDown = false;

    if (isDragging) {
      isDragging = false;
      suppressClickUntil = performance.now() + 260;

      if (activePointerId !== null) {
        try {
          if (swipeDeckEl.hasPointerCapture(activePointerId)) {
            swipeDeckEl.releasePointerCapture(activePointerId);
          }
        } catch (_) {
          // Ignore
        }
      }

      // Compute momentum-assisted target card
      const projectedLeft = swipeDeckEl.scrollLeft - velocity * 140;
      const targetIdx = getNearestSlideIndex(projectedLeft);

      swipeDeckEl.classList.remove('is-dragging');
      scrollToSlide(targetIdx);
    }

    activePointerId = null;
  };

  swipeDeckEl.addEventListener('pointerup', endMouseDrag);
  swipeDeckEl.addEventListener('pointercancel', endMouseDrag);

  // Suppress accidental link/button activation immediately after a mouse drag
  swipeDeckEl.addEventListener('click', (e) => {
    if (performance.now() < suppressClickUntil) {
      e.preventDefault();
      e.stopPropagation();
    }
  }, true);

  // ------------------------------------------------------------------------
  // Live Marker Sync (rAF throttled) & Settled State Updates (scrollend)
  // ------------------------------------------------------------------------
  let scrollRafId = null;
  let scrollEndFallbackTimer = null;
  const supportsScrollEnd = 'onscrollend' in window;

  const handleScrollSettled = () => {
    const cards = getSwipeCards();
    let settledIdx = getNearestSlideIndex();

    if (swipeCarouselState.pendingIndex !== null && cards[swipeCarouselState.pendingIndex]) {
      const trackStyle = getComputedStyle(swipeDeckEl);
      const padLeft = parseFloat(trackStyle.paddingLeft) || 0;
      const maxScroll = Math.max(0, swipeDeckEl.scrollWidth - swipeDeckEl.clientWidth);
      const pendingLeft = Math.max(0, Math.min(cards[swipeCarouselState.pendingIndex].offsetLeft - padLeft, maxScroll));
      if (Math.abs(swipeDeckEl.scrollLeft - pendingLeft) <= 4) {
        settledIdx = swipeCarouselState.pendingIndex;
      }
    }

    swipeCarouselState.pendingIndex = null;

    if (settledIdx !== swipeCarouselState.activeIndex) {
      setActiveMarker(settledIdx);
    }
    updateCarouselNavState();

    if (settledIdx !== swipeCarouselState.settledIndex && cards.length > 0) {
      swipeCarouselState.settledIndex = settledIdx;
      if (swipeDeckStatusEl) {
        swipeDeckStatusEl.textContent = I18N[currentLang].slidePosition(settledIdx + 1, cards.length);
      }
    }
  };

  swipeDeckEl.addEventListener('scroll', () => {
    if (!scrollRafId) {
      scrollRafId = requestAnimationFrame(() => {
        scrollRafId = null;
        if (swipeCarouselState.pendingIndex === null) {
          const nearest = getNearestSlideIndex();
          if (nearest !== swipeCarouselState.activeIndex) {
            setActiveMarker(nearest);
          }
        }
        updateCarouselNavState();
      });
    }

    if (!supportsScrollEnd) {
      clearTimeout(scrollEndFallbackTimer);
      scrollEndFallbackTimer = setTimeout(handleScrollSettled, 140);
    }
  }, { passive: true });

  if (supportsScrollEnd) {
    swipeDeckEl.addEventListener('scrollend', handleScrollSettled);
  }

  window.addEventListener('resize', () => {
    updateCarouselNavState();
  }, { passive: true });
}

// Scroll into Showcase Card from Quick Launch Deck
window.scrollToShowcase = function (id) {
  const target = document.getElementById(`showcase-${id}`);
  if (target) {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    target.classList.add('highlight-target');
    setTimeout(() => {
      target.classList.remove('highlight-target');
    }, 1800);
  }
};

// Progressive Web App (PWA) & Service Worker Registration
let deferredInstallPrompt = null;

function setupPWA() {
  // 1. Register Service Worker for PWA WebAPK installability
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js')
        .then((reg) => {
          console.log('[PWA] Service Worker registered scope:', reg.scope);
        })
        .catch((err) => {
          console.warn('[PWA] Service Worker registration failed:', err);
        });
    });
  }

  const pwaInstallBtn = document.getElementById('pwaInstallBtn');
  const pwaMobilePrompt = document.getElementById('pwaMobilePrompt');
  const pwaPromptInstallBtn = document.getElementById('pwaPromptInstallBtn');
  const pwaPromptCloseBtn = document.getElementById('pwaPromptCloseBtn');
  const iosInstallModal = document.getElementById('iosInstallModal');
  const iosModalCloseBtn = document.getElementById('iosModalCloseBtn');

  // Check if running in standalone mode (already installed as PWA or saved to homescreen)
  const isStandalone = window.matchMedia('(display-mode: standalone)').matches ||
    window.navigator.standalone === true;

  if (isStandalone) {
    if (pwaInstallBtn) pwaInstallBtn.style.display = 'none';
    if (pwaMobilePrompt) pwaMobilePrompt.style.display = 'none';
    return;
  }

  const isIOS = /iphone|ipad|ipod/.test(navigator.userAgent.toLowerCase()) && !window.MSStream;

  // Listen for Chrome / Android beforeinstallprompt
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;

    if (pwaInstallBtn) {
      pwaInstallBtn.style.display = 'inline-flex';
    }

    const dismissed = sessionStorage.getItem('ohlala_pwa_dismissed');
    if (!dismissed && pwaMobilePrompt) {
      pwaMobilePrompt.style.display = 'flex';
    }
  });

  const triggerInstall = async () => {
    if (deferredInstallPrompt) {
      deferredInstallPrompt.prompt();
      const { outcome } = await deferredInstallPrompt.userChoice;
      if (outcome === 'accepted') {
        if (pwaInstallBtn) pwaInstallBtn.style.display = 'none';
        if (pwaMobilePrompt) pwaMobilePrompt.style.display = 'none';
      }
      deferredInstallPrompt = null;
    } else if (isIOS) {
      if (iosInstallModal) iosInstallModal.style.display = 'flex';
    } else {
      // Fallback hint for desktop or unsupported browsers
      alert(currentLang === 'zh'
        ? '請在手機瀏覽器選單點擊「安裝應用程式」或「加到主畫面」即可完成安裝！'
        : 'Please tap "Install app" or "Add to Home Screen" in your browser menu!');
    }
  };

  if (pwaInstallBtn) {
    pwaInstallBtn.addEventListener('click', triggerInstall);
  }
  if (pwaPromptInstallBtn) {
    pwaPromptInstallBtn.addEventListener('click', triggerInstall);
  }

  // Dismiss mobile prompt for session
  if (pwaPromptCloseBtn && pwaMobilePrompt) {
    pwaPromptCloseBtn.addEventListener('click', () => {
      pwaMobilePrompt.style.display = 'none';
      sessionStorage.setItem('ohlala_pwa_dismissed', '1');
    });
  }

  // Close iOS guidance modal
  if (iosModalCloseBtn && iosInstallModal) {
    iosModalCloseBtn.addEventListener('click', () => {
      iosInstallModal.style.display = 'none';
    });
  }
  if (iosInstallModal) {
    iosInstallModal.addEventListener('click', (e) => {
      if (e.target === iosInstallModal) {
        iosInstallModal.style.display = 'none';
      }
    });
  }

  // For iOS Safari users, display install button in header and floating prompt
  if (isIOS && !isStandalone) {
    if (pwaInstallBtn) {
      pwaInstallBtn.style.display = 'inline-flex';
    }
    const dismissed = sessionStorage.getItem('ohlala_pwa_dismissed');
    if (!dismissed && pwaMobilePrompt) {
      pwaMobilePrompt.style.display = 'flex';
    }
  }

  // When installed, hide all prompts
  window.addEventListener('appinstalled', () => {
    console.log('[PWA] Ohlala Apps successfully installed!');
    if (pwaInstallBtn) pwaInstallBtn.style.display = 'none';
    if (pwaMobilePrompt) pwaMobilePrompt.style.display = 'none';
    deferredInstallPrompt = null;
  });
}

