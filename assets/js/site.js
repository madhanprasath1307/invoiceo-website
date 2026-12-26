/* Invoiceo website: menu, "recommended download", links from config.js,
   install help after a download starts, optional analytics. No libraries. */
(function () {
  'use strict';
  var C = window.INVOICEO || {};
  // Words this script writes into the page, in the page's language (ta.html is Tamil).
  var TA = document.documentElement.lang === 'ta';
  var HI = document.documentElement.lang === 'hi';
  var T = HI ? {
    soon: 'जल्द आ रहा है',
    phoneButton: 'लिंक कंप्यूटर पर भेजें',
    sendText: 'Invoiceo — मुफ़्त बिलिंग सॉफ़्टवेयर। अपने कंप्यूटर पर खोलकर डाउनलोड कीजिए:',
    sendUrl: 'https://invoiceo.in/hi.html#download',
    copied: 'लिंक कॉपी हो गया', copyPrompt: 'यह लिंक कॉपी कीजिए:',
    downloadFor: function (n) { return n + ' के लिए डाउनलोड'; },
    phoneMeta: 'Invoiceo, Windows, macOS और Linux कंप्यूटर के लिए डेस्कटॉप ऐप है। इंस्टॉल करने के लिए यह पेज अपने कंप्यूटर पर खोलिए।',
    free: 'मुफ़्त', version: 'संस्करण ', alsoBefore: ' · ', alsoAfter: ' के लिए भी उपलब्ध', and: ' और ',
    started: 'डाउनलोड शुरू हो गया।', steps: 'पूरे कदम', stepsPage: '', close: 'बंद करें',
    lead: {
      title: 'Invoiceo पाइए',
      sub: 'हमेशा मुफ़्त। बताइए, सेटअप में मदद और नए अपडेट कहाँ भेजें।',
      one: 'कोई एक काफ़ी है', or: 'या',
      email: 'ईमेल', phone: 'फ़ोन / WhatsApp नंबर',
      phoneHint: 'देश का कोड चुनिए, फिर अपना नंबर लिखिए।',
      ccLabel: 'देश का कोड', ccTop: 'सबसे ज़्यादा', ccAll: 'सभी देश',
      go: 'सुरक्षित डाउनलोड', busy: 'डाउनलोड शुरू हो रहा है…',
      note: 'यह साइन-अप नहीं है — न कोई अकाउंट, न पासवर्ड। हम इसे सिर्फ़ Invoiceo सेटअप करने में आपकी मदद और अपडेट भेजने के लिए इस्तेमाल करते हैं। आप कभी भी इसे हटाने के लिए कह सकते हैं।',
      privacy: 'गोपनीयता नीति',
      need: 'अपना ईमेल या फ़ोन / WhatsApp नंबर लिखिए।',
      badEmail: 'ईमेल पता जाँच लीजिए (जैसे name@gmail.com)।',
      badPhone: 'चुने गए देश के कोड के हिसाब से नंबर जाँच लीजिए।',
      badPhoneIn: 'नंबर जाँच लीजिए: भारत के मोबाइल नंबर 6, 7, 8 या 9 से शुरू होते हैं।',
      files: { windows: 'Windows इंस्टॉलर', mac: 'macOS ऐप', linux_deb: 'Linux (.deb)', linux_appimage: 'Linux (AppImage)' }
    },
    help: {
      windows: 'डाउनलोड पूरा होने पर फ़ाइल खोलिए। अगर <b>“Windows protected your PC”</b> दिखे, तो <b>More info</b> दबाइए, फिर <b>Run anyway</b>।',
      mac: 'फ़ाइल खोलकर Invoiceo को Applications में खींचिए। पहली बार macOS रोके तो <b>System Settings → Privacy &amp; Security</b> खोलकर <b>Open Anyway</b> दबाइए।',
      linux_deb: 'जिस फ़ोल्डर में डाउनलोड हुई है वहाँ <code>sudo apt install ./Invoiceo-Linux.deb</code> चलाइए।',
      linux_appimage: '<code>chmod +x Invoiceo-Linux.AppImage</code> चलाइए, फिर खोलिए।'
    }
  } : TA ? {
    soon: 'விரைவில்',
    phoneButton: 'லிங்கைக் கணினிக்கு அனுப்பு',
    sendText: 'Invoiceo — இலவச பில்லிங் சாஃப்ட்வேர். கணினியில் திறந்து டவுன்லோட் செய்யுங்கள்:',
    sendUrl: 'https://invoiceo.in/ta.html#download',
    copied: 'லிங்க் காப்பி ஆனது', copyPrompt: 'இந்த லிங்கை காப்பி செய்யுங்கள்:',
    downloadFor: function (n) { return n + '-க்கு டவுன்லோட்'; },
    phoneMeta: 'Invoiceo, Windows, macOS, Linux கணினிகளுக்கான டெஸ்க்டாப் ஆப். இன்ஸ்டால் செய்ய இந்தப் பக்கத்தை உங்கள் கணினியில் திறக்கவும்.',
    free: 'இலவசம்', version: 'பதிப்பு ', alsoBefore: ' · ', alsoAfter: '-க்கும் உண்டு', and: ' மற்றும் ',
    started: 'டவுன்லோட் தொடங்கிவிட்டது.', steps: 'முழு வழிமுறைகள்', stepsPage: '', close: 'மூடு',
    lead: {
      title: 'Invoiceo-வைப் பெறுங்கள்',
      sub: 'என்றும் இலவசம். இன்ஸ்டால் செய்ய உதவியும் புதிய அப்டேட்களும் எங்கே அனுப்ப வேண்டும் என்று சொல்லுங்கள்.',
      one: 'ஏதாவது ஒன்று போதும்', or: 'அல்லது',
      email: 'இமெயில்', phone: 'போன் / WhatsApp எண்',
      phoneHint: 'நாட்டுக் குறியீட்டைத் தேர்ந்தெடுத்து, பிறகு உங்கள் எண்ணை டைப் செய்யுங்கள்.',
      ccLabel: 'நாட்டுக் குறியீடு', ccTop: 'அதிகம் பயன்படுபவை', ccAll: 'எல்லா நாடுகளும்',
      go: 'பாதுகாப்பான டவுன்லோட்', busy: 'டவுன்லோட் தொடங்குகிறது…',
      note: 'இது பதிவு (sign-up) அல்ல — கணக்கும் இல்லை, பாஸ்வேர்டும் இல்லை. Invoiceo-வை அமைக்க உதவவும் புதிய அப்டேட்களைச் சொல்லவும் மட்டுமே இதைப் பயன்படுத்துவோம். எப்போது வேண்டுமானாலும் இதை நீக்கச் சொல்லலாம்.',
      privacy: 'தனியுரிமைக் கொள்கை',
      need: 'உங்கள் இமெயில் அல்லது போன் / WhatsApp எண்ணைக் கொடுங்கள்.',
      badEmail: 'இமெயில் முகவரியைச் சரிபாருங்கள் (உதா: name@gmail.com).',
      badPhone: 'தேர்ந்தெடுத்த நாட்டுக் குறியீட்டுக்கு ஏற்ப எண்ணைச் சரிபாருங்கள்.',
      badPhoneIn: 'எண்ணைச் சரிபாருங்கள்: இந்திய மொபைல் எண்கள் 6, 7, 8 அல்லது 9-ல் தொடங்கும்.',
      files: { windows: 'Windows இன்ஸ்டாலர்', mac: 'macOS ஆப்', linux_deb: 'Linux (.deb)', linux_appimage: 'Linux (AppImage)' }
    },
    help: {
      windows: 'டவுன்லோட் முடிந்ததும் ஃபைலைத் திறக்கவும். <b>“Windows protected your PC”</b> என்று வந்தால் <b>More info</b>, பிறகு <b>Run anyway</b> அழுத்தவும்.',
      mac: 'ஃபைலைத் திறந்து Invoiceo-வை Applications-க்குள் இழுத்து விடவும். முதல் முறை macOS தடுத்தால், <b>System Settings → Privacy &amp; Security</b> திறந்து <b>Open Anyway</b> அழுத்தவும்.',
      linux_deb: 'டவுன்லோட் ஆன ஃபோல்டரில் <code>sudo apt install ./Invoiceo-Linux.deb</code> இயக்கவும்.',
      linux_appimage: '<code>chmod +x Invoiceo-Linux.AppImage</code> இயக்கி, பிறகு திறக்கவும்.'
    }
  } : {
    soon: 'Coming soon',
    phoneButton: 'Send the link to my computer',
    sendText: 'Invoiceo, free billing software for your computer. Open this on your computer to download it:',
    sendUrl: 'https://invoiceo.in/download.html',
    copied: 'Link copied', copyPrompt: 'Copy this link:',
    downloadFor: function (n) { return 'Download for ' + n; },
    phoneMeta: 'Invoiceo is a desktop app for Windows, macOS and Linux. Open this page on your computer to install it.',
    free: 'Free', version: 'Version ', alsoBefore: ' · Also for ', alsoAfter: '', and: ' and ',
    started: 'Your download has started.', steps: 'Full install steps', stepsPage: 'download.html', close: 'Close',
    pics: 'See it with pictures', warnAnchor: 'windows-warning',
    lead: {
      title: 'Get Invoiceo',
      sub: 'Free forever. Tell us where to send setup help and updates.',
      one: 'One is enough', or: 'or',
      email: 'Email', phone: 'Phone / WhatsApp',
      phoneHint: 'Pick your country code, then type your number.',
      ccLabel: 'Country code', ccTop: 'Most used', ccAll: 'All countries',
      go: 'Secure download', busy: 'Starting your download…',
      note: 'Not a sign-up — no account, no password. We use this only to help you set up Invoiceo and to share updates. You can ask us to remove it anytime.',
      privacy: 'Privacy policy',
      need: 'Enter your email or your phone / WhatsApp number.',
      badEmail: 'Check this email address (for example, name@gmail.com).',
      badPhone: 'Check the number for the country code you picked.',
      badPhoneIn: 'Check the number: Indian mobile numbers start with 6, 7, 8 or 9.',
      files: { windows: 'Windows installer', mac: 'macOS app', linux_deb: 'Linux (.deb)', linux_appimage: 'Linux (AppImage)' }
    },
    help: {
      windows: 'Open the file when it has downloaded. If a blue window says <b>“Windows protected your PC”</b>, click <b>More info</b>, then <b>Run anyway</b>.',
      mac: 'Open the file and drag Invoiceo into Applications. The first time, macOS may block it: open <b>System Settings → Privacy &amp; Security</b> and click <b>Open Anyway</b>.',
      linux_deb: 'Install it with <code>sudo apt install ./Invoiceo-Linux.deb</code> in the folder you downloaded it to.',
      linux_appimage: 'Make it runnable with <code>chmod +x Invoiceo-Linux.AppImage</code>, then open it.'
    }
  };

  // Mobile menu
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.focus();
      }
    });
  }

  // Year in the footer
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  // Version / date
  document.querySelectorAll('[data-version]').forEach(function (el) { if (C.version) el.textContent = C.version; });
  document.querySelectorAll('[data-release-date]').forEach(function (el) { if (C.releaseDate) el.textContent = C.releaseDate; });

  // Links that come from config.js. data-hide-empty hides the element (or the
  // closest [data-block]) when the value is not set yet.
  function value(path) {
    return path.split('.').reduce(function (o, k) { return o && o[k]; }, C) || '';
  }
  document.querySelectorAll('[data-href]').forEach(function (el) {
    var url = value(el.getAttribute('data-href'));
    if (url) {
      el.setAttribute('href', url);
    } else {
      var block = el.closest('[data-block]') || el;
      if (el.hasAttribute('data-hide-empty')) {
        block.classList.add('hidden');
      } else {
        el.setAttribute('aria-disabled', 'true');
        el.setAttribute('title', T.soon);
        el.removeAttribute('href');
      }
    }
  });

  // The strip above the header: its messages (Invoiceo Pro, Multi-PC billing) take turns every 6 seconds,
  // and wait while the pointer or the keyboard is on them. With reduced motion only the first one shows.
  // Closing it is remembered in this browser; a click is counted (when analytics is on) as pro_bar_click or multipc_bar_click.
  (function () {
    var bar = document.querySelector('[data-announce]');
    if (!bar) return;
    var KEY = 'invoiceo-announce-pro';
    try { if (window.localStorage.getItem(KEY) === '1') bar.classList.add('hidden'); } catch (e) {}
    var x = bar.querySelector('[data-announce-close]');
    if (x) x.addEventListener('click', function () {
      bar.classList.add('hidden');
      try { window.localStorage.setItem(KEY, '1'); } catch (e) {}
    });
    var items = Array.prototype.slice.call(bar.querySelectorAll('.announce-link:not(.hidden)'));
    items.forEach(function (item) {
      item.addEventListener('click', function () {
        if (typeof window.gtag === 'function') window.gtag('event', item.getAttribute('data-announce-item') + '_bar_click', { page_path: location.pathname, transport_type: 'beacon' });
      });
    });
    var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (items.length < 2 || still) return;
    var on = 0;
    window.setInterval(function () {
      if (document.hidden || bar.classList.contains('hidden') || bar.matches(':hover') || bar.contains(document.activeElement)) return;
      items[on].classList.remove('is-on');
      on = (on + 1) % items.length;
      items[on].classList.add('is-on');
    }, 6000);
  })();

  // WhatsApp
  var wa = String(C.whatsapp || '').replace(/\D/g, '');
  document.querySelectorAll('[data-whatsapp]').forEach(function (el) {
    if (wa) {
      el.setAttribute('href', 'https://wa.me/' + wa);
    } else {
      (el.closest('[data-block]') || el).classList.add('hidden');
    }
  });
  // Indian numbers read as +91 98765 43210; others as +<digits>.
  var waShown = /^91\d{10}$/.test(wa) ? '+91 ' + wa.slice(2, 7) + ' ' + wa.slice(7) : (wa ? '+' + wa : '');
  document.querySelectorAll('[data-whatsapp-number]').forEach(function (n) { n.textContent = waShown; });

  // Embedded customization form
  var frame = document.getElementById('customization-form');
  if (frame) {
    var embed = value('forms.customizationEmbed');
    var missing = document.getElementById('customization-form-missing');
    var gate = document.getElementById('customization-form-gate');
    if (embed && gate) {   // a Google Form: loaded only when the visitor asks, so nothing from Google loads on the page view
      gate.classList.remove('hidden'); if (missing) missing.classList.add('hidden');
      gate.querySelector('button').addEventListener('click', function () { frame.src = embed; frame.classList.remove('hidden'); gate.classList.add('hidden'); });
    } else if (embed) { frame.src = embed; frame.classList.remove('hidden'); if (missing) missing.classList.add('hidden'); }
  }

  // Installer sizes
  document.querySelectorAll('[data-size]').forEach(function (el) {
    var s = value('sizes.' + el.getAttribute('data-size'));
    if (s) { el.textContent = ' · ' + s; }
  });

  // "Recommended for your computer"
  function detectOS() {
    var ua = (navigator.userAgent || '').toLowerCase();
    var platform = ((navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || '').toLowerCase();
    if (/android|iphone|ipad|ipod/.test(ua)) return 'mobile';
    // iPadOS Safari says "Macintosh"; a touch screen gives it away.
    if ((platform.indexOf('mac') > -1 || ua.indexOf('mac os') > -1) && navigator.maxTouchPoints > 1) return 'mobile';
    if (platform.indexOf('win') > -1 || ua.indexOf('windows') > -1) return 'windows';
    if (platform.indexOf('mac') > -1 || ua.indexOf('mac os') > -1) return 'mac';
    if (platform.indexOf('linux') > -1 || ua.indexOf('linux') > -1) return 'linux';
    return 'other';
  }
  var detected = detectOS();
  // The plans page (pro.html?os=windows|mac|linux|appimage) offers the installer picked on the home page,
  // which may be for another computer. On a phone it still offers to send the link.
  var picked = (/[?&]os=(windows|mac|linux|appimage)(?:&|$)/.exec(location.search) || [])[1] || '';
  if (detected === 'mobile') picked = '';
  var os = picked === 'appimage' ? 'linux' : (picked || detected);
  document.documentElement.setAttribute('data-os', os);   // site.css: which of the two buttons on the plans page stands out
  var names = { windows: 'Windows', mac: 'macOS', linux: 'Linux' };
  var sizeKey = { windows: 'windows', mac: 'mac', linux: 'linuxDeb' };
  var myCard = document.querySelector('[data-platform="' + os + '"]');

  if (os === 'mobile') {
    document.querySelectorAll('[data-mobile-note]').forEach(function (n) { n.classList.remove('hidden'); });
    document.querySelectorAll('[data-hero-send]').forEach(function (n) { n.classList.remove('hidden'); });
  }
  // Highlight the card for this computer (none on phones or unknown systems).
  document.querySelectorAll('[data-platform]').forEach(function (card) {
    card.classList.toggle('is-recommended', card === myCard && !!names[os]);
  });

  // Phones: Invoiceo installs on a computer, so a phone visitor sends the
  // download link to themselves (share menu, WhatsApp or copy) and opens it
  // there later. Counted as send_link (method: share / whatsapp / copy).
  function trackSend(method) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'send_link', { method: method, page_path: location.pathname, transport_type: 'beacon' });
    }
  }
  var canShare = typeof navigator.share === 'function';
  function shareLink() {
    navigator.share({ title: 'Invoiceo', text: T.sendText, url: T.sendUrl })
      .then(function () { trackSend('share'); }, function () {});
  }
  document.querySelectorAll('[data-send-share]').forEach(function (b) {
    if (!canShare) return;
    b.classList.remove('hidden');
    b.addEventListener('click', shareLink);
  });
  document.querySelectorAll('[data-send-whatsapp]').forEach(function (a) {
    // No number: WhatsApp asks who to send it to ("Message yourself" works).
    a.setAttribute('href', 'https://wa.me/?text=' + encodeURIComponent(T.sendText + ' ' + T.sendUrl));
    a.addEventListener('click', function () { trackSend('whatsapp'); });
  });
  document.querySelectorAll('[data-send-copy]').forEach(function (b) {
    b.addEventListener('click', function () {
      var label = b.querySelector('span');
      var done = function () {
        var old = label.textContent;
        label.textContent = T.copied;
        setTimeout(function () { label.textContent = old; }, 2000);
        trackSend('copy');
      };
      var manual = function () { window.prompt(T.copyPrompt, T.sendUrl); };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(T.sendUrl).then(done, manual);
      } else {
        manual();
      }
    });
  });

  // Hero button: the installer for this computer, or the download section.
  document.querySelectorAll('[data-os-download]').forEach(function (btn) {
    var label = btn.querySelector('[data-os-label]');
    var mark = btn.querySelector('[data-os-icon]');
    if (os === 'mobile') {
      // Opens the share menu; without one it goes to the download section,
      // where the WhatsApp and Copy link buttons are.
      if (label) label.textContent = T.phoneButton;
      if (canShare) {
        btn.addEventListener('click', function (e) { e.preventDefault(); shareLink(); });
      }
      return;
    }
    var target = myCard && myCard.querySelector('[data-primary-download]');
    if (!names[os] || !target) return;
    var image = picked === 'appimage' && myCard.querySelector('a[href$=".AppImage"]');
    if (image) target = image;
    // On the English home page the button opens the plans page (data-plans-link); elsewhere it is the installer itself.
    if (!btn.hasAttribute('data-plans-link')) btn.setAttribute('href', target.getAttribute('href'));
    if (label) label.textContent = image ? image.textContent.trim() : T.downloadFor(names[os]);
    var logo = myCard.querySelector('.tile svg');
    if (mark && logo) { mark.textContent = ''; mark.appendChild(logo.cloneNode(true)); }
  });

  // The small line under the hero buttons
  var meta = document.querySelector('[data-hero-meta]');
  if (meta) {
    if (os === 'mobile') {
      meta.textContent = T.phoneMeta;
    } else if (names[os] && myCard) {
      var size = value('sizes.' + sizeKey[os]);
      var others = Object.keys(names).filter(function (k) { return k !== os; }).map(function (k) { return names[k]; }).join(T.and);
      meta.textContent = [T.free, T.version + (C.version || ''), size, myCard.getAttribute('data-req-short')]
        .filter(Boolean).join(' · ') + T.alsoBefore;
      var more = document.createElement('a');
      more.href = '#download';
      more.textContent = others;
      meta.appendChild(more);
      if (T.alsoAfter) meta.appendChild(document.createTextNode(T.alsoAfter));
    }
  }

  // Install help that appears once a download starts
  function installer(href) {
    var m = /\/releases\/(?:latest\/)?download\/(?:[^/]+\/)?([^/?#]+)$/.exec(href);
    if (!m) return null;
    var file = m[1];
    var platform = /windows|\.exe$/i.test(file) ? 'windows'
      : /macos|\.dmg$/i.test(file) ? 'mac'
      : /\.deb$/i.test(file) ? 'linux_deb'
      : /\.appimage$/i.test(file) ? 'linux_appimage' : null;
    return platform ? { file: file, platform: platform } : null;
  }
  // [help text, anchor of the install steps]. The Tamil page has the steps on itself.
  var HELP = {
    windows: [T.help.windows, 'windows'],
    mac: [T.help.mac, 'macos'],
    linux_deb: [T.help.linux_deb, 'linux'],
    linux_appimage: [T.help.linux_appimage, 'linux']
  };
  var toast = null;
  function showHelp(platform) {
    var help = HELP[platform];
    if (!help) return;
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'dl-toast';
      toast.setAttribute('role', 'status');
      document.body.appendChild(toast);
    }
    toast.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>'
      + '<div><b>' + T.started + '</b> ' + help[0] + ' <a href="' + T.stepsPage + '#' + ((platform === 'windows' && T.warnAnchor) || help[1]) + '">' + ((platform === 'windows' && T.pics) || T.steps) + '</a></div>'
      + '<button type="button" aria-label="' + T.close + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>';
    toast.querySelector('button').addEventListener('click', function () { toast.remove(); toast = null; });
  }

  // Windows installer (English site): the visitor lands on the "Windows shows a blue warning? Here is what
  // to do" steps (download.html#windows-warning), because the unsigned installer will show that warning,
  // and the download starts there. On the Download page it starts at once and scrolls to the steps.
  // The download is started the way it always was (the page goes to the installer's address, which saves
  // the file and leaves the page where it is). The Tamil and Hindi pages keep their steps on the page itself.
  var WIN_KEY = 'invoiceo-win-help-dl';
  function windowsHelpFlow(href) {
    var target = document.getElementById(T.warnAnchor);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      try { window.history.replaceState(null, '', '#' + T.warnAnchor); } catch (e) {}
      window.setTimeout(function () { window.location.href = href; }, 400);
      return;
    }
    var stored = false;
    try { window.sessionStorage.setItem(WIN_KEY, href); stored = true; } catch (e) {}
    window.location.href = stored ? T.stepsPage + '#' + T.warnAnchor : href;
  }
  (function () {
    var href = null;
    try { href = window.sessionStorage.getItem(WIN_KEY); window.sessionStorage.removeItem(WIN_KEY); } catch (e) {}
    if (href && /^https:\/\/github\.com\//.test(href) && installer(href) && T.warnAnchor && document.getElementById(T.warnAnchor)) {
      window.setTimeout(function () { window.location.href = href; }, 800);
    }
  })();

  // Analytics: only when an ID is set in config.js, never on a local preview, and only after the visitor presses Accept in the
  // cookie box. Until then no analytics script is loaded and no cookie is set. The choice is kept in this browser (localStorage).
  var CC_KEY = 'invoiceo-cookie-choice';
  var LOCAL = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
  var CC_TEXT = {
    en: { t: 'Cookies', p: 'May we use Google Analytics cookies to count visits and download clicks? It helps us improve the site. Nothing is tracked unless you accept.', yes: 'Accept', no: 'Decline', more: 'Privacy policy', label: 'Cookie choice' },
    ta: { t: 'குக்கீகள்', p: 'வருகைகளையும் பதிவிறக்க கிளிக்குகளையும் எண்ண Google Analytics குக்கீகளைப் பயன்படுத்தலாமா? தளத்தை மேம்படுத்த இது உதவும். நீங்கள் ஏற்றுக்கொள்ளாவிட்டால் எதுவும் கண்காணிக்கப்படாது.', yes: 'ஏற்கிறேன்', no: 'வேண்டாம்', more: 'தனியுரிமைக் கொள்கை', label: 'குக்கீ தேர்வு' },
    hi: { t: 'कुकी', p: 'क्या हम विज़िट और डाउनलोड क्लिक गिनने के लिए Google Analytics कुकी इस्तेमाल कर सकते हैं? इससे साइट बेहतर बनाने में मदद मिलती है। आपके स्वीकार किए बिना कुछ भी ट्रैक नहीं होता।', yes: 'स्वीकार करें', no: 'मना करें', more: 'गोपनीयता नीति', label: 'कुकी का चुनाव' }
  };
  var CCT = CC_TEXT[(document.documentElement.lang || 'en').slice(0, 2)] || CC_TEXT.en;
  function ccGet() { try { return window.localStorage.getItem(CC_KEY); } catch (e) { return null; } }
  function ccSet(v) { try { window.localStorage.setItem(CC_KEY, v); } catch (e) {} }
  var analyticsOn = false;
  function startAnalytics() {
    if (analyticsOn || !C.analyticsId || LOCAL) return;
    analyticsOn = true;
    window['ga-disable-' + C.analyticsId] = false;
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(C.analyticsId);
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    // Visit counts only: no Google signals or ad personalisation.
    window.gtag('config', C.analyticsId, {
      anonymize_ip: true,
      allow_google_signals: false,
      allow_ad_personalization_signals: false
    });
  }
  function stopAnalytics() {          // declining: stop sending and remove the analytics cookies this site could have set
    if (C.analyticsId) window['ga-disable-' + C.analyticsId] = true;
    window.gtag = undefined;
    var host = location.hostname.split('.'), domains = ['', location.hostname, '.' + location.hostname];
    if (host.length > 2) domains.push('.' + host.slice(-2).join('.'));
    document.cookie.split(';').forEach(function (c) {
      var name = c.split('=')[0].trim();
      if (name.indexOf('_ga') === 0 || name === '_gid') domains.forEach(function (d) {
        document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + (d ? '; domain=' + d : '');
      });
    });
    analyticsOn = false;
  }
  var ccBox = null;
  function ccClose() { if (ccBox && ccBox.parentNode) ccBox.parentNode.removeChild(ccBox); ccBox = null; }
  function ccOpen() {
    if (!C.analyticsId || ccBox) return;
    ccBox = document.createElement('div');
    ccBox.className = 'cc';
    ccBox.setAttribute('role', 'region');
    ccBox.setAttribute('aria-label', CCT.label);
    ccBox.innerHTML = '<p class="cc-t">' + CCT.t + '</p><p>' + CCT.p + ' <a href="' + (LANG_HOME_PRE() + 'privacy.html') + '">' + CCT.more + '</a></p>' +
      '<div class="cc-btns"><button type="button" class="btn btn-secondary" data-cc="no">' + CCT.no + '</button><button type="button" class="btn btn-primary" data-cc="yes">' + CCT.yes + '</button></div>';
    ccBox.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('[data-cc]');
      if (!b) return;
      var yes = b.getAttribute('data-cc') === 'yes';
      ccSet(yes ? 'yes' : 'no');
      if (yes) startAnalytics(); else stopAnalytics();
      ccClose();
    });
    document.body.appendChild(ccBox);
    var first = ccBox.querySelector('[data-cc="no"]');
  }
  function LANG_HOME_PRE() { return /\/(index\.html)?$/.test(location.pathname) || /\/(ta|hi)\.html$/.test(location.pathname) ? '' : '/'; }
  document.addEventListener('click', function (e) {
    var l = e.target.closest && e.target.closest('[data-cookie-settings]');
    if (!l) return;
    e.preventDefault();
    ccOpen();
  });
  if (C.analyticsId) {
    // The page says whether the cookie box is on (build_website.py: CONSENT_BANNER). Off: analytics runs for everyone, no box.
    if (document.body.getAttribute('data-consent') !== 'on') startAnalytics();
    else {
      var choice = ccGet();
      if (choice === 'yes') startAnalytics();
      else if (choice !== 'no') window.setTimeout(ccOpen, 700);
    }
  }

  // Download tracking (only sends anything when analytics is on).
  //   download_click       an installer download starting (GitHub release file): straight away for a visitor who
  //                        already filled in the download form, or after "Secure download" (lead_form: shown)
  //   download_page_click  a click on a link that leads to the Download page or section
  //   lead_form            the download form opening or being closed without a download (action: open / close)
  //   lead_submit          the form sent: which fields were filled in (email / phone / both), never what was typed
  function placement(a) {
    if (a.closest('.site-header')) return 'header';
    if (a.closest('.site-footer')) return 'footer';
    if (a.closest('.dl-toast')) return 'install_help';
    if (a.closest('[data-platform]')) return 'platform_card';
    if (a.closest('.hero')) return 'hero';
    if (a.closest('.cta-band')) return 'cta_band';
    var section = a.closest('section[id]');
    return section ? section.id : 'page_body';
  }
  function track(name, params) {
    if (typeof window.gtag !== 'function') return;
    params.page_path = location.pathname;
    params.transport_type = 'beacon';
    window.gtag('event', name, params);
  }

  // ── Download form: before the first download, an email or a phone / WhatsApp number (one is enough) ──
  // Not an account: it only lets us send setup help and updates. It goes to our Cloudflare worker
  // (config.js leadUrl; empty = no form, downloads start straight away). Our server never blocks a
  // download: if it does not answer in 3 seconds the download starts anyway, and what was typed waits
  // in this browser to be sent once more on the next page. After that, this browser downloads directly.
  var LEAD_DONE = 'invoiceo-lead-done', LEAD_QUEUE = 'invoiceo-lead-queue', LEAD_URL = 'invoiceo-lead-url';
  function lsGet(k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { if (v === null) window.localStorage.removeItem(k); else window.localStorage.setItem(k, v); } catch (e) {} }
  var leadUrl = C.leadUrl || '';
  if (LOCAL) {
    // Testing on this computer only: ?leadUrl=http://127.0.0.1:8787/v1/lead sends the form to a local worker
    // (remembered in this browser; ?leadUrl= alone goes back to config.js), ?leadReset shows the form again.
    var qs = new URLSearchParams(location.search);
    if (qs.has('leadUrl')) lsSet(LEAD_URL, qs.get('leadUrl') || null);
    if (qs.has('leadReset')) { lsSet(LEAD_DONE, null); lsSet(LEAD_QUEUE, null); }
    leadUrl = lsGet(LEAD_URL) || leadUrl;
  }
  // The same rules as the worker (tool/telemetry/worker.js), so whatever the form accepts is stored.
  var EMAIL_RE = /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]{1,64}@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)*\.[a-z]{2,24}$/;
  function normEmail(v) {
    v = (v || '').trim().toLowerCase();
    if (!v) return '';
    return v.length <= 254 && EMAIL_RE.test(v) ? v : null;
  }
  // Country codes for the phone field's dropdown: the most used first, then every country.
  var CC_TOP = 'India|91,United Arab Emirates|971,Saudi Arabia|966,Qatar|974,Kuwait|965,Oman|968,Bahrain|973,Singapore|65,Malaysia|60,Sri Lanka|94,Nepal|977,Bangladesh|880,United States|1,Canada|1,United Kingdom|44,Australia|61';
  var CC_ALL = 'Afghanistan|93,Albania|355,Algeria|213,Andorra|376,Angola|244,Argentina|54,Armenia|374,Australia|61,Austria|43,Azerbaijan|994,Bahamas|1,Bahrain|973,Bangladesh|880,Barbados|1,Belarus|375,Belgium|32,Belize|501,Benin|229,Bhutan|975,Bolivia|591,Bosnia and Herzegovina|387,Botswana|267,Brazil|55,Brunei|673,Bulgaria|359,Burkina Faso|226,Burundi|257,Cambodia|855,Cameroon|237,Canada|1,Chad|235,Chile|56,China|86,Colombia|57,Congo|242,Costa Rica|506,Croatia|385,Cuba|53,Cyprus|357,Czechia|420,Denmark|45,Djibouti|253,Dominican Republic|1,DR Congo|243,Ecuador|593,Egypt|20,El Salvador|503,Eritrea|291,Estonia|372,Eswatini|268,Ethiopia|251,Fiji|679,Finland|358,France|33,Gabon|241,Gambia|220,Georgia|995,Germany|49,Ghana|233,Greece|30,Guatemala|502,Guinea|224,Guyana|592,Haiti|509,Honduras|504,Hong Kong|852,Hungary|36,Iceland|354,India|91,Indonesia|62,Iran|98,Iraq|964,Ireland|353,Israel|972,Italy|39,Ivory Coast|225,Jamaica|1,Japan|81,Jordan|962,Kazakhstan|7,Kenya|254,Kuwait|965,Kyrgyzstan|996,Laos|856,Latvia|371,Lebanon|961,Lesotho|266,Liberia|231,Libya|218,Lithuania|370,Luxembourg|352,Macau|853,Madagascar|261,Malawi|265,Malaysia|60,Maldives|960,Mali|223,Malta|356,Mauritania|222,Mauritius|230,Mexico|52,Moldova|373,Monaco|377,Mongolia|976,Montenegro|382,Morocco|212,Mozambique|258,Myanmar|95,Namibia|264,Nepal|977,Netherlands|31,New Zealand|64,Nicaragua|505,Niger|227,Nigeria|234,North Macedonia|389,Norway|47,Oman|968,Pakistan|92,Palestine|970,Panama|507,Papua New Guinea|675,Paraguay|595,Peru|51,Philippines|63,Poland|48,Portugal|351,Qatar|974,Romania|40,Russia|7,Rwanda|250,Saudi Arabia|966,Senegal|221,Serbia|381,Seychelles|248,Sierra Leone|232,Singapore|65,Slovakia|421,Slovenia|386,Somalia|252,South Africa|27,South Korea|82,South Sudan|211,Spain|34,Sri Lanka|94,Sudan|249,Suriname|597,Sweden|46,Switzerland|41,Syria|963,Taiwan|886,Tajikistan|992,Tanzania|255,Thailand|66,Togo|228,Trinidad and Tobago|1,Tunisia|216,Turkey|90,Turkmenistan|993,Uganda|256,Ukraine|380,United Arab Emirates|971,United Kingdom|44,United States|1,Uruguay|598,Uzbekistan|998,Venezuela|58,Vietnam|84,Yemen|967,Zambia|260,Zimbabwe|263';
  function ccOptions(list) {
    return list.split(',').map(function (x) {
      var p = x.split('|');
      return '<option value="' + p[1] + '">' + p[0] + ' (+' + p[1] + ')</option>';
    }).join('');
  }
  // + and digits. A number typed with + (or 00) keeps its own country code; otherwise the code picked
  // in the dropdown (cc) goes in front. India: 10 digits starting with 6-9 (a leading 0 or 91 is fine).
  function normPhone(v, cc) {
    cc = cc || '91';
    v = (v || '').trim();
    if (!v) return '';
    if (v.length > 32 || !/^[+\d\s().-]+$/.test(v)) return null;
    var d = v.replace(/[\s().-]/g, ''), intl = false;
    if (d.charAt(0) === '+') { intl = true; d = d.slice(1); }
    else if (d.slice(0, 2) === '00') { intl = true; d = d.slice(2); }
    if (!/^\d+$/.test(d)) return null;
    if (!intl && cc !== '91') {
      d = d.replace(/^0+/, '');
      if (d.slice(0, cc.length) === cc && d.length > cc.length + 6) d = d.slice(cc.length);
      if (d.length < 4 || d.length > 14) return null;
      d = cc + d;
      intl = true;
    }
    if (!intl) {
      if (d.length === 11 && d.charAt(0) === '0') d = d.slice(1);
      else if (d.length === 12 && d.slice(0, 2) === '91') d = d.slice(2);
      if (!/^[6-9]\d{9}$/.test(d)) return null;
      d = '91' + d;
    }
    if (d.length === 13 && d.slice(0, 3) === '910') d = '91' + d.slice(3);
    if (d.slice(0, 2) === '91' && !/^91[6-9]\d{9}$/.test(d)) return null;
    if (d.length < 8 || d.length > 15 || d.charAt(0) === '0') return null;
    return '+' + d;
  }
  // The message for a number normPhone refused: an Indian number of the right length that does not
  // start with 6-9 gets its own message (the usual mistake); anything else, the general one.
  function phoneMsg(v, cc) {
    return (cc || '91') === '91' && /^(\+91|0091|91|0)?[0-5]\d{9}$/.test((v || '').replace(/[\s().-]/g, '')) ? L.badPhoneIn : L.badPhone;
  }
  // result: 'sent' (stored), 'rejected' (the server said no: sending again would not help), 'failed' (no answer)
  function sendLead(data, ms, done) {
    var over = false;
    function finish(r) { if (!over) { over = true; done(r); } }
    if (!leadUrl || !window.fetch) { finish('failed'); return; }
    var ctl = window.AbortController ? new AbortController() : null;
    var timer = window.setTimeout(function () { if (ctl) ctl.abort(); finish('failed'); }, ms);
    window.fetch(leadUrl, {
      method: 'POST', mode: 'cors', credentials: 'omit', keepalive: true,
      headers: { 'Content-Type': 'text/plain;charset=UTF-8' },   // a "simple" request: no extra preflight round trip
      body: JSON.stringify(data), signal: ctl ? ctl.signal : undefined
    }).then(function (r) {
      window.clearTimeout(timer);
      finish(r.ok ? 'sent' : r.status >= 400 && r.status < 500 && r.status !== 408 && r.status !== 429 ? 'rejected' : 'failed');
    }, function () { window.clearTimeout(timer); finish('failed'); });
  }
  // A form that could not be sent last time: one more try, then it is forgotten either way.
  (function () {
    var q = lsGet(LEAD_QUEUE);
    if (!q) return;
    lsSet(LEAD_QUEUE, null);
    if (!leadUrl) return;
    try { sendLead(JSON.parse(q), 10000, function () {}); } catch (e) {}
  })();

  var SIZE_KEY = { windows: 'windows', mac: 'mac', linux_deb: 'linuxDeb', linux_appimage: 'linuxAppImage' };
  var SVG = function (inner, extra) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"' + (extra || '') + '>' + inner + '</svg>';
  };
  var ICON_X = SVG('<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>');
  var ICON_DL = SVG('<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>');
  var ICON_SHIELD = SVG('<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/>');
  var ICON_MAIL = SVG('<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>');
  var ICON_PHONE = SVG('<rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/>');
  var ICON_LOCK = SVG('<rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>');

  var L = T.lead;
  var gate = null, gateFor = null, gateOpener = null, gateBusy = false, gateTried = false;
  function startDownload(href, file, where, form) {
    track('download_click', { platform: file.platform, file_name: file.file, placement: where, detected_os: detected, lead_form: form });
    if (file.platform === 'windows' && T.warnAnchor) { windowsHelpFlow(href); return; }
    showHelp(file.platform);
    window.location.href = href;
  }
  function gateClose(how) {
    if (!gate) return;
    if (how) track('lead_form', { action: 'close', how: how, platform: gateFor.file.platform, placement: gateFor.where });
    document.removeEventListener('keydown', gateKey, true);
    document.documentElement.classList.remove('dlf-open');
    gate.remove();
    gate = null; gateFor = null; gateBusy = false; gateTried = false;
    if (gateOpener && gateOpener.focus && document.contains(gateOpener)) gateOpener.focus();
    gateOpener = null;
  }
  function gateKey(e) {
    if (!gate) return;
    if (e.key === 'Escape') { e.preventDefault(); if (!gateBusy) gateClose('esc'); return; }
    if (e.key !== 'Tab') return;
    var f = Array.prototype.filter.call(gate.querySelectorAll('button, input, a[href]'), function (el) {
      return el.tabIndex >= 0 && !el.disabled && el.offsetParent !== null;
    });
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (!gate.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
    else if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
  // ── The Pro window on the download page (build_website.py: pro_popup) ──
  // Windows computers only (Pro runs on Windows), once a day in each browser, until the end of the offer's last
  // day in India. It waits for a quiet moment, and stays away when the visitor is already downloading.
  // Testing on this computer: ?proPopup shows it again, on any system.
  var PRO_SEEN = 'invoiceo-pro-popup';
  var proTpl = document.getElementById('pro-pop');
  var proPop = null, proFrom = null;
  function proToday() { var d = new Date(Date.now()); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
  function proClose(how) {
    if (!proPop) return;
    track('pro_popup', { action: how });
    document.removeEventListener('keydown', proKey, true);
    document.documentElement.classList.remove('dlf-open');
    proPop.remove();
    proPop = null;
    if (how === 'free') {
      // To the free download: the button for this computer, in view and ready for the Enter key.
      var free = document.querySelector('[data-platform="windows"] a[href*="releases"]') || document.getElementById('free-downloads');
      if (free) { free.scrollIntoView({ block: 'center' }); free.focus({ preventScroll: true }); }
    } else if (proFrom && proFrom.focus) proFrom.focus({ preventScroll: true });
    proFrom = null;
  }
  function proKey(e) {
    if (!proPop) return;
    if (e.key === 'Escape') { e.preventDefault(); proClose('esc'); return; }
    if (e.key !== 'Tab') return;
    var f = proPop.querySelectorAll('button, a[href]'), first = f[0], last = f[f.length - 1];
    if (!proPop.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
    else if (e.shiftKey && (document.activeElement === first || document.activeElement.tabIndex < 0)) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
  function proOpen() {
    if (gate || proPop || document.querySelector('.dl-toast, .mile')) return;
    lsSet(PRO_SEEN, proToday());
    proFrom = document.activeElement;
    proPop = document.importNode(proTpl.content, true).querySelector('.ppop');
    document.body.appendChild(proPop);
    document.documentElement.classList.add('dlf-open');
    proPop.addEventListener('click', function (e) {
      if (e.target === proPop) { proClose('outside'); return; }
      var b = e.target.closest('[data-ppop]');
      if (!b) return;
      var how = b.getAttribute('data-ppop');
      if (how === 'buy' || how === 'see') track('pro_popup', { action: how });   // the link itself does the rest
      else proClose(how);
    });
    document.addEventListener('keydown', proKey, true);
    proPop.querySelector('.ppop-card').focus({ preventScroll: true });
    track('pro_popup', { action: 'open' });
  }
  if (proTpl && proTpl.content) {
    var proTest = LOCAL && /[?&]proPopup/.test(location.search);
    var proEnds = Date.parse(proTpl.getAttribute('data-until') + 'T23:59:59+05:30');
    if (proTest || (detected === 'windows' && Date.now() <= proEnds && lsGet(PRO_SEEN) !== proToday())) window.setTimeout(proOpen, 900);
  }

  function gateOpen(a, file) {
    if (gate) return;
    gateOpener = a;
    gateFor = { href: a.href, file: file, where: placement(a) };
    var size = value('sizes.' + SIZE_KEY[file.platform]);
    var card = document.querySelector('[data-platform="' + (file.platform === 'mac' ? 'mac' : file.platform === 'windows' ? 'windows' : 'linux') + '"] .tile svg');
    gate = document.createElement('div');
    gate.className = 'dlf';
    gate.innerHTML =
      '<div class="dlf-card" role="dialog" aria-modal="true" aria-labelledby="dlf-title" aria-describedby="dlf-sub">' +
        '<button type="button" class="dlf-x" aria-label="' + T.close + '">' + ICON_X + '</button>' +
        '<div class="dlf-head">' +
          '<span class="dlf-badge">' + ICON_DL + '</span>' +
          '<h2 id="dlf-title" class="dlf-title">' + L.title + '</h2>' +
          '<p id="dlf-sub" class="dlf-sub">' + L.sub + '</p>' +
          '<p class="dlf-file"><span class="dlf-file-ic"></span><span>' + L.files[file.platform] + (size ? ' · ' + size : '') + '</span></p>' +
        '</div>' +
        '<form class="dlf-form" novalidate>' +
          '<div class="dlf-field" data-f="email">' +
            '<label for="dlf-email">' + L.email + '</label>' +
            '<div class="dlf-input"><span class="dlf-pre dlf-pre-ic">' + ICON_MAIL + '</span>' +
              '<input id="dlf-email" name="email" type="email" autocomplete="email" inputmode="email" autocapitalize="off" spellcheck="false" maxlength="254" placeholder="name@example.com" aria-describedby="dlf-email-err"></div>' +
            '<p class="dlf-err" id="dlf-email-err" hidden></p>' +
          '</div>' +
          '<div class="dlf-or" aria-hidden="true"><span>' + L.or + '</span></div>' +
          '<div class="dlf-field" data-f="phone">' +
            '<label for="dlf-phone">' + L.phone + '</label>' +
            '<div class="dlf-input dlf-tel"><span class="dlf-pre dlf-pre-ic">' + ICON_PHONE + '</span><span class="dlf-ccw"><span class="dlf-cc" aria-hidden="true">+91</span><svg class="dlf-cc-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10l5 5 5-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
                '<select id="dlf-cc" aria-label="' + L.ccLabel + '"><optgroup label="' + L.ccTop + '">' + ccOptions(CC_TOP) + '</optgroup><optgroup label="' + L.ccAll + '">' + ccOptions(CC_ALL) + '</optgroup></select></span>' +
              '<input id="dlf-phone" name="phone" type="tel" autocomplete="tel" inputmode="tel" maxlength="24" placeholder="98765 43210" aria-describedby="dlf-phone-hint dlf-phone-err"></div>' +
            '<p class="dlf-hint" id="dlf-phone-hint">' + L.phoneHint + '</p>' +
            '<p class="dlf-err" id="dlf-phone-err" hidden></p>' +
          '</div>' +
          '<div class="dlf-hp" aria-hidden="true"><label for="dlf-website">Website</label><input id="dlf-website" name="website" type="text" tabindex="-1" autocomplete="off"></div>' +
          '<p class="dlf-err dlf-need" id="dlf-need" role="alert" hidden></p>' +
          '<button type="submit" class="btn btn-primary btn-lg btn-block dlf-go"><span class="dlf-spin" aria-hidden="true"></span>' + ICON_SHIELD + '<span class="dlf-go-t">' + L.go + '</span></button>' +
          '<p class="dlf-note"><span class="dlf-note-ic">' + ICON_LOCK + '</span><span>' + L.note + ' <a href="/privacy.html#if-you-leave-your-email-or-phone-when-downloading" target="_blank" rel="noopener">' + L.privacy + '</a></span></p>' +
        '</form>' +
      '</div>';
    if (card) gate.querySelector('.dlf-file-ic').appendChild(card.cloneNode(true));
    document.body.appendChild(gate);
    document.documentElement.classList.add('dlf-open');
    var form = gate.querySelector('form');
    var phone = gate.querySelector('#dlf-phone');
    var tel = gate.querySelector('.dlf-tel');
    var ccSel = gate.querySelector('#dlf-cc');
    function ccShown() { tel.classList.toggle('is-intl', /^\s*(\+|00)/.test(phone.value)); }
    phone.addEventListener('input', ccShown);
    ccSel.addEventListener('change', function () {
      gate.querySelector('.dlf-cc').textContent = '+' + ccSel.value;
      phone.placeholder = ccSel.value === '91' ? '98765 43210' : '';
      if (gateTried) check(false);
      phone.focus();
    });
    form.addEventListener('input', function () { if (gateTried) check(false); });
    form.addEventListener('submit', gateSubmit);
    gate.querySelector('.dlf-x').addEventListener('click', function () { if (!gateBusy) gateClose('x'); });
    document.addEventListener('keydown', gateKey, true);
    gate.querySelector('#dlf-email').focus();
    track('lead_form', { action: 'open', platform: file.platform, placement: gateFor.where });
  }
  function showErr(id, msg) {
    var p = gate.querySelector('#' + id);
    p.textContent = msg || '';
    p.hidden = !msg;
  }
  // Checks the two fields; shows the messages. Returns {email, phone} or null.
  function check(focus) {
    var e = gate.querySelector('#dlf-email'), p = gate.querySelector('#dlf-phone');
    var cc = (gate.querySelector('#dlf-cc') || {}).value || '91';
    var email = normEmail(e.value), phone = normPhone(p.value, cc);
    var none = email === '' && phone === '';
    showErr('dlf-email-err', email === null ? L.badEmail : '');
    showErr('dlf-phone-err', phone === null ? phoneMsg(p.value, cc) : '');
    showErr('dlf-need', none ? L.need : '');
    e.setAttribute('aria-invalid', email === null || none ? 'true' : 'false');
    p.setAttribute('aria-invalid', phone === null || none ? 'true' : 'false');
    if (none) e.setAttribute('aria-describedby', 'dlf-email-err dlf-need'); else e.setAttribute('aria-describedby', 'dlf-email-err');
    if (email === null || phone === null || none) {
      if (focus) (email === null || none ? e : p).focus();
      return null;
    }
    return { email: email, phone: phone };
  }
  function gateSubmit(ev) {
    ev.preventDefault();
    if (gateBusy) return;
    gateTried = true;
    var v = check(true);
    if (!v) return;
    gateBusy = true;
    var go = gate.querySelector('.dlf-go');
    go.classList.add('is-busy');
    go.setAttribute('aria-disabled', 'true');
    go.querySelector('.dlf-go-t').textContent = L.busy;
    gate.querySelectorAll('input').forEach(function (i) { i.readOnly = true; });
    var f = gateFor;
    var data = {
      email: v.email, phone: v.phone, platform: f.file.platform, file: f.file.file,
      page: location.pathname, lang: (document.documentElement.lang || 'en').slice(0, 2), placement: f.where,
      hp: gate.querySelector('#dlf-website').value
    };
    var t0 = Date.now();
    sendLead(data, 3000, function (result) {
      if (result === 'failed') lsSet(LEAD_QUEUE, JSON.stringify(data));
      lsSet(LEAD_DONE, new Date().toISOString().slice(0, 10));
      track('lead_submit', { platform: f.file.platform, placement: f.where, fields: v.email && v.phone ? 'both' : v.email ? 'email' : 'phone', result: result === 'failed' ? 'queued' : result });
      window.setTimeout(function () {
        gateClose(null);
        startDownload(f.href, f.file, f.where, 'shown');
      }, Math.max(0, 600 - (Date.now() - t0)));     // long enough to see the spinner
    });
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || (gate && gate.contains(a))) return;
    var href = a.href;
    var file = installer(href);
    if (file) {
      if (leadUrl && !lsGet(LEAD_DONE)) {
        e.preventDefault();
        gateOpen(a, file);
        return;
      }
      track('download_click', { platform: file.platform, file_name: file.file, placement: placement(a), detected_os: detected, lead_form: leadUrl ? 'skipped' : 'off' });
      if (file.platform === 'windows' && T.warnAnchor) { e.preventDefault(); windowsHelpFlow(href); return; }
      showHelp(file.platform);
    } else if (a.hasAttribute('data-plans-link') || /\/download\.html(?:[?#]|$)|#download$/.test(href)) {
      track('download_page_click', {
        placement: placement(a),
        link_text: (a.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 60),
        detected_os: detected
      });
    }
  });
})();

/* First-visit poster ("Help us reach 5,000 downloads", with the count so far). English home page only.
   The number comes from config.js (milestone.downloads), or from the live counter further down when that
   is higher (rounded down to a full hundred). Nothing shows when config.js has no number, so the page never
   states a figure that has not been checked. Shown once per browser for each number in config.js and for
   each new thousand the live count reaches; ?milestone on the address shows it again for a preview. */
(function () {
  'use strict';
  var C = window.INVOICEO || {};
  var M = C.milestone || {};
  var n = parseInt(M.downloads, 10);
  if (!n || n < 1) return;
  if (document.documentElement.lang !== 'en') return;
  if (!/^\/(index\.html)?$/.test(location.pathname)) return;
  var key = 'invoiceo_milestone_' + n, live = false;
  // The live counter leaves its count in this browser (at most an hour old).
  function useLive() {
    var v = null;
    try { v = JSON.parse(localStorage.getItem('invoiceo_dl_live') || 'null'); } catch (e) {}
    if (!v || !(v.n >= n) || Date.now() - v.t >= 3600 * 1000) return;
    var thousand = Math.floor(v.n / 1000) * 1000;
    if (thousand > n) key = 'invoiceo_milestone_' + thousand;
    n = Math.floor(v.n / 100) * 100;
    live = true;
  }
  function seen() { try { return !preview && !!localStorage.getItem(key); } catch (e) { return true; } }
  var preview = /[?&]milestone(?:[=&]|$)/.test(location.search);
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var root = null, opener = null;

  function remember() { try { localStorage.setItem(key, '1'); } catch (e) {} }
  function track(action) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'milestone_poster', { action: action, milestone: n, transport_type: 'beacon' });
    }
  }
  function close(action) {
    if (!root) return;
    remember();
    track(action);
    document.documentElement.classList.remove('mile-open');
    root.classList.add('mile-out');
    var gone = root;
    root = null;
    document.removeEventListener('keydown', onKey, true);
    setTimeout(function () { gone.remove(); }, reduce ? 0 : 220);
    if (opener && opener.focus) opener.focus();
  }
  function onKey(e) {
    if (!root) return;
    if (e.key === 'Escape') { e.preventDefault(); close('dismiss'); return; }
    if (e.key !== 'Tab') return;
    var f = root.querySelectorAll('a[href], button');
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
  function confetti(box) {
    var colours = ['#2f6fe4', '#14b8a6', '#f59e0b', '#7c5cf0', '#e11d48', '#60a5fa'];
    for (var i = 0; i < 22; i++) {
      var c = document.createElement('i');
      var size = 6 + Math.random() * 6;
      c.style.cssText = 'left:' + (Math.random() * 100).toFixed(1) + '%;width:' + size.toFixed(1) + 'px;height:' +
        (size * (Math.random() > 0.5 ? 1 : 0.45)).toFixed(1) + 'px;background:' + colours[i % colours.length] +
        ';animation-delay:' + (Math.random() * 1.4).toFixed(2) + 's;animation-duration:' +
        (2.6 + Math.random() * 1.8).toFixed(2) + 's;--dx:' + (Math.random() * 90 - 45).toFixed(0) + 'px';
      box.appendChild(c);
    }
  }
  function countUp(el, to) {
    if (reduce) { el.textContent = to.toLocaleString('en-IN'); return; }
    var start = null, ms = 1500;
    function step(t) {
      if (start === null) start = t;
      var k = Math.min(1, (t - start) / ms);
      var eased = 1 - Math.pow(1 - k, 3);
      el.textContent = Math.round(to * eased).toLocaleString('en-IN');
      if (k < 1) window.requestAnimationFrame(step);
    }
    window.requestAnimationFrame(step);
  }
  function open() {
    if (root) return;
    // The download form is already open (someone clicked Download first): no poster on this visit.
    if (document.querySelector('.dlf')) return;
    useLive();                      // by now the live counter has usually answered
    if (seen()) return;
    opener = document.activeElement;
    var goal = parseInt(M.goal, 10);
    var goalMode = goal > n;
    var fmt = function (v) { return v.toLocaleString('en-IN'); };
    var pct = goalMode ? Math.max(3, Math.min(100, Math.round(n * 100 / goal))) : 0;
    var asOf = live ? 'Counted today.' : M.asOf ? 'Counted up to ' + M.asOf + '.' : '';
    root = document.createElement('div');
    root.className = 'mile';
    var head = goalMode
      ? '<p class="mile-eyebrow">Help us reach</p>' +
        '<h2 id="mile-title" class="mile-title"><span class="mile-big">' + fmt(goal) + '</span><span class="mile-unit">downloads</span></h2>' +
        '<div class="mile-bar" aria-hidden="true"><span style="--to:' + pct + '%"></span></div>' +
        '<p class="mile-so"><i></i><span><b class="mile-num">0</b><b>+</b> downloads so far</span></p>'
      : '<p class="mile-eyebrow">Thank you</p>' +
        '<h2 id="mile-title" class="mile-title"><span class="mile-just">Just crossed</span><span class="mile-big"><span class="mile-num">0</span>+</span><span class="mile-unit">downloads</span></h2>';
    root.innerHTML =
      '<div class="mile-card" role="dialog" aria-modal="true" aria-labelledby="mile-title">' +
      '<button type="button" class="mile-x" aria-label="Close"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>' +
      '<div class="mile-confetti" aria-hidden="true"></div>' +
      '<div class="mile-doc d1" aria-hidden="true"><b>INVOICE INV-00021</b><i></i><i></i><span>€ 4,495.00 <em>PAID</em></span></div>' +
      '<div class="mile-doc d2" aria-hidden="true"><b>RECEIPT · 80 MM</b><i></i><i></i><span>£ 1,036.50 <em>PAID</em></span></div>' +
      '<div class="mile-logo"><img src="assets/images/logo.png" alt="Invoiceo" width="196" height="68"></div>' +
      head +
      '<p class="mile-sub">Free billing software for your computer.</p>' +
      '<ul class="mile-checks"><li>No account needed</li><li>No invoice limit</li><li>Works offline</li></ul>' +
      '<div class="mile-actions"><a class="mile-cta" href="pro.html">Download free</a></div>' +
      (asOf ? '<p class="mile-note">' + asOf + '</p>' : '') +
      '</div>';
    document.body.appendChild(root);
    document.documentElement.classList.add('mile-open');
    var title = root.querySelector('.mile-title');
    if (goalMode) title.setAttribute('aria-label', 'Help us reach ' + fmt(goal) + ' downloads. ' + fmt(n) + ' plus so far.');
    else title.setAttribute('aria-label', 'Just crossed ' + fmt(n) + ' plus downloads');
    if (!reduce) confetti(root.querySelector('.mile-confetti'));
    countUp(root.querySelector('.mile-num'), n);
    root.querySelector('.mile-x').addEventListener('click', function () { close('close'); });
    root.querySelector('.mile-cta').addEventListener('click', function () { remember(); track('download'); });
    root.addEventListener('click', function (e) { if (e.target === root) close('backdrop'); });
    document.addEventListener('keydown', onKey, true);
    root.querySelector('.mile-cta').focus();
    track('view');
  }
  setTimeout(open, preview ? 600 : 3500);
})();

/* Screens as tabs. The gallery is plain HTML (every screen and caption is in the page);
   with JavaScript it becomes a tab list, one screen at a time. Whenever the tab bar is on screen the
   tabs play by themselves, left to right, a few seconds apart. A click or arrow key switches to that
   screen and holds it for a while, then the tabs carry on from there. Not for visitors who ask for
   less motion. */
(function () {
  var shots = document.querySelector('.shots');
  if (!shots || !shots.querySelectorAll) return;
  var figs = Array.prototype.slice.call(shots.children).filter(function (el) { return el.classList.contains('shot'); });
  if (figs.length < 2) return;
  var DELAY = 3000;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var list = document.createElement('div');
  list.className = 'tab-list';
  list.setAttribute('role', 'tablist');
  list.style.setProperty('--tab-delay', DELAY + 'ms');
  var HOLD = 5000;                                   // after a click, wait this long before playing on
  var ICONS = [   // one small outline icon per screen, in the order of the tabs
    '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M12 12v6M9 15h6"/>',
    '<line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><circle cx="4" cy="6" r="1"/><circle cx="4" cy="12" r="1"/><circle cx="4" cy="18" r="1"/>',
    '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><path d="M3.3 7L12 12l8.7-5M12 22V12"/>',
    '<path d="M3 3v18h18"/><path d="M7 15l4-5 3 3 5-7"/>',
    '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><line x1="9" y1="13" x2="15" y2="13"/><line x1="9" y1="17" x2="15" y2="17"/>',
    '<path d="M6 2v20l3-2 3 2 3-2 3 2V2z"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="9" y1="12" x2="15" y2="12"/>'
  ];
  var ind = document.createElement('span');
  ind.className = 'tab-ind';
  ind.setAttribute('aria-hidden', 'true');
  list.appendChild(ind);
  var tabs = [], current = 0, timer = 0, holdTimer = 0, inView = false, started = false;
  function place() {                                  // slide the pill under the active tab
    var tab = tabs[current];
    if (!tab || !tab.offsetWidth) return;
    ind.style.width = tab.offsetWidth + 'px';
    ind.style.transform = 'translateX(' + tab.offsetLeft + 'px)';
  }
  function show(i, focus) {
    current = i;
    tabs.forEach(function (t, j) {
      var on = i === j;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
      t.classList.toggle('is-done', j < i);
      figs[j].classList.toggle('is-active', on);
      figs[j].hidden = !on;
    });
    place();
    // keep the active tab visible when the list scrolls sideways (phones), without moving the page
    var tab = tabs[i];
    if (list.scrollWidth > list.clientWidth + 2) {
      list.scrollTo({ left: tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2, behavior: reduce ? 'auto' : 'smooth' });
    }
    if (focus) tab.focus();
  }
  function visibleNow() {                              // is the tab bar on screen (below the header, above the bottom edge)?
    var r = list.getBoundingClientRect(), h = window.innerHeight || document.documentElement.clientHeight;
    return r.height > 0 && r.bottom > 90 && r.top < h * 0.85;
  }
  function stopTimer() { if (timer) { window.clearTimeout(timer); timer = 0; } list.classList.remove('is-auto'); }
  function play() {
    stopTimer();
    if (reduce || !visibleNow() || document.hidden || holdTimer) return;
    // the printed invoice and the receipt need time to print before the next tab
    var wait = +figs[current].getAttribute('data-dwell') || (figs[current].querySelector('.printer-art') ? 7500 : DELAY);
    list.style.setProperty('--tab-delay', wait + 'ms');
    list.classList.add('is-auto');
    timer = window.setTimeout(function () { timer = 0; show((current + 1) % tabs.length, false); play(); }, wait);
  }
  function choose(i, focus) {                          // the visitor picked a screen: show it, hold, then play on
    stopTimer(); show(i, focus);
    if (holdTimer) window.clearTimeout(holdTimer);
    holdTimer = window.setTimeout(function () { holdTimer = 0; play(); }, HOLD);
  }
  figs.forEach(function (fig, i) {
    var cap = fig.querySelector('figcaption b');
    var tab = document.createElement('button');
    tab.type = 'button';
    tab.className = 'tab-btn';
    tab.setAttribute('role', 'tab');
    tab.id = 'shot-tab-' + i;
    tab.setAttribute('aria-controls', 'shot-panel-' + i);
    var ic = document.createElement('span');
    ic.className = 'tab-ic';
    ic.setAttribute('aria-hidden', 'true');
    ic.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" focusable="false">' + (ICONS[i] || ICONS[0]) + '</svg>';
    tab.appendChild(ic);
    tab.appendChild(document.createTextNode(cap ? cap.textContent : String(i + 1)));
    tab.addEventListener('click', function () { choose(i, false); });
    tab.addEventListener('keydown', function (e) {
      var k = e.key, n = tabs.length;
      if (k === 'ArrowRight') { e.preventDefault(); choose((i + 1) % n, true); }
      else if (k === 'ArrowLeft') { e.preventDefault(); choose((i + n - 1) % n, true); }
      else if (k === 'Home') { e.preventDefault(); choose(0, true); }
      else if (k === 'End') { e.preventDefault(); choose(n - 1, true); }
    });
    fig.id = 'shot-panel-' + i;
    fig.setAttribute('role', 'tabpanel');
    fig.setAttribute('aria-labelledby', tab.id);
    tabs.push(tab);
    list.appendChild(tab);
  });
  shots.parentNode.insertBefore(list, shots);
  window.addEventListener('resize', place);
  window.addEventListener('load', place);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(place);
  shots.classList.add('is-tabs');
  show(0, false);
  document.addEventListener('visibilitychange', play);
  function check() {                                   // on scroll and resize: start when the tab bar comes into view
    var v = visibleNow();
    if (v === inView) return;
    inView = v;
    if (v && !started && !reduce) { started = true; show(0, false); }   // start from the first screen
    play();
  }
  if (!reduce) {
    window.addEventListener('scroll', check, { passive: true });
    window.addEventListener('resize', check);
    window.addEventListener('load', check);
    window.setInterval(check, 1000);                   // a cheap safety net if a scroll event is missed
    check();
  }
})();

/* Header: plain at the top, a floating box after scrolling. --p goes from 0 to 1 over the first 80px,
   and the CSS (box and shadow) follows it, so there is no sudden jump. */
(function () {
  var header = document.querySelector('.site-header');
  if (!header) return;
  function update() {
    var y = window.pageYOffset || document.documentElement.scrollTop || 0;
    header.style.setProperty('--p', Math.max(0, Math.min(1, y / 80)).toFixed(3));
  }
  update();
  window.addEventListener('scroll', update, { passive: true });
})();

/* Hero background: aurora glow and floating documents (all CSS, see site.css). */
(function () {
  var hero = document.querySelector('.hero');
  if (!hero) return;
  var docs = [
    ['<b>INVOICE INV-00021</b><i></i><i></i><div class="tot"><span>€ 4,495.00</span><span class="paid">PAID</span></div>', 'left:3%;top:27%;--r:-2deg;animation-duration:11s'],
    ['<b>Receipt · 80 mm</b><i></i><i style="width:60%"></i><div class="tot"><span>£ 1,036.60</span><span class="paid">PAID</span></div>', 'left:5%;top:68%;--r:2deg;animation-duration:13s;animation-delay:-4s'],
    ['<b>QUOTATION Q-0007</b><i></i><i></i><div class="tot"><span>$ 12,800.00</span></div>', 'right:3%;top:25%;--r:2deg;animation-duration:12s;animation-delay:-2s'],
    ['<b>Tax invoice</b><span>VAT 19%</span><i></i><div class="tot"><span>€ 7,019.10</span><span class="due">DUE</span></div>', 'right:4%;top:64%;--r:-2deg;animation-duration:14s;animation-delay:-6s']
  ];
  var html = '<div class="bg-aurora"><span class="aur a1"></span><span class="aur a2"></span><span class="aur a3"></span></div>' +
    '<div class="bg-docs">' + docs.map(function (d) { return '<div class="doc" style="' + d[1] + '">' + d[0] + '</div>'; }).join('') + '</div>';
  var bg = document.createElement('div');
  bg.className = 'hero-bg';
  bg.setAttribute('aria-hidden', 'true');
  bg.innerHTML = html;
  hero.insertBefore(bg, hero.firstChild);
  // The cards stay in the headline area, above the app window.
  var visual = hero.querySelector('.hero-visual');
  function fit() {
    if (!visual) return;
    var h = visual.getBoundingClientRect().top - hero.getBoundingClientRect().top;
    if (h > 0) bg.style.setProperty('--copy-h', Math.round(h) + 'px');
  }
  fit();
  window.addEventListener('resize', fit);
  window.addEventListener('load', fit);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
})();

/* Closing call to action: the same floating invoices and chips as the hero, on the home pages. */
(function () {
  var band = document.querySelector('#cta-title');
  band = band && band.closest('.cta-band');
  if (!band) return;
  var deco = document.createElement('div');
  deco.className = 'cta-deco';
  deco.setAttribute('aria-hidden', 'true');
  deco.innerHTML =
    '<div class="doc" style="left:2.5%;top:12%;--r:-4deg;animation-duration:10s"><b>INVOICE INV-00024</b><i></i><i style="width:65%"></i><div class="tot"><span>$ 2,350.00</span><span class="paid">PAID</span></div></div>' +
    '<div class="doc" style="left:3.5%;top:52%;--r:3deg;animation-duration:12s;animation-delay:-4s"><b>Receipt · 58 mm</b><i></i><div class="tot"><span>£ 480.00</span><span class="paid">PAID</span></div></div>' +
    '<div class="doc" style="right:2.5%;top:10%;--r:4deg;animation-duration:11s;animation-delay:-2s"><b>QUOTATION Q-0008</b><i></i><i style="width:60%"></i><div class="tot"><span>€ 9,600.00</span></div></div>' +
    '<div class="doc" style="right:3.5%;top:50%;--r:-3deg;animation-duration:13s;animation-delay:-6s"><b>Tax invoice</b><span>VAT 20%</span><i></i><div class="tot"><span>£ 3,540.00</span><span class="paid">PAID</span></div></div>' +
    '<span class="chip2" style="left:5%;top:86%;animation-duration:8s"><i></i>Works offline</span>' +
    '<span class="chip2" style="right:5%;top:85%;animation-duration:10s;animation-delay:-3s"><i class="b"></i>No account needed</span>';
  band.insertBefore(deco, band.firstChild);
})();

/* "How it works": clicking a step, or scrolling it to the middle of the screen, switches the picture. */
(function () {
  var flow = document.querySelector('.flow-steps');
  if (!flow) return;
  var steps = Array.prototype.slice.call(flow.querySelectorAll('.step'));
  var items = Array.prototype.slice.call(flow.querySelectorAll('.stage-item'));
  var dots = Array.prototype.slice.call(flow.querySelectorAll('.stage-dot'));
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var wide = window.matchMedia ? window.matchMedia('(min-width: 901px)') : { matches: true };
  var lockUntil = 0, current = 0;
  function activate(i) {
    if (i < 0 || i >= steps.length) return;
    current = i;
    steps.forEach(function (s, j) {
      s.classList.toggle('is-active', j === i);
      if (j === i) s.setAttribute('aria-current', 'step'); else s.removeAttribute('aria-current');
    });
    items.forEach(function (n, j) { n.classList.toggle('is-active', j === i); n.setAttribute('aria-hidden', j === i ? 'false' : 'true'); if (j === i) n.removeAttribute('inert'); else n.setAttribute('inert', ''); });
    dots.forEach(function (d, j) { d.classList.toggle('is-active', j === i); });
  }
  function choose(i) {
    lockUntil = Date.now() + 1500; // the smooth scroll passes other steps on the way; ignore them
    activate(i);
    if (wide.matches && steps[i].scrollIntoView) steps[i].scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' });
  }
  steps.forEach(function (s, i) {
    s.addEventListener('click', function () { choose(i); });
    s.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(i); }
      else if (e.key === 'ArrowDown' && steps[i + 1]) { e.preventDefault(); steps[i + 1].focus(); choose(i + 1); }
      else if (e.key === 'ArrowUp' && steps[i - 1]) { e.preventDefault(); steps[i - 1].focus(); choose(i - 1); }
    });
  });
  dots.forEach(function (d, i) { d.addEventListener('click', function () { choose(i); }); });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      if (Date.now() < lockUntil || !wide.matches) return;
      entries.forEach(function (e) { if (e.isIntersecting) activate(steps.indexOf(e.target)); });
    }, { rootMargin: '-40% 0px -40% 0px', threshold: 0 });
    steps.forEach(function (s) { io.observe(s); });
  }
  activate(0);
})();

/* "Up and running in minutes": while the row is on screen, the cards lift one after another, left to right
   (the same look as hovering), then rest for a moment and start again. Not for visitors who ask for less motion. */
(function () {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var STEP = 1300, REST = 1500;
  Array.prototype.slice.call(document.querySelectorAll('.steps-row')).forEach(function (row) {
    var items = Array.prototype.slice.call(row.children).filter(function (el) { return el.tagName === 'LI'; });
    if (items.length < 2) return;
    var cur = -1, timer = 0, running = false;
    function light(i) { cur = i; items.forEach(function (li, j) { li.classList.toggle('is-lit', j === i); }); }
    function tick() {
      var next = cur + 1;
      if (next >= items.length) { light(-1); timer = window.setTimeout(tick, REST); return; }
      light(next);
      timer = window.setTimeout(tick, STEP);
    }
    function visible() {
      var r = row.getBoundingClientRect(), h = window.innerHeight || document.documentElement.clientHeight;
      return r.height > 0 && r.bottom > 90 && r.top < h * 0.85 && !document.hidden;
    }
    function check() {
      var v = visible();
      if (v && !running) { running = true; cur = -1; tick(); }
      else if (!v && running) { running = false; window.clearTimeout(timer); timer = 0; light(-1); }
    }
    window.addEventListener('scroll', check, { passive: true });
    window.addEventListener('resize', check);
    window.addEventListener('load', check);
    document.addEventListener('visibilitychange', check);
    window.setInterval(check, 1000);                 // a cheap safety net if a scroll event is missed
    check();
  });
})();

/* "Built for local businesses. Ready for the world.": a small GST invoice with a QR code on the India card,
   and a dotted globe with currency bubbles on the other. Decoration only. */
(function () {
  var india = document.querySelector('.lg-percent'), world = document.querySelector('.lg-globe');
  function qr() {
    var n = 13, c = 4, seed = 7, out = '';
    function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
    function finder(x, y) {
      out += '<rect x="' + x * c + '" y="' + y * c + '" width="' + 4 * c + '" height="' + 4 * c + '" fill="#14234a"/>' +
             '<rect x="' + (x + 1) * c + '" y="' + (y + 1) * c + '" width="' + 2 * c + '" height="' + 2 * c + '" fill="#fff"/>' +
             '<rect x="' + (x + 1.5) * c + '" y="' + (y + 1.5) * c + '" width="' + c + '" height="' + c + '" fill="#14234a"/>';
    }
    finder(0, 0); finder(n - 4, 0); finder(0, n - 4);
    for (var y = 0; y < n; y++) for (var x = 0; x < n; x++) {
      if ((x < 5 && y < 5) || (x > n - 6 && y < 5) || (x < 5 && y > n - 6)) continue;
      if (rnd() > 0.5) out += '<rect x="' + x * c + '" y="' + y * c + '" width="' + c + '" height="' + c + '" fill="#14234a"/>';
    }
    return '<svg viewBox="0 0 ' + n * c + ' ' + n * c + '" aria-hidden="true" focusable="false">' + out + '</svg>';
  }
  function add(card, cls, html) {
    if (!card) return;
    var d = document.createElement('div');
    d.className = 'lg-art ' + cls;
    d.setAttribute('aria-hidden', 'true');
    d.innerHTML = html;
    card.appendChild(d);
  }
  add(india, 'lg-art-india',
    '<div class="inv"><div class="ln"><b>GSTIN</b><span>33ABCDE1234F1Z5</span></div><div class="ln"><b>HSN</b><span>0902</span></div>' +
    '<div class="ln gst"><em>CGST 2.5%</em><em>SGST 2.5%</em></div><span class="stamp">PAID</span></div>' +
    '<div class="qrw">' + qr() + '<i class="scan"></i></div>');
  add(world, 'lg-art-world', '<i class="orbit"></i><i class="globe"></i><i class="ripple"></i><i class="ripple r2"></i>' +
    '<div class="ring"><span class="c1">₹</span><span class="c2">$</span><span class="c3">€</span><span class="c4">£</span></div>');
})();


/* Compare page: the same soft glow and little documents as the home hero, behind the title. Decoration only. */
(function () {
  var head = document.querySelector('.page-head');
  if (!head || !document.querySelector('.compare-glance')) return;
  head.classList.add('compare-hero');
  var docs = [
    ['<b>INVOICE INV-00031</b><i></i><i></i><div class="tot"><span>$ 3,280.00</span><span class="paid">PAID</span></div>', 'right:7%;top:16%;--r:3deg;animation-duration:11s'],
    ['<b>QUOTATION Q-0012</b><i></i><i style="width:60%"></i><div class="tot"><span>€ 8,450.00</span></div>', 'right:17%;top:52%;--r:-3deg;animation-duration:13s;animation-delay:-4s'],
    ['<b>Receipt · 80 mm</b><i></i><div class="tot"><span>£ 640.00</span><span class="paid">PAID</span></div>', 'right:3%;top:68%;--r:2deg;animation-duration:12s;animation-delay:-7s']
  ];
  var bg = document.createElement('div');
  bg.className = 'hero-bg';
  bg.setAttribute('aria-hidden', 'true');
  bg.innerHTML = '<div class="bg-aurora"><span class="aur a1"></span><span class="aur a2"></span><span class="aur a3"></span></div>' +
    '<div class="bg-docs">' + docs.map(function (d) { return '<div class="doc" style="' + d[1] + '">' + d[0] + '</div>'; }).join('') + '</div>';
  head.insertBefore(bg, head.firstChild);
})();

/* Reviews page: the same soft glow and little documents behind the title (decoration only). */
(function () {
  var head = document.querySelector('.page-head');
  if (!head || !document.querySelector('#rv-work') || head.querySelector('.hero-bg')) return;
  head.classList.add('reviews-hero');
  var docs = [
    ['<b>Monthly power bill</b><i></i><i style="width:65%"></i><div class="tot"><span>$ 51,360.00</span><span class="paid">PAID</span></div>', 'right:8%;top:14%;--r:3deg;animation-duration:12s'],
    ['<b>Receipt · 58 mm</b><i></i><i style="width:55%"></i><div class="tot"><span>€ 575.00</span><span class="paid">PAID</span></div>', 'right:19%;top:54%;--r:-3deg;animation-duration:13s;animation-delay:-5s'],
    ['<b>INVOICE INV-00044</b><i></i><div class="tot"><span>£ 6,210.00</span><span class="paid">PAID</span></div>', 'right:3%;top:70%;--r:2deg;animation-duration:11s;animation-delay:-8s']
  ];
  var bg = document.createElement('div');
  bg.className = 'hero-bg';
  bg.setAttribute('aria-hidden', 'true');
  bg.innerHTML = '<div class="bg-aurora"><span class="aur a1"></span><span class="aur a2"></span><span class="aur a3"></span></div>' +
    '<div class="bg-docs">' + docs.map(function (d) { return '<div class="doc" style="' + d[1] + '">' + d[0] + '</div>'; }).join('') + '</div>';
  head.insertBefore(bg, head.firstChild);
})();

/* FAQ and Contact pages: the soft glow behind the title with a few floating cards, and (FAQ) a sticky topic list. Decoration and navigation only. */
(function () {
  var head = document.querySelector('.page-head');
  var faq = document.querySelector('.faq-list'), contact = document.querySelector('.contact-card');
  if (!head || !(faq || contact) || head.querySelector('.hero-bg')) return;
  head.classList.add(faq ? 'faq-hero' : 'contact-hero');
  var cards = faq ? [
    ['<b>Do I need an internet connection?</b><span>No. Invoiceo runs on your computer.</span>', 'bub', 'right:8%;top:30%;--r:2deg;animation-duration:12s'],
    ['<b>Is Invoiceo really free?</b><span>Yes.</span>', 'bub me', 'right:22%;top:62%;--r:-2deg;animation-duration:13s;animation-delay:-5s'],
    ['<b>Where is my data stored?</b><span>On your own computer.</span>', 'bub', 'right:3%;top:72%;--r:2deg;animation-duration:11s;animation-delay:-8s']
  ] : [
    ['<i></i>Email', 'pill', 'right:10%;top:30%;--r:2deg;animation-duration:11s'],
    ['<i class="b"></i>WhatsApp', 'pill', 'right:22%;top:58%;--r:-2deg;animation-duration:12s;animation-delay:-4s'],
    ['<i class="o"></i>Support request', 'pill', 'right:5%;top:74%;--r:2deg;animation-duration:13s;animation-delay:-7s']
  ];
  var bg = document.createElement('div');
  bg.className = 'hero-bg';
  bg.setAttribute('aria-hidden', 'true');
  bg.innerHTML = '<div class="bg-aurora"><span class="aur a1"></span><span class="aur a2"></span><span class="aur a3"></span></div>' +
    '<div class="bg-docs">' + cards.map(function (d) { return '<div class="doc ' + d[1] + '" style="' + d[2] + '">' + d[0] + '</div>'; }).join('') + '</div>';
  head.insertBefore(bg, head.firstChild);

  if (!faq) return;
  var wrap = faq.closest('.measure');
  var groups = Array.prototype.slice.call(wrap.querySelectorAll(':scope > h2'));
  if (groups.length < 2) return;
  var nav = document.createElement('nav');
  nav.className = 'faq-nav';
  nav.setAttribute('aria-label', 'Topics');
  var links = groups.map(function (h, i) {
    h.classList.add('faq-g' + ((i % 5) + 1));
    var list = h.nextElementSibling;
    if (list && list.classList.contains('faq-list')) list.classList.add('faq-g' + ((i % 5) + 1));
    var a = document.createElement('a');
    a.href = '#' + h.id;
    a.className = 'faq-g' + ((i % 5) + 1);
    a.innerHTML = '<b>' + ('0' + (i + 1)).slice(-2) + '</b><span></span>';
    a.lastChild.textContent = h.textContent;
    nav.appendChild(a);
    return a;
  });
  var ask = head.querySelector('.lead a');
  if (ask) {
    var box = document.createElement('p');
    box.className = 'ask';
    box.innerHTML = 'Can’t find yours? <a href="' + ask.getAttribute('href') + '">Ask us</a>.';
    nav.appendChild(box);
  }
  wrap.insertBefore(nav, wrap.firstChild);
  function current() {
    var y = window.innerHeight * 0.3, idx = 0;
    groups.forEach(function (h, i) { if (h.getBoundingClientRect().top < y) idx = i; });
    links.forEach(function (a, i) { a.classList.toggle('is-current', i === idx); });
  }
  window.addEventListener('scroll', current, { passive: true });
  window.addEventListener('resize', current);
  current();
})();

/* Home pages: the facts row (GST & UPI QR, A4 & thermal, 8 languages, ...) becomes an endless marquee.
   The set is repeated once for the loop; the copies are hidden from screen readers. Visitors who ask for
   less motion keep the still grid. */
(function () {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var strip = document.querySelector('.facts-strip:not(.compare-glance)');
  var list = strip && strip.querySelector('.facts');
  if (!list || list.classList.contains('facts-4')) return;
  var items = Array.prototype.slice.call(list.children);
  if (items.length < 3) return;
  items.forEach(function (li) {
    var c = li.cloneNode(true);
    c.setAttribute('aria-hidden', 'true');
    list.appendChild(c);
  });
  list.classList.remove('wrap');
  strip.classList.add('is-marquee');
})();


/* Hero app window: walks through the app on its own. A cursor glides to the next spot, clicks, the lit area and the
   step label follow, and the screen changes (New invoice -> Invoices -> Dashboard). It runs only while the window is on
   screen. With reduced motion, or without JS, the first screen simply stays. */
(function () {
  var root = document.querySelector('[data-tour]');
  if (!root || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
  var steps;
  try { steps = JSON.parse(root.getAttribute('data-tour')); } catch (e) { return; }
  var stage = root.querySelector('.tour-stage'), imgs = root.querySelectorAll('.tour-img'),
      box = root.querySelector('.tour-box'), cur = root.querySelector('.tour-cursor'),
      rip = root.querySelector('.tour-ripple'), pill = root.querySelector('.tour-step'),
      num = pill.querySelector('b'), txt = pill.querySelector('span');
  var STEP = 4000, i = -1, timers = [], playing = false, hv = root.closest('.hero-visual') || root.parentNode;
  function later(fn, ms) { timers.push(setTimeout(fn, ms)); }
  function clearPrint() { hv.classList.remove('is-printing', 'is-done'); }
  function go(n) {
    var s = steps[n];
    pill.style.setProperty('--tour-ms', (s.d || STEP) + 'ms');
    if (n === 0) { clearPrint(); void hv.offsetWidth; }   // a new round: the old receipt goes, the next one prints at step 4
    imgs.forEach(function (im, k) { im.classList.toggle('is-on', k === s.s); });
    box.style.left = s.b[0] + '%'; box.style.top = s.b[1] + '%'; box.style.width = s.b[2] + '%'; box.style.height = s.b[3] + '%';
    cur.style.left = s.x + '%'; cur.style.top = s.y + '%';
    pill.classList.add('swap'); pill.classList.remove('run');
    later(function () { num.textContent = n + 1; txt.textContent = s.t; pill.classList.remove('swap'); void pill.offsetWidth; pill.classList.add('run'); }, 250);
    if (s.p) {   // Create Invoice: the created card shows, the cursor goes to Print, and the printer under the window prints the receipt
      var pt = s.pt || 1700;
      if (s.sw) later(function () { imgs.forEach(function (im, k) { im.classList.toggle('is-on', k === s.sw[1]); }); }, s.sw[0]);
      if (s.m2) later(function () {
        cur.style.left = s.m2[1] + '%'; cur.style.top = s.m2[2] + '%';
        box.style.left = s.m2[3][0] + '%'; box.style.top = s.m2[3][1] + '%'; box.style.width = s.m2[3][2] + '%'; box.style.height = s.m2[3][3] + '%';
      }, s.m2[0]);
      if (s.c2) later(function () { rip.style.left = s.m2[1] + '%'; rip.style.top = s.m2[2] + '%'; rip.classList.remove('go'); void rip.offsetWidth; rip.classList.add('go'); }, s.c2);
      later(function () { hv.classList.add('is-printing'); }, pt);
      later(function () { hv.classList.add('is-done'); }, pt + 3300);   // the receipt then stays where it is
    }
    later(function () { rip.style.left = s.x + '%'; rip.style.top = s.y + '%'; rip.classList.remove('go'); void rip.offsetWidth; rip.classList.add('go'); }, 1300);
  }
  function next() {
    if (!playing) return;
    i = (i + 1) % steps.length;
    go(i);
    later(next, steps[i].d || STEP);
  }
  function visible() {
    var r = root.getBoundingClientRect();
    return r.bottom > 80 && r.top < window.innerHeight - 80 && !document.hidden;
  }
  function check() {
    var v = visible();
    if (v && !playing) { playing = true; root.classList.add('is-live'); hv.classList.add('tour-live'); next(); }
    else if (!v && playing) { playing = false; timers.forEach(clearTimeout); timers = []; pill.classList.remove('run'); }
  }
  window.addEventListener('scroll', check, { passive: true });
  window.addEventListener('resize', check);
  document.addEventListener('visibilitychange', check);
  setInterval(check, 1000);
  check();
})();


/* Privacy, Terms and Licenses: the soft glow with three floating chips behind the title, and the topic list that follows the reader. */
(function () {
  var main = document.querySelector('.legal-main'), head = document.querySelector('.page-head');
  if (!main || !head) return;
  var chips = (main.getAttribute('data-chips') || '').split('|').filter(Boolean);
  if (chips.length && !head.querySelector('.hero-bg')) {
    head.classList.add('faq-hero', 'legal-hero');
    var pos = ['right:10%;top:28%;--r:2deg;animation-duration:11s', 'right:22%;top:58%;--r:-2deg;animation-duration:12s;animation-delay:-4s', 'right:5%;top:74%;--r:2deg;animation-duration:13s;animation-delay:-7s'];
    var dots = ['', 'b', 'o'];
    var bg = document.createElement('div');
    bg.className = 'hero-bg';
    bg.setAttribute('aria-hidden', 'true');
    bg.innerHTML = '<div class="bg-aurora"><span class="aur a1"></span><span class="aur a2"></span><span class="aur a3"></span></div>' +
      '<div class="bg-docs">' + chips.map(function (c, i) { return '<div class="doc pill" style="' + pos[i % 3] + '"><i class="' + dots[i % 3] + '"></i>' + c + '</div>'; }).join('') + '</div>';
    head.insertBefore(bg, head.firstChild);
  }
  var secs = Array.prototype.slice.call(main.querySelectorAll('.legal-sec'));
  var links = Array.prototype.slice.call(document.querySelectorAll('.legal-nav a[href^="#"]'));
  if (secs.length < 2 || links.length !== secs.length) return;
  function current() {
    var y = window.innerHeight * 0.3, idx = 0;
    secs.forEach(function (h, i) { if (h.getBoundingClientRect().top < y) idx = i; });
    links.forEach(function (a, i) { a.classList.toggle('is-current', i === idx); });
  }
  window.addEventListener('scroll', current, { passive: true });
  window.addEventListener('resize', current);
  current();
})();


/* Screens as tabs, each one alive: when a tab opens (and the tab bar is on screen) its screen plays a short scene on top of
   the real screenshot. Dashboard and Reports: the numbers count up and the charts draw in. Customers and Products: the New
   button is clicked, a form is filled in and the new row slides into the list. Invoices and New invoice: the rows come in one
   by one and the totals add up. The pieces are drawn over the picture in the app's own style and fade away at the end, so the
   real screenshot is what stays. Everything is placed in 1280 x 800 picture units. Skipped for visitors who ask for less motion.
   The figures (revenue, counts) are the ones in the sample-shop screenshots: update VALUES below if the screenshots change. */
(function () {
  var shots = document.querySelector('.shots.is-tabs');
  if (!shots || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
  var LANG = (document.documentElement.lang || 'en').slice(0, 2);
  var TXT = {
    en: { newCust: 'New Customer', cname: 'Customer Name', biz: 'Business Name', phone: 'Phone', save: 'Save', bizPill: 'Business', custAdded: 'Customer added',
          newProd: 'New Product', pname: 'Item Name', price: 'Unit Price', stock: 'Stock', inStock: 'In Stock', prodAdded: 'Product added' },
    ta: { newCust: 'புதிய வாடிக்கையாளர்', cname: 'வாடிக்கையாளர் பெயர்', biz: 'வணிகப் பெயர்', phone: 'தொலைபேசி', save: 'சேமிக்கவும்', bizPill: 'வணிகம்', custAdded: 'வாடிக்கையாளர் சேர்க்கப்பட்டார்',
          newProd: 'புதிய பொருள்', pname: 'உருப்படியின் பெயர்', price: 'அலகு விலை', stock: 'இருப்பு', inStock: 'இருப்பில் உள்ளது', prodAdded: 'பொருள் சேர்க்கப்பட்டது' },
    hi: { newCust: 'नया ग्राहक', cname: 'ग्राहक का नाम', biz: 'व्यवसाय का नाम', phone: 'फ़ोन', save: 'सहेजें', bizPill: 'व्यवसाय', custAdded: 'ग्राहक जोड़ा गया',
          newProd: 'नया उत्पाद', pname: 'आइटम का नाम', price: 'इकाई मूल्य', stock: 'स्टॉक', inStock: 'स्टॉक में', prodAdded: 'उत्पाद जोड़ा गया' }
  };
  var T = TXT[LANG] || TXT.en;
  var VALUES = {
    dash: { collected: 152581.8, outstanding: 101844.28, invoices: 10, products: 8 },
    rep: { billed: 428962.32, collected: 301772.82, out: 127189.5, avg: 23831.24, profit: 69093, real: 48453.04 },
    inv: { sub: 33071, tax: 5952.78, total: 39023.78 }
  };
  var DWELL = { dashboard: 5200, customers: 10000, products: 10000, reports: 5200, invoices: 5000, 'create-invoice': 6200 };
  var CUR = '<svg class="sc-cursor-svg" viewBox="0 0 24 24" width="30" height="30" aria-hidden="true" focusable="false"><path d="M5 3l14 8-6.2 1.6L9.6 19z" fill="#142033" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>';

  var figs = Array.prototype.slice.call(shots.children).filter(function (f) { return f.classList.contains('shot'); });
  var kind = function (fig) {
    var im = fig.querySelector('.window img');
    var m = im && /screens\/([a-z-]+?)(?:-(?:ta|hi))?-1280\.(?:jpg|avif)|screens\/([a-z-]+?)(?:-(?:ta|hi))?\.(?:png|avif)/.exec(im.currentSrc || im.src);
    return m && (m[1] || m[2]);
  };
  figs.forEach(function (f) { var k = kind(f); if (DWELL[k]) f.setAttribute('data-dwell', DWELL[k]); });

  var state = null;   // the scene that is running: { fig, scene, timers, anims }
  function stop() {
    if (!state) return;
    state.timers.forEach(clearTimeout);
    state.anims.forEach(function (a) { try { a.cancel(); } catch (e) {} });
    if (state.scene && state.scene.parentNode) state.scene.parentNode.removeChild(state.scene);
    state = null;
  }

  function start(fig) {
    var k = kind(fig), win = fig.querySelector('.window'), img = win && win.querySelector('img'), link = img && (img.closest('a') || img.parentNode);
    if (!SCENES[k]) return true;                                   // nothing to play on this screen
    if (!img || !img.complete || !img.naturalWidth) return false;  // the picture is not loaded yet: try again soon
    var scene = document.createElement('div');
    scene.className = 'scene';
    scene.setAttribute('aria-hidden', 'true');
    link.appendChild(scene);
    var S = state = { fig: fig, scene: scene, timers: [], anims: [] };
    var src = img.currentSrc || img.src;

    // sample colours from the picture itself, so every patch matches its card
    var cv = document.createElement('canvas'); cv.width = 1280; cv.height = 800;
    var cx = cv.getContext('2d', { willReadFrequently: true }), ok = true;
    try { cx.drawImage(img, 0, 0, 1280, 800); cx.getImageData(0, 0, 1, 1); } catch (e) { ok = false; }
    function px(x, y) { var d = cx.getImageData(Math.max(0, Math.min(1279, Math.round(x))), Math.max(0, Math.min(799, Math.round(y))), 1, 1).data; return [d[0], d[1], d[2]]; }
    function bgAt(x, y) { if (!ok) return '#fff'; var c = px(x, y); return 'rgb(' + c.join(',') + ')'; }
    function inkAt(x, y, w, h) {    // the darkest pixel in a box: the colour of the text there
      if (!ok) return '#111';
      var best = [255, 255, 255], bl = 999, d = cx.getImageData(Math.round(x), Math.round(y), Math.round(w), Math.round(h)).data;
      for (var i = 0; i < d.length; i += 4) { var l = d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11; if (l < bl) { bl = l; best = [d[i], d[i + 1], d[i + 2]]; } }
      return 'rgb(' + best.join(',') + ')';
    }
    function later(fn, ms) { S.timers.push(setTimeout(function () { if (state === S) fn(); }, ms)); }
    function anim(node, frames, opts) { var a = node.animate(frames, opts); S.anims.push(a); return a; }
    function ease() { return 'cubic-bezier(.4,0,.2,1)'; }
    var pct = function (v, d) { return (v / d * 100).toFixed(3) + '%'; };
    function boxCss(x, y, w, h) { return 'left:' + pct(x, 1280) + ';top:' + pct(y, 800) + ';width:' + pct(w, 1280) + ';height:' + pct(h, 800) + ';'; }
    function mk(cls, css, html, parent) { var d = document.createElement('div'); d.className = cls; d.style.cssText = css || ''; if (html != null) d.innerHTML = html; (parent || scene).appendChild(d); return d; }
    function crop(x, y, w, h, parent, css) {   // a piece of the screenshot, shown exactly where it is
      return mk('sc-crop', 'background-image:url("' + src + '");background-size:' + (128000 / w) + '% ' + (80000 / h) + '%;background-position:' + (x / (1280 - w) * 100) + '% ' + (y / (800 - h) * 100) + '%;' + (css || ''), '', parent);
    }
    function cover(x, y, w, h, bg) { return mk('sc-patch', boxCss(x, y, w, h) + 'background:' + (bg || bgAt(x + 2, y + 2)) + ';'); }
    function money(v) { return 'Rs. ' + v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
    function whole(v) { return String(Math.round(v)); }
    // a number that counts up in place, over the real one; it fades out at the end and the real number shows
    function count(x, y, w, h, to, fmt, size, opts) {
      opts = opts || {};
      var from = opts.from || 0, delay = opts.delay || 0, dur = opts.dur || 1500;
      var p = mk('sc-patch sc-num', boxCss(x, y, w, h) + 'background:' + bgAt(x + 2, y + 2) + ';color:' + (opts.color || inkAt(x, y, w, h)) + ';font-size:calc(var(--u)*' + size + ');justify-content:' + (opts.right ? 'flex-end' : 'flex-start') + ';', fmt(from));
      var t0 = null;
      function step(ts) {
        if (state !== S) return;
        if (t0 === null) t0 = ts + delay;
        var q = Math.max(0, Math.min(1, (ts - t0) / dur)), e = 1 - Math.pow(1 - q, 3);
        p.textContent = fmt(from + (to - from) * e);
        if (q < 1) requestAnimationFrame(step);
        else if (!opts.keep) later(function () { p.style.display = 'none'; }, 450);
      }
      requestAnimationFrame(step);
      return p;
    }
    // a patch over a region that is drawn in: wipe = 'right' (left to right) or 'up' (from the bottom up)
    function drawIn(x, y, w, h, dir, delay, dur, bg) {
      var c = cover(x, y, w, h, bg);
      anim(c, [{ clipPath: 'inset(0 0 0 0)' }, { clipPath: dir === 'up' ? 'inset(0 0 100% 0)' : 'inset(0 0 0 100%)' }], { delay: delay, duration: dur, easing: ease(), fill: 'forwards' });
      return c;
    }
    function cursor(x, y) { return mk('sc-cursor', 'left:' + pct(x, 1280) + ';top:' + pct(y, 800) + ';', CUR); }
    function moveTo(c, x, y, delay, dur) { later(function () { c.style.transitionDuration = dur + 'ms'; c.style.left = pct(x, 1280); c.style.top = pct(y, 800); }, delay); }
    function click(x, y, delay, ring) {
      later(function () {
        var r = mk('sc-ripple', 'left:' + pct(x, 1280) + ';top:' + pct(y, 800) + ';');
        anim(r, [{ opacity: 0.9, transform: 'scale(0.2)' }, { opacity: 0, transform: 'scale(1.6)' }], { duration: 650, easing: 'ease-out', fill: 'forwards' });
        if (ring) { var b = mk('sc-ring', boxCss(ring[0], ring[1], ring[2], ring[3])); anim(b, [{ opacity: 0 }, { opacity: 1 }, { opacity: 0 }], { duration: 900, fill: 'forwards' }); }
      }, delay);
    }
    function typeInto(node, text, delay, per) {
      for (var i = 1; i <= text.length; i++) (function (n) { later(function () { node.textContent = text.slice(0, n); }, delay + n * per); })(i);
    }
    function toast(text, delay) {
      later(function () {
        var t = mk('sc-toast', 'right:2%;top:8%;', '<i></i>' + text);
        anim(t, [{ opacity: 0, transform: 'translateY(-14px)' }, { opacity: 1, transform: 'none' }], { duration: 350, easing: ease(), fill: 'forwards' });
        anim(t, [{ opacity: 1 }, { opacity: 0 }], { delay: 2600, duration: 500, fill: 'forwards' });
      }, delay);
    }
    // a form in a dialog over a dimmed screen; returns the value cells and the save button
    function dialog(title, fields, saveText, openAt) {
      var dim = mk('sc-dim', ''), d = mk('sc-dlg', boxCss(430, 130, 600, 100 + fields.length * 78 + 80));
      var h = '<h4>' + title + '</h4>';
      fields.forEach(function (f, i) { h += '<div class="sc-field"><span>' + f + '</span><b></b></div>'; });
      h += '<div class="sc-btns"><i class="sc-save">' + saveText + '</i></div>';
      d.innerHTML = h;
      dim.style.opacity = 0; d.style.opacity = 0;
      later(function () {
        anim(dim, [{ opacity: 0 }, { opacity: 1 }], { duration: 300, fill: 'forwards' });
        anim(d, [{ opacity: 0, transform: 'translateY(18px) scale(.96)' }, { opacity: 1, transform: 'none' }], { duration: 380, easing: 'cubic-bezier(.2,.9,.3,1.1)', fill: 'forwards' });
      }, openAt);
      return { dim: dim, dlg: d, vals: d.querySelectorAll('.sc-field b'), fields: d.querySelectorAll('.sc-field'), save: d.querySelector('.sc-save'),
        close: function (at) { later(function () { anim(d, [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'scale(.96)' }], { duration: 260, fill: 'forwards' }); anim(dim, [{ opacity: 1 }, { opacity: 0 }], { duration: 320, fill: 'forwards' }); }, at); } };
    }
    function centerOf(node) {
      var a = scene.getBoundingClientRect(), r = node.getBoundingClientRect();
      return [(r.left + r.width / 2 - a.left) / a.width * 1280, (r.top + r.height / 2 - a.top) / a.height * 800];
    }
    // a list that gets a new first row: the rows slide down one place and the new row appears in the gap
    function newRow(region, rowH, build, at, renumber) {
      var R = mk('sc-region', boxCss(region[0], region[1], region[2], region[3]));
      var inner = crop(region[0], region[1], region[2], region[3], R);
      var rb = bgAt(region[0] + 30, region[1] + 6);
      var row = mk('sc-row', 'left:0;top:0;width:100%;height:' + pct(rowH, region[3]) + ';background:' + rb + ';', '', R);
      row.style.opacity = 0;
      build(row, region);
      later(function () {
        anim(inner, [{ transform: 'translateY(0)' }, { transform: 'translateY(' + (rowH / region[3] * 100) + '%)' }], { duration: 650, easing: ease(), fill: 'forwards' });
        anim(row, [{ opacity: 0, backgroundColor: '#d8f5e4' }, { opacity: 1, backgroundColor: '#d8f5e4' }, { opacity: 1, backgroundColor: rb }], { duration: 1800, fill: 'forwards' });
        if (renumber) renumber.forEach(function (r) { var n = cover(r[0], r[1] - 9, 24, 18, bgAt(r[0] + 31, r[1] - rowH)); n.className += ' sc-num sc-small'; n.textContent = r[2]; n.style.opacity = 0; anim(n, [{ opacity: 0 }, { opacity: 1 }], { delay: 500, duration: 200, fill: 'forwards' }); });
      }, at);
    }
    SCENES[k]({ S: S, TXT: T, V: VALUES, boxCss: boxCss, pct: pct, mk: mk, crop: crop, cover: cover, count: count, drawIn: drawIn, cursor: cursor, moveTo: moveTo, click: click,
      typeInto: typeInto, toast: toast, dialog: dialog, centerOf: centerOf, newRow: newRow, later: later, anim: anim, bgAt: bgAt, money: money, whole: whole, ease: ease });
    return true;
  }

  var SCENES = {
    dashboard: function (c) {
      var v = c.V.dash;
      c.count(298, 213, 175, 30, v.collected, c.money, 24, {});
      c.count(561, 213, 175, 30, v.outstanding, c.money, 24, { delay: 150 });
      c.count(824, 213, 60, 30, v.invoices, c.whole, 24, { delay: 300, dur: 1100 });
      c.count(1087, 213, 60, 30, v.products, c.whole, 24, { delay: 450, dur: 900 });
      c.drawIn(262, 366, 560, 190, 'right', 300, 1900);                      // the sales chart draws in
      var donut = c.cover(862, 356, 160, 160);                                 // the status ring sweeps round
      donut.className += ' sc-sweep';
      c.anim(donut, [{ '--a': '0deg' }, { '--a': '360deg' }], { delay: 500, duration: 1600, easing: c.ease(), fill: 'forwards' });
    },
    customers: function (c) {
      var t = c.TXT, cur = c.cursor(660, 420);
      c.cursor && c.anim(cur, [{ opacity: 0 }, { opacity: 1 }], { duration: 300, fill: 'forwards' });
      c.moveTo(cur, 1066, 30, 300, 1000);
      c.click(1066, 30, 1450, [999, 11, 135, 35]);
      var d = c.dialog(t.newCust, [t.cname, t.biz, t.phone], t.save, 1600);
      c.later(function () { d.fields[0].className += ' on'; }, 1900); c.typeInto(d.vals[0], 'Alex Morgan', 2000, 75);
      c.later(function () { d.fields[0].className = 'sc-field'; d.fields[1].className += ' on'; }, 2950); c.typeInto(d.vals[1], 'Morgan Studio', 3050, 70);
      c.later(function () { d.fields[1].className = 'sc-field'; d.fields[2].className += ' on'; }, 4050); c.typeInto(d.vals[2], '12345 00018', 4150, 70);
      c.later(function () { var p = c.centerOf(d.save); c.cursor && (cur.style.transitionDuration = '800ms', cur.style.left = c.pct(p[0], 1280), cur.style.top = c.pct(p[1], 800)); }, 5150);
      c.later(function () { var p = c.centerOf(d.save); c.click(p[0], p[1], 0); d.save.className += ' press'; }, 6050);
      d.close(6350);
      c.newRow([222, 401, 1036, 389], 64.8, function (row) {
        var w = 1036;
        c.mk('sc-cb', 'left:' + c.pct(18, w) + ';top:50%;', '', row);
        c.mk('sc-t', 'left:' + c.pct(46, w) + ';top:50%;color:#6b7280;font-size:calc(var(--u)*13);', '1', row);
        c.mk('sc-av', 'left:' + c.pct(82, w) + ';top:50%;', 'AM', row);
        c.mk('sc-t', 'left:' + c.pct(124, w) + ';top:30%;font-weight:700;font-size:calc(var(--u)*15);', 'Alex Morgan', row);
        c.mk('sc-t', 'left:' + c.pct(124, w) + ';top:68%;color:#6b7280;font-size:calc(var(--u)*13);', 'Morgan Studio', row);
        c.mk('sc-t', 'left:' + c.pct(345, w) + ';top:30%;font-size:calc(var(--u)*13.5);', '12345 00018', row);
        c.mk('sc-t', 'left:' + c.pct(345, w) + ';top:68%;color:#6b7280;font-size:calc(var(--u)*13.5);', '—', row);
        c.mk('sc-t', 'left:' + c.pct(508, w) + ';top:50%;color:#6b7280;', '—', row);
        c.mk('sc-pill', 'left:' + c.pct(629, w) + ';top:50%;background:#dcf3e4;color:#1f7a45;', t.bizPill, row);
        c.mk('sc-t', 'left:' + c.pct(740, w) + ';top:50%;color:#6b7280;', '—', row);
        c.crop(1083, 412, 156, 44, row, 'left:' + c.pct(861, w) + ';top:50%;width:' + c.pct(156, w) + ';height:' + c.pct(44, 64.8) + ';transform:translateY(-50%);');
      }, 6700, [[259, 497.8, 2], [259, 562.6, 3], [259, 627.4, 4], [259, 692.2, 5], [259, 757, 6]]);
      c.count(288, 118, 34, 26, 8, c.whole, 24, { from: 7, delay: 6900, dur: 600, keep: true });
      c.count(551, 118, 34, 26, 5, c.whole, 24, { from: 4, delay: 6900, dur: 600, keep: true });
      c.toast(t.custAdded, 6950);
    },
    products: function (c) {
      var t = c.TXT, cur = c.cursor(660, 420);
      c.anim(cur, [{ opacity: 0 }, { opacity: 1 }], { duration: 300, fill: 'forwards' });
      c.moveTo(cur, 1071, 30, 300, 1000);
      c.click(1071, 30, 1450, [1009, 11, 125, 35]);
      var d = c.dialog(t.newProd, [t.pname, t.price, t.stock], t.save, 1600);
      c.later(function () { d.fields[0].className += ' on'; }, 1900); c.typeInto(d.vals[0], 'Bluetooth Speaker', 2000, 65);
      c.later(function () { d.fields[0].className = 'sc-field'; d.fields[1].className += ' on'; }, 3200); c.typeInto(d.vals[1], '1599.00', 3300, 90);
      c.later(function () { d.fields[1].className = 'sc-field'; d.fields[2].className += ' on'; }, 4150); c.typeInto(d.vals[2], '25', 4250, 120);
      c.later(function () { var p = c.centerOf(d.save); cur.style.transitionDuration = '800ms'; cur.style.left = c.pct(p[0], 1280); cur.style.top = c.pct(p[1], 800); }, 5150);
      c.later(function () { var p = c.centerOf(d.save); c.click(p[0], p[1], 0); d.save.className += ' press'; }, 6050);
      d.close(6350);
      c.newRow([222, 401, 1036, 389], 64.8, function (row) {
        var w = 1036, X = function (x) { return c.pct(x - 222, w); };
        c.mk('sc-cb', 'left:' + X(240) + ';top:50%;', '', row);
        c.mk('sc-t', 'left:' + X(268) + ';top:50%;color:#6b7280;font-size:calc(var(--u)*13);', '1', row);
        c.mk('sc-t', 'left:' + X(303) + ';top:50%;font-weight:700;font-size:calc(var(--u)*15);', 'Bluetooth Speaker', row);
        c.mk('sc-t', 'left:' + X(447) + ';top:50%;', '8518', row);
        c.mk('sc-t', 'left:' + X(543) + ';top:50%;', 'Rs. 1,150.00', row);
        c.mk('sc-t', 'left:' + X(638) + ';top:50%;color:#1d4ed8;font-weight:700;', 'Rs. 1,599.00', row);
        c.mk('sc-t', 'left:' + X(734) + ';top:50%;color:#16a34a;font-weight:700;', '25', row);
        c.mk('sc-pill', 'left:' + X(829) + ';top:50%;background:#dcf3e4;color:#1f7a45;', t.inStock, row);
        c.mk('sc-t', 'left:' + X(940) + ';top:50%;', '18%', row);
        c.mk('sc-t', 'left:' + X(988) + ';top:50%;color:#6b7280;', '—', row);
        c.crop(1083, 412, 156, 44, row, 'left:' + X(1083) + ';top:50%;width:' + c.pct(156, w) + ';height:' + c.pct(44, 64.8) + ';transform:translateY(-50%);');
      }, 6700, [[259, 497.8, 2], [259, 562.6, 3], [259, 627.4, 4], [259, 692.2, 5], [259, 757, 6]]);
      c.count(288, 118, 34, 26, 9, c.whole, 24, { from: 8, delay: 6900, dur: 600, keep: true });
      c.count(551, 118, 34, 26, 6, c.whole, 24, { from: 5, delay: 6900, dur: 600, keep: true });
      c.toast(t.prodAdded, 6950);
    },
    reports: function (c) {
      var v = c.V.rep;
      [[403, 126, v.billed], [700, 126, v.collected], [997, 126, v.out], [403, 235, v.avg], [700, 235, v.profit], [997, 235, v.real]].forEach(function (p, i) {
        c.count(p[0], p[1], 200, 30, p[2], c.money, 20, { delay: i * 120 });
      });
      c.drawIn(452, 432, 800, 196, 'up', 500, 1700);                         // the bars grow up from the line
    },
    invoices: function (c) {
      for (var i = 0; i < 8; i++) c.drawIn(222, 236 + i * 61.3, 1036, 61.3, 'right', 150 + i * 160, 650);
    },
    'create-invoice': function (c) {
      var v = c.V.inv, tops = [377, 437, 496, 556];
      tops.forEach(function (y, i) { c.drawIn(228, y, 690, 60, 'right', 200 + i * 520, 650); });
      c.count(1110, 626, 138, 26, v.sub, c.money, 17, { right: true, delay: 2300, dur: 900 });
      c.count(1110, 650, 138, 26, v.tax, c.money, 17, { right: true, delay: 2450, dur: 900 });
      c.count(1090, 686, 158, 36, v.total, c.money, 22, { right: true, delay: 2600, dur: 1100 });
    }
  };

  // run a scene when its tab opens and the screen is on show; stop it when the tab changes
  var played = null;
  function inView(fig) {
    var r = fig.getBoundingClientRect(), h = window.innerHeight || document.documentElement.clientHeight;
    return r.height > 0 && r.top < h * 0.7 && r.bottom > 140;
  }
  function tick() {
    var active = shots.querySelector('.shot.is-active');
    if (!active) return;
    if (state && state.fig !== active) stop();
    if (played !== active) {
      if (document.hidden || !inView(active)) return;
      if (start(active)) played = active;
    }
  }
  var mo = new MutationObserver(function () { var a = shots.querySelector('.shot.is-active'); if (a !== played) { stop(); played = null; tick(); } });
  figs.forEach(function (f) { mo.observe(f, { attributes: true, attributeFilter: ['class'] }); });
  window.addEventListener('scroll', tick, { passive: true });
  window.addEventListener('resize', tick);
  window.setInterval(tick, 700);
  tick();
})();


/* How it works and Backup pages: the glow with floating step chips behind the title, the step bar that follows the reader
   (the link of the part on screen is marked), and each step block that comes in as it is scrolled to. */
(function () {
  var strip = document.querySelector('.hd-strip'), head = document.querySelector('.page-head');
  if (!strip || !head) return;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!head.querySelector('.hero-bg')) {
    head.classList.add('faq-hero');
    var chips = ['<i></i>1 · Set up', '<i class="b"></i>3 · Create', '<i class="o"></i>5 · Track payments'];
    var pos = ['right:10%;top:28%;--r:2deg;animation-duration:11s', 'right:22%;top:58%;--r:-2deg;animation-duration:12s;animation-delay:-4s', 'right:5%;top:74%;--r:2deg;animation-duration:13s;animation-delay:-7s'];
    var bg = document.createElement('div');
    bg.className = 'hero-bg';
    bg.setAttribute('aria-hidden', 'true');
    bg.innerHTML = '<div class="bg-aurora"><span class="aur a1"></span><span class="aur a2"></span><span class="aur a3"></span></div>' +
      '<div class="bg-docs">' + chips.map(function (c, i) { return '<div class="doc pill" style="' + pos[i] + '">' + c + '</div>'; }).join('') + '</div>';
    head.insertBefore(bg, head.firstChild);
  }
  var blocks = Array.prototype.slice.call(document.querySelectorAll('.hd'));
  var links = Array.prototype.slice.call(strip.querySelectorAll('a'));
  var targets = links.map(function (a) { return document.getElementById((a.getAttribute('href') || '').slice(1)); });
  var section = document.getElementById('details') || strip.parentNode;
  if (!reduce && section) section.classList.add('hd-js');
  function tick() {
    var h = window.innerHeight || document.documentElement.clientHeight, idx = -1;
    blocks.forEach(function (b) { if (b.getBoundingClientRect().top < h * 0.82) b.classList.add('is-in'); });
    targets.forEach(function (t, i) { if (t && t.getBoundingClientRect().top < h * 0.4) idx = i; });
    links.forEach(function (a, i) { a.classList.toggle('is-current', i === idx); });
    var cur = strip.querySelector('a.is-current');           // keep the current step visible when the bar scrolls sideways (phones)
    if (cur && strip.scrollWidth > strip.clientWidth + 2) strip.scrollTo({ left: cur.offsetLeft - (strip.clientWidth - cur.offsetWidth) / 2, behavior: reduce ? 'auto' : 'smooth' });
  }
  window.addEventListener('scroll', tick, { passive: true });
  window.addEventListener('resize', tick);
  window.setInterval(tick, 800);
  tick();
})();


/* How it works page, each step: its sub-steps open one after another while the step is on screen, and the screen on the
   right lights up the part that sub-step is about (and changes screen when it needs to). A click picks a sub-step and
   holds it for a while. Without motion, a click is all it needs. */
(function () {
  var blocks = Array.prototype.slice.call(document.querySelectorAll('.hd[data-steps]'));
  if (!blocks.length) return;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var STEP = 5200, HOLD = 10000;
  blocks.forEach(function (b) {
    var steps;
    try { steps = JSON.parse(b.getAttribute('data-steps')); } catch (e) { return; }
    var items = Array.prototype.slice.call(b.querySelectorAll('.hd-item')), imgs = Array.prototype.slice.call(b.querySelectorAll('.hd-img')),
        spots = Array.prototype.slice.call(b.querySelectorAll('.hd-spot')), pin = b.querySelector('.hd-pin'), cur = -1, timer = 0, hold = 0;
    /* data-pace="read" (Backup page): each sub-step stays open long enough to read its text, and the block waits
       while the list is pointed at with a mouse. Every block waits while a keyboard user is inside it. */
    var pace = b.getAttribute('data-pace') === 'read', over = false, kb = false;
    var bar = b.querySelector('.window-bar span'), title = bar ? bar.textContent : '';
    function dur(k) {
      if (!pace || !items[k]) return STEP;
      var body = items[k].querySelector('.hd-body');
      return Math.min(16000, Math.max(STEP, (body ? body.textContent.length : 0) * 40));
    }
    b.style.setProperty('--hd-ms', STEP + 'ms');
    if (pace) {
      var acc = b.querySelector('.hd-acc');
      if (acc) {
        acc.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') over = true; });
        acc.addEventListener('pointerleave', function () { over = false; });
      }
    }
    b.addEventListener('focusin', function (e) { try { kb = e.target.matches(':focus-visible'); } catch (x) { kb = false; } });
    b.addEventListener('focusout', function (e) { if (!e.relatedTarget || !b.contains(e.relatedTarget)) kb = false; });
    function show(k) {
      cur = k;
      var s = steps[k];
      imgs.forEach(function (im, i) { im.classList.toggle('is-on', i === s.s); });
      if (bar) bar.textContent = (imgs[s.s] && imgs[s.s].getAttribute('data-title')) || title;
      spots.forEach(function (sp, i) {
        var bx = s.b[i];
        if (!bx) { sp.classList.remove('on'); return; }
        sp.style.left = (bx[0] / 12.8) + '%'; sp.style.top = (bx[1] / 8) + '%'; sp.style.width = (bx[2] / 12.8) + '%'; sp.style.height = (bx[3] / 8) + '%';
        sp.classList.add('on');
      });
      /* (kept at least 20px in from the edge, so a box at the side of the screen keeps a whole pin) */
      pin.textContent = k + 1; pin.style.left = 'max(20px, ' + (s.b[0][0] / 12.8) + '%)'; pin.style.top = 'max(20px, ' + (s.b[0][1] / 8) + '%)'; pin.style.opacity = 1;
      items.forEach(function (it, i) {
        var on = i === k;
        it.classList.toggle('is-on', on);
        it.classList.remove('run');
        it.querySelector('.hd-btn').setAttribute('aria-expanded', on ? 'true' : 'false');
        if (on) it.style.setProperty('--hd-ms', dur(i) + 'ms');
        if (on && !reduce && !hold) { void it.offsetWidth; it.classList.add('run'); }
      });
    }
    function visible() {
      var r = b.getBoundingClientRect(), h = window.innerHeight || document.documentElement.clientHeight;
      return r.top < h * 0.7 && r.bottom > 200 && !document.hidden && !over && !kb;
    }
    function loop() {
      clearTimeout(timer); timer = 0;
      if (reduce || hold || !visible()) return;
      timer = setTimeout(function () { timer = 0; show((cur + 1) % steps.length); loop(); }, dur(cur));
    }
    items.forEach(function (it, k) {
      it.querySelector('.hd-btn').addEventListener('click', function () {
        clearTimeout(timer); timer = 0; clearTimeout(hold);
        hold = setTimeout(function () { hold = 0; if (items[cur]) { items[cur].classList.remove('run'); void items[cur].offsetWidth; items[cur].classList.add('run'); } loop(); }, HOLD);
        show(k);
      });
    });
    show(0);
    window.setInterval(function () { if (visible()) { if (!timer && !hold) { var it = items[cur]; if (it && !it.classList.contains('run') && !reduce) it.classList.add('run'); loop(); } } else if (timer) { clearTimeout(timer); timer = 0; if (items[cur]) items[cur].classList.remove('run'); } }, 700);
  });
})();

/* Live download counter on the home page (the card under the buttons, data-dl-live).
   Adds up GitHub's download counts for the four installers (Windows, macOS, Linux .deb and AppImage) of every
   release, once per hour per browser. Shows the card with a LIVE tag. If GitHub cannot be reached it shows
   milestone.downloads from config.js with a plain "so far" tag, and if there is no figure at all the card stays
   hidden, so the page never states a number that was not checked. ?liveRepo=<owner/name> on localhost only,
   for testing. */
(function () {
  'use strict';
  var box = document.querySelector('[data-dl-live]');
  if (!box) return;
  var C = window.INVOICEO || {};
  var repo = (C.liveDownloads && C.liveDownloads.repo) || '';
  var fallback = parseInt((C.milestone || {}).downloads, 10) || 0;
  if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) {
    var q = /[?&]liveRepo=([^&#]*)/.exec(location.search);
    if (q) repo = decodeURIComponent(q[1]);
  }
  var KEY = 'invoiceo_dl_live', MAX_AGE = 3600 * 1000;
  var NAMES = /^Invoiceo-(Setup-Windows\.exe|macOS\.dmg|Linux\.deb|Linux\.AppImage)$/;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var countEl = box.querySelector('[data-dl-count]'), tagEl = box.querySelector('[data-dl-tag]');

  function pct(x) { return x > 0 && x < 0.01 ? '<1%' : Math.round(x * 100) + '%'; }
  function split(parts) {
    var sp = box.querySelector('[data-dl-split]');
    if (!sp || !parts) return;
    var sum = parts.win + parts.mac + parts.lin;
    if (!(sum > 0)) return;
    ['win', 'mac', 'lin'].forEach(function (k) {
      var share = parts[k] / sum;
      var bar = sp.querySelector('[data-bar="' + k + '"]'), lab = sp.querySelector('[data-pct="' + k + '"]');
      if (bar) { bar.style.flexGrow = String(parts[k]); bar.hidden = !(parts[k] > 0); }
      if (lab) lab.textContent = pct(share);
    });
    sp.hidden = false;
  }
  function show(n, live, parts) {
    if (!(n > 0)) return;
    if (live) split(parts);
    if (!live) {
      box.classList.add('is-static');
      tagEl.textContent = box.getAttribute('data-sofar-label') || tagEl.textContent;
    }
    box.hidden = false;
    if (reduce) { countEl.textContent = n.toLocaleString('en-IN'); return; }
    var start = null, ms = 1300, done = false;
    function step(t) {
      if (done) return;
      if (start === null) start = t;
      var k = Math.min(1, (t - start) / ms), e = 1 - Math.pow(1 - k, 3);
      countEl.textContent = Math.round(n * e).toLocaleString('en-IN');
      if (k < 1) window.requestAnimationFrame(step);
    }
    window.requestAnimationFrame(step);
    setTimeout(function () { done = true; countEl.textContent = n.toLocaleString('en-IN'); }, ms + 400); // always end on the exact number
  }
  function remembered() {
    try {
      var v = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (v && v.n > 0 && Date.now() - v.t < MAX_AGE) return v;
    } catch (e) {}
    return null;
  }
  function remember(n, parts) { try { localStorage.setItem(KEY, JSON.stringify({ n: n, p: parts, t: Date.now() })); } catch (e) {} }

  var cached = remembered();
  if (cached) { show(cached.n, true, cached.p); return; }
  if (!repo || !window.fetch) { show(fallback, false); return; }
  var ctl = window.AbortController ? new AbortController() : null;
  var timer = setTimeout(function () { if (ctl) ctl.abort(); }, 4500);
  fetch('https://api.github.com/repos/' + repo + '/releases?per_page=100', {
    headers: { Accept: 'application/vnd.github+json' }, signal: ctl ? ctl.signal : undefined
  }).then(function (r) { if (!r.ok) throw new Error('http ' + r.status); return r.json(); })
    .then(function (list) {
      var total = 0, parts = { win: 0, mac: 0, lin: 0 };
      (list || []).forEach(function (rel) {
        (rel.assets || []).forEach(function (a) {
          var m = NAMES.exec(a.name), c = a.download_count || 0;
          if (!m) return;
          total += c;
          if (/Windows/.test(m[1])) parts.win += c; else if (/macOS/.test(m[1])) parts.mac += c; else parts.lin += c;
        });
      });
      if (total < 1) throw new Error('no count');
      clearTimeout(timer);
      remember(total, parts);
      show(total, true, parts);
    })
    .catch(function () { clearTimeout(timer); show(fallback, false); });
})();

// ── Video review (home pages): our own poster until the visitor presses play, then YouTube's
// privacy-enhanced player (youtube-nocookie.com). Nothing is loaded from YouTube before that.
// The player is driven by YouTube's postMessage interface (enablejsapi=1):
//   - chapter links jump to their time without reloading the player (no extra Back-button steps);
//   - playback is paused at data-end (7:46) even when the timeline is dragged past it, so the
//     creator's closing sales pitch is not played on our page.
// If the player never answers, a chapter swaps in a fresh player (replaceWith, so no history entry).
// Without JS the poster and chapters open the video on YouTube. On iPhone/iPad, Safari may ask for a
// second tap on YouTube's own play button: browsers there do not let an inserted player start with sound.
// Counted (when analytics is on) as video_play (placement: poster / chapter).
(function () {
  'use strict';
  var box = document.querySelector('[data-vid]');
  if (!box) return;
  var id = box.getAttribute('data-vid');
  var end = parseInt(box.getAttribute('data-end'), 10) || 0;
  var section = box.closest('section') || document;
  var chapters = Array.prototype.slice.call(section.querySelectorAll('.vid-ch[data-start]'));
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var frame = null, ready = false, listenTimer = null;
  function plain(e) { return !(e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || (e.button && e.button !== 0)); }
  function send(func, args) {
    if (!frame || !frame.contentWindow) return;
    frame.contentWindow.postMessage(JSON.stringify({ event: 'command', func: func, args: args || [] }), '*');
  }
  function makeFrame(start) {
    var f = document.createElement('iframe');
    f.title = box.getAttribute('data-title') || 'Video';
    f.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share');
    f.setAttribute('allowfullscreen', '');
    f.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
    f.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) +
      '?autoplay=1&rel=0&playsinline=1&enablejsapi=1&origin=' + encodeURIComponent(location.origin) +
      (start > 0 ? '&start=' + start : '') + (end > start ? '&end=' + end : '');
    f.addEventListener('load', function () {
      // ask the player to report its state (it then sends onReady and infoDelivery with currentTime)
      var tries = 0;
      clearInterval(listenTimer);
      listenTimer = setInterval(function () {
        if (ready || ++tries > 20 || !f.contentWindow) { clearInterval(listenTimer); return; }
        f.contentWindow.postMessage(JSON.stringify({ event: 'listening', id: 'invoiceo-video', channel: 'widget' }), '*');
      }, 250);
    });
    return f;
  }
  window.addEventListener('message', function (e) {
    if (!frame || e.source !== frame.contentWindow || !/^https:\/\/www\.youtube(-nocookie)?\.com$/.test(e.origin)) return;
    var d;
    try { d = typeof e.data === 'string' ? JSON.parse(e.data) : e.data; } catch (err) { return; }
    if (!d || typeof d !== 'object') return;
    if (d.event === 'onReady' || d.event === 'infoDelivery' || d.event === 'initialDelivery') ready = true;
    var info = d.info || {};
    // past the end (played on, or the timeline dragged there): pause at the end
    if (end && typeof info.currentTime === 'number' && info.currentTime >= end - 0.3 && info.playerState !== 2) {
      send('pauseVideo');
      send('seekTo', [end, true]);
    }
  });
  function mark(start, placement) {
    chapters.forEach(function (c) {
      var on = placement === 'chapter' && (parseInt(c.getAttribute('data-start'), 10) || 0) === start;
      c.classList.toggle('is-active', on);
      if (on) c.setAttribute('aria-current', 'true'); else c.removeAttribute('aria-current');
    });
  }
  function play(start, placement) {
    if (!frame) {
      frame = makeFrame(start);
      box.textContent = '';
      box.appendChild(frame);
      box.classList.add('is-playing');
    } else if (ready) {
      send('seekTo', [start, true]);
      send('playVideo');
    } else {
      var f = makeFrame(start);
      frame.replaceWith(f);
      frame = f;
    }
    mark(start, placement);
    try { frame.focus({ preventScroll: true }); } catch (e) { frame.focus(); }
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'video_play', { video_id: id, start: start, placement: placement, page_path: location.pathname, transport_type: 'beacon' });
    }
  }
  box.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a.vid-poster');
    if (!a || !plain(e)) return;
    e.preventDefault();
    play(0, 'poster');
  });
  chapters.forEach(function (c) {
    c.addEventListener('click', function (e) {
      if (!plain(e)) return;
      e.preventDefault();
      play(parseInt(c.getAttribute('data-start'), 10) || 0, 'chapter');
      // on a phone the list is below the player: bring the player back into view (below the sticky header)
      var r = box.getBoundingClientRect();
      var head = (document.querySelector('.site-header') || {}).offsetHeight || 0;
      if (r.top < head || r.bottom > (window.innerHeight || 0)) box.scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' });
    });
  });
})();

/* Plans page: a click anywhere on a plan card chooses it (the round mark is a real radio button, so the
   keyboard works without this). Links and buttons inside a card do their own job as well. */
(function () {
  document.querySelectorAll('[data-pick]').forEach(function (card) {
    var radio = card.querySelector('.pick-radio');
    if (!radio) return;
    var touched = function () { card.parentNode.classList.add('is-touched'); };   // site.css: the tick answers at once after the first choice
    radio.addEventListener('change', touched);
    card.addEventListener('click', function () { touched(); radio.checked = true; });
    // A card below the screen plays its entrance when it is scrolled to.
    if ('IntersectionObserver' in window && card.getBoundingClientRect().top > window.innerHeight) {
      card.classList.add('is-waiting', 'is-late');
      var seen = new IntersectionObserver(function (entries) {
        if (!entries.some(function (e) { return e.isIntersecting; })) return;
        seen.disconnect();
        card.classList.remove('is-waiting');
      }, { threshold: 0.2 });
      seen.observe(card);
    }
  });
  document.querySelectorAll('[data-pick-pro]').forEach(function (link) {   // "See Pro" further down the page
    link.addEventListener('click', function () {
      var pro = document.querySelector('.pick-radio[value="pro"]');
      if (pro) pro.checked = true;
    });
  });
})();
