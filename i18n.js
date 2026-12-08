/**
 * ZTimer Universal Multi-Language (i18n) Engine
 * Copyright (C) 2026 ZTimer Contributors
 * License: GNU AGPLv3
 */

const ZTimerLangFlags = {
    zh: '🇹🇼',
    en: '🇺🇸',
    es: '🇪🇸',
    fr: '🇫🇷',
    ko: '🇰🇷',
    ja: '🇯🇵'
};

const ZTimerTranslations = {
    zh: {
        app_title: 'ZTimer',
        app_subtitle: '專業魔術方塊計時系統',
        nav_timer: '計時器',
        nav_guide: '使用指南',
        nav_algorithms: '公式庫',
        nav_stats: '統計分析',
        nav_about: '關於',
        nav_privacy: '隱私權政策',
        nav_terms: '服務條款',
        footer_copyright: '© 2026 ZTimer Contributors. Open Source under GNU AGPLv3. World Cube Association (WCA) compliant standards.',
        
        // Guide Page
        guide_header_subtitle: '使用指南與教學',
        guide_hero_title: '🚀 ZTimer 快速上手與計時操作',
        guide_hero_desc: 'ZTimer 是專為魔術方塊玩家（Speedcubers）打造的專業網頁計時器。不論您是在電腦前使用鍵盤，或是使用手機平板操作，都可以享有零延遲的計時體驗。',
        guide_step1_title: '1. 準備與長按',
        guide_step1_text: '在鍵盤上按住 <kbd class="px-2 py-1 bg-slate-200 rounded font-mono font-bold text-slate-900">空白鍵 (Space)</kbd> 或在行動裝置上長按螢幕。計時器顯示會變為綠色。',
        guide_step2_title: '2. 放開開始計時',
        guide_step2_text: '當計時器提示 Ready 綠燈亮起時，放開按鍵即刻啟動毫秒級精確計時。',
        guide_step3_title: '3. 完成與停止',
        guide_step3_text: '解完魔術方塊後，迅速輕觸任何按鍵或螢幕即可停止計時並自動儲存成績與計算統計。',
        wca_rules_title: '🏆 WCA 15 秒觀察時間規則說明',
        wca_rules_desc: '根據世界魔術方塊協會（WCA）官方競賽規則，選手在正式啟動計時器前有最多 15 秒的觀察時間（Inspection Time）。ZTimer 完整支援此項比賽模式：',
        wca_rule_1_badge: '8 秒 / 12 秒警示',
        wca_rule_1_text: 'WCA 模式下，裁判（計時器）會在 8 秒及 12 秒發出提示音與視覺警示，提醒選手儘速開始。',
        wca_rule_2_badge: '+2 罰時',
        wca_rule_2_text: '觀察時間超過 15 秒但在 17 秒內啟動計時者，最終成績須加上 2 秒罰時（+2）。',
        wca_rule_3_badge: 'DNF 未完成',
        wca_rule_3_text: '觀察時間超過 17 秒仍未啟動計時者，該次成績視為無效（Did Not Finish, DNF）。',
        events_scrambles_title: '🧩 支援項目與官方打亂公式（Scrambles）',
        events_scrambles_desc: 'ZTimer 支援 13 種 WCA 官方比賽項目與多種主題配色，所有打亂均採用標準隨機狀態演算法：',
        faq_title: '❓ 常見問題 FAQ',
        faq_q1: 'Q: 我的成績資料儲存在哪裡？會不會遺失？',
        faq_a1: 'A: ZTimer 採用 100% 本地儲存（HTML5 LocalStorage），您的所有成績紀錄都只保留在您的瀏覽器中，不會上傳任何個人隱私至雲端伺服器。',
        faq_q2: 'Q: 如何在 ZTimer 查看平均成績與趨勢圖表？',
        faq_a2: 'A: 您可以點擊主介面左側導航欄的「統計」、「紀錄」或「圖表」分頁，系統會即時顯示 Ao5、Ao12、Ao50、Ao100 以及歷史最佳成績分佈。',

        // Algorithms Page
        algo_header_subtitle: '魔術方塊公式庫',
        notation_title: '📖 WCA 標準轉動代號（Singmaster Notation）',
        notation_desc: '在閱讀公式與打亂前，請熟記 WCA 官方採用的六面轉動代號。大寫字母代表順時針旋轉 90 度，附帶撇號 \' 代表逆時針旋轉 90 度，附帶 2 代表旋轉 180 度：',
        cfop_overview_title: '⚡ CFOP 4 步速解法總覽',
        cfop_step1_title: '1. Cross (底十字)',
        cfop_step1_desc: '解出底部 4 個稜塊，建立基礎結構 (平均 7 步)。',
        cfop_step2_title: '2. F2L (前兩層)',
        cfop_step2_desc: '同時解出 4 個角塊與邊塊配對，完成前兩層 (41 個情況)。',
        cfop_step3_title: '3. OLL (頂面翻色)',
        cfop_step3_desc: '將頂面顏色全部調整一致 (57 個公式/初階 7 個公式)。',
        cfop_step4_title: '4. PLL (頂層換位)',
        cfop_step4_desc: '還原頂層所有邊塊與角塊位置 (21 個公式)。',
        pll_title: '🔥 常用 Essential PLL 公式精選',
        pll_t_desc: '角塊與邊塊對換 (T 字換位)',
        pll_jb_desc: '相鄰角塊換位 (J 字換位)',
        pll_ua_desc: '三邊塊逆時針換位',
        pll_h_desc: '四邊塊對角互換',

        // Stats Page
        stats_header_subtitle: '統計分析說明',
        trimmed_mean_title: '📊 什麼是去頭尾平均（Trimmed Mean）？',
        trimmed_mean_desc: '在魔術方塊競賽中，為了排除單次失誤（如爆塊、失誤導致的 DNF）或運氣成分過好的幸運單次（POP、Skip），WCA 官方統一採用「去頭尾算術平均」演算法來計算選手表現。',
        ao5_title: '5 次平均規則 (Ao5)',
        ao5_desc: '連續進行 5 次解方塊，去掉單次最快成績與單次最慢成績，將中間 3 次成績加總後除以 3。這是 WCA 官方採用的標準決賽採分方式！',
        ao12_title: '12 次平均規則 (Ao12)',
        ao12_desc: '連續進行 12 次解方塊，去掉最快 1 次與最慢 1 次，取中間 10 次成績之算術平均值。能更穩定反映平時練習的整體水準。',
        metrics_title: '📈 關鍵統計數據指標說明',
        single_metric_title: 'Single (單次最佳)',
        single_metric_desc: '您在目前 Session 中所記錄到的個人最快解出時間。',
        stddev_metric_title: 'Standard Deviation (標準差 σ)',
        stddev_metric_desc: '反映成績的穩定度。標準差越小，代表您的解題節奏越穩定，失誤率越低。',
        ao100_metric_title: 'Ao50 / Ao100 (長效統計)',
        ao100_metric_desc: '大型練習 Session 的指標，分別去掉最高/最低 5% 數據後計算平均，用於長期進步曲線追蹤。',
        go_to_timer_btn: '⏱️ 前往 ZTimer 開始實測統計',

        // About Page
        about_header_subtitle: '關於與開源聲明',
        about_title: '💡 關於 ZTimer 專案',
        about_desc: 'ZTimer 是一個致力於提供極致體驗的魔術方塊速解（Speedcubing）線上計時平台。專為選手、玩家與社群愛好者設計，結合強大的現代網頁技術與細緻的視覺美學。',
        about_feature1_title: '⚡ 100% 離線可用',
        about_feature1_desc: '無須依賴伺服器連線，純前端高效 JavaScript 邏輯，即使離線也能順暢運作。',
        about_feature2_title: '🔒 隱私與安全',
        about_feature2_desc: '無需帳號登入、無追蹤 Cookie，所有練習數據完整保留在使用者個人裝置中。',
        about_feature3_title: '🌐 多語言支援',
        about_feature3_desc: '支援繁體中文、英文、西班牙文、法文、韓文與日文等 6 種語言介面。',
        license_title: '📜 開放原始碼與授權（AGPLv3 License）',
        license_desc: 'ZTimer 是基於 GNU Affero General Public License v3.0 (AGPLv3) 發布的自由開源軟體。我們歡迎社群貢獻程式碼、回報錯誤或提出全新功能需求。',

        // Privacy Page
        privacy_header_subtitle: '隱私權政策',
        privacy_title: '🔒 隱私權政策 (Privacy Policy)',
        privacy_intro: 'ZTimer 非常重視您的個人隱私。本政策說明我們如何處理您在存取與使用 ZTimer 網站時的相關資訊。',
        privacy_s1_title: '1. 資料收集與本地儲存',
        privacy_s1_desc: 'ZTimer 是一個 100% 執行於前端（Client-side）的應用程式。您的所有成績紀錄、偏好設定、主題選擇與語言偏好均僅儲存於您個人瀏覽器的 LocalStorage 中。我們不會建立資料庫收集或上傳您的解題紀錄。',
        privacy_s2_title: '2. Cookie 與追蹤技術',
        privacy_s2_desc: '本網站本身不使用任何第三方廣告追蹤 Cookie 或侵犯隱私的追蹤軟體。',
        privacy_s3_title: '3. 政策修訂',
        privacy_s3_desc: '若本隱私權政策有任何重大修訂，我們將更新本頁面之生效日期與內容。',

        // Terms Page
        terms_header_subtitle: '服務條款',
        terms_title: '📜 服務條款 (Terms of Service)',
        terms_intro: '歡迎使用 ZTimer！在使用本網站之前，請先閱讀以下條款與聲明：',
        terms_s1_title: '1. 免責聲明',
        terms_s1_desc: '本軟體以「現狀 (As-Is)」提供，不提供任何形式之明示或暗示擔保。開發團隊不對因使用本計時器所衍生之資料遺失或相關損失承擔責任。',
        terms_s2_title: '2. 開源許可與版權',
        terms_s2_desc: 'ZTimer 為符合 GNU AGPLv3 授權之自由軟體。您可以自由使用、修改與散布本專案，惟須遵守 AGPLv3 授權條款之相應條文。',

        // Index page SEO text
        seo_section_title: 'ZTimer - 專業網頁版魔術方塊速解計時系統',
        seo_section_desc: 'ZTimer 是專為魔術方塊玩家（Speedcubers）打造的免費線上網頁計時器。支援 3x3x3、2x2x2、4x4x4、5x5x5、6x6x6、7x7x7、Megaminx、Pyraminx、Skewb、Square-1 等所有世界魔術方塊協會（WCA）官方比賽項目。內建官方隨機狀態打亂生成器（Random-State Scrambles）、15 秒 WCA 觀察時間倒數、自動統計（Ao5、Ao12、Ao50、Ao100）、歷史紀錄管理與可視化成績趨勢圖表。',
        seo_link_guide: '📖 完整使用指南與 WCA 規則',
        seo_link_algo: '🧩 CFOP (F2L/OLL/PLL) 公式庫',
        seo_link_stats: '📊 Ao5 / Ao12 統計演算法說明',
        seo_link_about: '💡 關於 ZTimer 與開源授權'
    },
    en: {
        app_title: 'ZTimer',
        app_subtitle: 'Professional Speedcubing Timer System',
        nav_timer: 'Timer',
        nav_guide: 'User Guide',
        nav_algorithms: 'Algorithms',
        nav_stats: 'Statistics',
        nav_about: 'About',
        nav_privacy: 'Privacy Policy',
        nav_terms: 'Terms of Service',
        footer_copyright: '© 2026 ZTimer Contributors. Open Source under GNU AGPLv3. World Cube Association (WCA) compliant standards.',

        // Guide Page
        guide_header_subtitle: 'User Guide & Tutorials',
        guide_hero_title: '🚀 ZTimer Quick Start & Timer Controls',
        guide_hero_desc: 'ZTimer is a professional web timer built for speedcubers. Whether you are on desktop with spacebar or mobile touch, enjoy zero-latency timing.',
        guide_step1_title: '1. Hold Space',
        guide_step1_text: 'Press and hold <kbd class="px-2 py-1 bg-slate-200 rounded font-mono font-bold text-slate-900">Spacebar</kbd> or touch screen until the timer turns green.',
        guide_step2_title: '2. Release to Start',
        guide_step2_text: 'When the Ready green light appears, release key to start precision timer.',
        guide_step3_title: '3. Stop on Finish',
        guide_step3_text: 'Tap any key or touch screen upon completing solve to stop timer and save records.',
        wca_rules_title: '🏆 WCA 15-Second Inspection Rules',
        wca_rules_desc: 'Under official World Cube Association (WCA) competition rules, competitors receive up to 15 seconds of inspection time before starting the solve. ZTimer fully supports WCA mode:',
        wca_rule_1_badge: '8s / 12s Warnings',
        wca_rule_1_text: 'Audio and visual alerts are triggered at 8 seconds and 12 seconds to remind competitors.',
        wca_rule_2_badge: '+2 Penalty',
        wca_rule_2_text: 'Starting between 15s and 17s incurs a +2 second penalty added to the final time.',
        wca_rule_3_badge: 'DNF (Did Not Finish)',
        wca_rule_3_text: 'Starting after 17 seconds results in an official DNF (Did Not Finish).',
        events_scrambles_title: '🧩 Supported Events & Official Scrambles',
        events_scrambles_desc: 'ZTimer supports 13 WCA official competition events using random-state scramble generation algorithms:',
        faq_title: '❓ Frequently Asked Questions (FAQ)',
        faq_q1: 'Q: Where is my timing data stored?',
        faq_a1: 'A: ZTimer uses 100% client-side HTML5 LocalStorage. All your solves remain privately in your browser without cloud uploads.',
        faq_q2: 'Q: How do I view averages and performance charts?',
        faq_a2: 'A: Click Statistics, Records, or Charts in the side navigation panel to view real-time Ao5, Ao12, Ao50, Ao100, and trend analysis.',

        // Algorithms Page
        algo_header_subtitle: 'Cube Algorithm Library',
        notation_title: '📖 WCA Standard Move Notation (Singmaster)',
        notation_desc: 'Master official WCA move notations before learning algorithms. Capital letters denote 90° clockwise turns, prime (\') indicates 90° counter-clockwise, and 2 indicates 180° turns:',
        cfop_overview_title: '⚡ CFOP 4-Step Method Overview',
        cfop_step1_title: '1. Cross',
        cfop_step1_desc: 'Solve 4 bottom edge pieces to form the base cross (~7 moves average).',
        cfop_step2_title: '2. F2L (First 2 Layers)',
        cfop_step2_desc: 'Solve 4 corner-edge pairs simultaneously to complete the first two layers (41 cases).',
        cfop_step3_title: '3. OLL (Orient Last Layer)',
        cfop_step3_desc: 'Orient all top layer stickers to match top color (57 full / 7 2-look cases).',
        cfop_step4_title: '4. PLL (Permute Last Layer)',
        cfop_step4_desc: 'Permute all top layer pieces into solved positions (21 cases).',
        pll_title: '🔥 Essential PLL Algorithms',
        pll_t_desc: 'Corner & edge swap (T Permutation)',
        pll_jb_desc: 'Adjacent corner swap (Jb Permutation)',
        pll_ua_desc: '3-edge counter-clockwise cycle (Ua Permutation)',
        pll_h_desc: 'Opposite edge swap (H Permutation)',

        // Stats Page
        stats_header_subtitle: 'Analytics & Metrics Guide',
        trimmed_mean_title: '📊 What is a Trimmed Mean?',
        trimmed_mean_desc: 'In official WCA speedcubing competitions, to eliminate single bad solves (like pops or DNF) and lucky skips, official scoring uses trimmed arithmetic mean calculation.',
        ao5_title: 'Average of 5 (Ao5)',
        ao5_desc: 'In a group of 5 solves, the fastest and slowest times are removed, and the remaining 3 times are averaged. This is the official WCA competition format!',
        ao12_title: 'Average of 12 (Ao12)',
        ao12_desc: 'In a group of 12 solves, the best and worst times are discarded, and the middle 10 times are averaged to accurately reflect your consistent practice level.',
        metrics_title: '📈 Key Performance Metrics',
        single_metric_title: 'Single Best',
        single_metric_desc: 'Your single fastest solve recorded in the current session.',
        stddev_metric_title: 'Standard Deviation (σ)',
        stddev_metric_desc: 'Measures consistency. Lower standard deviation indicates steady pacing and low error rates.',
        ao100_metric_title: 'Ao50 / Ao100 (Long-Term Stats)',
        ao100_metric_desc: 'Longer session metrics trimming top/bottom 5% outliers for overall progression tracking.',
        go_to_timer_btn: '⏱️ Go to ZTimer to Start Timing',

        // About Page
        about_header_subtitle: 'About & License',
        about_title: '💡 About ZTimer Project',
        about_desc: 'ZTimer is a high-performance, open-source web application designed for speedcubers worldwide. Combining modern web technologies with glassmorphism design.',
        about_feature1_title: '⚡ 100% Offline Capable',
        about_feature1_desc: 'Pure client-side JavaScript execution requiring no server connection once loaded.',
        about_feature2_title: '🔒 Privacy First',
        about_feature2_desc: 'No account needed, zero tracking cookies, 100% local browser storage privacy.',
        about_feature3_title: '🌐 6 Languages Supported',
        about_feature3_desc: 'Full multi-language support for Traditional Chinese, English, Spanish, French, Korean, and Japanese.',
        license_title: '📜 Open Source & AGPLv3 License',
        license_desc: 'ZTimer is free open-source software under GNU AGPLv3. Community contributions and pull requests are warmly welcomed.',

        // Privacy Page
        privacy_header_subtitle: 'Privacy Policy',
        privacy_title: '🔒 Privacy Policy',
        privacy_intro: 'ZTimer values your privacy. This policy outlines how data is handled on our site.',
        privacy_s1_title: '1. Local Storage & Data Collection',
        privacy_s1_desc: 'ZTimer is 100% client-side. All solve records, session times, themes, and language preferences are stored exclusively in your browser\'s LocalStorage. We do not upload your data.',
        privacy_s2_title: '2. Cookies & Analytics',
        privacy_s2_desc: 'We do not use tracking cookies or third-party user profiling software.',
        privacy_s3_title: '3. Policy Amendments',
        privacy_s3_desc: 'Any updates to this policy will be reflected directly on this page with updated modification dates.',

        // Terms Page
        terms_header_subtitle: 'Terms of Service',
        terms_title: '📜 Terms of Service',
        terms_intro: 'Welcome to ZTimer! Please review our standard terms of use below:',
        terms_s1_title: '1. Disclaimer',
        terms_s1_desc: 'This software is provided "As-Is" without warranties of any kind. Developers assume no liability for data loss.',
        terms_s2_title: '2. Open Source Licensing',
        terms_s2_desc: 'ZTimer is licensed under GNU AGPLv3. You may use, inspect, and modify the code subject to AGPLv3 terms.',

        // Index page SEO text
        seo_section_title: 'ZTimer - Professional Web-Based Rubik\'s Cube Speedsolving Timer',
        seo_section_desc: 'ZTimer is a free open-source web timer for speedcubers. Supports 3x3x3, 2x2x2, 4x4x4, 5x5x5, 6x6x6, 7x7x7, Megaminx, Pyraminx, Skewb, and Square-1 WCA events with random-state scrambles, WCA inspection countdown, automated Ao5/Ao12 statistics, and interactive charts.',
        seo_link_guide: '📖 User Guide & WCA Rules',
        seo_link_algo: '🧩 CFOP (F2L/OLL/PLL) Algorithms',
        seo_link_stats: '📊 Ao5 / Ao12 Analytics Guide',
        seo_link_about: '💡 About ZTimer & Open Source'
    },
    es: {
        app_title: 'ZTimer',
        app_subtitle: 'Sistema Profesional de Cronómetro para Speedcubing',
        nav_timer: 'Cronómetro',
        nav_guide: 'Guía de Usuario',
        nav_algorithms: 'Algoritmos',
        nav_stats: 'Estadísticas',
        nav_about: 'Acerca de',
        nav_privacy: 'Política de Privacidad',
        nav_terms: 'Términos de Servicio',
        footer_copyright: '© 2026 ZTimer Contributors. Código Abierto bajo GNU AGPLv3. Estándares oficiales WCA.',

        // Guide Page
        guide_header_subtitle: 'Guía de Usuario y Tutoriales',
        guide_hero_title: '🚀 Inicio Rápido y Controles de ZTimer',
        guide_hero_desc: 'ZTimer es un cronómetro web profesional para speedcubers. Ya sea en computadora o dispositivo móvil, disfruta de precisión sin latencia.',
        guide_step1_title: '1. Mantén Presionado',
        guide_step1_text: 'Mantén presionada la <kbd class="px-2 py-1 bg-slate-200 rounded font-mono font-bold text-slate-900">Barra Espaciadora</kbd> o la pantalla hasta que se ponga verde.',
        guide_step2_title: '2. Suelta para Iniciar',
        guide_step2_text: 'Cuando la luz verde de Listo aparezca, suelta para iniciar el cronómetro de precisión.',
        guide_step3_title: '3. Detener al Finalizar',
        guide_step3_text: 'Toca cualquier tecla o la pantalla al terminar para detener y guardar tu tiempo.',
        wca_rules_title: '🏆 Reglas de Inspección WCA de 15 Segundos',
        wca_rules_desc: 'Según las reglas oficiales de la WCA, los competidores disponen de hasta 15 segundos de inspección antes de iniciar:',
        wca_rule_1_badge: 'Avisos de 8s / 12s',
        wca_rule_1_text: 'Alertas audibles y visuales a los 8 y 12 segundos.',
        wca_rule_2_badge: 'Penalización +2',
        wca_rule_2_text: 'Iniciar entre 15s y 17s suma +2 segundos al tiempo final.',
        wca_rule_3_badge: 'DNF (No Finalizado)',
        wca_rule_3_text: 'Iniciar después de 17 segundos resulta en DNF oficial.',
        events_scrambles_title: '🧩 Eventos Soportados y Mezclas Oficiales',
        events_scrambles_desc: 'ZTimer soporta 13 eventos oficiales WCA con algoritmos de mezcla de estado aleatorio:',
        faq_title: '❓ Preguntas Frecuentes (FAQ)',
        faq_q1: 'Q: ¿Dónde se guardan mis tiempos?',
        faq_a1: 'A: ZTimer almacena todo 100% en el LocalStorage de tu navegador. Nada se sube a la nube.',
        faq_q2: 'Q: ¿Cómo ver promedios y gráficos?',
        faq_a2: 'A: Usa las pestañas Estadísticas, Registros o Gráficos en el panel lateral para ver análisis en tiempo real.',

        // Algorithms Page
        algo_header_subtitle: 'Biblioteca de Algoritmos',
        notation_title: '📖 Notación Estándar WCA (Singmaster)',
        notation_desc: 'Aprende la notación oficial de giros WCA: Mayúsculas 90° horario, apóstrofe (\') 90° antihorario, y 2 indica 180°:',
        cfop_overview_title: '⚡ Resumen del Método CFOP',
        cfop_step1_title: '1. Cruz',
        cfop_step1_desc: 'Resolver las 4 aristas inferiores para formar la cruz base (~7 movimientos promedio).',
        cfop_step2_title: '2. F2L (Primeras 2 Capas)',
        cfop_step2_desc: 'Resolver 4 pares de esquina-arista simultáneamente (41 casos).',
        cfop_step3_title: '3. OLL (Orientar Última Capa)',
        cfop_step3_desc: 'Orientar todas las pegatinas superiores (57 casos).',
        cfop_step4_title: '4. PLL (Permutar Última Capa)',
        cfop_step4_desc: 'Permutar todas las piezas superiores a sus posiciones finales (21 casos).',
        pll_title: '🔥 Algoritmos PLL Esenciales',
        pll_t_desc: 'Intercambio de esquinas y aristas (Permutación T)',
        pll_jb_desc: 'Intercambio de esquinas adyacentes (Permutación Jb)',
        pll_ua_desc: 'Ciclo antihorario de 3 aristas (Permutación Ua)',
        pll_h_desc: 'Intercambio de aristas opuestas (Permutación H)',

        // Stats Page
        stats_header_subtitle: 'Guía de Análisis y Métricas',
        trimmed_mean_title: '📊 ¿Qué es un Promedio Recortado?',
        trimmed_mean_desc: 'En competencias WCA, para eliminar solves malos por fallas o solves afortunados, se utiliza el promedio aritmético recortado.',
        ao5_title: 'Promedio de 5 (Ao5)',
        ao5_desc: 'En 5 resoluciones, se descartan el mejor y el peor tiempo, promediando los 3 tiempos restantes.',
        ao12_title: 'Promedio de 12 (Ao12)',
        ao12_desc: 'En 12 resoluciones, se descartan el mejor y el peor tiempo, promediando los 10 tiempos restantes.',
        metrics_title: '📈 Métricas Estadísticas Clave',
        single_metric_title: 'Mejor Único (Single)',
        single_metric_desc: 'Tu tiempo individual más rápido en la sesión actual.',
        stddev_metric_title: 'Desviación Estándar (σ)',
        stddev_metric_desc: 'Mide la consistencia. Menor desviación estándar indica ritmo constante.',
        ao100_metric_title: 'Ao50 / Ao100 (Estadísticas a Largo Plazo)',
        ao100_metric_desc: 'Métricas de sesiones largas descartando el 5% superior e inferior.',
        go_to_timer_btn: '⏱️ Ir a ZTimer para Iniciar Cronómetro',

        // About Page
        about_header_subtitle: 'Acerca de y Licencia',
        about_title: '💡 Sobre el Proyecto ZTimer',
        about_desc: 'ZTimer es una aplicación web de código abierto y alto rendimiento diseñada para speedcubers en todo el mundo.',
        about_feature1_title: '⚡ 100% Funcional Sin Conexión',
        about_feature1_desc: 'Ejecución pura en cliente JavaScript sin requerir servidor.',
        about_feature2_title: '🔒 Privacidad Garantizada',
        about_feature2_desc: 'Sin cuentas, sin cookies de seguimiento, privacidad total en tu navegador.',
        about_feature3_title: '🌐 Soporte para 6 Idiomas',
        about_feature3_desc: 'Soporte completo en Chino, Inglés, Español, Francés, Coreano y Japonés.',
        license_title: '📜 Licencia de Código Abierto AGPLv3',
        license_desc: 'ZTimer es software libre bajo GNU AGPLv3. Las contribuciones de la comunidad son bienvenidas.',

        // Privacy Page
        privacy_header_subtitle: 'Política de Privacidad',
        privacy_title: '🔒 Política de Privacidad',
        privacy_intro: 'ZTimer respeta tu privacidad. Esta política explica cómo se manejan tus datos.',
        privacy_s1_title: '1. Almacenamiento Local y Colección de Datos',
        privacy_s1_desc: 'ZTimer funciona 100% en cliente. Todos los registros y configuraciones se guardan exclusivamente en el LocalStorage de tu navegador.',
        privacy_s2_title: '2. Cookies y Análisis',
        privacy_s2_desc: 'No utilizamos cookies de seguimiento ni software de perfilado de usuarios.',
        privacy_s3_title: '3. Cambios en la Política',
        privacy_s3_desc: 'Cualquier modificación será publicada directamente en esta página.',

        // Terms Page
        terms_header_subtitle: 'Términos de Servicio',
        terms_title: '📜 Términos de Servicio',
        terms_intro: '¡Bienvenido a ZTimer! Consulta nuestros términos estándar a continuación:',
        terms_s1_title: '1. Descargo de Responsabilidad',
        terms_s1_desc: 'Este software se proporciona "Tal Cual" sin garantías. Los desarrolladores no asumen responsabilidad por pérdida de datos.',
        terms_s2_title: '2. Licencia de Código Abierto',
        terms_s2_desc: 'ZTimer está licenciado bajo GNU AGPLv3.',

        // Index page SEO text
        seo_section_title: 'ZTimer - Cronómetro Profesional Web para Speedcubing',
        seo_section_desc: 'ZTimer es un cronómetro web gratuito y de código abierto para speedcubers. Soporta todos los eventos oficiales de la WCA con mezclas aleatorias, inspección WCA y estadísticas Ao5/Ao12.',
        seo_link_guide: '📖 Guía de Usuario y Reglas WCA',
        seo_link_algo: '🧩 Algoritmos CFOP (F2L/OLL/PLL)',
        seo_link_stats: '📊 Guía de Análisis y Estadísticas',
        seo_link_about: '💡 Acerca de ZTimer y Código Abierto'
    },
    fr: {
        app_title: 'ZTimer',
        app_subtitle: 'Système Professionnel de Chronomètre pour Speedcubing',
        nav_timer: 'Chronomètre',
        nav_guide: 'Guide d\'Utilisateur',
        nav_algorithms: 'Algorithmes',
        nav_stats: 'Statistiques',
        nav_about: 'À propos',
        nav_privacy: 'Politique de Confidentialité',
        nav_terms: 'Conditions d\'Utilisation',
        footer_copyright: '© 2026 ZTimer Contributors. Open Source sous GNU AGPLv3. Normes officielles WCA.',

        // Guide Page
        guide_header_subtitle: 'Guide de l\'Utilisateur et Tutoriels',
        guide_hero_title: '🚀 Prise en Main Rapide et Contrôles',
        guide_hero_desc: 'ZTimer est un chronomètre web professionnel conçu pour les speedcubers. Profitez d\'un chronométrage précis sans latence.',
        guide_step1_title: '1. Maintenez Espace',
        guide_step1_text: 'Maintenez la <kbd class="px-2 py-1 bg-slate-200 rounded font-mono font-bold text-slate-900">Barre d\'Espace</kbd> ou l\'écran jusqu\'au voyant vert.',
        guide_step2_title: '2. Relâchez pour Démarrer',
        guide_step2_text: 'Dès que le voyant vert Prêt apparaît, relâchez la touche pour lancer le chrono.',
        guide_step3_title: '3. Arrêter à la Fin',
        guide_step3_text: 'Appuyez sur n\'importe quelle touche ou l\'écran une fois le cube résolu.',
        wca_rules_title: '🏆 Règles d\'Inspection WCA de 15 Secondes',
        wca_rules_desc: 'Selon le règlement officiel WCA, les compétiteurs disposent de 15 secondes d\'inspection maximum:',
        wca_rule_1_badge: 'Avertissements 8s / 12s',
        wca_rule_1_text: 'Signaux sonores et visuels déclenchés à 8s et 12s.',
        wca_rule_2_badge: 'Pénalité +2',
        wca_rule_2_text: 'Démarrer entre 15s et 17s ajoute une pénalité de +2 secondes.',
        wca_rule_3_badge: 'DNF (Non Terminé)',
        wca_rule_3_text: 'Démarrer après 17s entraîne un DNF officiel.',
        events_scrambles_title: '🧩 Événements Supportés & Mélanges Officiels',
        events_scrambles_desc: 'ZTimer supporte 13 événements officiels WCA avec algorithmes de mélange à état aléatoire:',
        faq_title: '❓ Foire Aux Questions (FAQ)',
        faq_q1: 'Q: Où sont stockées mes données?',
        faq_a1: 'A: ZTimer stocke 100% dans le LocalStorage de votre navigateur. Aucune donnée n\'est envoyée dans le cloud.',
        faq_q2: 'Q: Comment consulter les moyennes et graphiques?',
        faq_a2: 'A: Utilisez les onglets Statistiques, Enregistrements ou Graphiques du panneau latéral.',

        // Algorithms Page
        algo_header_subtitle: 'Bibliothèque d\'Algorithmes',
        notation_title: '📖 Notation Standard WCA (Singmaster)',
        notation_desc: 'Maîtrisez la notation officielle WCA: Majuscules 90° horaire, prime (\') 90° anti-horaire, 2 indique 180°:',
        cfop_overview_title: '⚡ Aperçu de la Méthode CFOP',
        cfop_step1_title: '1. Croix',
        cfop_step1_desc: 'Résoudre les 4 arêtes inférieures (~7 mouvements en moyenne).',
        cfop_step2_title: '2. F2L (2 Premières Couches)',
        cfop_step2_desc: 'Résoudre 4 paires coin-arête simultanément (41 cas).',
        cfop_step3_title: '3. OLL (Orientation Dernière Couche)',
        cfop_step3_desc: 'Orienter toutes les pièces de la face supérieure (57 cas).',
        cfop_step4_title: '4. PLL (Permutation Dernière Couche)',
        cfop_step4_desc: 'Permuter toutes les pièces supérieures dans leur position finale (21 cas).',
        pll_title: '🔥 Algorithmes PLL Essentiels',
        pll_t_desc: 'Échange de coins et arêtes (Permutation T)',
        pll_jb_desc: 'Échange de coins adjacents (Permutation Jb)',
        pll_ua_desc: 'Cycle anti-horaire de 3 arêtes (Permutation Ua)',
        pll_h_desc: 'Échange d\'arêtes opposées (Permutation H)',

        // Stats Page
        stats_header_subtitle: 'Guide des Statistiques',
        trimmed_mean_title: '📊 Qu\'est-ce qu\'une Moyenne Élaguée?',
        trimmed_mean_desc: 'En compétition WCA, la moyenne arithmétique élaguée supprime les meilleurs et pires temps.',
        ao5_title: 'Moyenne de 5 (Ao5)',
        ao5_desc: 'Sur 5 résolutions, le meilleur et le pire temps sont retirés, les 3 temps restants sont moyennés.',
        ao12_title: 'Moyenne de 12 (Ao12)',
        ao12_desc: 'Sur 12 résolutions, le meilleur et le pire temps sont retirés, les 10 temps restants sont moyennés.',
        metrics_title: '📈 Métriques Clés',
        single_metric_title: 'Meilleur Temps Seul',
        single_metric_desc: 'Votre temps individuel le plus rapide de la session.',
        stddev_metric_title: 'Écart Type (σ)',
        stddev_metric_desc: 'Mesure la régularité. Un écart type faible indique un rythme stable.',
        ao100_metric_title: 'Ao50 / Ao100 (Statistiques Long Terme)',
        ao100_metric_desc: 'Métriques sur sessions longues éliminant les 5% d\'extêmes.',
        go_to_timer_btn: '⏱️ Aller à ZTimer pour Commencer',

        // About Page
        about_header_subtitle: 'À propos & Licence',
        about_title: '💡 À propos du Projet ZTimer',
        about_desc: 'ZTimer est une application web libre et performante conçue pour les passionnés de speedcubing.',
        about_feature1_title: '⚡ 100% Hors Ligne',
        about_feature1_desc: 'Exécution JavaScript 100% côté client sans serveur requis.',
        about_feature2_title: '🔒 Respect de la Vie Privée',
        about_feature2_desc: 'Sans compte, zéro cookie de suivi, confidentialité totale.',
        about_feature3_title: '🌐 6 Langues Supportées',
        about_feature3_desc: 'Support complet pour Chinois, Anglais, Espagnol, Français, Coréen et Japonais.',
        license_title: '📜 Licence Open Source AGPLv3',
        license_desc: 'ZTimer est un logiciel libre sous licence GNU AGPLv3.',

        // Privacy Page
        privacy_header_subtitle: 'Politique de Confidentialité',
        privacy_title: '🔒 Politique de Confidentialité',
        privacy_intro: 'ZTimer respecte votre vie privée.',
        privacy_s1_title: '1. Stockage Local',
        privacy_s1_desc: 'Toutes les données sont conservées exclusivement dans le LocalStorage de votre navigateur.',
        privacy_s2_title: '2. Cookies',
        privacy_s2_desc: 'Nous n\'utilisons aucun cookie de suivi tiers.',
        privacy_s3_title: '3. Modifications',
        privacy_s3_desc: 'Les mises à jour seront affichées directement sur cette page.',

        // Terms Page
        terms_header_subtitle: 'Conditions d\'Utilisation',
        terms_title: '📜 Conditions d\'Utilisation',
        terms_intro: 'Bienvenue sur ZTimer! Veuillez consulter nos conditions ci-dessous:',
        terms_s1_title: '1. Limites de Responsabilité',
        terms_s1_desc: 'Logiciel fourni "En l\'État" sans garantie.',
        terms_s2_title: '2. Licence Open Source',
        terms_s2_desc: 'ZTimer est sous licence GNU AGPLv3.',

        // Index page SEO text
        seo_section_title: 'ZTimer - Chronomètre Web Professionnel pour Speedcubing',
        seo_section_desc: 'ZTimer est un chronomètre gratuit et open-source pour speedcubers. Supporte tous les événements WCA avec mélanges aléatoires et statistiques automatisées.',
        seo_link_guide: '📖 Guide de l\'Utilisateur et Règles WCA',
        seo_link_algo: '🧩 Algorithmes CFOP (F2L/OLL/PLL)',
        seo_link_stats: '📊 Guide Statistiques & Analyses',
        seo_link_about: '💡 À propos de ZTimer & Open Source'
    },
    ko: {
        app_title: 'ZTimer',
        app_subtitle: '프로페셔널 스피드큐빙 타이머 시스템',
        nav_timer: '타이머',
        nav_guide: '사용 설명서',
        nav_algorithms: '알고리즘',
        nav_stats: '통계 분석',
        nav_about: '정보',
        nav_privacy: '개인정보 처리방침',
        nav_terms: '서비스 약관',
        footer_copyright: '© 2026 ZTimer Contributors. GNU AGPLv3 라이선스 오픈소스. WCA 공식 규정 준수.',

        // Guide Page
        guide_header_subtitle: '사용 설명서 및 튜토리얼',
        guide_hero_title: '🚀 ZTimer 빠른 시작 및 조작법',
        guide_hero_desc: 'ZTimer는 스피드큐버를 위해 제작된 전문 웹 타이머입니다. 지연 없는 정밀 타이밍을 경험하세요.',
        guide_step1_title: '1. 준비 및 홀드',
        guide_step1_text: '<kbd class="px-2 py-1 bg-slate-200 rounded font-mono font-bold text-slate-900">스페이스바</kbd> 또는 화면을 길게 눌러 초록색으로 바뀔 때까지 기다립니다.',
        guide_step2_title: '2. 손 떼어 시작',
        guide_step2_text: '준비 완료 녹색등이 켜지면 손을 떼어 정밀 타이머를 시작합니다.',
        guide_step3_title: '3. 완료 및 정지',
        guide_step3_text: '솔브 완료 즉시 키보드나 화면을 터치하여 타이머를 정지합니다.',
        wca_rules_title: '🏆 WCA 15초 인스펙션 규정',
        wca_rules_desc: 'WCA 공식 대회 규정에 따라 선수들은 타이머를 시작하기 전 최대 15초의 미리보기(인스펙션) 시간을 갖습니다:',
        wca_rule_1_badge: '8초 / 12초 경고',
        wca_rule_1_text: '8초 및 12초 시점에 음성 및 시각적 경고 신호가 발생합니다.',
        wca_rule_2_badge: '+2초 페널티',
        wca_rule_2_text: '인스펙션 시간이 15초 초과 17초 이내인 경우 +2초 페널티가 부여됩니다.',
        wca_rule_3_badge: 'DNF (미완료)',
        wca_rule_3_text: '17초를 초과하여 시작한 경우 공식 DNF 처리됩니다.',
        events_scrambles_title: '🧩 지원 종목 및 공식 스크램블',
        events_scrambles_desc: 'ZTimer는 무작위 상태 생성 알고리즘을 사용하여 13개 WCA 공식 종목을 지원합니다:',
        faq_title: '❓ 자주 묻는 질문 (FAQ)',
        faq_q1: 'Q: 측정 기록은 어디에 저장되나요?',
        faq_a1: 'A: ZTimer는 100% 브라우저 LocalStorage에 저장됩니다. 서버로 데이터가 업로드되지 않습니다.',
        faq_q2: 'Q: 평균 기록과 차트는 어떻게 확인하나요?',
        faq_a2: 'A: 좌측 패널의 통계, 기록, 차트 탭을 통해 실시간 Ao5, Ao12, Ao100 기록을 확인할 수 있습니다.',

        // Algorithms Page
        algo_header_subtitle: '큐브 알고리즘 도서관',
        notation_title: '📖 WCA 표준 회전 기호 (Singmaster)',
        notation_desc: 'WCA 공식 회전 기호를 익히세요: 대문자는 시계방향 90°, 아포스트로피(\')는 반시계방향 90°, 2는 180° 회전입니다.',
        cfop_overview_title: '⚡ CFOP 4단계해법 개요',
        cfop_step1_title: '1. Cross (십자가)',
        cfop_step1_desc: '바닥 4개 조각을 맞춰 기본 십자가 구조를 형성합니다 (평균 7회전).',
        cfop_step2_title: '2. F2L (1,2층 동시에 맞추기)',
        cfop_step2_desc: '코너 조각과 엣지 조각 쌍 4개를 동시에 맞춥니다 (41가지 경우).',
        cfop_step3_title: '3. OLL (윗면 색상 맞추기)',
        cfop_step3_desc: '윗면 9개 조각의 색상을 모두 동일하게 맞춥니다 (57가지 공식).',
        cfop_step4_title: '4. PLL (윗면 조각 위치 맞추기)',
        cfop_step4_desc: '윗면 조각들의 위치를 완전히 맞춰 완성합니다 (21가지 공식).',
        pll_title: '🔥 필수 PLL 알고리즘',
        pll_t_desc: '코너 및 엣지 맞교환 (T Permutation)',
        pll_jb_desc: '인접 코너 맞교환 (Jb Permutation)',
        pll_ua_desc: '3개 엣지 반시계방향 회전 (Ua Permutation)',
        pll_h_desc: '마주보는 엣지 맞교환 (H Permutation)',

        // Stats Page
        stats_header_subtitle: '통계 분석 지표',
        trimmed_mean_title: '📊 절사평균(Trimmed Mean)이란?',
        trimmed_mean_desc: 'WCA 공식 대회에서는 운에 의한 최고/최저 기록의 영향을 제거하기 위해 절사평균 방식을 사용합니다.',
        ao5_title: '5회 평균 (Ao5)',
        ao5_desc: '연속 5회 측정 중 최고 기록과 최저 기록을 제외한 나머지 3회의 평균값입니다.',
        ao12_title: '12회 평균 (Ao12)',
        ao12_desc: '연속 12회 측정 중 최고/최저 기록을 제외한 나머지 10회의 평균값입니다.',
        metrics_title: '📈 핵심 성과 지표',
        single_metric_title: '최고 기록 (Single)',
        single_metric_desc: '현재 세션에서 기록한 단일 최고 측정 시간입니다.',
        stddev_metric_title: '표준편차 (σ)',
        stddev_metric_desc: '기록의 일관성을 나타냅니다. 표준편차가 작을수록 기복 없이 안정적임을 의미합니다.',
        ao100_metric_title: 'Ao50 / Ao100 (장기 통계)',
        ao100_metric_desc: '상위/하위 5%를 제외한 대규모 세션의 실력 향상 추이 지표입니다.',
        go_to_timer_btn: '⏱️ ZTimer로 이동하여 측정 시작',

        // About Page
        about_header_subtitle: '정보 및 라이선스',
        about_title: '💡 ZTimer 프로젝트 정보',
        about_desc: 'ZTimer는 전 세계 스피드큐버들을 위해 개발된 고성능 오픈소스 웹 애플리케이션입니다.',
        about_feature1_title: '⚡ 100% 오프라인 지원',
        about_feature1_desc: '순수 클라이언트 사이드 자바스크립트로 동작하여 인터넷 없이도 완벽 작동합니다.',
        about_feature2_title: '🔒 철저한 개인정보 보호',
        about_feature2_desc: '계정 등록 없이 100% 브라우저 LocalStorage에 안전하게 보관됩니다.',
        about_feature3_title: '🌐 6개 국어 지원',
        about_feature3_desc: '한국어, 영어, 번체 중국어, 스페인어, 프랑스어, 일본어를 완벽 지원합니다.',
        license_title: '📜 오픈소스 및 AGPLv3 라이선스',
        license_desc: 'ZTimer는 GNU AGPLv3 라이선스 기반의 자유 소프트웨어입니다.',

        // Privacy Page
        privacy_header_subtitle: '개인정보 처리방침',
        privacy_title: '🔒 개인정보 처리방침',
        privacy_intro: 'ZTimer는 사용자의 개인정보를 소중히 다룹니다.',
        privacy_s1_title: '1. 로컬 저장소 및 데이터 수집',
        privacy_s1_desc: '모든 측정 기록과 설정은 사용자의 브라우저 LocalStorage에만 저장되며 외부로 전송되지 않습니다.',
        privacy_s2_title: '2. 쿠키 및 추적',
        privacy_s2_desc: '사용자 추적 쿠키나 제3자 분석 도구를 사용하지 않습니다.',
        privacy_s3_title: '3. 방침 개정',
        privacy_s3_desc: '개정 사항은 본 페이지에 즉시 게시됩니다.',

        // Terms Page
        terms_header_subtitle: '서비스 약관',
        terms_title: '📜 서비스 약관',
        terms_intro: 'ZTimer 이용 약관입니다:',
        terms_s1_title: '1. 면책 조항',
        terms_s1_desc: '본 소프트웨어는 보증 없이 "있는 그대로" 제공됩니다.',
        terms_s2_title: '2. 오픈소스 라이선스',
        terms_s2_desc: 'ZTimer는 GNU AGPLv3 라이선스를 따릅니다.',

        // Index page SEO text
        seo_section_title: 'ZTimer - 프로페셔널 웹 스피드큐빙 타이머',
        seo_section_desc: 'ZTimer는 스피드큐버를 위한 무료 오픈소스 웹 타이머입니다. 무작위 스크램블, WCA 인스펙션, 자동 Ao5/Ao12 통계를 제공합니다.',
        seo_link_guide: '📖 사용 설명서 및 WCA 규정',
        seo_link_algo: '🧩 CFOP (F2L/OLL/PLL) 알고리즘',
        seo_link_stats: '📊 통계 및 분석 가이드',
        seo_link_about: '💡 ZTimer 및 오픈소스 정보'
    },
    ja: {
        app_title: 'ZTimer',
        app_subtitle: 'プロフェッショナル・スピードキューブタイマーシステム',
        nav_timer: 'タイマー',
        nav_guide: 'ユーザーガイド',
        nav_algorithms: '公式ライブラリ',
        nav_stats: '統計分析',
        nav_about: '概要',
        nav_privacy: 'プライバシーポリシー',
        nav_terms: '利用規約',
        footer_copyright: '© 2026 ZTimer Contributors. GNU AGPLv3 オープンソース。WCA公式規定準拠。',

        // Guide Page
        guide_header_subtitle: 'ユーザーガイド＆チュートリアル',
        guide_hero_title: '🚀 ZTimer クイックスタート＆操作方法',
        guide_hero_desc: 'ZTimerはスピードキューバーのために構築されたプロフェッショナルなWebタイマーです。PCでもスマホでも遅延のない計測を楽しめます。',
        guide_step1_title: '1. 準備とホールド',
        guide_step1_text: '<kbd class="px-2 py-1 bg-slate-200 rounded font-mono font-bold text-slate-900">スペースキー</kbd> または画面を長押しして緑色になるまで待ちます。',
        guide_step2_title: '2. 離してスタート',
        guide_step2_text: 'Readyの緑色ランプが点灯したらキーを離して精密タイマーを起動します。',
        guide_step3_title: '3. 完成と停止',
        guide_step3_text: '揃え終わったら任意のキーまたは画面をタップしてタイマーを停止します。',
        wca_rules_title: '🏆 WCA 15秒インスペクションルール',
        wca_rules_desc: 'WCA公式大会の規定に基づき、競技者はタイマーを開始する前に最大15秒間のインスペクション（下見）を行えます：',
        wca_rule_1_badge: '8秒 / 12秒 警告音',
        wca_rule_1_text: '8秒と12秒の時点で音声および視覚的な警告が発生します。',
        wca_rule_2_badge: '+2秒 ペナルティ',
        wca_rule_2_text: 'インスペクション時間が15秒を超え17秒以内の場合、+2秒のペナルティが加算されます。',
        wca_rule_3_badge: 'DNF（記録なし）',
        wca_rule_3_text: '17秒を超えてスタートした場合は公式DNF（Did Not Finish）となります。',
        events_scrambles_title: '🧩 対応種目と公式スクランブル',
        events_scrambles_desc: 'ZTimerはランダムステート生成アルゴリズムを使用したWCA公式13種目に対応しています：',
        faq_title: '❓ よくある質問 (FAQ)',
        faq_q1: 'Q: 計測データはどこに保存されますか？',
        faq_a1: 'A: ZTimerは100%ブラウザのLocalStorageに保存されます。クラウドサーバーにアップロードされることはありません。',
        faq_q2: 'Q: 平均タイムやグラフはどこで確認できますか？',
        faq_a2: 'A: サイドパネルの統計、記録、グラフタブからリアルタイムでAo5、Ao12、Ao100の分析を確認できます。',

        // Algorithms Page
        algo_header_subtitle: 'キューブ公式ライブラリ',
        notation_title: '📖 WCA標準回転記号 (Singmaster Notation)',
        notation_desc: '公式のWCA回転記号を覚えましょう：大文字は時計回り90°、プライム(\')は反時計回り90°、2は180°回転を表します。',
        cfop_overview_title: '⚡ CFOP 4ステップ解法概要',
        cfop_step1_title: '1. Cross（クロス）',
        cfop_step1_desc: '底面の4つのエッジを揃えてクロスを作成します（平均7手順）。',
        cfop_step2_title: '2. F2L（最初の2層）',
        cfop_step2_desc: 'コーナーとエッジのペア4組を同時に揃えます（41パターン）。',
        cfop_step3_title: '3. OLL（上面の色揃え）',
        cfop_step3_desc: '上面9マスの色をすべて揃えます（57公式）。',
        cfop_step4_title: '4. PLL（上面の配置揃え）',
        cfop_step4_desc: '上面のすべてのパーツを正しい位置に配置します（21公式）。',
        pll_title: '🔥 必須PLL公式集',
        pll_t_desc: 'コーナーとエッジの入れ替え（T Permutation）',
        pll_jb_desc: '隣接コーナーの入れ替え（Jb Permutation）',
        pll_ua_desc: '3エッジの反時計回り回転（Ua Permutation）',
        pll_h_desc: '対向エッジの入れ替え（H Permutation）',

        // Stats Page
        stats_header_subtitle: '統計分析と指標ガイド',
        trimmed_mean_title: '📊 トリム平均（Trimmed Mean）とは？',
        trimmed_mean_desc: 'WCA公式大会では、単発のミスや運による影響を排除するため、トリム算術平均が採用されています。',
        ao5_title: '5回平均 (Ao5)',
        ao5_desc: '連続5回の試行のうち、最速と最慢のタイムを除いた残り3回の平均値です。',
        ao12_title: '12回平均 (Ao12)',
        ao12_desc: '連続12回の試行のうち、最速と最慢のタイムを除いた残り10回の平均値です。',
        metrics_title: '📈 主要パフォーマンス指標',
        single_metric_title: 'ベスト単発 (Single)',
        single_metric_desc: '現在のセッションで記録した個人の最速解法タイムです。',
        stddev_metric_title: '標準偏差 (σ)',
        stddev_metric_desc: '記録の安定度を示します。数値が小さいほど安定したペースで解けていることを意味します。',
        ao100_metric_title: 'Ao50 / Ao100 (長期統計)',
        ao100_metric_desc: '上下5%を除外した大規模セッションの成長曲線指標です。',
        go_to_timer_btn: '⏱️ ZTimerへ移動して計測開始',

        // About Page
        about_header_subtitle: '概要とライセンス',
        about_title: '💡 ZTimerプロジェクトについて',
        about_desc: 'ZTimerは世界中のスピードキューバーのために開発された高性能オープンソースWebアプリです。',
        about_feature1_title: '⚡ 100% オフライン対応',
        about_feature1_desc: '完全なクライアントサイドJavaScriptによりサーバー通信なしで動作します。',
        about_feature2_title: '🔒 プライバシー第一',
        about_feature2_desc: 'アカウント不要、追跡クッキーなし、100%ローカル保存。',
        about_feature3_title: '🌐 6言語対応',
        about_feature3_desc: '日本語、英語、繁体字中国語、スペイン語、フランス語、韓国語に完全対応。',
        license_title: '📜 オープンソースとAGPLv3ライセンス',
        license_desc: 'ZTimerはGNU AGPLv3の下で公開されているフリーソフトウェアです。',

        // Privacy Page
        privacy_header_subtitle: 'プライバシーポリシー',
        privacy_title: '🔒 プライバシーポリシー',
        privacy_intro: 'ZTimerはお客様のプライバシーを尊重します。',
        privacy_s1_title: '1. ローカルストレージとデータ収集',
        privacy_s1_desc: 'すべての記録と設定はブラウザのLocalStorageにのみ保存され、外部送信されません。',
        privacy_s2_title: '2. クッキーについて',
        privacy_s2_desc: 'サードパーティの追跡クッキーは一切使用していません。',
        privacy_s3_title: '3. ポリシーの変更',
        privacy_s3_desc: '変更がある場合は本ページに直ちに掲載されます。',

        // Terms Page
        terms_header_subtitle: '利用規約',
        terms_title: '📜 利用規約',
        terms_intro: 'ZTimerの利用規約です：',
        terms_s1_title: '1. 免責事項',
        terms_s1_desc: '本ソフトウェアは「現状のまま」提供され、いかなる保証も伴いません。',
        terms_s2_title: '2. オープンソースライセンス',
        terms_s2_desc: 'ZTimerはGNU AGPLv3ライセンスに基づいています。',

        // Index page SEO text
        seo_section_title: 'ZTimer - プロフェッショナルWebスピードキューブタイマー',
        seo_section_desc: 'ZTimerはスピードキューバーのための無料オープンソースWebタイマーです。ランダムスクランブル、WCAインスペクション、Ao5/Ao12自動統計を搭載しています。',
        seo_link_guide: '📖 ユーザーガイド＆WCAルール',
        seo_link_algo: '🧩 CFOP (F2L/OLL/PLL) 公式集',
        seo_link_stats: '📊 統計・分析ガイド',
        seo_link_about: '💡 ZTimer＆オープンソース概要'
    }
};

class ZTimerI18nEngine {
    constructor() {
        this.currentLang = this.detectLanguage();
        this.init();
    }

    detectLanguage() {
        try {
            const saved = localStorage.getItem('ztimer_settings');
            if (saved) {
                const parsed = JSON.parse(saved);
                if (parsed.language && ZTimerTranslations[parsed.language]) {
                    return parsed.language;
                }
            }
        } catch (e) {}

        const browserLang = (navigator.language || navigator.userLanguage || '').toLowerCase();
        if (browserLang.startsWith('zh')) return 'zh';
        if (browserLang.startsWith('es')) return 'es';
        if (browserLang.startsWith('fr')) return 'fr';
        if (browserLang.startsWith('ko')) return 'ko';
        if (browserLang.startsWith('ja')) return 'ja';
        return 'en';
    }

    setLanguage(lang) {
        if (!ZTimerTranslations[lang]) return;
        this.currentLang = lang;

        // Save to localStorage ztimer_settings
        try {
            let settings = {};
            const saved = localStorage.getItem('ztimer_settings');
            if (saved) { settings = JSON.parse(saved); }
            settings.language = lang;
            localStorage.setItem('ztimer_settings', JSON.stringify(settings));
        } catch (e) {}

        // Apply translations on current document
        this.applyTranslations();

        // If window.timer exists (index.html timer app), trigger changeLanguage
        if (window.timer && typeof window.timer.changeLanguage === 'function' && window.timer.currentLanguage !== lang) {
            window.timer.changeLanguage(lang);
        }
    }

    applyTranslations() {
        const lang = this.currentLang;
        const dict = ZTimerTranslations[lang] || ZTimerTranslations.en;

        // Update current lang flag button
        const flagEl = document.getElementById('currentLangFlag');
        if (flagEl && ZTimerLangFlags[lang]) {
            flagEl.textContent = ZTimerLangFlags[lang];
        }

        // Update all elements with data-lang-key attribute
        document.querySelectorAll('[data-lang-key]').forEach(el => {
            const key = el.getAttribute('data-lang-key');
            if (dict[key] !== undefined) {
                if (el.tagName === 'TITLE') {
                    el.textContent = `${dict[key]} - ZTimer`;
                } else if (el.tagName === 'OPTION') {
                    el.textContent = dict[key];
                } else if (el.tagName === 'OPTGROUP') {
                    el.label = dict[key];
                } else if (el.hasAttribute('placeholder')) {
                    el.placeholder = dict[key];
                } else if (key.endsWith('_text') || key.endsWith('_desc') || key.endsWith('_intro') || key === 'no_records') {
                    el.innerHTML = dict[key];
                } else {
                    el.textContent = dict[key];
                }
            }
        });
    }

    initDropdown() {
        const langBtn = document.getElementById('languageBtn');
        const langDropdown = document.getElementById('languageDropdown');

        if (langBtn && langDropdown) {
            langBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                langDropdown.classList.toggle('hidden');
            });

            document.addEventListener('click', (e) => {
                if (!e.target.closest('#languageBtn')) {
                    langDropdown.classList.add('hidden');
                }
            });

            document.querySelectorAll('.lang-option').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    const selectedLang = btn.dataset.lang;
                    if (selectedLang) {
                        this.setLanguage(selectedLang);
                    }
                    langDropdown.classList.add('hidden');
                });
            });
        }
    }

    init() {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                this.initDropdown();
                this.applyTranslations();
            });
        } else {
            this.initDropdown();
            this.applyTranslations();
        }
    }
}

// Instantiate global i18n manager
window.ztimerI18n = new ZTimerI18nEngine();
