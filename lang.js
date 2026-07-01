/* ==========================================================
   MEKINA — lang.js  (v3 — simplified, no selector fighting)

   Rule: JS-rendered content (dashboard cards, category rows,
   question text) handles its own language swap by reading
   getLang() at render time. This file only handles STATIC
   HTML elements — nav labels, page headers, heatmap titles —
   using a simple data-attribute convention.

   data-am / data-ti / data-en on any element → its textContent
   is set to the matching value on load. That's it.
   ========================================================== */
   'use strict';

   function getLang() {
     try { return localStorage.getItem('mekina_lang') || 'am'; }
     catch(e) { return 'am'; }
   }
   
   const STRINGS = {
     backHome:         { am: 'ወደ ቤት',            ti: 'ናብ ገዛ',           en: 'Home' },
     dashboard:        { am: 'ዳሽቦርድ',             ti: 'ዳሽቦርድ',            en: 'Dashboard' },
     practice:         { am: 'ልምምድ',              ti: 'ልምምድ',             en: 'Practice' },
     welcomeBack:      { am: 'እንኳን ደህና መጡ',      ti: 'ሰላም ምጽኣትካ',       en: 'Welcome back' },
     practiceActivity: { am: 'የልምምድ እንቅስቃሴ',      ti: 'ንጥፈት ልምምድ',        en: 'Practice activity' },
     streak:           { am: '5 ቀን ተከታታይ',        ti: '5 መዓልቲ ተኸታተሊ',    en: '5-day streak' },
     streakSub:        { am: 'ይቀጥሉ!',             ti: 'ቀጽሉ!',             en: 'keep it going' },
     chooseCategory:   { am: 'ለመለማመድ ምድብ ይምረጡ',  ti: 'ምድብ ንምልምምድ ምረጽ',  en: 'Choose a category' },
     questionOf:       { am: 'ጥያቄ {n} ከ {t}',     ti: 'ሕቶ {n} ካብ {t}',   en: 'Question {n} of {t}' },
     sessionDone:      { am: 'ጨርሰዋል',             ti: 'ወዲእካ',             en: "You're done" },
     practiceAgain:    { am: 'እንደገና ይለማመዱ',      ti: 'ብኻልእ ለማምድ',       en: 'Practice again' },
     backToCategories: { am: '← ወደ ምድቦች',        ti: '← ናብ ምድባት',        en: '← Back to categories' },
     great:            { am: 'በጣም ጥሩ!',           ti: 'ኣዝዩ ጽቡቕ!',        en: 'Great work!' },
     goodProgress:     { am: 'ጥሩ መሻሻል',           ti: 'ጽቡቕ ምዕባለ',         en: 'Good progress' },
     keepPracticing:   { am: 'መለማመድዎን ይቀጥሉ',     ti: 'ምለማምድ ቀጽል',       en: 'Keep practicing' },
     explanation:      { am: 'ማብራሪያ',             ti: 'መብርሂ',             en: 'Explanation' },
     signUpToContinue: { am: 'ለመቀጠል ይመዝገቡ',      ti: 'ንምቅጻል ምዝገብ',      en: 'Sign up to continue' },
     signUp:           { am: 'ይመዝገቡ',             ti: 'ምዝገብ',             en: 'Sign Up' },
     tryAgainLabel:    { am: 'እንደገና ይሞክሩ',        ti: 'ብኻልእ ፈትን',         en: 'Try again' },
   };
   
   function t(key, tokens) {
     const lang = getLang();
     const str = (STRINGS[key] && (STRINGS[key][lang] || STRINGS[key].en)) || key;
     if (!tokens) return str;
     return str.replace(/\{(\w+)\}/g, (_, k) => tokens[k] !== undefined ? tokens[k] : `{${k}}`);
   }
   
   /* ---- applyLang() ----
      Handles two things:
      1. Sets textContent on elements with data-am / data-ti / data-en
      2. Shows/hides the paired English secondary lines correctly:
         - en: hide native line, English line IS the primary (already set above)
         - am/ti: show native line (already set), show English secondary
      ----------------------------------------------------------------- */
   function applyLang() {
     const lang = getLang();
   
     // 1. Swap text content on data-attributed elements
     document.querySelectorAll('[data-am],[data-ti],[data-en]').forEach((el) => {
       const text = el.dataset[lang] || el.dataset.en || el.dataset.am || '';
       if (text !== '') el.textContent = text;
     });
   
     // 2. In English mode: hide all native-language (*-am) elements since the
     //    data-en attribute already put English text into them.
     //    In am/ti mode: show them (default).
     const nativeEls = document.querySelectorAll(
       '.dash-greeting-am, .dash-heat-title-am, .dash-streak-am, .page-header-am, .lang-section-am, .why-text-am'
     );
     nativeEls.forEach((el) => {
       el.style.display = lang === 'en' ? 'none' : '';
     });
   
     // 3. The paired English secondary lines (greeting-en, streak-en, etc.)
     //    should be hidden in English mode (redundant — the primary IS English)
     //    and visible in am/ti mode (as the helpful English translation).
     const enSecondaryEls = document.querySelectorAll(
       '#dashGreetingEn, #dashHeatEn, #dashStreakEn, .page-header-en, .lang-section-en, .why-text-en'
     );
     enSecondaryEls.forEach((el) => {
       el.style.display = lang === 'en' ? 'none' : '';
     });
   }
   
   if (document.readyState === 'loading') {
     document.addEventListener('DOMContentLoaded', applyLang);
   } else {
     applyLang();
   }