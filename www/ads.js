/* Ads for the free version, through Google AdMob. Pro removes them entirely.
   - A banner pinned to the bottom of the screen, hidden whenever a sheet (settings, paywall...) is open.
   - A full-screen interstitial between games, at most once every few minutes.
   Consent: Google's consent form (UMP) runs first where the law needs it (UK, EEA, Switzerland);
   on iOS the App Tracking Transparency prompt follows. No ad is requested before consent allows it.
   Ad unit IDs come from config.js; empty ones fall back to Google's public test units. */
window.Ads = (function () {
  'use strict';
  var cfg = window.APP_CONFIG, Pro = window.Pro;
  var cap = window.Capacitor;
  var native = !!(cap && cap.isNativePlatform && cap.isNativePlatform());
  var platform = native && cap.getPlatform ? cap.getPlatform() : 'web';
  var AM = native && cap.registerPlugin ? cap.registerPlugin('AdMob') : null;

  // Google's published test units: safe to show, earn nothing.
  var TEST = {
    ios: { banner: 'ca-app-pub-3940256099942544/2435281174', interstitial: 'ca-app-pub-3940256099942544/4411468910' },
    android: { banner: 'ca-app-pub-3940256099942544/9214589741', interstitial: 'ca-app-pub-3940256099942544/1033173712' }
  };
  var units = (cfg.admob && cfg.admob[platform]) || {};
  var bannerId = units.banner || (TEST[platform] || {}).banner;
  var interId = units.interstitial || (TEST[platform] || {}).interstitial;
  var testing = !units.banner || !units.interstitial;
  var CAP_MS = ((cfg.admob && cfg.admob.interstitialEveryMinutes) || 3) * 60000;

  var state = { ready: false, banner: 'off', interLoaded: false, lastInter: 0, sheets: 0, npa: false, privacyRequired: false };
  var starting = null;

  function on() { return !!(AM && bannerId && !Pro.state.active); }
  function setHeight(h) { document.documentElement.style.setProperty('--ad-h', (h > 0 ? Math.round(h) : 0) + 'px'); }
  function opts(id) { return { adId: id, isTesting: testing, npa: state.npa }; }
  function quiet(p) { return p && p.catch ? p.catch(function () {}) : p; }

  function prepareInterstitial() {
    if (!on() || state.interLoaded) return;
    quiet(AM.prepareInterstitial(opts(interId)).then(function () { state.interLoaded = true; }));
  }
  function showBanner() {
    if (!on() || !state.ready) return;
    if (state.sheets > 0) { state.banner = 'wanted'; return; }
    if (state.banner === 'hidden') { state.banner = 'shown'; quiet(AM.resumeBanner()); return; }
    if (state.banner === 'shown') return;
    state.banner = 'shown';
    var o = opts(bannerId); o.adSize = 'ADAPTIVE_BANNER'; o.position = 'BOTTOM_CENTER'; o.margin = 0;
    quiet(AM.showBanner(o));
  }

  /** Ask for consent where required, then start ads. Safe to call more than once. */
  function init() {
    if (!on()) { setHeight(0); return Promise.resolve(false); }
    if (state.ready) { showBanner(); return Promise.resolve(true); }
    if (starting) return starting;
    starting = Promise.resolve()
      .then(function () { return AM.requestConsentInfo(); })
      .then(function (info) {
        state.privacyRequired = !!(info && info.privacyOptionsRequirementStatus === 'REQUIRED');
        if (info && info.status === 'REQUIRED' && info.isConsentFormAvailable) return AM.showConsentForm();
        return info;
      })
      .then(function (info) {
        if (info && info.canRequestAds === false) throw new Error('no consent');
        if (platform !== 'ios') return;
        return AM.trackingAuthorizationStatus().then(function (t) {
          if (t && t.status === 'notDetermined') return AM.requestTrackingAuthorization().then(function () { return AM.trackingAuthorizationStatus(); });
          return t;
        }).then(function (t) { state.npa = !t || t.status !== 'authorized'; });
      })
      .then(function () { return AM.initialize({ initializeForTesting: testing }); })
      .then(function () {
        state.ready = true;
        if (AM.addListener) {
          quiet(AM.addListener('bannerAdSizeChanged', function (s) { setHeight(state.banner === 'shown' && s ? s.height : 0); }));
          quiet(AM.addListener('interstitialAdDismissed', function () { state.interLoaded = false; prepareInterstitial(); }));
          quiet(AM.addListener('interstitialAdFailedToShow', function () { state.interLoaded = false; prepareInterstitial(); }));
        }
        showBanner(); prepareInterstitial();
        return true;
      })
      .catch(function () { return false; })   // no consent or no network: the app simply runs without ads
      .then(function (r) { starting = null; return r; });
    return starting;
  }

  /** How many sheets are open over the screen. The banner must never cover a sheet's buttons. */
  function sheets(n) {
    var was = state.sheets; state.sheets = n;
    if (!AM || !state.ready || (was > 0) === (n > 0)) return;
    if (n > 0 && state.banner === 'shown') { state.banner = 'hidden'; setHeight(0); quiet(AM.hideBanner()); }
    else if (n === 0 && (state.banner === 'hidden' || state.banner === 'wanted')) showBanner();
  }

  /** Between games. Resolves once any ad has been dismissed, so the next screen opens behind it. */
  function betweenGames() {
    if (!on() || !state.ready || !state.interLoaded) return Promise.resolve(false);
    var now = Date.now();
    if (state.lastInter && now - state.lastInter < CAP_MS) return Promise.resolve(false);
    state.lastInter = now; state.interLoaded = false;
    return AM.showInterstitial().then(function () { return true; }, function () { prepareInterstitial(); return false; });
  }

  /** Pro bought or lost. */
  function proChanged() {
    if (!AM) return;
    if (Pro.state.active) {
      if (state.banner !== 'off') quiet(AM.removeBanner());
      state.banner = 'off'; state.interLoaded = false; setHeight(0);
    } else init();
  }

  /** Lets a person change their ad consent later, from Settings. Only offered where the law requires it. */
  function privacyOptions() { return AM ? quiet(AM.showPrivacyOptionsForm()) : Promise.resolve(); }

  setHeight(0);
  return { init: init, sheets: sheets, betweenGames: betweenGames, proChanged: proChanged, privacyOptions: privacyOptions,
    state: state, native: native };
})();
