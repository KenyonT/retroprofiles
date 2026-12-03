// RetroProfiles account login + cross-device progress sync (Firebase Auth + Firestore).
// Every localStorage key that starts with "retroprofiles-" or "rp-" is mirrored to users/{uid}.
(() => {
  const config = window.RP_FIREBASE_CONFIG;
  const testBackend = window.__rpSyncBackend; // used only by automated tests
  if (!config && !testBackend) return;

  const SDK = 'https://www.gstatic.com/firebasejs/10.12.2/';
  const LEGACY = new Set(['retroprofiles-v1', 'retroprofiles-alttp-v1', 'retroprofiles-sh4-v1', 'retroprofiles-alttp-checks']);
  const DATES_KEY = 'rp-unlock-times-v1';
  const DEFAULT_NAME = 'ZekkaV';
  const LINK_KEY = 'rpsync-uid', DIRTY_KEY = 'rpsync-dirty', DEVICE_KEY = 'rpsync-device';
  const store = window.localStorage;
  const rawSet = Storage.prototype.setItem, rawRemove = Storage.prototype.removeItem;
  const isSynced = k => typeof k === 'string' && /^(retroprofiles-|rp-)/.test(k) && !LEGACY.has(k);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  let deviceId = store.getItem(DEVICE_KEY);
  if (!deviceId) { deviceId = Math.random().toString(36).slice(2) + Date.now().toString(36); rawSet.call(store, DEVICE_KEY, deviceId); }

  let backend = null, user = null, applying = false, timer = null, status = 'idle', unsubscribe = null, authKnown = false;

  // ---------- local snapshot / apply ----------
  function localData() {
    const out = {};
    for (let i = 0; i < store.length; i++) { const k = store.key(i); if (isSynced(k)) out[k] = store.getItem(k); }
    return out;
  }
  function same(a, b) {
    const ka = Object.keys(a || {}).sort(), kb = Object.keys(b || {}).sort();
    return ka.length === kb.length && ka.every((k, i) => k === kb[i] && a[k] === b[k]);
  }
  function applyData(data) {
    applying = true;
    try {
      Object.keys(localData()).forEach(k => { if (!(k in data)) rawRemove.call(store, k); });
      Object.entries(data).forEach(([k, v]) => { if (isSynced(k) && typeof v === 'string') rawSet.call(store, k, v); });
    } finally { applying = false; }
  }

  // ---------- merge (first sign-in on a device) ----------
  const parse = v => { try { return JSON.parse(v); } catch { return v; } };
  const isObj = v => v && typeof v === 'object' && !Array.isArray(v);
  function mergeValue(local, remote, keepEarliest) {
    if (Array.isArray(local) && Array.isArray(remote)) {
      const all = [...new Set([...remote, ...local])];
      return all.every(x => typeof x === 'number') ? all.sort((a, b) => a - b) : all;
    }
    if (isObj(local) && isObj(remote)) {
      const out = { ...local };
      for (const [k, v] of Object.entries(remote)) out[k] = k in local ? mergeValue(local[k], v, keepEarliest) : v;
      return out;
    }
    if (keepEarliest && typeof local === 'number' && typeof remote === 'number') return Math.min(local, remote);
    return remote === undefined ? local : remote;
  }
  function mergeData(local, remote) {
    const out = { ...local };
    for (const [k, v] of Object.entries(remote || {})) {
      if (!(k in local)) { out[k] = v; continue; }
      const merged = mergeValue(parse(local[k]), parse(v), k === DATES_KEY);
      out[k] = typeof merged === 'string' ? merged : JSON.stringify(merged);
    }
    return out;
  }

  // ---------- push local changes ----------
  Storage.prototype.setItem = function (k, v) { rawSet.call(this, k, v); if (this === store && !applying && isSynced(k)) changed(); };
  Storage.prototype.removeItem = function (k) { rawRemove.call(this, k); if (this === store && !applying && isSynced(k)) changed(); };
  function changed() {
    if (!user) return;
    rawSet.call(store, DIRTY_KEY, '1');
    setStatus('saving');
    clearTimeout(timer);
    timer = setTimeout(push, 700);
  }
  async function push() {
    clearTimeout(timer); timer = null;
    if (!user) return;
    try {
      await backend.write(user.uid, { data: localData(), updatedAt: Date.now(), device: deviceId });
      rawRemove.call(store, DIRTY_KEY);
      setStatus('synced');
    } catch (e) { console.warn('RetroProfiles sync failed', e); setStatus('offline'); }
    publishOverlay().catch(e => console.warn('RetroProfiles overlay link failed', e));
  }

  // ---------- OBS overlay link ----------
  // overlay.html?key=... reads overlays/{key} without signing in (Google sign-in does not work inside OBS).
  // The document holds only what the overlay needs: unlock dates and the test-pop-up stamp.
  const OVERLAY_KEY = 'rp-overlay-key-v1';
  async function publishOverlay() {
    const key = store.getItem(OVERLAY_KEY);
    if (!user || !key || !backend || !backend.writeOverlay) return false;
    await backend.writeOverlay(key, {
      owner: user.uid,
      dates: store.getItem(DATES_KEY) || '{}',
      test: store.getItem('rp-overlay-test-v1') || '0',
      updatedAt: Date.now()
    });
    return true;
  }
  window.addEventListener('online', () => { if (user && store.getItem(DIRTY_KEY)) push(); });
  window.addEventListener('pagehide', () => { if (timer) push(); });

  function reloadWith(message) {
    try { sessionStorage.setItem('rpsync-toast', message); } catch {}
    location.reload();
  }

  // ---------- sign-in flow ----------
  async function onUser(u) {
    if (unsubscribe) { unsubscribe(); unsubscribe = null; }
    user = u;
    authKnown = true;
    drawButton();
    if (!u) return;
    setStatus('saving');
    let remote;
    try { remote = await backend.read(u.uid); } catch (e) { console.warn(e); setStatus('offline'); return; }
    const local = localData(), linked = store.getItem(LINK_KEY) === u.uid;
    let next = local;
    if (remote && remote.data) {
      if (!linked) next = mergeData(local, remote.data);       // first sign-in here: keep everything from both
      else if (!store.getItem(DIRTY_KEY)) next = remote.data;  // cloud is the source of truth
    }
    rawSet.call(store, LINK_KEY, u.uid);
    if (!remote) nameNewAccount(u); // brand-new account: don't inherit the default profile name
    const changedHere = !same(local, next);
    if (changedHere) applyData(next);
    if (!remote || !same(remote.data, next)) await push(); else { rawRemove.call(store, DIRTY_KEY); setStatus('synced'); }
    if (changedHere) { reloadWith(linked ? 'Progress updated from your account.' : 'Signed in. Progress from this device was merged with your account.'); return; }
    unsubscribe = backend.watch(u.uid, doc => {
      if (!doc || !doc.data || doc.device === deviceId || store.getItem(DIRTY_KEY)) return;
      if (!same(localData(), doc.data)) { applyData(doc.data); reloadWith('Progress updated from another device.'); }
    });
  }
  function nameNewAccount(u) {
    const name = String(u.displayName || (u.email || '').split('@')[0] || '').trim().slice(0, 32);
    if (!name || typeof state !== 'object' || !state || state.name !== DEFAULT_NAME) return;
    state.name = name;
    try { save(); } catch {}
    try { window.render(); } catch {}
  }
  async function signOut() {
    if (timer || store.getItem(DIRTY_KEY)) await push();
    if (store.getItem(DIRTY_KEY) && !confirm('Some progress has not reached the cloud yet (you seem to be offline). Sign out anyway and discard it on this device?')) return;
    await backend.signOut();
    rawRemove.call(store, LINK_KEY); rawRemove.call(store, DIRTY_KEY);
    applyData({});
    reloadWith('Signed out. Your progress is saved in your account.');
  }

  // ---------- UI ----------
  const css = document.createElement('style');
  css.textContent = `.rp-auth-btn{margin-left:10px;padding:5px 10px;border:1px solid #ffffff70;border-radius:3px;background:#0005;color:#fff;font:700 12px Roboto,Arial,sans-serif;letter-spacing:.3px;cursor:pointer;white-space:nowrap;display:inline-flex;align-items:center;gap:6px}.rp-auth-btn:hover{background:#7f6bd6}.rp-auth-dot{width:8px;height:8px;border-radius:50%;background:#9a9a9a}.rp-auth-dot.synced{background:#6fd36f}.rp-auth-dot.saving{background:#f0c14b}.rp-auth-dot.offline{background:#e06060}
.rp-auth-modal{position:fixed;inset:0;background:#000a;z-index:1000;display:flex;align-items:center;justify-content:center;padding:16px}.rp-auth-box{background:#fff;color:#333;width:100%;max-width:380px;border-radius:4px;box-shadow:0 10px 40px #0008;font:14px Roboto,Arial,sans-serif;overflow:hidden}.rp-auth-box header{background:#5e4b8b;color:#fff;padding:12px 16px;font-weight:700;display:flex;justify-content:space-between;align-items:center}.rp-auth-box header button{background:none;border:0;color:#fff;font-size:20px;cursor:pointer;line-height:1}.rp-auth-body{padding:16px;display:flex;flex-direction:column;gap:10px}.rp-auth-body input{padding:9px;border:1px solid #bbb;border-radius:3px;font:inherit}.rp-auth-body .primary,.rp-auth-google{padding:10px;border:0;border-radius:3px;font:700 14px Roboto,Arial,sans-serif;cursor:pointer}.rp-auth-body .primary{background:#6a9a4f;color:#fff}.rp-auth-google{background:#fff;border:1px solid #bbb!important;display:flex;align-items:center;justify-content:center;gap:8px;color:#333}.rp-auth-or{text-align:center;color:#888;font-size:12px}.rp-auth-links{display:flex;justify-content:space-between;font-size:12px}.rp-auth-links button{background:none;border:0;color:#5e4b8b;cursor:pointer;padding:0;font:inherit;text-decoration:underline}.rp-auth-msg{font-size:13px;color:#b23b3b;min-height:1em}.rp-auth-msg.ok{color:#3c7d2a}.rp-auth-note{font-size:12px;color:#777}
.rp-auth-toast{position:fixed;left:50%;bottom:22px;transform:translateX(-50%);background:#2b2342;color:#fff;padding:10px 16px;border-radius:4px;z-index:1001;font:13px Roboto,Arial,sans-serif;box-shadow:0 4px 18px #0006;max-width:calc(100% - 32px)}
@media(max-width:760px){.rp-auth-btn .rp-auth-label{display:none}.rp-auth-btn{margin-left:6px;padding:5px 7px}}`;
  document.head.appendChild(css);

  const btn = document.createElement('button');
  btn.type = 'button'; btn.className = 'rp-auth-btn';
  const account = document.getElementById('account');
  (account ? account.parentNode : document.body).insertBefore(btn, account ? account.nextSibling : null);
  btn.addEventListener('click', () => (user ? openAccount() : openSignIn()));

  function setStatus(s) { status = s; drawButton(); }
  function drawButton() {
    btn.style.visibility = authKnown ? '' : 'hidden';
    if (account) account.style.display = user ? '' : 'none'; // the profile menu only makes sense when signed in
    const label = !user ? 'SIGN IN' : status === 'saving' ? 'SAVING…' : status === 'offline' ? 'OFFLINE' : 'SYNCED';
    btn.innerHTML = '<span class="rp-auth-dot ' + (user ? status : '') + '"></span><span class="rp-auth-label">' + label + '</span>';
    btn.title = user ? 'Signed in as ' + (user.email || 'account') : 'Sign in to sync your progress across devices';
  }

  function modal(title, body) {
    closeModal();
    const m = document.createElement('div');
    m.className = 'rp-auth-modal';
    m.innerHTML = '<div class="rp-auth-box" role="dialog" aria-modal="true" aria-label="' + esc(title) + '"><header>' + esc(title) + '<button type="button" aria-label="Close" data-close>×</button></header><div class="rp-auth-body">' + body + '</div></div>';
    m.addEventListener('click', e => { if (e.target === m || e.target.closest('[data-close]')) closeModal(); });
    document.addEventListener('keydown', escClose);
    document.body.appendChild(m);
    return m;
  }
  function escClose(e) { if (e.key === 'Escape') closeModal(); }
  function closeModal() { document.querySelector('.rp-auth-modal')?.remove(); document.removeEventListener('keydown', escClose); }

  const googleIcon = '<svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9 3.6l6.7-6.7C35.6 2.5 30.2 0 24 0 14.6 0 6.6 5.4 2.6 13.3l7.8 6C12.3 13.6 17.6 9.5 24 9.5z"/><path fill="#4285F4" d="M46.1 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.4c-.5 2.9-2.2 5.3-4.6 6.9l7.4 5.7c4.3-4 6.9-9.9 6.9-17.1z"/><path fill="#FBBC05" d="M10.4 28.7c-.5-1.4-.8-3-.8-4.7s.3-3.2.8-4.7l-7.8-6C.9 16.6 0 20.2 0 24s.9 7.4 2.6 10.7l7.8-6z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.4-5.7c-2.1 1.4-4.8 2.3-8.5 2.3-6.4 0-11.7-4.1-13.6-9.8l-7.8 6C6.6 42.6 14.6 48 24 48z"/></svg>';
  function friendly(e) {
    const code = (e && e.code) || '';
    return ({
      'auth/invalid-credential': 'Wrong e-mail or password.', 'auth/wrong-password': 'Wrong e-mail or password.', 'auth/user-not-found': 'No account with this e-mail.',
      'auth/email-already-in-use': 'This e-mail already has an account. Sign in instead.', 'auth/weak-password': 'Use a password with at least 6 characters.',
      'auth/invalid-email': 'Enter a valid e-mail address.', 'auth/popup-closed-by-user': 'Sign-in window was closed.', 'auth/cancelled-popup-request': '',
      'auth/network-request-failed': 'Network error. Check your connection.', 'auth/too-many-requests': 'Too many attempts. Try again in a few minutes.',
      'auth/unauthorized-domain': 'This site address is not authorized in the Firebase project (Authentication → Settings → Authorized domains).'
    })[code] ?? (e && e.message) ?? 'Something went wrong.';
  }

  function openSignIn(mode = 'signin') {
    const create = mode === 'create';
    const m = modal(create ? 'Create account' : 'Sign in',
      '<p class="rp-auth-note">Sign in to keep your trophies, unlock dates and guide checklists in sync across all your devices.</p>' +
      '<button type="button" class="rp-auth-google" data-google>' + googleIcon + ' Continue with Google</button>' +
      '<div class="rp-auth-or">or with e-mail</div>' +
      '<form data-form><div class="rp-auth-body" style="padding:0">' +
      '<input type="email" name="email" placeholder="E-mail" autocomplete="email" required>' +
      '<input type="password" name="password" placeholder="Password' + (create ? ' (min. 6 characters)' : '') + '" autocomplete="' + (create ? 'new-password' : 'current-password') + '" minlength="6" required>' +
      (create ? '<input type="password" name="confirm" placeholder="Confirm password" autocomplete="new-password" minlength="6" required>' : '') +
      '<button class="primary" type="submit">' + (create ? 'Create account' : 'Sign in') + '</button></div></form>' +
      '<div class="rp-auth-msg" aria-live="polite"></div>' +
      '<div class="rp-auth-links">' + (create ? '<button type="button" data-mode="signin">I already have an account</button>' : '<button type="button" data-mode="create">Create account</button><button type="button" data-reset>Forgot password?</button>') + '</div>');
    const msg = m.querySelector('.rp-auth-msg'), form = m.querySelector('[data-form]');
    const say = (t, ok) => { msg.textContent = t; msg.className = 'rp-auth-msg' + (ok ? ' ok' : ''); };
    const busy = async fn => { m.querySelectorAll('button,input').forEach(x => x.disabled = true); try { await fn(); } catch (e) { say(friendly(e)); } finally { m.querySelectorAll('button,input').forEach(x => x.disabled = false); } };
    m.querySelector('[data-google]').onclick = () => busy(async () => { await (await ready()).google(); closeModal(); });
    form.onsubmit = e => {
      e.preventDefault();
      const email = form.email.value.trim(), pass = form.password.value;
      if (create && pass !== form.confirm.value) { say('Passwords do not match.'); return; }
      busy(async () => { const b = await ready(); await (create ? b.create(email, pass) : b.signIn(email, pass)); closeModal(); });
    };
    m.querySelectorAll('[data-mode]').forEach(b => b.onclick = () => openSignIn(b.dataset.mode));
    m.querySelector('[data-reset]')?.addEventListener('click', () => {
      const email = form.email.value.trim();
      if (!email) { say('Type your e-mail above first.'); form.email.focus(); return; }
      busy(async () => { await (await ready()).reset(email); say('Password reset e-mail sent to ' + email + '.', true); });
    });
    m.querySelector('input[type=email]').focus();
  }

  function openAccount() {
    const m = modal('Your account',
      '<p>Signed in as <b>' + esc(user.email || user.displayName || 'account') + '</b></p>' +
      '<p class="rp-auth-note">Status: ' + ({ synced: 'all progress saved to the cloud.', saving: 'saving…', offline: 'offline — changes will be uploaded when you reconnect.', idle: 'connecting…' })[status] + '</p>' +
      '<button class="primary" type="button" data-sync>Sync now</button>' +
      '<button type="button" class="rp-auth-google" data-out>Sign out</button>' +
      '<p class="rp-auth-note">Signing out removes the progress from this device only. It stays in your account.</p>');
    m.querySelector('[data-sync]').onclick = async () => { await push(); openAccount(); };
    m.querySelector('[data-out]').onclick = () => signOut();
  }

  // ---------- backend ----------
  let readyPromise = null;
  function ready() { return readyPromise || (readyPromise = (testBackend ? Promise.resolve(testBackend) : firebaseBackend())); }
  async function firebaseBackend() {
    const [{ initializeApp }, A, F] = await Promise.all([import(SDK + 'firebase-app.js'), import(SDK + 'firebase-auth.js'), import(SDK + 'firebase-firestore.js')]);
    const app = initializeApp(config), auth = A.getAuth(app), db = F.getFirestore(app);
    const ref = uid => F.doc(db, 'users', uid);
    return {
      onAuth: cb => A.onAuthStateChanged(auth, cb),
      google: () => A.signInWithPopup(auth, new A.GoogleAuthProvider()),
      signIn: (e, p) => A.signInWithEmailAndPassword(auth, e, p),
      create: (e, p) => A.createUserWithEmailAndPassword(auth, e, p),
      reset: e => A.sendPasswordResetEmail(auth, e),
      signOut: () => A.signOut(auth),
      read: async uid => { const s = await F.getDoc(ref(uid)); return s.exists() ? s.data() : null; },
      write: (uid, doc) => F.setDoc(ref(uid), doc),
      writeOverlay: (key, doc) => F.setDoc(F.doc(db, 'overlays', key), doc),
      deleteOverlay: key => F.deleteDoc(F.doc(db, 'overlays', key)),
      watch: (uid, cb) => F.onSnapshot(ref(uid), s => { if (!s.metadata.hasPendingWrites) cb(s.exists() ? s.data() : null); })
    };
  }

  window.rpAccount = { get user() { return user; }, signOut, openSignIn, publishOverlay, deleteOverlay: key => (backend && backend.deleteOverlay ? backend.deleteOverlay(key) : Promise.resolve()) };
  drawButton();
  try { const t = sessionStorage.getItem('rpsync-toast'); if (t) { sessionStorage.removeItem('rpsync-toast'); const d = document.createElement('div'); d.className = 'rp-auth-toast'; d.textContent = t; document.body.appendChild(d); setTimeout(() => d.remove(), 4500); } } catch {}
  ready().then(b => { backend = b; b.onAuth(onUser); }).catch(e => { console.warn('RetroProfiles sign-in unavailable', e); btn.hidden = true; if (account) account.style.display = ''; });
})();
