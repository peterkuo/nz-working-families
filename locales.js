'use strict';

const messages = {
  en: {
    title: 'NZ Working for Families (2026–27)',
    skipToMain: 'Skip to calculator',
    appName: 'NZ Working for Families',
    appSub: 'IRD 2026–27 · NZ$44,900 @ 27.5% · IWTC NZ$147/wk · Best Start NZ$77/wk',
    langLabel: 'Language',
    offlineSave: 'Offline version',
    offlineTitle: 'Download standalone single-file HTML',
    about: 'About',
    close: 'Close',
    lawBadge: 'IRD 2026–27 (1 Apr 2026 – 31 Mar 2027): NZ$44,900 Threshold @ 27.5% · IWTC Max NZ$147/wk (NZ$7,670/yr) · Best Start NZ$77/wk Above NZ$79,000 @ 21%',
    msNetAnnual: 'Net Annual',
    msPerCycle: 'Per Cycle',
    msAbatement: 'Abatement',
    inputsHeading: 'Family Income & Entitlement (2026–27)',
    resetBtn: 'Reset',
    presetThreshold44k: 'Threshold $44.9k',
    presetAbating54k: '+$10k ($54.9k)',
    presetMid64k: '$64.9k + 1 BS',
    presetBestStart89k: '$89k Best Start',
    lblIncome: 'Annual Family Income (NZD)',
    hintIncome: 'Annual family scheme income in NZD (0–1,000,000, ungrouped, up to 2dp). 27.5% abatement starts above NZ$44,900.',
    lblGross: 'Gross FTC + IWTC Annual (NZD)',
    hintGross: 'Pre-abatement annual Family Tax Credit + In-Work Tax Credit (0–100,000, ungrouped). 2026–27 IWTC max is NZ$147/wk (NZ$7,670/yr).',
    lblBestStart: 'Best Start Children (Under Age 3)',
    bsOpt0: '0 children (None)',
    bsOpt1: '1 child ($77/wk max)',
    bsOpt2: '2 children ($154/wk max)',
    bsOpt3: '3 children ($231/wk max)',
    hintBestStart: '2026–27 rate: NZ$77/wk (NZ$4,004/yr) per child, income-tested at 21% above NZ$79,000 from Year 1 for births from 1 Apr 2026.',
    lblPayCycle: 'Payment Frequency Display',
    cycleWeekly: 'Weekly (52 / yr)',
    cycleFortnightly: 'Fortnightly (26 / yr)',
    cycleAnnual: 'Annual (1 / yr)',
    hintPayCycle: 'Display equivalent per payment cycle (annual net divided by 52, 26, or 1).',
    saveToggle: 'Save in this browser',
    clearSaved: 'Clear saved data',
    confirmClear: 'Confirm clear?',
    cancelBtn: 'Cancel',
    resultsHeading: '2026–27 Working for Families Estimate',
    copyBtn: 'Copy',
    csvBtn: 'Export CSV',
    shareBtn: 'Share',
    printBtn: 'Print A4',
    kpiNetAnnual: 'Total Net Annual',
    kpiPerCycle: 'Per Selected Cycle',
    kpiNetWff: 'Net FTC + IWTC Annual',
    kpiAbatement: 'Total Applied Abatement',
    breakdownHeading: '2026–27 Abatement & Credit Breakdown',
    rowExcessIncome: 'Income Above NZ$44,900 Threshold',
    rowRawAbatement: 'FTC + IWTC Abatement (27.5%)',
    rowNetWffAnnual: 'Net FTC + IWTC (Annual)',
    rowNetWffWeekly: 'Net FTC + IWTC (Weekly /52)',
    rowCutoff: 'FTC + IWTC Zero-Out Income',
    rowBsGross: 'Best Start Gross (NZ$77/wk × 52)',
    rowBsAbatement: 'Best Start Abatement (21% > NZ$79k)',
    rowNetBsAnnual: 'Net Best Start (Annual / Weekly)',
    rowTotalWeekly: 'Total Net Weekly (/52)',
    rowTotalFortnightly: 'Total Net Fortnightly (/26)',
    rowIwtcRef: '2026–27 IWTC Max Reference',
    stNone: 'Enter a gross FTC + IWTC amount or select Best Start children to estimate 2026–27 entitlements.',
    stFull: 'Full entitlement retained — family income is at or below the 2026–27 abatement thresholds.',
    stAbating: '2026–27 abatement active (27.5% above NZ$44,900 for FTC + IWTC; 21% above NZ$79,000 for Best Start).',
    stBestStartOnly: 'FTC + IWTC is fully abated — remaining entitlement is Best Start Tax Credit only.',
    stZero: 'All entered credits are abated to NZ$0.00 at this family income level.',
    errInvalidInput: 'Check highlighted input — enter valid ungrouped NZD amounts (up to 2 decimals).',
    sourcesHeading: 'Legal Basis (2026–27) & Scope Limits',
    caveatText: 'Estimates New Zealand Inland Revenue (IRD) 2026–27 Working for Families Tax Credits (Income Tax Act 2007 Part M, effective 1 April 2026 – 31 March 2027) offline. Excludes Minimum Family Tax Credit (MFTC), Accommodation Supplement, and shared-care day-count splits. Not official IRD advice.',
    aboutBody: '100% offline New Zealand IRD 2026–27 Working for Families calculator implementing the NZ$44,900 threshold at 27.5% abatement, NZ$147/wk (NZ$7,670/yr) IWTC max reference, and NZ$77/wk Best Start income-tested at 21% above NZ$79,000 from Year 1. Zero network tracking.',
    browserUpdates: 'Automatic online updates',
    checkUpdate: 'Check for updates',
    checking: 'Checking for updates…',
    latest: 'Already on the latest version.',
    updated: 'Updated — reload to use the new version.',
    updateFailed: 'Update check failed (offline).',
    fixedVersion: 'Standalone offline HTML snapshot (no automatic updates).',
    copied: 'Summary copied to clipboard.',
    shared: 'Clean app link copied to clipboard.',
    csvDone: 'CSV exported.',
    copyFailed: 'Clipboard blocked — copy manually below.',
    manualCopyLabel: 'Clipboard blocked — select and copy the text below:',
    undoNotice: 'Inputs updated.',
    undoBtn: 'Undo',
    conflictNotice: 'Saved data was modified in another tab.',
    reloadLatest: 'Reload latest',
    overwriteSaved: 'Overwrite saved',
    corruptNotice: 'Saved browser data is unreadable or corrupted.',
    recoverDefaults: 'Recover',
    clearCorruptOnly: 'Clear corrupt data only',
    resetInputsToo: 'Clear data & reset inputs',
    clearFailedNotice: 'Could not clear browser storage — retry below.',
    retryClear: 'Retry clear',
    shareApp: "Share this app"
  },
  'zh-TW': {
    title: '紐西蘭家庭補助試算 (2026–27)',
    skipToMain: '跳至試算表單',
    appName: '紐西蘭家庭補助試算',
    appSub: 'IRD 2026–27 · NZ$44,900 起扣 27.5% · IWTC NZ$147/週 · Best Start NZ$77/週',
    langLabel: '語言',
    offlineSave: '離線單檔版',
    offlineTitle: '下載單檔離線 HTML',
    about: '關於',
    close: '關閉',
    lawBadge: '紐西蘭 IRD 2026–27（2026/04/01–2027/03/31）：NZ$44,900 起扣 27.5% · IWTC 上限 NZ$147/週（NZ$7,670/年）· Best Start NZ$77/週超過 NZ$79,000 按 21% 遞減',
    msNetAnnual: '實領年額',
    msPerCycle: '單期實領',
    msAbatement: '年度遞減',
    inputsHeading: '家庭所得與稅額抵減條件 (2026–27)',
    resetBtn: '重設',
    presetThreshold44k: '起扣門檻 $44.9k',
    presetAbating54k: '超額 1 萬 ($54.9k)',
    presetMid64k: '$64.9k + 1 位 BS',
    presetBestStart89k: '$89k Best Start',
    lblIncome: '家庭年所得 (NZD)',
    hintIncome: '請輸入不含千分位之 NZD 家庭年所得（0–1,000,000，最多 2 位小數）。超過 NZ$44,900 按 27.5% 遞減。',
    lblGross: '遞減前 FTC + IWTC 年額 (NZD)',
    hintGross: '遞減前之家庭稅額抵減（FTC）與在職稅額抵減（IWTC）年合計（0–100,000）。2026–27 IWTC 上限為 NZ$147/週（NZ$7,670/年）。',
    lblBestStart: 'Best Start 符合資格子女數（3 歲以下）',
    bsOpt0: '0 位（不計入）',
    bsOpt1: '1 位（最高 $77/週）',
    bsOpt2: '2 位（最高 $154/週）',
    bsOpt3: '3 位（最高 $231/週）',
    hintBestStart: '2026–27 費率：每位 NZ$77/週（NZ$4,004/年），2026/04/01 起出生之新生兒首年即適用超過 NZ$79,000 按 21% 遞減。',
    lblPayCycle: '顯示領取週期',
    cycleWeekly: '每週 (52 期/年)',
    cycleFortnightly: '雙週 (26 期/年)',
    cycleAnnual: '每年 (年總額)',
    hintPayCycle: '依所選週期換算單期約當實領金額（年實領除以 52、26 或 1）。',
    saveToggle: '於此瀏覽器儲存輸入',
    clearSaved: '清除已儲存資料',
    confirmClear: '確認清除？',
    cancelBtn: '取消',
    resultsHeading: '2026–27 Working for Families 試算結果',
    copyBtn: '複製摘要',
    csvBtn: '匯出 CSV',
    shareBtn: '分享連結',
    printBtn: 'A4 列印',
    kpiNetAnnual: '實領總年額',
    kpiPerCycle: '所選週期實領',
    kpiNetWff: 'FTC + IWTC 實領年額',
    kpiAbatement: '實際遞減總額',
    breakdownHeading: '2026–27 遞減與補助明細',
    rowExcessIncome: '超過 NZ$44,900 門檻之所得',
    rowRawAbatement: 'FTC + IWTC 遞減額 (27.5%)',
    rowNetWffAnnual: 'FTC + IWTC 實領（年額）',
    rowNetWffWeekly: 'FTC + IWTC 實領（每週 /52）',
    rowCutoff: 'FTC + IWTC 歸零所得線',
    rowBsGross: 'Best Start 遞減前年額 (NZ$77/週 × 52)',
    rowBsAbatement: 'Best Start 遞減額（超過 NZ$79k 按 21%）',
    rowNetBsAnnual: 'Best Start 實領（年額／每週）',
    rowTotalWeekly: '實領總每週約當 (/52)',
    rowTotalFortnightly: '實領總雙週約當 (/26)',
    rowIwtcRef: '2026–27 IWTC 法定上限參考',
    stNone: '請輸入遞減前 FTC + IWTC 金額或選擇 Best Start 子女數以進行試算。',
    stFull: '未觸發遞減——家庭年所得位於 2026–27 法定起扣門檻以下，全額保留。',
    stAbating: '適用 2026–27 遞減規則（FTC + IWTC 超過 NZ$44,900 按 27.5%；Best Start 超過 NZ$79,000 按 21%）。',
    stBestStartOnly: 'FTC + IWTC 已完全遞減歸零——目前僅保留 Best Start 補助。',
    stZero: '在此家庭所得水準下，所輸入之家庭補助已全數遞減至 NZ$0.00。',
    errInvalidInput: '請檢查標示欄位——請輸入不含千分位之合法 NZD 金額（最多 2 位小數）。',
    sourcesHeading: '法源依據 (2026–27) 與適用邊界',
    caveatText: '本工具依紐西蘭稅務局（IRD）2026–27 Working for Families 費率（Income Tax Act 2007 Part M，2026/04/01–2027/03/31 生效）於本機離線試算。不含 Minimum Family Tax Credit（MFTC）、住宿補助與共同監護天數拆分，非正式稅務建議。',
    aboutBody: '100% 離線紐西蘭 IRD 2026–27 Working for Families 試算工具，採用 NZ$44,900 起扣門檻與 27.5% 遞減率、IWTC 上限 NZ$147/週（NZ$7,670/年）參考、以及 Best Start NZ$77/週自首年起超過 NZ$79,000 按 21% 遞減。零網路追蹤。',
    browserUpdates: '線上自動檢查更新',
    checkUpdate: '檢查更新',
    checking: '正在檢查更新…',
    latest: '已是最新版本。',
    updated: '已下載更新——重新載入即可套用。',
    updateFailed: '檢查更新失敗（目前離線）。',
    fixedVersion: '單檔離線 HTML 快照（不自動更新）。',
    copied: '已複製試算摘要。',
    shared: '已複製乾淨連結。',
    csvDone: '已匯出 CSV。',
    copyFailed: '剪貼簿受限——請於下方手動複製。',
    manualCopyLabel: '剪貼簿受限——請全選並複製下方文字：',
    undoNotice: '已套用新輸入。',
    undoBtn: '復原',
    conflictNotice: '另一個分頁已更新儲存資料。',
    reloadLatest: '載入最新資料',
    overwriteSaved: '覆蓋已存資料',
    corruptNotice: '瀏覽器儲存資料無法讀取或已損毀。',
    recoverDefaults: '修復',
    clearCorruptOnly: '僅清除損毀資料',
    resetInputsToo: '清除資料並重設輸入',
    clearFailedNotice: '無法清除瀏覽器儲存——請點下方重試。',
    retryClear: '重試清除',
    shareApp: "分享這個 App"
  }
};


/* taione-brand-footer */
;(function(){
  var _b = {"en":{"author":"TaiOne sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.","moreApps":"More apps by TaiOne ↗","feedback":"Report issue / suggestion / wish"},"zh-TW":{"author":"TaiOne，諧音「臺灣」。希望你喜歡這些小工具，也因此多喜歡臺灣一點。","moreApps":"查看 TaiOne 的其他應用程式 ↗","feedback":"回報問題／建議／敲碗"},"zh-CN":{"author":"TaiOne，谐音“台湾”。希望你喜欢这些小工具，也因此多喜欢台湾一点。","moreApps":"查看 TaiOne 的其他应用 ↗","feedback":"反馈问题／建议／许愿"},"ja":{"author":"TaiOne は「台湾」と響きが似ています。この小さなツールを気に入って、台湾のことも少し好きになってくれたらうれしいです。","moreApps":"TaiOne の他のアプリを見る ↗","feedback":"不具合報告・ご提案・リクエスト"},"ko":{"author":"TaiOne은 대만의 영어 이름인 Taiwan과 발음이 비슷해요. 이 작은 도구들이 마음에 드셨다면 대만도 조금 더 좋아해 주시면 좋겠어요.","moreApps":"TaiOne의 다른 앱 보기 ↗","feedback":"문제 신고 / 제안 / 새 앱 요청"},"es":{"author":"TaiOne suena a Taiwán. Si te gustan estas pequeñas herramientas, espero que también le tomes un poco más de cariño a Taiwán.","moreApps":"Más apps de TaiOne ↗","feedback":"Reportar problema / sugerencia / idea"},"pt":{"author":"TaiOne soa como Taiwan. Se você gostar destas pequenas ferramentas, espero que goste um pouquinho mais de Taiwan também.","moreApps":"Mais apps de TaiOne ↗","feedback":"Relatar problema / sugestão / ideia"},"fr":{"author":"TaiOne se prononce presque comme Taïwan. Si ces petits outils vous plaisent, j’espère qu’ils vous feront aimer Taïwan un peu plus.","moreApps":"Plus d’apps de TaiOne ↗","feedback":"Signaler un bug / suggestion / idée"},"de":{"author":"TaiOne klingt wie Taiwan. Wenn dir diese kleinen Helfer gefallen, hoffe ich, dass dir auch Taiwan ein wenig mehr ans Herz wächst.","moreApps":"Weitere Apps von TaiOne ↗","feedback":"Problem melden / Vorschlag / Wunsch"},"it":{"author":"TaiOne suona come Taiwan. Se questi piccoli strumenti ti piacciono, spero che ti facciano amare un po’ di più anche Taiwan.","moreApps":"Altre app di TaiOne ↗","feedback":"Segnala problema / suggerimento / idea"},"ru":{"author":"TaiOne созвучно слову «Тайвань». Надеюсь, если вам понравятся эти маленькие инструменты, Тайвань тоже станет вам чуточку ближе.","moreApps":"Другие приложения TaiOne ↗","feedback":"Сообщить о проблеме / идея / пожелание"},"tr":{"author":"TaiOne, Tayvan gibi okunuyor. Umarım bu küçük araçları beğenir ve Tayvan’ı da biraz daha seversiniz.","moreApps":"TaiOne’un diğer uygulamaları ↗","feedback":"Sorun bildir / öneri / yeni uygulama isteği"},"ar":{"author":"يُشبه نطق TaiOne اسم تايوان. إذا أعجبتك هذه الأدوات الصغيرة، فأتمنى أن تحبّ تايوان أكثر قليلًا أيضًا.","moreApps":"المزيد من تطبيقات TaiOne ↗","feedback":"الإبلاغ عن مشكلة / اقتراح / أمنية"},"hi":{"author":"TaiOne सुनने में ताइवान जैसा लगता है। उम्मीद है कि अगर आपको ये छोटे-छोटे टूल पसंद आएँ, तो ताइवान भी थोड़ा और प्यारा लगेगा।","moreApps":"TaiOne के अन्य ऐप ↗","feedback":"समस्या रिपोर्ट / सुझाव / नए ऐप का अनुरोध"},"bn":{"author":"TaiOne নামটি শুনতে তাইওয়ানের মতো। আশা করি এই ছোট ছোট টুলগুলো আপনার ভালো লাগলে তাইওয়ানকেও আরেকটু বেশি ভালো লাগবে।","moreApps":"TaiOne-এর অন্যান্য অ্যাপ ↗","feedback":"সমস্যা জানান / পরামর্শ / নতুন অ্যাপের অনুরোধ"},"id":{"author":"TaiOne terdengar seperti Taiwan. Jika Anda menyukai alat-alat kecil ini, semoga Anda juga makin menyukai Taiwan.","moreApps":"Aplikasi TaiOne lainnya ↗","feedback":"Laporkan masalah / saran / ide aplikasi"},"vi":{"author":"TaiOne nghe gần giống Taiwan, tên tiếng Anh của Đài Loan. Nếu bạn thích những công cụ nhỏ này, hy vọng bạn cũng sẽ yêu Đài Loan thêm một chút.","moreApps":"Ứng dụng khác của TaiOne ↗","feedback":"Báo lỗi / góp ý / đề xuất ứng dụng"},"th":{"author":"TaiOne ออกเสียงคล้ายกับคำว่าไต้หวัน ถ้าคุณชอบเครื่องมือเล็ก ๆ เหล่านี้ ก็หวังว่าคุณจะชอบไต้หวันมากขึ้นอีกนิดด้วย","moreApps":"แอปอื่น ๆ ของ TaiOne ↗","feedback":"แจ้งปัญหา / ข้อเสนอแนะ / ขอแอปใหม่"}};
  if (typeof messages === 'object' && messages) {
    for (var _k in messages) {
      if (!Object.prototype.hasOwnProperty.call(messages, _k)) continue;
      var _src = _b[_k] || _b[_k.split('-')[0]] || _b.en;
      var _o = messages[_k];
      if (!_o || typeof _o !== 'object') continue;
      var _add = {};
      if (!_o.author) _add.author = _src.author;
      if (!_o.moreApps) _add.moreApps = _src.moreApps;
      if (!_o.feedback) _add.feedback = _src.feedback;
      if (Object.keys(_add).length) {
        if (Object.isExtensible(_o)) Object.assign(_o, _add);
        else if (Object.isExtensible(messages)) messages[_k] = Object.freeze(Object.assign({}, _o, _add));
      }
    }
  }
})();


/* taione-share-result-i18n */
;(function(){
  var _sr = {"en":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-AU":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-CA":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-GB":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-NZ":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-SG":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-US":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"zh-TW":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-HK":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-CN":{"shareResult":"分享结果","shareCopied":"已复制试算结果与链接"},"ja":{"shareResult":"結果を共有","shareCopied":"試算結果とリンクをコピーしました"},"ko":{"shareResult":"결과 공유","shareCopied":"계산 결과와 링크를 복사했습니다"},"de":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"de-AT":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"de-CH":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"fr":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-BE":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-CA":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-CH":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"es":{"shareResult":"Compartir resultado","shareCopied":"Resultado y enlace copiados"},"es-MX":{"shareResult":"Compartir resultado","shareCopied":"Resultado y enlace copiados"},"pt":{"shareResult":"Partilhar resultado","shareCopied":"Resultado e link copiados"},"pt-BR":{"shareResult":"Compartilhar resultado","shareCopied":"Resultado e link copiados"},"it":{"shareResult":"Condividi risultato","shareCopied":"Risultato e link copiati"},"nl":{"shareResult":"Resultaat delen","shareCopied":"Resultaat en link gekopieerd"},"nl-BE":{"shareResult":"Resultaat delen","shareCopied":"Resultaat en link gekopieerd"},"sv":{"shareResult":"Dela resultat","shareCopied":"Resultat och länk kopierade"},"da":{"shareResult":"Del resultat","shareCopied":"Resultat og link kopieret"},"nb":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"no":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"pl":{"shareResult":"Udostępnij wynik","shareCopied":"Skopiowano wynik i link"},"ar":{"shareResult":"مشاركة النتيجة","shareCopied":"تم نسخ النتيجة والرابط"},"hi":{"shareResult":"परिणाम साझा करें","shareCopied":"परिणाम और लिंक कॉपी किए गए"},"id":{"shareResult":"Bagikan Hasil","shareCopied":"Hasil & tautan disalin"},"ms":{"shareResult":"Kongsi Hasil","shareCopied":"Hasil & pautan disalin"},"th":{"shareResult":"แชร์ผลลัพธ์","shareCopied":"คัดลอกผลลัพธ์และลิงก์แล้ว"},"vi":{"shareResult":"Chia sẻ kết quả","shareCopied":"Đã sao chép kết quả và liên kết"},"fil":{"shareResult":"Ibahagi ang Resulta","shareCopied":"Nakopya ang resulta at link"},"tl":{"shareResult":"Ibahagi ang Resulta","shareCopied":"Nakopya ang resulta at link"},"ru":{"shareResult":"Поделиться","shareCopied":"Результат и ссылка скопированы"},"tr":{"shareResult":"Sonucu Paylaş","shareCopied":"Sonuç ve bağlantı kopyalandı"},"bn":{"shareResult":"ফলাফল শেয়ার করুন","shareCopied":"ফলাফল ও লিঙ্ক কপি হয়েছে"}};
  if (typeof messages === 'object' && messages) {
    for (var _k in messages) {
      if (!Object.prototype.hasOwnProperty.call(messages, _k)) continue;
      var _src = _sr[_k] || _sr[_k.split('-')[0]] || _sr.en;
      var _o = messages[_k];
      if (!_o || typeof _o !== 'object') continue;
      var _add = {};
      if (!_o.shareResult) _add.shareResult = _src.shareResult;
      if (!_o.shareCopied) _add.shareCopied = _src.shareCopied;
      if (Object.keys(_add).length) {
        if (Object.isExtensible(_o)) Object.assign(_o, _add);
        else if (Object.isExtensible(messages)) messages[_k] = Object.freeze(Object.assign({}, _o, _add));
      }
    }
  }
})();

if (typeof module === 'object' && module.exports) {
  module.exports = { messages };
}
