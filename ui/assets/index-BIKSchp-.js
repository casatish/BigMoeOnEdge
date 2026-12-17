(function () {
  let e = document.createElement(`link`).relList;
  if (e && e.supports && e.supports(`modulepreload`)) return;
  for (let e of document.querySelectorAll(`link[rel="modulepreload"]`)) n(e);
  new MutationObserver((e) => {
    for (let t of e)
      if (t.type === `childList`)
        for (let e of t.addedNodes)
          e.tagName === `LINK` && e.rel === `modulepreload` && n(e);
  }).observe(document, { childList: !0, subtree: !0 });
  function t(e) {
    let t = {};
    return (
      e.integrity && (t.integrity = e.integrity),
      e.referrerPolicy && (t.referrerPolicy = e.referrerPolicy),
      (t.credentials =
        e.crossOrigin === `use-credentials`
          ? `include`
          : e.crossOrigin === `anonymous`
            ? `omit`
            : `same-origin`),
      t
    );
  }
  function n(e) {
    if (e.ep) return;
    e.ep = !0;
    let n = t(e);
    fetch(e.href, n);
  }
})();
var e = Array.isArray,
  t = Array.prototype.indexOf,
  n = Array.prototype.includes,
  r = Array.from,
  i = Object.defineProperty,
  a = Object.getOwnPropertyDescriptor,
  o = Object.getOwnPropertyDescriptors,
  s = Object.prototype,
  c = Array.prototype,
  l = Object.getPrototypeOf,
  u = Object.isExtensible,
  d = () => {};
function f(e) {
  return e();
}
function p(e) {
  for (var t = 0; t < e.length; t++) e[t]();
}
function m() {
  var e, t;
  return {
    promise: new Promise((n, r) => {
      ((e = n), (t = r));
    }),
    resolve: e,
    reject: t,
  };
}
function h(e, t, n = !1) {
  return e === void 0 ? (n ? t() : t) : e;
}
function g(e, t) {
  if (Array.isArray(e)) return e;
  if (t === void 0) return Array.from(e);
  if (!(Symbol.iterator in e)) {
    let n = Math.min(t, e.length);
    return Array.from({ length: n }, (t, n) => e[n]);
  }
  let n = [];
  for (let r of e) if ((n.push(r), n.length === t)) break;
  return n;
}
var _ = 1024,
  v = 2048,
  y = 4096,
  b = 8192,
  x = 16384,
  S = 32768,
  C = 1 << 25,
  w = 65536,
  T = 1 << 19,
  E = 1 << 20,
  D = 1 << 25,
  ee = 1 << 21,
  O = 1 << 22,
  k = 1 << 23,
  te = 1 << 27,
  ne = 1 << 26,
  re = Symbol(`$state`),
  ie = Symbol(`component`),
  ae = Symbol(`legacy props`),
  oe = Symbol(``),
  se = Symbol(`attributes`),
  ce = Symbol(`class`),
  le = Symbol(`style`),
  ue = Symbol(`text`),
  de = Symbol(`form reset`),
  fe = new (class extends Error {
    name = `StaleReactionError`;
    message =
      "The reaction that called `getAbortSignal()` was re-run or destroyed";
  })(),
  pe =
    !!globalThis.document?.contentType &&
    globalThis.document.contentType.includes(`xml`),
  me = {},
  he = Symbol(`uninitialized`),
  ge = `http://www.w3.org/2000/svg`,
  _e = `http://www.w3.org/1998/Math/MathML`;
function ve() {
  console.warn(`https://svelte.dev/e/derived_inert`);
}
function ye(e) {
  console.warn(`https://svelte.dev/e/hydration_mismatch`);
}
function be() {
  console.warn(`https://svelte.dev/e/select_multiple_invalid_value`);
}
function xe() {
  console.warn(`https://svelte.dev/e/svelte_boundary_reset_noop`);
}
var Se = !1;
function Ce(e) {
  Se = e;
}
var we;
function Te(e) {
  if (e === null) throw (ye(), me);
  return (we = e);
}
function Ee() {
  return Te(Tn(we));
}
function A(e) {
  if (Se) {
    if (Tn(we) !== null) throw (ye(), me);
    we = e;
  }
}
function De(e = 1) {
  if (Se) {
    for (var t = e, n = we; t--; ) n = Tn(n);
    we = n;
  }
}
function Oe(e = !0) {
  for (var t = 0, n = we; ; ) {
    if (Pn(n) === 8) {
      var r = Wn(n) ?? ``;
      if (r === `]`) {
        if (t === 0) return n;
        --t;
      } else
        (r === `[` ||
          r === `[!` ||
          r.startsWith(`[?`) ||
          (r[0] === `[` && !isNaN(Number(r.slice(1))))) &&
          (t += 1);
    }
    var i = Tn(n);
    (e && Vn(n), (n = i));
  }
}
function ke(e) {
  if (!e || Pn(e) !== 8) throw (ye(), me);
  return Wn(e) ?? ``;
}
function Ae(e) {
  return e === this.v;
}
function je(e, t) {
  return e == e
    ? e !== t || (typeof e == `object` && !!e) || typeof e == `function`
    : t == t;
}
function Me(e) {
  return !je(e, this.v);
}
function Ne(e) {
  throw Error(`https://svelte.dev/e/lifecycle_outside_component`);
}
function Pe(e, t, n) {
  throw Error(`https://svelte.dev/e/each_key_duplicate`);
}
function Fe(e) {
  throw Error(`https://svelte.dev/e/effect_in_teardown`);
}
function Ie() {
  throw Error(`https://svelte.dev/e/effect_in_unowned_derived`);
}
function Le(e) {
  throw Error(`https://svelte.dev/e/effect_orphan`);
}
function Re() {
  throw Error(`https://svelte.dev/e/effect_update_depth_exceeded`);
}
function ze(e) {
  throw Error(`https://svelte.dev/e/props_invalid_value`);
}
function Be() {
  throw Error(`https://svelte.dev/e/state_descriptors_fixed`);
}
function Ve() {
  throw Error(`https://svelte.dev/e/state_prototype_fixed`);
}
function He() {
  throw Error(`https://svelte.dev/e/state_unsafe_mutation`);
}
function Ue() {
  throw Error(`https://svelte.dev/e/svelte_boundary_reset_onerror`);
}
var We = !1;
function Ge() {
  We = !0;
}
var Ke = [];
function qe() {
  var e = Ke;
  ((Ke = []), p(e));
}
function Je(e) {
  if (Ke.length === 0 && !Pt) {
    var t = Ke;
    queueMicrotask(() => {
      t === Ke && qe();
    });
  }
  Ke.push(e);
}
function Ye() {
  for (; Ke.length > 0; ) qe();
}
var Xe = ~(v | y | _);
function Ze(e, t) {
  e.f = (e.f & Xe) | t;
}
function Qe(e) {
  e.f & 512 || e.edges === null ? Ze(e, _) : Ze(e, y);
}
var $e = null;
function et(e) {
  $e = e;
}
function j(e, t = !1, n) {
  $e = {
    p: $e,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    r: Yr,
    l: We && !t ? { s: null, u: null, $: [] } : null,
  };
}
function M(e) {
  var t = $e,
    n = t.e;
  if (n !== null) {
    t.e = null;
    for (var r of n) mr(r);
  }
  return (e !== void 0 && (t.x = e), (t.i = !0), ($e = t.p), tt(e));
}
function tt(e = {}) {
  return (i(e, ie, { value: !0 }), e);
}
function nt() {
  return !We || ($e !== null && $e.l === null);
}
var rt = null;
function it(e, t, n, r) {
  var i = Yr,
    a = t.map(nt() ? ut : mt),
    o = e.filter((e) => !e.settled);
  if (o.length > 0) {
    var s = at(),
      c = ct();
    (o.length === 1 ? o[0].promise : Promise.all(o.map((e) => e.promise)))
      .then(() => {
        if (!(i.f & 16384)) {
          s(o[0].run.get_batch());
          try {
            l();
          } catch (e) {
            sr(e, i);
          }
          ot();
        }
      })
      .finally(c);
  } else l();
  function l() {
    if (!e.some((e) => e.failed)) {
      if (n.length === 0) r(a);
      else {
        var t = n.map((e) => ft(e)),
          o = null;
        xr(() => {
          for (var e of t)
            if (pt(e)) {
              V(e);
              return;
            }
          o === null
            ? (o = Sr(() => {
                try {
                  r([...a, ...t]);
                } catch (e) {
                  sr(e, i);
                }
              }))
            : Ct.revalidate_branch(o);
        }, w);
      }
    }
  }
}
function at() {
  var e = Yr,
    t = Kr,
    n = $e,
    r = Ct;
  return function (i = r) {
    (Xr(e), Jr(t), et(n), i !== null && !(e.f & 16384) && lt(i).activate());
  };
}
function ot(e = !0) {
  (Xr(null), Jr(null), et(null), e && Ct?.deactivate());
}
var st = null;
function ct() {
  for (var e = Yr, t = e.b, n = lt(Ct), r = t; r && !r.is_pending; )
    r = r.parent;
  return (
    n.increment(e),
    r?.increment(e, n),
    t?.update_effect_pending(1),
    () => {
      (lt(n).decrement(e), r?.decrement(e, n), t?.update_effect_pending(-1));
    }
  );
}
function lt(e) {
  for (; e.merged !== null; ) e = e.merged;
  return e;
}
function ut(e) {
  var t = 2 | v;
  return (
    Yr !== null && (Yr.f |= T),
    {
      ctx: $e,
      deps: null,
      dv: null,
      edges: null,
      effects: null,
      equals: Ae,
      f: t,
      fn: e,
      reactions: null,
      rv: 0,
      v: he,
      wv: 0,
      parent: Yr,
      ac: null,
    }
  );
}
var dt = Symbol(`obsolete`);
function ft(e, t, n, r) {
  var i = rn(he);
  i.f |= O;
  var a = new Set(),
    o = st,
    s = o && Ct,
    c = o && [];
  function l(e = !1) {
    var t = c;
    ((c = e ? null : []), e && (s = null));
    for (let e of t) e();
  }
  return (
    yr(() => {
      var t = Yr,
        n = m();
      try {
        var u = e();
        if (u === he) return;
        var d = Promise.resolve(u),
          f = mi?.signal;
        d.then(
          (e) => {
            f?.aborted || n.resolve(e);
          },
          (e) => {
            f?.aborted ||
              (e === fe && o === null) ||
              n.reject(e === fe ? dt : e);
          },
        ).finally(ot);
      } catch (e) {
        n.reject(e);
      }
      var p = Ct,
        h = ct();
      (p.async_deriveds.get(t)?.reject(dt),
        a.add(n),
        p.async_deriveds.set(t, n));
      let g = (e, u = void 0) => {
        if (c !== null && u !== dt && ((s ??= p), lt(p) !== lt(s)))
          c.push(() => {
            var r =
              !!(t.f & 16384) ||
              (p.linked ? p.async_deriveds.get(t) !== n : !lt(p).linked);
            g(e, r ? dt : u);
          });
        else {
          if ((h(), a.delete(n), u)) {
            if (
              c !== null &&
              s !== null &&
              (a.size > 0 || u === dt) &&
              lt(s) === lt(p) &&
              lt(p).async_deriveds.get(t) === n
            ) {
              ((s = null), l());
              return;
            }
            if (u === dt) return;
          }
          var d = i.equals(e) && !u && !(i.f & 8388608);
          (lt(p).capture(i, u ?? e, d, !!u),
            o !== null &&
              (o.switch(p), o.continued.push(() => l(!0)), (o = null)),
            r?.(u),
            (r = void 0));
        }
      };
      n.promise.then(g, (e) => g(null, e || `unknown`));
    }),
    fr(() => {
      for (let e of a) e.reject(dt);
    }),
    i
  );
}
function pt(e) {
  return (kt?.get(e) ?? e).v === he;
}
function N(e) {
  let t = ut(e);
  return (Qr(t), t);
}
function mt(e) {
  let t = ut(e);
  return ((t.equals = Me), t);
}
function ht(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var n = 0; n < t.length; n += 1) Er(t[n]);
  }
}
function gt(e) {
  var t = Yr,
    n = e.parent;
  if (!Hr && n !== null && e.v !== he && n.f & 24576) return (ve(), Qe(e), e.v);
  Xr(n);
  try {
    return (ht(e), Ci(e));
  } finally {
    Xr(t);
  }
}
function _t(e) {
  var t = e;
  if (fi(t)) {
    var n = jt?.records,
      r = n?.get(t);
    r !== void 0 && li(r.deps, r.dv) ? (n.delete(t), Ai(t, r)) : gt(t);
  }
}
function vt(e) {
  var t = At,
    n = t.get(e);
  if (n !== void 0) return n;
  var r = jt,
    i = kt.get(e),
    a = i ?? e,
    o = i === void 0 ? (e.f & ne) !== 0 : i.assigned,
    s = r.get_record(e);
  return (
    o && !ui((s ?? e).deps, a.wv)
      ? (n = a)
      : s !== void 0 && li(s.deps, s.dv)
        ? (n = s)
        : i === void 0 && !o && e.dv !== null && li(e.deps, e.dv)
          ? (n = e)
          : (gt(e), (n = r.records?.get(e) ?? e)),
    e.f & 512 && t.set(e, n),
    n
  );
}
function yt(e) {
  if (e.effects !== null)
    for (let t of e.effects)
      (t.teardown || t.f & 0x8000000) &&
        (t.teardown?.(),
        xi(t),
        t.fn !== null && (t.teardown = d),
        Fi(t),
        wr(t));
}
function bt(e) {
  if (e.effects !== null)
    for (let t of e.effects) t.teardown && t.fn !== null && Ii(t);
}
var xt = null,
  St = null,
  Ct = null,
  wt = null,
  Tt = null;
function Et(e) {
  Tt = e;
}
function Dt(e) {
  var t = (Tt = {
    reverted_values: new Map(Tt?.reverted_values),
    derived_cache: new Map(),
    parent: Tt,
  });
  for (let [n, r] of e ?? []) t.reverted_values.set(n, r);
  return t;
}
function Ot(e) {
  for (var t = Tt; t !== null; t = t.parent)
    (t.reverted_values.delete(e), t.derived_cache.clear());
}
var kt = null,
  At = null,
  jt = null,
  Mt = null,
  Nt = new Set(),
  Pt = !1,
  Ft = null,
  It = null,
  Lt = 0,
  Rt = null,
  zt = 0,
  Bt = 1,
  Vt = null,
  Ht = class e {
    id = Bt++;
    started = !1;
    linked = !0;
    prev = null;
    next = null;
    async_deriveds = new Map();
    current = new Map();
    previous = new Map();
    records = null;
    folded = [];
    #e = new Map();
    #t = new Map();
    #n = new Map();
    #r = null;
    #i = new Map();
    #a = [];
    #o = new Set();
    #s = new Set();
    is_fork = !1;
    merged = null;
    merge_requests = new Set();
    #c = !1;
    constructor() {
      (St === null ? (xt = St = this) : ((St.next = this), (this.prev = St)),
        (St = this));
    }
    #l() {
      if (this.is_fork) return !0;
      for (let e of this.#n.keys()) if (this.is_blocked_by(e)) return !0;
      return !1;
    }
    #u(e) {
      return this.#o.has(e) || (!!(e.f & 33554432) && !this.#s.has(e));
    }
    is_skipped(e) {
      for (var t = e; t !== null; t = t.parent) if (this.#u(t)) return !0;
      return !1;
    }
    is_blocked_by(e, t = null) {
      for (var n = e; n !== null && n !== t; n = n.parent)
        if (this.#u(n) || ((n.f & 16512) == 128 && n.b.is_pending)) return !1;
      return !0;
    }
    skip_effect(e) {
      (this.#o.add(e), this.#s.delete(e));
    }
    unskip_effect(e) {
      ((this.#o.delete(e) ||
        (!this.#s.has(e) &&
          (e.f & 33554432 || this.folded.some((t) => t.#o.has(e))))) &&
        this.revalidate_branch(e),
        this.#s.add(e));
    }
    unskip_new_effect(e) {
      this.#s.add(e);
    }
    revalidate_branch(e) {
      for (var t = e.first; t !== null; t = t.next) {
        var n = t.f;
        !(n & 24576) &&
          !this.#u(t) &&
          (!(n & 131168) && t.fn !== null && this.schedule(t, y),
          this.revalidate_branch(t));
      }
    }
    #d() {
      var e = [];
      for (let i of this.#a)
        if (!(i.f & 16384 || !(i.f & 6144))) {
          for (var t = i, n = !1; t.parent !== null; ) {
            t = t.parent;
            var r = t.f;
            if (r & 96) {
              if (!(r & 1024)) {
                n = !0;
                break;
              }
              t.f ^= _;
            }
          }
          n || e.push(t);
        }
      return ((this.#a = []), e);
    }
    #f() {
      for (var e = this; e !== null; ) e = e.#p();
    }
    #p() {
      if (
        ((Ct = wt = this),
        Tt?.derived_cache.clear(),
        (this.started = !0),
        (Vt = this.id),
        this.#i.size > 0)
      ) {
        for (let [e, t] of this.#i) this.#C(e, t);
        this.#i.clear();
      }
      this.activate();
      for (
        var t = (Ft = []), n = [], r = [], i = (It = []);
        this.#a.length > 0;
      ) {
        Lt++ > 1e3 && (this.#E(), Wt());
        for (let e of this.#d())
          try {
            this.#h(e, t, n, r);
          } catch (t) {
            throw (en(e, !0), this.#l() || this.discard(), t);
          }
        if (this.#a.length > 0) {
          for (let e of n) this.#a.push(e);
          for (let e of t) this.#a.push(e);
          ((n.length = 0), (t.length = 0));
        }
      }
      if (((Ct = null), i.length > 0)) {
        var a = e.ensure();
        for (let e of i) e.f & 1024 || a.schedule(e, y);
      }
      if (((Ft = null), (It = null), this.merge_requests.size > 0)) {
        let e = Array.from(this.merge_requests, lt)
          .filter((e) => e !== this && e.linked && !e.is_fork)
          .sort((e, t) => e.id - t.id);
        if ((this.merge_requests.clear(), e.length > 0)) {
          (this.#b(n), this.#b(t));
          for (var o = this, s = e.length; s--; ) {
            var c = e[s];
            c !== o && (c._v(o), (o = c));
          }
          return o;
        }
      }
      if (this.#l()) {
        (this.#b(n), this.#b(t));
        for (let e of this.#o) en(e);
        return i.length > 0 ? Ct : null;
      }
      let l = this.#g();
      if (l) return (this.#b(n), this.#b(t), l._v(this), l);
      for (let e of r) e.is_pending && e.is_ready(this) && e.reveal(t);
      (this.#w(!0), this.#S(this.#e));
      var u = Gt,
        d = Kt;
      try {
        ((Gt = !0), Xt(t, Xt(n)));
      } finally {
        ((Gt = u), (Kt = d));
      }
      this.#r?.resolve();
      var f = Ct;
      if (
        (this.#n.size === 0 &&
          (this.#a.length === 0 || f !== null) &&
          this.#E(),
        f !== null && Tt !== null)
      )
        for (let [e, t] of Tt.reverted_values)
          f.previous.get(e)?.wv !== t.wv && Tt.reverted_values.delete(e);
      return f;
    }
    #m(e) {
      var t = new Set(e),
        n = new Set();
      for (let e of t) {
        var r = e.reactions;
        if (r !== null)
          for (let e of r) {
            var i = e.f;
            if (i & 2) (i & 1024 && Ze(e, y), t.add(e));
            else {
              var a = e;
              n.has(a) ||
                (n.add(a),
                !(i & 155648) && !this.is_skipped(a) && this.schedule(a, y));
            }
          }
      }
    }
    #h(e, t, n, r) {
      e.f ^= _;
      for (var i = e.first; i !== null; ) {
        var a = i.f,
          o = !!(a & 96);
        if (!((o && a & 1024) || a & 139264 || this.#u(i)) && i.fn !== null) {
          o ? (i.f ^= _) : a & 4 ? t.push(i) : fi(i) && Ii(i);
          var s = i.first;
          if (s !== null) {
            i = s;
            continue;
          }
        }
        for (; i !== null; ) {
          if ((i.f & 16512) == 128) {
            var c = i.b;
            c.is_pending && c.is_ready(this) && r.push(c);
          }
          var l = i.next;
          if (l !== null) {
            i = l;
            break;
          }
          i = i.parent;
        }
      }
    }
    #g() {
      for (var e = this.prev; e !== null; e = e.prev)
        if (!e.is_fork && this.#_(e)) return e;
      return null;
    }
    #_(e) {
      for (let t of this.current.keys()) if (e.current.has(t)) return !0;
      return !1;
    }
    _v(e) {
      for (let t of e.merge_requests) this.merge_requests.add(t);
      e.merge_requests.clear();
      for (let [t, n] of e.current) {
        if (!this.previous.has(t)) {
          let n = e.previous.get(t);
          n && this.previous.set(t, n);
        }
        this.current.set(t, n);
      }
      for (let [t, n] of e.async_deriveds) {
        let e = this.async_deriveds.get(t);
        (e && e !== n && n.promise.then(e.resolve, e.reject),
          this.async_deriveds.set(t, n));
      }
      for (let [n, r] of e.records ?? [])
        if (!(n.f & 16)) {
          var t = this.records?.get(n);
          ((this.records ??= new Map()).set(n, r),
            e.records?.delete(n),
            gi(n, t));
        }
      if ((e.async_deriveds.clear(), e.#n.size > 0)) {
        for (let [t, n] of e.#n) this.#n.set(t, (this.#n.get(t) ?? 0) + n);
        e.#n.clear();
      }
      if (e.#i.size > 0) {
        for (let [t, n] of e.#i) this.#y(t, n);
        e.#i.clear();
      }
      let n = () => e.discard();
      (this.oncommit(n), this.ondiscard(n), (e.merged = this), e.#E());
    }
    #y(e, t) {
      (t === 2048 || this.#i.get(e) !== 2048) && this.#i.set(e, t);
    }
    #b(e) {
      for (var t = 0; t < e.length; t += 1) {
        var n = e[t],
          r = n.f & (v | y);
        r !== 0 && (this.#y(n, n.dv === null ? y : r), Ze(n, _));
      }
    }
    capture(e, t, n, r = !1, i = null) {
      var a = this.previous.get(e),
        o = Zt(this, e);
      (a === void 0 &&
        ((a = o?.previous.get(e)),
        a === void 0 &&
          e.v !== he &&
          (a = {
            v: e.v,
            wv: e.wv,
            e: (e.f & k) !== 0,
            assigned: (e.f & ne) !== 0,
          }),
        a !== void 0 && this.previous.set(e, a)),
        Hr
          ? Ot(e)
          : a !== void 0 &&
            (Tt?.reverted_values.set(e, a), Tt?.derived_cache.clear()));
      var s = {
        v: t,
        wv: n ? e.wv : si(),
        e: r,
        assigned: !!(e.f & 2),
        async: (e.f & O) !== 0,
      };
      (this.current.set(e, s),
        Gt && (Kt ??= new Set()).add(e),
        kt?.set(e, s),
        At?.delete(e),
        !this.is_fork && o !== null && o.previous.set(e, s),
        !this.is_fork && !n && o === null && Qt(e, s),
        n ||
          ((Rt = null),
          (zt = 0),
          this.mark(e, v, i),
          (Rt = null),
          tn.size > 0 && !nn && ln()));
    }
    deactivate() {
      Ct = wt = kt = At = jt = null;
    }
    flush() {
      var e = Dt(this.previous);
      try {
        if ((this.#f(), Nt.size > 0))
          for (let e of Nt) (Nt.delete(e), e.linked && !e.#c && e.#f());
      } finally {
        ((Lt = 0),
          (Mt = null),
          (Ft = null),
          (It = null),
          (Tt = e.parent),
          this.deactivate());
      }
    }
    discard() {
      this.#S(this.#t);
      for (let e of this.async_deriveds.values()) e.reject(dt);
      (this.#E(), this.#r?.resolve());
    }
    #x() {
      for (let i = xt; i !== null; i = i.next)
        if (i !== this) {
          var e = i.id < this.id,
            t = [];
          for (let [r, a] of this.current) {
            var n = i.current.get(r);
            if (n !== void 0) {
              if (e && a.v !== n.v && !n.async) i.current.set(r, a);
              else continue;
            }
            t.push(r);
          }
          if (i.started && i.current.size !== 0) {
            var r = !0;
            for (let e of i.current.keys())
              if (!this.current.has(e)) {
                r = !1;
                break;
              }
            r && e ? i.discard() : t.length > 0 && (i.#m(t), Nt.add(i));
          }
        }
      (this.current.clear(), this.previous.clear());
    }
    commit_writes() {
      (this.#x(), this.linked && this.prev !== null && this.#T());
    }
    increment(e) {
      var t = this.#n.get(e) ?? 0;
      this.#n.set(e, t + 1);
    }
    decrement(e) {
      var t = this.#n.get(e) ?? 0;
      (t === 1 ? this.#n.delete(e) : this.#n.set(e, t - 1),
        this.#c ||
          ((this.#c = !0),
          Je(() => {
            ((this.#c = !1), this.linked && this.flush());
          })));
    }
    oncommit(e) {
      this.#e.set(e, Jt?.size ? Jt : null);
    }
    ondiscard(e) {
      this.#t.set(e, Jt?.size ? Jt : null);
    }
    #S(e) {
      (Hi(() => {
        for (let [n, r] of e)
          if (r === null) n(this);
          else {
            var t = Dt();
            for (let [e, n] of r)
              t.reverted_values.has(e) && t.reverted_values.set(e, n);
            try {
              n(this);
            } finally {
              Tt = t.parent;
            }
          }
      }),
        e.clear());
    }
    settled() {
      return (this.#r ??= m()).promise;
    }
    static ensure() {
      if (Ct === null) {
        let t = (Ct = new e());
        wt === null &&
          !Pt &&
          Je(() => {
            t.started || t.flush();
          });
      }
      return Ct;
    }
    activate() {
      ((Ct = this),
        (jt = this),
        Vt !== this.id && (Vt = null),
        (kt = At = null));
    }
    get_record(e) {
      for (
        var t = this.records?.get(e), n = this.folded.length;
        t === void 0 && n--;
      )
        t = this.folded[n].records?.get(e);
      return t;
    }
    mark(e, t, n = null) {
      var r = e.reactions;
      if (r !== null) {
        var i = nt(),
          a = r.length;
        if (
          ((zt += a), zt > 1e5 && Rt === null && (Rt = new Set()), Rt !== null)
        ) {
          if (Rt.has(e)) return;
          Rt.add(e);
        }
        for (var o = 0; o < a; o++) {
          var s = r[o],
            c = s.f;
          if (i || s !== Yr) {
            var l = (c & v) === 0;
            if (c & 131072) this.is_fork || (l && Ze(s, t), tn.add(s));
            else if (c & 2) {
              l && Ze(s, t);
              var u = s;
              (At?.delete(u), this.mark(u, y, n));
            } else if (l) {
              var d = s;
              (c & 16 && qt !== null && (Ze(d, t), qt.add(d)),
                n === null ? this.schedule(d, t) : (Ze(d, t), n.push(d)));
            }
          }
        }
      }
    }
    schedule(e, t) {
      if (((Mt = e), jt !== null && jt !== this && e !== Kr))
        this.#y(e, e.f & 2097152 ? t : y);
      else {
        if (wt !== this && Kr === null) {
          if (this.prev !== null || this.next !== null || this.is_fork) {
            this.#y(e, y);
            return;
          }
          t = y;
        }
        this.#C(e, t);
      }
    }
    #C(e, t) {
      (e.f & 2048 || Ze(e, t), this.#a.push(e));
    }
    #w(e = !1) {
      var t = this.records;
      if (t !== null) {
        this.records = null;
        for (let [r, i] of t) {
          if (!(r.f & 16386)) {
            var n = !!(r.f & 4194304) && yi(i) && !yi(r);
            if (e && !n && (Ai(r, i), r.f & 4194304))
              for (let e = xt; e !== null; e = e.next)
                e !== this &&
                  !e.records?.has(r) &&
                  e.async_deriveds.get(r)?.reject(dt);
            Mi(r);
          }
          gi(r, i);
        }
      }
    }
    #T() {
      var e = this.prev,
        t = xt;
      ((e.next = this.next),
        this.next === null ? (St = e) : (this.next.prev = e),
        (this.prev = null),
        (this.next = t),
        (t.prev = xt = this),
        (this.id = t.id - 1));
    }
    #E() {
      if (this.linked) {
        var e = this.prev,
          t = this.next;
        (e === null ? (xt = t) : (e.next = t),
          t === null ? (St = e) : (t.prev = e),
          (this.linked = !1),
          this.#w());
      }
    }
  };
function Ut(e) {
  var t = Pt,
    n = jt === Ct ? null : jt;
  Pt = !0;
  try {
    var r;
    for (e && (Ut(), (r = e())); ; ) {
      if ((Ye(), Ct === null)) return r;
      Ct.flush();
    }
  } finally {
    ((Pt = t), (jt = n));
  }
}
function Wt() {
  try {
    Re();
  } catch (e) {
    sr(e, Mt);
  }
}
var Gt = !1,
  Kt = null,
  qt = null,
  Jt = null;
function Yt(e) {
  if ((e.f & 32772) != 4) return !1;
  for (var t = e.b; t !== null; t = t.parent)
    if (t.is_pending) return (t.defer_effect(e), !0);
  return !1;
}
function Xt(e, t = null) {
  var n = e.length;
  if (n === 0) return t;
  for (var r = 0; r < n; ) {
    var i = e[r++];
    if (!(i.f & 24576) && !Ct?.is_skipped(i) && !Yt(i) && fi(i)) {
      qt = new Set();
      var a = ri;
      if (
        (Ii(i),
        i.edges === null &&
          i.first === null &&
          i.nodes === null &&
          i.teardown === null &&
          i.ac === null &&
          Or(i),
        qt?.size > 0)
      ) {
        var o = Tt;
        t !== null && Dt(t);
        var s = Jt;
        Jt = new Map(t);
        try {
          for (let e of qt) {
            if (e.f & 24576 || Ct?.is_skipped(e)) continue;
            let t = [e],
              n = e.parent;
            for (; n !== null; )
              (qt.has(n) && (qt.delete(n), t.push(n)), (n = n.parent));
            for (let e = t.length - 1; e >= 0; e--) {
              let n = t[e];
              n.f & 24576 || Ct?.is_skipped(n) || Ii(n);
            }
          }
        } finally {
          ((Jt = s), qt?.clear(), (Tt = o));
        }
      }
      if (ri !== a && Ct !== null && Kt !== null)
        for (let e of Kt) {
          var c = Ct.current.get(e);
          c !== void 0 && c.wv > a && (t ??= new Map()).set(e, c);
        }
    }
    Kt?.clear();
  }
  return ((qt = null), t);
}
function Zt(e, t) {
  for (var n = e.next; n !== null && (n.is_fork || !n.current.has(t)); )
    n = n.next;
  return n;
}
function Qt(e, t) {
  ((e.v = t.v),
    (e.wv = t.wv),
    (e.f = t.e ? e.f | k : e.f & ~k),
    e.f & 2 && ((e.f |= ne), Qe(e)));
}
function $t(e) {
  var t = kt,
    n = At,
    r = jt;
  kt = At = jt = null;
  try {
    e();
  } finally {
    ((kt = t), (At = n), (jt = r));
  }
}
function en(e, t = !1) {
  if (!(!t && e.f & 32 && e.f & 1024)) {
    Ze(e, _);
    for (var n = e.first; n !== null; ) (en(n, t), (n = n.next));
  }
}
var tn = new Set(),
  nn = !1;
function rn(e, t) {
  return { f: 0, v: e, reactions: null, equals: Ae, rv: 0, wv: 0 };
}
function P(e, t) {
  let n = rn(e, t);
  return (Qr(n), n);
}
function an(e, t = !1, n = !0) {
  let r = rn(e);
  return (
    t || (r.equals = Me),
    We && n && $e !== null && $e.l !== null && ($e.l.s ??= []).push(r),
    r
  );
}
function on(e) {
  Kr !== null &&
    (!qr || Kr.f & 131072) &&
    nt() &&
    Kr.f & 4325394 &&
    (Zr === null || !Zr.has(e)) &&
    He();
}
function F(e, t, n = !1) {
  return (on(e), sn(e, t, n));
}
function sn(e, t, n = !1) {
  return cn(e, n ? pn(t) : t, It);
}
function cn(e, t, n = null) {
  var r = e.equals(t) && !(e.f & 8388608),
    i = kt?.get(e);
  if (!r || (i !== void 0 && (i.e || !e.equals.call(i, t)))) {
    var a = Ht.ensure();
    ((e.f & 67110914) == 2050 && gt(e),
      a.capture(e, t, r, !1, n),
      nt() &&
        Yr !== null &&
        Yr.f & 1024 &&
        !(Yr.f & 96) &&
        (ti === null ? ni([e]) : ti.push(e)));
  } else Hr && Ot(e);
  return t;
}
function ln() {
  ((nn = !1), $t(un));
}
function un() {
  for (let e of tn) {
    e.f & 1024 && Ze(e, y);
    let t;
    try {
      t = fi(e);
    } catch {
      t = !0;
    }
    t && Ii(e);
  }
  tn.clear();
}
function dn(e) {
  F(e, e.v + 1);
}
function fn(e) {
  sn(e, e.v + 1);
}
function pn(t) {
  if (typeof t != `object` || !t || re in t || ie in t) return t;
  let n = l(t);
  if (n !== s && n !== c) return t;
  var r = new Map(),
    i = e(t),
    o = P(0),
    u = null,
    d = ai,
    f = (e) => {
      if (ai === d) return e();
      var t = Kr,
        n = ai;
      (Jr(null), oi(d));
      var r = e();
      return (Jr(t), oi(n), r);
    };
  return (
    i && r.set(`length`, P(t.length, u)),
    new Proxy(t, {
      defineProperty(e, t, n) {
        ((`value` in n &&
          n.configurable !== !1 &&
          n.enumerable !== !1 &&
          n.writable !== !1) ||
          Be(),
          on(o));
        var i = r.get(t);
        return (
          i === void 0
            ? f(() => {
                var e = P(n.value, u);
                return (r.set(t, e), e);
              })
            : sn(i, n.value, !0),
          !0
        );
      },
      deleteProperty(e, t) {
        on(o);
        var n = r.get(t);
        if (n === void 0) {
          if (t in e) {
            let e = f(() => P(he, u));
            (r.set(t, e), fn(o));
          }
        } else (sn(n, he), fn(o));
        return !0;
      },
      get(e, n, i) {
        if (n === re) return t;
        var o = r.get(n),
          s = n in e;
        if (
          (o === void 0 &&
            (!s || a(e, n)?.writable) &&
            ((o = f(() => P(pn(s ? e[n] : he), u))), r.set(n, o)),
          o !== void 0)
        ) {
          var c = V(o);
          return c === he ? void 0 : c;
        }
        return Reflect.get(e, n, i);
      },
      getOwnPropertyDescriptor(e, t) {
        this.has?.(e, t);
        var n = Reflect.getOwnPropertyDescriptor(e, t),
          i = r.get(t);
        if (i !== void 0) {
          var a = V(i);
          if (a === he) return;
          if (n && `value` in n) n.value = a;
          else
            return { enumerable: !0, configurable: !0, value: a, writable: !0 };
        }
        return n;
      },
      has(e, t) {
        if (t === re) return !0;
        var n = r.get(t),
          i = (n !== void 0 && n.v !== he) || Reflect.has(e, t);
        return (n !== void 0 ||
          ((Yr !== null || Kr !== null) && (!i || a(e, t)?.writable))) &&
          (n === void 0 &&
            ((n = f(() => P(i ? pn(e[t]) : he, u))), r.set(t, n)),
          V(n) === he)
          ? !1
          : i;
      },
      set(e, t, n, s) {
        on(o);
        var c = r.get(t),
          l = t in e;
        if (i && t === `length`)
          for (var d = n; d < c.v; d += 1) {
            var p = r.get(d + ``);
            p === void 0
              ? d in e && ((p = f(() => P(he, u))), r.set(d + ``, p))
              : sn(p, he);
          }
        if (c === void 0)
          (!l || a(e, t)?.writable) &&
            ((c = f(() => P(void 0, u))), sn(c, pn(n)), r.set(t, c));
        else {
          l = c.v !== he;
          var m = f(() => pn(n));
          sn(c, m);
        }
        var h = Reflect.getOwnPropertyDescriptor(e, t);
        if ((h?.set && h.set.call(s, n), !l)) {
          if (i && typeof t == `string`) {
            var g = r.get(`length`),
              _ = Number(t);
            Number.isInteger(_) && _ >= g.v && sn(g, _ + 1);
          }
          fn(o);
        }
        return !0;
      },
      ownKeys(e) {
        V(o);
        var t = Reflect.ownKeys(e).filter((e) => {
          var t = r.get(e);
          return t === void 0 || t.v !== he;
        });
        for (var [n, i] of r) i.v !== he && !(n in e) && t.push(n);
        return t;
      },
      setPrototypeOf() {
        Ve();
      },
    })
  );
}
function mn(e) {
  try {
    if (typeof e == `object` && e && re in e) return e[re];
  } catch {}
  return e;
}
function hn(e, t) {
  return Object.is(mn(e), mn(t));
}
var gn, _n, vn, yn;
function bn() {
  if (gn === void 0) {
    ((gn = window), (_n = /Firefox/.test(navigator.userAgent)));
    var e = Element.prototype,
      t = Node.prototype,
      n = Text.prototype;
    ((vn = a(t, `firstChild`).get),
      (yn = a(t, `nextSibling`).get),
      u(e) &&
        ((e[ce] = void 0), (e[se] = null), (e[le] = void 0), (e.__e = void 0)),
      u(n) && (n[ue] = void 0));
  }
}
function xn(e) {
  return document.createTextNode(e);
}
function Sn() {
  return document.createTextNode(``);
}
function Cn() {
  return document.createTextNode(``);
}
function wn(e) {
  return vn.call(e);
}
function Tn(e) {
  return yn.call(e);
}
function I(e, t) {
  if (!Se) return wn(e);
  var n = wn(we);
  if (n === null) n = Rn(we, Sn());
  else if (t && Pn(n) !== 3) {
    var r = Sn();
    return (zn(n, r), Te(r), r);
  }
  return (t && Mn(n), Te(n), n);
}
function L(e, t = !1) {
  if (!Se) {
    var n = wn(e);
    return Nn(n) && Wn(n) === `` ? Tn(n) : n;
  }
  if (t) {
    if (Pn(we) !== 3) {
      var r = Sn();
      return (we && zn(we, r), Te(r), r);
    }
    Mn(we);
  }
  return we;
}
function R(e, t = !1) {
  if (!Se) return wn(e);
  var n = I(e, t);
  return (A(e), n);
}
function z(e, t = 1, n = !1) {
  let r = Se ? we : e;
  for (var i; t--; ) ((i = r), (r = Tn(r)));
  if (!Se) return r;
  if (n) {
    if (Pn(r) !== 3) {
      var a = Sn();
      return (r === null ? i && Bn(i, a) : zn(r, a), Te(a), a);
    }
    Mn(r);
  }
  return (Te(r), r);
}
function En(e) {
  e.textContent = ``;
}
function Dn() {
  return Jt !== null && (Yr.f & S) !== 0;
}
function On(e, t, n) {
  return t == null || t === `http://www.w3.org/1999/xhtml`
    ? n
      ? document.createElement(e, { is: n })
      : document.createElement(e)
    : n
      ? document.createElementNS(t, e, { is: n })
      : document.createElementNS(t, e);
}
function kn() {
  return document.createDocumentFragment();
}
function An(e = ``) {
  return document.createComment(e);
}
function jn(e, t, n = ``) {
  if (t.startsWith(`xlink:`))
    e.setAttributeNS(`http://www.w3.org/1999/xlink`, t, n);
  else return e.setAttribute(t, n);
}
function Mn(e) {
  if (e.nodeValue.length < 65536) return;
  let t = e.nextSibling;
  for (; t !== null && Pn(t) === 3; )
    (t.remove(), (e.nodeValue += t.nodeValue), (t = e.nextSibling));
}
function Nn(e) {
  return e instanceof Comment;
}
function Pn(e) {
  if (e != null) return e.nodeType;
}
function Fn(e) {
  return e.nodeName;
}
function In(e) {
  return e.lastChild;
}
function Ln(e) {
  return e.parentNode;
}
function Rn(e, t) {
  return e.appendChild(t);
}
function zn(e, t) {
  e.before(t);
}
function Bn(e, t) {
  e.after(t);
}
function Vn(e) {
  e.remove();
}
function Hn(e, t) {
  return e.removeChild(t);
}
function Un(e, t) {
  e.nodeValue = t;
}
function Wn(e) {
  return e.nodeValue;
}
function Gn(e, t) {
  e.value = t ?? ``;
}
function Kn(e, t) {
  e.checked = t;
}
function qn(e, t) {
  return e.getAttribute(t);
}
function Jn(e, t) {
  e.removeAttribute(t);
}
function Yn(e, t) {
  return e.hasAttribute(t);
}
function Xn(e, t) {
  e.innerHTML = t;
}
function Zn(e, t) {
  return e.cloneNode(t);
}
function Qn(e, t) {
  return document.importNode(e, t);
}
function $n(e, t, n, r) {
  e.addEventListener(t, n, r);
}
function er(e, t, n, r) {
  e.removeEventListener(t, n, r);
}
function tr(e, t) {
  return e.dispatchEvent(t);
}
function nr(e, t, n, r) {
  e.style.setProperty(t, n, r);
}
function rr(e, t) {
  e.style.removeProperty(t);
}
function ir(e, t) {
  e.style.cssText = t;
}
function ar(e, t, n) {
  e.classList.toggle(t, n);
}
function or(e) {
  var t = Yr;
  if (t === null) return e;
  if (!(t.f & 32768) && !(t.f & 4)) throw e;
  sr(e, t);
}
function sr(e, t) {
  if (e === me) throw e;
  if (!(t !== null && t.f & 16384)) {
    for (; t !== null; ) {
      if (t.f & 128 && !(t.f & 33570816)) {
        if (!(t.f & 32768)) throw e;
        try {
          t.b.error(e);
          return;
        } catch (t) {
          e = t;
        }
      }
      t = t.parent;
    }
    throw e;
  }
}
function cr(e) {
  (Yr === null && (Kr === null && Le(e), Ie()), Hr && Fe(e));
}
function lr(e, t) {
  var n = t.last;
  n === null
    ? (t.last = t.first = e)
    : ((n.next = e), (e.prev = n), (t.last = e));
}
function ur(e, t) {
  var n = Yr;
  n !== null && n.f & 8192 && (e |= b);
  var r = {
      ctx: $e,
      deps: null,
      dv: null,
      edges: null,
      nodes: null,
      f: e | v | 512,
      first: null,
      fn: t,
      last: null,
      next: null,
      parent: n,
      b: n && n.b,
      prev: null,
      teardown: null,
      wv: 0,
      ac: null,
      r: rt,
    },
    i = r;
  if (e & 4) Ft === null ? Ht.ensure().schedule(r, v) : Ft.push(r);
  else if (t !== null) {
    try {
      Ii(r);
    } catch (e) {
      throw (Er(r), e);
    }
    i.edges === null &&
      i.teardown === null &&
      i.nodes === null &&
      i.first === i.last &&
      !(i.f & 524288) &&
      ((i = i.first), e & 16 && e & 65536 && i !== null && (i.f |= w));
  }
  if (
    i !== null &&
    ((i.parent = n),
    n !== null && lr(i, n),
    Kr !== null && Kr.f & 2 && !(e & 64))
  ) {
    var a = Kr;
    (a.effects ??= []).push(i);
  }
  return r;
}
function dr() {
  return Kr !== null && !qr;
}
function fr(e) {
  let t = ur(8, null);
  return (Ze(t, _), (t.teardown = e), t);
}
function pr(e) {
  cr(`$effect`);
  var t = Yr.f;
  if (!Kr && t & 32 && $e !== null && !$e.i) {
    var n = $e;
    (n.e ??= []).push(e);
  } else return mr(e);
}
function mr(e) {
  return ur(4 | E, e);
}
function hr(e) {
  return (cr(`$effect.pre`), ur(8 | E, e));
}
function gr(e) {
  Ht.ensure();
  let t = ur(64 | T, e);
  return () => {
    Er(t);
  };
}
function _r(e) {
  Ht.ensure();
  let t = ur(64 | T, e);
  return (e = {}) =>
    new Promise((n) => {
      e.outro
        ? kr(t, () => {
            (Er(t), n(void 0));
          })
        : (Er(t), n(void 0));
    });
}
function vr(e) {
  return ur(4, e);
}
function yr(e) {
  return ur(O | T, e);
}
function br(e, t = 0) {
  return ur(8 | t, e);
}
function B(e, t = [], n = [], r = []) {
  it(r, t, n, (t) => {
    ur(8, () => {
      e(...t.map(V));
    });
  });
}
function xr(e, t = 0) {
  return ur(16 | t, e);
}
function Sr(e) {
  return ur(32 | T, e);
}
function Cr(e) {
  var t = e.teardown;
  if (t !== null) {
    let n = Hr,
      r = Ur,
      i = Tt,
      a = Kr;
    (Wr(!0), Jr(null));
    try {
      t.call(null);
    } catch (t) {
      sr(t, e.parent);
    } finally {
      (Wr(n, r), Et(i), Jr(a));
    }
  }
}
function wr(e, t = !1) {
  var n = e.first;
  for (e.first = e.last = null; n !== null; ) {
    xi(n);
    var r = n.next;
    (n.f & 64 ? (n.parent = null) : Er(n, t), (n = r));
  }
}
function Tr(e) {
  for (var t = e.first; t !== null; ) {
    var n = t.next;
    (t.f & 32 || Er(t), (t = n));
  }
}
function Er(e, t = !0) {
  var n = !1;
  try {
    ((t || e.f & 262144) &&
      e.nodes !== null &&
      e.nodes.end !== null &&
      (Dr(e.nodes.start, e.nodes.end), (n = !0)),
      (e.f |= C),
      wr(e, t && !n),
      Fi(e));
    var r = e.nodes && e.nodes.t;
    if (r !== null) for (let e of r) e.stop();
    Cr(e);
  } finally {
  }
  ((e.f ^= C), (e.f |= x));
  var i = e.parent;
  (i !== null && i.first !== null && Or(e),
    (e.next =
      e.prev =
      e.teardown =
      e.ctx =
      e.deps =
      e.dv =
      e.edges =
      e.fn =
      e.nodes =
      e.ac =
      e.b =
      e.r =
        null));
}
function Dr(e, t) {
  for (; e !== null; ) {
    var n = e === t ? null : Tn(e);
    (Vn(e), (e = n));
  }
}
function Or(e) {
  var t = e.parent,
    n = e.prev,
    r = e.next;
  (n !== null && (n.next = r),
    r !== null && (r.prev = n),
    t !== null &&
      (t.first === e && (t.first = r), t.last === e && (t.last = n)));
}
function kr(e, t, n = !0) {
  var r = [];
  ((e.f |= 256), Ar(e, r, !0));
  var i = () => {
      (n && Er(e), t && t());
    },
    a = r.length;
  if (a > 0) {
    var o = Tt,
      s = () => {
        if (!--a) {
          var e = Tt;
          try {
            (o && (o.derived_cache.clear(), Et(o)), i());
          } finally {
            o && Et(e);
          }
        }
      };
    for (var c of r) c.out(s);
  } else i();
}
function Ar(e, t, n) {
  if (!(e.f & 8192)) {
    e.f ^= b;
    var r = e.nodes && e.nodes.t;
    if (r !== null) for (let e of r) (e.is_global || n) && t.push(e);
    for (var i = e.first; i !== null; ) {
      var a = i.next;
      if (!(i.f & 64)) {
        var o = !!(i.f & 65536) || (!!(i.f & 32) && !!(e.f & 16));
        Ar(i, t, o ? n : !1);
      }
      i = a;
    }
  }
}
function jr(e) {
  ((e.f &= -257), Mr(e, !0));
}
function Mr(e, t) {
  if (!(e.f & 256) && e.f & 8192) {
    ((e.f ^= b), e.f & 1024 || Ht.ensure().schedule(e, y));
    for (var n = e.first; n !== null; ) {
      var r = n.next,
        i = !!(n.f & 65536) || !!(n.f & 32);
      (Mr(n, i ? t : !1), (n = r));
    }
    var a = e.nodes && e.nodes.t;
    if (a !== null) for (let e of a) (e.is_global || t) && e.in();
  }
}
function Nr(e, t) {
  if (e.nodes)
    try {
      for (var n = e.nodes.start, r = e.nodes.end; n !== null; ) {
        var i = n === r ? null : Tn(n);
        (Rn(t, n), (n = i));
      }
    } finally {
    }
}
var Pr = null;
function Fr(e, t) {
  if (t) {
    let t = document.body;
    ((e.autofocus = !0),
      Je(() => {
        document.activeElement === t && e.focus();
      }));
  }
}
function Ir(e) {
  Se && wn(e) !== null && En(e);
}
var Lr = !1;
function Rr() {
  Lr ||
    ((Lr = !0),
    $n(
      document,
      `reset`,
      (e) => {
        Promise.resolve().then(() => {
          if (!e.defaultPrevented) for (let t of e.target.elements) t[de]?.();
        });
      },
      { capture: !0 },
    ));
}
function zr(e, t, n, r = !0) {
  r && n();
  for (var i of t) e.addEventListener(i, n);
  fr(() => {
    for (var r of t) e.removeEventListener(r, n);
  });
}
function Br(e) {
  var t = Kr,
    n = Yr;
  (Jr(null), Xr(null));
  try {
    return e();
  } finally {
    (Jr(t), Xr(n));
  }
}
function Vr(e, t, n, r = n) {
  e.addEventListener(t, () => Br(n));
  let i = e[de];
  ((e[de] = i
    ? () => {
        (i(), r(!0));
      }
    : () => r(!0)),
    Rr());
}
var Hr = !1,
  Ur = 0;
function Wr(e, t = ri) {
  ((Hr = e), (Ur = t));
}
var Gr = { v: void 0, wv: 0, e: !1, assigned: !1 },
  Kr = null,
  qr = !1;
function Jr(e) {
  Kr = e;
}
var Yr = null;
function Xr(e) {
  Yr = e;
}
var Zr = null;
function Qr(e) {
  Kr !== null && (Kr.f & 2097152 || Kr.f & 2) && (Zr ??= new Set()).add(e);
}
var $r = null,
  ei = 0,
  ti = null;
function ni(e) {
  ti = e;
}
var ri = 1,
  ii = 0,
  ai = ii;
function oi(e) {
  ai = e;
}
function si() {
  return ++ri;
}
function ci(e) {
  return kt === null ? (_t(e), e.wv) : e.f & 2 ? vt(e).wv : (kt.get(e) ?? e).wv;
}
function li(e, t) {
  if (e !== null) {
    for (var n = 0; n < t.length; n++) if (ci(e[n]) !== t[n]) return !1;
  }
  return !0;
}
function ui(e, t, n = null) {
  if (e !== null)
    for (var r = 0; r < e.length; r++) {
      var i = e[r];
      if (i.f & 2) {
        var a = i;
        if ((kt === null ? _t(i) : (a = vt(i)), a.wv > t)) {
          if (a === i ? i.f & 67108864 : !(`dv` in a)) return !0;
          if (n === null) n = new Set();
          else if (n.has(a)) continue;
          if (ui(a.deps, t, n)) return !0;
          n.add(a);
        }
      } else if (ci(i) > t) return !0;
    }
  return !1;
}
function di(e) {
  return (!!(e.f & 4194320) && jt?.get_record(e)) || e;
}
function fi(e) {
  var t = e.f;
  if (!(t & 6144)) return !1;
  if (t & 67108864) {
    if (ui(e.deps, e.wv)) return !0;
  } else if (t & 2048) return !0;
  else {
    var n = di(e),
      r = n.deps,
      i = n.dv;
    if (i === null) return !0;
    if (kt === null)
      for (var a = 0, o = i.length; a < o; a++) {
        var s = r[a];
        if ((_t(s), s.wv !== i[a])) return !0;
      }
    else if (!li(r, i)) return !0;
  }
  return (t & 512 && Ze(e, _), !1);
}
function pi(e, t, n = !0) {
  var r = e.reactions;
  if (r !== null && !(Zr !== null && Zr.has(e)))
    for (var i = 0; i < r.length; i++) {
      var a = r[i];
      a.f & 2 ? pi(a, t, !1) : t === a && Ct.schedule(a, n ? v : y);
    }
}
var mi = null;
function hi(e) {
  e && Br(() => e.abort(fe));
}
function gi(e, t, n = !1) {
  if (t?.ac) {
    for (var r = xt; r !== null; r = r.next)
      if (r.records?.get(e) === t && (!n || (r !== jt && !bi(Ct, r)))) return;
    (hi(t.ac), (t.ac = null));
  }
}
function _i(e, t) {
  var n = Ct,
    r = !!(t & 2);
  if (!(r && Hr)) {
    var i = n === null || !n.is_fork;
    (gi(e, jt?.records?.get(e), !0),
      (r ? kt === null || (i && yi(e)) : i) && hi(e.ac));
    for (var a = xt; a !== null; a = a.next)
      bi(n, a) && gi(e, a.records?.get(e), !0);
  }
}
function vi(e) {
  (hi(e.ac), (e.ac = mi));
}
function yi({ deps: e, dv: t }) {
  return t === null || t.some((t, n) => e[n].wv !== t);
}
function bi(e, t) {
  return (
    e !== null &&
    !e.is_fork &&
    !t.is_fork &&
    t.id < e.id &&
    (kt === null || t.previous.size === 0 || e.folded.includes(t))
  );
}
function xi(e) {
  if (!(e.f & 0x8000000)) return !1;
  ((e.f ^= te), hi(e.ac), (e.ac = null));
  for (var t = xt; t !== null; t = t.next) {
    var n = t.records?.get(e);
    n?.ac && (hi(n.ac), (n.ac = null));
  }
  return !0;
}
function Si(e) {
  return !(e & 4194304) && (e & 32784) != 32784 ? !1 : jt !== null && jt === Ct;
}
function Ci(e) {
  let t = Ct;
  var n = $r,
    r = ei,
    i = ti,
    a = Kr,
    o = Zr,
    s = $e,
    c = qr,
    l = ai,
    u = e.f;
  (($r = null),
    (ei = 0),
    (ti = null),
    (Kr = u & 96 ? null : e),
    (Zr = null),
    et(e.ctx),
    (qr = !1),
    (ai = ++ii));
  var d = mi;
  ((mi = null), u & 0x8000000 && _i(e, u));
  try {
    e.f |= ee;
    var f = (0, e.fn)();
    if (
      ((e.f |= S),
      wi(e, u, f, !1),
      nt() && ti !== null && !qr && ($r !== null || ei > 0) && !(e.f & 6146))
    )
      for (var p = 0; p < ti.length; p++) pi(ti[p], e);
    if (a !== null && a !== e) {
      if ((ii++, a.deps !== null))
        for (let e = 0; e < r; e += 1) a.deps[e].rv = ii;
      if (n !== null) for (let e of n) e.rv = ii;
      ti !== null && (i === null ? (i = ti) : i.push(...ti));
    }
    return f;
  } catch (t) {
    var m = t;
    try {
      m = or(t);
    } finally {
      wi(e, u, m, m === t);
    }
    return m;
  } finally {
    var h = mi?.signal;
    (t !== null &&
      h !== void 0 &&
      h.addEventListener(`abort`, () => {
        if (Ct !== null) {
          let e = lt(t);
          e !== Ct && e.linked && !e.is_fork && Ct.merge_requests.add(e);
        }
      }),
      (e.f ^= ee),
      ($r = n),
      (ei = r),
      (ti = i),
      (Kr = a),
      (Zr = o),
      et(s),
      (qr = c),
      (ai = l),
      (mi = d));
  }
}
function wi(e, t, n, r) {
  var i = e.deps,
    a = ei + ($r === null ? 0 : $r.length),
    o = e.dv;
  if (e.f & 16384) hi(mi);
  else if (
    (mi !== null && !(e.f & 0x8000000) && (hi(mi), (mi = null)), t & 2 && Hr)
  ) {
    for (var s = 0, c = 0; c < a; c++) {
      var l = c < ei ? i[c] : $r[c - ei];
      s = Math.max(s, Vi(l));
    }
    Gr = { v: n, wv: s, e: r, assigned: (t & ne) !== 0 };
  } else if (
    (t & 2 && kt === null && xt !== null && xt.next !== null && Di(e, t),
    $r === null &&
      kt === null &&
      o !== null &&
      a === i?.length &&
      e.edges === i &&
      !(t & 4194320))
  ) {
    for (var u = 0; u < a; u++) o[u] = i[u].wv;
    (o.length !== a && (o.length = a),
      t & 2 && Ti(e, n, r),
      (e.ac || mi) && vi(e));
  } else Ei(e, t, a, n, r);
}
function Ti(e, t, n) {
  var r = e.f & ~ne;
  ((n || r & 8388608 || !e.equals(t)) &&
    ((e.v = t), (e.wv = si()), (r = n ? r | k : r & ~k)),
    (e.f = r),
    Qe(e));
}
function Ei(e, t, r, i, a) {
  var o = Si(t);
  if (kt !== null && t & 2) {
    var s = kt.get(e);
    s !== void 0 && s.wv !== e.wv && (o = !0);
  }
  var c = e.deps,
    l = c;
  ($r !== null || ei !== c?.length) &&
    (l = ei === 0 ? $r : c.slice(0, ei).concat($r ?? []));
  for (
    var u = !o && kt === null && e.dv !== null ? e.dv : [], d = 0;
    d < r;
    d++
  ) {
    var f = l[d];
    ((u[d] = Oi(f)),
      kt !== null && t & 2 && (u[d] !== f.wv || (f.f & 1026) == 2) && (o = !0));
  }
  (u.length !== r && (u.length = r), !o && kt !== null && t & 2 && Di(e, t));
  var p = o || ji(e),
    m = dr() && !!(e.f & 512),
    h = e.edges;
  if (p && h !== null) {
    if ($r !== null) {
      e.edges = h = h.slice();
      for (f of $r)
        n.call(h, f) || (h.push(f), m && (f.reactions ??= []).push(e));
    }
  } else {
    if (h === c) {
      if (h !== null) for (d = ei; d < h.length; d++) Pi(e, h[d]);
      if (m && $r !== null) for (f of $r) (f.reactions ??= []).push(e);
    } else {
      var g = new Set(l);
      for (f of h) g.delete(f) || Pi(e, f);
      if (m) for (f of g) (f.reactions ??= []).push(e);
    }
    e.edges = l;
  }
  if (o) {
    var _ = jt;
    (_.records ??= new Map()).set(
      e,
      t & 2
        ? { deps: l, dv: u, v: i, e: a, wv: ki(e, _, i, a), ac: mi }
        : { deps: l, dv: u, ac: mi },
    );
  } else
    ((e.deps = l),
      (e.dv = u),
      (e.ac || mi) && vi(e),
      t & 2 && (Ti(e, i, a), jt?.records?.delete(e)));
}
function Di(e, t) {
  var n = e.dv;
  if (!(n === null || n.length === 0 || t & 67108864)) {
    for (
      var r,
        i = e.ac,
        a = i !== null && Ct !== null && Ct.is_fork && !i.signal.aborted,
        o = xt;
      o !== null;
      o = o.next
    )
      o !== jt &&
        !o.records?.has(e) &&
        (i === null || a || bi(Ct, o)) &&
        ((r ??= {
          deps: e.deps,
          dv: n.slice(),
          v: e.v,
          wv: e.wv,
          e: (t & k) !== 0,
        }),
        (o.records ??= new Map()).set(e, r));
    a && r !== void 0 && ((r.ac = i), (e.ac = null));
  }
}
function Oi(e) {
  return kt === null
    ? e.wv
    : e.f & 2
      ? (At.get(e)?.wv ?? -1)
      : (kt.get(e) ?? e).wv;
}
function ki(e, t, n, r) {
  if (!r) {
    var i = t.get_record(e);
    if (i !== void 0 && !i.e && e.equals.call(i, n)) return i.wv;
    if (!(e.f & 8388608) && e.equals(n)) return e.wv;
  }
  return si();
}
function Ai(e, t) {
  if (((e.deps = t.deps), (e.dv = e.f & 2 ? t.dv.slice() : t.dv), e.f & 2)) {
    var n = e;
    ((n.v = t.v),
      (n.wv = t.wv),
      (n.f = (t.e ? n.f | k : n.f & ~k) & ~ne),
      Qe(n));
  }
  (hi(e.ac), (e.ac = t.ac ?? null), (t.ac = null));
}
function ji(e) {
  for (var t = xt; t !== null; t = t.next) if (t.records?.has(e)) return !0;
  return !1;
}
function Mi(e) {
  var t = e.edges,
    r = e.deps;
  if (!(t === r || ji(e))) {
    for (var i of t) (r !== null && n.call(r, i)) || Pi(e, i);
    e.edges = r;
  }
}
function Ni(e, t) {
  var r = (e.reactions ??= []);
  n.call(r, t) || r.push(t);
}
function Pi(e, r) {
  let i = r.reactions;
  if (i !== null) {
    var a = t.call(i, e);
    if (a !== -1) {
      var o = i.length - 1;
      o === 0 ? (i = r.reactions = null) : ((i[a] = i[o]), i.pop());
    }
  }
  if (i === null && r.f & 2 && ($r === null || !n.call($r, r))) {
    var s = r;
    if (
      (s.f & 512 && ((s.f ^= 512), At?.delete(s)), s.v !== he && Qe(s), xi(s))
    ) {
      (Ze(s, v), (s.dv = null));
      for (var c = xt; c !== null; c = c.next) c.records?.delete(s);
      At?.delete(s);
    }
    (yt(s), Fi(s));
  }
}
function Fi(e) {
  var t = e.edges;
  if (t !== null) for (var n = 0; n < t.length; n++) Pi(e, t[n]);
}
function Ii(e) {
  var t = e.f;
  if (!(t & 16384)) {
    Ze(e, _);
    var n = Yr;
    Yr = e;
    try {
      (t & 16777232 ? Tr(e) : wr(e), Cr(e));
      var r = Ci(e);
      ((e.teardown = typeof r == `function` ? r : null), (e.wv = ri));
    } finally {
      Yr = n;
    }
  }
}
async function Li() {
  (await Promise.resolve(), Ut());
}
function V(e) {
  var t = !!(e.f & 2);
  Pr?.add(e);
  var r = null;
  if (
    Kr !== null &&
    !qr &&
    !(Yr !== null && Yr.f & 16384) &&
    (Zr === null || !Zr.has(e))
  ) {
    var i = Kr.deps;
    if (Kr.f & 2097152)
      e.rv < ii &&
        ((e.rv = ii),
        $r === null && i !== null && i[ei] === e
          ? ei++
          : $r === null
            ? ($r = [e])
            : $r.push(e));
    else {
      r = Kr;
      var a = Kr.edges;
      ((a !== null && n.call(a, e)) ||
        (Kr.edges = a === null ? [e] : [...a, e]),
        Ni(e, Kr));
    }
  }
  if (Hr) {
    var o = Bi(e);
    if (o !== void 0) {
      if (o.e) throw o.v;
      return o.v;
    }
  }
  var s;
  if (t) {
    var c = e,
      l = !(c.f & 512) && !qr && Kr !== null && !!(Kr.f & 512),
      u = (c.f & S) === 0;
    (l && (c.f |= 512),
      kt === null ? _t(c) : (s = vt(c)),
      l && !u && (bt(c), zi(c)));
  } else kt !== null && (s = kt.get(e));
  if (
    (r !== null && Ri(r, e, s === void 0 ? e.wv : s.wv),
    s !== void 0 && s !== e)
  ) {
    if (s.e) throw s.v;
    return s.v;
  }
  if (e.f & 8388608) throw e.v;
  return e.v;
}
function Ri(e, t, r) {
  var i = di(e),
    a = i.deps;
  i.dv === null ||
    (a !== null && n.call(a, t)) ||
    ((i.deps = a === null ? [t] : [...a, t]), i.dv.push(r));
}
function zi(e) {
  if (((e.f |= 512), e.edges !== null))
    for (let t of e.edges)
      (Ni(t, e), t.f & 2 && !(t.f & 512) && (bt(t), zi(t)));
}
function Bi(e) {
  var t = e.wv > Ur ? void 0 : Tt?.reverted_values.get(e);
  if (!(e.f & 2)) return t;
  var n = e,
    r = (Tt ?? Dt()).derived_cache,
    i = r.get(n);
  if (i !== void 0) return i;
  var a = t ?? kt?.get(n),
    o = a === void 0 ? (n.f & ne) !== 0 : a.assigned,
    s = a === void 0 && !o ? n.dv : null,
    c = n.deps ?? [],
    l = o || s !== null,
    u = s?.length ?? c.length;
  a ??= { v: n.v, wv: n.wv, e: (n.f & k) !== 0, assigned: (n.f & ne) !== 0 };
  for (var d = 0; l && d < u; d++) {
    var f = Vi(c[d]);
    l = s === null ? f <= a.wv : f === s[d];
  }
  return (
    l
      ? (i = a)
      : (gt(n),
        (i = Gr),
        a.wv < i.wv && !a.e && !i.e && n.equals.call(a, i.v) && (i.wv = a.wv)),
    r.set(n, i),
    i
  );
}
function Vi(e) {
  return (Bi(e) ?? kt?.get(e) ?? e).wv;
}
function Hi(e) {
  var t = qr;
  try {
    return ((qr = !0), e());
  } finally {
    qr = t;
  }
}
function Ui(e) {
  if (!(typeof e != `object` || !e || e instanceof EventTarget)) {
    if (re in e) Wi(e);
    else if (!Array.isArray(e))
      for (let t in e) {
        let n = e[t];
        typeof n == `object` && n && re in n && Wi(n);
      }
  }
}
function Wi(e, t = new Set()) {
  if (typeof e == `object` && e && !(e instanceof EventTarget) && !t.has(e)) {
    (t.add(e), e instanceof Date && e.getTime());
    for (let n in e)
      try {
        Wi(e[n], t);
      } catch {}
    let n = l(e);
    if (
      n !== Object.prototype &&
      n !== Array.prototype &&
      n !== Map.prototype &&
      n !== Set.prototype &&
      n !== Date.prototype
    ) {
      let t = o(n);
      for (let n in t) {
        let r = t[n].get;
        if (r)
          try {
            r.call(e);
          } catch {}
      }
    }
  }
}
[
  ...`allowfullscreen.async.autofocus.autoplay.checked.controls.default.disabled.formnovalidate.indeterminate.inert.ismap.loop.multiple.muted.nomodule.novalidate.open.playsinline.readonly.required.reversed.seamless.selected.webkitdirectory.defer.disablepictureinpicture.disableremoteplayback`.split(
    `.`,
  ),
];
var Gi = [`touchstart`, `touchmove`];
function Ki(e) {
  return Gi.includes(e);
}
var qi = Symbol(`events`),
  Ji = Symbol(`propagation stopped at`),
  Yi = new Set(),
  Xi = new Set();
function Zi(e) {
  if (!Se) return;
  (Jn(e, `onload`), Jn(e, `onerror`));
  let t = e.__e;
  t !== void 0 &&
    ((e.__e = void 0),
    queueMicrotask(() => {
      e.isConnected && tr(e, t);
    }));
}
function Qi(e, t, n, r = {}) {
  var i = rt != null;
  function a(...e) {
    if (i) return Br(() => n?.apply(this, e));
    var a = e[0];
    if ((r.capture || aa.call(t, a), r.capture || a[Ji] !== t))
      return Br(() => n?.call(this, a));
  }
  return (
    !i && (e.startsWith(`pointer`) || e.startsWith(`touch`) || e === `wheel`)
      ? ((a.__removed = !1),
        Je(() => {
          a.__removed || $n(t, e, a, r);
        }))
      : $n(t, e, a, r),
    a
  );
}
function $i(e, t, n, r, i) {
  var a = { capture: r, passive: i },
    o = Qi(e, t, n, a);
  rt == null &&
    (t === document.body ||
      t === window ||
      t === document ||
      t instanceof HTMLMediaElement) &&
    fr(() => {
      ((o.__removed = !0), er(t, e, o, a));
    });
}
function H(e, t, n) {
  (t[qi] ??= {})[e] = n;
}
function ea(e) {
  for (var t = 0; t < e.length; t++) Yi.add(e[t]);
  for (var n of Xi) n(e);
}
var ta = new Map();
function na(e) {
  var t = new Set(),
    n = (n) => {
      for (var r = 0; r < n.length; r++) {
        var i = n[r];
        if (!t.has(i)) {
          t.add(i);
          var a = Ki(i);
          for (let t of [e, document]) {
            var o = ta.get(t);
            o === void 0 && ((o = new Map()), ta.set(t, o));
            var s = o.get(i);
            s === void 0
              ? (t.addEventListener(i, aa, { passive: a }), o.set(i, 1))
              : o.set(i, s + 1);
          }
        }
      }
    };
  return (
    n(r(Yi)),
    Xi.add(n),
    () => {
      for (var r of t)
        for (let t of [e, document]) {
          var i = ta.get(t),
            a = i.get(r);
          --a == 0
            ? (t.removeEventListener(r, aa),
              i.delete(r),
              i.size === 0 && ta.delete(t))
            : i.set(r, a);
        }
      Xi.delete(n);
    }
  );
}
var ra = null,
  ia = !1;
function aa(e) {
  var t = this,
    n = e.cancelBubble;
  if (!(n && e[Ji] === t)) {
    n || delete e[Ji];
    var r = t.ownerDocument,
      a = e.type,
      o = e.composedPath?.() || [],
      s = o[0] || e.target;
    ((ra = e),
      ia ||
        ((ia = !0),
        setTimeout(() => {
          ((ia = !1), (ra = null));
        })));
    var c = 0,
      l = ra === e && e[qi];
    if (l) {
      var u = o.indexOf(l);
      if (u !== -1 && (t === document || t === window)) {
        e[qi] = t;
        return;
      }
      var d = o.indexOf(t);
      if (d === -1) return;
      u <= d && (c = u);
    }
    if (((s = o[c] || e.target), s !== t)) {
      i(e, `currentTarget`, {
        configurable: !0,
        get() {
          return s || r;
        },
      });
      var f = Kr,
        p = Yr;
      (Jr(null), Xr(null));
      try {
        for (var m, h = []; s !== null && s !== t; ) {
          try {
            var g = s[qi]?.[a];
            g == null || (s.disabled && e.target !== s) || g.call(s, e);
          } catch (e) {
            m ? h.push(e) : (m = e);
          }
          if (e.cancelBubble) {
            n || (e[Ji] = t);
            break;
          }
          (c++, (s = c < o.length ? o[c] : null));
        }
        if (m) {
          for (let e of h)
            queueMicrotask(() => {
              throw e;
            });
          throw m;
        }
      } finally {
        ((e[qi] = t), delete e.currentTarget, Jr(f), Xr(p));
      }
    }
  }
}
var oa =
  globalThis?.window?.trustedTypes &&
  globalThis.window.trustedTypes.createPolicy(`svelte-trusted-html`, {
    createHTML: (e) => e,
  });
function sa(e) {
  return oa?.createHTML(e) ?? e;
}
function ca(e) {
  var t = On(`template`);
  return (Xn(t, sa(e.replaceAll(`<!>`, `<!---->`))), t.content);
}
function la(e, t) {
  var n = Yr;
  n.nodes === null && (n.nodes = { start: e, end: t, a: null, t: null });
}
function U(e, t) {
  var n = !!(t & 1),
    r = !!(t & 2),
    i,
    a = !e.startsWith(`<!>`);
  return () => {
    if (Se) return (la(we, null), we);
    i === void 0 && ((i = ca(a ? e : `<!>` + e)), n || (i = wn(i)));
    var t = r || _n ? Qn(i, !0) : Zn(i, !0);
    return (n ? la(wn(t), In(t)) : la(t, t), t);
  };
}
function ua(e, t, n = `svg`) {
  var r = !e.startsWith(`<!>`),
    i = !!(t & 1),
    a = `<${n}>${r ? e : `<!>` + e}</${n}>`,
    o;
  return () => {
    if (Se) return (la(we, null), we);
    if (!o) {
      var e = wn(ca(a));
      if (i) for (o = kn(); wn(e); ) Rn(o, wn(e));
      else o = wn(e);
    }
    var t = Zn(o, !0);
    return (i ? la(wn(t), In(t)) : la(t, t), t);
  };
}
function da(e, t) {
  return ua(e, t, `svg`);
}
function fa(e = ``) {
  if (!Se) {
    var t = xn(e + ``);
    return (la(t, t), t);
  }
  var n = we;
  return (Pn(n) === 3 ? Mn(n) : (zn(n, (n = Sn())), Te(n)), la(n, n), n);
}
function pa() {
  if (Se) return (la(we, null), we);
  var e = kn(),
    t = An(``),
    n = Cn();
  return (Rn(e, t), Rn(e, n), la(t, n), e);
}
function W(e, t) {
  if (Se) {
    var n = Yr;
    ((n.f & 32768 && n.nodes.end !== null) || (n.nodes.end = we), Ee());
  } else e !== null && zn(e, t);
}
function ma(e) {
  let t = 0,
    n = rn(0),
    r;
  return () => {
    dr() &&
      (V(n),
      br(
        () => (
          t === 0 && (r = Hi(() => e(() => dn(n)))),
          (t += 1),
          () => {
            Je(() => {
              (--t, t === 0 && (r?.(), (r = void 0), dn(n)));
            });
          }
        ),
      ));
  };
}
var ha = w | T;
function ga(e, t, n, r) {
  new _a(e, t, n, r);
}
var _a = class {
  parent;
  is_pending = !1;
  transform_error;
  #e;
  #t = Se ? we : null;
  #n;
  #r;
  #i;
  #a = null;
  #o = null;
  #s = null;
  #c = null;
  #l = 0;
  #u = !1;
  #d = [];
  #f = new Map();
  #p = null;
  #m = ma(
    () => (
      (this.#p = rn(this.#l)),
      () => {
        this.#p = null;
      }
    ),
  );
  constructor(e, t, n, r) {
    ((this.#e = e),
      (this.#n = t),
      (this.#r = (e) => {
        var t = Yr;
        ((t.b = this), (t.f |= 128), n(e));
      }),
      (this.parent = Yr.b),
      (this.transform_error = r ?? this.parent?.transform_error ?? ((e) => e)),
      (this.#i = xr(() => {
        if (Se) {
          let e = ke(this.#t);
          Ee();
          let t = e === `[!`;
          if (e.startsWith(`[?`)) {
            let t = JSON.parse(e.slice(2));
            this.#g(t);
          } else t ? this.#y() : this.#h();
        } else this.#b();
      }, ha)),
      Se && (this.#e = we));
  }
  #h() {
    try {
      this.#a = Sr(() => this.#r(this.#e));
    } catch (e) {
      this.error(e);
    }
  }
  #g(e) {
    let t = this.#n.failed,
      { reset: n, invoke_onerror: r } = this.#_(e);
    (Je(r),
      t &&
        (this.#s = Sr(() => {
          t(
            this.#e,
            () => e,
            () => n,
          );
        })));
  }
  #_(e) {
    var t = !1,
      n = !1;
    let r = () => {
      this.#v() ||
        (t
          ? xe()
          : ((t = !0),
            n && Ue(),
            this.#s !== null &&
              kr(this.#s, () => {
                this.#s = null;
              }),
            this.#x(() => {
              this.#b();
            })));
    };
    return {
      reset: r,
      invoke_onerror: () => {
        if (!this.#v())
          try {
            ((n = !0), this.#n.onerror?.(e, r), (n = !1));
          } catch (e) {
            sr(e, this.#i && this.#i.parent);
          }
      },
    };
  }
  #v() {
    return (this.#i.f & (x | C)) !== 0;
  }
  #y() {
    let e = this.#n.pending;
    e &&
      ((this.is_pending = !0),
      (this.#o = Sr(() => e(this.#e))),
      Je(() => {
        if (!this.#v())
          try {
            var e = (this.#c = kn()),
              t = Cn();
            (Rn(e, t),
              (this.#a = this.#x(() => {
                try {
                  return Sr(() => this.#r(t));
                } catch (e) {
                  try {
                    this.error(e);
                  } catch (e) {
                    sr(e, this.#i.parent);
                  }
                  return null;
                }
              })),
              this.#a !== null &&
                this.#f.size === 0 &&
                ((this.is_pending = !1),
                zn(this.#e, e),
                (this.#c = null),
                kr(this.#o, () => {
                  this.#o = null;
                })));
          } finally {
          }
      }));
  }
  #b() {
    try {
      if (
        ((this.is_pending = this.has_pending_snippet()),
        (this.#l = 0),
        (this.#a = Sr(() => {
          this.#r(this.#e);
        })),
        this.#f.size === 0)
      )
        this.is_pending = !1;
      else {
        let t = this.#n.pending;
        if (t) {
          var e = (this.#c = kn());
          (Nr(this.#a, e), (this.#o = Sr(() => t(this.#e))));
        }
      }
    } catch (e) {
      this.error(e);
    }
  }
  defer_effect(e) {
    this.#d.push(e);
  }
  has_pending_snippet() {
    return !!this.#n.pending;
  }
  #x(e) {
    var t = Yr,
      n = Kr,
      r = $e;
    (Xr(this.#i), Jr(this.#i), et(this.#i.ctx));
    try {
      return (Ht.ensure(), e());
    } finally {
      (Xr(t), Jr(n), et(r));
    }
  }
  is_ready(e) {
    if (e.is_fork && this.#f.size > 0) return !1;
    for (let [t, n] of this.#f)
      if (!t.is_fork) {
        for (let t of n.keys()) if (e.is_blocked_by(t, this.#a)) return !1;
      }
    return !0;
  }
  reveal(e) {
    this.is_pending = !1;
    for (let t of this.#d) (Ze(t, v), e.push(t));
    if (
      ((this.#d.length = 0),
      this.#o &&
        kr(this.#o, () => {
          this.#o = null;
        }),
      this.#c)
    )
      try {
        (zn(this.#e, this.#c), (this.#c = null));
      } finally {
      }
  }
  increment(e, t) {
    var n = this.#f.get(t);
    n === void 0 && this.#f.set(t, (n = new Map()));
    var r = n.get(e) ?? 0;
    n.set(e, r + 1);
  }
  decrement(e, t) {
    var n = this.#f.get(t),
      r = n.get(e);
    r === 1
      ? (n.delete(e),
        n.size === 0 && this.#f.delete(t),
        Je(() => {
          this.is_pending && !this.#v() && Ht.ensure().schedule(this.#i, y);
        }))
      : n.set(e, r - 1);
  }
  update_effect_pending(e) {
    ((this.#l += e),
      !this.#p ||
        this.#u ||
        ((this.#u = !0),
        Je(() => {
          ((this.#u = !1), this.#p && cn(this.#p, this.#l));
        })));
  }
  get_effect_pending() {
    return (this.#m(), V(this.#p));
  }
  error(e) {
    if (e === me || (!this.#n.onerror && !this.#n.failed)) throw e;
    Ct?.is_fork
      ? (this.#a && Ct.skip_effect(this.#a),
        this.#o && Ct.skip_effect(this.#o),
        this.#s && Ct.skip_effect(this.#s),
        Ct.oncommit(() => {
          this.#v() || this.#S(e);
        }))
      : this.#S(e);
  }
  #S(e) {
    ((this.#a &&= (Er(this.#a), null)),
      (this.#o &&= (Er(this.#o), null)),
      (this.#s &&= (Er(this.#s), null)),
      Se && (Te(this.#t), De(), Te(Oe())));
    let t = this.#n.failed,
      n = (e) => {
        if (this.#v()) return;
        let { reset: n, invoke_onerror: r } = this.#_(e);
        (r(),
          t &&
            !this.#v() &&
            (this.#s = this.#x(() => {
              try {
                return Sr(() => {
                  var r = Yr;
                  ((r.b = this),
                    (r.f |= 128),
                    t(
                      this.#e,
                      () => e,
                      () => n,
                    ));
                });
              } catch (e) {
                return (sr(e, this.#i.parent), null);
              }
            })));
      };
    Je(() => {
      if (!this.#v()) {
        var t;
        try {
          t = this.transform_error(e);
        } catch (e) {
          sr(e, this.#i && this.#i.parent);
          return;
        }
        typeof t == `object` && t && typeof t.then == `function`
          ? t.then(n, (e) => sr(e, this.#i && this.#i.parent))
          : n(t);
      }
    });
  }
};
function G(e, t) {
  var n = t == null ? `` : typeof t == `object` ? `${t}` : t;
  n !== (e[ue] ??= Wn(e)) && ((e[ue] = n), Un(e, `${n}`));
}
function va(e, t) {
  return ya(e, t);
}
function ya(e, t) {
  return ba(e, t);
}
function ba(
  e,
  {
    target: t,
    anchor: n,
    props: r = {},
    events: i,
    context: a,
    intro: o = !0,
    transformError: s,
    renderer: c,
  },
) {
  var l = void 0,
    u = _r(() => {
      var o = n ?? Rn(t, Cn());
      ga(
        o,
        { pending: () => {} },
        (t) => {
          j({});
          var n = $e;
          if (
            (a && (n.c = a),
            i && (r.$$events = i),
            Se && la(t, null),
            (l = e(t, r) || tt()),
            Se &&
              ((Yr.nodes.end = we),
              we === null || Pn(we) !== 8 || Wn(we) !== `]`))
          )
            throw (ye(), me);
          M();
        },
        s,
      );
      var u = c ? null : na(t);
      return () => {
        if ((u?.(), o !== n)) {
          var e = Ln(o);
          e && Hn(e, o);
        }
      };
    });
  return (xa.set(l, u), l);
}
var xa = new WeakMap(),
  Sa = class {
    anchor;
    #e = new Map();
    #t = new Map();
    #n = new Map();
    #r = new Set();
    #i = !0;
    #a = null;
    constructor(e, t = !0) {
      ((this.anchor = e), (this.#i = t), (this.#a = rt));
    }
    #o = (e) => {
      if (this.#e.has(e))
        try {
          var t = this.#e.get(e),
            n = this.#t.get(t);
          if (n) (jr(n), this.#r.delete(t));
          else {
            var r = this.#n.get(t);
            r &&
              (jr(r.effect),
              this.#t.set(t, r.effect),
              this.#n.delete(t),
              Vn(In(r.fragment)),
              zn(this.anchor, r.fragment),
              (n = r.effect),
              (n.f &= ~D));
          }
          this.#s(e);
          for (let [e, r] of this.#t) {
            if (e === t || this.#r.has(e)) continue;
            let i = () => {
              if (Array.from(this.#e.values()).includes(e)) {
                var t = kn();
                (Nr(r, t),
                  Rn(t, Cn()),
                  this.#n.set(e, { effect: r, fragment: t }));
              } else Er(r);
              (this.#r.delete(e), this.#t.delete(e));
            };
            this.#i || !n ? (this.#r.add(e), kr(r, i, !1)) : i();
          }
        } finally {
        }
    };
    #s = (e) => {
      for (let t of this.#e.keys()) (t !== e && t.linked) || this.#e.delete(t);
      let t = Array.from(this.#e.values());
      for (let [e, n] of this.#n)
        t.includes(e) || (Er(n.effect), this.#n.delete(e));
    };
    ensure(e, t) {
      var n = Ct,
        r = Dn();
      if (t && !this.#t.has(e) && !this.#n.has(e)) {
        if (r) {
          var i = kn(),
            a = Cn();
          Rn(i, a);
          var o = Sr(() => t(a));
          ((o.f |= D),
            n.unskip_new_effect(o),
            this.#n.set(e, { effect: o, fragment: i }));
        } else
          this.#t.set(
            e,
            Sr(() => t(this.anchor)),
          );
      }
      if ((this.#e.set(n, e), r)) {
        for (let [t, r] of this.#t)
          t === e ? n.unskip_effect(r) : n.skip_effect(r);
        for (let [t, r] of this.#n)
          t === e ? n.unskip_effect(r.effect) : n.skip_effect(r.effect);
        (n.oncommit(this.#o), n.ondiscard(this.#s));
      } else (Se && (this.anchor = we), this.#o(n));
    }
  };
function K(e, t, n = !1) {
  var r;
  Se && ((r = we), Ee());
  var i = new Sa(e),
    a = n ? w : 0;
  function o(e, t) {
    if (Se) {
      var n = ke(r);
      if (e !== parseInt(n.substring(1))) {
        var a = Oe();
        (Te(a), (i.anchor = a), Ce(!1), i.ensure(e, t), Ce(!0));
        return;
      }
    }
    i.ensure(e, t);
  }
  xr(() => {
    var e = !1;
    (t((t, n = 0) => {
      ((e = !0), o(n, t));
    }),
      e || o(-1, null));
  }, a);
}
var Ca = Symbol(`NaN`);
function wa(e, t, n) {
  Se && Ee();
  var r = new Sa(e),
    i = !nt();
  xr(() => {
    var e = t();
    (e !== e && (e = Ca),
      i && typeof e == `object` && e && (e = {}),
      r.ensure(e, n));
  });
}
function Ta(e) {
  var t,
    n,
    r = ``;
  if (typeof e == `string` || typeof e == `number`) r += e;
  else if (typeof e == `object`) {
    if (Array.isArray(e)) {
      var i = e.length;
      for (t = 0; t < i; t++)
        e[t] && (n = Ta(e[t])) && (r && (r += ` `), (r += n));
    } else for (n in e) e[n] && (r && (r += ` `), (r += n));
  }
  return r;
}
function Ea() {
  for (var e, t, n = 0, r = ``, i = arguments.length; n < i; n++)
    (e = arguments[n]) && (t = Ta(e)) && (r && (r += ` `), (r += t));
  return r;
}
function Da(e) {
  return typeof e == `object` ? Ea(e) : (e ?? ``);
}
var Oa = [
  ...` 	
\r\f\xA0\v﻿`,
];
function ka(e, t, n) {
  var r = e == null ? `` : `` + e;
  if ((t && (r = r ? r + ` ` + t : t), n)) {
    for (var i of Object.keys(n))
      if (n[i]) r = r ? r + ` ` + i : i;
      else if (r.length)
        for (var a = i.length, o = 0; (o = r.indexOf(i, o)) >= 0; ) {
          var s = o + a;
          (o === 0 || Oa.includes(r[o - 1])) &&
          (s === r.length || Oa.includes(r[s]))
            ? (r = (o === 0 ? `` : r.substring(0, o)) + r.substring(s + 1))
            : (o = s);
        }
  }
  return r === `` ? null : r;
}
function Aa(e, t = !1) {
  var n = t ? ` !important;` : `;`,
    r = ``;
  for (var i of Object.keys(e)) {
    var a = e[i];
    a != null && a !== `` && (r += ` ` + i + `: ` + a + n);
  }
  return r;
}
function ja(e) {
  return e[0] !== `-` || e[1] !== `-` ? e.toLowerCase() : e;
}
function Ma(e, t) {
  if (t) {
    var n = ``,
      r,
      i;
    if ((Array.isArray(t) ? ((r = t[0]), (i = t[1])) : (r = t), e)) {
      e = String(e)
        .replaceAll(/\/\*.*?\*\//g, ``)
        .trim();
      var a = !1,
        o = 0,
        s = !1,
        c = [];
      (r && c.push(...Object.keys(r).map(ja)),
        i && c.push(...Object.keys(i).map(ja)));
      var l = 0,
        u = -1;
      let t = e.length;
      for (var d = 0; d < t; d++) {
        var f = e[d];
        if (
          (s
            ? f === `/` && e[d - 1] === `*` && (s = !1)
            : a
              ? a === f && (a = !1)
              : f === `/` && e[d + 1] === `*`
                ? (s = !0)
                : f === `"` || f === `'`
                  ? (a = f)
                  : f === `(`
                    ? o++
                    : f === `)` && o--,
          !s && a === !1 && o === 0)
        ) {
          if (f === `:` && u === -1) u = d;
          else if (f === `;` || d === t - 1) {
            if (u !== -1) {
              var p = ja(e.substring(l, u).trim());
              if (!c.includes(p)) {
                f !== `;` && d++;
                var m = e.substring(l, d).trim();
                n += ` ` + m + `;`;
              }
            }
            ((l = d + 1), (u = -1));
          }
        }
      }
    }
    return (
      r && (n += Aa(r)),
      i && (n += Aa(i, !0)),
      (n = n.trim()),
      n === `` ? null : n
    );
  }
  return e == null ? null : String(e);
}
function Na(e, t) {
  return t;
}
function Pa(e, t, n) {
  for (var i = [], a = t.length, o, s = 0; s < a; s++) {
    let n = t[s];
    kr(
      n,
      () => {
        if (o) {
          if ((o.pending.delete(n), o.done.add(n), o.pending.size === 0)) {
            var t = e.outrogroups;
            (Ia(e, r(o.done)),
              t.delete(o),
              t.size === 0 && (e.outrogroups = null));
          }
        } else i.push(n);
      },
      !1,
    );
  }
  if (i.length === a) {
    var c = n !== null && e.pending.size === 0;
    if (c) {
      var l = n,
        u = Ln(l);
      (En(u), Rn(u, l), e.items.clear());
    }
    Ia(e, t, !c);
  } else {
    o = { pending: new Set(t), done: new Set(i) };
    for (let e of i) o.pending.delete(e);
    (e.outrogroups ??= new Set()).add(o);
  }
}
function Fa(e) {
  var t = new Set();
  for (let n of e.pending.values()) for (let r of n) t.add(e.items.get(r).e);
  return t;
}
function Ia(e, t, n = !0) {
  for (var r = e.pending.size > 0 ? Fa(e) : void 0, i = 0; i < t.length; i++) {
    var a = t[i];
    r?.has(a)
      ? ((a.f |= D),
        Nr(a, kn()),
        a !== e.effect.last &&
          (Ga(e, a.prev, a.next), Ga(e, e.effect.last, a), Ga(e, a, null)))
      : Er(t[i], n);
  }
}
function La(e, t) {
  if (e.outrogroups !== null) {
    for (let n of e.outrogroups)
      if (n.pending.has(t) || n.done.has(t)) return !0;
  }
  return !1;
}
var Ra = new WeakMap(),
  za = {};
function Ba() {
  var e = Ra.get(rt ?? za);
  if (e) return e;
  var t = Cn();
  return (Ra.set(rt ?? za, t), t);
}
function q(t, n, i, a, o, s = null) {
  var c = t,
    l = new Map();
  if (n & 4) {
    var u = t;
    c = Se ? Te(wn(u)) : Rn(u, Cn());
  }
  Se && Ee();
  var d = null,
    f = mt(() => {
      var t = i();
      return e(t) ? t : t == null ? [] : r(t);
    }),
    p = new Map(),
    m = !0;
  function h(e) {
    if (!(v.effect.f & 16384)) {
      try {
        v.pending.delete(e);
        var t = V(f);
        ((v.fallback = d),
          Ha(v, t, c, n, a),
          d !== null &&
            (t.length === 0
              ? d.f & 33554432
                ? ((d.f ^= D), Wa(d, null, c))
                : jr(d)
              : kr(d, () => {
                  d = null;
                })));
      } finally {
      }
      _();
    }
  }
  function g(e) {
    (v.pending.delete(e), v.effect.f & 16384 || _());
  }
  function _() {
    for (var e, t = v.effect.last; t !== null; ) {
      var n = t.prev;
      if (t.f & 32 && t !== d) {
        if (!(t.f & 33554432)) break;
        ((e ??= Fa(v)), !e.has(t) && !La(v, t) && Er(t));
      }
      t = n;
    }
  }
  var v = {
    effect: xr(() => {
      var e = V(f),
        t = e.length;
      let r = !1;
      Se &&
        (ke(c) === `[!`) != (t === 0) &&
        ((c = Oe()), Te(c), Ce(!1), (r = !0));
      for (var u = new Set(), _ = Ct, v = Dn(), y = 0; y < t; y += 1) {
        Se && Pn(we) === 8 && Wn(we) === `]` && ((c = we), (r = !0), Ce(!1));
        var b = e[y],
          x = a(b, y),
          S = m ? null : l.get(x);
        (S
          ? (S.v && cn(S.v, b), S.i && cn(S.i, y), v && _.unskip_effect(S.e))
          : ((S = Ua(l, m ? c : Ba(), b, x, y, o, n, i)),
            m || ((S.e.f |= D), v && _.unskip_new_effect(S.e)),
            l.set(x, S)),
          u.add(x));
      }
      if (
        (t === 0 &&
          s &&
          !d &&
          (m
            ? (d = Sr(() => s(c)))
            : ((d = Sr(() => s(Ba()))),
              (d.f |= D),
              v && _.unskip_new_effect(d))),
        v && d !== null && (t === 0 ? _.unskip_effect(d) : _.skip_effect(d)),
        t > u.size && Pe(``, ``, ``),
        Se && t > 0 && Te(Oe()),
        !m)
      ) {
        if ((p.set(_, u), v)) {
          for (let [e, t] of l) u.has(e) || _.skip_effect(t.e);
          (_.oncommit(h), _.ondiscard(g));
        } else h(_);
      }
      (r && Ce(!0), V(f));
    }),
    flags: n,
    items: l,
    pending: p,
    outrogroups: null,
    fallback: d,
  };
  ((m = !1), Se && (c = we));
}
function Va(e) {
  for (; e !== null && !(e.f & 32); ) e = e.next;
  return e;
}
function Ha(e, t, n, i, a) {
  var o = !!(i & 8),
    s = t.length,
    c = e.items,
    l = Va(e.effect.first),
    u,
    d = null,
    f,
    p = [],
    m = [],
    h,
    g,
    _,
    v;
  if (o)
    for (v = 0; v < s; v += 1)
      ((h = t[v]),
        (g = a(h, v)),
        (_ = c.get(g).e),
        _.f & 33554432 || (_.nodes?.a?.measure(), (f ??= new Set()).add(_)));
  for (v = 0; v < s; v += 1) {
    if (((h = t[v]), (g = a(h, v)), (_ = c.get(g).e), e.outrogroups !== null))
      for (let t of e.outrogroups) (t.pending.delete(_), t.done.delete(_));
    if (
      (_.f & 8192 &&
        (jr(_), o && (_.nodes?.a?.unfix(), (f ??= new Set()).delete(_))),
      _.f & 33554432)
    ) {
      if (((_.f ^= D), _ === l)) Wa(_, null, n);
      else {
        var y = d ? d.next : l;
        (_ === e.effect.last && (e.effect.last = _.prev),
          _.prev && (_.prev.next = _.next),
          _.next && (_.next.prev = _.prev),
          Ga(e, d, _),
          Ga(e, _, y),
          Wa(_, y, n),
          (d = _),
          (p = []),
          (m = []),
          (l = Va(d.next)));
        continue;
      }
    }
    if (_ !== l) {
      if (u !== void 0 && u.has(_)) {
        if (p.length < m.length) {
          var b = m[0],
            x;
          d = b.prev;
          var S = p[0],
            C = p[p.length - 1];
          for (x = 0; x < p.length; x += 1) Wa(p[x], b, n);
          for (x = 0; x < m.length; x += 1) u.delete(m[x]);
          (Ga(e, S.prev, C.next),
            Ga(e, d, S),
            Ga(e, C, b),
            (l = b),
            (d = C),
            --v,
            (p = []),
            (m = []));
        } else
          (u.delete(_),
            Wa(_, l, n),
            Ga(e, _.prev, _.next),
            Ga(e, _, d === null ? e.effect.first : d.next),
            Ga(e, d, _),
            (d = _));
        continue;
      }
      for (p = [], m = []; l !== null && l !== _; )
        ((u ??= new Set()).add(l), m.push(l), (l = Va(l.next)));
      if (l === null) continue;
    }
    (_.f & 33554432 || p.push(_), (d = _), (l = Va(_.next)));
  }
  if (e.outrogroups !== null) {
    for (let t of e.outrogroups)
      t.pending.size === 0 && (Ia(e, r(t.done)), e.outrogroups?.delete(t));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (l !== null || u !== void 0) {
    var w = [];
    if (u !== void 0) for (_ of u) _.f & 8192 || w.push(_);
    for (; l !== null; )
      (!(l.f & 8192) && l !== e.fallback && w.push(l), (l = Va(l.next)));
    var T = w.length;
    if (T > 0) {
      var E = i & 4 && s === 0 ? n : null;
      if (o) {
        for (v = 0; v < T; v += 1) w[v].nodes?.a?.measure();
        for (v = 0; v < T; v += 1) w[v].nodes?.a?.fix();
      }
      Pa(e, w, E);
    }
  }
  o &&
    Je(() => {
      if (f !== void 0) for (_ of f) _.nodes?.a?.apply();
    });
}
function Ua(e, t, n, r, i, a, o, s) {
  var c = o & 1 ? (o & 16 ? rn(n) : an(n, !1, !1)) : null,
    l = o & 2 ? rn(i) : null;
  return {
    v: c,
    i: l,
    e: Sr(
      () => (
        a(t, c ?? n, l ?? i, s),
        () => {
          e.delete(r);
        }
      ),
    ),
  };
}
function Wa(e, t, n) {
  if (e.nodes)
    for (
      var r = e.nodes.start,
        i = e.nodes.end,
        a = t && !(t.f & 33554432) ? t.nodes.start : n;
      r !== null;
    ) {
      var o = Tn(r);
      if ((zn(a, r), r === i)) return;
      r = o;
    }
}
function Ga(e, t, n) {
  (t === null ? (e.effect.first = n) : (t.next = n),
    n === null ? (e.effect.last = t) : (n.prev = t));
}
function Ka(e, t, n = !1, r = !1, i = !1, a = !1, o) {
  var s = e,
    c = ``;
  if (n) {
    var l = e;
    Se && (s = Te(wn(l)));
  }
  B(() => {
    var e = Yr;
    if (c === (c = t() ?? ``)) Se && Ee();
    else if (n && !Se)
      ((e.nodes = null), Xn(l, c), c !== `` && la(wn(l), In(l)));
    else if (
      (e.nodes !== null && (Dr(e.nodes.start, e.nodes.end), (e.nodes = null)),
      c !== ``)
    ) {
      if (Se) {
        Wn(we);
        for (var a = Ee(), o = a; a !== null && (Pn(a) !== 8 || Wn(a) !== ``); )
          ((o = a), (a = Tn(a)));
        if (a === null) throw (ye(), me);
        (la(we, o), (s = Te(a)));
      } else {
        var u = On(
          r ? `svg` : i ? `math` : `template`,
          r ? ge : i ? _e : void 0,
        );
        Xn(u, c);
        var d = r || i ? u : u.content;
        if ((la(wn(d), In(d)), r || i)) for (; wn(d); ) zn(s, wn(d));
        else zn(s, d);
      }
    }
  });
}
function qa(e, t, ...n) {
  var r = new Sa(e);
  xr(() => {
    let e = t() ?? null;
    r.ensure(e, e && ((t) => e(t, ...n)));
  }, w);
}
function Ja(e, t, n) {
  vr(() => {
    var r = Hi(() => t(e, n?.()) || {});
    if (n && r?.update) {
      var i = !1,
        a = {};
      (br(() => {
        var e = n();
        (Ui(e), i && je(a, e) && ((a = e), r.update(e)));
      }),
        (i = !0));
    }
    if (r?.destroy) return () => r.destroy();
  });
}
function J(e, t, n, r, i, a) {
  var o = e[ce];
  if (Se || o !== n || o === void 0) {
    var s = ka(n, r, a);
    ((Se && s === qn(e, `class`)) ||
      (s == null ? Jn(e, `class`) : t ? (e.className = s) : jn(e, `class`, s)),
      (e[ce] = n));
  } else if (a && i !== a)
    for (var c in a) {
      var l = !!a[c];
      (i == null || l !== !!i[c]) && ar(e, c, l);
    }
  return a;
}
function Ya(e, t = {}, n, r) {
  for (var i in n) {
    var a = n[i];
    t[i] !== a && (n[i] == null ? rr(e, i) : nr(e, i, a, r));
  }
}
function Xa(e, t, n, r) {
  var i = e[le];
  if (Se || i !== t) {
    var a = Ma(t, r);
    ((Se && a === qn(e, `style`)) || (a == null ? Jn(e, `style`) : ir(e, a)),
      (e[le] = t));
  } else
    r &&
      (Array.isArray(r)
        ? (Ya(e, n?.[0], r[0]), Ya(e, n?.[1], r[1], `important`))
        : Ya(e, n, r));
  return r;
}
function Za(e, t) {
  t ? Yn(e, `selected`) || jn(e, `selected`, ``) : Jn(e, `selected`);
}
function Qa(t, n) {
  var r = t.__defaultValue,
    i = t.multiple,
    a = i ? (r ?? []) : null;
  if (!i || e(a)) {
    var o = t.selectedIndex,
      s = n && i ? new Set(t.selectedOptions) : null;
    for (var c of t.options) {
      var l = no(c);
      Za(c, i ? a.includes(l) : hn(l, r));
    }
    if (n) {
      if (s !== null)
        for (c of t.options) {
          var u = s.has(c);
          c.selected !== u && (c.selected = u);
        }
      else t.selectedIndex !== o && (t.selectedIndex = o);
    }
  }
}
function $a(t, n, r = !1) {
  if (t.multiple) {
    if (n == null) return;
    if (!e(n)) return be();
    for (var i of t.options) i.selected = n.includes(no(i));
  } else {
    for (i of t.options)
      if (hn(no(i), n)) {
        i.selected = !0;
        return;
      }
    (r && n === void 0) || (t.selectedIndex = -1);
  }
}
function eo(e) {
  var t = new MutationObserver((t) => {
    t.every(ro) ||
      (`__defaultValue` in e && Qa(e, !1), `__value` in e && $a(e, e.__value));
  });
  (t.observe(e, {
    childList: !0,
    subtree: !0,
    attributes: !0,
    attributeFilter: [`value`],
  }),
    fr(() => {
      t.disconnect();
    }));
}
function to(e, t, n = t) {
  var r = new WeakSet(),
    i = !0;
  (Vr(e, `change`, (t) => {
    var i = t ? `[selected]` : `:checked`,
      a;
    if (e.multiple) a = [].map.call(e.querySelectorAll(i), no);
    else {
      var o = e.querySelector(i) ?? e.querySelector(`option:not([disabled])`);
      a = o && no(o);
    }
    (n(a), (e.__value = a), Ct !== null && r.add(Ct));
  }),
    vr(() => {
      var a = t();
      if (!(e === document.activeElement && r.has(jt))) {
        if (($a(e, a, i), i && a === void 0)) {
          var o = e.querySelector(`:checked`);
          o !== null && ((a = no(o)), n(a));
        }
        ((e.__value = a), (i = !1));
      }
    }));
}
function no(e) {
  return `__value` in e ? e.__value : e.value;
}
function ro(e) {
  if (e.target.closest(`selectedcontent`) !== null) return !0;
  if (e.type === `childList`) {
    var t = [...e.addedNodes, ...e.removedNodes];
    return t.length > 0 && t.every((e) => e.nodeName === `SELECTEDCONTENT`);
  }
  return !1;
}
var io = Symbol(`is custom element`),
  ao = Symbol(`is html`),
  oo = pe ? `link` : `LINK`,
  so = pe ? `progress` : `PROGRESS`;
function co(e) {
  if (Se) {
    var t = !1,
      n = () => {
        if (!t) {
          if (((t = !0), Yn(e, `value`))) {
            var n = e.value;
            (Y(e, `value`, null), (e.value = n));
          }
          if (Yn(e, `checked`)) {
            var r = e.checked;
            (Y(e, `checked`, null), (e.checked = r));
          }
        }
      };
    ((e[de] = n), Je(n), Rr());
  }
}
function lo(e, t) {
  var n = fo(e);
  n.value !== (n.value = t ?? void 0) &&
    (rt != null || e.value !== t || (t === 0 && Fn(e) === so)) &&
    Gn(e, t);
}
function uo(e, t) {
  var n = fo(e);
  n.checked !== (n.checked = t ?? void 0) && Kn(e, t);
}
function Y(e, t, n, r) {
  var i = fo(e);
  if (
    !(
      Se &&
      ((i[t] = qn(e, t)),
      t === `src` || t === `srcset` || (t === `href` && Fn(e) === oo))
    )
  ) {
    var a = i[t];
    a !== (i[t] = n) &&
      (t === `loading` && (e[oe] = n),
      n == null
        ? Jn(e, t)
        : typeof n != `string` && mo(e).has(t)
          ? (e[t] = n)
          : (!Se ||
              (typeof n != `number` && typeof n != `boolean`) ||
              a !== String(n)) &&
            jn(e, t, n));
  }
}
function fo(e) {
  return (e[se] ??= {
    [io]: Fn(e).includes(`-`),
    [ao]: rt == null && e.namespaceURI === `http://www.w3.org/1999/xhtml`,
  });
}
var po = new Map();
function mo(e) {
  var t = qn(e, `is`),
    n = t || Fn(e),
    r = po.get(n);
  if (r) return r;
  ((r = new Set()),
    (customElements &&
      (t || n.includes(`-`)) &&
      !customElements.get(t || n.toLowerCase())) ||
      po.set(n, r));
  for (var i, a = e, s = Element.prototype; s !== a; ) {
    for (var c in ((i = o(a)), i))
      i[c].set &&
        c !== `innerHTML` &&
        c !== `textContent` &&
        c !== `innerText` &&
        r.add(c);
    a = l(a);
  }
  return r;
}
function ho(e, t, n = t) {
  var r = new WeakSet();
  (Vr(e, `input`, async (i) => {
    var a = i ? e.defaultValue : e.value;
    if (
      ((a = _o(e) ? vo(a) : a),
      n(a),
      Ct !== null && r.add(Ct),
      await Li(),
      a !== (a = t()))
    ) {
      var o = e.selectionStart,
        s = e.selectionEnd,
        c = e.value.length;
      if (((e.value = a ?? ``), s !== null)) {
        var l = e.value.length;
        o === s && s === c && l > c
          ? ((e.selectionStart = l), (e.selectionEnd = l))
          : ((e.selectionStart = o), (e.selectionEnd = Math.min(s, l)));
      }
    }
  }),
    ((Se && e.defaultValue !== e.value) || (Hi(t) == null && e.value)) &&
      (n(_o(e) ? vo(e.value) : e.value), Ct !== null && r.add(Ct)),
    br(() => {
      var n = t();
      (e === document.activeElement && r.has(jt)) ||
        (_o(e) && n === vo(e.value)) ||
        ((e.type !== `date` || n || e.value) &&
          n !== e.value &&
          (e.value = n ?? ``));
    }));
}
function go(e, t, n = t) {
  (Vr(e, `change`, (t) => {
    n(t ? e.defaultChecked : e.checked);
  }),
    ((Se && e.defaultChecked !== e.checked) || Hi(t) == null) && n(e.checked),
    br(() => {
      e.checked = !!t();
    }));
}
function _o(e) {
  var t = e.type;
  return t === `number` || t === `range`;
}
function vo(e) {
  return e === `` ? null : +e;
}
function yo(e, t) {
  return e === t || e?.[re] === t;
}
function bo(e = tt(), t, n, r) {
  var i = $e.r,
    a = Yr;
  return (
    vr(() => {
      var o, s;
      return (
        br(() => {
          ((o = s),
            (s = r?.() || []),
            Hi(() => {
              yo(n(...s), e) ||
                (t(e, ...s), o && yo(n(...o), e) && t(null, ...o));
            }));
        }),
        () => {
          let r = a;
          for (; r !== i && r.parent !== null && r.parent.f & 33554432; )
            r = r.parent;
          let o = () => {
              s && yo(n(...s), e) && t(null, ...s);
            },
            c = r.teardown;
          r.teardown = () => {
            (o(), c?.());
          };
        }
      );
    }),
    e
  );
}
function xo(e, t, n, r, i) {
  var a = () => {
    r(n[e]);
  };
  (n.addEventListener(t, a),
    i
      ? br(() => {
          n[e] = i();
        })
      : a(),
    (n === document.body || n === window || n === document) &&
      fr(() => {
        n.removeEventListener(t, a);
      }));
}
function So(e, t) {
  zr(window, [`resize`], () => Br(() => t(window[e])));
}
function Co(e = !1) {
  let t = $e,
    n = t.l.u;
  if (!n) return;
  let r = () => Ui(t.s);
  if (e) {
    let e = 0,
      n = {},
      i = ut(() => {
        let r = !1,
          i = t.s;
        for (let e in i) i[e] !== n[e] && ((n[e] = i[e]), (r = !0));
        return (r && e++, e);
      });
    r = () => V(i);
  }
  (n.b.length &&
    hr(() => {
      (wo(t, r), p(n.b));
    }),
    pr(() => {
      let e = Hi(() => n.m.map(f));
      return () => {
        for (let t of e) typeof t == `function` && t();
      };
    }),
    n.a.length &&
      pr(() => {
        (wo(t, r), p(n.a));
      }));
}
function wo(e, t) {
  if (e.l.s) for (let t of e.l.s) V(t);
  t();
}
var To = !1;
function Eo(e) {
  var t = To;
  try {
    return ((To = !1), [e(), To]);
  } finally {
    To = t;
  }
}
function Do(e, t, n, r) {
  var i = !We || !!(n & 2),
    o = !!(n & 8),
    s = !!(n & 16),
    c = r,
    l = !0,
    u = void 0,
    d = () =>
      s && i
        ? ((u ??= ut(r)), V(u))
        : (l && ((l = !1), (c = s ? Hi(r) : r)), c);
  let f;
  if (o) {
    var p = re in e || ae in e;
    f = a(e, t)?.set ?? (p && t in e ? (n) => (e[t] = n) : void 0);
  }
  var m,
    h = !1;
  (o ? ([m, h] = Eo(() => e[t])) : (m = e[t]),
    m === void 0 && r !== void 0 && ((m = d()), f && (i && ze(t), f(m))));
  var g = i
    ? () => {
        var n = e[t];
        return n === void 0 ? d() : ((l = !0), n);
      }
    : () => {
        var n = e[t];
        return (n !== void 0 && (c = void 0), n === void 0 ? c : n);
      };
  if (i && !(n & 4)) return g;
  if (f) {
    var _ = e.$$legacy;
    return function (e, t) {
      return arguments.length > 0
        ? ((!i || !t || _ || h) && f(t ? g() : e), e)
        : g();
    };
  }
  var v = !1,
    y = (n & 1 ? ut : mt)(() => ((v = !1), g()));
  o && V(y);
  var b = Yr;
  return function (e, t) {
    if (arguments.length > 0) {
      let n = t ? V(y) : i && o ? pn(e) : e;
      return (F(y, n), (v = !0), c !== void 0 && (c = n), e);
    }
    return (Hr && v) || b.f & 16384 ? y.v : V(y);
  };
}
function Oo(e) {
  ($e === null && Ne(`onMount`),
    We && $e.l !== null
      ? ko($e).m.push(e)
      : pr(() => {
          let t = Hi(e);
          if (typeof t == `function`) return t;
        }));
}
function ko(e) {
  var t = e.l;
  return (t.u ??= { a: [], b: [], m: [] });
}
(bn(),
  typeof window < `u` &&
    ((globalThis.__svelte ??= {}).v ??= new Set()).add(`5`));
var Ao = {
    box: [0, 0, 64, 64],
    shapes: [
      {
        rect: [12, 12, 40, 40],
        radius: 4,
        fill: `line`,
        face: !0,
        holes: `M21.9,32a4.6,4.6 0 1,0 9.2,0a4.6,4.6 0 1,0 -9.2,0zM34.2,32a3.3,3.3 0 1,0 6.6,0a3.3,3.3 0 1,0 -6.6,0z`,
      },
      { rect: [21, 5, 6, 6], fill: `storage` },
      { rect: [37, 5, 6, 6], fill: `line` },
      { rect: [21, 53, 6, 6], fill: `line` },
      { rect: [37, 53, 6, 6], fill: `compute` },
    ],
    faces: {
      idle: `M21.9,32a4.6,4.6 0 1,0 9.2,0a4.6,4.6 0 1,0 -9.2,0zM34.2,32a3.3,3.3 0 1,0 6.6,0a3.3,3.3 0 1,0 -6.6,0z`,
      measure: `M30.4,32a4.6,4.6 0 1,0 9.2,0a4.6,4.6 0 1,0 -9.2,0zM42.7,32a3.3,3.3 0 1,0 6.6,0a3.3,3.3 0 1,0 -6.6,0z`,
      load: `M25.9,32a4.6,4.6 0 1,0 9.2,0a4.6,4.6 0 1,0 -9.2,0zM38.2,32a3.3,3.3 0 1,0 6.6,0a3.3,3.3 0 1,0 -6.6,0z`,
      read: `M21.9,43.5a4.6,4.6 0 1,0 9.2,0a4.6,4.6 0 1,0 -9.2,0zM34.2,43.5a3.3,3.3 0 1,0 6.6,0a3.3,3.3 0 1,0 -6.6,0z`,
      write: `M29.9,43a4.6,4.6 0 1,0 9.2,0a4.6,4.6 0 1,0 -9.2,0zM42.2,43a3.3,3.3 0 1,0 6.6,0a3.3,3.3 0 1,0 -6.6,0z`,
      ask: `M17.6,31a6.4,6.4 0 1,0 12.8,0a6.4,6.4 0 1,0 -12.8,0zM36.5,30.5h6a1.5,1.5 0 0,1 1.5,1.5v0a1.5,1.5 0 0,1 -1.5,1.5h-6a1.5,1.5 0 0,1 -1.5,-1.5v0a1.5,1.5 0 0,1 1.5,-1.5z`,
      glad: `M15.3,33.74A9.18,9.18 0 0,1 31.7,33.74A1.9,1.9 0 0,1 28.3,35.46A5.38,5.38 0 0,0 18.7,35.46A1.9,1.9 0 0,1 15.3,33.74zM33.8,32.94A7.5,7.5 0 0,1 47.2,32.94A1.9,1.9 0 0,1 43.8,34.66A3.7,3.7 0 0,0 37.2,34.66A1.9,1.9 0 0,1 33.8,32.94z`,
      alert: `M15.8,31a7.2,7.2 0 1,0 14.4,0a7.2,7.2 0 1,0 -14.4,0zM33.8,31a7.2,7.2 0 1,0 14.4,0a7.2,7.2 0 1,0 -14.4,0z`,
      sleep: `M15.3,32.26A9.18,9.18 0 0,0 31.7,32.26A1.9,1.9 0 0,0 28.3,30.54A5.38,5.38 0 0,1 18.7,30.54A1.9,1.9 0 0,0 15.3,32.26zM33.8,33.06A7.5,7.5 0 0,0 47.2,33.06A1.9,1.9 0 0,0 43.8,31.34A3.7,3.7 0 0,1 37.2,31.34A1.9,1.9 0 0,0 33.8,33.06z`,
      blink: `M23.2,30.7h6.6a1.3,1.3 0 0,1 1.3,1.3v0a1.3,1.3 0 0,1 -1.3,1.3h-6.6a1.3,1.3 0 0,1 -1.3,-1.3v0a1.3,1.3 0 0,1 1.3,-1.3zM35.5,30.7h4a1.3,1.3 0 0,1 1.3,1.3v0a1.3,1.3 0 0,1 -1.3,1.3h-4a1.3,1.3 0 0,1 -1.3,-1.3v0a1.3,1.3 0 0,1 1.3,-1.3z`,
    },
    working: [`measure`, `load`, `read`, `write`],
    motion: { holdMs: 1e3, blinkMs: 120, gladMs: 2e3 },
    small: null,
  },
  jo = { name: `bigmoe`, tag: `` },
  Mo = da(`<line></line>`),
  No = da(`<circle></circle>`),
  Po = da(`<path fill-rule="evenodd"></path>`),
  Fo = da(`<rect></rect>`),
  Io = da(`<svg class="logo svelte-tssf2h" aria-hidden="true"></svg>`);
function Lo(e, t) {
  j(t, !0);
  let n = Do(t, `size`, 3, 24),
    r = (e) => (e ? `var(--logo-${e})` : `none`),
    i = Ao.box.join(` `),
    a = Ao.small,
    o = N(() => (a && n() < a.below ? a.shapes : Ao.shapes));
  function s(e, t, n, r, i) {
    return i
      ? `M${e + i},${t}h${n - 2 * i}a${i},${i} 0 0,1 ${i},${i}v${r - 2 * i}a${i},${i} 0 0,1 ${-i},${i}h${2 * i - n}a${i},${i} 0 0,1 ${-i},${-i}v${2 * i - r}a${i},${i} 0 0,1 ${i},${-i}z`
      : `M${e},${t}h${n}v${r}h${-n}z`;
  }
  function c(e) {
    let [n, r, i, a] = e.rect;
    return (
      s(n, r, i, a, e.radius ?? 0) +
      (e.face && t.face ? Ao.faces[t.face] : e.holes)
    );
  }
  var l = Io();
  (q(
    l,
    21,
    () => V(o),
    Na,
    (e, t) => {
      var n = pa(),
        i = L(n),
        a = (e) => {
          var n = Mo();
          (B(
            (e) => {
              (Y(n, `x1`, V(t).line[0]),
                Y(n, `y1`, V(t).line[1]),
                Y(n, `x2`, V(t).line[2]),
                Y(n, `y2`, V(t).line[3]),
                Y(n, `stroke`, e),
                Y(n, `stroke-width`, V(t).width),
                Y(n, `stroke-linecap`, V(t).cap ?? `butt`));
            },
            [() => r(V(t).stroke)],
          ),
            W(e, n));
        },
        o = (e) => {
          var n = No();
          (B(
            (e, r) => {
              (Y(n, `cx`, V(t).circle[0]),
                Y(n, `cy`, V(t).circle[1]),
                Y(n, `r`, V(t).circle[2]),
                Y(n, `fill`, e),
                Y(n, `stroke`, r),
                Y(n, `stroke-width`, V(t).width ?? 0));
            },
            [() => r(V(t).fill), () => r(V(t).stroke)],
          ),
            W(e, n));
        },
        s = (e) => {
          var n = Po();
          (B(
            (e, r, i) => {
              (Y(n, `d`, e),
                Y(n, `fill`, r),
                Y(n, `stroke`, i),
                Y(n, `stroke-width`, V(t).width ?? 0));
            },
            [() => c(V(t)), () => r(V(t).fill), () => r(V(t).stroke)],
          ),
            W(e, n));
        },
        l = (e) => {
          var n = Fo();
          (B(
            (e, r) => {
              (Y(n, `x`, V(t).rect[0]),
                Y(n, `y`, V(t).rect[1]),
                Y(n, `width`, V(t).rect[2]),
                Y(n, `height`, V(t).rect[3]),
                Y(n, `rx`, V(t).radius ?? 0),
                Y(n, `fill`, e),
                Y(n, `stroke`, r),
                Y(n, `stroke-width`, V(t).width ?? 0));
            },
            [() => r(V(t).fill), () => r(V(t).stroke)],
          ),
            W(e, n));
        };
      (K(i, (e) => {
        `line` in V(t)
          ? e(a)
          : `circle` in V(t)
            ? e(o, 1)
            : V(t).holes
              ? e(s, 2)
              : e(l, -1);
      }),
        W(e, n));
    },
  ),
    A(l),
    B(() => {
      (Y(l, `viewBox`, i), Y(l, `width`, n()), Y(l, `height`, n()));
    }),
    W(e, l),
    M());
}
var Ro = {
    plus: [`M12 5v14`, `M5 12h14`],
    image: [
      `M4.5 5.5h15a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1v-11a1 1 0 0 1 1-1z`,
      `M4 16l5-5 4 4 3-3 4.5 4.5`,
      `M15.5 9.5a1 1 0 1 0 0-2 1 1 0 0 0 0 2z`,
    ],
    search: [`M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14z`, `M20 20l-4-4`],
    chat: [
      `M5 5h14a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H10l-4 3v-3H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z`,
    ],
    folder: [
      `M3.5 7a1.5 1.5 0 0 1 1.5-1.5h4l2 2h8A1.5 1.5 0 0 1 20.5 9v8a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 17z`,
    ],
    clock: [
      `M12 20.5a8.5 8.5 0 1 0 0-17 8.5 8.5 0 0 0 0 17z`,
      `M12 7.5V12l3 2`,
    ],
    box: [
      `M12 3.5l7.5 4.25v8.5L12 20.5l-7.5-4.25v-8.5z`,
      `M4.5 7.75L12 12l7.5-4.25`,
      `M12 12v8.5`,
    ],
    gauge: [`M4 16a8 8 0 1 1 16 0`, `M12 16l3.5-5`, `M4 16h2`, `M18 16h2`],
    spark: [
      `M12 3.5l1.8 5.2 5.2 1.8-5.2 1.8L12 17.5l-1.8-5.2L5 10.5l5.2-1.8z`,
      `M18.5 16.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z`,
    ],
    activity: [`M3.5 12h4l2.5-6 4 12 2.5-6h4`],
    gear: [
      `M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z`,
      `M19 12a7 7 0 0 0-.1-1.2l2-1.5-2-3.4-2.3.9a7 7 0 0 0-2.1-1.2L14 3.2h-4l-.5 2.4a7 7 0 0 0-2.1 1.2l-2.3-.9-2 3.4 2 1.5A7 7 0 0 0 5 12c0 .4 0 .8.1 1.2l-2 1.5 2 3.4 2.3-.9c.6.5 1.3.9 2.1 1.2l.5 2.4h4l.5-2.4c.8-.3 1.5-.7 2.1-1.2l2.3.9 2-3.4-2-1.5c.1-.4.1-.8.1-1.2z`,
    ],
    plug: [
      `M9 3.5v4`,
      `M15 3.5v4`,
      `M7 7.5h10v3a5 5 0 0 1-10 0z`,
      `M12 15.5v5`,
    ],
    sidebar: [
      `M4.5 4.5h15a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1v-13a1 1 0 0 1 1-1z`,
      `M9.5 4.5v15`,
    ],
    menu: [`M4 7h16`, `M4 12h16`, `M4 17h16`],
    close: [`M6 6l12 12`, `M18 6L6 18`],
    refresh: [`M19.5 12a7.5 7.5 0 1 1-2.2-5.3`, `M19.5 4.5v4h-4`],
    expand: [
      `M14 4.5h5.5V10`,
      `M10 19.5H4.5V14`,
      `M19.5 4.5L13.5 10.5`,
      `M4.5 19.5l6-6`,
    ],
    copy: [
      `M9 9h9.5a1 1 0 0 1 1 1v9.5a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V10a1 1 0 0 1 1-1z`,
      `M5.5 15H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v.5`,
    ],
    check: [`M5 12.5l4.5 4.5L19 7.5`],
    edit: [
      `M4.5 19.5l1-4L15.8 5.2a1.8 1.8 0 0 1 2.5 0l.5.5a1.8 1.8 0 0 1 0 2.5L8.5 18.5z`,
      `M13.5 7.5l3 3`,
    ],
    stop: [`M7.5 7.5h9v9h-9z`],
    send: [`M12 19V5`, `M6 11l6-6 6 6`],
    chevronDown: [`M6 9l6 6 6-6`],
    chevronRight: [`M9 6l6 6-6 6`],
    chevronLeft: [`M15 6l-6 6 6 6`],
    file: [
      `M6.5 3.5h7l4 4v12a1 1 0 0 1-1 1h-10a1 1 0 0 1-1-1v-15a1 1 0 0 1 1-1z`,
      `M13.5 3.5v4h4`,
    ],
    terminal: [
      `M4.5 5h15a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z`,
      `M7.5 9.5l3 2.5-3 2.5`,
      `M12.5 15h4`,
    ],
    globe: [
      `M12 20.5a8.5 8.5 0 1 0 0-17 8.5 8.5 0 0 0 0 17z`,
      `M3.5 12h17`,
      `M12 3.5c2.5 2.5 3.5 5.5 3.5 8.5s-1 6-3.5 8.5c-2.5-2.5-3.5-5.5-3.5-8.5s1-6 3.5-8.5z`,
    ],
    alert: [`M12 4l8.5 15h-17z`, `M12 10v4`, `M12 16.8v.2`],
    info: [
      `M12 20.5a8.5 8.5 0 1 0 0-17 8.5 8.5 0 0 0 0 17z`,
      `M12 11v5`,
      `M12 8v.2`,
    ],
    trash: [
      `M5 7h14`,
      `M9.5 7V5h5v2`,
      `M6.5 7l1 12.5h9l1-12.5`,
      `M10.5 10.5v6`,
      `M13.5 10.5v6`,
    ],
    external: [
      `M14 4.5h5.5V10`,
      `M19.5 4.5L11 13`,
      `M17 13.5v5a1 1 0 0 1-1 1H5.5a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1h5`,
    ],
    download: [`M12 4v11`, `M7.5 10.5L12 15l4.5-4.5`, `M5 19.5h14`],
    play: [`M8 5.5v13l10.5-6.5z`],
    brain: [
      `M9 4.5a3 3 0 0 0-3 3 3 3 0 0 0-1.5 5.5A3 3 0 0 0 7 18a2.5 2.5 0 0 0 5 .5V6.5a2 2 0 0 0-3-2z`,
      `M15 4.5a3 3 0 0 1 3 3 3 3 0 0 1 1.5 5.5A3 3 0 0 1 17 18a2.5 2.5 0 0 1-5 .5`,
    ],
    shield: [`M12 3.5l7 2.5v5.5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z`],
    lock: [`M7 10.5V8a5 5 0 0 1 10 0v2.5`, `M5.5 10.5h13v9h-13z`],
    eye: [
      `M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z`,
      `M12 14.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z`,
    ],
    more: [`M6 12h.01`, `M12 12h.01`, `M18 12h.01`],
    chip: [
      `M7 7h10v10H7z`,
      `M9.5 3.5V7`,
      `M14.5 3.5V7`,
      `M9.5 17v3.5`,
      `M14.5 17v3.5`,
      `M3.5 9.5H7`,
      `M3.5 14.5H7`,
      `M17 9.5h3.5`,
      `M17 14.5h3.5`,
    ],
    sun: [
      `M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z`,
      `M12 2.5v2`,
      `M12 19.5v2`,
      `M2.5 12h2`,
      `M19.5 12h2`,
      `M5.3 5.3l1.4 1.4`,
      `M17.3 17.3l1.4 1.4`,
      `M5.3 18.7l1.4-1.4`,
      `M17.3 6.7l1.4-1.4`,
    ],
    moon: [`M19.5 14.5A8 8 0 0 1 9.5 4.5a8 8 0 1 0 10 10z`],
    key: [
      `M8.5 15.5a4 4 0 1 0 0-8 4 4 0 0 0 0 8z`,
      `M12 11.5h8.5`,
      `M17.5 11.5v3`,
      `M20 11.5v2`,
    ],
    upload: [`M12 15V4`, `M7.5 8.5L12 4l4.5 4.5`, `M5 19.5h14`],
  },
  zo = da(`<path></path>`),
  Bo = da(
    `<svg class="icon svelte-13so817" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" focusable="false"></svg>`,
  );
function X(e, t) {
  let n = Do(t, `size`, 3, 18),
    r = Do(t, `label`, 3, ``);
  var i = Bo();
  (q(
    i,
    20,
    () => Ro[t.name],
    (e) => e,
    (e, t) => {
      var n = zo();
      (B(() => Y(n, `d`, t)), W(e, n));
    },
  ),
    A(i),
    B(() => {
      (Y(i, `width`, n()),
        Y(i, `height`, n()),
        Y(i, `role`, r() ? `img` : void 0),
        Y(i, `aria-label`, r() || void 0),
        Y(i, `aria-hidden`, r() ? void 0 : `true`));
    }),
    W(e, i));
}
function Vo() {
  return {
    async: !1,
    breaks: !1,
    extensions: null,
    gfm: !0,
    hooks: null,
    pedantic: !1,
    renderer: null,
    silent: !1,
    tokenizer: null,
    walkTokens: null,
  };
}
var Ho = Vo();
function Uo(e) {
  Ho = e;
}
var Wo = { exec: () => null };
function Go(e) {
  let t = [];
  return (n) => {
    let r = Math.max(0, Math.min(3, n - 1)),
      i = t[r];
    return (i || ((i = e(r)), (t[r] = i)), i);
  };
}
function Ko(e, t = ``) {
  let n = typeof e == `string` ? e : e.source,
    r = {
      replace: (e, t) => {
        let i = typeof t == `string` ? t : t.source;
        return ((i = i.replace(Yo.caret, `$1`)), (n = n.replace(e, i)), r);
      },
      getRegex: () => new RegExp(n, t),
    };
  return r;
}
var qo = ((e = ``) => {
    try {
      return !!RegExp(`(?<=1)(?<!1)` + e);
    } catch {
      return !1;
    }
  })(),
  Jo = `^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)`,
  Yo = {
    codeRemoveIndent: /^(?: {0,3}\t| {1,4})/gm,
    listInterruptsParagraph: /^ {0,3}(?:[*+-]|1[.)])[ \t]+[^ \t\n]/,
    outputLinkReplace: /\\([\[\]])/g,
    indentCodeCompensation: /^(\s+)(?:```)/,
    beginningSpace: /^\s+/,
    endingHash: /#$/,
    startingSpaceChar: /^ /,
    endingSpaceChar: / $/,
    endingSpaceTabChar: /[ \t]$/,
    nonSpaceChar: /[^ ]/,
    newLineCharGlobal: /\n/g,
    tabCharGlobal: /\t/g,
    leadingSpaceTab: /^[ \t]+/,
    multipleSpaceGlobal: /\s+/g,
    blankLine: /^[ \t]*$/,
    doubleBlankLine: /\n[ \t]*\n[ \t]*$/,
    textIndentedContinuation: /^(?:\n(?: {4}| {0,3}\t)[ \t]*[^ \t\n][^\n]*)+/,
    blockquoteStart: /^ {0,3}>/,
    blockquoteSetextReplace: /\n {0,3}((?:=+|-+)[ \t]*)(?=\n|$)/g,
    blockquoteSetextReplace2: /^ {0,3}>[ \t]?/gm,
    blockquoteMarkerWhitespace: /^( {0,3}>)(\t[ \t]*)/gm,
    blockquoteFenceOpen: /^ {0,3}(`{3,}(?=[^`]*$)|~{3,})/,
    blockquoteFenceClose: /^ {0,3}(`{3,}|~{3,})[ \t]*$/,
    blockquoteListItemStart: /^ {0,3}(?:[*+-]|\d{1,9}[.)])(?:[ \t]|$)/,
    nestedBlockMarker: /^ {0,3}(?:(?:[*+-]|\d{1,9}[.)])(?: |$)|> ?)/,
    listReplaceNesting: /^ {1,4}(?=( {4})*[^ ])/g,
    listIsTask: /^\[[ xX]\][ \t]+\S/,
    listReplaceTask: /^\[[ xX]\][ \t]+/,
    listTaskCheckbox: /\[[ xX]\]/,
    anyLine: /\n.*\n/,
    hrefBrackets: /^<(.*)>$/,
    tableHeader: RegExp(Jo + `(?:\\n|$)`),
    tableDelimiter: /[:|]/,
    tableAlignChars: /^\||\| *$/g,
    tableRowBlankLine: /\n[ \t]*$/,
    tableAlignRight: /^ *-+: *$/,
    tableAlignCenter: /^ *:-+: *$/,
    tableAlignLeft: /^ *:-+ *$/,
    startATag: /^<a /i,
    endATag: /^<\/a>/i,
    startPreScriptTag: /^<(pre|code|kbd|script)(\s|>)/i,
    endPreScriptTag: /^<\/(pre|code|kbd|script)(\s|>)/i,
    startAngleBracket: /^</,
    endAngleBracket: />$/,
    pedanticHrefTitle: /^([^'"]*[^\s])\s+(['"])(.*)\2/,
    unicodeAlphaNumeric: /[\p{L}\p{N}]/u,
    numericCharacterReference: /&#(?:(\d{1,7})|[Xx]([A-Fa-f0-9]{1,6}));/,
    numericCharacterReferenceOrAmpersand:
      /&#(?:(\d{1,7})|[Xx]([A-Fa-f0-9]{1,6}));|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,
    escapeTest: /[&<>"']/,
    escapeReplace: /[&<>"']/g,
    escapeTestNoEncode: /[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/,
    escapeReplaceNoEncode: /[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,
    caret: /(^|[^\[])\^/g,
    percentDecode: /%25/g,
    findPipe: /\|/g,
    splitPipe: / \|/,
    slashPipe: /\\\|/g,
    carriageReturn: /\r\n|\r/g,
    spaceLine: /^ +$/gm,
    notSpaceStart: /^\S*/,
    endingNewline: /\n$/,
    listItemRegex: (e) => RegExp(`^( {0,3}${e})((?:[	 ][^\\n]*)?(?:\\n|$))`),
    nextBulletRegex: Go((e) =>
      RegExp(`^ {0,${e}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`),
    ),
    hrRegex: Go((e) =>
      RegExp(
        `^ {0,${e}}((?:-[ 	]*){3,}|(?:_[ 	]*){3,}|(?:\\*[ 	]*){3,})(?:\\n+|$)`,
      ),
    ),
    fencesBeginRegex: Go((e) => RegExp(`^ {0,${e}}(?:\`\`\`|~~~)`)),
    headingBeginRegex: Go((e) => RegExp(`^ {0,${e}}#{1,6}(?:\\s|$)`)),
    pedanticHeadingBeginRegex: Go((e) => RegExp(`^ {0,${e}}#`)),
    htmlBeginRegex: Go((e) =>
      RegExp(
        `^ {0,${e}}(?:</?(?:${ns})(?:[ \\t]+|$|/?>)|<(?:(?:script|pre|style|textarea)(?:[\\s>]|$)|!--)|<\\?|<![A-Za-z]|<!\\[CDATA\\[)`,
        `i`,
      ),
    ),
    blockquoteBeginRegex: Go((e) => RegExp(`^ {0,${e}}>`)),
    nestedContainerMarkers:
      /^(?: {0,3}(?:(?:[*+-]|\d{1,9}[.)])[ \t]+|>[ \t]?))+/,
  },
  Xo = /^(?:[ \t]*(?:\n|$))+/,
  Zo = /^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/,
  Qo =
    /^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}(?:(?=`)\1`*|(?=~)\1~*)[ \t]*(?=\n|$)|$)/,
  $o = /^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/,
  es = /^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/,
  ts = / {0,3}(?:[*+-]|\d{1,9}[.)])/,
  ns = `address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul`,
  rs = Ko(
    ` {0,3}(?:</?(?:tag)(?:[ \\t]+|\\n|/?>)|<(?:(?:script|pre|style|textarea)(?:[\\s>]|$)|!--)|<\\?|<![A-Za-z]|<!\\[CDATA\\[)`,
  )
    .replace(`tag`, ns)
    .getRegex(),
  is =
    /^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?!\s*?\n|bull |fences|blockquote|heading|hr|html|table))+?)\n {0,3}(=+|-+)[ \t]*(?:\n+|$)/,
  as = Ko(is)
    .replace(/bull/g, ts)
    .replace(/blockCode/g, /(?: {4}| {0,3}\t)/)
    .replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/)
    .replace(/blockquote/g, / {0,3}>/)
    .replace(/heading/g, / {0,3}#{1,6}(?:\s|$)/)
    .replace(
      /hr/g,
      / {0,3}(?:(?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/,
    )
    .replace(/\|table/g, ``)
    .replace(/html/g, rs)
    .getRegex(),
  os = Ko(is)
    .replace(/bull/g, ts)
    .replace(/blockCode/g, /(?: {4}| {0,3}\t)/)
    .replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/)
    .replace(/blockquote/g, / {0,3}>/)
    .replace(/heading/g, / {0,3}#{1,6}(?:\s|$)/)
    .replace(
      /hr/g,
      / {0,3}(?:(?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/,
    )
    .replace(/table/g, / {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/)
    .replace(/html/g, rs)
    .getRegex(),
  ss =
    /^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table|[ \t]+\n)[^\n]+)*)/,
  cs = /^[^\n]+/,
  ls = /(?!\s*\])(?:\\[\s\S]|[^\[\]\\\n]|\n(?![ \t]*\n))+/,
  us = Ko(
    /^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<(?:\\.|[^\n<>\\])*>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/,
  )
    .replace(`label`, ls)
    .replace(
      `title`,
      /(?:"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\\n]|\n(?!\n))*'|\((?:\\[\s\S]|[^()\\])*\))/,
    )
    .getRegex(),
  ds = Ko(/^(bull)([ \t][^\n]*?)?(?:\n|$)/)
    .replace(/bull/g, ts)
    .getRegex(),
  fs = /<!--(?:-?>|[\s\S]*?(?:-->|$))/,
  ps = Ko(
    `^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n*|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>[^\\n]*\\n*|$)|<![A-Z][\\s\\S]*?(?:>[^\\n]*\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>[^\\n]*\\n*|$)|</?(tag)(?:[ \\t]+|\\n|/?>|$)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!(?:script|pre|style|textarea)(?![a-z0-9-]))([a-z][a-z0-9-]*)(?:attribute)*?[ \\t]*/?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</[a-z][a-z0-9-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))`,
    `i`,
  )
    .replace(`comment`, fs)
    .replace(`tag`, ns)
    .replace(
      `attribute`,
      /[ \t]+[a-zA-Z:_][\w.:-]*(?:[ \t]*=[ \t]*"[^"\n]*"|[ \t]*=[ \t]*'[^'\n]*'|[ \t]*=[ \t]*[^\s"'=<>`]+)?/,
    )
    .getRegex(),
  ms = (e) =>
    Ko(ss)
      .replace(`hr`, $o)
      .replace(`heading`, ` {0,3}#{1,6}(?:\\s|$)`)
      .replace(`|lheading`, ``)
      .replace(`|table`, ``)
      .replace(`blockquote`, ` {0,3}>`)
      .replace(
        `fences`,
        " {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)",
      )
      .replace(`list`, e)
      .replace(`html`, rs)
      .getRegex(),
  hs = ms(/ {0,3}(?:[*+-]|1[.)])[ \t]+[^ \t\n]/),
  gs = ms(/ {0,3}(?:[*+-]|\d{1,9}[.)])(?:[ \t]|\n|$)/),
  _s = / {0,3}> ?(?:(?!blank)(paragraph)|[^\n]*)(?:\n|$)/,
  vs = {
    blockquote: Ko(/^(first)(?:next)*/)
      .replace(
        `first`,
        Ko(_s)
          .replace(`blank`, /[ \t]*(?:\n|$)| {4}/)
          .getRegex(),
      )
      .replace(
        `next`,
        Ko(_s)
          .replace(`blank`, /[ \t]*(?:\n|$)/)
          .getRegex(),
      )
      .replace(/paragraph/g, gs)
      .getRegex(),
    code: Zo,
    def: us,
    fences: Qo,
    heading: es,
    hr: $o,
    html: ps,
    lheading: as,
    list: ds,
    newline: Xo,
    paragraph: hs,
    table: Wo,
    text: cs,
  },
  ys = Ko(
    Jo +
      `(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)`,
  )
    .replace(`hr`, $o)
    .replace(`heading`, ` {0,3}#{1,6}(?:\\s|$)`)
    .replace(`blockquote`, ` {0,3}>`)
    .replace(`code`, `(?: {4}| {0,3}	)[^\\n]`)
    .replace(
      `fences`,
      " {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)",
    )
    .replace(`list`, ` {0,3}(?:[*+-]|1[.)])[ \\t]`)
    .replace(`html`, rs)
    .getRegex(),
  bs = {
    ...vs,
    lheading: os,
    table: ys,
    paragraph: Ko(ss)
      .replace(`hr`, $o)
      .replace(`heading`, ` {0,3}#{1,6}(?:\\s|$)`)
      .replace(`|lheading`, ``)
      .replace(`table`, Yo.tableHeader)
      .replace(`blockquote`, ` {0,3}>`)
      .replace(
        `fences`,
        " {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)",
      )
      .replace(`list`, ` {0,3}(?:[*+-]|1[.)])[ \\t]+[^ \\t\\n]`)
      .replace(`html`, rs)
      .getRegex(),
  },
  xs = {
    ...vs,
    html: Ko(
      `^ *(?:comment(?: *\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1>(?: *\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?>(?: *\\n{2,}|\\s*$))`,
    )
      .replace(`comment`, fs)
      .replace(
        /tag/g,
        `(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b`,
      )
      .getRegex(),
    def: /^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,
    heading: /^(#{1,6})(.*)(?:\n+|$)/,
    fences: Wo,
    lheading: /^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,
    paragraph: Ko(ss)
      .replace(`hr`, $o)
      .replace(
        `heading`,
        ` *#{1,6} *[^
]`,
      )
      .replace(`|table`, ``)
      .replace(`blockquote`, ` {0,3}>`)
      .replace(`|fences`, ``)
      .replace(`|list`, ``)
      .replace(`|html`, ``)
      .replace(`|tag`, ``)
      .replace(`lheading`, as)
      .getRegex(),
  },
  Ss = /^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/,
  Cs = /^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/,
  ws = /^( {2,}|\\)\n(?!\s*$)[ \t]*/,
  Ts =
    /^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/,
  Es = /[\p{P}\p{S}]/u,
  Ds = /[\s\p{P}\p{S}]/u,
  Os = /[^\s\p{P}\p{S}]/u,
  ks = Ko(/^((?![*_])punctSpace)/, `u`)
    .replace(/punctSpace/g, Ds)
    .getRegex(),
  As = /[\p{Pi}\p{Ps}"']/u,
  js = /(?!~)[\p{P}\p{S}]/u,
  Ms = /(?!~)[\s\p{P}\p{S}]/u,
  Ns = /(?:[^\s\p{P}\p{S}]|~)/u,
  Ps = Ko(/link|precode-code|html/, `g`)
    .replace(
      `link`,
      /\[(?:[^\[\]`]|(?<a>`+)[^`]+\k<a>(?!`))*?\]\((?:\\[\s\S]|[^\\\(\)]|\((?:\\[\s\S]|[^\\\(\)])*\))*\)/,
    )
    .replace(`precode-`, qo ? "(?<!`)()" : "(^^|[^`])")
    .replace(`code`, /(?<b>`+)[^`]+\k<b>(?!`)/)
    .replace(`html`, /<(?! )[^<>]*?>/)
    .getRegex(),
  Fs = /^(?:\*+(?:((?!\*)punct)|([^\s*]))?)|^_+(?:((?!_)punct)|([^\s_]))?/,
  Is = Ko(Fs, `u`).replace(/punct/g, Es).getRegex(),
  Ls = Ko(Fs, `u`).replace(/punct/g, js).getRegex(),
  Rs = Ko(
    /^(?:\*+(?:((?!\*)(?!openQuote)punct)|([^\s*]))?)|^_+(?:((?!_)(?!openQuote)punct)|([^\s_]))?/,
    `u`,
  )
    .replace(/openQuote/g, As)
    .replace(/punct/g, Es)
    .getRegex(),
  zs = `^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)`,
  Bs = Ko(zs, `gu`)
    .replace(/notPunctSpace/g, Os)
    .replace(/punctSpace/g, Ds)
    .replace(/punct/g, Es)
    .getRegex(),
  Vs = Ko(zs, `gu`)
    .replace(/notPunctSpace/g, Ns)
    .replace(/punctSpace/g, Ms)
    .replace(/punct/g, js)
    .getRegex(),
  Hs = Ko(
    `^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)[\\s](\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|(?:(?!\\*)punct|notPunctSpace)(\\*+)(?!\\*)(?=notPunctSpace)`,
    `gu`,
  )
    .replace(/notPunctSpace/g, Os)
    .replace(/punctSpace/g, Ds)
    .replace(/punct/g, Es)
    .getRegex(),
  Us = Ko(
    `^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)`,
    `gu`,
  )
    .replace(/notPunctSpace/g, Os)
    .replace(/punctSpace/g, Ds)
    .replace(/punct/g, Es)
    .getRegex(),
  Ws = Ko(
    `^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)[\\s](_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)|(?:(?!_)punct|notPunctSpace)(_+)(?!_)(?=notPunctSpace)`,
    `gu`,
  )
    .replace(/notPunctSpace/g, Os)
    .replace(/punctSpace/g, Ds)
    .replace(/punct/g, Es)
    .getRegex(),
  Gs = Ko(/^~~?(?:((?!~)punct)|[^\s~])/, `u`)
    .replace(/punct/g, Es)
    .getRegex(),
  Ks = Ko(
    `^[^~]+(?=[^~])|(?!~)punct(~~?)(?=[\\s]|$)|notPunctSpace(~~?)(?!~)(?=punctSpace|$)|(?!~)punctSpace(~~?)(?=notPunctSpace)|[\\s](~~?)(?!~)(?=punct)|(?!~)punct(~~?)(?!~)(?=punct)|notPunctSpace(~~?)(?=notPunctSpace)`,
    `gu`,
  )
    .replace(/notPunctSpace/g, Os)
    .replace(/punctSpace/g, Ds)
    .replace(/punct/g, Es)
    .getRegex(),
  qs = Ko(/\\(punct)/, `gu`)
    .replace(/punct/g, Es)
    .getRegex(),
  Js = Ko(/(`+)(?:[^`]|[^`][\s\S]*?[^`])\1(?!`)|`+|\\(punct)/, `gu`)
    .replace(/punct/g, Es)
    .getRegex(),
  Ys = Ko(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/)
    .replace(`scheme`, /[a-zA-Z][a-zA-Z0-9+.-]{1,31}/)
    .replace(
      `email`,
      /[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/,
    )
    .getRegex(),
  Xs = Ko(fs).replace(`(?:-->|$)`, `-->`).getRegex(),
  Zs = Ko(
    `^comment|^</[a-zA-Z][a-zA-Z0-9-]*\\s*>|^<[a-zA-Z][a-zA-Z0-9-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>`,
  )
    .replace(`comment`, Xs)
    .replace(
      `attribute`,
      /\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/,
    )
    .getRegex(),
  Qs = /\[(?:\\[\s\S]|[^\[\]\\])*\]/,
  $s = Ko(
    /(?:\[(?:brackets|\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\])|[^\[\]\\`])*?/,
  )
    .replace(`brackets`, Qs)
    .getRegex(),
  ec = /\\[^ \t\n\x00-\x1f]|\\(?=[ \t\n])|[^ \t\n\x00-\x1f\\()]/,
  tc = Ko(/\((?:char)*\)/)
    .replace(`char`, ec)
    .getRegex(),
  nc = Ko(/\((?:char|p1)*\)/)
    .replace(`char`, ec)
    .replace(`p1`, tc)
    .getRegex(),
  rc = Ko(/\((?:char|p2)*\)/)
    .replace(`char`, ec)
    .replace(`p2`, nc)
    .getRegex(),
  ic = Ko(/(?!<)(?:char|p3)+/)
    .replace(`char`, ec)
    .replace(`p3`, rc)
    .getRegex(),
  ac = Ko(
    /^!?\[(label)\]\([ \t\n]*(href)(?:(?:[ \t]+(?:\n[ \t]*)?|\n[ \t]*)(title))?[ \t\n]*\)/,
  )
    .replace(`label`, $s)
    .replace(
      `href`,
      Ko(/<(?:\\.|[^\n<>\\])*>|bareHref|(?=\))/)
        .replace(`bareHref`, ic)
        .getRegex(),
    )
    .replace(
      `title`,
      /"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'|\((?:\\[\s\S]|[^)\\])*\)/,
    )
    .getRegex(),
  oc = Ko(/^!?\[(label)\]\[(ref)\]/)
    .replace(`label`, $s)
    .replace(`ref`, ls)
    .getRegex(),
  sc = Ko(/^!?\[(ref)\](?:\[\])?/)
    .replace(`ref`, ls)
    .getRegex(),
  cc = /(?!\s*\])(?:\\[\s\S]|[^\[\]\\]){1,999}/,
  lc = Ko(
    /(?:[^\[\]\\`]*(?:\[(?:brackets|\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\]))){0,999}?[^\[\]\\`]*?/,
  )
    .replace(`brackets`, Qs)
    .getRegex(),
  uc = Ko(`reflink|nolink(?!\\()`, `g`)
    .replace(
      `reflink`,
      Ko(/^!?\[(label)\]\[(ref)\]/)
        .replace(`label`, lc)
        .replace(`ref`, cc)
        .getRegex(),
    )
    .replace(
      `nolink`,
      Ko(/^!?\[(ref)\](?:\[\])?/)
        .replace(`ref`, cc)
        .getRegex(),
    )
    .getRegex(),
  dc = /[hH][tT][tT][pP][sS]?|[fF][tT][pP]/,
  fc = Ko(/(?:mailto:email|xmpp:email(?:\/[A-Za-z0-9@.]+)?)/)
    .replace(
      /email/g,
      /[A-Za-z0-9._+-]+@[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![\w-])/,
    )
    .getRegex(),
  pc = {
    _backpedal: Wo,
    anyPunctuation: qs,
    anyPunctuationOutsideCode: Js,
    autolink: Ys,
    blockSkip: Ps,
    br: ws,
    code: Cs,
    del: Wo,
    delLDelim: Wo,
    delRDelim: Wo,
    emStrongLDelim: Is,
    emStrongRDelimAst: Bs,
    emStrongRDelimUnd: Us,
    escape: Ss,
    link: ac,
    nolink: sc,
    punctuation: ks,
    reflink: oc,
    reflinkSearch: uc,
    tag: Zs,
    text: Ts,
    url: Wo,
  },
  mc = {
    ...pc,
    emStrongLDelim: Rs,
    emStrongRDelimAst: Hs,
    emStrongRDelimUnd: Ws,
    link: Ko(/^!?\[(label)\]\((.*?)\)/)
      .replace(`label`, $s)
      .getRegex(),
    reflink: Ko(/^!?\[(label)\]\s*\[([^\]]*)\]/)
      .replace(`label`, $s)
      .getRegex(),
  },
  hc = {
    ...pc,
    emStrongRDelimAst: Vs,
    emStrongLDelim: Ls,
    delLDelim: Gs,
    delRDelim: Ks,
    url: Ko(
      /^emailProtocol|^((?:protocol):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/,
    )
      .replace(`emailProtocol`, fc)
      .replace(`protocol`, dc)
      .replace(
        `email`,
        /[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![\w-])/,
      )
      .getRegex(),
    _backpedal:
      /(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,
    del: /^(~~?)(?=[^\s~])((?:\\[\s\S]|[^\\])*?(?:\\[\s\S]|[^\s~\\]))\1(?=[^~]|$)/,
    text: Ko(
      /^(?:[A-Za-z0-9.+-]+(?=@)|[^a-zA-Z0-9](?=emailProtocol)|(`+|~+|[^`~])(?:(?=[`~])|(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|protocol:\/\/|wwwStart|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9](?=emailProtocol)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@))))/,
    )
      .replace(`protocol`, dc)
      .replace(/emailProtocol/g, /(?:mailto|xmpp):/)
      .replace(`wwwStart`, qo ? `(?<![^\\s*_~(])www\\.` : `www\\.`)
      .getRegex(),
  },
  gc = {
    ...hc,
    br: Ko(ws).replace(`{2,}`, `*`).getRegex(),
    text: Ko(hc.text)
      .replace(`\\b_`, `\\b_| {2,}\\n`)
      .replace(/\{2,\}/g, `*`)
      .getRegex(),
  },
  _c = { normal: vs, gfm: bs, pedantic: xs },
  vc = { normal: pc, gfm: hc, breaks: gc, pedantic: mc },
  yc = { "&": `&amp;`, "<": `&lt;`, ">": `&gt;`, '"': `&quot;`, "'": `&#39;` },
  bc = (e) => yc[e];
function xc(e, t) {
  if (t) {
    if (Yo.escapeTest.test(e)) return e.replace(Yo.escapeReplace, bc);
  } else if (Yo.escapeTestNoEncode.test(e))
    return e.replace(Yo.escapeReplaceNoEncode, bc);
  return e;
}
function Sc(e) {
  return Yo.numericCharacterReference.test(e)
    ? e.replace(Yo.numericCharacterReferenceOrAmpersand, (e, t, n) => {
        if (t === void 0 && n === void 0) return `&amp;`;
        let r = t === void 0 ? Number.parseInt(n, 16) : Number.parseInt(t, 10);
        return r === 0 || r > 1114111 || (r >= 55296 && r <= 57343)
          ? `�`
          : r === 38
            ? `&amp;`
            : String.fromCodePoint(r);
      })
    : e;
}
function Cc(e) {
  try {
    e = encodeURI(e).replace(Yo.percentDecode, `%`);
  } catch {
    return null;
  }
  return e;
}
function wc(e, t) {
  let n = e
      .replace(Yo.findPipe, (e, t, n) => {
        let r = !1,
          i = t;
        for (; --i >= 0 && n[i] === `\\`; ) r = !r;
        return r ? `|` : ` |`;
      })
      .split(Yo.splitPipe),
    r = 0;
  if (
    (n[0].trim() || n.shift(), n.length > 0 && !n.at(-1)?.trim() && n.pop(), t)
  ) {
    if (n.length > t) n.splice(t);
    else for (; n.length < t; ) n.push(``);
  }
  for (; r < n.length; r++) n[r] = n[r].trim().replace(Yo.slashPipe, `|`);
  return n;
}
function Tc(e, t, n) {
  let r = e.length;
  if (r === 0) return ``;
  let i = 0;
  for (; i < r; ) {
    let a = e.charAt(r - i - 1);
    if (a === t && !n) i++;
    else if (a !== t && n) i++;
    else break;
  }
  return e.slice(0, r - i);
}
function Ec(e) {
  let t = e.split(`
`),
    n = t.length - 1;
  for (; n >= 0 && Yo.blankLine.test(t[n]); ) n--;
  return t.length - n <= 2
    ? e
    : t.slice(0, n + 1).join(`
`);
}
function Dc(e) {
  return e
    .trim()
    .replace(Yo.multipleSpaceGlobal, ` `)
    .toLowerCase()
    .toUpperCase()
    .toLowerCase();
}
function Oc(e, t) {
  if (e.indexOf(t[0]) === -1 && e.indexOf(t[1]) === -1) return -1;
  let n = 0;
  for (let r = 0; r < e.length; r++)
    if (e[r] === `\\`) r++;
    else if (e[r] === t[0]) n++;
    else if (e[r] === t[1] && (n--, n < 0)) return r;
  return n > 0 ? -2 : -1;
}
var kc = new WeakMap();
function Ac(e) {
  let t = { "*": -1, _: -1 },
    n = -1,
    r = e.length;
  for (let i = 0; i < r; i++) {
    let a = e[i];
    if (a !== `*` && a !== `_` && a !== `~`) continue;
    let o =
        i === 0
          ? `
`
          : e[i - 1],
      s = i + 1;
    for (; s < r && e[s] === a; ) s++;
    (o !== ` ` &&
      o !== `	` &&
      o !==
        `
` &&
      o !== `\r` &&
      o !== `\f` &&
      (a === `~` ? (n = i) : (t[a] = i)),
      (i = s - 1));
  }
  return {
    maskedSrc: e,
    lastPossibleEmStrongCloserIndex: t,
    lastPossibleDelCloserIndex: n,
  };
}
function jc(e, t) {
  let n = Ac(t),
    r = kc.get(e);
  r ? r.push(n) : kc.set(e, [n]);
}
function Mc(e) {
  let t = kc.get(e);
  t && (t.pop(), t.length === 0 && kc.delete(e));
}
function Nc(e, t, n) {
  let r = kc.get(e)?.at(-1);
  return r && r.maskedSrc === t
    ? r.lastPossibleEmStrongCloserIndex[n]
    : Ac(t).lastPossibleEmStrongCloserIndex[n];
}
function Pc(e, t) {
  let n = kc.get(e)?.at(-1);
  return n && n.maskedSrc === t
    ? n.lastPossibleDelCloserIndex
    : Ac(t).lastPossibleDelCloserIndex;
}
function Fc(e, t = 0) {
  let n = t,
    r = ``;
  for (let t of e)
    if (t === `	`) {
      let e = 4 - (n % 4);
      ((r += ` `.repeat(e)), (n += e));
    } else ((r += t), n++);
  return r;
}
function Ic(e) {
  let t,
    n = !1;
  return e.map((e) => {
    if (n) return e;
    let {
      depth: r,
      expanded: i,
      keptIndent: a,
      content: o,
    } = Lc(e, t?.depth ?? 1 / 0);
    if ((t?.depth !== r && (t = void 0), t)) {
      let e = Yo.blockquoteFenceClose.exec(o)?.[1];
      return !e || e[0] !== t.marker[0] || e.length < t.marker.length
        ? a
        : ((t = void 0), i);
    }
    if (((n = Yo.blockquoteListItemStart.test(o)), n)) return e;
    let s = Yo.blockquoteFenceOpen.exec(o)?.[1];
    return (s && (t = { marker: s, depth: r }), i);
  }).join(`
`);
}
function Lc(e, t) {
  let n = 0,
    r = 0,
    i = 0,
    a = 0,
    o = ``;
  for (; i < t; ) {
    let t = n,
      s = r;
    for (; e[t] === ` ` || e[t] === `	`; ) ((s += Rc(e[t], s)), t++);
    if (e[t] !== `>` || s - a > 3) break;
    ((o += ` `.repeat(s - r) + `>`),
      i++,
      (n = t + 1),
      (r = s + 1),
      (a = e[n] === ` ` || e[n] === `	` ? r + 1 : r));
  }
  if (i === 0) return { depth: i, expanded: e, keptIndent: e, content: e };
  let s = ``,
    c = ``;
  for (; (e[n] === ` ` || e[n] === `	`) && r < a + 4; ) {
    let t = Rc(e[n], r);
    ((s += ` `.repeat(t)),
      (c += r < a && t > 1 ? ` `.repeat(t) : e[n]),
      (r += t),
      n++);
  }
  let l = e.slice(n);
  return {
    depth: i,
    expanded: o + s + l,
    keptIndent: o + c + l,
    content: ` `.repeat(Math.max(0, r - a)) + l,
  };
}
function Rc(e, t) {
  return e === `	` ? 4 - (t % 4) : 1;
}
function zc(e, t) {
  let n = ``;
  for (let r = 0; r < e.length; r++) {
    if (e[r] === "`") {
      let i = t.inline.code.exec(e.slice(r));
      if (i) {
        ((n += i[0]), (r += i[0].length - 1));
        continue;
      }
    }
    e[r] === `\\` && (e[r + 1] === `[` || e[r + 1] === `]`)
      ? ((n += e[r + 1]), r++)
      : (n += e[r]);
  }
  return n;
}
function Bc(e, t, n, r, i) {
  let a = t.href,
    o = t.title || null,
    s = zc(e[1], i),
    c = e[0].charAt(0) === `!`,
    l = r.state.inLink,
    u = r.state.linkEmitted,
    d = r.state.inRawBlock;
  ((r.state.inLink = !0), (r.state.linkEmitted = !1));
  let f = r.inlineTokens(s),
    p = r.state.linkEmitted;
  if (((r.state.linkEmitted = u), (r.state.inLink = l), !c)) {
    if (p) {
      r.state.inRawBlock = d;
      return;
    }
    r.state.linkEmitted = !0;
  }
  return {
    type: c ? `image` : `link`,
    raw: n,
    href: a,
    title: o,
    text: s,
    tokens: f,
  };
}
function Vc(e, t, n) {
  let r = e.match(n.other.indentCodeCompensation);
  if (r === null) return t;
  let i = r[1];
  return t
    .split(
      `
`,
    )
    .map((e) => {
      let t = e.match(n.other.beginningSpace);
      if (t === null) return e;
      let [r] = t;
      return e.slice(Math.min(r.length, i.length));
    }).join(`
`);
}
function Hc(e, t, n, r) {
  if (!t.includes(`<`)) return !1;
  for (let i = 0; i < t.length; i++) {
    if (t[i] === `\\`) {
      i++;
      continue;
    }
    if (t[i] === "`") {
      let e = r.inline.code.exec(t.slice(i));
      if (e) {
        i += e[0].length - 1;
        continue;
      }
    }
    if (t[i] !== `<`) continue;
    let a = e.slice(n + i),
      o = r.inline.tag.exec(a) || r.inline.autolink.exec(a);
    if (o) {
      if (o[0].length > t.length - i) return !0;
      i += o[0].length - 1;
    }
  }
  return !1;
}
var Uc = class {
    options;
    rules;
    lexer;
    constructor(e) {
      this.options = e || Ho;
    }
    space(e) {
      let t = this.rules.block.newline.exec(e);
      if (t && t[0].length > 0) return { type: `space`, raw: t[0] };
    }
    code(e) {
      let t = this.rules.block.code.exec(e);
      if (t) {
        let e = this.options.pedantic ? t[0] : Ec(t[0]);
        return {
          type: `code`,
          raw: e,
          codeBlockStyle: `indented`,
          text: e.replace(this.rules.other.codeRemoveIndent, ``),
        };
      }
    }
    fences(e) {
      let t = this.rules.block.fences.exec(e);
      if (t) {
        let e = t[0],
          n = Vc(e, t[3] || ``, this.rules);
        return (
          t[3] !== void 0 &&
            (n === `` ||
              n.endsWith(`
`)) &&
            (n += `
`),
          {
            type: `code`,
            raw: e,
            lang: t[2]
              ? t[2].trim().replace(this.rules.inline.anyPunctuation, `$1`)
              : t[2],
            text: n,
          }
        );
      }
    }
    heading(e) {
      let t = this.rules.block.heading.exec(e);
      if (t) {
        let e = t[2].trim();
        if (this.rules.other.endingHash.test(e)) {
          let t = Tc(e, `#`);
          (this.options.pedantic ||
            !t ||
            this.rules.other.endingSpaceTabChar.test(t)) &&
            (e = t.trim());
        }
        return {
          type: `heading`,
          raw: Tc(
            t[0],
            `
`,
          ),
          depth: t[1].length,
          text: e,
          tokens: this.lexer.inline(e),
        };
      }
    }
    hr(e) {
      let t = this.rules.block.hr.exec(e);
      if (t)
        return {
          type: `hr`,
          raw: Tc(
            t[0],
            `
`,
          ),
        };
    }
    blockquote(e) {
      let t = this.rules.block.blockquote.exec(e);
      if (t) {
        let e = Tc(
            t[0],
            `
`,
          ).split(`
`),
          n = ``,
          r = ``,
          i = [];
        for (; e.length > 0; ) {
          let t = !1,
            a = [],
            o = 0;
          for (; o < e.length; o++)
            if (this.rules.other.blockquoteStart.test(e[o]))
              (a.push(e[o]), (t = !0));
            else if (!t) a.push(e[o]);
            else break;
          e = e.slice(o);
          let s = a.join(`
`),
            c = (
              this.lexer.state.top &&
              !this.lexer.state.inBlockquote &&
              s.includes(`	`)
                ? Ic(a)
                : s
            )
              .replace(
                this.rules.other.blockquoteMarkerWhitespace,
                (e, t, n) =>
                  n.startsWith(` `)
                    ? t + ` ` + n.slice(1)
                    : t + Fc(n, t.length),
              )
              .replace(
                this.rules.other.blockquoteSetextReplace,
                `
    $1`,
              )
              .replace(this.rules.other.blockquoteSetextReplace2, ``);
          ((n = n
            ? `${n}
${s}`
            : s),
            (r = r
              ? `${r}
${c}`
              : c));
          let l = this.lexer.state.top,
            u = this.lexer.state.inBlockquote;
          if (
            ((this.lexer.state.top = !0),
            (this.lexer.state.inBlockquote = !0),
            this.lexer.blockTokens(c, i, !0),
            (this.lexer.state.top = l),
            (this.lexer.state.inBlockquote = u),
            e.length === 0)
          )
            break;
          let d = i.at(-1);
          if (
            d?.type === `code` ||
            d?.type === `heading` ||
            d?.type === `hr` ||
            d?.type === `html` ||
            d?.type === `table`
          )
            break;
          if (d?.type === `blockquote`) {
            let t = d,
              a = e.join(`
`),
              o =
                t.raw +
                `
` +
                a.replace(this.rules.other.blockquoteSetextReplace2, ``);
            this.lexer.state.inBlockquote = !0;
            let s = this.blockquote(o);
            ((this.lexer.state.inBlockquote = u), (i[i.length - 1] = s));
            let c = o.substring(s.raw.length).replace(/^\n/, ``),
              l = c
                ? c.split(`
`).length
                : 0,
              f = l ? e.slice(0, -l) : e;
            if (
              (f.length > 0 &&
                (n = `${n}
${f.join(`
`)}`),
              (r = r.substring(0, r.length - t.text.length) + s.text),
              (e = e.slice(f.length)),
              e.length > 0 && this.rules.other.blockquoteStart.test(e[0]))
            )
              continue;
            break;
          }
          if (d?.type === `list`) {
            let t = d,
              a =
                t.raw +
                `
` +
                e.join(`
`),
              o = this.list(a);
            i[i.length - 1] = o;
            let s =
              o.raw.length > t.raw.length
                ? a.slice(t.raw.length + 1, o.raw.length).split(`
`).length
                : 0;
            if (s > 0) {
              let t = e.slice(0, s).join(`
`);
              ((n = `${n}
${t}`),
                (r = `${r}
${t}`));
            }
            if (
              ((e = e.slice(s)),
              e.length > 0 && !this.rules.other.blockquoteStart.test(e[0]))
            )
              break;
          }
        }
        return { type: `blockquote`, raw: n, tokens: i, text: r };
      }
    }
    list(e) {
      let t = this.rules.block.list.exec(e);
      if (t) {
        if (
          !this.options.pedantic &&
          this.lexer.state.lastToken?.type === `text` &&
          !this.rules.other.listInterruptsParagraph.test(e)
        )
          return;
        let n = e,
          r = () => n.length - e.length,
          i = t[1].trim(),
          a = i.length > 1,
          o = {
            type: `list`,
            raw: ``,
            ordered: a,
            start: a ? +i.slice(0, -1) : ``,
            loose: !1,
            items: [],
          };
        ((i = a ? `\\d{1,9}\\${i.slice(-1)}` : `\\${i}`),
          this.options.pedantic && (i = a ? i : `[*+-]`));
        let s = this.rules.other.listItemRegex(i),
          c = !1;
        for (; e; ) {
          let i = !1,
            a = ``;
          if (!(t = s.exec(e)) || this.rules.block.hr.test(e)) break;
          let l = r();
          e = e.substring(t[0].length);
          let u = t[2].split(
              `
`,
              1,
            )[0],
            d = t[1].length,
            f = this.options.pedantic
              ? Fc(u, d)
              : u.replace(this.rules.other.leadingSpaceTab, (e) => Fc(e, d)),
            p = e.split(
              `
`,
              1,
            )[0],
            m = !f.trim(),
            h = 0;
          if (
            (this.options.pedantic
              ? ((h = 2), (a = f.trimStart()))
              : m
                ? (h = d + 1)
                : ((h = f.search(this.rules.other.nonSpaceChar)),
                  (h = h > 4 ? 1 : h),
                  (a = f.slice(h)),
                  (h += d)),
            m &&
              this.rules.other.blankLine.test(p) &&
              ((e = e.substring(p.length + 1)), (i = !0)),
            !i)
          ) {
            let t = this.rules.other.nextBulletRegex(h),
              n = this.rules.other.hrRegex(h),
              r = this.rules.other.fencesBeginRegex(h),
              i = this.options.pedantic
                ? this.rules.other.pedanticHeadingBeginRegex(h)
                : this.rules.other.headingBeginRegex(h),
              o = this.rules.other.htmlBeginRegex(h),
              s = this.rules.other.blockquoteBeginRegex(h),
              c = !1;
            for (; e; ) {
              let l = e.split(
                  `
`,
                  1,
                )[0],
                u;
              if (
                ((p = l),
                this.options.pedantic
                  ? ((p = p.replace(this.rules.other.listReplaceNesting, `  `)),
                    (u = p))
                  : (u = p.replace(this.rules.other.leadingSpaceTab, (e) =>
                      Fc(e),
                    )),
                r.test(p) ||
                  i.test(p) ||
                  o.test(p) ||
                  s.test(p) ||
                  t.test(p) ||
                  n.test(p))
              )
                break;
              if (u.search(this.rules.other.nonSpaceChar) >= h || !p.trim())
                ((a +=
                  `
` + u.slice(h)),
                  (c = !1));
              else {
                if (m) break;
                let e = f;
                if (
                  !this.options.pedantic &&
                  !a.includes(`
`) &&
                  !f.includes(`	`)
                ) {
                  let t;
                  for (
                    ;
                    !n.test(e) &&
                    (t = this.rules.other.nestedBlockMarker.exec(e));
                  )
                    e = e.slice(t[0].length);
                  if (!e.trim()) break;
                }
                if (
                  e
                    .replace(this.rules.other.tabCharGlobal, `    `)
                    .search(this.rules.other.nonSpaceChar) >= 4 ||
                  r.test(e) ||
                  i.test(e) ||
                  o.test(e) ||
                  n.test(e)
                )
                  break;
                if (!this.options.pedantic && !c) {
                  let e = f.replace(
                    this.rules.other.nestedContainerMarkers,
                    ``,
                  );
                  if (
                    this.rules.block.fences.test(e) ||
                    this.rules.block.heading.test(e) ||
                    this.rules.block.hr.test(e)
                  )
                    break;
                }
                let t =
                  !this.options.pedantic &&
                  /^ {0,3}(?:=+|-+) *$/.test(p) &&
                  this.rules.block.lheading.test(`${f}
${p}`)
                    ? `    ${u.replace(/^ {0,3}/, ``)}`
                    : p;
                ((a +=
                  `
` + t),
                  (c = !0));
              }
              ((m = !p.trim()),
                (e = e.substring(l.length + 1)),
                (f = u.slice(h)));
            }
          }
          let g = n.slice(l, r());
          (o.loose ||
            (c
              ? (o.loose = !0)
              : this.rules.other.doubleBlankLine.test(g) && (c = !0)),
            o.items.push({
              type: `list_item`,
              raw: g,
              task: !!this.options.gfm && this.rules.other.listIsTask.test(a),
              loose: !1,
              text: a,
              tokens: [],
            }));
        }
        let l = o.items.at(-1);
        if (l) ((l.raw = l.raw.trimEnd()), (l.text = l.text.trimEnd()));
        else return;
        o.raw = n.slice(0, r()).trimEnd();
        let u = [];
        for (let e of o.items)
          if (
            ((this.lexer.state.top = !1),
            u.push(this.lexer.inlineQueue.length),
            (e.tokens = this.lexer.blockTokens(e.text, [])),
            !o.loose)
          ) {
            let t = e.tokens.filter((e) => e.type === `space`);
            o.loose =
              t.length > 0 &&
              t.some((e) => this.rules.other.anyLine.test(e.raw));
          }
        for (let e = 0; e < o.items.length; e++) {
          let t = o.items[e],
            n = t.tokens[0];
          if (t.task && (n?.type === `text` || n?.type === `paragraph`)) {
            ((t.text = t.text.replace(this.rules.other.listReplaceTask, ``)),
              (n.raw = n.raw.replace(this.rules.other.listReplaceTask, ``)),
              (n.text = n.text.replace(this.rules.other.listReplaceTask, ``)));
            let r = this.lexer.inlineQueue;
            for (let t = u[e]; t < r.length; t++)
              if (r[t].tokens === n.tokens) {
                r[t].src = r[t].src.replace(
                  this.rules.other.listReplaceTask,
                  ``,
                );
                break;
              }
            let i = this.rules.other.listTaskCheckbox.exec(t.raw);
            if (i) {
              let e = {
                type: `checkbox`,
                raw: i[0] + ` `,
                checked: i[0] !== `[ ]`,
              };
              ((t.checked = e.checked),
                o.loose
                  ? t.tokens[0] &&
                    [`paragraph`, `text`].includes(t.tokens[0].type) &&
                    `tokens` in t.tokens[0] &&
                    t.tokens[0].tokens
                    ? ((t.tokens[0].raw = e.raw + t.tokens[0].raw),
                      (t.tokens[0].text = e.raw + t.tokens[0].text),
                      t.tokens[0].tokens.unshift(e))
                    : t.tokens.unshift({
                        type: `paragraph`,
                        raw: e.raw,
                        text: e.raw,
                        tokens: [e],
                      })
                  : t.tokens.unshift(e));
            }
          } else t.task &&= !1;
        }
        if (o.loose)
          for (let e of o.items) {
            e.loose = !0;
            for (let t of e.tokens) t.type === `text` && (t.type = `paragraph`);
          }
        return o;
      }
    }
    html(e) {
      let t = this.rules.block.html.exec(e);
      if (t) {
        if (
          this.lexer.state.lastToken?.type === `paragraph` &&
          !this.rules.other.htmlBeginRegex(4).test(e)
        )
          return;
        let n = Ec(t[0]);
        return {
          type: `html`,
          block: !0,
          raw: n,
          pre: t[1] === `pre` || t[1] === `script` || t[1] === `style`,
          text: n,
        };
      }
    }
    def(e) {
      let t = this.rules.block.def.exec(e);
      if (t) {
        if (
          !this.rules.other.startAngleBracket.test(t[2]) &&
          Oc(t[2], `()`) !== -1
        )
          return;
        let e = Dc(t[1]),
          n = t[2]
            ? t[2]
                .replace(this.rules.other.hrefBrackets, `$1`)
                .replace(this.rules.inline.anyPunctuation, `$1`)
            : ``,
          r = t[3]
            ? t[3]
                .substring(1, t[3].length - 1)
                .replace(this.rules.inline.anyPunctuation, `$1`)
            : t[3];
        return {
          type: `def`,
          tag: e,
          raw: Tc(
            t[0],
            `
`,
          ),
          href: n,
          title: r,
        };
      }
    }
    table(e) {
      let t, n;
      if (this.options.gfm && !this.options.pedantic) {
        let r = this.rules.other.tableHeader.exec(e);
        if (
          !r ||
          !this.rules.other.tableDelimiter.test(r[2]) ||
          ((t = wc(r[1])),
          (n = r[2].replace(this.rules.other.tableAlignChars, ``).split(`|`)),
          t.length !== n.length)
        )
          return;
      }
      let r = this.rules.block.table.exec(e);
      if (!r || !this.rules.other.tableDelimiter.test(r[2])) return;
      ((t ??= wc(r[1])),
        (n ??= r[2].replace(this.rules.other.tableAlignChars, ``).split(`|`)));
      let i = r[3]?.trim()
          ? r[3].replace(this.rules.other.tableRowBlankLine, ``).split(`
`)
          : [],
        a = {
          type: `table`,
          raw: Tc(
            r[0],
            `
`,
          ),
          header: [],
          align: [],
          rows: [],
        };
      if (t.length === n.length) {
        for (let e of n)
          this.rules.other.tableAlignRight.test(e)
            ? a.align.push(`right`)
            : this.rules.other.tableAlignCenter.test(e)
              ? a.align.push(`center`)
              : this.rules.other.tableAlignLeft.test(e)
                ? a.align.push(`left`)
                : a.align.push(null);
        for (let e = 0; e < t.length; e++)
          a.header.push({
            text: t[e],
            tokens: this.lexer.inline(t[e]),
            header: !0,
            align: a.align[e],
          });
        for (let e of i)
          a.rows.push(
            wc(e, a.header.length).map((e, t) => ({
              text: e,
              tokens: this.lexer.inline(e),
              header: !1,
              align: a.align[t],
            })),
          );
        return a;
      }
    }
    lheading(e) {
      let t = this.rules.block.lheading.exec(e);
      if (t) {
        let e = t[1].trim();
        return {
          type: `heading`,
          raw: Tc(
            t[0],
            `
`,
          ),
          depth: t[2].charAt(0) === `=` ? 1 : 2,
          text: e,
          tokens: this.lexer.inline(e),
        };
      }
    }
    paragraph(e) {
      let t = this.rules.block.paragraph.exec(e);
      if (t) {
        let e =
          t[1].charAt(t[1].length - 1) ===
          `
`
            ? t[1].slice(0, -1)
            : t[1];
        return {
          type: `paragraph`,
          raw: t[0],
          text: e,
          tokens: this.lexer.inline(e),
        };
      }
    }
    text(e) {
      let t = this.rules.block.text.exec(e);
      if (t) {
        let n = t[0],
          r = t[0],
          i = this.rules.other.textIndentedContinuation.exec(e.slice(n.length));
        return (
          i &&
            ((n += i[0]),
            (r += i[0].replace(this.rules.other.codeRemoveIndent, ``))),
          { type: `text`, raw: n, text: r, tokens: this.lexer.inline(r) }
        );
      }
    }
    escape(e) {
      if (e.charCodeAt(0) !== 92) return;
      let t = this.rules.inline.escape.exec(e);
      if (t) return { type: `escape`, raw: t[0], text: t[1] };
    }
    tag(e) {
      if (e.charCodeAt(0) !== 60) return;
      let t = this.rules.inline.tag.exec(e);
      if (t)
        return (
          !this.lexer.state.inLink && this.rules.other.startATag.test(t[0])
            ? (this.lexer.state.inLink = !0)
            : this.lexer.state.inLink &&
              this.rules.other.endATag.test(t[0]) &&
              (this.lexer.state.inLink = !1),
          !this.lexer.state.inRawBlock &&
          this.rules.other.startPreScriptTag.test(t[0])
            ? (this.lexer.state.inRawBlock = !0)
            : this.lexer.state.inRawBlock &&
              this.rules.other.endPreScriptTag.test(t[0]) &&
              (this.lexer.state.inRawBlock = !1),
          {
            type: `html`,
            raw: t[0],
            inLink: this.lexer.state.inLink,
            inRawBlock: this.lexer.state.inRawBlock,
            block: !1,
            text: t[0],
          }
        );
    }
    link(e) {
      if (this.lexer.state.linkParenPossible === !1) return;
      let t = e.charCodeAt(0);
      if (t !== 91 && t !== 33) return;
      let n = this.rules.inline.link.exec(e);
      if (n) {
        let t = n[0].charAt(0) === `!` ? 2 : 1;
        if (!this.options.pedantic && Hc(e, n[1], t, this.rules)) return;
        let r = n[2].trim();
        if (
          !this.options.pedantic &&
          this.rules.other.startAngleBracket.test(r)
        ) {
          if (!this.rules.other.endAngleBracket.test(r)) return;
          let e = Tc(r.slice(0, -1), `\\`);
          if ((r.length - e.length) % 2 == 0) return;
        } else {
          let e = Oc(n[2], `()`);
          if (e === -2) return;
          if (e > -1) {
            let t = (n[0].indexOf(`!`) === 0 ? 5 : 4) + n[1].length + e;
            ((n[2] = n[2].substring(0, e)),
              (n[0] = n[0].substring(0, t).trim()),
              (n[3] = ``));
          }
        }
        let i = Tc(n[0].slice(0, -1), `\\`);
        if ((n[0].length - i.length) % 2 == 0) return;
        let a = n[2],
          o = ``;
        if (this.options.pedantic) {
          let e = this.rules.other.pedanticHrefTitle.exec(a);
          e && ((a = e[1]), (o = e[3]));
        } else o = n[3] ? n[3].slice(1, -1) : ``;
        return (
          (a = a.trim()),
          this.rules.other.startAngleBracket.test(a) &&
            (a =
              this.options.pedantic && !this.rules.other.endAngleBracket.test(r)
                ? a.slice(1)
                : a.slice(1, -1)),
          Bc(
            n,
            {
              href: a && a.replace(this.rules.inline.anyPunctuation, `$1`),
              title: o && o.replace(this.rules.inline.anyPunctuation, `$1`),
            },
            n[0],
            this.lexer,
            this.rules,
          )
        );
      }
    }
    reflink(e, t) {
      let n = e.charCodeAt(0);
      if (n !== 91 && n !== 33) return;
      let r;
      if (
        (r = this.rules.inline.reflink.exec(e)) ||
        (r = this.rules.inline.nolink.exec(e))
      ) {
        let n = r[0].charAt(0) === `!` ? 2 : 1;
        if (!this.options.pedantic && Hc(e, r[1], n, this.rules)) return;
        let i = t[Dc(r[2] || r[1])];
        if (!i) {
          let e = r[0].charAt(0);
          return { type: `text`, raw: e, text: e };
        }
        return Bc(r, i, r[0], this.lexer, this.rules);
      }
    }
    emStrong(e, t, n = ``) {
      let r = this.rules.inline.emStrongLDelim.exec(e);
      if (!r || (!r[1] && !r[2] && !r[3] && !r[4])) return;
      let i = r[0][0],
        a = n === i,
        o = t.length - e.length,
        s = o;
      for (; !this.options.pedantic && s > 0 && t[s - 1] === i; ) s--;
      let c = [...t.slice(Math.max(0, s - 2), s)].at(-1) ?? ``,
        l = c === `*` || c === `_` || !!this.rules.inline.punctuation.exec(c);
      s < o && (n = c);
      let u =
        s < o
          ? l
          : n === `*` || n === `_` || !!this.rules.inline.punctuation.exec(n);
      if (r[4] && n.match(this.rules.other.unicodeAlphaNumeric)) return;
      let d = r[1] || r[3] || ``;
      if (!d || !n || u) {
        let n = [...r[0]].length - 1,
          u,
          f,
          p = n,
          m = 0,
          h = o - s + n,
          g =
            !this.options.pedantic && !!c.trim() && (!!d || (i === `*` && !l));
        if (i !== `*` && i !== `_`) return;
        let _ =
            i === `*`
              ? this.rules.inline.emStrongRDelimAst
              : this.rules.inline.emStrongRDelimUnd,
          v = Nc(this, t, i),
          y = t.length - e.length + n;
        if (v < y) return;
        t = t.slice(-1 * e.length + n);
        let b = v - y;
        for (_.lastIndex = 0; (r = _.exec(t)) !== null && !(r.index > b); ) {
          if (((u = r[1] || r[2] || r[3] || r[4] || r[5] || r[6]), !u))
            continue;
          if (((f = [...u].length), r[3] || r[4])) {
            p += f;
            continue;
          }
          if ((r[5] || r[6] || g) && h % 3 && !((h + f) % 3)) {
            if (a && (r[5] || r[6])) break;
            m += f;
            continue;
          }
          if (((p -= f), p > 0)) continue;
          f = Math.min(f, f + p + m);
          let t = [...r[0]][0].length,
            i = e.slice(0, n + r.index + t + f);
          if (Math.min(n, f) % 2) {
            let e = i.slice(1, -1);
            return {
              type: `em`,
              raw: i,
              text: e,
              tokens: this.lexer.inlineTokens(e),
            };
          }
          let o = i.slice(2, -2);
          return {
            type: `strong`,
            raw: i,
            text: o,
            tokens: this.lexer.inlineTokens(o),
          };
        }
      }
    }
    codespan(e) {
      if (e.charCodeAt(0) !== 96) return;
      let t = this.rules.inline.code.exec(e);
      if (t) {
        let e = t[2].replace(this.rules.other.newLineCharGlobal, ` `),
          n = this.rules.other.nonSpaceChar.test(e),
          r =
            this.rules.other.startingSpaceChar.test(e) &&
            this.rules.other.endingSpaceChar.test(e);
        return (
          n && r && (e = e.substring(1, e.length - 1)),
          { type: `codespan`, raw: t[0], text: e }
        );
      }
    }
    br(e) {
      let t = e.charCodeAt(0);
      if (t !== 32 && t !== 92 && t !== 10) return;
      let n = this.rules.inline.br.exec(e);
      if (n) return { type: `br`, raw: n[0] };
    }
    del(e, t, n = ``) {
      if (e.charCodeAt(0) !== 126) return;
      let r = this.rules.inline.delLDelim.exec(e);
      if (r && (!r[1] || !n || this.rules.inline.punctuation.exec(n))) {
        let n = [...r[0]].length - 1,
          i,
          a,
          o = n,
          s = this.rules.inline.delRDelim,
          c = Pc(this, t),
          l = t.length - e.length + n;
        if (c < l) return;
        t = t.slice(-1 * e.length + n);
        let u = c - l;
        for (s.lastIndex = 0; (r = s.exec(t)) !== null && !(r.index > u); ) {
          if (
            ((i = r[1] || r[2] || r[3] || r[4] || r[5] || r[6]),
            !i || ((a = [...i].length), a !== n))
          )
            continue;
          if (r[3] || r[4]) {
            o += a;
            continue;
          }
          if (((o -= a), o > 0)) continue;
          a = Math.min(a, a + o);
          let t = [...r[0]][0].length,
            s = e.slice(0, n + r.index + t + a),
            c = s.slice(n, -n);
          return {
            type: `del`,
            raw: s,
            text: c,
            tokens: this.lexer.inlineTokens(c),
          };
        }
      }
    }
    autolink(e) {
      if (e.charCodeAt(0) !== 60) return;
      let t = this.rules.inline.autolink.exec(e);
      if (t) {
        let e, n;
        return (
          t[2] === `@`
            ? ((e = t[1]), (n = `mailto:` + e))
            : ((e = t[1]), (n = e)),
          {
            type: `link`,
            raw: t[0],
            text: e,
            href: n,
            autolink: !0,
            tokens: [{ type: `text`, raw: e, text: e }],
          }
        );
      }
    }
    url(e) {
      let t;
      if ((t = this.rules.inline.url.exec(e))) {
        let e, n;
        if (t[2] === `@`) ((e = t[0]), (n = `mailto:` + e));
        else {
          let r;
          do
            ((r = t[0]),
              (t[0] = this.rules.inline._backpedal.exec(t[0])?.[0] ?? ``));
          while (r !== t[0]);
          ((e = t[0]), (n = t[1] === `www.` ? `http://` + t[0] : t[0]));
        }
        return {
          type: `link`,
          raw: t[0],
          text: e,
          href: n,
          autolink: !0,
          tokens: [{ type: `text`, raw: e, text: e }],
        };
      }
    }
    inlineText(e) {
      let t = this.rules.inline.text.exec(e);
      if (t) {
        let e = this.lexer.state.inRawBlock;
        return {
          type: `text`,
          raw: t[0],
          text: e ? t[0] : Sc(t[0]),
          escaped: e,
        };
      }
    }
  },
  Wc = class e {
    tokens;
    options;
    state;
    inlineQueue;
    tokenizer;
    constructor(e) {
      ((this.tokens = []),
        (this.tokens.links = Object.create(null)),
        (this.options = e || Ho),
        (this.options.tokenizer = this.options.tokenizer || new Uc()),
        (this.tokenizer = this.options.tokenizer),
        (this.tokenizer.options = this.options),
        (this.tokenizer.lexer = this),
        (this.inlineQueue = []),
        (this.state = {
          inLink: !1,
          inRawBlock: !1,
          linkEmitted: !1,
          linkParenPossible: !0,
          top: !0,
          inBlockquote: !1,
        }));
      let t = { other: Yo, block: _c.normal, inline: vc.normal };
      (this.options.pedantic
        ? ((t.block = _c.pedantic), (t.inline = vc.pedantic))
        : this.options.gfm &&
          ((t.block = _c.gfm),
          (t.inline = this.options.breaks ? vc.breaks : vc.gfm)),
        (this.tokenizer.rules = t));
    }
    static get rules() {
      return { block: _c, inline: vc };
    }
    static lex(t, n) {
      return new e(n).lex(t);
    }
    static lexInline(t, n) {
      return new e(n).inlineTokens(t);
    }
    lex(e) {
      ((e = e.replace(
        Yo.carriageReturn,
        `
`,
      )),
        this.blockTokens(e, this.tokens));
      for (let e = 0; e < this.inlineQueue.length; e++) {
        let t = this.inlineQueue[e];
        ((this.state.inRawBlock = !1), this.inlineTokens(t.src, t.tokens));
      }
      return ((this.inlineQueue = []), this.tokens);
    }
    blockTokens(e, t = [], n = !1) {
      this.tokenizer.lexer = this;
      let r = this.state.lastToken;
      this.options.pedantic &&
        (e = e.replace(Yo.tabCharGlobal, `    `).replace(Yo.spaceLine, ``));
      let i = 1 / 0,
        a,
        o =
          this.options.gfm &&
          !this.options.pedantic &&
          this.tokenizer.paragraph === Uc.prototype.paragraph;
      for (; e; ) {
        if (e.length < i) i = e.length;
        else {
          this.infiniteLoopError(e.charCodeAt(0));
          break;
        }
        this.state.lastToken = t.at(-1);
        let r;
        if (
          this.options.extensions?.block?.some((n) =>
            (r = n.call({ lexer: this }, e, t))
              ? ((e = e.substring(r.raw.length)), t.push(r), !0)
              : !1,
          )
        )
          continue;
        if ((r = this.tokenizer.space(e))) {
          e = e.substring(r.raw.length);
          let n = t.at(-1);
          r.raw.length === 1 && n !== void 0
            ? (n.raw += `
`)
            : t.push(r);
          continue;
        }
        if ((r = this.tokenizer.code(e))) {
          e = e.substring(r.raw.length);
          let n = t.at(-1);
          n?.type === `paragraph` || n?.type === `text`
            ? ((n.raw +=
                (n.raw.endsWith(`
`)
                  ? ``
                  : `
`) + r.raw),
              (n.text +=
                `
` + r.text),
              (this.inlineQueue.at(-1).src = n.text))
            : t.push(r);
          continue;
        }
        if (
          (r = this.tokenizer.fences(e)) ||
          (r = this.tokenizer.heading(e)) ||
          (r = this.tokenizer.hr(e)) ||
          (r = this.tokenizer.blockquote(e)) ||
          (r = this.tokenizer.list(e)) ||
          (r = this.tokenizer.html(e))
        ) {
          ((e = e.substring(r.raw.length)), t.push(r));
          continue;
        }
        if ((r = this.tokenizer.def(e))) {
          e = e.substring(r.raw.length);
          let n = t.at(-1);
          n?.type === `paragraph` || n?.type === `text`
            ? ((n.raw +=
                (n.raw.endsWith(`
`)
                  ? ``
                  : `
`) + r.raw),
              (n.text +=
                `
` + r.raw),
              (this.inlineQueue.at(-1).src = n.text))
            : (this.tokens.links[r.tag] ||
                (this.tokens.links[r.tag] = { href: r.href, title: r.title }),
              t.push(r));
          continue;
        }
        if ((r = this.tokenizer.table(e)) || (r = this.tokenizer.lheading(e))) {
          ((e = e.substring(r.raw.length)), t.push(r));
          continue;
        }
        let s = e;
        if (this.options.extensions?.startBlock) {
          let t = 1 / 0,
            n = e.slice(1),
            r;
          (this.options.extensions.startBlock.forEach((e) => {
            ((r = e.call({ lexer: this }, n)),
              typeof r == `number` && r >= 0 && (t = Math.min(t, r)));
          }),
            t < 1 / 0 && t >= 0 && (s = e.substring(0, t + 1)));
        }
        if (this.state.top && (r = this.tokenizer.paragraph(s))) {
          let i = t.at(-1);
          ((n || (i === a && o)) && i?.type === `paragraph`
            ? ((i.raw +=
                (i.raw.endsWith(`
`)
                  ? ``
                  : `
`) + r.raw),
              (i.text +=
                `
` + r.text),
              this.inlineQueue.pop(),
              (this.inlineQueue.at(-1).src = i.text),
              (a = i))
            : (t.push(r), (a = r)),
            (n = s.length !== e.length),
            (e = e.substring(r.raw.length)));
        } else if ((r = this.tokenizer.text(e))) {
          e = e.substring(r.raw.length);
          let n = t.at(-1);
          n?.type === `text`
            ? ((n.raw +=
                (n.raw.endsWith(`
`)
                  ? ``
                  : `
`) + r.raw),
              (n.text +=
                `
` + r.text),
              this.inlineQueue.pop(),
              (this.inlineQueue.at(-1).src = n.text))
            : t.push(r);
        } else if (e) {
          this.infiniteLoopError(e.charCodeAt(0));
          break;
        }
      }
      return ((this.state.top = !0), (this.state.lastToken = r), t);
    }
    inline(e, t = []) {
      return (this.inlineQueue.push({ src: e, tokens: t }), t);
    }
    linkInText(e) {
      if (!e.includes(`[`)) return !1;
      let t = this.tokenizer.rules.inline.link;
      for (let n of e.matchAll(this.tokenizer.rules.inline.blockSkip))
        if (t.test(n[0]) && e.charAt(n.index - 1) !== `!`) return !0;
      for (let t of e.matchAll(this.tokenizer.rules.inline.reflinkSearch)) {
        let e = t[0],
          n = e.lastIndexOf(`[`);
        if (
          e.charAt(0) !== `!` &&
          Object.hasOwn(this.tokens.links, Dc(e.slice(n + 1, -1))) &&
          !(n > 1 && this.linkInText(e.slice(1, n - 1)))
        )
          return !0;
      }
      return !1;
    }
    inlineTokens(e, t = []) {
      this.tokenizer.lexer = this;
      let n = this.state.linkParenPossible;
      this.state.linkParenPossible = e.includes(`)`);
      try {
        return this.#e(e, t);
      } finally {
        this.state.linkParenPossible = n;
      }
    }
    #e(e, t) {
      let n = e.includes(`*`) || e.includes(`_`) || e.includes(`~`),
        r =
          n ||
          this.options.hooks?.emStrongMask ||
          this.tokenizer.emStrong !== Uc.prototype.emStrong ||
          this.tokenizer.del !== Uc.prototype.del
            ? this.#r(e)
            : e;
      if (!n) return this.#t(e, r, t);
      jc(this.tokenizer, r);
      try {
        return this.#t(e, r, t);
      } finally {
        Mc(this.tokenizer);
      }
    }
    #t(e, t, n) {
      let r = !1,
        i = ``,
        a = 1 / 0;
      for (; e; ) {
        if (e.length < a) a = e.length;
        else {
          this.infiniteLoopError(e.charCodeAt(0));
          break;
        }
        (r || (i = ``), (r = !1));
        let o;
        if (
          this.options.extensions?.inline?.some((t) =>
            (o = t.call({ lexer: this }, e, n))
              ? ((e = e.substring(o.raw.length)), n.push(o), !0)
              : !1,
          )
        )
          continue;
        if (
          (o = this.tokenizer.escape(e)) ||
          (o = this.tokenizer.tag(e)) ||
          (o = this.tokenizer.link(e))
        ) {
          ((e = e.substring(o.raw.length)), n.push(o));
          continue;
        }
        if ((o = this.tokenizer.reflink(e, this.tokens.links))) {
          e = e.substring(o.raw.length);
          let t = n.at(-1);
          o.type === `text` && t?.type === `text`
            ? ((t.raw += o.raw), (t.text += o.text))
            : n.push(o);
          continue;
        }
        let s = e[0];
        if (s === `*` || s === `_`) {
          let a = t.length - e.length;
          if (Nc(this.tokenizer, t, s) <= a) {
            let t = 1;
            for (; t < e.length && e.charCodeAt(t) === s.charCodeAt(0); ) t++;
            let a = e.substring(0, t),
              o = n.at(-1);
            (o?.type === `text` && !o.escaped
              ? ((o.raw += a), (o.text += a))
              : n.push({ type: `text`, raw: a, text: a, escaped: !1 }),
              (e = e.substring(t)),
              (i = s),
              (r = !0));
            continue;
          }
        } else if (s === `~`) {
          let a = t.length - e.length;
          if (Pc(this.tokenizer, t) <= a) {
            let t = 1;
            for (; t < e.length && e.charCodeAt(t) === 126; ) t++;
            let a = e.substring(0, t),
              o = n.at(-1);
            (o?.type === `text` && !o.escaped
              ? ((o.raw += a), (o.text += a))
              : n.push({ type: `text`, raw: a, text: a, escaped: !1 }),
              (e = e.substring(t)),
              (i = s),
              (r = !0));
            continue;
          }
        }
        if (
          (o = this.tokenizer.emStrong(e, t, i)) ||
          (o = this.tokenizer.codespan(e)) ||
          (o = this.tokenizer.br(e)) ||
          (o = this.tokenizer.del(e, t, i)) ||
          (o = this.tokenizer.autolink(e)) ||
          (!this.state.inLink && (o = this.tokenizer.url(e)))
        ) {
          ((e = e.substring(o.raw.length)), n.push(o));
          continue;
        }
        let c = e;
        if (this.options.extensions?.startInline) {
          let t = 1 / 0,
            n = e.slice(1),
            r;
          (this.options.extensions.startInline.forEach((e) => {
            ((r = e.call({ lexer: this }, n)),
              typeof r == `number` && r >= 0 && (t = Math.min(t, r)));
          }),
            t < 1 / 0 && t >= 0 && (c = e.substring(0, t + 1)));
        }
        if ((o = this.tokenizer.inlineText(c))) {
          ((e = e.substring(o.raw.length)),
            o.raw.slice(-1) !== `_` && (i = o.raw.slice(-1)),
            (r = !0));
          let t = n.at(-1);
          t?.type === `text`
            ? ((t.raw += o.raw), (t.text += o.text))
            : n.push(o);
        } else if (e) {
          this.infiniteLoopError(e.charCodeAt(0));
          break;
        }
      }
      return n;
    }
    #n(e) {
      let { blockSkip: t, tag: n, autolink: r } = this.tokenizer.rules.inline,
        i = ``,
        a = 0,
        o;
      for (t.lastIndex = 0; (o = t.exec(e)); ) {
        let s = o.index + (o[2] ? o[2].length : 0),
          c = o.index + o[0].length;
        if (e.charAt(s) === `<`) {
          let i = e.slice(s),
            a = n.exec(i) || r.exec(i);
          if (!a) {
            t.lastIndex = s + 1;
            continue;
          }
          ((c = s + a[0].length), (t.lastIndex = c));
        }
        ((i += e.slice(a, s) + `[` + `a`.repeat(c - s - 2) + `]`), (a = c));
      }
      return i + e.slice(a);
    }
    #r(e) {
      let t = e;
      if (this.tokens.links && e.includes(`[`)) {
        let e = this.tokenizer.rules.inline.reflinkSearch,
          n = (t) => {
            let r = t.lastIndexOf(`[`);
            if (!Object.hasOwn(this.tokens.links, Dc(t.slice(r + 1, -1))))
              return t;
            if (r > 1 && t.charAt(0) !== `!`) {
              let i = t.slice(1, r - 1);
              if (this.linkInText(i))
                return (
                  `[` +
                  i.replace(e, n) +
                  `][` +
                  `a`.repeat(t.length - r - 2) +
                  `]`
                );
            }
            return `[` + `a`.repeat(t.length - 2) + `]`;
          };
        t = t.replace(e, n);
      }
      return (
        (t = t.replace(
          this.tokenizer.rules.inline.anyPunctuationOutsideCode,
          (e, t, n) =>
            n
              ? `+`.repeat(e.length)
              : t
                ? t + e.slice(t.length, -t.length).replace(/`/g, `+`) + t
                : e,
        )),
        (t = this.#n(t)),
        (t = this.options.hooks?.emStrongMask?.call({ lexer: this }, t) ?? t),
        t
      );
    }
    infiniteLoopError(e) {
      let t = `Infinite loop on byte: ` + e;
      if (this.options.silent) console.error(t);
      else throw Error(t);
    }
  };
function Gc(e) {
  return e.map((e) =>
    e.type === `codespan` || e.type === `escape`
      ? { ...e, text: xc(e.text, !0) }
      : `tokens` in e && e.tokens
        ? { ...e, tokens: Gc(e.tokens) }
        : e,
  );
}
var Kc = class {
    options;
    parser;
    constructor(e) {
      this.options = e || Ho;
    }
    space(e) {
      return ``;
    }
    code({ text: e, lang: t, escaped: n }) {
      let r = (t || ``).match(Yo.notSpaceStart)?.[0],
        i = e
          ? e.replace(Yo.endingNewline, ``) +
            `
`
          : ``;
      return r
        ? `<pre><code class="language-` +
            xc(r) +
            `">` +
            (n ? i : xc(i, !0)) +
            `</code></pre>
`
        : `<pre><code>` +
            (n ? i : xc(i, !0)) +
            `</code></pre>
`;
    }
    blockquote({ tokens: e }) {
      return `<blockquote>
${this.parser.parse(e)}</blockquote>
`;
    }
    html({ text: e }) {
      return e;
    }
    def(e) {
      return ``;
    }
    heading({ tokens: e, depth: t }) {
      return `<h${t}>${this.parser.parseInline(e)}</h${t}>
`;
    }
    hr(e) {
      return `<hr>
`;
    }
    list(e) {
      let t = e.ordered,
        n = e.start,
        r = ``;
      for (let t = 0; t < e.items.length; t++) {
        let n = e.items[t];
        r += this.listitem(n);
      }
      let i = t ? `ol` : `ul`,
        a = t && n !== 1 ? ` start="` + n + `"` : ``;
      return (
        `<` +
        i +
        a +
        `>
` +
        r +
        `</` +
        i +
        `>
`
      );
    }
    listitem(e) {
      return `<li>${this.parser.parse(e.tokens)}</li>
`;
    }
    checkbox({ checked: e }) {
      return (
        `<input ` + (e ? `checked="" ` : ``) + `disabled="" type="checkbox"> `
      );
    }
    paragraph({ tokens: e }) {
      return `<p>${this.parser.parseInline(e)}</p>
`;
    }
    table(e) {
      let t = ``,
        n = ``;
      for (let t = 0; t < e.header.length; t++)
        n += this.tablecell(e.header[t]);
      t += this.tablerow({ text: n });
      let r = ``;
      for (let t = 0; t < e.rows.length; t++) {
        let i = e.rows[t];
        n = ``;
        for (let e = 0; e < i.length; e++) n += this.tablecell(i[e]);
        r += this.tablerow({ text: n });
      }
      return (
        (r &&= `<tbody>${r}</tbody>`),
        `<table>
<thead>
` +
          t +
          `</thead>
` +
          r +
          `</table>
`
      );
    }
    tablerow({ text: e }) {
      return `<tr>
${e}</tr>
`;
    }
    tablecell(e) {
      let t = this.parser.parseInline(e.tokens),
        n = e.header ? `th` : `td`;
      return (
        (e.align ? `<${n} align="${e.align}">` : `<${n}>`) +
        t +
        `</${n}>
`
      );
    }
    strong({ tokens: e }) {
      return `<strong>${this.parser.parseInline(e)}</strong>`;
    }
    em({ tokens: e }) {
      return `<em>${this.parser.parseInline(e)}</em>`;
    }
    codespan({ text: e }) {
      return `<code>${xc(e, !0)}</code>`;
    }
    br(e) {
      return `<br>`;
    }
    del({ tokens: e }) {
      return `<del>${this.parser.parseInline(e)}</del>`;
    }
    link({ href: e, title: t, text: n, tokens: r, autolink: i }) {
      let a = i ? xc(n, !0) : this.parser.parseInline(r),
        o = Cc(e);
      if (o === null) return a;
      e = xc(o, i);
      let s = `<a href="` + e + `"`;
      return (t && (s += ` title="` + xc(t) + `"`), (s += `>` + a + `</a>`), s);
    }
    image({ href: e, title: t, text: n, tokens: r }) {
      r && (n = this.parser.parseInline(Gc(r), this.parser.textRenderer));
      let i = Cc(e);
      if (i === null) return xc(n);
      e = i;
      let a = `<img src="${xc(e)}" alt="${xc(n)}"`;
      return (t && (a += ` title="${xc(t)}"`), (a += `>`), a);
    }
    text(e) {
      return `tokens` in e && e.tokens
        ? this.parser.parseInline(e.tokens)
        : `escaped` in e && e.escaped
          ? e.text
          : xc(e.text);
    }
  },
  qc = class {
    parser;
    strong({ text: e, tokens: t }) {
      return t ? this.parser.parseInline(t, this) : e;
    }
    em({ text: e, tokens: t }) {
      return t ? this.parser.parseInline(t, this) : e;
    }
    codespan({ text: e }) {
      return e;
    }
    del({ text: e, tokens: t }) {
      return t ? this.parser.parseInline(t, this) : e;
    }
    html({ text: e }) {
      return e;
    }
    text({ text: e }) {
      return e;
    }
    link({ text: e, tokens: t }) {
      return t ? this.parser.parseInline(t, this) : e;
    }
    image({ text: e, tokens: t }) {
      return t ? this.parser.parseInline(t, this) : e;
    }
    br() {
      return `
`;
    }
    checkbox({ raw: e }) {
      return e;
    }
  },
  Jc = class e {
    options;
    renderer;
    textRenderer;
    constructor(e) {
      ((this.options = e || Ho),
        (this.options.renderer = this.options.renderer || new Kc()),
        (this.renderer = this.options.renderer),
        (this.renderer.options = this.options),
        (this.renderer.parser = this),
        (this.textRenderer = new qc()),
        (this.textRenderer.parser = this));
    }
    static parse(t, n) {
      return new e(n).parse(t);
    }
    static parseInline(t, n) {
      return new e(n).parseInline(t);
    }
    parse(e) {
      this.renderer.parser = this;
      let t = ``;
      for (let n = 0; n < e.length; n++) {
        let r = e[n],
          i = this.options.extensions?.renderers;
        if (i && Object.hasOwn(i, r.type) && i[r.type]) {
          let e = r,
            n = i[e.type].call({ parser: this }, e);
          if (
            n !== !1 ||
            ![
              `space`,
              `hr`,
              `heading`,
              `code`,
              `table`,
              `blockquote`,
              `list`,
              `checkbox`,
              `html`,
              `def`,
              `paragraph`,
              `text`,
            ].includes(e.type)
          ) {
            t += n === !1 ? `` : (n ?? ``);
            continue;
          }
        }
        let a = r;
        switch (a.type) {
          case `space`:
            t += this.renderer.space(a);
            break;
          case `hr`:
            t += this.renderer.hr(a);
            break;
          case `heading`:
            t += this.renderer.heading(a);
            break;
          case `code`:
            t += this.renderer.code(a);
            break;
          case `table`:
            t += this.renderer.table(a);
            break;
          case `blockquote`:
            t += this.renderer.blockquote(a);
            break;
          case `list`:
            t += this.renderer.list(a);
            break;
          case `checkbox`:
            t += this.renderer.checkbox(a);
            break;
          case `html`:
            t += this.renderer.html(a);
            break;
          case `def`:
            t += this.renderer.def(a);
            break;
          case `paragraph`:
            t += this.renderer.paragraph(a);
            break;
          case `text`:
            t += this.renderer.text(a);
            break;
          default: {
            let e = `Token with "` + a.type + `" type was not found.`;
            if (this.options.silent) return (console.error(e), ``);
            throw Error(e);
          }
        }
      }
      return t;
    }
    parseInline(e, t = this.renderer) {
      this.renderer.parser = this;
      let n = ``;
      for (let r = 0; r < e.length; r++) {
        let i = e[r],
          a = this.options.extensions?.renderers;
        if (a && Object.hasOwn(a, i.type) && a[i.type]) {
          let e = a[i.type].call({ parser: this }, i);
          if (
            e !== !1 ||
            ![
              `escape`,
              `html`,
              `link`,
              `image`,
              `checkbox`,
              `strong`,
              `em`,
              `codespan`,
              `br`,
              `del`,
              `text`,
            ].includes(i.type)
          ) {
            n += e === !1 ? `` : (e ?? ``);
            continue;
          }
        }
        let o = i;
        switch (o.type) {
          case `escape`:
            n += t.text(o);
            break;
          case `html`:
            n += t.html(o);
            break;
          case `link`:
            n += t.link(o);
            break;
          case `image`:
            n += t.image(o);
            break;
          case `checkbox`:
            n += t.checkbox(o);
            break;
          case `strong`:
            n += t.strong(o);
            break;
          case `em`:
            n += t.em(o);
            break;
          case `codespan`:
            n += t.codespan(o);
            break;
          case `br`:
            n += t.br(o);
            break;
          case `del`:
            n += t.del(o);
            break;
          case `text`:
            n += t.text(o);
            break;
          default: {
            let e = `Token with "` + o.type + `" type was not found.`;
            if (this.options.silent) return (console.error(e), ``);
            throw Error(e);
          }
        }
      }
      return n;
    }
  },
  Yc = class {
    options;
    block;
    constructor(e) {
      this.options = e || Ho;
    }
    static passThroughHooks = new Set([
      `preprocess`,
      `postprocess`,
      `processAllTokens`,
      `emStrongMask`,
    ]);
    static passThroughHooksRespectAsync = new Set([
      `preprocess`,
      `postprocess`,
      `processAllTokens`,
    ]);
    preprocess(e) {
      return e;
    }
    postprocess(e) {
      return e;
    }
    processAllTokens(e) {
      return e;
    }
    emStrongMask(e) {
      return e;
    }
    provideLexer(e = this.block) {
      return e ? Wc.lex : Wc.lexInline;
    }
    provideParser(e = this.block) {
      return e ? Jc.parse : Jc.parseInline;
    }
  };
function Xc(e, t) {
  if (Array.isArray(t)) for (let n = 0; n < t.length; n++) e.push(t[n]);
  else e.push(t);
}
var Zc = new (class {
  defaults = Vo();
  options = this.setOptions;
  parse = this.parseMarkdown(!0);
  parseInline = this.parseMarkdown(!1);
  Parser = Jc;
  Renderer = Kc;
  TextRenderer = qc;
  Lexer = Wc;
  Tokenizer = Uc;
  Hooks = Yc;
  constructor(...e) {
    this.use(...e);
  }
  walkTokens(e, t) {
    let n = [];
    for (let r of e)
      switch ((Xc(n, t.call(this, r)), r.type)) {
        case `table`: {
          let e = r;
          for (let r of e.header) Xc(n, this.walkTokens(r.tokens, t));
          for (let r of e.rows)
            for (let e of r) Xc(n, this.walkTokens(e.tokens, t));
          break;
        }
        case `list`: {
          let e = r;
          Xc(n, this.walkTokens(e.items, t));
          break;
        }
        default: {
          let e = r;
          this.defaults.extensions?.childTokens?.[e.type]
            ? this.defaults.extensions.childTokens[e.type].forEach((r) => {
                if (e[r]) {
                  let i = e[r].flat(1 / 0);
                  Xc(n, this.walkTokens(i, t));
                }
              })
            : e.tokens && Xc(n, this.walkTokens(e.tokens, t));
        }
      }
    return n;
  }
  use(...e) {
    let t = this.defaults.extensions || {
      renderers: Object.create(null),
      childTokens: Object.create(null),
    };
    return (
      e.forEach((e) => {
        let n = { ...e };
        if (
          ((n.async = this.defaults.async || n.async || !1),
          e.extensions &&
            (e.extensions.forEach((e) => {
              if (!e.name) throw Error(`extension name required`);
              if (`renderer` in e) {
                let n = t.renderers[e.name];
                n
                  ? (t.renderers[e.name] = function (...t) {
                      let r = e.renderer.apply(this, t);
                      return (r === !1 && (r = n.apply(this, t)), r);
                    })
                  : (t.renderers[e.name] = e.renderer);
              }
              if (`tokenizer` in e) {
                if (!e.level || (e.level !== `block` && e.level !== `inline`))
                  throw Error(`extension level must be 'block' or 'inline'`);
                let n = t[e.level];
                (n ? n.unshift(e.tokenizer) : (t[e.level] = [e.tokenizer]),
                  e.start &&
                    (e.level === `block`
                      ? t.startBlock
                        ? t.startBlock.push(e.start)
                        : (t.startBlock = [e.start])
                      : e.level === `inline` &&
                        (t.startInline
                          ? t.startInline.push(e.start)
                          : (t.startInline = [e.start]))));
              }
              `childTokens` in e &&
                e.childTokens &&
                (t.childTokens[e.name] = e.childTokens);
            }),
            (n.extensions = t)),
          e.renderer)
        ) {
          let t = this.defaults.renderer || new Kc(this.defaults);
          for (let n in e.renderer) {
            if (!(n in t)) throw Error(`renderer '${n}' does not exist`);
            if ([`options`, `parser`].includes(n)) continue;
            let r = n,
              i = e.renderer[r],
              a = t[r];
            t[r] = (...e) => {
              let n = i.apply(t, e);
              return (
                n === !1 && (n = a.apply(t, e)),
                n === !1 ? `` : (n ?? ``)
              );
            };
          }
          n.renderer = t;
        }
        if (e.tokenizer) {
          let t = this.defaults.tokenizer || new Uc(this.defaults);
          for (let n in e.tokenizer) {
            if (!(n in t)) throw Error(`tokenizer '${n}' does not exist`);
            if ([`options`, `rules`, `lexer`].includes(n)) continue;
            let r = n,
              i = e.tokenizer[r],
              a = t[r];
            t[r] = (...e) => {
              let n = i.apply(t, e);
              return (n === !1 && (n = a.apply(t, e)), n);
            };
          }
          n.tokenizer = t;
        }
        if (e.hooks) {
          let t = this.defaults.hooks || new Yc();
          for (let n in e.hooks) {
            if (!(n in t)) throw Error(`hook '${n}' does not exist`);
            if ([`options`, `block`].includes(n)) continue;
            let r = n,
              i = e.hooks[r],
              a = t[r];
            t[r] = Yc.passThroughHooks.has(n)
              ? (e) => {
                  if (t.options.async && Yc.passThroughHooksRespectAsync.has(n))
                    return (async () => {
                      let n = await i.call(t, e);
                      return a.call(t, n);
                    })();
                  let r = i.call(t, e);
                  return a.call(t, r);
                }
              : (...e) => {
                  if (t.options.async)
                    return (async () => {
                      let n = await i.apply(t, e);
                      return (n === !1 && (n = await a.apply(t, e)), n);
                    })();
                  let n = i.apply(t, e);
                  return (n === !1 && (n = a.apply(t, e)), n);
                };
          }
          n.hooks = t;
        }
        if (e.walkTokens) {
          let t = this.defaults.walkTokens,
            r = e.walkTokens;
          n.walkTokens = function (e) {
            let n = [];
            return (Xc(n, r.call(this, e)), t && Xc(n, t.call(this, e)), n);
          };
        }
        this.defaults = { ...this.defaults, ...n };
      }),
      this
    );
  }
  setOptions(e) {
    return ((this.defaults = { ...this.defaults, ...e }), this);
  }
  lexer(e, t) {
    return Wc.lex(e, t ?? this.defaults);
  }
  parser(e, t) {
    return Jc.parse(e, t ?? this.defaults);
  }
  parseMarkdown(e) {
    return (t, n) => {
      let r = { ...n },
        i = { ...this.defaults, ...r },
        a = this.onError(!!i.silent, !!i.async);
      if (this.defaults.async === !0 && r.async === !1)
        return a(
          Error(
            `marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise.`,
          ),
        );
      if (typeof t > `u` || t === null)
        return a(Error(`marked(): input parameter is undefined or null`));
      if (typeof t != `string`)
        return a(
          Error(
            `marked(): input parameter is of type ` +
              Object.prototype.toString.call(t) +
              `, string expected`,
          ),
        );
      if ((i.hooks && ((i.hooks.options = i), (i.hooks.block = e)), i.async))
        return (async () => {
          let n = i.hooks ? await i.hooks.preprocess(t) : t,
            r = await (
              i.hooks
                ? await i.hooks.provideLexer(e)
                : e
                  ? Wc.lex
                  : Wc.lexInline
            )(n, i),
            a = i.hooks ? await i.hooks.processAllTokens(r) : r;
          i.walkTokens && (await Promise.all(this.walkTokens(a, i.walkTokens)));
          let o = await (
            i.hooks
              ? await i.hooks.provideParser(e)
              : e
                ? Jc.parse
                : Jc.parseInline
          )(a, i);
          return i.hooks ? await i.hooks.postprocess(o) : o;
        })().catch(a);
      try {
        i.hooks && (t = i.hooks.preprocess(t));
        let n = (i.hooks ? i.hooks.provideLexer(e) : e ? Wc.lex : Wc.lexInline)(
          t,
          i,
        );
        (i.hooks && (n = i.hooks.processAllTokens(n)),
          i.walkTokens && this.walkTokens(n, i.walkTokens));
        let r = (
          i.hooks ? i.hooks.provideParser(e) : e ? Jc.parse : Jc.parseInline
        )(n, i);
        return (i.hooks && (r = i.hooks.postprocess(r)), r);
      } catch (e) {
        return a(e);
      }
    };
  }
  onError(e, t) {
    return (n) => {
      if (
        ((n.message += `
Please report this to https://github.com/markedjs/marked.`),
        e)
      ) {
        let e =
          `<p>An error occurred:</p><pre>` + xc(n.message + ``, !0) + `</pre>`;
        return t ? Promise.resolve(e) : e;
      }
      if (t) return Promise.reject(n);
      throw n;
    };
  }
})();
function Qc(e, t) {
  return Zc.parse(e, t);
}
((Qc.options = Qc.setOptions =
  function (e) {
    return (Zc.setOptions(e), (Qc.defaults = Zc.defaults), Uo(Qc.defaults), Qc);
  }),
  (Qc.getDefaults = Vo),
  (Qc.defaults = Ho),
  (Qc.use = function (...e) {
    return (Zc.use(...e), (Qc.defaults = Zc.defaults), Uo(Qc.defaults), Qc);
  }),
  (Qc.walkTokens = function (e, t) {
    return Zc.walkTokens(e, t);
  }),
  (Qc.parseInline = Zc.parseInline),
  (Qc.Parser = Jc),
  (Qc.parser = Jc.parse),
  (Qc.Renderer = Kc),
  (Qc.TextRenderer = qc),
  (Qc.Lexer = Wc),
  (Qc.lexer = Wc.lex),
  (Qc.Tokenizer = Uc),
  (Qc.Hooks = Yc),
  (Qc.parse = Qc),
  Qc.options,
  Qc.setOptions,
  Qc.walkTokens,
  Qc.parseInline,
  Jc.parse,
  Wc.lex);
function $c(e, t) {
  ((this.v = e), (this.k = t));
}
function el(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function tl(e) {
  if (Array.isArray(e)) return e;
}
function nl(e, t) {
  var n =
    e == null
      ? null
      : (typeof Symbol < `u` && e[Symbol.iterator]) || e[`@@iterator`];
  if (n != null) {
    var r,
      i,
      a,
      o,
      s = [],
      c = !0,
      l = !1;
    try {
      if (((a = (n = n.call(e)).next), t === 0)) {
        if (Object(n) !== n) return;
        c = !1;
      } else
        for (
          ;
          !(c = (r = a.call(n)).done) && (s.push(r.value), s.length !== t);
          c = !0
        );
    } catch (e) {
      ((l = !0), (i = e));
    } finally {
      try {
        if (!c && n.return != null && ((o = n.return()), Object(o) !== o))
          return;
      } finally {
        if (l) throw i;
      }
    }
    return s;
  }
}
function rl() {
  throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function il(e, t) {
  return tl(e) || nl(e, t) || al(e, t) || rl();
}
function al(e, t) {
  if (e) {
    if (typeof e == `string`) return el(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return (
      n === `Object` && e.constructor && (n = e.constructor.name),
      n === `Map` || n === `Set`
        ? Array.from(e)
        : n === `Arguments` ||
            /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
          ? el(e, t)
          : void 0
    );
  }
}
function ol(e) {
  var t, n;
  function r(t, n) {
    try {
      var a = e[t](n),
        o = a.value,
        s = o instanceof $c;
      Promise.resolve(s ? o.v : o).then(
        function (n) {
          if (s) {
            var c = t === `return` && o.k ? t : `next`;
            if (!o.k || n.done) return r(c, n);
            n = e[c](n).value;
          }
          i(!!a.done, n);
        },
        function (e) {
          r(`throw`, e);
        },
      );
    } catch (e) {
      i(2, e);
    }
  }
  function i(e, i) {
    (e === 2 ? t.reject(i) : t.resolve({ value: i, done: e }),
      (t = t.next) ? r(t.key, t.arg) : (n = null));
  }
  ((this._invoke = function (e, i) {
    return new Promise(function (a, o) {
      var s = { key: e, arg: i, resolve: a, reject: o, next: null };
      n ? (n = n.next = s) : ((t = n = s), r(e, i));
    });
  }),
    typeof e.return != `function` && (this.return = void 0));
}
((ol.prototype[
  (typeof Symbol == `function` && Symbol.asyncIterator) || `@@asyncIterator`
] = function () {
  return this;
}),
  (ol.prototype.next = function (e) {
    return this._invoke(`next`, e);
  }),
  (ol.prototype.throw = function (e) {
    return this._invoke(`throw`, e);
  }),
  (ol.prototype.return = function (e) {
    return this._invoke(`return`, e);
  }));
var sl = Object.entries,
  cl = Object.keys,
  ll = Object.setPrototypeOf,
  ul = Object.isFrozen,
  dl = Object.getPrototypeOf,
  fl = Object.getOwnPropertyDescriptor,
  pl = Object.freeze,
  ml = Object.seal,
  hl = Object.create,
  gl = typeof Reflect < `u` && Reflect,
  _l = gl.apply,
  vl = gl.construct;
((pl ||= function (e) {
  return e;
}),
  (ml ||= function (e) {
    return e;
  }),
  (_l ||= function (e, t) {
    var n = [...arguments].slice(2);
    return e.apply(t, n);
  }),
  (vl ||= function (e) {
    return new e(...[...arguments].slice(1));
  }));
var yl = Jl(Array.prototype.forEach),
  bl = Jl(Array.prototype.lastIndexOf),
  xl = Jl(Array.prototype.pop),
  Sl = Jl(Array.prototype.push),
  Cl = Jl(Array.prototype.slice),
  wl = Jl(Array.prototype.splice),
  Tl = Array.isArray,
  El = Yl(Set),
  Dl = Jl(Set.prototype.add),
  Ol = Jl(Set.prototype.has),
  kl = Jl(Set.prototype.delete),
  Al = Yl(Map),
  jl = Jl(Map.prototype.get),
  Ml = Jl(Map.prototype.set),
  Nl = Jl(String.prototype.toLowerCase),
  Pl = Jl(String.prototype.toString),
  Fl = Jl(String.prototype.match),
  Il = Jl(String.prototype.replace),
  Ll = Jl(String.prototype.indexOf),
  Rl = Jl(String.prototype.trim),
  zl = Jl(Number.prototype.toString),
  Bl = Jl(Boolean.prototype.toString),
  Vl = typeof BigInt > `u` ? null : Jl(BigInt.prototype.toString),
  Hl = typeof Symbol > `u` ? null : Jl(Symbol.prototype.toString),
  Ul = Jl(Object.prototype.hasOwnProperty),
  Wl = Jl(Object.prototype.toString),
  Gl = RegExp.prototype.test,
  Kl = function (e, t) {
    return (e instanceof RegExp && (e.lastIndex = 0), _l(Gl, e, [t]));
  },
  ql = Yl(TypeError);
function Jl(e) {
  return function (t) {
    var n = [...arguments].slice(1);
    return _l(e, t, n);
  };
}
function Yl(e) {
  return function () {
    return vl(e, [...arguments]);
  };
}
function Xl(e, t) {
  let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : Nl;
  if ((ll && ll(e, null), !Tl(t))) return e;
  let r = t.length;
  for (; r--; ) {
    let i = t[r];
    if (typeof i == `string`) {
      let e = n(i);
      e !== i && (ul(t) || (t[r] = e), (i = e));
    }
    e[i] = !0;
  }
  return e;
}
function Zl(e) {
  for (let t = 0; t < e.length; t++) Ul(e, t) || (e[t] = null);
  return e;
}
function Ql(e) {
  let t = hl(null);
  for (let r of sl(e)) {
    var n = il(r, 2);
    let i = n[0],
      a = n[1];
    Ul(e, i) &&
      (t[i] = Tl(a)
        ? Zl(a)
        : a && typeof a == `object` && a.constructor === Object
          ? Ql(a)
          : a);
  }
  return t;
}
function $l(e) {
  let t = hl(null),
    n = cl(e),
    r = n.length;
  for (; r--; ) t[n[r]] = e[n[r]];
  return t;
}
function eu(e) {
  switch (typeof e) {
    case `string`:
      return e;
    case `number`:
      return zl(e);
    case `boolean`:
      return Bl(e);
    case `bigint`:
      return Vl ? Vl(e) : `0`;
    case `symbol`:
      return Hl ? Hl(e) : `Symbol()`;
    case `undefined`:
      return Wl(e);
    case `function`:
    case `object`: {
      if (e === null) return Wl(e);
      let t = e,
        n = tu(t, `toString`);
      if (typeof n == `function`) {
        let e = n(t);
        return typeof e == `string` ? e : Wl(e);
      }
      return Wl(e);
    }
    default:
      return Wl(e);
  }
}
function tu(e, t) {
  for (; e !== null; ) {
    let n = fl(e, t);
    if (n) {
      if (n.get) return Jl(n.get);
      if (typeof n.value == `function`) return Jl(n.value);
    }
    e = dl(e);
  }
  function n() {
    return null;
  }
  return n;
}
function nu(e, t) {
  for (; e !== null; ) {
    let n = fl(e, t);
    if (n) return n.get ? Jl(n.get) : null;
    e = dl(e);
  }
  return null;
}
function ru(e) {
  if (!e) return !1;
  try {
    return (Kl(e, ``), !0);
  } catch {
    return !1;
  }
}
var iu = pl(
    `a.abbr.acronym.address.area.article.aside.audio.b.bdi.bdo.big.blink.blockquote.body.br.button.canvas.caption.center.cite.code.col.colgroup.content.data.datalist.dd.decorator.del.details.dfn.dialog.dir.div.dl.dt.element.em.fieldset.figcaption.figure.font.footer.form.h1.h2.h3.h4.h5.h6.head.header.hgroup.hr.html.i.img.input.ins.kbd.label.legend.li.main.map.mark.marquee.menu.menuitem.meter.nav.nobr.ol.optgroup.option.output.p.picture.pre.progress.q.rp.rt.ruby.s.samp.search.section.select.shadow.slot.small.source.spacer.span.strike.strong.style.sub.summary.sup.table.tbody.td.template.textarea.tfoot.th.thead.time.tr.track.tt.u.ul.var.video.wbr`.split(
      `.`,
    ),
  ),
  au = pl(
    `svg.a.altglyph.altglyphdef.altglyphitem.animatecolor.animatemotion.animatetransform.circle.clippath.defs.desc.ellipse.filter.font.g.glyph.glyphref.hkern.image.line.lineargradient.marker.mask.metadata.mpath.path.pattern.polygon.polyline.radialgradient.rect.stop.style.switch.symbol.text.textpath.title.tref.tspan.view.vkern`.split(
      `.`,
    ),
  ),
  ou = pl([
    `feBlend`,
    `feColorMatrix`,
    `feComponentTransfer`,
    `feComposite`,
    `feConvolveMatrix`,
    `feDiffuseLighting`,
    `feDisplacementMap`,
    `feDistantLight`,
    `feDropShadow`,
    `feFlood`,
    `feFuncA`,
    `feFuncB`,
    `feFuncG`,
    `feFuncR`,
    `feGaussianBlur`,
    `feImage`,
    `feMerge`,
    `feMergeNode`,
    `feMorphology`,
    `feOffset`,
    `fePointLight`,
    `feSpecularLighting`,
    `feSpotLight`,
    `feTile`,
    `feTurbulence`,
  ]),
  su = pl([
    `animate`,
    `color-profile`,
    `cursor`,
    `discard`,
    `font-face`,
    `font-face-format`,
    `font-face-name`,
    `font-face-src`,
    `font-face-uri`,
    `foreignobject`,
    `hatch`,
    `hatchpath`,
    `mesh`,
    `meshgradient`,
    `meshpatch`,
    `meshrow`,
    `missing-glyph`,
    `script`,
    `set`,
    `solidcolor`,
    `unknown`,
    `use`,
  ]),
  cu = pl(
    `math.menclose.merror.mfenced.mfrac.mglyph.mi.mlabeledtr.mmultiscripts.mn.mo.mover.mpadded.mphantom.mroot.mrow.ms.mspace.msqrt.mstyle.msub.msup.msubsup.mtable.mtd.mtext.mtr.munder.munderover.mprescripts`.split(
      `.`,
    ),
  ),
  lu = pl([
    `maction`,
    `maligngroup`,
    `malignmark`,
    `mlongdiv`,
    `mscarries`,
    `mscarry`,
    `msgroup`,
    `mstack`,
    `msline`,
    `msrow`,
    `semantics`,
    `annotation`,
    `annotation-xml`,
    `mprescripts`,
    `none`,
  ]),
  uu = pl([`#text`]),
  du = pl(
    `accept.action.align.alt.autocapitalize.autocomplete.autopictureinpicture.autoplay.background.bgcolor.border.capture.cellpadding.cellspacing.checked.cite.class.clear.color.cols.colspan.command.commandfor.controls.controlslist.coords.crossorigin.datetime.decoding.default.dir.disabled.disablepictureinpicture.disableremoteplayback.download.draggable.enctype.enterkeyhint.exportparts.face.for.headers.height.hidden.high.href.hreflang.id.inert.inputmode.integrity.ismap.kind.label.lang.list.loading.loop.low.max.maxlength.media.method.min.minlength.multiple.muted.name.nonce.noshade.novalidate.nowrap.open.optimum.part.pattern.placeholder.playsinline.popover.popovertarget.popovertargetaction.poster.preload.pubdate.radiogroup.readonly.rel.required.rev.reversed.role.rows.rowspan.spellcheck.scope.selected.shape.size.sizes.slot.span.srclang.start.src.srcset.step.style.summary.tabindex.title.translate.type.usemap.valign.value.width.wrap.xmlns`.split(
      `.`,
    ),
  ),
  fu = pl(
    `accent-height.accumulate.additive.alignment-baseline.amplitude.ascent.attributename.attributetype.azimuth.basefrequency.baseline-shift.begin.bias.by.class.clip.clippathunits.clip-path.clip-rule.color.color-interpolation.color-interpolation-filters.color-profile.color-rendering.cx.cy.d.dx.dy.diffuseconstant.direction.display.divisor.dominant-baseline.dur.edgemode.elevation.end.exponent.fill.fill-opacity.fill-rule.filter.filterunits.flood-color.flood-opacity.font-family.font-size.font-size-adjust.font-stretch.font-style.font-variant.font-weight.fx.fy.g1.g2.glyph-name.glyphref.gradientunits.gradienttransform.height.href.id.image-rendering.in.in2.intercept.k.k1.k2.k3.k4.kerning.keypoints.keysplines.keytimes.lang.lengthadjust.letter-spacing.kernelmatrix.kernelunitlength.lighting-color.local.marker-end.marker-mid.marker-start.markerheight.markerunits.markerwidth.maskcontentunits.maskunits.max.mask.mask-type.media.method.mode.min.name.numoctaves.offset.operator.opacity.order.orient.orientation.origin.overflow.paint-order.path.pathlength.patterncontentunits.patterntransform.patternunits.pointer-events.points.preservealpha.preserveaspectratio.primitiveunits.r.rx.ry.radius.refx.refy.repeatcount.repeatdur.restart.result.rotate.scale.seed.shape-rendering.slope.specularconstant.specularexponent.spreadmethod.startoffset.stddeviation.stitchtiles.stop-color.stop-opacity.stroke-dasharray.stroke-dashoffset.stroke-linecap.stroke-linejoin.stroke-miterlimit.stroke-opacity.stroke.stroke-width.style.surfacescale.systemlanguage.tabindex.tablevalues.targetx.targety.transform.transform-origin.text-anchor.text-decoration.text-orientation.text-rendering.textlength.type.u1.u2.unicode.values.vector-effect.viewbox.visibility.version.vert-adv-y.vert-origin-x.vert-origin-y.width.word-spacing.wrap.writing-mode.xchannelselector.ychannelselector.x.x1.x2.xmlns.y.y1.y2.z.zoomandpan`.split(
      `.`,
    ),
  ),
  pu = pl(
    `accent.accentunder.align.bevelled.close.columnalign.columnlines.columnspacing.columnspan.denomalign.depth.dir.display.displaystyle.encoding.fence.frame.height.href.id.largeop.length.linethickness.lquote.lspace.mathbackground.mathcolor.mathsize.mathvariant.maxsize.minsize.movablelimits.notation.numalign.open.rowalign.rowlines.rowspacing.rowspan.rspace.rquote.scriptlevel.scriptminsize.scriptsizemultiplier.selection.separator.separators.stretchy.subscriptshift.supscriptshift.symmetric.voffset.width.xmlns`.split(
      `.`,
    ),
  ),
  mu = pl([`xlink:href`, `xml:id`, `xlink:title`, `xml:space`, `xmlns:xlink`]),
  hu = ml(/{{[\w\W]*|^[\w\W]*}}/g),
  gu = ml(/<%[\w\W]*|^[\w\W]*%>/g),
  _u = ml(/\${[\w\W]*/g),
  vu = ml(/{{|}}|\${|<%|%>/),
  yu = ml(/[^\t\n\f\r ]/),
  bu = ml(/\u0000/g),
  xu = ml(/^data-[\-\w.\u00B7-\uFFFF]+$/),
  Su = ml(/^aria-[\-\w]+$/),
  Cu = ml(
    /^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i,
  ),
  wu = ml(/^(?:\w+script|data):/i),
  Tu = ml(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g),
  Eu = ml(/^html$/i),
  Du = ml(/^[a-z][.\w]*(-[.\w]+)+$/i),
  Ou = ml(/<[/\w!]/g),
  ku = ml(/<[/\w]/g),
  Au = ml(/<[/\w]|^-?>|--!?>|<!-$/g),
  ju = ml(/<\/no(script|embed|frames)/i),
  Mu = ml(/\/>/i),
  Nu = ml(
    /((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i,
  ),
  Pu = ml(/^[\r\n\t ]+/),
  Fu = {
    element: 1,
    text: 3,
    processingInstruction: 7,
    comment: 8,
    document: 9,
    documentFragment: 11,
  },
  Iu = pl(
    Xl({}, [
      `style`,
      `script`,
      `xmp`,
      `iframe`,
      `noembed`,
      `noframes`,
      `plaintext`,
      `noscript`,
    ]),
  ),
  Lu = pl(Xl({}, [`textarea`, `title`])),
  Ru = pl(
    Xl({}, [
      `area`,
      `base`,
      `basefont`,
      `bgsound`,
      `br`,
      `col`,
      `embed`,
      `frame`,
      `hr`,
      `img`,
      `input`,
      `keygen`,
      `link`,
      `meta`,
      `param`,
      `source`,
      `track`,
      `wbr`,
    ]),
  ),
  zu = function () {
    return typeof window > `u` ? null : window;
  },
  Bu = function (e, t) {
    if (typeof e != `object` || typeof e.createPolicy != `function`)
      return null;
    let n = null,
      r = `data-tt-policy-suffix`;
    t && t.hasAttribute(r) && (n = t.getAttribute(r));
    let i = `dompurify` + (n ? `#` + n : ``);
    try {
      return e.createPolicy(i, {
        createHTML(e) {
          return e;
        },
        createScriptURL(e) {
          return e;
        },
      });
    } catch {
      return (
        console.warn(`TrustedTypes policy ` + i + ` could not be created.`),
        null
      );
    }
  },
  Vu = function () {
    return {
      afterSanitizeAttributes: [],
      afterSanitizeElements: [],
      afterSanitizeShadowDOM: [],
      beforeSanitizeAttributes: [],
      beforeSanitizeElements: [],
      beforeSanitizeShadowDOM: [],
      uponSanitizeAttribute: [],
      uponSanitizeElement: [],
      uponSanitizeShadowNode: [],
    };
  },
  Hu = function (e, t, n, r) {
    return Ul(e, t) && Tl(e[t])
      ? Xl(r.base ? $l(r.base) : {}, e[t], r.transform)
      : n;
  },
  Uu = function (e, t, n) {
    let r = Ul(e, t) ? e[t] : void 0;
    return r && typeof r == `object` ? Ql(r) : n;
  };
function Wu() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : zu(),
    t = (e) => Wu(e);
  if (
    ((t.version = `3.5.0`),
    (t.removed = []),
    !e || !e.document || e.document.nodeType !== Fu.document || !e.Element)
  )
    return ((t.isSupported = !1), t);
  let n = e.document,
    r = n,
    i = r.currentScript,
    a = e.HTMLTemplateElement,
    o = e.Node,
    s = e.Element,
    c = e.NodeFilter,
    l = e.DOMParser,
    u = e.trustedTypes,
    d = s.prototype,
    f = tu(d, `cloneNode`),
    p = tu(d, `remove`),
    m = tu(d, `removeChild`),
    h = tu(d, `removeAttributeNode`),
    g = tu(d, `nextSibling`),
    _ = tu(d, `childNodes`),
    v = tu(d, `parentNode`),
    y = tu(d, `shadowRoot`),
    b = tu(d, `attributes`),
    x = o && o.prototype ? tu(o.prototype, `nodeType`) : null,
    S = o && o.prototype ? tu(o.prototype, `nodeName`) : null,
    C = o && o.prototype ? tu(o.prototype, `ownerDocument`) : null,
    w = function (e) {
      return x ? x(e) : e.nodeType;
    },
    T = function (e) {
      return S ? S(e) : e.nodeName;
    },
    E = nu(d, `namespaceURI`),
    D = function (e) {
      return E ? E(e) : e.namespaceURI;
    },
    ee = function (e) {
      return w(e) === Fu.element ? b(e) : null;
    };
  if (typeof a == `function`) {
    let e = n.createElement(`template`);
    e.content && e.content.ownerDocument && (n = e.content.ownerDocument);
  }
  let O,
    k = ``,
    te,
    ne = !1,
    re = 0,
    ie = function () {
      if (re > 0)
        throw ql(
          `A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.`,
        );
    },
    ae = function (e) {
      (ie(), re++);
      try {
        return O.createHTML(e);
      } finally {
        re--;
      }
    },
    oe = function (e) {
      return O && Ge ? ae(e) : e;
    },
    se = function (e) {
      (ie(), re++);
      try {
        return O.createScriptURL(e);
      } finally {
        re--;
      }
    },
    ce = function () {
      return ((ne ||= ((te = Bu(u, i)), !0)), te);
    },
    le = n,
    ue = le.implementation,
    de = le.createNodeIterator,
    fe = le.createDocumentFragment,
    pe = le.getElementsByTagName,
    me = r.importNode,
    he = Vu();
  t.isSupported =
    typeof sl == `function` &&
    typeof v == `function` &&
    ue &&
    ue.createHTMLDocument !== void 0;
  let ge = hu,
    _e = gu,
    ve = _u,
    ye = xu,
    be = Su,
    xe = wu,
    Se = Tu,
    Ce = Du,
    we = Cu,
    Te = null,
    Ee = Xl({}, [...iu, ...au, ...ou, ...cu, ...uu]),
    A = null,
    De = Xl({}, [...du, ...fu, ...pu, ...mu]),
    Oe = null,
    ke = null,
    Ae = null,
    je = Object.seal(
      hl(null, {
        tagCheck: {
          writable: !0,
          configurable: !1,
          enumerable: !0,
          value: null,
        },
        attributeCheck: {
          writable: !0,
          configurable: !1,
          enumerable: !0,
          value: null,
        },
      }),
    ),
    Me = !0,
    Ne = !0,
    Pe = !1,
    Fe = !0,
    Ie = !1,
    Le = !0,
    Re = !1,
    ze = !1,
    Be = null,
    Ve = null,
    He = !1,
    Ue = !1,
    We = !1,
    Ge = !1,
    Ke = !0,
    qe = !1,
    Je = `user-content-`,
    Ye = !0,
    Xe = !1,
    Ze = null,
    Qe = null,
    $e = !1,
    et = null,
    j = Xl(
      {},
      `annotation-xml.audio.colgroup.desc.foreignobject.head.iframe.math.mi.mn.mo.ms.mtext.noembed.noframes.noscript.plaintext.script.selectedcontent.style.svg.template.thead.title.video.xmp`.split(
        `.`,
      ),
    ),
    M = null,
    tt = Xl({}, [`audio`, `video`, `img`, `source`, `image`, `track`]),
    nt = null,
    rt = Xl({}, [
      `alt`,
      `class`,
      `for`,
      `id`,
      `label`,
      `name`,
      `pattern`,
      `placeholder`,
      `role`,
      `summary`,
      `title`,
      `value`,
      `style`,
      `xmlns`,
    ]),
    it = `http://www.w3.org/1998/Math/MathML`,
    at = `http://www.w3.org/2000/svg`,
    ot = `http://www.w3.org/1999/xhtml`,
    st = ot,
    ct = !1,
    lt = null,
    ut = Xl({}, [it, at, ot], Pl),
    dt = pl(Xl({}, [`mi`, `mo`, `mn`, `ms`, `mtext`])),
    ft = null,
    pt = pl(Xl({}, [`annotation-xml`])),
    N = null,
    mt = pl(hl(null)),
    ht = Xl({}, [`title`, `style`, `font`, `a`, `script`]),
    gt = null,
    _t = [`application/xhtml+xml`, `text/html`],
    vt = null,
    yt = null,
    bt = null,
    xt = n.createElement(`form`),
    St = function (e) {
      return e instanceof RegExp || e instanceof Function;
    },
    Ct = function () {
      let e =
        arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
      ((e && typeof e == `object`) || (e = {}),
        (e = Ql(e)),
        (gt =
          _t.indexOf(e.PARSER_MEDIA_TYPE) === -1
            ? `text/html`
            : e.PARSER_MEDIA_TYPE),
        (vt = gt === `application/xhtml+xml` ? Pl : Nl),
        (Te = Hu(e, `ALLOWED_TAGS`, Ee, { transform: vt })),
        (A = Hu(e, `ALLOWED_ATTR`, De, { transform: vt })),
        (lt = Hu(e, `ALLOWED_NAMESPACES`, ut, { transform: Pl })),
        (nt = Hu(e, `ADD_URI_SAFE_ATTR`, rt, { transform: vt, base: rt })),
        (M = Hu(e, `ADD_DATA_URI_TAGS`, tt, { transform: vt, base: tt })),
        (et = Hu(e, `FORBID_CONTENTS`, j, { transform: vt })),
        (ke = Hu(e, `FORBID_TAGS`, hl(null), { transform: vt })),
        (Ae = Hu(e, `FORBID_ATTR`, hl(null), { transform: vt })),
        ($e = Ul(e, `USE_PROFILES`)
          ? e.USE_PROFILES && typeof e.USE_PROFILES == `object`
            ? Ql(e.USE_PROFILES)
            : e.USE_PROFILES
          : !1),
        (Me = e.ALLOW_ARIA_ATTR !== !1),
        (Ne = e.ALLOW_DATA_ATTR !== !1),
        (Pe = e.ALLOW_UNKNOWN_PROTOCOLS || !1),
        (Fe = e.ALLOW_SELF_CLOSE_IN_ATTR !== !1),
        (Ie = e.SAFE_FOR_TEMPLATES || !1),
        (Le = e.SAFE_FOR_XML !== !1),
        (Re = e.WHOLE_DOCUMENT || !1),
        (Ue = e.RETURN_DOM || !1),
        (We = e.RETURN_DOM_FRAGMENT || !1),
        (Ge = e.RETURN_TRUSTED_TYPE || !1),
        (He = e.FORCE_BODY || !1),
        (Ke = e.SANITIZE_DOM !== !1),
        (qe = e.SANITIZE_NAMED_PROPS || !1),
        (Ye = e.KEEP_CONTENT !== !1),
        (Xe = e.IN_PLACE || !1),
        (we = ru(e.ALLOWED_URI_REGEXP) ? e.ALLOWED_URI_REGEXP : Cu),
        (st = typeof e.NAMESPACE == `string` ? e.NAMESPACE : ot),
        (ft = Uu(e, `MATHML_TEXT_INTEGRATION_POINTS`, dt)),
        (N = Uu(e, `HTML_INTEGRATION_POINTS`, pt)));
      let t = Uu(e, `CUSTOM_ELEMENT_HANDLING`, mt);
      if (
        ((Oe = hl(null)),
        Ul(t, `tagNameCheck`) &&
          St(t.tagNameCheck) &&
          (Oe.tagNameCheck = t.tagNameCheck),
        Ul(t, `attributeNameCheck`) &&
          St(t.attributeNameCheck) &&
          (Oe.attributeNameCheck = t.attributeNameCheck),
        Ul(t, `allowCustomizedBuiltInElements`) &&
          typeof t.allowCustomizedBuiltInElements == `boolean` &&
          (Oe.allowCustomizedBuiltInElements =
            t.allowCustomizedBuiltInElements),
        ml(Oe),
        Ie && (Ne = !1),
        We && (Ue = !0),
        $e &&
          ((Ul(e, `ALLOWED_TAGS`) || Ul(e, `ALLOWED_ATTR`)) &&
            typeof console < `u` &&
            typeof console.warn == `function` &&
            console.warn(
              `DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together.`,
            ),
          (Te = Xl({}, uu)),
          (A = hl(null)),
          $e.html === !0 && (Xl(Te, iu), Xl(A, du)),
          $e.svg === !0 && (Xl(Te, au), Xl(A, fu), Xl(A, mu)),
          $e.svgFilters === !0 && (Xl(Te, ou), Xl(A, fu), Xl(A, mu)),
          $e.mathMl === !0 && (Xl(Te, cu), Xl(A, pu), Xl(A, mu))),
        (je.tagCheck = null),
        (je.attributeCheck = null),
        Ul(e, `ADD_TAGS`) &&
          (typeof e.ADD_TAGS == `function`
            ? (je.tagCheck = e.ADD_TAGS)
            : Tl(e.ADD_TAGS) &&
              (Te === Ee && (Te = $l(Te)), Xl(Te, e.ADD_TAGS, vt))),
        Ul(e, `ADD_ATTR`) &&
          (typeof e.ADD_ATTR == `function`
            ? (je.attributeCheck = e.ADD_ATTR)
            : Tl(e.ADD_ATTR) &&
              (A === De && (A = $l(A)), Xl(A, e.ADD_ATTR, vt))),
        Ul(e, `ADD_FORBID_CONTENTS`) &&
          Tl(e.ADD_FORBID_CONTENTS) &&
          (et === j && (et = $l(et)), Xl(et, e.ADD_FORBID_CONTENTS, vt)),
        Ye && (Te[`#text`] = !0),
        Re && Xl(Te, [`html`, `head`, `body`]),
        Te.table && ((Te.tbody = !0), delete ke.tbody),
        e.TRUSTED_TYPES_POLICY)
      ) {
        if (typeof e.TRUSTED_TYPES_POLICY.createHTML != `function`)
          throw ql(
            `TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.`,
          );
        if (typeof e.TRUSTED_TYPES_POLICY.createScriptURL != `function`)
          throw ql(
            `TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.`,
          );
        let t = O;
        O = e.TRUSTED_TYPES_POLICY;
        try {
          k = ae(``);
        } catch (e) {
          throw ((O = t), e);
        }
      } else
        e.TRUSTED_TYPES_POLICY === null
          ? ((O = void 0), (k = ``))
          : (O === void 0 && (O = ce()),
            O && typeof k == `string` && (k = ae(``)));
      yt = pl(e);
    },
    wt = Xl({}, [...au, ...ou, ...su]),
    Tt = Xl({}, [...cu, ...lu]),
    Et = function (e, t, n) {
      return t === ot
        ? e === `svg`
        : t === it
          ? e === `svg` && (n === `annotation-xml` || ft[n])
          : !!wt[e];
    },
    Dt = function (e, t, n) {
      return t === ot
        ? e === `math`
        : t === at
          ? e === `math` && N[n]
          : !!Tt[e];
    },
    Ot = function (e, t, n) {
      return (t === at && !N[n]) || (t === it && !ft[n])
        ? !1
        : !Tt[e] && (ht[e] || !wt[e]);
    },
    kt = function (e) {
      let t = D(e),
        n = Nl(T(e)),
        r = v(e),
        i = st,
        a = `template`;
      return (
        r && w(r) === Fu.element && ((i = D(r)), (a = Nl(T(r)))),
        lt[t]
          ? t === at
            ? Et(n, i, a)
            : t === it
              ? Dt(n, i, a)
              : t === ot
                ? Ot(n, i, a)
                : gt === `application/xhtml+xml`
          : !1
      );
    },
    At = function (e) {
      (Sl(t.removed, { element: e }), Wt(e));
      try {
        v(e).removeChild(e);
      } catch {
        if ((p(e), !v(e)))
          throw ql(
            `a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place`,
          );
      }
    },
    jt = function (e, t, n) {
      try {
        h(e, t);
      } catch {
        try {
          e.removeAttribute(n);
        } catch {}
      }
    },
    Mt = function (e) {
      It(e);
      let t = _(e);
      (t &&
        yl(Cl(t), (t) => {
          try {
            m(e, t);
          } catch {}
        }),
        w(e) === Fu.element && Pt(e, !1));
    },
    Nt = function (e, n, r) {
      if (!r)
        try {
          r = n.getAttributeNode(e);
        } catch {
          r = null;
        }
      if ((Sl(t.removed, { attribute: r || null, from: n }), r)) jt(n, r, e);
      else
        try {
          n.removeAttribute(e);
        } catch {}
      if (e === `is`) {
        if (Ue || We)
          try {
            At(n);
          } catch {}
        else
          try {
            n.setAttribute(e, ``);
          } catch {}
      }
    },
    Pt = function (e, t) {
      let n = b(e);
      if (n)
        for (let r = n.length - 1; r >= 0; --r) {
          let i = n[r],
            a = i && i.name;
          typeof a == `string` && !(t && A[vt(a)]) && jt(e, i, a);
        }
    },
    Ft = function (e, t) {
      let n = arguments.length > 2 && arguments[2] !== void 0 && arguments[2],
        r = [e];
      for (; r.length > 0; ) {
        let e = r.pop();
        if (t(e) === !1) continue;
        if (n && w(e) === Fu.element) {
          let t = y(e);
          nn(t) && r.push(t);
        }
        let i = _(e);
        if (i) for (let e = i.length - 1; e >= 0; --e) r.push(i[e]);
      }
    },
    It = function (e) {
      Ft(e, (e) => {
        w(e) === Fu.element && Pt(e, !0);
      });
    },
    Lt = function (e) {
      let t = [];
      return (
        Ft(
          e,
          (e) => {
            t.push(e);
          },
          !0,
        ),
        t
      );
    },
    Rt = function (e, t) {
      let n = El();
      (yl(Lt(e), (e) => {
        w(e) === Fu.element && Dl(n, e);
      }),
        yl(t, (e) => {
          w(e) === Fu.element && !Ol(n, e) && Pt(e, !0);
        }));
    },
    zt = function (e, n) {
      let r = !1;
      return (
        yl(t.removed, (t) => {
          t.element && ((r ||= t.element === e), It(t.element));
        }),
        Rt(e, n),
        r
      );
    },
    Bt = function (e, t) {
      (Mt(e), zt(e, t));
    },
    Vt = function (e, t) {
      let n = Ze,
        r = null,
        i = () => (
          r ||
            ((r = El()),
            yl(t, (e) => {
              Dl(r, e);
            })),
          r
        );
      for (let t = 0; ; t++) {
        let r = Lt(e),
          a = [e],
          o = !1;
        if (
          (yl(r, (e) => {
            w(e) === Fu.documentFragment
              ? Sl(a, e)
              : !o && !Ol(n, e) && (o = Ol(i(), e));
          }),
          !o)
        )
          return;
        if (t >= 8)
          throw ql(
            `the tree kept changing during in-place sanitization; refusing to return it`,
          );
        yl(a, (t, n) => {
          Ht(t, n > 0, e, i());
        });
      }
    },
    Ht = function (e, t, n, r) {
      let i = Jt(e),
        a;
      for (; (a = i.nextNode()); )
        Ol(r, a) &&
          !Ol(Ze, a) &&
          (t && P(he.uponSanitizeShadowNode, a, null), vn(a, n));
    },
    Ut = function (e) {
      if (!Ze) return;
      Dl(Ze, e);
      let t = jl(Qe, e);
      if (t !== void 0) {
        if (t >= 8)
          throw ql(
            `the tree kept changing during in-place sanitization; refusing to return it`,
          );
        Ml(Qe, e, t + 1);
      }
    },
    Wt = function (e) {
      Ze && (kl(Ze, e), jl(Qe, e) === void 0 && Ml(Qe, e, 0));
    },
    Gt = function (e, t) {
      return Le
        ? e === `patchsrc` || (e === `for` && t !== `label` && t !== `output`)
        : !1;
    },
    Kt = function (e) {
      Le &&
        Ft(e, (e) => {
          let t = w(e);
          if (
            t === Fu.processingInstruction ||
            (t === Fu.comment && Kl(ku, e.data))
          ) {
            try {
              p(e);
            } catch {}
            return !1;
          }
          if (t === Fu.element) {
            let t = e,
              n = vt(T(e));
            try {
              (t.hasAttribute &&
                t.hasAttribute(`patchsrc`) &&
                t.removeAttribute(`patchsrc`),
                t.hasAttribute &&
                  t.hasAttribute(`for`) &&
                  Gt(`for`, n) &&
                  t.removeAttribute(`for`));
            } catch {}
          }
          return !0;
        });
    },
    qt = function (e) {
      let t = null,
        r = null;
      if (He) e = `<remove></remove>` + e;
      else {
        let t = Fl(e, Pu);
        r = t && t[0];
      }
      gt === `application/xhtml+xml` &&
        st === ot &&
        (e =
          `<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>` +
          e +
          `</body></html>`);
      let i = O ? ae(e) : e;
      if (st === ot)
        try {
          t = new l().parseFromString(i, gt);
        } catch {}
      if (!t || !t.documentElement) {
        t = ue.createDocument(st, `template`, null);
        try {
          t.documentElement.innerHTML = ct ? k : i;
        } catch {}
      }
      let a = t.body || t.documentElement;
      return (
        e && r && a.insertBefore(n.createTextNode(r), a.childNodes[0] || null),
        st === ot
          ? pe.call(t, Re ? `html` : `body`)[0]
          : Re
            ? t.documentElement
            : a
      );
    },
    Jt = function (e) {
      let t = arguments.length > 1 && arguments[1] !== void 0 && arguments[1],
        n = C ? C(e) : e.ownerDocument;
      return de.call(
        n || e,
        e,
        (t ? 0 : c.SHOW_ELEMENT) |
          c.SHOW_COMMENT |
          c.SHOW_TEXT |
          c.SHOW_PROCESSING_INSTRUCTION |
          c.SHOW_CDATA_SECTION,
        null,
      );
    },
    Yt = function (e) {
      return (
        (e = Il(e, ge, ` `)),
        (e = Il(e, _e, ` `)),
        (e = Il(e, ve, ` `)),
        e
      );
    },
    Xt = function (e) {
      $t(e);
      let t = e.querySelectorAll?.call(e, `template`);
      t &&
        yl(t, (e) => {
          nn(e.content) && Xt(e.content);
        });
    },
    Zt = Xl({}, [
      `caption`,
      `colgroup`,
      `col`,
      `thead`,
      `tbody`,
      `tfoot`,
      `tr`,
      `td`,
      `th`,
      `style`,
      `script`,
      `template`,
    ]),
    Qt = function (e) {
      if (gt === `application/xhtml+xml`) return;
      let t = e.querySelectorAll?.call(
        e,
        `table,tbody,thead,tfoot,tr,colgroup`,
      );
      t &&
        t.length !== 0 &&
        yl(t, (t) => {
          yl(Cl(_(t)), (n) => {
            let r = w(n);
            if (
              !(r === Fu.text
                ? Kl(yu, n.data)
                : r === Fu.element && !Zt[Nl(T(n))])
            )
              return;
            let i = t;
            for (; i && Nl(T(i)) !== `table`; ) i = i === e ? null : v(i);
            let a = i && i !== e ? v(i) : null;
            if (a)
              try {
                a.insertBefore(n, i);
              } catch {}
          });
        });
    },
    $t = function (e) {
      (Qt(e), e.normalize());
      let t = Jt(e, !0),
        n = null,
        r = t.nextNode();
      for (; r; ) {
        let e = r.data;
        if (
          (Kl(bu, e) && ((e = Il(e, bu, ``)), (r.data = e)),
          Kl(vu, e) && ((e = Yt(e)), (r.data = e)),
          e && w(r) === Fu.text)
        ) {
          if (n) {
            let t = n.data;
            Kl(vu, t[t.length - 1] + e[0]) && (n.data = Yt(t + e[0]));
          }
          n = r;
        }
        r = t.nextNode();
      }
    },
    en = function (e) {
      let t = S ? S(e) : null;
      return typeof t != `string` || vt(t) !== `form`
        ? !1
        : typeof e.nodeName != `string` ||
            typeof e.textContent != `string` ||
            typeof e.removeChild != `function` ||
            e.attributes !== b(e) ||
            typeof e.removeAttribute != `function` ||
            typeof e.removeAttributeNode != `function` ||
            typeof e.getAttributeNode != `function` ||
            typeof e.setAttribute != `function` ||
            typeof e.namespaceURI != `string` ||
            typeof e.insertBefore != `function` ||
            typeof e.hasChildNodes != `function` ||
            e.nodeType !== x(e) ||
            e.childNodes !== _(e);
    },
    tn = function (e) {
      if (!x || typeof e != `object` || !e) return null;
      try {
        let t = x(e);
        return typeof t == `number` ? t : null;
      } catch {
        return null;
      }
    },
    nn = function (e) {
      return tn(e) === Fu.documentFragment;
    },
    rn = function (e) {
      return tn(e) !== null;
    };
  function P(e, n, r) {
    e.length !== 0 &&
      yl(e, (e) => {
        e.call(t, n, r, yt);
      });
  }
  let an = function (e, t) {
      let n = !!Ru[t],
        r = !!Iu[t];
      return (!n && !r && !Lu[t]) || D(e) !== ot
        ? !1
        : n
          ? e.hasChildNodes()
          : rn(e.firstElementChild)
            ? !0
            : r && typeof e.textContent == `string` && Kl(Ou, e.textContent);
    },
    on = function (e, t, n) {
      return !!(
        (Le &&
          n === Fu.element &&
          e.hasChildNodes() &&
          !rn(e.firstElementChild) &&
          Kl(Ou, e.textContent) &&
          Kl(Ou, e.innerHTML)) ||
        (Le && n === Fu.element && an(e, t)) ||
        n === Fu.processingInstruction ||
        (Le && n === Fu.comment && Kl(Au, e.data))
      );
    },
    F = function (e, t) {
      return e instanceof RegExp
        ? Kl(e, t)
        : e instanceof Function && !!e(t, ...[...arguments].slice(2));
    },
    sn = function (e, t, n) {
      if (!ke[t] && pn(t) && F(Oe.tagNameCheck, t)) return !1;
      if (Ye && !et[t] && !et[Nl(t)]) {
        let t = v(e),
          r = _(e);
        if (r && t) {
          let i = r.length;
          for (let a = i - 1; a >= 0; --a) {
            let i = e === n ? f(r[a], !0) : r[a];
            t.insertBefore(i, g(e));
          }
        }
      }
      return (At(e), !0);
    },
    cn = function (e, t, n, r) {
      return e.length === 0 ? t : t === n || t === r ? $l(t) : t;
    },
    ln = function (e, t) {
      return e === t || v(e) !== null ? !1 : (Xe && It(e), Wt(e), !0);
    },
    un = function (e, n) {
      if ((Ut(e), P(he.beforeSanitizeElements, e, null), ln(e, n))) return !0;
      if (en(e)) return (At(e), !0);
      let r = vt(T(e)),
        i = w(e);
      if (
        ((Te = cn(he.uponSanitizeElement, Te, Ee, Be)),
        P(he.uponSanitizeElement, e, { tagName: r, allowedTags: Te }),
        ln(e, n))
      )
        return !0;
      if (on(e, r, i)) return (At(e), !0);
      if (
        (ke[r] ||
          (!(je.tagCheck instanceof Function && je.tagCheck(r)) && !Te[r])) &&
        sn(e, r, n)
      )
        return !0;
      if (
        (i === Fu.element && !kt(e)) ||
        ((r === `noscript` || r === `noembed` || r === `noframes`) &&
          Kl(ju, e.innerHTML))
      )
        return (At(e), !0);
      if (Ie && i === Fu.text) {
        let n = e.textContent,
          r = Yt(n);
        n !== r &&
          (Sl(t.removed, { element: e.cloneNode() }), (e.textContent = r));
      }
      return (P(he.afterSanitizeElements, e, null), ln(e, n));
    },
    dn = function (e, t, r) {
      if (
        Ae[t] ||
        Gt(t, e) ||
        (Ke && (t === `id` || t === `name`) && (r in n || r in xt))
      )
        return !1;
      let i =
        A[t] ||
        (je.attributeCheck instanceof Function && je.attributeCheck(t, e));
      if ((Ne && Kl(ye, t)) || (Me && Kl(be, t))) return !0;
      if (!i)
        return (
          (pn(e) && F(Oe.tagNameCheck, e) && F(Oe.attributeNameCheck, t, e)) ||
          (t === `is` &&
            Oe.allowCustomizedBuiltInElements &&
            F(Oe.tagNameCheck, r))
        );
      if (nt[t]) return !0;
      let a = Il(r, Se, ``);
      return Kl(we, a) ||
        ((t === `src` || t === `xlink:href` || t === `href`) &&
          e !== `script` &&
          Ll(r, `data:`) === 0 &&
          M[e]) ||
        (Pe && !Kl(xe, a))
        ? !0
        : !r;
    },
    fn = Xl({}, [
      `annotation-xml`,
      `color-profile`,
      `font-face`,
      `font-face-format`,
      `font-face-name`,
      `font-face-src`,
      `font-face-uri`,
      `missing-glyph`,
    ]),
    pn = function (e) {
      return !fn[Nl(e)] && Kl(Ce, e);
    },
    mn = function (e, t, n, r) {
      if (
        O &&
        typeof u == `object` &&
        typeof u.getAttributeType == `function` &&
        !n
      )
        switch (u.getAttributeType(e, t)) {
          case `TrustedHTML`:
            return ae(r);
          case `TrustedScriptURL`:
            return se(r);
        }
      return r;
    },
    hn = function (e, t, n, r) {
      try {
        return (
          n ? e.setAttributeNS(n, t, r) : e.setAttribute(t, r),
          !en(e) || (At(e), !1)
        );
      } catch {
        return (Nt(t, e), !1);
      }
    },
    gn = function (e, t) {
      return Le && Kl(Nu, t)
        ? !0
        : Nl(e) === `attributename` && Ll(t, `href`) !== -1;
    },
    _n = function (e, n) {
      if ((P(he.beforeSanitizeAttributes, e, null), ln(e, n))) return;
      let r = ee(e);
      if (!r || en(e)) return;
      A = cn(he.uponSanitizeAttribute, A, De, Ve);
      let i = {
          attrName: ``,
          attrValue: ``,
          keepAttr: !0,
          allowedAttributes: A,
          forceKeepAttr: void 0,
        },
        a = r.length,
        o = vt(T(e));
      for (; a--; ) {
        let n = r[a];
        if (!n) continue;
        let s = n.name,
          c = n.namespaceURI,
          l = n.value,
          u = vt(s),
          d = l,
          f = s === `value` ? d : Rl(d),
          p = !1;
        ((i.attrName = u),
          (i.attrValue = f),
          (i.keepAttr = !0),
          (i.forceKeepAttr = void 0),
          P(he.uponSanitizeAttribute, e, i),
          (f = i.attrValue),
          qe &&
            (u === `id` || u === `name`) &&
            Ll(f, Je) !== 0 &&
            (Nt(s, e, n), (f = Je + f), (p = !0)),
          gn(s, f)
            ? Nt(s, e, n)
            : i.forceKeepAttr ||
              (i.keepAttr
                ? !Fe && Kl(Mu, f)
                  ? Nt(s, e, n)
                  : (Ie && (f = Yt(f)),
                    dn(o, u, f)
                      ? ((f = mn(o, u, c, f)),
                        f !== d && hn(e, s, c, f) && p && xl(t.removed))
                      : Nt(s, e, n))
                : Nt(s, e, n)));
      }
      (P(he.afterSanitizeAttributes, e, null), ln(e, n));
    },
    vn = function (e, t) {
      (un(e, t), _n(e, t), nn(e.content) && yn(e.content));
    },
    yn = function (e) {
      let t = null,
        n = Jt(e);
      for (P(he.beforeSanitizeShadowDOM, e, null); (t = n.nextNode()); )
        if (
          (P(he.uponSanitizeShadowNode, t, null), vn(t, e), w(t) === Fu.element)
        ) {
          let e = y(t);
          nn(e) && (bn(e), yn(e));
        }
      (Ie && $t(e), P(he.afterSanitizeShadowDOM, e, null));
    },
    bn = function (e) {
      let t = [{ node: e, shadow: null }];
      for (; t.length > 0; ) {
        let e = t.pop();
        if (e.shadow) {
          yn(e.shadow);
          continue;
        }
        let n = e.node,
          r = w(n) === Fu.element,
          i = _(n);
        if (i)
          for (let e = i.length - 1; e >= 0; --e)
            t.push({ node: i[e], shadow: null });
        if (r) {
          let e = S ? S(n) : null;
          if (typeof e == `string` && vt(e) === `template`) {
            let e = n.content;
            nn(e) && t.push({ node: e, shadow: null });
          }
        }
        if (r) {
          let e = y(n);
          nn(e) && t.push({ node: null, shadow: e }, { node: e, shadow: null });
        }
      }
    },
    xn = function (e) {
      let n =
          arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {},
        i = null,
        a = null,
        o = null,
        s = null;
      if (
        ((ct = !e),
        ct && (e = `<!-->`),
        typeof e != `string` && !rn(e) && ((e = eu(e)), typeof e != `string`))
      )
        throw ql(`dirty is not a string, aborting`);
      if (!t.isSupported) return e;
      (ze ? ((Te = Be), (A = Ve)) : Ct(n), (bt = yt), (t.removed = []));
      let c = Xe && typeof e != `string` && rn(e),
        l = [],
        u = Ze,
        d = Qe;
      if (c) {
        (Kt(e), (l = Lt(e)));
        let t = T(e);
        if (typeof t == `string`) {
          let n = vt(t);
          if (!Te[n] || ke[n])
            throw (
              Bt(e, l),
              ql(`root node is forbidden and cannot be sanitized in-place`)
            );
        }
        if (en(e))
          throw (
            Bt(e, l),
            ql(`root node is clobbered and cannot be sanitized in-place`)
          );
        ((Ze = El()), (Qe = Al()));
      } else if (rn(e))
        ((i = qt(`<!---->`)),
          (a = i.ownerDocument.importNode(e, !0)),
          (a.nodeType === Fu.element && a.nodeName === `BODY`) ||
          a.nodeName === `HTML`
            ? (i = a)
            : i.appendChild(a),
          bn(i));
      else {
        if (!Ue && !Ie && !Re && e.indexOf(`<`) === -1) return oe(e);
        if (((i = qt(e)), !i)) return Ue ? null : Ge ? k : ``;
      }
      i && He && At(i.firstChild);
      let f = c ? e : i;
      try {
        c && bn(e);
        let t = Jt(f);
        for (; (o = t.nextNode()); ) vn(o, f);
        c && Vt(e, l);
      } catch (t) {
        throw (c && Bt(e, l), t);
      } finally {
        ((Ze = u), (Qe = d));
      }
      if (c) {
        if (zt(e, l))
          throw ql(
            `a node selected for removal could not be safely returned; refusing to sanitize in place`,
          );
        return (Ie && Xt(e), e);
      }
      if (Ue) {
        if ((Ie && Xt(i), We))
          for (s = fe.call(i.ownerDocument); i.firstChild; )
            s.appendChild(i.firstChild);
        else s = i;
        return (
          (A.shadowroot || A.shadowrootmode) && (s = me.call(r, s, !0)),
          s
        );
      }
      Ie && $t(i);
      let p = Re ? i.outerHTML : i.innerHTML;
      return (
        Re &&
          Te[`!doctype`] &&
          i.ownerDocument &&
          i.ownerDocument.doctype &&
          i.ownerDocument.doctype.name &&
          Kl(Eu, i.ownerDocument.doctype.name) &&
          (p =
            `<!DOCTYPE ` +
            i.ownerDocument.doctype.name +
            `>
` +
            p),
        oe(p)
      );
    };
  return (
    (t.sanitize = function (e) {
      let n =
          arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {},
        r = bt,
        i = Te,
        a = A,
        o = t.removed;
      bt = null;
      try {
        return xn(e, n);
      } finally {
        ((bt = r), r && (ze || Ct(r), (Te = i), (A = a), (t.removed = o)));
      }
    }),
    (t.setConfig = function () {
      let e =
        arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
      (Ct(e), (ze = !0), (Be = Te), (Ve = A));
    }),
    (t.clearConfig = function () {
      ((yt = null), (ze = !1), (Be = null), (Ve = null), (O = te), (k = ``));
    }),
    (t.isValidAttribute = function (e, t, n) {
      yt || Ct({});
      let r = vt(e),
        i = vt(t);
      return typeof n == `string` && (gn(t, n) || (!Fe && Kl(Mu, n)))
        ? !1
        : dn(r, i, n);
    }),
    (t.addHook = function (e, t) {
      typeof t == `function` && Ul(he, e) && Sl(he[e], t);
    }),
    (t.removeHook = function (e, t) {
      if (Ul(he, e)) {
        if (t !== void 0) {
          let n = bl(he[e], t);
          return n === -1 ? void 0 : wl(he[e], n, 1)[0];
        }
        return xl(he[e]);
      }
    }),
    (t.removeHooks = function (e) {
      Ul(he, e) && (he[e] = []);
    }),
    (t.removeAllHooks = function () {
      he = Vu();
    }),
    t
  );
}
var Gu = Wu(),
  Ku = new Set(
    `as async await break case catch class const continue def default defer del do elif else enum export extends false final finally fn for from func function go if impl import in interface let loop match mod module mut namespace new nil none null package pass private protected pub public raise return self static struct super switch this throw true try type typedef typeof union unsafe use using val var void where while with yield True False None auto bool char double float int long short signed unsigned include define template`.split(
      ` `,
    ),
  );
function qu(e) {
  return e.replace(
    /[&<>"']/g,
    (e) =>
      ({ "&": `&amp;`, "<": `&lt;`, ">": `&gt;`, '"': `&quot;`, "'": `&#39;` })[
        e
      ],
  );
}
function Ju(e) {
  let t = e.toLowerCase();
  return /^(py|python|sh|bash|zsh|shell|console|yaml|yml|toml|rb|ruby|r|perl|pl|makefile|make|dockerfile|ini|conf|cmake|ps1|powershell)$/.test(
    t,
  )
    ? { line: [`#`], block: !1 }
    : /^(sql|lua|hs|haskell)$/.test(t)
      ? { line: [`--`], block: !1 }
      : /^(json|md|markdown|text|txt|plain|csv|diff)$/.test(t)
        ? { line: [], block: !1 }
        : t === ``
          ? { line: [`//`, `#`], block: !0 }
          : { line: [`//`], block: !0 };
}
var Yu = /^(0x[0-9a-fA-F_]+|\d[\d_]*(\.\d+)?([eE][+-]?\d+)?)/,
  Xu = /^[A-Za-z_$][\w$]*/;
function Zu(e, t = ``) {
  let n = Ju(t),
    r = [],
    i = 0,
    a = (e, t) => r.push(`<span class="${e}">${qu(t)}</span>`);
  for (; i < e.length; ) {
    let t = e.slice(i);
    if (n.line.find((e) => t.startsWith(e))) {
      let t = e.indexOf(
          `
`,
          i,
        ),
        n = t < 0 ? e.length : t;
      (a(`hl-c`, e.slice(i, n)), (i = n));
      continue;
    }
    if (n.block && t.startsWith(`/*`)) {
      let t = e.indexOf(`*/`, i + 2),
        n = t < 0 ? e.length : t + 2;
      (a(`hl-c`, e.slice(i, n)), (i = n));
      continue;
    }
    let o = e[i];
    if (o === `"` || o === `'` || o === "`") {
      let t = i + 1;
      for (
        ;
        t < e.length &&
        e[t] !== o &&
        (e[t] !==
          `
` ||
          o === "`");
      )
        t += e[t] === `\\` ? 2 : 1;
      let n = t < e.length && e[t] === o ? t + 1 : Math.min(t, e.length);
      (a(`hl-s`, e.slice(i, n)), (i = n));
      continue;
    }
    let s = i > 0 ? e[i - 1] : ``;
    if (/\d/.test(o) && !/[\w$]/.test(s)) {
      let e = Yu.exec(t);
      if (e) {
        (a(`hl-n`, e[0]), (i += e[0].length));
        continue;
      }
    }
    let c = Xu.exec(t);
    c
      ? (Ku.has(c[0]) ? a(`hl-k`, c[0]) : r.push(qu(c[0])), (i += c[0].length))
      : (r.push(qu(o)), i++);
  }
  return r.join(``);
}
(Qc.setOptions({ gfm: !0, breaks: !0 }),
  Qc.use({
    renderer: {
      code({ text: e, lang: t }) {
        let n = (t ?? ``)
          .trim()
          .split(/\s+/)[0]
          .replace(/[^\w+#.-]/g, ``);
        return `<pre><code${n ? ` class="language-${qu(n)}"` : ``}>${Zu(e, n)}</code></pre>\n`;
      },
    },
  }));
var Qu = /^data:image\/(png|gif|jpeg|webp);/i;
Gu.addHook(`afterSanitizeAttributes`, (e) => {
  (e.tagName === `A` &&
    (e.setAttribute(`target`, `_blank`),
    e.setAttribute(`rel`, `noopener noreferrer`)),
    e.tagName === `IMG` &&
      !Qu.test(e.getAttribute(`src`) ?? ``) &&
      e.replaceWith(
        e.ownerDocument.createTextNode(e.getAttribute(`alt`) ?? ``),
      ));
});
var $u = {
  USE_PROFILES: { html: !0 },
  FORBID_TAGS: [
    `style`,
    `form`,
    `input`,
    `button`,
    `textarea`,
    `select`,
    `option`,
    `picture`,
    `source`,
    `video`,
    `audio`,
    `track`,
  ],
  FORBID_ATTR: [
    `style`,
    `action`,
    `formaction`,
    `srcset`,
    `background`,
    `poster`,
  ],
};
function ed(e) {
  let t = Qc.parse(e, { async: !1 });
  return Gu.sanitize(t, $u);
}
var td = 1500;
async function nd(e, t = document) {
  let n = t.defaultView;
  if (n?.isSecureContext && n.navigator.clipboard)
    try {
      await n.navigator.clipboard.writeText(e);
      return;
    } catch {}
  let r = t.activeElement,
    i = t.createElement(`textarea`);
  ((i.value = e),
    i.setAttribute(`readonly`, ``),
    (i.style.position = `fixed`),
    (i.style.top = `0`),
    (i.style.opacity = `0`),
    t.body.appendChild(i),
    i.focus(),
    i.select());
  try {
    if (!t.execCommand(`copy`)) throw Error(`the browser refused to copy`);
  } finally {
    (i.remove(), r?.focus?.());
  }
}
function rd(e, t = {}) {
  let n = t.failureStays ?? !0,
    r;
  return async (t, i = t) => {
    clearTimeout(r);
    let a = `ok`;
    try {
      await nd(t);
    } catch {
      a = `failed`;
    }
    (e(i, a), (a !== `ok` && n) || (r = setTimeout(() => e(i, `idle`), td)));
  };
}
var id = {
  "action.apply": `Apply`,
  "action.cancel": `Cancel`,
  "action.close": `Close`,
  "action.done": `Done`,
  "action.copied": `Copied`,
  "action.copy": `Copy`,
  "action.copyFailed": `Copy failed: select the text and copy it by hand`,
  "action.delete": `Delete`,
  "action.dismiss": `Dismiss`,
  "action.edit": `Edit`,
  "action.hideDetails": `Hide details`,
  "action.keep": `Keep`,
  "action.pause": `Pause`,
  "action.remove": `Remove`,
  "action.retry": `Try again`,
  "action.save": `Save`,
  "action.showDetails": `Show details`,
  "unit.tokPerSec": `tok/s`,
  "unit.gbPerSec": `GB/s`,
  "nav.label": `Conversations and screens`,
  "nav.chat": `Conversation`,
  "nav.models": `Models`,
  "nav.plan": `Wizard`,
  "nav.settings": `Settings`,
  "nav.skills": `Skills`,
  "nav.tasks": `Tasks`,
  "nav.connect": `Server & apps`,
  "nav.setup": `Get started`,
  "nav.collapse": `Fold the sidebar`,
  "nav.expand": `Unfold the sidebar`,
  "nav.open": `Open the menu`,
  "nav.skip": `Skip to the content`,
  "key.title": `This server needs a key`,
  "key.help": `It was started with an access key. Type it here to use it from this browser; it is kept on this device only.`,
  "key.label": `Access key`,
  "key.connect": `Connect`,
  "status.connecting": `Connecting to the engine…`,
  "status.unreachable": `Engine not reachable`,
  "status.unreachable.long": `The engine is not answering. This page reconnects by itself; if it does not, start the app or the server again.`,
  "buddy.unreachable": `The engine is not running.`,
  "buddy.waking": `Connecting…`,
  "buddy.measuring": `Measuring this computer…`,
  "buddy.loading": `Loading the model…`,
  "buddy.error": `The model did not load. See Models.`,
  "buddy.thinking": `Thinking…`,
  "buddy.noModel": `No model loaded`,
  "buddy.hello": `Private: everything stays on this computer.`,
  "waiting.sending": `Sending…`,
  "waiting.done": `Done.`,
  "waiting.reading": `Reading your message…`,
  "waiting.readingLong": `Still reading: a long message takes a while…`,
  "status.empty": `No model loaded`,
  "status.noModel": `No model loaded`,
  "status.planning": `Measuring, then loading`,
  "status.loading": `Loading the model`,
  "status.planning.long": `Measuring this computer, then loading the model. This can take a minute.`,
  "status.loading.long": `Loading the model. This can take a minute on a large model.`,
  "status.elapsed": `{s} s`,
  "status.measuring.long": `Measuring this computer for the plan. This can take a minute.`,
  "status.stop": `Stop`,
  "status.stopping": `Stopping…`,
  "status.stopped.load": `The load was stopped. Load a model again from Models when you want one.`,
  "status.stopped.measure": `The measurement was stopped. The plan shown is the one held before it.`,
  "status.ready": `Ready`,
  "status.generating": `Writing an answer`,
  "status.error": `Engine error`,
  "status.error.long": `The last model could not be loaded`,
  "status.error.next": `Open Models to load one again`,
  "model.card.hint": `The model in use. Open Models to load, change or download one.`,
  "model.card.downloading": `Downloading {pct}%`,
  "model.card.private": `private, on this computer`,
  "meter.idle": `idle`,
  "meter.compute": `Compute`,
  "meter.busy": `{pct}% busy`,
  "streaming.on": `Streams from disk`,
  "streaming.on.hint": `The parts of the model it is not using right now stay on disk and are read when needed, so a model larger than memory runs.`,
  "streaming.off": `Without streaming`,
  "streaming.off.hint": `This model runs as a plain memory-mapped file: nothing is streamed, and the disk and cache figures are not measured.`,
  "context.raise": `Raise {label}`,
  "context.dismiss": `Dismiss the context warning`,
  "conversation.new": `New conversation`,
  "conversation.search": `Search conversations`,
  "conversation.list": `Conversations`,
  "conversation.untitled": `Untitled conversation`,
  "conversation.none": `No conversations yet. Start one with New conversation.`,
  "conversation.noMatch": `No conversation matches.`,
  "conversation.unavailable": `This server keeps no conversations: update it to the version of this app.`,
  "conversation.listFailed": `Could not load the conversations.`,
  "conversation.openFailed": `Could not open this conversation:`,
  "conversation.rename": `Rename`,
  "conversation.jump": `Jump to latest`,
  "conversation.welcome": `What shall we do?`,
  "conversation.welcome.here": `Everything runs on this computer.`,
  "conversation.welcome.loaded": `{name} is loaded. Nothing you write leaves this computer: ask a question, or pick a folder below and give it a job on your files.`,
  "strip.storage": `reads {rate}`,
  "strip.memory": `{held} held`,
  "conversation.machine": `This computer: storage, memory and the devices that compute. Opens the Wizard.`,
  "conversation.try": `Questions to try`,
  "conversation.try.1": `Plan three days in Lisbon in March, cheap and walkable.`,
  "conversation.try.2": `Explain compound interest with a simple example.`,
  "conversation.try.3": `Write a short, friendly email declining a meeting.`,
  "conversation.welcome.plain": `Ask a question, or pick a folder below and give it a job on your files.`,
  "conversation.welcome.folder": `Working in {name}. It can read the files there; what it may change depends on the mode below.`,
  "conversation.imported.one": `Your earlier conversation was moved from this browser to the app.`,
  "conversation.imported.other": `Your {n} earlier conversations were moved from this browser to the app.`,
  "date.today": `Today`,
  "date.yesterday": `Yesterday`,
  "date.week": `Previous 7 days`,
  "date.month": `Previous 30 days`,
  "date.older": `Older`,
  "state.running": `Working`,
  "state.waiting": `Needs you`,
  "state.error": `Stopped with an error`,
  "message.you": `You`,
  "message.assistant": `Answer`,
  "message.edit": `Edit and send again`,
  "message.edit.hint": `Sending again removes this message and everything after it, then asks again.`,
  "message.edit.send": `Send again`,
  "message.thinking": `Thinking`,
  "message.thinking.live": `Thinking…`,
  "message.regenerate": `Answer again`,
  "composer.label": `Message`,
  "composer.placeholder": `Ask this computer…`,
  "composer.keys": `Enter sends, Shift+Enter starts a new line`,
  "composer.placeholder.noModel": `Load a model to start`,
  "composer.loading": `The model is loading; you can write as soon as it is ready.`,
  "composer.noModel": `No model is loaded. Load one, or pick a saved provider in the model menu.`,
  "composer.send": `Send`,
  "composer.send.hint": `Send (Enter)`,
  "composer.stop": `Stop`,
  "composer.think": `Thinking`,
  "composer.think.off": `Thinking off`,
  "composer.more": `More for this message`,
  "composer.image.add": `Attach an image`,
  "composer.think.hint": `Let the model think before it answers: slower, often better on hard questions.`,
  "composer.image": `Image`,
  "composer.image.hint": `Attach an image for the model to look at (or paste one)`,
  "composer.image.remove": `Remove image`,
  "composer.image.max": `At most {n} images go in one message`,
  "composer.image.notImage": `Only images can be attached`,
  "composer.image.tooLarge": `An image can be at most {mb} MB`,
  "composer.image.noModel": `No model is loaded: one loaded with its projector file reads images`,
  "composer.image.noVision": `The loaded model does not read images: load one with its projector file`,
  "composer.image.choose": `An image goes with a message, not with a choice`,
  "workspace.label": `Folder`,
  "workspace.none": `No folder (chat only)`,
  "workspace.none.short": `No folder`,
  "workspace.none.desc": `Talk only: no files are read or changed.`,
  "workspace.add": `Add a folder…`,
  "workspace.add.confirm": `Add folder`,
  "workspace.path": `Folder path`,
  "workspace.path.help": `The full path of a folder on the computer that runs the engine. The agent works only inside it.`,
  "mode.label": `What it may do`,
  "mode.ask": `Ask first`,
  "mode.ask.desc": `Reads freely. Asks before it changes a file, runs a command or uses a connected tool.`,
  "mode.read_only": `Read only`,
  "mode.read_only.desc": `Reads and searches. Never changes a file or runs a command.`,
  "mode.full": `Full access`,
  "mode.full.desc": `Changes files and runs commands without asking. Use it only in a folder you can restore.`,
  "mode.full.warning": `Full access: the agent changes files and runs commands in this folder without asking.`,
  "agent.label": `Agent`,
  "agent.builtin": `Built-in agent`,
  "agent.builtin.desc": `This app's own agent, with the model loaded here.`,
  "agent.external.desc": `Runs on this computer and does the work in the folder; uses the model set up in it.`,
  "agent.missing": `Not installed here: needs {programs}. See Server & apps.`,
  "agent.needsFolder": `{name} works in a folder: pick one first.`,
  "route.label": `Model`,
  "route.local": `Local model`,
  "route.local.desc": `The model loaded on this computer. Nothing leaves it.`,
  "route.local.none": `No model loaded yet`,
  "route.provider.desc": `Through {name}: your messages are sent there.`,
  "choose.toggle": `Pick from options`,
  "choose.on": `Picking from options`,
  "choose.hint": `The model picks one of your options and shows how sure it is of each, without writing an answer.`,
  "choose.question": `Question`,
  "choose.question.placeholder": `Question (the model picks one of the options below)`,
  "choose.options": `Options, one per line`,
  "choose.options.placeholder": `Options, one per line`,
  "choose.send": `Choose`,
  "choose.result": `The model's choice`,
  "choose.pending": `Choosing…`,
  "choose.cancelled": `Stopped before the model chose.`,
  "choose.needTwo": `Give at least two options, one per line.`,
  "tool.state.composing": `Writing`,
  "tool.composing.size": `Writing, {size}`,
  "tool.state.running": `Running`,
  "tool.state.waiting": `Waiting for you`,
  "tool.state.done": `Done`,
  "tool.state.denied": `Not allowed`,
  "tool.state.error": `Failed`,
  "approval.lead": `Nothing has happened yet. The agent wants to do this:`,
  "approval.approve": `Allow`,
  "approval.deny": `Deny`,
  "approval.hint": `Deny tells the agent no; it carries on without it.`,
  "run.steps": `{n} steps`,
  "run.failed": `{n} failed`,
  "run.read.first.one": `Read {n} file`,
  "run.read.first.other": `Read {n} files`,
  "run.read.next.one": `read {n} file`,
  "run.read.next.other": `read {n} files`,
  "run.edited.first.one": `Edited {n} file`,
  "run.edited.first.other": `Edited {n} files`,
  "run.edited.next.one": `edited {n} file`,
  "run.edited.next.other": `edited {n} files`,
  "run.created.first.one": `Wrote {n} file`,
  "run.created.first.other": `Wrote {n} files`,
  "run.created.next.one": `wrote {n} file`,
  "run.created.next.other": `wrote {n} files`,
  "run.listed.first.one": `Looked in {n} folder`,
  "run.listed.first.other": `Looked in {n} folders`,
  "run.listed.next.one": `looked in {n} folder`,
  "run.listed.next.other": `looked in {n} folders`,
  "run.searched.first.one": `Searched the files once`,
  "run.searched.first.other": `Searched the files {n} times`,
  "run.searched.next.one": `searched the files once`,
  "run.searched.next.other": `searched the files {n} times`,
  "run.commands.first.one": `Ran {n} command`,
  "run.commands.first.other": `Ran {n} commands`,
  "run.commands.next.one": `ran {n} command`,
  "run.commands.next.other": `ran {n} commands`,
  "run.pages.first.one": `Opened {n} web page`,
  "run.pages.first.other": `Opened {n} web pages`,
  "run.pages.next.one": `opened {n} web page`,
  "run.pages.next.other": `opened {n} web pages`,
  "run.skills.first.one": `Used {n} skill`,
  "run.skills.first.other": `Used {n} skills`,
  "run.skills.next.one": `used {n} skill`,
  "run.skills.next.other": `used {n} skills`,
  "run.other.first.one": `Took {n} other step`,
  "run.other.first.other": `Took {n} other steps`,
  "run.other.next.one": `took {n} other step`,
  "run.other.next.other": `took {n} other steps`,
  "error.busy": `An answer is still being written. Wait for it, or press Stop.`,
  "error.noModel": `No model is loaded. Load one in Models, then send again.`,
  "error.localOnly": `Only the computer that runs the engine can do this. Use the app on that computer.`,
  "error.contextFull": `This conversation no longer fits in the model's memory for text (its context). Start a new conversation, or raise the context in Settings and reload the model.`,
  "error.notAFolder": `That path is not a folder on the computer that runs the engine. Check it and try again.`,
  "notify.approval.title": `The agent needs your answer`,
  "notify.done.title": `Finished`,
  "notify.failed.title": `Stopped with an error`,
  "figure.speed": `Answer speed`,
  "figure.rate": `{rate} tok/s`,
  "figure.speed.expected": `, plan expected {rate}`,
  "figure.speed.hint": `Tokens written per second. A token is a piece of a word: about three quarters of a word in English. The plan expected rate is what the plan predicted for this computer.`,
  "figure.time": `Where each token's time went`,
  "figure.time.compute": `computing {pct}%`,
  "figure.time.disk": `waiting for the disk {pct}%`,
  "figure.time.mgmt": `managing the cache {pct}%`,
  "figure.time.other": `other {pct}%`,
  "figure.time.hint": `The time it took to write each token, split into what it was spent on. The parts add up to 100%.`,
  "figure.cache.value": `{n} of every 100 parts`,
  "figure.drafts.value": `{kept} of {drafted} guesses`,
  "figure.cache": `Found in memory`,
  "figure.cache.hint": `Of the parts of the model each token needed, how many were already in memory instead of read from the disk (the expert cache). More is faster.`,
  "figure.disk": `Waiting for disk`,
  "figure.disk.hint": `The share of each token spent waiting for parts of the model to be read from disk.`,
  "figure.prompt": `Reading the message`,
  "figure.prompt.value": `{rate} tok/s, {n} tokens in {s} s`,
  "figure.prompt.hint": `How fast the engine read what was new in this turn before writing. Earlier turns kept in the context are not read again.`,
  "figure.context": `Context used`,
  "figure.context.value": `{used} of {total} tokens`,
  "figure.context.hint": `How much of the model's memory for text (its context) this conversation takes. When it is full, the conversation cannot go on: start a new one, or raise the context in Settings.`,
  "figure.drafts": `Guesses kept`,
  "figure.drafts.hint": `The share of tokens guessed ahead that the model confirmed. More kept means faster answers.`,
  "figure.stopped": `Stopped`,
  "figure.stopped.hint": `The answer was stopped before it finished.`,
  "figure.open": `How it ran`,
  "figure.pp": `Read your message at {rate} tok/s`,
  "figure.toPlan": `See the plan`,
  "figure.toMetrics": `All figures`,
  "metrics.lead": `What the engine measured about its own work: live while it writes, and for the last answer.`,
  "metrics.noModel": `No model loaded`,
  "metrics.noModel.help": `Load a model; the figures appear while it writes an answer.`,
  "metrics.noStreaming": `This model runs without streaming, so the disk and cache figures are not measured.`,
  "metrics.speed": `Answer speed`,
  "metrics.speed.history": `Answer speed, recent tokens`,
  "metrics.speed.avg": `Last answer: {rate} tok/s on average`,
  "metrics.disk": `Disk reads`,
  "metrics.disk.history": `Disk reads, recent tokens`,
  "metrics.disk.wait": `Now: waiting for the disk {pct} of each token's time`,
  "metrics.memory": `Memory in use`,
  "metrics.memory.free": `{free} still free on this computer`,
  "metrics.cache": `Found in memory`,
  "metrics.cache.none": `no cache`,
  "metrics.cache.budget": `Now, of the parts each token needs, with a cache of {size}`,
  "metrics.waiting": `Appears while the model writes`,
  "metrics.split": `Last answer: where each token's time went`,
  "metrics.split.compute": `Computing`,
  "metrics.split.compute.hint": `Calculating the next token.`,
  "metrics.split.disk": `Waiting for storage`,
  "metrics.split.disk.hint": `Reading parts of the model that were not in memory.`,
  "metrics.split.mgmt": `Managing the cache`,
  "metrics.split.mgmt.hint": `Deciding what to keep in memory.`,
  "metrics.split.other": `Other`,
  "metrics.split.other.hint": `Time no measured term claims.`,
  "metrics.last": `Last answer`,
  "metrics.empty": `No answer yet`,
  "metrics.empty.help": `The figures appear here while the model writes an answer.`,
  "metrics.empty.expected": `The figures appear here while the model writes an answer. The plan expects {rate} tok/s on this computer.`,
  "metrics.meaning": `What these figures mean`,
  "metrics.column.step": `Token`,
  "metrics.column.step.help": `This token's number within its answer, from 1.`,
  "metrics.column.steps": `Tokens asked for`,
  "metrics.column.steps.help": `The most tokens the answer was allowed to write.`,
  "metrics.column.wall_ms": `Token time`,
  "metrics.column.wall_ms.help": `The whole time this token took, in milliseconds; the speed in tok/s is 1000 divided by it. Lower is better.`,
  "metrics.column.io_ms": `Disk read time`,
  "metrics.column.io_ms.help": `Time spent reading parts of the model from storage. When reads run side by side it adds up each one, so it can exceed the token time. Lower is better.`,
  "metrics.column.compute_ms": `Computing`,
  "metrics.column.compute_ms.help": `What is left of the token time once the disk wait and the cache work are taken out: estimated, not measured. Lower is better.`,
  "metrics.column.mgmt_ms": `Cache work`,
  "metrics.column.mgmt_ms.help": `Time spent deciding what the cache keeps and lets go this token. Lower is better.`,
  "metrics.column.stall_ms": `Waiting on the disk`,
  "metrics.column.stall_ms.help": `When reads run beside the computing: the time the computing stood still waiting for a read. Lower is better.`,
  "metrics.column.flash_wait_ms": `Disk wait`,
  "metrics.column.flash_wait_ms.help": `The part of the token time spent waiting for storage, as the live panel draws it. Lower is better.`,
  "metrics.column.read_mib": `Read from disk`,
  "metrics.column.read_mib.help": `How much of the model was read from storage for this token, in MiB. Lower is better.`,
  "metrics.column.cache_hit_pct": `Found in memory`,
  "metrics.column.cache_hit_pct.help": `The share of the parts the model needed that were already in memory, averaged since the model loaded, so it moves slowly. Higher is better.`,
  "metrics.column.cache_budget_mib": `Cache size`,
  "metrics.column.cache_budget_mib.help": `The most memory the cache may hold, in MiB. Bigger finds more in memory but leaves less for the rest.`,
  "metrics.column.rss_mib": `Memory in use`,
  "metrics.column.rss_mib.help": `All the memory the engine holds, in MiB.`,
  "metrics.column.mem_available_mib": `Memory available`,
  "metrics.column.mem_available_mib.help": `What the system says is free, in MiB. It counts the model's own file as free, so it shows more room than there is.`,
  "metrics.column.majflt": `Read again`,
  "metrics.column.majflt.help": `Memory the system took back and the engine had to read from storage again during this token. Lower is better.`,
  "metrics.column.cpu_ms": `Processor time`,
  "metrics.column.cpu_ms.help": `Processor time across all threads, in milliseconds. Near the token time times the threads means the processor was the limit; far below means it waited.`,
  "metrics.column.dense_resident_frac": `Shared weights in memory`,
  "metrics.column.dense_resident_frac.help": `An estimate of how much of the part of the model every token uses is still in memory, from 0 to 1; -1 before the first estimate. Higher is better.`,
  "metrics.column.mtp_batch": `Tokens per pass`,
  "metrics.column.mtp_batch.help": `Tokens written in one pass when the model guesses ahead; 1 when it does not.`,
  "metrics.column.cpu_temp_c": `Processor temperature`,
  "metrics.column.cpu_temp_c.help": `The processor's temperature in °C, empty when the system does not report it. A hot processor slows itself down.`,
  "metrics.column.turn": `Answer`,
  "metrics.column.turn.help": `Which answer this token belongs to, from 0; one record spans every answer of a loaded model.`,
  "metrics.cpuTemp": `Processor at {temp} °C`,
  "metrics.records.title": `Records`,
  "metrics.records.recording": `Record each run`,
  "metrics.records.recording.help": `Writes what every token took to a file, one file for each model loaded from now on, to compare runs or attach to a report.`,
  "metrics.records.failed": `Something went wrong with the records:`,
  "metrics.records.none": `No records yet. Turn on Record each run, then load a model.`,
  "metrics.records.none.on": `No records yet: the next model loaded is recorded.`,
  "metrics.records.tickTwo": `Open a record to see its charts, or tick two to compare them.`,
  "metrics.records.tick": `Pick {name} to compare`,
  "metrics.records.current": `Recording`,
  "metrics.records.current.help": `The record the loaded model is writing. Delete it once another model is loaded.`,
  "metrics.records.download": `Download`,
  "metrics.records.compare": `Compare`,
  "metrics.records.compare.none": `These two records share no column to compare.`,
  "metrics.records.compare.column": `Column to compare`,
  "metrics.records.compare.axes": `Across: each token, answers one after another. Both records share one scale, so the lines compare.`,
  "metrics.records.back": `All records`,
  "metrics.records.openFailed": `Could not open the record:`,
  "metrics.records.rows": `{n} tokens, {columns} columns`,
  "metrics.records.nothing": `This record has no figures to chart.`,
  "metrics.records.config.unknown": `This record does not say which model or settings it ran with.`,
  "metrics.records.range": `lowest {min}, average {mean}, highest {max}`,
  "metrics.records.streamed": `Streamed`,
  "metrics.records.notStreamed": `Not streamed`,
  "metrics.records.config.show.one": `What it ran with ({n} entry)`,
  "metrics.records.config.show.other": `What it ran with ({n} entries)`,
  "metrics.records.answers.one": `The answer in numbers`,
  "metrics.records.answers.other": `Each of the {n} answers in numbers`,
  "metrics.records.correlate": `Two figures side by side`,
  "metrics.records.correlate.first": `First figure`,
  "metrics.records.correlate.second": `Second figure`,
  "metrics.records.correlate.axes": `Each line is stretched to its own height, so only the shapes compare: when one rises, does the other? r near 1 or -1 means they move together, near 0 that they do not.`,
  "metrics.records.r.value": `r = {r}: {words}`,
  "metrics.records.r.unknown": `Too few values to say whether they move together.`,
  "metrics.records.r.together": `they move together`,
  "metrics.records.r.opposite": `one rises as the other falls`,
  "metrics.records.r.looseTogether": `they move loosely together`,
  "metrics.records.r.looseOpposite": `one loosely rises as the other falls`,
  "metrics.records.r.none": `they move independently`,
  "metrics.records.columns": `What each column means`,
  "log.title": `Engine log`,
  "log.help": `The last lines the engine wrote. Attach them to a bug report.`,
  "log.refresh": `Refresh`,
  "log.download": `Download`,
  "log.failed": `Could not read the log:`,
  "log.empty": `The engine has written nothing yet.`,
  "done.tokens": `Tokens written`,
  "done.stopped": `stopped`,
  "done.first": `First word after`,
  "done.read": `Read from disk`,
  "done.cacheSize": `Cache in memory`,
  "done.cacheSize.value": `{held} of {budget}`,
  "done.cacheSize.hint": `How much of the model the expert cache holds in memory, against the most it may hold. A cache far below the memory this computer has free is a reason to raise it in Settings.`,
  "done.rereads": `Read again`,
  "done.rereads.value": `{n} parts per token`,
  "done.rereads.hint": `Parts of the model the cache held once, let go for lack of room, and had to read from disk again. Many per token means a bigger cache would be faster.`,
  "done.wait.value": `{ms} ms per token`,
  "preview.label": `File preview`,
  "preview.open": `Preview`,
  "preview.show": `Preview the latest file`,
  "system.show": `System prompt`,
  "system.title": `System prompt`,
  "system.lead": `Instructions the model reads before this conversation. Leave it empty for none.`,
  "system.placeholder": `For example: answer briefly, in plain words.`,
  "system.sent": `What the model reads, with the folder's agent lines first`,
  "system.tokens.one": `{n} token of the context`,
  "system.tokens.other": `{n} tokens of the context`,
  "system.external": `This conversation runs another agent program, which writes its own system prompt.`,
  "system.failed": `Could not save the system prompt:`,
  "preview.refresh": `Read the file again`,
  "preview.full": `Full screen`,
  "preview.exitFull": `Leave full screen`,
  "preview.close": `Close the preview`,
  "preview.resize": `Resize the preview`,
  "preview.frame": `Preview of {name}, run apart from the app`,
  "preview.failed": `Could not open this file. It may have been moved or deleted; refresh to try again.`,
  "preview.binary": `This file ({size}) is not text or an image, so it is not shown here.`,
  "preview.cut": `Showing the first {shown} of {size}.`,
  "models.lead": `The models on this computer, the ones you can download, and the one in use.`,
  "models.loaded": `In use:`,
  "models.loadTime": `loaded in {s} s`,
  "plan.for": `For`,
  "plan.change": `Change`,
  "plan.noModel": `Choose a model on Models: a plan is for one model on this computer.`,
  "plan.measureFor": `Measure this computer to see what the plan does with {name}.`,
  "plan.measureNeedsModel": `A plan is for one model on this computer: choose one, and loading it measures this computer.`,
  "plan.chooseModel": `Choose a model`,
  "settings.section.general": `General`,
  "settings.section.providers": `Providers`,
  "settings.section.system": `Graphics and updates`,
  "settings.section.engine": `Engine`,
  "settings.section.metrics": `Metrics`,
  "settings.appearance": `Appearance`,
  "settings.theme": `Theme`,
  "settings.theme.help": `System follows the device: {light} by day, {dark} by night.`,
  "settings.theme.system": `System`,
  "settings.theme.ink": `Ink`,
  "settings.theme.mist": `Mist`,
  "settings.textSize": `Text size`,
  "settings.textSize.help": `Makes every word on these screens larger or smaller.`,
  "settings.app": `App`,
  "app.version": `Version {version} ({target})`,
  "app.tray": `Keep running when the window is closed`,
  "app.tray.help": `The app stays in the tray (the menu bar on a Mac), so scheduled tasks and other apps keep working. Quit stops it.`,
  "app.notifications": `Notifications`,
  "app.notifications.help": `Tell me when an answer is ready or the agent needs me while the window is in the background.`,
  "app.scale": `Interface size`,
  "app.scale.help": `Zooms the whole window.`,
  "network.title": `Serve on the network`,
  "network.help": `Other devices on this network use this computer's engine as an OpenAI-compatible server. Changing this restarts the engine.`,
  "network.off": `Off`,
  "network.on": `On at {address}`,
  "network.noNetwork": `On, but not on a network`,
  "network.noNetwork.help": `This computer is on no network: no other device can reach the engine until it joins one.`,
  "network.address": `Address`,
  "network.key": `API key`,
  "network.show": `Show`,
  "network.hide": `Hide`,
  "network.copy": `Copy`,
  "network.copied": `Copied`,
  "network.newKey": `New key`,
  "network.client": `In a client: base URL {url}, and the key above.`,
  "network.unencrypted": `Prompts and answers cross the network unencrypted: use it on a network you trust.`,
  "app.port": `Port`,
  "app.port.help": `Where other apps on this computer reach the engine. Changing it restarts the engine.`,
  "app.port.invalid": `Use a number from 1024 to 65535.`,
  "app.port.saved": `Saved. The engine restarts on the new port.`,
  "settings.saving": `Saving…`,
  "settings.reset": `Reset`,
  "settings.reset.all": `Reset all my values`,
  "settings.reset.confirm.one": `Remove the value you set?`,
  "settings.reset.confirm.other": `Remove your {n} values?`,
  "settings.schemaFailed": `Could not read the list of settings. Reload the page to try again:`,
  "settings.saveFailed": `Saving failed; your change is not applied yet. Try again:`,
  "settings.advanced": `Advanced settings`,
  "settings.yours": `Set by you`,
  "settings.onMachine": `How this machine runs it`,
  "settings.onMachine.open": `Open the Wizard`,
  "settings.invalid": `This configuration does not validate{error}. Loading a model is refused until it is fixed.`,
  "settings.reloadNeeded": `Some changes take effect only after the model is loaded again.`,
  "settings.reload": `Reload the model`,
  "settings.reloadFailed": `Reloading failed. Check the setting the message names, then reload:`,
  "providers.title": `Providers`,
  "providers.help": `A provider is an online chat service that speaks the OpenAI protocol. A conversation that uses one sends its messages there; nothing else leaves this computer.`,
  "providers.none": `No provider saved. Conversations use the local model.`,
  "providers.add": `Add a provider`,
  "providers.edit": `Edit the provider`,
  "providers.name": `Name`,
  "providers.url": `Address`,
  "providers.url.help": `The address of its API, usually ending in /v1.`,
  "providers.modelNames": `Models`,
  "providers.modelNames.help": `The names of the models to offer, one per line, as the service writes them.`,
  "providers.key": `Key`,
  "providers.key.help": `Stored on this computer, readable by your user only, and never shown again. Leave it empty to keep the saved one.`,
  "providers.key.keep": `A key is saved: leave empty to keep it`,
  "providers.keySaved": `key saved`,
  "providers.noKey": `no key`,
  "providers.models.one": `{n} model`,
  "providers.models.other": `{n} models`,
  "providers.remove.confirm": `Remove it and its key?`,
  "backends.title": `Graphics`,
  "backends.unavailable": `This server does not offer graphics packs.`,
  "backends.failed": `Could not read the graphics backends:`,
  "backends.loaded": `In use`,
  "backends.loaded.help": `The ways this engine can compute, found when it started.`,
  "backends.cpuOnly": `Processor only`,
  "backends.feedFailed": `The list of packs could not be read, so none is offered:`,
  "backends.noneApply": `No extra pack applies to this computer: it already has what it can use.`,
  "backends.applies": `Fits this computer’s graphics card`,
  "backends.installed": `Installed`,
  "backends.installed.short": `Installed`,
  "backends.installed.version": `Installed, version {version}`,
  "backends.stale": `Installed for version {old}, but this app is version {current}, so the pack is not used.`,
  "backends.stale.reinstall": `Install it again to use the graphics card.`,
  "backends.stale.updateFirst": `Update the app, then install it again.`,
  "backends.reinstall": `Install again`,
  "backends.install": `Install`,
  "backends.installing": `Installing {name}…`,
  "backends.installFailed": `The pack was not installed. Check the connection and try again:`,
  "backends.others.one": `One pack for another graphics card`,
  "backends.others.other": `{n} packs for other graphics cards`,
  "backends.restart.app": `Installed. Restart the engine to use it.`,
  "backends.restart.browser": `Installed. Restart the engine (the app or the server) to use it.`,
  "backends.restart": `Restart the engine`,
  "updates.title": `Updates`,
  "updates.check.help": `Nothing checks in the background. Check when you want to.`,
  "updates.check": `Check for updates`,
  "updates.checking": `Checking…`,
  "updates.current": `This is version {version}`,
  "updates.latest": `It is the latest.`,
  "updates.available": `Version {version} is available.`,
  "updates.new": `Version {version}`,
  "updates.notes": `What is new`,
  "updates.download": `Download`,
  "updates.downloading": `Downloading…`,
  "updates.install": `Install and restart`,
  "updates.ready": `Downloaded and checked. Installing closes the app and opens the new version.`,
  "updates.browser": `Install it from the release page, or from the app.`,
  "updates.unavailable": `This server cannot check for updates.`,
  "updates.failed": `The check did not work. Check the connection and try again:`,
  "skills.lead": `Instructions the agent follows when a job calls for them. Switch one off to keep the agent from using it.`,
  "skills.new": `New skill`,
  "skills.edit": `Edit the skill`,
  "skills.view": `Read`,
  "skills.search": `Search skills`,
  "skills.none": `No skills yet`,
  "skills.none.help": `A skill teaches the agent how you want a kind of job done: your release notes, your code style, a checklist.`,
  "skills.unavailable": `This server has no skills.`,
  "skills.on": `On`,
  "skills.off": `Off`,
  "skills.source.bundled": `Included`,
  "skills.source.user": `Yours`,
  "skills.source.workspace": `From a folder`,
  "skills.name": `Name`,
  "skills.name.help": `Lowercase letters, digits and dashes, like release-notes.`,
  "skills.description": `When to use it`,
  "skills.description.help": `One sentence. The agent reads it to decide when the skill applies.`,
  "skills.instructions": `Instructions`,
  "skills.instructions.help": `What to do, step by step. Markdown is fine.`,
  "tasks.lead": `A task runs a prompt on a schedule, as a conversation you can open afterwards. Nobody is there to approve, so anything that would ask is not done.`,
  "tasks.new": `New task`,
  "tasks.edit": `Edit the task`,
  "tasks.none": `No tasks yet`,
  "tasks.none.help": `For example: every morning, summarise what changed in a folder.`,
  "tasks.unavailable": `This server has no tasks.`,
  "tasks.on": `On`,
  "tasks.off": `Paused`,
  "tasks.paused": `Paused`,
  "tasks.next": `Next {when}`,
  "tasks.last": `last {when}`,
  "tasks.outcome.running": `running`,
  "tasks.outcome.done": `done`,
  "tasks.outcome.error": `failed`,
  "tasks.outcome.stopped": `stopped`,
  "tasks.needsApproval": `Last run left {n} step(s) undone: they needed an approval, and nobody is there to give it. Open the run to see what, or let the task do more with Full access in Edit.`,
  "tasks.needsApproval.some": `Last run left steps undone: they needed an approval, and nobody is there to give it. Open the run to see what, or let the task do more with Full access in Edit.`,
  "tasks.openRun": `Open`,
  "tasks.runNow": `Run now`,
  "tasks.title": `Name`,
  "tasks.title.placeholder": `Morning summary`,
  "tasks.prompt": `What to do`,
  "tasks.prompt.placeholder": `Summarise what changed in this folder since yesterday.`,
  "tasks.when": `When`,
  "tasks.kind.once": `Once`,
  "tasks.kind.interval": `Repeat`,
  "tasks.kind.daily": `Every day`,
  "tasks.kind.weekly": `Some days`,
  "tasks.date": `Date and time`,
  "tasks.every": `Every`,
  "tasks.unit": `Unit`,
  "tasks.unit.minutes": `minutes`,
  "tasks.unit.hours": `hours`,
  "tasks.unit.days": `days`,
  "tasks.days": `Days`,
  "tasks.time": `Time`,
  "tasks.mode.ask": `Nobody can approve a scheduled run: with Ask first, every change is skipped.`,
  "tasks.mode.read_only": `Reads only: the safe choice for a task that runs alone.`,
  "tasks.mode.full": `Changes files and runs commands with nobody watching. Use it only in a folder you can restore.`,
  "schedule.once": `Once, {when}`,
  "schedule.once.unset": `Once, date not set`,
  "schedule.interval.unset": `Repeats, interval not set`,
  "schedule.every.minute.one": `Every minute`,
  "schedule.every.minute.other": `Every {n} minutes`,
  "schedule.every.hour.one": `Every hour`,
  "schedule.every.hour.other": `Every {n} hours`,
  "schedule.every.day.one": `Every day`,
  "schedule.every.day.other": `Every {n} days`,
  "schedule.daily": `Every day at {time}`,
  "schedule.weekly": `Every {days} at {time}`,
  "schedule.weekdays": `Every weekday at {time}`,
  "schedule.weekends": `Every weekend at {time}`,
  "schedule.weekly.unset": `Weekly, no day picked`,
  "schedule.problem.when": `Pick a date and a time.`,
  "schedule.problem.every": `Give a whole number of at least 1.`,
  "schedule.problem.time": `Give a time like 09:00.`,
  "schedule.problem.days": `Pick at least one day.`,
  "schedule.problem.kind": `Pick when it runs.`,
  "connect.lead": `Let your coding agents and other apps use the model running here. Connect sets an agent up in one click; Disconnect puts its settings back as they were.`,
  "serving.title": `This computer is an AI server`,
  "serving.lead": `Any app that speaks one of these protocols can use the model loaded here, on this computer or, served on the network, from your other devices.`,
  "serving.base": `Base URL`,
  "serving.speaks": `Protocols`,
  "serving.model": `Requests get {model}.`,
  "serving.noModel": `No model is loaded: load one in Models, and requests get it.`,
  "serving.key": `Clients send the API key as a Bearer token.`,
  "connect.none": `No app to connect`,
  "connect.unavailable": `This server does not list apps to connect.`,
  "connect.agents": `Coding agents`,
  "connect.apps": `Other apps`,
  "connect.apps.lead": `These are set up by hand: copy the settings into the app.`,
  "connect.state.connected": `Connected`,
  "connect.state.outdated": `Connected, out of date`,
  "connect.outdated": `It still asks for another model or context than this engine serves now.`,
  "connect.update": `Update`,
  "connect.updating": `Updating…`,
  "connect.state.changed": `Connected, changed by you`,
  "connect.state.off": `Not connected`,
  "connect.connect": `Connect`,
  "connect.disconnect": `Disconnect`,
  "connect.connecting": `Connecting…`,
  "connect.disconnecting": `Disconnecting…`,
  "connect.install": `Get {name}`,
  "connect.missing.title": `Not on this computer`,
  "connect.missing.lead": `Install one, and it shows up above. You can also connect it now: once installed, it uses this engine.`,
  "connect.install.short": `Get it`,
  "connect.done": `{name} is set up to use this engine, until you disconnect it. Your other sessions of it keep their own model.`,
  "connect.done.start": `Start it on this engine with:`,
  "connect.done.off": `{name} is disconnected: its settings are back as they were.`,
  "connect.kept": `You changed {key} in {file} since: it was left as you set it.`,
  "connect.changed.hint": `You changed some of these settings after connecting. Disconnect puts back only what this engine wrote and keeps your changes.`,
  "connect.backup": `A copy of the file as it was is kept at {file}.`,
  "connect.what": `What Connect changes`,
  "connect.what.lead": `Only the settings that point {name} at this engine, in these files. Everything else in them stays as it is.`,
  "connect.manual": `Set it up by hand`,
  "connect.model": `Connected agents use the model loaded here: {model}. Load another one and they follow it.`,
  "connect.model.none": `No model is loaded yet. Connected agents will use the one you load.`,
  "connect.key.env": `This engine asks for a key. Set {env} to it in the shell you start {name} from; it is never written into a file.`,
  "connect.key.needs": `This engine asks for a key, and {name} cannot read it from its environment: add the key to its settings yourself after connecting.`,
  "connect.key.skipped": `Add this engine's key to {file} yourself: it is never written into a file.`,
  "connect.remote.title": `You are using this engine from another device`,
  "connect.remote.body": `Connect only changes settings on the computer that runs the engine, so it is not offered here. To use an agent on this device, copy its settings below: they already point at {origin}.`,
  "connect.key.remote": `Set {env} to this engine's key in the shell you start {name} from.`,
  "connect.remote.key": `This engine asks for a key: use the one you were given where the settings say so.`,
  "connect.nohome": `This device keeps no coding agents. Copy the settings below into an agent on another computer.`,
  "connect.network": `Other devices on your network can use this engine too: open this page on them to get their settings, already with this computer's address.`,
  "connect.local": `Only this computer can reach this engine. To use it from other devices, serve it on the network with a key:`,
  "connect.local.doc": `how to serve on the network`,
  "connect.local.above": `Only this computer can reach this engine. To use it from other devices, turn on {setting} above.`,
  "connect.local.desktop": `Only this computer can reach this engine. To use it from other devices, turn on {setting} in`,
  "eta.underMinute": `less than a minute`,
  "eta.min": `about {min} min`,
  "eta.hMin": `about {h} h {min} min`,
  "eta.h": `about {h} h`,
  "setup.title": `A private AI on this computer`,
  "setup.lead": `Big models run here, and nothing you write leaves this computer. Setting up is one download.`,
  "setup.steps": `Setting up`,
  "setup.step.download": `Download`,
  "setup.pick.title": `Pick a model`,
  "setup.pick.any": `Any gguf model runs here. Use one you already have, find another, or start from a suggestion.`,
  "setup.pick.suggested": `Suggested for a first run`,
  "setup.check.pending": `Checking {name} on this computer…`,
  "setup.check.failed": `Could not check {name} from here. It can still be downloaded.`,
  "setup.check.how": `How it was checked`,
  "setup.other.have": `Use gguf files I already have`,
  "setup.other.find": `Find a model on Hugging Face`,
  "setup.paused": `Download of {name} paused`,
  "setup.paused.help": `What is already here stays; it goes on from there.`,
  "setup.repick": `Pick another model`,
  "setup.graphics.title": `Use your graphics card`,
  "setup.graphics.lead": `This computer has a graphics card BigMoeOnEdge can answer with, faster than with the processor alone. It needs one extra download made for it: {name}.`,
  "setup.graphics.after.app": `After the install the engine restarts by itself, then you pick a model.`,
  "setup.graphics.after.browser": `After the install, restart BigMoeOnEdge (the app, or the server) so the engine uses it. You can pick a model meanwhile.`,
  "setup.graphics.install": `Install {name}`,
  "setup.graphics.install.size": `Install {name} ({size})`,
  "setup.graphics.skip": `Skip: use the processor`,
  "setup.graphics.using": `Graphics card ready ({names}): nothing to install`,
  "setup.graphics.cpu": `No graphics card found: the processor answers. If this computer has one, install its driver from the maker's site, then restart BigMoeOnEdge.`,
  "setup.graphics.installed": `{name} installed`,
  "setup.graphics.restart": `{name} installed: restart BigMoeOnEdge (the app, or the server) so the engine uses it.`,
  "setup.graphics.unknown": `Could not check for graphics packs; Settings can try again later`,
  "setup.download.size": `Download, {size}`,
  "setup.download.help": `It resumes where it stopped if the connection drops.`,
  "setup.left": `{time} left`,
  "setup.speed": `{rate}/s`,
  "setup.measuring": `Measuring the speed…`,
  "setup.download.keep": `You can use the computer meanwhile; the model loads by itself when the download ends.`,
  "setup.starting": `Getting {name} ready`,
  "setup.starting.help": `The engine measures this computer once, then loads the model. The conversation opens by itself.`,
  "setup.startAgain": `Load it again`,
  "setup.memory": `{gb} GiB of memory`,
  "setup.cores": `{n} processor threads`,
  "setup.downloading": `Downloading {name}`,
  "setup.downloadFailed": `The download stopped. Check the connection and the free disk space, then resume:`,
  "setup.more": `More models, or one from Hugging Face`,
  "setup.have": `Already have gguf files? Add their folder`,
  "setup.modelsFailed": `Could not list the models:`,
  "setup.noCatalog": `No model is suggested here. Find one in`,
  "setup.skip": `Skip for now`,
  "app.name": `BigMoeOnEdge`,
  "progress.ofTotal": `{got} of {total} ({pct}%)`,
  "source.measured": `Measured`,
  "source.derived": `Worked out`,
  "source.policy": `By rule`,
  "source.operator": `Set by you`,
  "source.unprobed": `Not measured`,
  "diff.label": `Diff`,
  "workspace.path.example": `/home/me/project`,
  "providers.url.example": `https://api.example.com/v1`,
  "skills.name.example": `release-notes`,
  "plan.why": `Why`,
  "plan.inSettings": `{label} in Settings`,
  "plan.progress.title": `Measuring this computer`,
  "plan.progress.done": `done`,
  "plan.progress.running": `running`,
  "plan.progress.next": `next`,
  "plan.progress.more": `{n} more`,
  "param.automatic.now": `{label} (now: {value})`,
  "param.lossy": `changes output`,
  "param.lossy.title": `This setting changes what the model outputs`,
  "param.level.experimental": `experimental`,
  "param.level.experimental.title": `Being tried out: it may be slower, change, or go away`,
  "param.level.debug": `debug`,
  "param.level.debug.title": `For finding a problem, not for everyday use`,
  "param.reload": `needs reload`,
  "param.reload.title": `The loaded model runs with another value until it is reloaded`,
  "param.source.you": `Set by you`,
  "param.source.default": `Default`,
  "param.none": `none`,
  "param.custom": `Custom…`,
  "param.file": `Choose a file…`,
  "param.file.copying": `Copying the file…`,
  "param.file.typed": `The path of the file on the computer that runs the engine.`,
  "param.save": `Save`,
  "param.backTo": `Back to {label}`,
  "param.help.about": `About {label}`,
  "param.help.why": `Why it has this value now`,
  "param.help.command": `On the command line`,
  "param.default": `default`,
  "param.range": `, accepted from {min} to {max}`,
  "param.rangeFrom": `, accepted from {min}`,
  "hf.failed": `Hugging Face did not answer as expected: {error}. Check the name and the connection, then try again.`,
  "hf.title": `From Hugging Face`,
  "hf.steps": `Steps`,
  "hf.step.find": `Find`,
  "hf.step.pick": `Pick`,
  "hf.step.check": `Check`,
  "hf.step.download": `Download`,
  "hf.lead": `A model's name to search for, or a repository id or URL. The server lists the repository's gguf files, reads the header of the one you pick before any download, and says whether it fits here.`,
  "hf.repo.placeholder": `a name to search, owner/name, or a huggingface.co link`,
  "hf.repo.label": `Repository or search`,
  "hf.looking": `Looking...`,
  "hf.find": `Find`,
  "hf.token": `Token`,
  "hf.token.hide": `Hide token`,
  "hf.token.help": `Access token for a gated or private repository. Used for these requests and kept nowhere.`,
  "hf.token.label": `Hugging Face access token`,
  "hf.noMatch": `No repository with gguf files matches`,
  "hf.found": `Repositories found`,
  "hf.back": `Back to the results`,
  "hf.hit.stats": `{downloads} downloads, {likes} likes`,
  "hf.hit.updated": `updated {date}`,
  "hf.gated": `gated`,
  "hf.gated.title": `Needs an access token`,
  "hf.noFiles": `No gguf files in`,
  "hf.shards": `{have} of {n} shards`,
  "hf.incomplete": `incomplete`,
  "hf.modelsIn": `Models in {repo}`,
  "hf.companions.one": `{n} companion file (projectors, LoRA adapters, draft heads, going by their names; Check reads the header)`,
  "hf.companions.other": `{n} companion files (projectors, LoRA adapters, draft heads, going by their names; Check reads the header)`,
  "hf.projector": `Download its projector too ({size}), so it can read images`,
  "hf.companionsIn": `Companion files in {repo}`,
  "hf.reading": `Reading the header...`,
  "hf.check": `Check it fits here`,
  "hf.pickFirst": `Pick a model above first.`,
  "hf.fact.arch": `Architecture`,
  "hf.fact.experts": `Experts`,
  "hf.fact.experts.value": `{n}, {used} per token`,
  "hf.fact.dense": `none (dense)`,
  "hf.fact.layers": `Layers`,
  "hf.fact.layers.value": `{n} ({moe} with experts)`,
  "hf.fact.resident": `Resident`,
  "hf.fact.flash": `Experts on flash`,
  "hf.fact.flash.value": `{size}, {token} a token`,
  "hf.fact.disk": `On disk`,
  "hf.fact.disk.files": `{size} in {n} files`,
  "hf.downloading": `Downloading`,
  "hf.downloading.help": `Follow it in Your models; Load appears on its row when it is done.`,
  "hf.starting": `Starting...`,
  "hf.download": `Download`,
  "hf.shardsMissing": `Shards are missing from the repository: it cannot be downloaded whole.`,
  "folders.land": `Downloads land in`,
  "folders.land.after": `; a gguf you copy there (or into a folder directly inside it) is listed too.`,
  "folders.change": `Change folder`,
  "folders.default": `Use the default folder`,
  "folders.moveHint": `Models already downloaded stay where they are: move them to the new folder, or add the old one below so they are still listed.`,
  "folders.atLaunch": `Set when the server was started`,
  "folders.atLaunch.flag": `--models-dir`,
  "folders.other": `Other folders`,
  "folders.other.help": `Models in these folders are listed and loaded in place; nothing is written there.`,
  "folders.scanAtLaunch": `set when the server was started`,
  "folders.stopListing": `Stop listing {dir}`,
  "folders.add": `Add a folder`,
  "folders.path.models": `Full path of the new models folder`,
  "folders.path.scan": `Full path of a folder with models`,
  "folders.use": `Use this folder`,
  "folders.addOne": `Add`,
  "folders.alsoListed": `Also listed, and loaded in place:`,
  "url.placeholder": `https://.../model.gguf`,
  "url.label": `Direct link to a gguf file`,
  "url.checking": `Checking the link...`,
  "url.help": `A link to one file, or to any shard of a split set (the other shards are fetched beside it). It is added to Your models and downloads like any other.`,
  "models.state.available": `Available`,
  "models.state.downloading": `Downloading`,
  "models.state.partial": `Partly downloaded`,
  "models.state.on_disk": `On this computer`,
  "models.state.loaded": `Loaded`,
  "models.state.incomplete": `Shards missing`,
  "models.listFailed": `Could not list models:`,
  "models.loadFailed": `Last load failed:`,
  "models.unload": `Unload`,
  "models.goToChat": `Go to Chat`,
  "models.streamable": `streams from disk`,
  "models.notStreamable": `runs mapped`,
  "models.notStreamable.title": `This build does not stream this architecture: it runs as plain mmap`,
  "models.vision": `vision`,
  "models.vision.title": `A projector file beside it ({file}): loaded with the model, it reads images`,
  "models.added": `added`,
  "models.added.title": `Added from a repository or a link`,
  "models.shards": `{n} shards`,
  "models.in": `in`,
  "models.inHfCache": `in the Hugging Face cache,`,
  "models.progress": `Download progress for {name}`,
  "models.partial": `Downloaded so far of {name}`,
  "models.downloadFailed": `The download stopped: {error}. Check the connection and the free disk space, then Resume.`,
  "models.cancelled": `Download cancelled. The partial file is kept: Resume continues it.`,
  "models.confirmDelete.one": `Delete this file ({size}) from the disk? Press Delete again to confirm.`,
  "models.confirmDelete.other": `Delete all {n} files ({size}) from the disk? Press Delete again to confirm.`,
  "models.resume": `Resume ({got} of {total})`,
  "models.reload": `Reload`,
  "models.load": `Load`,
  "models.downloadOf": `download of {name}`,
  "models.deletePartial": `Delete partial`,
  "models.deletePartial.title": `Delete the partially downloaded file and free its space`,
  "models.deleteAsk": `Delete...`,
  "models.fromDisk": `{name} from the disk`,
  "models.forget": `Forget`,
  "models.forget.title": `Take it off this list; files on disk stay`,
  "models.first": `Get your first model`,
  "models.have": `Already have gguf files?`,
  "models.have.hfCache": `This computer already has models downloaded with Hugging Face tools.`,
  "models.have.add": `Add the folder that holds them`,
  "models.first.find": `Find a model`,
  "models.first.find.how": `: search by name, or paste a repository.`,
  "models.first.check.how": `: the server reads its header and measures it against this computer, before any download.`,
  "models.first.download": `Download, then Load`,
  "models.first.download.how": `: Load appears on its row in Your models.`,
  "models.orLink": `Or paste a direct link to a gguf`,
  "models.yours": `Your models`,
  "models.companions.one": `{n} companion file: not models to load, by their headers`,
  "models.companions.other": `{n} companion files: not models to load, by their headers`,
  "models.companion.for": `for {names}`,
  "models.companion.forMore": `for {names} and {n} more`,
  "models.companion.forNone": `for no model you have`,
  "models.companion.fits": `fits {names}: choose it in Settings`,
  "models.companion.fitsMore": `fits {names} and {n} more: choose it in Settings`,
  "models.adapter.use": `Use`,
  "models.adapter.stop": `Stop using`,
  "models.adapter.used": `In use`,
  "models.adapter.help": `Changes how the models it was made for answer, from the next load.`,
  "models.lora": `LoRA`,
  "models.lora.title": `Its answers are changed by the adapter {file}`,
  "role.model": `model`,
  "role.projector": `projector`,
  "role.draft": `draft head`,
  "role.adapter": `LoRA adapter`,
  "role.other": `not a model`,
  "models.another": `Search any model on Hugging Face`,
  "models.anyLink": `Any other model: a direct link to a gguf`,
  "models.where": `Where models live`,
  "plan.measuring": `Measuring...`,
  "plan.measure": `Measure`,
  "plan.measureAgain": `Measure again`,
  "plan.unavailable": `The automatic hardware planner is not in this build.`,
  "plan.unavailable.help": `Settings keep their defaults and the values you set yourself. Tune them in`,
  "plan.auto": `Plan before every load`,
  "plan.auto.help": `, on a quiet machine (the previous model is unloaded first).`,
  "plan.notMeasured": `Not measured yet.`,
  "plan.loading": `Loading the model; the plan of this load shows once the session opens. Below: the previous plan.`,
  "plan.badge.before": `From before this load`,
  "plan.badge.runs": `The loaded model runs this plan`,
  "plan.badge.last": `The last plan measured`,
  "plan.notApplicable": `Not applicable in this build:`,
  "plan.apply": `Apply plan`,
  "plan.apply.help": `Loads the model on this plan. Values you set yourself are never changed.`,
  "plan.applied.none": `Plan applied: every setting already had the plan's value.`,
  "plan.applied.one": `Plan applied. One setting changed:`,
  "plan.applied.other": `Plan applied. {n} settings changed:`,
  "plan.applied.unset": `not set`,
  "plan.applied.on": `on`,
  "plan.applied.off": `off`,
  "plan.decisions.none": `This plan changed no setting: the defaults and your own values already suit this computer.`,
  "plan.group.set": `Set by the plan`,
  "plan.group.kept": `Left as is`,
  "plan.group.kept.hint": `Settings the plan looked at and left as they were.`,
  "plan.group.notes": `Notes`,
  "plan.group.notes.hint": `What the plan measured and weighed. None of these is a setting.`,
  "plan.section.command": `Command`,
  "plan.diagnostic": `Copy diagnostic`,
  "plan.diagnostic.help": `The command and the planner's whole account, for a bug report.`,
  "plan.diagnostic.copied": `Copied.`,
  "plan.howItDecides": `How the planner decides`,
  "plan.clipboard": `The clipboard is not available here. Copy it by hand:`,
  "plan.carried": `Decisions from the last applied plan`,
  "plan.carried.help": `What the settings carry now; Measure shows the plan in full.`,
  "machine.title": `Wizard`,
  "machine.lead": `How the model runs here and why. Every setting starts on automatic; change one and it stays yours until you give it back.`,
  "machine.story.memory": `Free memory`,
  "machine.story.model": `The model`,
  "machine.story.so": `So`,
  "machine.story.expected": `Expected speed`,
  "machine.story.measured": `Measured speed`,
  "machine.story.afterLoad": `Measured once the model answers.`,
  "machine.band.memory": `Memory`,
  "machine.band.model": `The model`,
  "machine.band.other": `System and other apps`,
  "machine.band.free": `Free`,
  "machine.band.inMemory": `Kept in memory`,
  "machine.band.onStorage": `Read from storage as it writes`,
  "machine.band.edge": `Where this computer's memory ends`,
  "machine.storage": `Storage`,
  "machine.storage.rate": `Reads {rate}`,
  "machine.storage.holds": `Holds the model, {size}`,
  "machine.storage.streams": `The parts of the model not in memory are read from here while it writes.`,
  "machine.storage.once": `The model is read from here once, as it loads.`,
  "machine.flow.stream": `streams experts`,
  "machine.flow.load": `loads once`,
  "machine.memory": `Memory`,
  "machine.memory.name": `Memory: {size}`,
  "machine.memory.free": `{size} free for a model now`,
  "machine.device.own": `{size} of its own`,
  "machine.photo": `Photo`,
  "machine.path": `The parts of this machine, one step each`,
  "machine.step.of": `Step {n} of {total}`,
  "machine.step.yours": `{n} set by you`,
  "machine.step.more": `More settings and tests ({n})`,
  "machine.step.back": `Back: {label}`,
  "machine.step.next": `Next: {label}`,
  "machine.others": `The plan also chose`,
  "machine.notes": `What the planner found ({n})`,
  "machine.runs.none": `No runs yet: load a model and it is listed here, with the speed it was expected at and the speed it wrote at.`,
  "machine.runs.model": `Model`,
  "machine.runs.setup": `Set up`,
  "machine.runs.expected": `Expected`,
  "machine.runs.measured": `Measured`,
  "machine.runs.auto": `Automatic`,
  "machine.runs.manual": `By hand`,
  "machine.runs.note": `Words a second, the last answer of each run. Kept while the app runs.`,
  "machine.dev": `For developers: the command line and the planner's full account`,
  "machine.stage": `How the model moves through this machine`,
  "machine.memory.held": `held`,
  "machine.flow.streams": `{size} read as it writes`,
  "machine.result.measured": `tokens a second on the last answer`,
  "machine.result.expected": `Not measured yet. The plan expects {rate} tokens a second; the speed of a real answer shows here once the model answers.`,
  "machine.result.none": `No speed yet: it shows here once the model answers.`,
  "machine.tabs": `The plan in detail`,
  "machine.tab.choices": `Choices`,
  "machine.tab.runs": `Last runs`,
  "machine.why": `Why this plan`,
  "advisor.title": `For this computer`,
  "advisor.lead": `Each model checked against this machine before any download: whether it fits, how fast it would answer here, and how large it is.`,
  "advisor.sort": `Order`,
  "advisor.sort.balanced": `Balanced`,
  "advisor.sort.quality": `Best answers`,
  "advisor.sort.speed": `Fastest`,
  "advisor.checking": `Checking each model against this machine…`,
  "advisor.showAll": `Show {n} more that would be slow or not fit here`,
  "advisor.showGood": `Show only the ones good here`,
  "advisor.noSpeed": `Speeds appear once this machine has been measured: loading any model measures it.`,
  "advisor.failed": `Could not be checked now.`,
  "advisor.chart.label": `Models by speed here and by size`,
  "advisor.chart.pace": `reading pace and faster`,
  "advisor.chart.x": `tokens a second here`,
  "advisor.chart.y": `parameters`,
  "advisor.onDisk": `On this computer`,
  "advisor.downloading": `Downloading`,
  "advisor.download": `Download {size}`,
  "advisor.col.model": `Model`,
  "advisor.col.fit": `On this machine`,
  "advisor.col.speed": `Speed`,
  "advisor.col.size": `Parameters`,
  "advisor.bits": `{n} bits`,
  "advisor.calibrated": `Set by this computer's own answers: they ran at {share}% of the speed this list priced them at, so the plan's {planned} tok/s is scaled to match.`,
  "advisor.kept": `From the last time this computer was measured: loading a model measures it again.`,
  "advisor.col.action": `Action`,
  "advisor.fit.whole": `Fits in memory`,
  "advisor.fit.streams": `Part from storage`,
  "advisor.fit.reads": `Reads from storage`,
  "advisor.fit.tooLarge": `Too large`,
  "advisor.fit.noDisk": `No room on disk`,
  "advisor.fit.unknown": `Memory unknown`,
  "advisor.fit.notModel": `Not a model`,
  "advisor.fit.bar": `{held} held in memory, {streamed} read from storage`,
  "advisor.speed.unmeasured": `After a first load`,
  "advisor.notChecked": `Not checked`,
  "advisor.panel.title": `Size against speed`,
  "advisor.details": `How this was worked out`,
  "advisor.loaded": `Loaded`,
  "advisor.get": `Get`,
  "advisor.resume": `Resume`,
  "advisor.foundAt": `Found at {publisher} on Hugging Face.`,
  "models.addFolder": `Add a folder of models`,
  "addFolder.title": `Add a folder of models`,
  "addFolder.what": `Already have .gguf models on this computer, from another app or an earlier download? Add their folder: they are listed here and loaded where they are. Nothing is copied or written there.`,
  "addFolder.hfCache": `This computer has models downloaded with Hugging Face tools, in`,
  "addFolder.hfCache.add": `List these models`,
  "addFolder.choose": `Choose a folder`,
  "addFolder.another": `Add another folder`,
  "addFolder.found.one": `Found {n} model in {dir}.`,
  "addFolder.found.other": `Found {n} models in {dir}.`,
  "addFolder.none": `No .gguf model in {dir}. The folder stays listed: models put there later show up.`,
  "models.yours.recent": `Loaded lately`,
  "models.yours.all.one": `Show all {n} model`,
  "models.yours.all.other": `Show all {n} models`,
  "models.yours.fewer": `Show only the latest`,
  "setup.step.machine": `This machine`,
  "setup.step.model": `A model`,
  "setup.machine.title": `This computer can hold {size} of a model in memory.`,
  "setup.machine.unknown": `How much of a model this computer can hold is not measured yet.`,
  "setup.machine.streams": `A larger mixture-of-experts model streams the experts it needs from storage while it writes.`,
  "setup.machine.choose": `Choose a model`,
  "setup.machine.have": `I already have one`,
  "setup.part.memory": `Memory`,
  "setup.part.memory.sub": `{total}, {free} free`,
  "setup.part.threads": `{n} threads`,
  "setup.back": `Back`,
};
function Z(e, t) {
  let n = id[e] ?? e;
  return (
    t && (n = n.replace(/\{(\w+)\}/g, (e, n) => (n in t ? String(t[n]) : e))),
    n
  );
}
function ad(e, t, n) {
  return Z(`${e}.${t === 1 ? `one` : `other`}`, { n: t, ...n });
}
var od = U(`<div class="md svelte-xioz66"></div>`);
function sd(e, t) {
  j(t, !0);
  let n = N(() => ed(t.text)),
    r = {
      idle: `action.copy`,
      ok: `action.copied`,
      failed: `action.copyFailed`,
    };
  function i(e, t) {
    let n = () => {
      for (let t of e.querySelectorAll(`pre`)) {
        if (t.parentElement?.classList.contains(`code-block`)) continue;
        let e = document.createElement(`div`);
        ((e.className = `code-block`), t.replaceWith(e), e.appendChild(t));
        let n =
            t
              .querySelector(`code`)
              ?.className.match(/language-([\w+#.-]+)/)?.[1] ?? ``,
          i = document.createElement(`div`);
        i.className = `code-bar`;
        let a = document.createElement(`span`);
        a.textContent = n;
        let o = document.createElement(`button`);
        ((o.type = `button`),
          (o.className = `ghost small`),
          (o.textContent = Z(`action.copy`)));
        let s = rd((e, t) => (o.textContent = Z(r[t])), { failureStays: !1 });
        (o.addEventListener(`click`, () => s(t.textContent ?? ``)),
          i.append(a, o),
          e.prepend(i));
      }
    };
    return (n(), { update: () => queueMicrotask(n) });
  }
  var a = od();
  (Ka(a, () => V(n), !0),
    A(a),
    Ja(
      a,
      (e, t) => i?.(e, t),
      () => V(n),
    ),
    W(e, a),
    M());
}
function cd() {
  try {
    return globalThis.localStorage ?? void 0;
  } catch {
    return;
  }
}
function ld(e, t = cd()) {
  try {
    return t?.getItem(e) ?? null;
  } catch {
    return null;
  }
}
function ud(e, t, n = cd()) {
  try {
    n?.setItem(e, t);
  } catch {}
}
function dd(e, t = cd()) {
  try {
    t?.removeItem(e);
  } catch {}
}
var fd = `bmoe.apiKey`,
  pd = ld(fd) ?? ``,
  md = new Set(),
  hd = {
    key() {
      return pd;
    },
    set(e) {
      ((pd = e.trim()), pd ? ud(fd, pd) : dd(fd));
    },
    headers() {
      return pd ? { Authorization: `Bearer ${pd}` } : {};
    },
    onUnauthorized(e) {
      return (
        md.add(e),
        () => {
          md.delete(e);
        }
      );
    },
    unauthorized() {
      for (let e of md) e();
    },
  },
  gd = class {
    buffer = ``;
    dataLines = [];
    eventName = ``;
    lastId;
    hasData = !1;
    pendingCR = !1;
    push(e) {
      let t = [],
        n = e;
      (this.pendingCR &&
        ((this.pendingCR = !1),
        n.startsWith(`
`) && (n = n.slice(1))),
        (this.buffer += n));
      let r = 0;
      for (let e = 0; e < this.buffer.length; e++) {
        let n = this.buffer[e];
        (n ===
          `
` ||
          n === `\r`) &&
          (this.line(this.buffer.slice(r, e), t),
          n === `\r` &&
            (e + 1 < this.buffer.length
              ? this.buffer[e + 1] ===
                  `
` && e++
              : (this.pendingCR = !0)),
          (r = e + 1));
      }
      return ((this.buffer = this.buffer.slice(r)), t);
    }
    end() {
      let e = [];
      return (
        this.buffer.length > 0 && this.line(this.buffer, e),
        (this.buffer = ``),
        this.line(``, e),
        e
      );
    }
    line(e, t) {
      if (e === ``) {
        if (this.hasData) {
          let e = {
            event: this.eventName || `message`,
            data: this.dataLines.join(`
`),
          };
          (this.lastId !== void 0 && (e.id = this.lastId), t.push(e));
        }
        ((this.dataLines = []), (this.eventName = ``), (this.hasData = !1));
        return;
      }
      if (e.startsWith(`:`)) return;
      let n = e.indexOf(`:`),
        r = n < 0 ? e : e.slice(0, n),
        i = n < 0 ? `` : e.slice(n + 1);
      switch ((i.startsWith(` `) && (i = i.slice(1)), r)) {
        case `data`:
          (this.dataLines.push(i), (this.hasData = !0));
          break;
        case `event`:
          this.eventName = i;
          break;
        case `id`:
          this.lastId = i;
      }
    }
  };
function _d(e) {
  return typeof e == `object` && !!e && !Array.isArray(e);
}
var vd = (e) => typeof e == `string`,
  yd = (e) => typeof e == `number` && Number.isFinite(e),
  bd = (e) => typeof e == `boolean`;
function xd(e) {
  if (!_d(e) || !vd(e.version) || !vd(e.state) || !bd(e.generating)) return !1;
  let t = e.model;
  return t === null || (_d(t) && vd(t.path) && vd(t.name) && bd(t.streaming));
}
function Sd(e) {
  return _d(e) && _d(e.values) && Array.isArray(e.user_keys) && bd(e.valid);
}
function Cd(e) {
  return (
    Array.isArray(e) &&
    e.every((e) => _d(e) && vd(e.key) && vd(e.type) && vd(e.group))
  );
}
function wd(e) {
  return (
    _d(e) &&
    vd(e.models_dir) &&
    Array.isArray(e.local) &&
    e.local.every((e) => _d(e) && vd(e.name) && vd(e.path)) &&
    Array.isArray(e.catalog) &&
    e.catalog.every((e) => _d(e) && vd(e.id) && vd(e.title))
  );
}
function Td(e) {
  return (
    _d(e) &&
    vd(e.repo) &&
    Array.isArray(e.models) &&
    e.models.every(
      (e) =>
        _d(e) &&
        vd(e.name) &&
        yd(e.bytes) &&
        bd(e.complete) &&
        Array.isArray(e.files),
    )
  );
}
function Ed(e) {
  return (
    _d(e) &&
    vd(e.query) &&
    Array.isArray(e.repos) &&
    e.repos.every((e) => _d(e) && vd(e.id))
  );
}
function Dd(e) {
  return (
    _d(e.model) &&
    bd(e.model.readable) &&
    _d(e.verdict) &&
    bd(e.verdict.downloadable) &&
    vd(e.verdict.mode) &&
    vd(e.verdict.disk) &&
    vd(e.verdict.memory)
  );
}
function Od(e) {
  return _d(e) && vd(e.id) && yd(e.bytes) && Dd(e);
}
function kd(e) {
  return _d(e) && vd(e.name) && yd(e.bytes) && Dd(e);
}
function Ad(e) {
  return (
    _d(e) &&
    bd(e.configured) &&
    Array.isArray(e.models) &&
    e.models.every(
      (e) => _d(e) && vd(e.id) && vd(e.repo) && vd(e.revision) && vd(e.name),
    )
  );
}
function jd(e) {
  return _d(e) && vd(e.id);
}
function Md(e) {
  return !_d(e) || !bd(e.available)
    ? !1
    : !e.available ||
        vd(e.error) ||
        e.none === !0 ||
        e.cancelled === !0 ||
        Array.isArray(e.decisions);
}
function Nd(e) {
  return _d(e) && bd(e.cancelled) && yd(e.best) && Array.isArray(e.choice_logp);
}
function Pd(e) {
  return _d(e) && yd(e.step) && yd(e.wall_ms);
}
function Fd(e) {
  return _d(e) && bd(e.cancelled) && yd(e.tokens) && yd(e.tok_s);
}
function Id(e) {
  return _d(e) && vd(e.id) && vd(e.state);
}
function Ld(e) {
  return _d(e) && vd(e.step);
}
var Rd = `context_full`,
  zd = `no_model`,
  Bd = `bad_response`,
  Vd = `busy`,
  Hd = `local_only`,
  Ud = `not_a_folder`,
  Wd = {
    [Vd]: `error.busy`,
    [zd]: `error.noModel`,
    [Hd]: `error.localOnly`,
    [Rd]: `error.contextFull`,
    [Ud]: `error.notAFolder`,
  };
function Gd(e) {
  return Wd[e];
}
function Kd(e) {
  return e instanceof Jd && e.code === `stopped`;
}
function qd(e) {
  return e instanceof Error ? e.message : String(e);
}
var Jd = class extends Error {
  status;
  body;
  code;
  constructor(e, t, n) {
    (super(t), (this.name = `ApiError`), (this.status = e), (this.body = n));
    let r = n?.code;
    this.code = typeof r == `string` ? r : ``;
  }
};
async function Yd(e) {
  let t = null,
    n = `${e.status} ${e.statusText}`.trim();
  try {
    let r = await e.text();
    if (r)
      try {
        t = JSON.parse(r);
        let e = t.error;
        typeof e == `string` && e && (n = e);
      } catch {
        n = r;
      }
  } catch {}
  return new Jd(e.status, n, t);
}
async function Xd(e) {
  return (e.status === 401 && hd.unauthorized(), Yd(e));
}
async function Zd(e, t, n, r) {
  let i = hd.headers();
  e !== `GET` && (i[`Content-Type`] = `application/json`);
  let a = { method: e, headers: i };
  n !== void 0 && (a.body = JSON.stringify(n));
  let o = await fetch(t, a);
  if (!o.ok) throw await Xd(o);
  let s = await o.text(),
    c = null;
  try {
    c = s ? JSON.parse(s) : null;
  } catch {
    throw new Jd(o.status, `the server's answer to ${t} is not JSON`, {
      code: Bd,
    });
  }
  if (r && !r(c))
    throw new Jd(
      o.status,
      `the server's answer to ${t} is not what this UI expects`,
      { code: Bd },
    );
  return c;
}
async function Qd(e) {
  let t = await fetch(e, { headers: hd.headers() });
  if (!t.ok) throw await Xd(t);
  return t.text();
}
function $d(e) {
  let t = e;
  return (
    typeof t == `object` &&
    !!t &&
    typeof t.recording == `boolean` &&
    Array.isArray(t.records)
  );
}
var ef = (e) => `api/metrics/records/${encodeURIComponent(e)}`,
  tf = {
    info: () => Zd(`GET`, `api/info`, void 0, xd),
    params: () => Zd(`GET`, `api/params`, void 0, Cd),
    config: () => Zd(`GET`, `api/config`, void 0, Sd),
    updateConfig: (e) => Zd(`PUT`, `api/config`, e, Sd),
    load: (e) => Zd(`POST`, `api/session/load`, e ? { model: e } : {}),
    unload: () => Zd(`POST`, `api/session/unload`),
    cancel: () => Zd(`POST`, `api/cancel`),
    models: () => Zd(`GET`, `api/models`, void 0, wd),
    setModelFolders: (e) => Zd(`PUT`, `api/models/folders`, e, wd),
    download: (e) => Zd(`POST`, `api/models/download`, { id: e }),
    cancelDownload: (e) =>
      Zd(`DELETE`, `api/models/download/${encodeURIComponent(e)}`),
    deletePartial: (e) =>
      Zd(`DELETE`, `api/models/partial/${encodeURIComponent(e)}`),
    hfSearch: (e, t) =>
      Zd(
        `POST`,
        `api/hf/search`,
        t ? { query: e, token: t } : { query: e },
        Ed,
      ),
    hfModels: (e, t) =>
      Zd(`POST`, `api/hf/models`, t ? { repo: e, token: t } : { repo: e }, Td),
    hfInspect: (e) => Zd(`POST`, `api/hf/inspect`, e, kd),
    inspectEntry: (e) => Zd(`POST`, `api/models/inspect`, { id: e }, Od),
    hfAdd: (e) => Zd(`POST`, `api/hf/add`, e, jd),
    discover: (e = !1) =>
      Zd(`GET`, e ? `api/discover?refresh=1` : `api/discover`, void 0, Ad),
    discoverAdd: (e) =>
      Zd(
        `POST`,
        `api/hf/add`,
        { repo: `${e.repo}/tree/${e.revision}`, name: e.name, projector: !1 },
        jd,
      ),
    removeAdded: (e) => Zd(`DELETE`, `api/hf/entry/${encodeURIComponent(e)}`),
    addUrl: (e) => Zd(`POST`, `api/models/url`, { url: e }, jd),
    deleteModel: (e, t = ``) =>
      Zd(
        `DELETE`,
        `api/models/local/${e.split(`/`).map(encodeURIComponent).join(`/`)}${t ? `?dir=${encodeURIComponent(t)}` : ``}`,
      ),
    plan: (e = `cached`) =>
      Zd(
        `GET`,
        e === `measure` ? `api/plan?measure=1` : `api/plan?cached=1`,
        void 0,
        Md,
      ),
    applyPlan: (e) => Zd(`POST`, `api/plan/apply`, e, Sd),
    runs: () =>
      Zd(
        `GET`,
        `api/runs`,
        void 0,
        (e) => typeof e == `object` && !!e && Array.isArray(e.runs),
      ),
    metricsRecords: () => Zd(`GET`, `api/metrics/records`, void 0, $d),
    setRecording: (e) =>
      Zd(
        `POST`,
        `api/metrics/recording`,
        { on: e },
        (e) => typeof e?.recording == `boolean`,
      ),
    metricsRecord: (e) => Qd(ef(e)),
    deleteMetricsRecord: (e) => Zd(`DELETE`, ef(e)),
    log: (e = 400) =>
      Zd(`GET`, `api/log?lines=${e}`, void 0, (e) => Array.isArray(e?.lines)),
    logText: () => Qd(`api/log/text`),
    decide: (e) => Zd(`POST`, `api/decide`, e, Nd),
  },
  nf = `api/events`;
async function rf(e, t, n) {
  let r = await fetch(nf, {
    headers: { ...hd.headers(), Accept: `text/event-stream` },
    signal: n,
  });
  if (!r.ok) throw await Xd(r);
  if (!r.body) throw new Jd(r.status, `empty response body`, null);
  e();
  let i = r.body.getReader(),
    a = new TextDecoder(),
    o = new gd();
  try {
    for (;;) {
      let { value: e, done: n } = await i.read();
      if (n) {
        for (let e of o.push(a.decode())) t(e);
        for (let e of o.end()) t(e);
        return;
      }
      for (let n of o.push(a.decode(e, { stream: !0 }))) t(n);
    }
  } finally {
    i.cancel().catch(() => {});
  }
}
var af = [`ask`, `read_only`, `full`],
  of = (e) => typeof e == `string`,
  sf = new Set([`user`, `assistant`, `tool`, `notice`]);
function cf(e) {
  return _d(e) && of(e.id) && of(e.kind) && sf.has(e.kind);
}
var lf = `builtin`;
function uf(e) {
  return (
    _d(e) &&
    typeof e.tools == `boolean` &&
    typeof e.commands == `boolean` &&
    Array.isArray(e.agents) &&
    e.agents.every(
      (e) => _d(e) && of(e.id) && of(e.name) && typeof e.available == `boolean`,
    ) &&
    _d(e.image_limits) &&
    typeof e.image_limits.max_images == `number` &&
    typeof e.image_limits.max_bytes == `number`
  );
}
function df(e) {
  return _d(e) && of(e.id);
}
function ff(e) {
  return Array.isArray(e) && e.every(df);
}
function pf(e) {
  return df(e) && Array.isArray(e.items);
}
function mf(e) {
  return _d(e) && of(e.conversation) && cf(e.item);
}
function hf(e) {
  return _d(e) && of(e.conversation) && of(e.item);
}
function gf(e) {
  return (
    _d(e) &&
    of(e.conversation) &&
    typeof e.total == `number` &&
    typeof e.cached == `number` &&
    typeof e.processed == `number`
  );
}
function _f(e) {
  let t = e.total - e.cached;
  return t <= 0 ? 1 : Math.min(1, Math.max(0, e.processed / t));
}
function vf(e) {
  return _d(e) && of(e.id);
}
var yf = (e) => (t) => Array.isArray(t) && t.every(e),
  bf = (e) => _d(e) && of(e.id) && of(e.path),
  xf = (e) => _d(e) && of(e.name),
  Sf = (e) => _d(e) && of(e.id) && _d(e.schedule),
  Cf = (e) => _d(e) && of(e.id) && Array.isArray(e.models),
  wf = (e) => _d(e) && of(e.base_url) && Array.isArray(e.apis),
  Tf = (e) =>
    _d(e) &&
    of(e.id) &&
    of(e.name) &&
    of(e.snippet) &&
    typeof e.writable == `boolean` &&
    Array.isArray(e.files),
  Ef = (e) =>
    _d(e) &&
    typeof e.local == `boolean` &&
    Array.isArray(e.clients) &&
    e.clients.every(Tf),
  Df = (e) => _d(e) && of(e.state) && Array.isArray(e.files),
  Of = (e) => _d(e) && Array.isArray(e.packs),
  kf = (e) => _d(e) && typeof e.available == `boolean`;
function Af(e) {
  return e == null || e === ``
    ? NaN
    : typeof e == `number`
      ? e < 1e12
        ? e * 1e3
        : e
      : /^\d+(\.\d+)?$/.test(e)
        ? Af(Number(e))
        : Date.parse(e);
}
var jf = encodeURIComponent,
  Mf = (e) =>
    _d(e) &&
    typeof e.text == `string` &&
    typeof e.own == `string` &&
    (e.tokens === null || typeof e.tokens == `number`) &&
    typeof e.external == `boolean`,
  Nf = {
    capabilities: () => Zd(`GET`, `api/agent`, void 0, uf),
    workspaces: () => Zd(`GET`, `api/workspaces`, void 0, yf(bf)),
    addWorkspace: (e, t) =>
      Zd(`POST`, `api/workspaces`, t ? { path: e, name: t } : { path: e }, bf),
    removeWorkspace: (e) => Zd(`DELETE`, `api/workspaces/${jf(e)}`),
    conversations: () => Zd(`GET`, `api/conversations`, void 0, ff),
    createConversation: (e) => Zd(`POST`, `api/conversations`, e, df),
    conversation: (e) => Zd(`GET`, `api/conversations/${jf(e)}`, void 0, pf),
    patchConversation: (e, t) => Zd(`PATCH`, `api/conversations/${jf(e)}`, t),
    deleteConversation: (e) => Zd(`DELETE`, `api/conversations/${jf(e)}`),
    send: (e, t, n, r) =>
      Zd(
        `POST`,
        `api/conversations/${jf(e)}/messages`,
        {
          text: t,
          ...(n === void 0 ? {} : { think: n }),
          ...(r && r.length ? { images: r } : {}),
        },
        (e) => _d(e) && cf(e.item),
      ),
    edit: (e, t, n, r) =>
      Zd(`POST`, `api/conversations/${jf(e)}/edit`, {
        item: t,
        text: n,
        ...(r && r.length ? { images: r } : {}),
      }),
    approval: (e, t, n) =>
      Zd(`POST`, `api/conversations/${jf(e)}/approval`, {
        item: t,
        decision: n,
      }),
    stop: (e) => Zd(`POST`, `api/conversations/${jf(e)}/stop`),
    fileUrl: (e, t) => `api/conversations/${jf(e)}/file?path=${jf(t)}`,
    async file(e, t, n) {
      let r = await fetch(Nf.fileUrl(e, t), {
        headers: hd.headers(),
        signal: n,
      });
      if (!r.ok) throw await Xd(r);
      let i = r.headers.get(`Content-Type`) ?? ``;
      return { blob: await r.blob(), type: i };
    },
    systemPrompt: (e) =>
      Zd(`GET`, `api/conversations/${jf(e)}/system`, void 0, Mf),
    skills: () => Zd(`GET`, `api/skills`, void 0, yf(xf)),
    createSkill: (e) => Zd(`POST`, `api/skills`, e),
    updateSkill: (e, t) => Zd(`PUT`, `api/skills/${jf(e)}`, t),
    enableSkill: (e, t) => Zd(`PATCH`, `api/skills/${jf(e)}`, { enabled: t }),
    deleteSkill: (e) => Zd(`DELETE`, `api/skills/${jf(e)}`),
    tasks: () => Zd(`GET`, `api/tasks`, void 0, yf(Sf)),
    createTask: (e) => Zd(`POST`, `api/tasks`, e),
    updateTask: (e, t) => Zd(`PUT`, `api/tasks/${jf(e)}`, t),
    deleteTask: (e) => Zd(`DELETE`, `api/tasks/${jf(e)}`),
    runTask: (e) => Zd(`POST`, `api/tasks/${jf(e)}/run`),
    providers: () => Zd(`GET`, `api/providers`, void 0, yf(Cf)),
    createProvider: (e) => Zd(`POST`, `api/providers`, e),
    updateProvider: (e, t) => Zd(`PUT`, `api/providers/${jf(e)}`, t),
    deleteProvider: (e) => Zd(`DELETE`, `api/providers/${jf(e)}`),
    serving: () => Zd(`GET`, `api/serving`, void 0, wf),
    connections: () => Zd(`GET`, `api/connect`, void 0, Ef),
    connect: (e) => Zd(`POST`, `api/connect/${jf(e)}`, {}, Df),
    disconnect: (e) =>
      Zd(
        `DELETE`,
        `api/connect/${jf(e)}`,
        void 0,
        (e) => _d(e) && Array.isArray(e.files) && Array.isArray(e.kept),
      ),
    backends: (e = !1) =>
      Zd(`GET`, e ? `api/backends?refresh=1` : `api/backends`, void 0, Of),
    installBackend: (e) => Zd(`POST`, `api/backends/${jf(e)}/install`),
    update: () => Zd(`GET`, `api/update`, void 0, kf),
    downloadUpdate: () =>
      Zd(
        `POST`,
        `api/update/download`,
        void 0,
        (e) => _d(e) && typeof e.path == `string`,
      ),
  },
  Pf = [`B`, `KiB`, `MiB`, `GiB`, `TiB`];
function Ff(e) {
  if (!Number.isFinite(e) || e < 0) return `?`;
  let t = e,
    n = 0;
  for (; t >= 1024 && n < Pf.length - 1; ) ((t /= 1024), n++);
  return `${t.toFixed(n === 0 || t >= 100 ? 0 : 1)} ${Pf[n]}`;
}
function If(e) {
  return Ff(e * 1024 * 1024);
}
function Lf(e, t = 1) {
  return e == null || !Number.isFinite(e) ? `-` : e.toFixed(t);
}
function Rf(e) {
  return (e * 1024 * 1024) / 1e9;
}
function zf(e, t = 1) {
  return `${Rf(e).toFixed(t)} ${Z(`unit.gbPerSec`)}`;
}
function Bf(e) {
  let t = e.map((e) => (Number.isFinite(e) && e > 0 ? e : 0)),
    n = t.reduce((e, t) => e + t, 0);
  if (n <= 0) return t.map(() => 0);
  let r = t.map((e) => (100 * e) / n),
    i = r.map((e) => Math.floor(e)),
    a = 100 - i.reduce((e, t) => e + t, 0),
    o = r
      .map((e, t) => ({ i: t, r: e - Math.floor(e) }))
      .sort((e, t) => t.r - e.r);
  for (let { i: e } of o) {
    if (a <= 0) break;
    (i[e]++, a--);
  }
  return i;
}
function Vf(e, t = 0) {
  return `${(e * 100).toFixed(t)}%`;
}
function Hf(e) {
  return e === ``
    ? `""`
    : /[\s"']/.test(e)
      ? `"${e.replace(/(["\\])/g, `\\$1`)}"`
      : e;
}
function Uf(e) {
  return [`bmoe-cli`, ...e.map(Hf)].join(` `);
}
function Wf(e, t) {
  return Z(`models.resume`, { got: Ff(e), total: Ff(t) });
}
function Gf(e, t) {
  return t > 0 ? Math.min(1, Math.max(0, e / t)) : null;
}
var Kf = new Set(
    `c cc cpp cxx h hh hpp hxx m mm cs java kt kts swift go rs py rb php js mjs cjs ts tsx jsx svelte vue css scss less json jsonc yaml yml toml ini cfg conf sh bash zsh ps1 bat cmd sql lua pl r dart scala zig cmake gradle xml diff patch`.split(
      ` `,
    ),
  ),
  qf = new Set(`png jpg jpeg gif webp avif bmp ico`.split(` `)),
  Jf = new Set(`txt log csv tsv text`.split(` `));
function Yf(e) {
  let t = e.split(`/`).pop() ?? e,
    n = t.lastIndexOf(`.`);
  return n <= 0 ? `` : t.slice(n + 1).toLowerCase();
}
function Xf(e, t = ``) {
  let n = Yf(e),
    r = t.toLowerCase().split(`;`)[0].trim();
  return r === `image/svg+xml` || n === `svg`
    ? `svg`
    : r === `text/html` || n === `html` || n === `htm`
      ? `html`
      : r === `text/markdown` || n === `md` || n === `markdown`
        ? `markdown`
        : r.startsWith(`image/`) || qf.has(n)
          ? `image`
          : Kf.has(n)
            ? `code`
            : Jf.has(n) ||
                r.startsWith(`text/`) ||
                r === `application/json` ||
                r === ``
              ? `text`
              : `binary`;
}
var Zf = new Set([`html`, `svg`]),
  Qf = 524288,
  $f = new (class {
    #e = P(``);
    get conversation() {
      return V(this.#e);
    }
    set conversation(e) {
      F(this.#e, e, !0);
    }
    #t = P(``);
    get path() {
      return V(this.#t);
    }
    set path(e) {
      F(this.#t, e, !0);
    }
    #n = P(!1);
    get open() {
      return V(this.#n);
    }
    set open(e) {
      F(this.#n, e, !0);
    }
    #r = P(!1);
    get fullscreen() {
      return V(this.#r);
    }
    set fullscreen(e) {
      F(this.#r, e, !0);
    }
    #i = P(0);
    get revision() {
      return V(this.#i);
    }
    set revision(e) {
      F(this.#i, e, !0);
    }
    show(e, t) {
      ((this.conversation = e),
        (this.path = t),
        (this.open = !0),
        this.revision++);
    }
    refresh() {
      this.revision++;
    }
    close() {
      ((this.open = !1), (this.fullscreen = !1));
    }
  })(),
  ep = U(`<span class="path muted svelte-1exj6sy"> </span>`),
  tp = U(
    `<div class="empty-state"><!> <p> </p> <p class="small"> </p> <button type="button"> </button></div>`,
  ),
  np = U(
    `<div class="skel svelte-1exj6sy"><span class="skeleton svelte-1exj6sy"></span><span class="skeleton svelte-1exj6sy"></span><span class="skeleton short svelte-1exj6sy"></span></div>`,
  ),
  rp = U(
    `<iframe sandbox="allow-scripts" referrerpolicy="no-referrer" class="svelte-1exj6sy"></iframe>`,
  ),
  ip = U(
    `<div class="image svelte-1exj6sy"><img class="svelte-1exj6sy"/></div>`,
  ),
  ap = U(`<div class="doc svelte-1exj6sy"><!></div>`),
  op = U(`<pre class="code svelte-1exj6sy"><code></code></pre>`),
  sp = U(`<div class="empty-state"><!><p> </p></div>`),
  cp = U(`<pre class="code svelte-1exj6sy"> </pre>`),
  lp = U(`<p class="cut muted small svelte-1exj6sy"> </p>`),
  up = U(
    `<section><header class="svelte-1exj6sy"><!> <span class="name svelte-1exj6sy"> </span> <!> <span class="spacer"></span> <button type="button" class="ghost icon small"><!></button> <button type="button" class="ghost icon small"><!></button> <button type="button" class="ghost icon small"><!></button></header> <div class="body svelte-1exj6sy"><!> <!></div></section>`,
  );
function dp(e, t) {
  j(t, !0);
  let n = P(`text`),
    r = P(``),
    i = P(``),
    a = P(0),
    o = P(!1),
    s = P(``),
    c = P(!1),
    l = ``;
  function u() {
    (l && URL.revokeObjectURL(l), (l = ``));
  }
  let d = (e) =>
    new Promise((t, n) => {
      let r = new FileReader();
      ((r.onload = () => t(String(r.result))),
        (r.onerror = () => n(r.error)),
        r.readAsDataURL(e));
    });
  pr(() => {
    let e = $f.conversation,
      t = $f.path;
    if (($f.revision, !$f.open || !e || !t)) return;
    let n = new AbortController();
    return (f(e, t, n.signal), () => n.abort());
  });
  async function f(e, t, f) {
    (F(o, !0), F(s, ``), F(i, ``), F(r, ``), F(c, !1), u());
    try {
      let o = Xf(t);
      if (Zf.has(o) && !hd.key()) {
        (F(n, o, !0), F(i, `${Nf.fileUrl(e, t)}&r=${$f.revision}`), F(a, 0));
        return;
      }
      let s = await Nf.file(e, t, f);
      (F(a, s.blob.size, !0),
        F(n, Xf(t, s.type), !0),
        Zf.has(V(n))
          ? ((l = URL.createObjectURL(s.blob)), F(i, l, !0))
          : V(n) === `image`
            ? F(i, await d(s.blob), !0)
            : V(n) !== `binary` &&
              (F(c, s.blob.size > Qf),
              F(r, await (V(c) ? s.blob.slice(0, Qf) : s.blob).text(), !0)));
    } catch (e) {
      if (f.aborted) return;
      F(s, qd(e), !0);
    } finally {
      f.aborted || F(o, !1);
    }
  }
  pr(() => () => u());
  let p = N(() => $f.path.split(`/`).pop() ?? $f.path),
    m = N(() => (V(n) === `code` ? Zu(V(r), Yf($f.path)) : ``));
  function h(e) {
    e.key === `Escape` && $f.fullscreen && ($f.fullscreen = !1);
  }
  var g = up();
  $i(`keydown`, gn, h);
  let _;
  var v = I(g),
    y = I(v);
  X(y, { name: `file`, size: 16 });
  var b = z(y, 2),
    x = R(b, !0),
    S = z(b, 2),
    C = (e) => {
      var t = ep(),
        n = R(t, !0);
      (B(() => G(n, $f.path)), W(e, t));
    };
  K(S, (e) => {
    $f.path !== V(p) && e(C);
  });
  var w = z(S, 4);
  (X(I(w), { name: `refresh`, size: 16 }), A(w));
  var T = z(w, 2);
  (X(I(T), { name: `expand`, size: 16 }), A(T));
  var E = z(T, 2);
  (X(I(E), { name: `close`, size: 16 }), A(E), A(v));
  var D = z(v, 2),
    ee = I(D),
    O = (e) => {
      var t = tp(),
        n = I(t);
      X(n, { name: `alert`, size: 24 });
      var r = z(n, 2),
        i = R(r, !0),
        a = z(r, 2),
        o = R(a, !0),
        c = z(a, 2),
        l = R(c, !0);
      (A(t),
        B(
          (e, t) => {
            (G(i, e), G(o, V(s)), G(l, t));
          },
          [() => Z(`preview.failed`), () => Z(`action.retry`)],
        ),
        H(`click`, c, () => $f.refresh()),
        W(e, t));
    },
    k = (e) => {
      W(e, np());
    },
    te = (e) => {
      var t = pa();
      (wa(
        L(t),
        () => V(i),
        (e) => {
          var t = rp();
          (B(
            (e) => {
              (Y(t, `title`, e), Y(t, `src`, V(i)));
            },
            [() => Z(`preview.frame`, { name: V(p) })],
          ),
            W(e, t));
        },
      ),
        W(e, t));
    },
    ne = N(() => Zf.has(V(n)) && V(i)),
    re = (e) => {
      var t = ip(),
        n = R(t);
      (B(() => {
        (Y(n, `src`, V(i)), Y(n, `alt`, V(p)));
      }),
        W(e, t));
    },
    ie = (e) => {
      var t = ap();
      (sd(I(t), {
        get text() {
          return V(r);
        },
      }),
        A(t),
        W(e, t));
    },
    ae = (e) => {
      var t = op(),
        n = I(t);
      (Ka(n, () => V(m), !0), A(n), A(t), W(e, t));
    },
    oe = (e) => {
      var t = sp(),
        n = I(t);
      X(n, { name: `file`, size: 24 });
      var r = R(z(n), !0);
      (A(t),
        B((e) => G(r, e), [() => Z(`preview.binary`, { size: Ff(V(a)) })]),
        W(e, t));
    },
    se = (e) => {
      var t = cp(),
        n = R(t, !0);
      (B(() => G(n, V(r))), W(e, t));
    };
  K(ee, (e) => {
    V(s)
      ? e(O)
      : V(o) && !V(i) && !V(r)
        ? e(k, 1)
        : V(ne)
          ? e(te, 2)
          : V(n) === `image` && V(i)
            ? e(re, 3)
            : V(n) === `markdown`
              ? e(ie, 4)
              : V(n) === `code`
                ? e(ae, 5)
                : V(n) === `binary`
                  ? e(oe, 6)
                  : e(se, -1);
  });
  var ce = z(ee, 2),
    le = (e) => {
      var t = lp(),
        n = R(t, !0);
      (B(
        (e) => G(n, e),
        [() => Z(`preview.cut`, { shown: Ff(Qf), size: Ff(V(a)) })],
      ),
        W(e, t));
    };
  (K(ce, (e) => {
    V(c) && e(le);
  }),
    A(D),
    A(g),
    B(
      (e, t, n, r, i, a, s) => {
        ((_ = J(g, 1, `pane svelte-1exj6sy`, null, _, { full: $f.fullscreen })),
          Y(g, `aria-label`, e),
          Y(b, `title`, $f.path),
          G(x, V(p)),
          Y(w, `title`, t),
          Y(w, `aria-label`, n),
          Y(T, `title`, r),
          Y(T, `aria-label`, i),
          Y(T, `aria-pressed`, $f.fullscreen),
          Y(E, `title`, a),
          Y(E, `aria-label`, s),
          Y(D, `aria-busy`, V(o)));
      },
      [
        () => Z(`preview.label`),
        () => Z(`preview.refresh`),
        () => Z(`preview.refresh`),
        () => ($f.fullscreen ? Z(`preview.exitFull`) : Z(`preview.full`)),
        () => ($f.fullscreen ? Z(`preview.exitFull`) : Z(`preview.full`)),
        () => Z(`action.close`),
        () => Z(`preview.close`),
      ],
    ),
    H(`click`, w, () => $f.refresh()),
    H(`click`, T, () => ($f.fullscreen = !$f.fullscreen)),
    H(`click`, E, () => $f.close()),
    W(e, g),
    M());
}
ea([`click`]);
var fp = `(pointer: coarse), (max-width: 640px)`;
function pp() {
  return matchMedia(`(prefers-reduced-motion: reduce)`).matches;
}
var mp = U(`<span aria-hidden="true"><!></span>`);
function hp(e, t) {
  j(t, !0);
  let n = Do(t, `mood`, 3, `idle`),
    r = Do(t, `size`, 3, 28),
    i = P(pn(Hi(() => n()))),
    a = P(!1),
    o = Date.now(),
    s = N(() => Ao.working.includes(V(i)));
  pr(() => {
    let e = n();
    if (e === Hi(() => V(i))) return;
    let t = e === `alert` ? 0 : Math.max(0, o + Ao.motion.holdMs - Date.now()),
      r = setTimeout(() => {
        (F(i, e, !0),
          (o = Date.now()),
          pp() ||
            (F(a, !0), (r = setTimeout(() => F(a, !1), Ao.motion.blinkMs))));
      }, t);
    return () => {
      (clearTimeout(r), F(a, !1));
    };
  });
  var c = mp();
  let l;
  var u = I(c);
  {
    let e = N(() => (V(a) ? `blink` : V(i)));
    Lo(u, {
      get size() {
        return r();
      },
      get face() {
        return V(e);
      },
    });
  }
  (A(c),
    B(() => (l = J(c, 1, `moe svelte-1cbob4z`, null, l, { works: V(s) }))),
    W(e, c),
    M());
}
function gp(e, t, n) {
  let r = P(!1),
    i = P(!1),
    a = !1,
    o;
  return (
    pr(() => {
      let s = e(),
        c = t(),
        l = a && !s && c === o;
      if (((a = s), (o = c), F(r, F(i, l, !0), !0), !l)) return;
      let u = setTimeout(() => F(r, !1), n);
      return () => clearTimeout(u);
    }),
    {
      get now() {
        return V(r);
      },
      get since() {
        return V(i);
      },
    }
  );
}
function _p(e, t) {
  if (e.repo) return null;
  let n = e.folder ? `${e.folder}/${e.name}` : e.name;
  return e.dir === t.models_dir
    ? { name: n, dir: `` }
    : t.folders?.chosen_scan_dirs.includes(e.dir)
      ? { name: n, dir: e.dir }
      : null;
}
function vp(e, t, n, r) {
  let i = _p(e, t);
  return {
    key: e.path,
    title: n?.title ?? e.name,
    local: e,
    entry: n,
    state: r,
    suggested: !1,
    deleteName: i?.name ?? null,
    deleteDir: i?.dir ?? ``,
  };
}
function yp(e, t) {
  return vp(e, t, null, `on_disk`);
}
function bp(e, t) {
  return t ? t.state === `running` : e.status === `downloading`;
}
function xp(e, t) {
  return bp(e, t)
    ? `downloading`
    : e.status === `on_disk`
      ? `on_disk`
      : e.partial
        ? `partial`
        : `available`;
}
function Sp(e, t, n) {
  return e.dir === n && !e.folder && e.name === t.file;
}
function Cp(e) {
  return e
    .replace(/\.gguf$/i, ``)
    .toLowerCase()
    .replace(/[^a-z0-9]/g, ``);
}
function wp(e, t) {
  let n = Cp(e);
  return n !== `` && t.some((e) => e.complete && Cp(e.name).endsWith(n));
}
function Tp(e, t, n, r) {
  let i = [],
    a = new Set();
  for (let o of t) {
    let t =
      e.catalog.find((t) => !a.has(t.id) && Sp(o, t, e.models_dir)) ?? null;
    t && a.add(t.id);
    let s = t ? n[t.id] : void 0,
      c;
    ((c =
      o.path === r
        ? `loaded`
        : t && bp(t, s)
          ? `downloading`
          : o.complete
            ? `on_disk`
            : t?.partial
              ? `partial`
              : `incomplete`),
      i.push(vp(o, e, t, c)));
  }
  let o = [],
    s = [];
  for (let r of e.catalog) {
    if (a.has(r.id)) continue;
    let e = xp(r, n[r.id]),
      i = {
        key: `catalog:${r.id}`,
        title: r.title,
        local: null,
        entry: r,
        state: e,
        suggested: e === `available` && !r.added,
        deleteName: null,
        deleteDir: ``,
      };
    (i.suggested && wp(r.file, t)) || (i.suggested ? s : o).push(i);
  }
  return [...i, ...o, ...s];
}
function Ep(e, t) {
  if (e.length <= 5) return null;
  let n = e.filter((e) => e.state !== `on_disk` && e.state !== `available`),
    r = (e) => {
      let n = e.local ? t.indexOf(e.local.path) : -1;
      return n < 0 ? t.length : n;
    },
    i = e
      .filter((e) => !n.includes(e))
      .map((e, t) => ({ r: e, i: t }))
      .sort((e, t) => r(e.r) - r(t.r) || e.i - t.i)
      .map((e) => e.r),
    a = [...n, ...i.slice(0, Math.max(0, 5 - n.length))];
  return a.length < e.length ? a : null;
}
function Dp(e) {
  let t = 0,
    n = 0,
    r = 0;
  for (let i of Object.values(e))
    i.state === `running` &&
      (t++,
      i.total > 0 && ((n += Math.min(i.received, i.total)), (r += i.total)));
  return t === 0
    ? null
    : { count: t, received: n, total: r, fraction: r > 0 ? n / r : null };
}
function Op(e) {
  switch (e) {
    case `fits`:
      return `ok`;
    case `no_streaming`:
      return `warn`;
    case `will_not_fit`:
    case `no_disk`:
    case `not_a_model`:
      return `err`;
    default:
      return ``;
  }
}
function kp(e, t) {
  let n = e.filter((e) => !e.added && e.bytes > 0);
  if (n.length === 0) return null;
  let r = n.filter((e) => e.bytes <= t).sort((e, t) => t.bytes - e.bytes);
  return r.length ? r[0] : n.slice().sort((e, t) => e.bytes - t.bytes)[0];
}
function Ap(e) {
  let t = e.filter((e) => !e.added && e.bytes > 0);
  return t.length < 2 ? [] : t.sort((e, t) => e.bytes - t.bytes);
}
var jp =
    /[-_.](?:UD-|i1-)?(?:I?Q\d+(?:_[A-Z0-9]+)*|TQ\d_\d|F16|F32|BF16|MXFP\d|NVFP\d)$/i,
  Mp = /-\d{5}-of-\d{5}$/i;
function Np(e) {
  let t = e
    .replace(/^.*[\\/]/, ``)
    .replace(/\.gguf$/i, ``)
    .replace(Mp, ``);
  for (let e = 0; e < 2 && jp.test(t); e++) t = t.replace(jp, ``);
  return t.replace(/[-_]+/g, ` `).trim() || e;
}
function Pp(e) {
  return e.form ?? e.level === `basic`;
}
function Fp(e) {
  return e.group_place === `machine`;
}
function Ip(e) {
  return Vp(e, (e) => !Fp(e) && Pp(e));
}
function Lp(e) {
  return e.type !== `path` || e.group_read_only === !0;
}
function Rp(e) {
  return Vp(e, (e) => (Fp(e) || !Pp(e)) && Lp(e) && e.group_read_only !== !0);
}
function zp(e, t) {
  return e.filter((e) => Lp(e) && e.group_read_only !== !0 && t.has(e.key));
}
function Bp(e, t) {
  return (
    e
      .filter((e) => e.group_read_only && e.type === `path`)
      .map((e) => String(t[e.key] ?? ``))
      .find(Boolean) ?? ``
  );
}
function Vp(e, t) {
  let n = new Map();
  return (
    e.forEach((e, r) => {
      if (!t(e)) return;
      let i = n.get(e.group);
      (i ||
        ((i = {
          card: {
            group: e.group,
            label: e.group_label || e.group,
            help: e.group_help ?? ``,
            readOnly: e.group_read_only === !0,
            params: [],
          },
          order: e.group_order ?? 2 ** 53 - 1,
          first: r,
        }),
        n.set(e.group, i)),
        i.card.params.push(e));
    }),
    [...n.values()]
      .sort((e, t) => e.order - t.order || e.first - t.first)
      .map((e) => e.card)
  );
}
function Hp(e, t, n) {
  let r = new Set(t),
    i = new Set(n.filter((e) => e.group_read_only).map((e) => e.key));
  return e.filter((e) => !r.has(e) && !i.has(e));
}
function Up(e, t) {
  return e === t
    ? !0
    : e === void 0 || t === void 0
      ? !1
      : typeof e == `number` && typeof t == `string`
        ? t.trim() !== `` && Number(t) === e
        : typeof e == `string` &&
          typeof t == `number` &&
          e.trim() !== `` &&
          Number(e) === t;
}
function Wp(e, t) {
  return e.special?.find((e) => Up(e.value, t))?.label;
}
var Gp = `\0automatic`,
  Kp = `\0custom`;
function qp(e, t) {
  if (t != null)
    return e.choices?.find((e) => e.value === String(t) || Up(t, e.value));
}
function Jp(e, t) {
  let n = e.choices ?? [];
  if (t === `all`)
    return n
      .filter((e, t) => !e.card || n.findIndex((t) => t.card === e.card) === t)
      .map((e) => e.value);
  let r = String(t ?? ``).split(`,`);
  return n.filter((e) => r.includes(e.value)).map((e) => e.value);
}
function Yp(e, t, n, r) {
  return (
    (e.choices ?? [])
      .filter((e) =>
        e.value === n.value
          ? r
          : t.includes(e.value) && !(r && e.card && e.card === n.card),
      )
      .map((e) => e.value)
      .join(`,`) ||
    (e.empty_value ?? ``)
  );
}
function Xp(e, t) {
  return e.multiple
    ? t === e.empty_value
      ? (e.empty_label ?? ``)
      : Jp(e, t)
          .map((t) => qp(e, t)?.label ?? t)
          .join(` + `)
    : (qp(e, t)?.label ?? ``);
}
function Zp(e) {
  return e.split(/[\\/]/).pop() ?? e;
}
function Qp(e, t) {
  if (t == null) return ``;
  let n = Xp(e, t) || Wp(e, t);
  if (n) return n;
  let r = e.file ? Zp(String(t)) : String(t);
  return r && e.unit && typeof t == `number` ? `${r} ${e.unit}` : r;
}
function $p(e, t, n) {
  let r = n && (n.group ?? `set`) === `set` ? n : void 0,
    i = n?.now_text || Xp(e, t) || r?.value_text || Qp(e, t);
  return i === `auto` ? `` : i;
}
function em(e) {
  return !!e.file || !!e.choices?.length;
}
function tm(e) {
  return (
    e.memory?.pools?.find((e) => e.name === `host`) ?? e.memory?.pools?.[0]
  );
}
function nm(e) {
  return (tm(e)?.rows ?? []).filter((e) => !e.in_turn && e.bytes > 0);
}
function rm(e) {
  return nm(e).reduce((e, t) => e + t.bytes, 0);
}
function im(e, t = `all`) {
  let n = [],
    r = e.host;
  r &&
    (n.push({ key: `storage`, role: `storage`, picture: r.storage_picture }),
    n.push({ key: `memory`, role: `memory`, picture: r.memory_picture }));
  for (let r of e.devices ?? [])
    (t === `all` || r.status === `used`) &&
      n.push({ key: r.name, role: `compute`, picture: r.picture, device: r });
  return n;
}
function am(e) {
  return e.backend && e.backend !== e.description ? e.backend : ``;
}
function om(e, t, n) {
  let r = e.host,
    i = tm(e);
  if (!r || r.memory_total <= 0) return [];
  let a = r.memory_total,
    o = Math.min(i?.cap_bytes || r.holdable, a),
    s = nm(e),
    c = s.reduce((e, t) => e + t.bytes, 0),
    l = Math.max(a, a - o + c),
    u = [],
    d = a - o;
  d > 0 &&
    u.push({ key: `other`, kind: `other`, label: t, bytes: d, frac: d / l });
  for (let e of s)
    u.push({
      key: `row-${e.name}`,
      kind: `held`,
      label: e.label ?? e.name,
      bytes: e.bytes,
      frac: e.bytes / l,
    });
  let f = o - c;
  return (
    f > 0 &&
      u.push({ key: `free`, kind: `free`, label: n, bytes: f, frac: f / l }),
    u
  );
}
function sm(e) {
  let t = e.model_facts?.file_bytes ?? 0,
    n = e.host?.memory_total ?? 0;
  if (t <= 0 || n <= 0) return null;
  let r = (e.memory?.pools ?? [])
      .flatMap((e) => e.rows)
      .filter((e) => !e.in_turn && e.weights),
    i = Math.min(
      t,
      r.reduce((e, t) => e + t.bytes, 0),
    ),
    a = e.regime === `experts-stream` && !e.streaming_declined ? i : t;
  return { inMemory: a, onStorage: t - a, file: t, scale: n };
}
function cm(e) {
  return new Set(
    e.filter((e) => e.group === `set` || e.group === `kept`).map((e) => e.knob),
  );
}
function lm(e, t, n) {
  let r = e.settled ? new Set(e.settled) : cm(e.decisions),
    i = (e) => Pp(e) || r.has(e.key);
  return Vp(t, (e) => Fp(e) && Lp(e) && e.group_read_only !== !0).map((e) => ({
    group: e.group,
    label: e.label,
    help: e.help,
    part: e.params[0].group_part ?? ``,
    rows: e.params.filter(i),
    more: e.params.filter((e) => !i(e)),
    yours: e.params.filter((e) => n.has(e.key)).length,
  }));
}
function um(e, t) {
  if (t === `memory`) return e.host?.memory_picture;
  if (t === `storage`) return e.host?.storage_picture;
  if (t === `compute`)
    return (e.devices?.find((e) => e.status === `used`) ?? e.devices?.[0])
      ?.picture;
}
function dm(e, t) {
  let n = cm(e);
  return t.filter(
    (e) => n.has(e.key) && !Fp(e) && Lp(e) && e.group_read_only !== !0,
  );
}
function fm(e, t) {
  return e.findIndex(
    (e) => e.rows.some((e) => e.key === t) || e.more.some((e) => e.key === t),
  );
}
function pm(e) {
  return e.filter((e) => e.group === `notes`);
}
function mm(e, t) {
  return e > 0 && t && t > 0 ? e / t : null;
}
function hm(e) {
  for (let t of e) {
    let e = t.check?.estimate?.reading_tok_s;
    if (typeof e == `number` && e > 0) return e;
  }
  return null;
}
var gm = (e) => (e === `ok` ? 0 : e === `warn` ? 1 : e === `err` ? 3 : 2);
function _m(e, t) {
  let n = (e) => (e.params > 0 ? (8 * e.bytes) / e.params : 0),
    r = (e, t) => t.params - e.params || n(t) - n(e),
    i = (e, t) => (t.tokS ?? -1) - (e.tokS ?? -1);
  return [...e].sort((e, n) => {
    let a = gm(e.tone) - gm(n.tone);
    if (a !== 0) return a;
    if (t === `quality`) return r(e, n) || i(e, n);
    if (t === `speed`) return i(e, n) || r(e, n);
    let o = +!e.good,
      s = +!n.good;
    return o === s
      ? e.tokS === null && n.tokS === null
        ? e.bytes - n.bytes
        : o === 0
          ? r(e, n)
          : i(e, n) || r(e, n)
      : o - s;
  });
}
function vm(e, t) {
  let n = t?.picked;
  return {
    id: e.id,
    title: n ? t.title : e.title,
    quant: n ? n.quant : e.quant || t?.quant || ``,
    bytes: n ? n.bytes : e.bytes,
    check: t,
    tokS: t?.estimate?.tok_s ?? null,
    params: t?.model?.n_params ?? 0,
    tone: t?.verdict?.tone ?? ``,
    good: t?.verdict?.good_here === !0,
  };
}
function ym(e) {
  let t = new Map();
  for (let n of e) t.set(bm(n.title), [...(t.get(bm(n.title)) ?? []), n]);
  let n = new Set([...t.values()].map((e) => _m(e, `balanced`)[0]));
  e = e.filter((e) => n.has(e));
  let r = (e) => (8 * e.bytes) / e.params,
    i = (e) => e.tokS !== null && e.tokS > 0 && e.params > 0,
    a = (e) => e.check?.verdict?.runs_here === !0,
    o = (e, t) =>
      e.tokS >= t.tokS &&
      e.params >= t.params &&
      r(e) >= r(t) &&
      (e.tokS > t.tokS || e.params > t.params || r(e) > r(t));
  return e.filter(
    (t) => !i(t) || !e.some((e) => e !== t && i(e) && a(e) && o(e, t)),
  );
}
function bm(e) {
  return Np(e)
    .toLowerCase()
    .replace(/[^a-z0-9.]+/g, ``);
}
function xm(e) {
  if (!(e > 0)) return ``;
  let t = e / 1e9;
  return t >= 10
    ? `${Math.round(t)}B`
    : t >= 1
      ? `${Number(t.toFixed(1))}B`
      : `${Math.round(e / 1e6)}M`;
}
function Sm(e, t) {
  if (!e) return `sleep`;
  switch (t) {
    case `ready`:
      return `idle`;
    case `loading`:
      return `load`;
    case `error`:
      return `alert`;
    case `empty`:
      return `sleep`;
    default:
      return `measure`;
  }
}
function Cm(e) {
  return e.done
    ? { mood: `glad`, words: `waiting.done` }
    : e.loading
      ? { mood: `load`, words: `buddy.loading` }
      : e.asking
        ? { mood: `ask`, words: `tool.state.waiting` }
        : e.sending
          ? { mood: `read`, words: `waiting.sending` }
          : e.reading
            ? {
                mood: `read`,
                words: e.longRead ? `waiting.readingLong` : `waiting.reading`,
              }
            : {
                mood: `write`,
                words: e.writing ? `status.generating` : `buddy.thinking`,
              };
}
var wm = [
    `chat`,
    `models`,
    `plan`,
    `settings`,
    `skills`,
    `tasks`,
    `connect`,
    `setup`,
  ],
  Tm = `chat`;
function Em(e) {
  let t = e.replace(/^#\/?/, ``).split(/[/?]/)[0];
  return wm.includes(t) ? t : Tm;
}
function Dm(e) {
  return `#/${e}`;
}
function Om(e) {
  return `${Dm(`chat`)}/${encodeURIComponent(e)}`;
}
function km(e) {
  let t = e.replace(/^#\/?/, ``).split(`?`)[0].split(`/`);
  if (t.length < 2 || !t[1]) return ``;
  try {
    return decodeURIComponent(t[1]);
  } catch {
    return ``;
  }
}
function Am(e, t) {
  return `${Dm(e)}/${encodeURIComponent(t)}`;
}
function jm(e) {
  return Am(`settings`, e);
}
function Mm(e) {
  return new URL(e, document.baseURI).href;
}
function Nm(e, t) {
  let n = e.findIndex((e) => e.id === t.id);
  if (n < 0) return [...e, t];
  let r = e.slice(),
    i = e[n];
  return (
    (r[n] =
      t.kind === `tool` &&
      t.state === `composing` &&
      i.kind === `tool` &&
      i.draft &&
      t.draft === void 0
        ? { ...t, draft: i.draft }
        : t),
    r
  );
}
function Pm(e, t) {
  let n = e.findIndex((e) => e.id === t.item);
  if (t.arguments !== void 0) {
    let r = n < 0 ? void 0 : e[n];
    if (!r || r.kind !== `tool` || r.state !== `composing`) return e;
    let i = e.slice();
    return ((i[n] = { ...r, draft: (r.draft ?? ``) + t.arguments }), i);
  }
  if (n < 0) {
    let n = {
      id: t.item,
      kind: `assistant`,
      text: t.text ?? ``,
      reasoning: t.reasoning ?? ``,
      streaming: !0,
    };
    return [...e, n];
  }
  let r = e[n];
  if (r.kind !== `assistant`) return e;
  let i = e.slice();
  return (
    (i[n] = {
      ...r,
      text: r.text + (t.text ?? ``),
      reasoning: (r.reasoning ?? ``) + (t.reasoning ?? ``),
      streaming: !0,
    }),
    i
  );
}
function Fm(e, t) {
  let n = e.findIndex((e) => e.id === t);
  return n < 0 ? e.slice() : e.slice(0, n);
}
function Im(e, t) {
  let n = e.findIndex((e) => e.id === t.id),
    r;
  if (n < 0)
    r = [
      ...e,
      {
        id: t.id,
        title: t.title ?? ``,
        workspace: null,
        mode: `ask`,
        route: `local`,
        state: t.state ?? `idle`,
        updated: t.updated ?? null,
      },
    ];
  else {
    r = e.slice();
    let i = r[n];
    r[n] = {
      ...i,
      title: t.title ?? i.title,
      state: t.state ?? i.state,
      updated: t.updated ?? i.updated,
    };
  }
  return Lm(r);
}
function Lm(e) {
  let t = (e) => {
    let t = Af(e.updated);
    return Number.isNaN(t) ? 0 : t;
  };
  return e.slice().sort((e, n) => t(n) - t(e));
}
function Rm(e) {
  let t = [],
    n = [],
    r = () => {
      n.length !== 0 &&
        (t.push({ kind: `run`, id: n[0].id, items: n }), (n = []));
    };
  for (let i of e)
    i.kind === `tool`
      ? n.push(i)
      : (i.kind !== `assistant` || i.text?.trim() || i.reasoning?.trim()) &&
        (r(), t.push({ kind: `item`, item: i }));
  return (r(), t);
}
function zm(e) {
  let t = 0,
    n = 0;
  if (!e) return { added: t, removed: n };
  for (let r of e.split(`
`))
    r.startsWith(`+++`) ||
      r.startsWith(`---`) ||
      (r.startsWith(`+`) ? t++ : r.startsWith(`-`) && n++);
  return { added: t, removed: n };
}
function Bm(e) {
  let t = e.args ?? {},
    n = t.path ?? t.file ?? e.file;
  return typeof n == `string` ? n : ``;
}
var Vm = {
  read: `read_file`,
  edit: `edit_file`,
  delete: `edit_file`,
  move: `edit_file`,
  search: `grep_search`,
  execute: `exec_shell_command`,
};
function Hm(e) {
  let t = {
      read: 0,
      listed: 0,
      searched: 0,
      created: 0,
      edited: 0,
      commands: 0,
      pages: 0,
      skills: 0,
      other: 0,
      added: 0,
      removed: 0,
      pending: 0,
      failed: 0,
    },
    n = new Set(),
    r = new Set(),
    i = new Set();
  for (let a of e) {
    if (
      a.kind !== `tool` ||
      ((a.state === `running` ||
        a.state === `waiting` ||
        a.state === `composing`) &&
        t.pending++,
      a.state === `composing`)
    )
      continue;
    a.state === `error` && t.failed++;
    let e = a.state !== `denied` && a.state !== `error`,
      o = Bm(a) || a.id;
    switch (Vm[a.tool] ?? a.tool) {
      case `read_file`:
        n.add(o);
        break;
      case `file_glob_search`:
        t.listed++;
        break;
      case `grep_search`:
        t.searched++;
        break;
      case `write_file`:
        e && i.add(o);
        break;
      case `edit_file`:
        e && r.add(o);
        break;
      case `exec_shell_command`:
        t.commands++;
        break;
      case `fetch`:
        t.pages++;
        break;
      case `use_skill`:
        t.skills++;
        break;
      default:
        t.other++;
    }
    if (e) {
      let e = zm(a.diff);
      ((t.added += e.added), (t.removed += e.removed));
    }
  }
  return ((t.read = n.size), (t.edited = r.size), (t.created = i.size), t);
}
function Um(e, t) {
  let n = [
      [`run.read`, e.read],
      [`run.edited`, e.edited],
      [`run.created`, e.created],
      [`run.listed`, e.listed],
      [`run.searched`, e.searched],
      [`run.commands`, e.commands],
      [`run.pages`, e.pages],
      [`run.skills`, e.skills],
      [`run.other`, e.other],
    ],
    r = [];
  for (let [e, i] of n) {
    if (i <= 0) continue;
    let n = i === 1 ? `one` : `other`;
    r.push(t(`${e}.${r.length === 0 ? `first` : `next`}.${n}`, { n: i }));
  }
  let i = r.join(`, `);
  return (
    (e.added > 0 || e.removed > 0) &&
      (i += `${i ? `, ` : ``}+${e.added} −${e.removed}`),
    i
  );
}
function Wm(e) {
  for (let t = e.length - 1; t >= 0; t--) if (e[t].kind === `user`) return e[t];
  return null;
}
function Gm(e) {
  for (let t = e.length - 1; t >= 0; t--) {
    let n = e[t];
    if (n.kind === `tool` && n.file && n.state === `done`) return n.file;
  }
  return ``;
}
function Km(e, t) {
  if (Number.isNaN(e)) return `older`;
  let n = new Date(t);
  n.setHours(0, 0, 0, 0);
  let r = n.getTime(),
    i = 864e5;
  return e >= r
    ? `today`
    : e >= r - i
      ? `yesterday`
      : e >= r - 6 * i
        ? `week`
        : e >= r - 29 * i
          ? `month`
          : `older`;
}
function qm(e, t, n, r = ``) {
  let i = r.trim().toLowerCase(),
    a = Lm(e.filter((e) => !i || (e.title || ``).toLowerCase().includes(i))),
    o = new Map(),
    s = new Map(),
    c = [];
  for (let e of a) {
    let r = e.workspace ? t.find((t) => t.id === e.workspace) : void 0;
    if (r) {
      let t = o.get(r.id);
      (t ||
        ((t = { key: `ws:${r.id}`, workspace: r, bucket: null, items: [] }),
        o.set(r.id, t),
        c.push(t)),
        t.items.push(e));
      continue;
    }
    let i = Km(Af(e.updated), n),
      a = s.get(i);
    (a ||
      ((a = { key: `date:${i}`, workspace: null, bucket: i, items: [] }),
      s.set(i, a)),
      a.items.push(e));
  }
  let l = [`today`, `yesterday`, `week`, `month`, `older`];
  return [...c, ...l.flatMap((e) => (s.has(e) ? [s.get(e)] : []))];
}
var Jm = new Set([`running`, `waiting`]);
function Ym(e, t, n) {
  let r = {},
    i = [],
    a = { patch: r, notices: i };
  if (
    t.event !== `conversation` &&
    t.event !== `item` &&
    t.event !== `delta` &&
    t.event !== `done` &&
    t.event !== `prefill`
  )
    return a;
  let o;
  try {
    o = JSON.parse(t.data);
  } catch {
    return a;
  }
  switch (t.event) {
    case `conversation`:
      if (vf(o)) {
        let t =
          e.conversations.find((e) => e.id === o.id)?.state ?? e.current?.state;
        ((r.conversations = Im(e.conversations, o)),
          o.id === e.currentId &&
            o.state &&
            !Jm.has(o.state) &&
            (r.prefill = null),
          o.id === e.currentId &&
            e.current &&
            (r.current = {
              ...e.current,
              title: o.title ?? e.current.title,
              state: o.state ?? e.current.state,
              updated: o.updated ?? e.current.updated,
            }),
          o.state &&
            t &&
            Jm.has(t) &&
            !Jm.has(o.state) &&
            i.push({
              kind: `finished`,
              conversation: o.id,
              failed: o.state === `error`,
            }));
      }
      break;
    case `item`:
      if (mf(o)) {
        if (
          o.conversation === e.currentId &&
          (o.item.kind !== `user` && (r.prefill = null),
          (r.items = Nm(e.items, o.item)),
          o.item.kind === `tool` &&
            o.item.state !== `waiting` &&
            e.answering[o.item.id])
        ) {
          let { [o.item.id]: t, ...n } = e.answering;
          r.answering = n;
        }
        o.item.kind === `tool` &&
          o.item.state === `waiting` &&
          i.push({
            kind: `approval`,
            conversation: o.conversation,
            what: o.item.title,
          });
      }
      break;
    case `delta`:
      hf(o) &&
        o.conversation === e.currentId &&
        ((r.prefill = null), (r.items = Pm(e.items, o)));
      break;
    case `prefill`:
      gf(o) && o.conversation === e.currentId && (r.prefill = o);
      break;
    case `done`:
      if (Fd(o) && e.current && n.route === `local`)
        for (let t = e.items.length - 1; t >= 0; t--) {
          let i = e.items[t];
          if (i.kind === `assistant`) {
            r.metrics = { ...e.metrics, [i.id]: { summary: o, nCtx: n.nCtx } };
            break;
          }
        }
  }
  return a;
}
var Xm = `bmoe.conversations`,
  Zm = `bmoe.conversation.`;
function Qm(e) {
  let t = ld(Xm, e);
  if (!t) return [];
  try {
    let e = JSON.parse(t);
    return Array.isArray(e)
      ? e.filter((e) => e && typeof e.id == `string`)
      : [];
  } catch {
    return [];
  }
}
function $m(e, t) {
  let n = ld(Zm + t, e);
  if (!n) return null;
  try {
    let e = JSON.parse(n);
    return e && typeof e == `object` && Array.isArray(e.turns) ? e : null;
  } catch {
    return null;
  }
}
function eh(e, t) {
  (dd(Zm + t, e), ud(Xm, JSON.stringify(Qm(e).filter((e) => e.id !== t)), e));
}
function th(e) {
  let t = [];
  for (let n of e.turns)
    if (n.choices) {
      let e = n.best === void 0 ? void 0 : n.choices[n.best];
      e &&
        t.push({
          kind: `assistant`,
          text: `${e.label}) ${e.text} (${Math.round(e.prob * 100)}%)`,
        });
    } else
      (n.content.trim() || n.reasoning.trim()) &&
        (n.role === `user`
          ? t.push({ kind: `user`, text: n.content })
          : t.push(
              n.reasoning
                ? { kind: `assistant`, text: n.content, reasoning: n.reasoning }
                : { kind: `assistant`, text: n.content },
            ));
  return t.length === 0 ? null : { title: e.title || void 0, items: t };
}
function nh(e) {
  return Qm(e)
    .sort((e, t) => t.updatedAt - e.updatedAt)
    .reverse()
    .map((t) => {
      let n = $m(e, t.id);
      return { id: t.id, body: n ? th(n) : null };
    });
}
async function rh(e, t) {
  let n = 0;
  for (let { id: r, body: i } of nh(e)) {
    if (i) {
      try {
        await t(i);
      } catch {
        return n;
      }
      n++;
    }
    eh(e, r);
  }
  return n;
}
function ih(e) {
  return Array.from({ length: Math.min(e, 26) }, (e, t) =>
    String.fromCharCode(65 + t),
  );
}
function ah(e) {
  return e
    .split(
      `
`,
    )
    .map((e) => e.trim())
    .filter((e) => e !== ``)
    .slice(0, 26);
}
function oh(e) {
  let t = ih(e.length);
  return (
    `

Options:
` +
    e.map((e, n) => `${t[n]}) ${e}\n`).join(``) +
    `Answer with the letter of one option only.`
  );
}
function sh(e, t) {
  return { prefix: e, suffix: oh(t), choices: ih(t.length) };
}
function ch(e, t) {
  let n = ih(t.length);
  return t.map((t, r) => {
    let i = e.choice_logp[r];
    return {
      label: n[r],
      text: t,
      prob: typeof i == `number` && Number.isFinite(i) ? Math.exp(i) : 0,
    };
  });
}
function lh(e) {
  let t = `prefill ${e.prefill_s.toFixed(1)}s (${e.n_prefilled} tok`;
  return (
    e.n_reused > 0 && (t += `, ${e.n_reused} reused`),
    (t += `)`),
    e.prefix_state_mib > 0 &&
      (t += `, context kept ${Math.round(e.prefix_state_mib)} MiB`),
    t
  );
}
var uh = 1,
  dh = new (class {
    #e = P(pn([]));
    get list() {
      return V(this.#e);
    }
    set list(e) {
      F(this.#e, e, !0);
    }
    async decide(e, t) {
      let n = ah(t),
        r = {
          id: uh++,
          question: e,
          options: n,
          choices: null,
          best: -1,
          metrics: ``,
          error: ``,
          pending: !0,
        };
      if (n.length < 2) {
        ((r.error = Z(`choose.needTwo`)),
          (r.pending = !1),
          (this.list = [...this.list, r]));
        return;
      }
      this.list = [...this.list, r];
      let i = (e) =>
        (this.list = this.list.map((t) =>
          t.id === r.id ? { ...t, ...e } : t,
        ));
      try {
        let t = await tf.decide(sh(e, n));
        t.cancelled
          ? i({ pending: !1, error: Z(`choose.cancelled`) })
          : i({ pending: !1, choices: ch(t, n), best: t.best, metrics: lh(t) });
      } catch (e) {
        i({ pending: !1, error: qd(e) });
      }
    }
    dismiss(e) {
      this.list = this.list.filter((t) => t.id !== e);
    }
    clear() {
      this.list = [];
    }
  })(),
  fh = [
    `info`,
    `pickFolder`,
    `pickFile`,
    `notify`,
    `openExternal`,
    `setPrefs`,
    `restartServer`,
    `newNetworkKey`,
    `applyUpdate`,
  ],
  ph = (e, t = globalThis) => typeof mh(t)?.[e] == `function`;
function mh(e = globalThis) {
  let t = e?.bmoeDesktop;
  return typeof t != `object` || !t
    ? null
    : fh.some((e) => typeof t[e] == `function`)
      ? t
      : null;
}
var hh = (e = globalThis) => mh(e) !== null;
async function gh(e, t, n) {
  let r = mh(n),
    i = r ? r[e] : void 0;
  if (typeof i != `function`) return null;
  try {
    return (await i.apply(r, t)) ?? null;
  } catch {
    return null;
  }
}
var _h = {
  info: (e = globalThis) => gh(`info`, [], e),
  pickFolder: (e = globalThis) => gh(`pickFolder`, [], e),
  pickFile: (e = globalThis) => gh(`pickFile`, [], e),
  notify: async (e, t, n = globalThis) =>
    hh(n) ? (await gh(`notify`, [e, t], n), !0) : !1,
  openExternal: (e, t = globalThis) => gh(`openExternal`, [e], t),
  setPrefs: (e, t = globalThis) => gh(`setPrefs`, [e], t),
  restartServer: async (e = globalThis) =>
    hh(e) ? (await gh(`restartServer`, [], e), !0) : !1,
  newNetworkKey: async (e = globalThis) =>
    (await gh(`newNetworkKey`, [], e)) === !0,
  applyUpdate: async (e, t = globalThis) =>
    hh(t) ? (await gh(`applyUpdate`, [e], t), !0) : !1,
};
function vh(e) {
  return e > 0 ? 1e3 / e : 0;
}
function yh(e, t) {
  return t > 0 ? (e * 1e3) / t : 0;
}
function bh(e, t) {
  return t <= 0 ? 0 : Math.min(1, Math.max(0, e / t));
}
function xh(e, t, n = 0.2) {
  return e === null || !Number.isFinite(e) ? t : e + n * (t - e);
}
function Sh(e, t, n) {
  let r = e.length >= n ? e.slice(e.length - n + 1) : e.slice();
  return (r.push(t), r);
}
function Ch(e, t, n) {
  if (e.length === 0) return ``;
  let r = Math.max(...e),
    i = Math.min(0, ...e),
    a = r - i || 1,
    o = e.length > 1 ? t / (e.length - 1) : 0;
  return e
    .map((r, s) => {
      let c = e.length > 1 ? s * o : t,
        l = n - ((r - i) / a) * n;
      return `${wh(c)},${wh(l)}`;
    })
    .join(` `);
}
function wh(e) {
  return Math.round(e * 10) / 10;
}
var Th = 120,
  Eh = 1e3,
  Dh = 15e3;
function Oh() {
  return {
    last: null,
    tokS: null,
    readMibS: null,
    flashWait: null,
    tokHistory: [],
    readHistory: [],
  };
}
var Q = new (class {
    #e = P(null);
    get info() {
      return V(this.#e);
    }
    set info(e) {
      F(this.#e, e, !0);
    }
    #t = P(null);
    get config() {
      return V(this.#t);
    }
    set config(e) {
      F(this.#t, e, !0);
    }
    #n = P(null);
    get params() {
      return V(this.#n);
    }
    set params(e) {
      F(this.#n, e, !0);
    }
    #r = P(``);
    get paramsError() {
      return V(this.#r);
    }
    set paramsError(e) {
      F(this.#r, e, !0);
    }
    #i = P(!1);
    get connected() {
      return V(this.#i);
    }
    set connected(e) {
      F(this.#i, e, !0);
    }
    #a = P(!1);
    get everConnected() {
      return V(this.#a);
    }
    set everConnected(e) {
      F(this.#a, e, !0);
    }
    #o = P(pn(Oh()));
    get metrics() {
      return V(this.#o);
    }
    set metrics(e) {
      F(this.#o, e, !0);
    }
    #s = P(null);
    get lastDone() {
      return V(this.#s);
    }
    set lastDone(e) {
      F(this.#s, e, !0);
    }
    #c = P(0);
    get turnsDone() {
      return V(this.#c);
    }
    set turnsDone(e) {
      F(this.#c, e, !0);
    }
    #l = P(null);
    get planProgress() {
      return V(this.#l);
    }
    set planProgress(e) {
      F(this.#l, e, !0);
    }
    #u = P(0);
    get starts() {
      return V(this.#u);
    }
    set starts(e) {
      F(this.#u, e, !0);
    }
    #d = P(null);
    get loadBase() {
      return V(this.#d);
    }
    set loadBase(e) {
      F(this.#d, e, !0);
    }
    #f = P(null);
    get plan() {
      return V(this.#f);
    }
    set plan(e) {
      F(this.#f, e, !0);
    }
    #p = P(``);
    get planError() {
      return V(this.#p);
    }
    set planError(e) {
      F(this.#p, e, !0);
    }
    #m = P(!1);
    get measuring() {
      return V(this.#m);
    }
    set measuring(e) {
      F(this.#m, e, !0);
    }
    #h = P(!1);
    get stopping() {
      return V(this.#h);
    }
    set stopping(e) {
      F(this.#h, e, !0);
    }
    #g = P(``);
    get stopped() {
      return V(this.#g);
    }
    set stopped(e) {
      F(this.#g, e, !0);
    }
    stopAsked = ``;
    #_ = P(pn({}));
    get downloads() {
      return V(this.#_);
    }
    set downloads(e) {
      F(this.#_, e, !0);
    }
    #v = P(0);
    get downloadsFinished() {
      return V(this.#v);
    }
    set downloadsFinished(e) {
      F(this.#v, e, !0);
    }
    #y = P(!1);
    get authRequired() {
      return V(this.#y);
    }
    set authRequired(e) {
      F(this.#y, e, !0);
    }
    #b = N(() => this.info?.state === `ready` && this.info.model !== null);
    get ready() {
      return V(this.#b);
    }
    set ready(e) {
      F(this.#b, e);
    }
    #x = N(
      () =>
        this.measuring ||
        this.info?.state === `planning` ||
        this.info?.state === `loading`,
    );
    get stoppable() {
      return V(this.#x);
    }
    set stoppable(e) {
      F(this.#x, e);
    }
    stream = null;
    listeners = new Set();
    openListeners = new Set();
    retryMs = Eh;
    openedBefore = !1;
    retryTimer = null;
    start() {
      this.stream ||
        (hd.onUnauthorized(() => {
          this.authRequired = !0;
        }),
        this.connect(),
        this.refreshStatic());
    }
    subscribe(e) {
      return (this.listeners.add(e), () => this.listeners.delete(e));
    }
    on(e, t, n) {
      return this.subscribe((r) => {
        r.event === e && this.onJson(r, t, n);
      });
    }
    onOpen(e) {
      return (this.openListeners.add(e), () => this.openListeners.delete(e));
    }
    submitKey(e) {
      (hd.set(e),
        (this.authRequired = !1),
        (this.retryMs = Eh),
        this.connect(),
        this.refreshStatic());
    }
    refreshStatic() {
      (this.loadParams(), this.loadConfig(), this.refreshPlan());
    }
    async refreshPlan() {
      if (!this.measuring)
        try {
          ((this.plan = await tf.plan(`cached`)), (this.planError = ``));
        } catch (e) {
          this.planError = qd(e);
        }
    }
    async measurePlan() {
      if (this.measuring) return;
      ((this.measuring = !0),
        this.starts++,
        (this.planError = ``),
        (this.stopped = ``));
      let e = !1;
      try {
        let t = await tf.plan(`measure`);
        ((e = t.available && !!t.cancelled), e || (this.plan = t));
      } catch (e) {
        this.planError = qd(e);
      } finally {
        ((this.measuring = !1), (this.planProgress = null), this.settleStop(e));
      }
    }
    async stopLoad() {
      if (!this.stopping && this.stoppable) {
        ((this.stopping = !0),
          (this.stopAsked =
            this.measuring && this.info?.state !== `loading`
              ? `measure`
              : `load`));
        try {
          await tf.cancel();
        } catch {
          ((this.stopAsked = ``), (this.stopping = !1));
        }
      }
    }
    dismissStopped() {
      this.stopped = ``;
    }
    settleStop(e) {
      this.stopAsked &&
        (e && (this.stopped = this.stopAsked),
        (this.stopAsked = ``),
        (this.stopping = !1));
    }
    async loadConfig() {
      try {
        this.config = await tf.config();
      } catch {}
    }
    async loadParams() {
      try {
        ((this.params = await tf.params()), (this.paramsError = ``));
      } catch (e) {
        this.paramsError = qd(e);
      }
    }
    resetMetrics() {
      this.metrics = Oh();
    }
    setConfig(e) {
      let t = Bp(this.params ?? [], this.config?.values ?? {});
      ((this.config = e),
        this.params && Bp(this.params, e.values) !== t && this.loadParams());
    }
    connect() {
      if (this.stream) return;
      let e = new AbortController();
      ((this.stream = e),
        rf(
          () => {
            ((this.connected = !0),
              (this.everConnected = !0),
              (this.retryMs = Eh),
              this.openedBefore && this.refreshStatic(),
              (this.openedBefore = !0));
            for (let e of this.openListeners) e();
          },
          (e) => this.onEvent(e),
          e.signal,
        )
          .catch(() => {})
          .finally(() => {
            this.stream === e &&
              ((this.stream = null),
              (this.connected = !1),
              this.authRequired || this.scheduleReconnect());
          }));
    }
    onEvent(e) {
      for (let t of this.listeners) t(e);
      switch (e.event) {
        case `state`:
          this.onJson(e, xd, (e) => this.onInfo(e));
          break;
        case `config`:
          this.onJson(e, Sd, (e) => this.setConfig(e));
          break;
        case `token`:
          this.onJson(e, Pd, (e) => this.onToken(e));
          break;
        case `done`:
          this.onJson(e, Fd, (e) => {
            ((this.lastDone = e),
              this.turnsDone++,
              this.info?.model && this.refreshPlan());
          });
          break;
        case `download`:
          this.onJson(e, Id, (e) => this.onDownload(e));
          break;
        case `plan_progress`:
          this.onJson(e, Ld, (e) => {
            (e.step !== `done` && this.planProgress === null && this.starts++,
              (this.planProgress = e.step === `done` ? null : e));
          });
      }
    }
    scheduleReconnect() {
      this.retryTimer ||
        ((this.retryTimer = setTimeout(() => {
          ((this.retryTimer = null), this.connect());
        }, this.retryMs)),
        (this.retryMs = Math.min(this.retryMs * 2, Dh)));
    }
    onJson(e, t, n) {
      let r;
      try {
        r = JSON.parse(e.data);
      } catch {
        return;
      }
      t(r) && n(r);
    }
    onInfo(e) {
      let t = this.info;
      this.info = e;
      let n = (e) => e === `planning` || e === `loading`;
      (n(e.state) && !n(t?.state)
        ? ((this.stopped = ``), this.starts++)
        : !n(e.state) &&
          !this.measuring &&
          this.settleStop(e.state === `empty`),
        e.state === `planning` || e.state === `loading`
          ? typeof e.load_elapsed_s == `number`
            ? (this.loadBase = { elapsed: e.load_elapsed_s, at: Date.now() })
            : (this.loadBase ??= { elapsed: 0, at: Date.now() })
          : (this.loadBase = null),
        e.state === `ready` &&
          e.model !== null &&
          (t?.model?.path !== e.model.path ||
            t?.model?.load_s !== e.model.load_s) &&
          this.refreshPlan());
    }
    onToken(e) {
      let t = this.metrics,
        n = vh(e.wall_ms),
        r = yh(e.read_mib, e.wall_ms);
      this.metrics = {
        last: e,
        tokS: xh(t.tokS, n),
        readMibS: xh(t.readMibS, r),
        flashWait: xh(t.flashWait, bh(e.flash_wait_ms ?? 0, e.wall_ms)),
        tokHistory: Sh(t.tokHistory, n, Th),
        readHistory: Sh(t.readHistory, r, Th),
      };
    }
    forgetDownload(e) {
      let { [e]: t, ...n } = this.downloads;
      this.downloads = n;
    }
    onDownload(e) {
      ((this.downloads = { ...this.downloads, [e.id]: e }),
        e.state !== `running` && this.downloadsFinished++);
    }
  })(),
  kh = new (class {
    #e = P(pn(hh()));
    get present() {
      return V(this.#e);
    }
    set present(e) {
      F(this.#e, e, !0);
    }
    #t = P(null);
    get info() {
      return V(this.#t);
    }
    set info(e) {
      F(this.#t, e, !0);
    }
    #n = P(pn({}));
    get prefs() {
      return V(this.#n);
    }
    set prefs(e) {
      F(this.#n, e, !0);
    }
    async start() {
      ((this.present = hh()), this.present && (await this.refresh()));
    }
    async refresh() {
      let e = await _h.info();
      if (!e) return;
      ((this.info = e), (this.prefs = e.prefs ?? {}));
      let t = e.network?.key ?? ``;
      t && t !== hd.key() && Q.submitKey(t);
    }
    async setPrefs(e) {
      ((this.prefs = { ...this.prefs, ...e }), await _h.setPrefs(this.prefs));
    }
    async setServeOnNetwork(e) {
      (await this.setPrefs({ serveOnNetwork: e }), await this.refresh());
    }
    async newNetworkKey() {
      (await _h.newNetworkKey(), await this.refresh());
    }
    async notifyIfAway(e, t) {
      this.present &&
        this.prefs.notifications !== !1 &&
        ((typeof document < `u` &&
          document.hasFocus() &&
          document.visibilityState === `visible`) ||
          (await _h.notify(e, t)));
    }
  })(),
  $ = new (class {
    #e = P(pn([]));
    get conversations() {
      return V(this.#e);
    }
    set conversations(e) {
      F(this.#e, e, !0);
    }
    #t = P(`loading`);
    get listState() {
      return V(this.#t);
    }
    set listState(e) {
      F(this.#t, e, !0);
    }
    #n = P(``);
    get listError() {
      return V(this.#n);
    }
    set listError(e) {
      F(this.#n, e, !0);
    }
    #r = P(pn([]));
    get workspaces() {
      return V(this.#r);
    }
    set workspaces(e) {
      F(this.#r, e, !0);
    }
    #i = P(pn([]));
    get providers() {
      return V(this.#i);
    }
    set providers(e) {
      F(this.#i, e, !0);
    }
    #a = P(``);
    get currentId() {
      return V(this.#a);
    }
    set currentId(e) {
      F(this.#a, e, !0);
    }
    #o = P(null);
    get current() {
      return V(this.#o);
    }
    set current(e) {
      F(this.#o, e, !0);
    }
    #s = P(pn([]));
    get items() {
      return V(this.#s);
    }
    set items(e) {
      F(this.#s, e, !0);
    }
    #c = P(!1);
    get loadingCurrent() {
      return V(this.#c);
    }
    set loadingCurrent(e) {
      F(this.#c, e, !0);
    }
    #l = P(``);
    get currentError() {
      return V(this.#l);
    }
    set currentError(e) {
      F(this.#l, e, !0);
    }
    #u = P(``);
    get actionError() {
      return V(this.#u);
    }
    set actionError(e) {
      F(this.#u, e, !0);
    }
    #d = P(``);
    get actionCode() {
      return V(this.#d);
    }
    set actionCode(e) {
      F(this.#d, e, !0);
    }
    #f = P(!1);
    get sending() {
      return V(this.#f);
    }
    set sending(e) {
      F(this.#f, e, !0);
    }
    #p = P(pn({}));
    get answering() {
      return V(this.#p);
    }
    set answering(e) {
      F(this.#p, e, !0);
    }
    #m = P(pn({}));
    get metrics() {
      return V(this.#m);
    }
    set metrics(e) {
      F(this.#m, e, !0);
    }
    #h = P(0);
    get imported() {
      return V(this.#h);
    }
    set imported(e) {
      F(this.#h, e, !0);
    }
    #g = P(
      pn({
        workspace: null,
        mode: `ask`,
        route: `local`,
        agent: lf,
        system: ``,
      }),
    );
    get draft() {
      return V(this.#g);
    }
    set draft(e) {
      F(this.#g, e, !0);
    }
    #_ = P(
      pn({
        tools: !0,
        commands: !1,
        agents: [],
        image_limits: { max_images: 0, max_bytes: 0 },
      }),
    );
    get caps() {
      return V(this.#_);
    }
    set caps(e) {
      F(this.#_, e, !0);
    }
    #v = P(null);
    get prefill() {
      return V(this.#v);
    }
    set prefill(e) {
      F(this.#v, e, !0);
    }
    #y = N(() => this.current !== null && Jm.has(this.current.state));
    get running() {
      return V(this.#y);
    }
    set running(e) {
      F(this.#y, e);
    }
    #b = N(() =>
      this.current ? this.current.workspace || null : this.draft.workspace,
    );
    get workspace() {
      return V(this.#b);
    }
    set workspace(e) {
      F(this.#b, e);
    }
    #x = N(() => (this.current?.mode ?? this.draft.mode) || `ask`);
    get mode() {
      return V(this.#x);
    }
    set mode(e) {
      F(this.#x, e);
    }
    #S = N(() => this.current?.route ?? this.draft.route);
    get route() {
      return V(this.#S);
    }
    set route(e) {
      F(this.#S, e);
    }
    #C = N(() => this.current?.agent ?? this.draft.agent);
    get agentId() {
      return V(this.#C);
    }
    set agentId(e) {
      F(this.#C, e);
    }
    #w = N(() =>
      this.current ? (this.current.system ?? ``) : this.draft.system,
    );
    get system() {
      return V(this.#w);
    }
    set system(e) {
      F(this.#w, e);
    }
    started = !1;
    opening = 0;
    start() {
      this.started ||
        ((this.started = !0),
        Q.subscribe((e) => this.onEvent(e)),
        Q.onOpen(() => {
          (this.refreshList(), this.currentId && this.reloadCurrent());
        }),
        this.refreshList().then(() => this.importOld()),
        this.refreshWorkspaces(),
        this.refreshProviders(),
        this.refreshCapabilities());
    }
    async refreshCapabilities() {
      try {
        this.caps = await Nf.capabilities();
      } catch {}
    }
    async refreshList() {
      try {
        ((this.conversations = Lm(await Nf.conversations())),
          (this.listState = `ready`),
          (this.listError = ``));
      } catch (e) {
        e instanceof Jd && (e.status === 404 || e.status === 405)
          ? (this.listState = `unavailable`)
          : ((this.listState = this.listState === `ready` ? `ready` : `error`),
            (this.listError = qd(e)));
      }
    }
    async refreshWorkspaces() {
      try {
        this.workspaces = await Nf.workspaces();
      } catch {}
    }
    async refreshProviders() {
      try {
        this.providers = await Nf.providers();
      } catch {}
    }
    async importOld() {
      if (this.listState !== `ready`) return;
      let e = cd();
      if (!e || !ld(`bmoe.conversations`, e)) return;
      let t = await rh(e, (e) => Nf.createConversation(e));
      t > 0 && ((this.imported = t), await this.refreshList());
    }
    newConversation(e) {
      ((this.currentId = ``),
        (this.prefill = null),
        (this.current = null),
        (this.items = []),
        dh.clear(),
        (this.currentError = ``),
        this.clearError(),
        (this.draft = { ...this.draft, system: ``, ...e }));
    }
    async open(e) {
      e
        ? (e === this.currentId && this.current) ||
          ((this.currentId = e),
          (this.prefill = null),
          (this.current = this.conversations.find((t) => t.id === e) ?? null),
          (this.items = []),
          dh.clear(),
          this.clearError(),
          await this.reloadCurrent())
        : this.newConversation();
    }
    async reloadCurrent() {
      let e = this.currentId,
        t = ++this.opening;
      ((this.loadingCurrent = !0), (this.currentError = ``));
      try {
        let n = await Nf.conversation(e);
        if (t !== this.opening) return;
        let { items: r, ...i } = n;
        ((this.current = i), (this.items = r));
      } catch (e) {
        if (t !== this.opening) return;
        this.currentError = qd(e);
      } finally {
        t === this.opening && (this.loadingCurrent = !1);
      }
    }
    clearError() {
      ((this.actionError = ``), (this.actionCode = ``));
    }
    fail(e) {
      ((this.actionError = qd(e)),
        (this.actionCode = e instanceof Jd ? e.code : ``));
    }
    async ensure() {
      if (this.currentId) return this.currentId;
      let e = this.draft,
        t = await Nf.createConversation(
          e.agent === `builtin`
            ? {
                workspace: e.workspace,
                mode: e.mode,
                route: e.route,
                system: e.system,
              }
            : { workspace: e.workspace, mode: e.mode, agent: e.agent },
        );
      return (
        (this.currentId = t.id),
        (this.current = t),
        (this.conversations = Im(
          this.conversations.filter((e) => e.id !== t.id).concat(t),
          { id: t.id },
        )),
        history.replaceState(null, ``, Om(t.id)),
        t.id
      );
    }
    async send(e, t, n) {
      let r = e.trim();
      if ((!r && !n?.length) || this.sending) return !1;
      ((this.sending = !0), this.clearError());
      try {
        let e = await this.ensure(),
          i = await Nf.send(e, r, t, n);
        return (
          e === this.currentId &&
            ((this.items = Nm(this.items, i.item)),
            (this.current &&= { ...this.current, state: `running` })),
          !0
        );
      } catch (e) {
        return (this.fail(e), !1);
      } finally {
        this.sending = !1;
      }
    }
    async edit(e, t, n) {
      let r = this.currentId;
      if (!r || (!t.trim() && !n?.length)) return !1;
      this.clearError();
      try {
        return (
          await Nf.edit(r, e, t.trim(), n),
          (this.items = Fm(this.items, e)),
          (this.current &&= { ...this.current, state: `running` }),
          !0
        );
      } catch (e) {
        return (this.fail(e), !1);
      }
    }
    async regenerate() {
      let e = Wm(this.items);
      e && e.kind === `user` && (await this.edit(e.id, e.text, e.images));
    }
    async answer(e, t) {
      let n = this.currentId;
      if (n) {
        ((this.answering = { ...this.answering, [e]: !0 }), this.clearError());
        try {
          await Nf.approval(n, e, t);
        } catch (t) {
          this.fail(t);
          let { [e]: n, ...r } = this.answering;
          this.answering = r;
        }
      }
    }
    async stop() {
      if (this.currentId)
        try {
          await Nf.stop(this.currentId);
        } catch (e) {
          this.fail(e);
        }
    }
    async setMode(e) {
      await this.change({ mode: e });
    }
    async setRoute(e) {
      await this.change({ route: e });
    }
    async setWorkspace(e) {
      await this.change({ workspace: e });
    }
    async setSystem(e) {
      return (await this.change({ system: e }), this.system === e);
    }
    async setAgent(e) {
      await this.change({ agent: e });
    }
    async change(e) {
      if (!this.currentId || !this.current) {
        this.draft = { ...this.draft, ...e };
        return;
      }
      let t = this.current;
      this.current = { ...t, ...e };
      try {
        (await Nf.patchConversation(this.currentId, e),
          (this.conversations = this.conversations.map((n) =>
            n.id === t.id ? { ...n, ...e } : n,
          )));
      } catch (e) {
        ((this.current = t), this.fail(e));
      }
    }
    async rename(e, t) {
      try {
        (await Nf.patchConversation(e, { title: t }),
          (this.conversations = this.conversations.map((n) =>
            n.id === e ? { ...n, title: t } : n,
          )),
          this.current?.id === e &&
            (this.current = { ...this.current, title: t }));
      } catch (e) {
        this.fail(e);
      }
    }
    async remove(e) {
      try {
        (await Nf.deleteConversation(e),
          (this.conversations = this.conversations.filter((t) => t.id !== e)),
          e === this.currentId &&
            (this.newConversation(),
            history.replaceState(null, ``, Dm(`chat`))));
      } catch (e) {
        this.fail(e);
      }
    }
    async addWorkspace(e) {
      try {
        let t = await Nf.addWorkspace(e);
        return (
          (this.workspaces = [
            ...this.workspaces.filter((e) => e.id !== t.id),
            t,
          ]),
          t
        );
      } catch (e) {
        return (this.fail(e), null);
      }
    }
    onEvent(e) {
      let { patch: t, notices: n } = Ym(this, e, {
        route: this.route,
        nCtx: Q.info?.model?.n_ctx ?? 0,
      });
      Object.assign(this, t);
      for (let e of n)
        e.kind === `approval`
          ? kh.notifyIfAway(
              Z(`notify.approval.title`),
              `${this.titleOf(e.conversation)}: ${e.what}`,
            )
          : kh.notifyIfAway(
              e.failed ? Z(`notify.failed.title`) : Z(`notify.done.title`),
              this.titleOf(e.conversation),
            );
    }
    titleOf(e) {
      return (
        this.conversations.find((t) => t.id === e)?.title ||
        Z(`conversation.untitled`)
      );
    }
  })(),
  Ah = U(`<a class="inline svelte-191g1fv"><!><span class="word"> </span></a>`),
  jh = U(`<span class="visually-hidden"> </span>`),
  Mh = U(`<span class="state svelte-191g1fv"> </span>`),
  Nh = U(
    `<span><span class="lbl svelte-191g1fv"> </span> <span class="track svelte-191g1fv" aria-hidden="true"><span class="fill svelte-191g1fv"></span></span> <span class="val figure svelte-191g1fv"> </span></span>`,
  ),
  Ph = U(`<span class="meters svelte-191g1fv"></span>`),
  Fh = U(`<span class="state muted svelte-191g1fv"> </span>`),
  Ih = U(`<span class="state muted figure svelte-191g1fv"> </span>`),
  Lh = U(
    `<span class="text svelte-191g1fv"><span class="name svelte-191g1fv"> </span> <!> <!> <!></span>`,
  ),
  Rh = U(`<a><!> <!></a>`);
function zh(e, t) {
  j(t, !0);
  let n = Do(t, `compact`, 3, !1),
    r = Do(t, `inline`, 3, !1),
    i = Do(t, `onNavigate`, 3, () => {}),
    a = N(() => Q.info),
    o = N(() => Dp(Q.downloads)),
    s = N(() => $.conversations.some((e) => e.state === `waiting`)),
    c = N(() =>
      Q.connected
        ? V(a)
          ? V(a).state === `ready`
            ? V(a).generating
              ? Z(`status.generating`)
              : V(s)
                ? Z(`state.waiting`)
                : Z(`status.ready`)
            : Z(`status.${V(a).state}`)
          : Z(`status.connecting`)
        : Z(`status.unreachable`),
    ),
    l = gp(
      () => !!V(a)?.generating,
      () => ``,
      Ao.motion.gladMs,
    ),
    u = N(() => {
      let e = Sm(Q.connected, V(a)?.state);
      return e === `idle`
        ? V(a)?.generating
          ? $.prefill && _f($.prefill) < 1
            ? `read`
            : `write`
          : V(s)
            ? `ask`
            : l.now
              ? `glad`
              : `idle`
        : e;
    }),
    d = N(
      () =>
        (V(a)?.model?.name ? Np(V(a).model.name) : null) ??
        (V(a)?.state === `empty` ? Z(`status.noModel`) : ``),
    ),
    f = N(() => {
      let e = V(a)?.model;
      return !e || V(a)?.state !== `ready`
        ? ``
        : e
          ? Z(`model.card.private`)
          : ``;
    }),
    p = (e) => (Number.isFinite(e) ? Math.min(1, Math.max(0, e)) : 0),
    m = N(() => {
      let e = Q.plan;
      if (V(a)?.state !== `ready` || !e?.available || e.error || !e.host)
        return [];
      let t = !!V(a).generating && Q.metrics.last !== null,
        n = Q.metrics,
        r = t && n.readMibS !== null ? n.readMibS : 0,
        i = n.last,
        o = t && i && i.wall_ms > 0 ? i.compute_ms / i.wall_ms : 0,
        s = rm(e),
        c = Z(`meter.idle`);
      return [
        {
          role: `storage`,
          label: Z(`machine.storage`),
          frac: e.host.storage_mibs > 0 ? p(r / e.host.storage_mibs) : 0,
          value: r > 0 ? zf(r) : c,
        },
        {
          role: `memory`,
          label: Z(`machine.memory`),
          frac: e.host.memory_total > 0 ? p(s / e.host.memory_total) : 0,
          value: s > 0 ? Ff(s) : c,
        },
        {
          role: `compute`,
          label: Z(`meter.compute`),
          frac: p(o),
          value:
            t && o > 0 ? Z(`meter.busy`, { pct: Math.round(p(o) * 100) }) : c,
        },
      ];
    });
  var h = pa(),
    g = L(h),
    _ = (e) => {
      var t = Ah(),
        n = I(t);
      hp(n, {
        get mood() {
          return V(u);
        },
        size: 20,
      });
      var r = R(z(n), !0);
      (A(t),
        B(
          (e) => {
            (Y(t, `href`, e),
              Y(t, `aria-label`, `${V(c) ?? ``}${V(d) ? `, ${V(d)}` : ``}`),
              G(r, V(c)));
          },
          [() => Dm(`models`)],
        ),
        H(`click`, t, function (...e) {
          i()?.apply(this, e);
        }),
        W(e, t));
    },
    v = (e) => {
      var t = Rh();
      let r;
      var a = I(t);
      {
        let e = N(() => (n() ? 22 : 30));
        hp(a, {
          get mood() {
            return V(u);
          },
          get size() {
            return V(e);
          },
        });
      }
      var s = z(a, 2),
        l = (e) => {
          var t = jh(),
            n = R(t);
          (B(() => G(n, `${V(c) ?? ``} ${V(d) ?? ``}`)), W(e, t));
        },
        p = (e) => {
          var t = Lh(),
            n = I(t),
            r = R(n, !0),
            i = z(n, 2),
            a = (e) => {
              var t = Mh(),
                n = R(t, !0);
              (B(() => G(n, V(c))), W(e, t));
            };
          K(i, (e) => {
            V(d) && V(d) !== V(c) && e(a);
          });
          var s = z(i, 2),
            l = (e) => {
              var t = Ph();
              (q(
                t,
                21,
                () => V(m),
                (e) => e.role,
                (e, t) => {
                  var n = Nh(),
                    r = I(n),
                    i = R(r, !0),
                    a = z(r, 2),
                    o = I(a);
                  let s;
                  A(a);
                  var c = R(z(a, 2), !0);
                  (A(n),
                    B(() => {
                      (J(n, 1, `meter ${V(t).role ?? ``}`, `svelte-191g1fv`),
                        G(i, V(t).label),
                        (s = Xa(o, ``, s, {
                          transform: `scaleX(${V(t).frac ?? ``})`,
                        })),
                        G(c, V(t).value));
                    }),
                    W(e, n));
                },
              ),
                A(t),
                W(e, t));
            },
            u = (e) => {
              var t = Fh(),
                n = R(t, !0);
              (B(() => G(n, V(f))), W(e, t));
            };
          K(s, (e) => {
            V(m).length ? e(l) : V(f) && e(u, 1);
          });
          var p = z(s, 2),
            h = (e) => {
              var t = Ih(),
                n = R(t, !0);
              (B(
                (e) => G(n, e),
                [
                  () =>
                    Z(`model.card.downloading`, {
                      pct:
                        V(o).fraction === null
                          ? 0
                          : Math.round(V(o).fraction * 100),
                    }),
                ],
              ),
                W(e, t));
            };
          (K(p, (e) => {
            V(o) && e(h);
          }),
            A(t),
            B(() => G(r, V(d) || V(c))),
            W(e, t));
        };
      (K(s, (e) => {
        n() ? e(l) : e(p, -1);
      }),
        A(t),
        B(
          (e, i) => {
            ((r = J(t, 1, `card-link svelte-191g1fv`, null, r, {
              compact: n(),
            })),
              Y(t, `href`, e),
              Y(t, `title`, i));
          },
          [
            () => Dm(`models`),
            () =>
              n() ? `${V(c)}${V(d) ? `, ${V(d)}` : ``}` : Z(`model.card.hint`),
          ],
        ),
        H(`click`, t, function (...e) {
          i()?.apply(this, e);
        }),
        W(e, t));
    };
  (K(g, (e) => {
    r() ? e(_) : e(v, -1);
  }),
    W(e, h),
    M());
}
ea([`click`]);
var Bh = () => (typeof location > `u` ? `` : location.hash),
  Vh = new (class {
    #e = P(pn(Em(Bh())));
    get route() {
      return V(this.#e);
    }
    set route(e) {
      F(this.#e, e, !0);
    }
    #t = P(pn(km(Bh())));
    get target() {
      return V(this.#t);
    }
    set target(e) {
      F(this.#t, e, !0);
    }
    start() {
      window.addEventListener(`hashchange`, () => {
        ((this.route = Em(location.hash)), (this.target = km(location.hash)));
      });
    }
  })(),
  Hh = 1e3,
  Uh = new (class {
    #e = ma((e) => {
      let t = setInterval(e, Hh);
      return () => clearInterval(t);
    });
    get now() {
      return (this.#e(), Date.now());
    }
    get minute() {
      return Math.floor(this.now / 6e4) * 6e4;
    }
  })(),
  Wh = U(`<span class="skeleton row-skel svelte-2au3qq"></span>`),
  Gh = U(`<p class="note muted small svelte-2au3qq"> </p>`),
  Kh = U(
    `<p class="note small err svelte-2au3qq"> <button type="button" class="link"> </button></p>`,
  ),
  qh = U(`<!> `, 1),
  Jh = U(
    `<form class="rename svelte-2au3qq"><label class="visually-hidden"> </label> <input type="text" class="svelte-2au3qq"/></form>`,
  ),
  Yh = U(
    `<span class="writing svelte-2au3qq"></span><span class="visually-hidden"> </span>`,
    1,
  ),
  Xh = U(`<span class="badge warn"> </span>`),
  Zh = U(
    `<span class="dot err svelte-2au3qq"></span><span class="visually-hidden"> </span>`,
    1,
  ),
  Qh = U(`<span class="when muted figure svelte-2au3qq"> </span>`),
  $h = U(
    `<button type="button" class="small danger"> </button> <button type="button" class="small"> </button>`,
    1,
  ),
  eg = U(
    `<button type="button" class="ghost icon tiny svelte-2au3qq"><!></button> <button type="button" class="ghost icon tiny svelte-2au3qq"><!></button>`,
    1,
  ),
  tg = U(
    `<a class="entry svelte-2au3qq"><span class="title svelte-2au3qq"> </span> <!></a> <span class="row-actions svelte-2au3qq"><!></span>`,
    1,
  ),
  ng = U(`<div role="listitem"><!></div>`),
  rg = U(
    `<div class="group svelte-2au3qq" role="presentation"><h2 class="group-title svelte-2au3qq"><!></h2> <!></div>`,
  ),
  ig = U(`<div class="list svelte-2au3qq" role="list"><!> <!></div>`);
function ag(e, t) {
  j(t, !0);
  let n = P(``),
    r = P(``),
    i = P(``),
    a = N(() => Uh.minute),
    o = N(() => qm($.conversations, $.workspaces, V(a), t.query));
  function s(e) {
    (F(n, e.id, !0), F(r, e.title, !0));
  }
  async function c(e) {
    let t = V(r).trim();
    (F(n, ``), t && (await $.rename(e, t)));
  }
  async function l(e) {
    V(i) === e ? (F(i, ``), await $.remove(e)) : F(i, e, !0);
  }
  let u = (e) => Vh.route === `chat` && $.currentId === e,
    d = (e) => {
      let t = Af(e.updated);
      if (Number.isNaN(t)) return ``;
      let n = new Date(t),
        r = new Date(V(a)).toDateString() === n.toDateString();
      return new Intl.DateTimeFormat(
        `en`,
        r
          ? { hour: `2-digit`, minute: `2-digit` }
          : { day: `numeric`, month: `short` },
      ).format(n);
    };
  var f = ig(),
    p = I(f),
    m = (e) => {
      var t = pa();
      (q(
        L(t),
        16,
        () => [0, 1, 2, 3],
        (e) => e,
        (e, t) => {
          W(e, Wh());
        },
      ),
        W(e, t));
    },
    h = (e) => {
      var t = Gh(),
        n = R(t, !0);
      (B((e) => G(n, e), [() => Z(`conversation.unavailable`)]), W(e, t));
    },
    g = (e) => {
      var t = Kh(),
        n = I(t),
        r = z(n),
        i = R(r, !0);
      (A(t),
        B(
          (e, t) => {
            (G(n, `${e ?? ``} `), G(i, t));
          },
          [() => Z(`conversation.listFailed`), () => Z(`action.retry`)],
        ),
        H(`click`, r, () => $.refreshList()),
        W(e, t));
    },
    _ = (e) => {
      var n = Gh(),
        r = R(n, !0);
      (B(
        (e) => G(r, e),
        [() => (t.query ? Z(`conversation.noMatch`) : Z(`conversation.none`))],
      ),
        W(e, n));
    };
  (K(p, (e) => {
    $.listState === `loading`
      ? e(m)
      : $.listState === `unavailable`
        ? e(h, 1)
        : $.listState === `error`
          ? e(g, 2)
          : V(o).length === 0 && e(_, 3);
  }),
    q(
      z(p, 2),
      17,
      () => V(o),
      (e) => e.key,
      (e, a) => {
        var o = rg(),
          f = I(o),
          p = I(f),
          m = (e) => {
            var t = qh(),
              n = L(t);
            X(n, { name: `folder`, size: 14 });
            var r = z(n, 1, !0);
            (B(() => G(r, V(a).workspace.name)), W(e, t));
          },
          h = (e) => {
            var t = fa();
            (B((e) => G(t, e), [() => Z(`date.${V(a).bucket}`)]), W(e, t));
          };
        (K(p, (e) => {
          V(a).workspace ? e(m) : e(h, -1);
        }),
          A(f),
          q(
            z(f, 2),
            17,
            () => V(a).items,
            (e) => e.id,
            (e, a) => {
              var o = ng();
              let f;
              var p = I(o),
                m = (e) => {
                  var t = Jh(),
                    i = I(t),
                    o = R(i, !0),
                    s = z(i, 2);
                  (co(s),
                    Fr(s, !0),
                    A(t),
                    B(
                      (e) => {
                        (Y(i, `for`, `rename-${V(a).id ?? ``}`),
                          G(o, e),
                          Y(s, `id`, `rename-${V(a).id ?? ``}`));
                      },
                      [() => Z(`conversation.rename`)],
                    ),
                    $i(`submit`, t, (e) => {
                      (e.preventDefault(), c(V(a).id));
                    }),
                    $i(`blur`, s, () => c(V(a).id)),
                    H(`keydown`, s, (e) => e.key === `Escape` && F(n, ``)),
                    ho(
                      s,
                      () => V(r),
                      (e) => F(r, e),
                    ),
                    W(e, t));
                },
                h = (e) => {
                  var n = tg(),
                    r = L(n),
                    o = I(r),
                    c = R(o, !0),
                    f = z(o, 2),
                    p = (e) => {
                      var t = Yh(),
                        n = L(t),
                        r = R(z(n), !0);
                      (B(
                        (e, t) => {
                          (Y(n, `title`, e), G(r, t));
                        },
                        [() => Z(`state.running`), () => Z(`state.running`)],
                      ),
                        W(e, t));
                    },
                    m = (e) => {
                      var t = Xh(),
                        n = R(t, !0);
                      (B((e) => G(n, e), [() => Z(`state.waiting`)]), W(e, t));
                    },
                    h = (e) => {
                      var t = Zh(),
                        n = L(t),
                        r = R(z(n), !0);
                      (B(
                        (e, t) => {
                          (Y(n, `title`, e), G(r, t));
                        },
                        [() => Z(`state.error`), () => Z(`state.error`)],
                      ),
                        W(e, t));
                    },
                    g = (e) => {
                      var t = Qh(),
                        n = R(t, !0);
                      (B((e) => G(n, e), [() => d(V(a))]), W(e, t));
                    };
                  (K(f, (e) => {
                    V(a).state === `running`
                      ? e(p)
                      : V(a).state === `waiting`
                        ? e(m, 1)
                        : V(a).state === `error`
                          ? e(h, 2)
                          : e(g, -1);
                  }),
                    A(r));
                  var _ = z(r, 2),
                    v = I(_),
                    y = (e) => {
                      var t = $h(),
                        n = L(t),
                        r = R(n, !0),
                        o = z(n, 2),
                        s = R(o, !0);
                      (B(
                        (e, t) => {
                          (G(r, e), G(s, t));
                        },
                        [() => Z(`action.delete`), () => Z(`action.keep`)],
                      ),
                        H(`click`, n, () => l(V(a).id)),
                        H(`click`, o, () => F(i, ``)),
                        W(e, t));
                    },
                    b = (e) => {
                      var t = eg(),
                        n = L(t);
                      (X(I(n), { name: `edit`, size: 15 }), A(n));
                      var r = z(n, 2);
                      (X(I(r), { name: `trash`, size: 15 }),
                        A(r),
                        B(
                          (e, t, i, o) => {
                            (Y(n, `title`, e),
                              Y(
                                n,
                                `aria-label`,
                                `${t ?? ``}: ${V(a).title ?? ``}`,
                              ),
                              Y(r, `title`, i),
                              Y(
                                r,
                                `aria-label`,
                                `${o ?? ``}: ${V(a).title ?? ``}`,
                              ));
                          },
                          [
                            () => Z(`conversation.rename`),
                            () => Z(`conversation.rename`),
                            () => Z(`action.delete`),
                            () => Z(`action.delete`),
                          ],
                        ),
                        H(`click`, n, () => s(V(a))),
                        H(`click`, r, () => l(V(a).id)),
                        W(e, t));
                    };
                  (K(v, (e) => {
                    V(i) === V(a).id ? e(y) : e(b, -1);
                  }),
                    A(_),
                    B(
                      (e, t, n) => {
                        (Y(r, `href`, e), Y(r, `aria-current`, t), G(c, n));
                      },
                      [
                        () => Om(V(a).id),
                        () => (u(V(a).id) ? `page` : void 0),
                        () => V(a).title || Z(`conversation.untitled`),
                      ],
                    ),
                    H(`click`, r, function (...e) {
                      t.onNavigate?.apply(this, e);
                    }),
                    W(e, n));
                };
              (K(p, (e) => {
                V(n) === V(a).id ? e(m) : e(h, -1);
              }),
                A(o),
                B(
                  (e) =>
                    (f = J(o, 1, `conv svelte-2au3qq`, null, f, { open: e })),
                  [() => u(V(a).id)],
                ),
                W(e, o));
            },
          ),
          A(o),
          B(() => Y(f, `title`, V(a).workspace?.path)),
          W(e, o));
      },
    ),
    A(f),
    B((e) => Y(f, `aria-label`, e), [() => Z(`conversation.list`)]),
    W(e, f),
    M());
}
ea([`click`, `keydown`]);
var og = [
    { id: `ink`, scheme: `dark` },
    { id: `mist`, scheme: `light` },
  ],
  sg = { light: `mist`, dark: `ink` },
  cg = `system`,
  lg = [`system`, ...og.map((e) => e.id)],
  ug = { light: `mist`, dark: `ink` };
function dg(e) {
  let t = e && (ug[e] ?? e);
  return t && lg.includes(t) ? t : cg;
}
var fg = [0.9, 1, 1.1, 1.25],
  pg = 1100,
  mg = new (class {
    #e = P(pn(dg(ld(`bmoe.theme`))));
    get theme() {
      return V(this.#e);
    }
    set theme(e) {
      F(this.#e, e, !0);
    }
    #t = P(pn(((e) => (fg.includes(e) ? e : 1))(Number(ld(`bmoe.textScale`)))));
    get textScale() {
      return V(this.#t);
    }
    set textScale(e) {
      F(this.#t, e, !0);
    }
    #n = P(ld(`bmoe.sidebar`) === `collapsed`);
    get sidebarCollapsed() {
      return V(this.#n);
    }
    set sidebarCollapsed(e) {
      F(this.#n, e, !0);
    }
    #r = P(
      pn(
        ((e) => (e >= 320 && e <= 1100 ? e : 520))(
          Number(ld(`bmoe.previewWidth`)),
        ),
      ),
    );
    get previewWidth() {
      return V(this.#r);
    }
    set previewWidth(e) {
      F(this.#r, e, !0);
    }
    setTheme(e) {
      ((this.theme = e), ud(`bmoe.theme`, e), this.apply());
    }
    setTextScale(e) {
      ((this.textScale = e), ud(`bmoe.textScale`, String(e)), this.apply());
    }
    setSidebarCollapsed(e) {
      ((this.sidebarCollapsed = e),
        ud(`bmoe.sidebar`, e ? `collapsed` : `open`));
    }
    setPreviewWidth(e) {
      ((this.previewWidth = Math.round(Math.min(pg, Math.max(320, e)))),
        ud(`bmoe.previewWidth`, String(this.previewWidth)));
    }
    apply() {
      if (typeof document > `u`) return;
      let e = document.documentElement;
      (this.theme === `system`
        ? delete e.dataset.theme
        : (e.dataset.theme = this.theme),
        e.style.setProperty(`--text-scale`, String(this.textScale)));
    }
  })(),
  hg = U(`<span> </span>`),
  gg = U(`<button type="button" class="ghost icon"><!></button>`),
  _g = U(
    `<label class="search svelte-181dlmc"><!> <span class="visually-hidden"> </span> <input type="search" class="svelte-181dlmc"/></label>`,
  ),
  vg = U(`<span class="visually-hidden"> </span>`),
  yg = U(`<li><a class="svelte-181dlmc"><!> <!></a></li>`),
  bg = U(`<div class="fill svelte-181dlmc"></div>`),
  xg = U(
    `<nav><div class="brand-row svelte-181dlmc"><a class="brand svelte-181dlmc"><span class="mark svelte-181dlmc"><!></span> <!></a> <!></div> <div class="actions svelte-181dlmc"><button type="button"><!> <!></button> <!></div> <ul></ul> <!> <div class="foot svelte-181dlmc"><!></div></nav>`,
  );
function Sg(e, t) {
  j(t, !0);
  let n = Do(t, `drawer`, 3, !1),
    r = Do(t, `onNavigate`, 3, () => {}),
    i = P(``),
    a = N(() => mg.sidebarCollapsed && !n()),
    o = [
      { route: `plan`, icon: `gauge`, key: `nav.plan` },
      { route: `models`, icon: `box`, key: `nav.models` },
      { route: `skills`, icon: `spark`, key: `nav.skills` },
      { route: `tasks`, icon: `clock`, key: `nav.tasks` },
      { route: `connect`, icon: `plug`, key: `nav.connect` },
      { route: `settings`, icon: `gear`, key: `nav.settings` },
    ];
  function s() {
    ($.newConversation(), (location.hash = Dm(`chat`)), r()());
  }
  var c = xg();
  let l;
  var u = I(c),
    d = I(u),
    f = I(d);
  (Lo(I(f), { size: 24 }), A(f));
  var p = z(f, 2),
    m = (e) => {
      var t = hg(),
        n = R(t, !0);
      (B(() => G(n, jo.name)), W(e, t));
    };
  (K(p, (e) => {
    V(a) || e(m);
  }),
    A(d));
  var h = z(d, 2),
    g = (e) => {
      var t = gg();
      (X(I(t), { name: `sidebar` }),
        A(t),
        B(
          (e, n) => {
            (Y(t, `title`, e),
              Y(t, `aria-label`, n),
              Y(t, `aria-expanded`, !V(a)));
          },
          [
            () => (V(a) ? Z(`nav.expand`) : Z(`nav.collapse`)),
            () => (V(a) ? Z(`nav.expand`) : Z(`nav.collapse`)),
          ],
        ),
        H(`click`, t, () => mg.setSidebarCollapsed(!V(a))),
        W(e, t));
    };
  (K(h, (e) => {
    n() || e(g);
  }),
    A(u));
  var _ = z(u, 2),
    v = I(_);
  let y;
  var b = I(v);
  X(b, { name: `plus` });
  var x = z(b, 2),
    S = (e) => {
      var t = hg(),
        n = R(t, !0);
      (B((e) => G(n, e), [() => Z(`conversation.new`)]), W(e, t));
    };
  (K(x, (e) => {
    V(a) || e(S);
  }),
    A(v));
  var C = z(v, 2),
    w = (e) => {
      var t = _g(),
        n = I(t);
      X(n, { name: `search`, size: 16 });
      var r = z(n, 2),
        a = R(r, !0),
        o = z(r, 2);
      (co(o),
        A(t),
        B(
          (e, t) => {
            (G(a, e), Y(o, `placeholder`, t));
          },
          [() => Z(`conversation.search`), () => Z(`conversation.search`)],
        ),
        ho(
          o,
          () => V(i),
          (e) => F(i, e),
        ),
        W(e, t));
    },
    T = (e) => {
      var t = gg();
      (X(I(t), { name: `search` }),
        A(t),
        B(
          (e, n) => {
            (Y(t, `title`, e), Y(t, `aria-label`, n));
          },
          [() => Z(`conversation.search`), () => Z(`conversation.search`)],
        ),
        H(`click`, t, () => mg.setSidebarCollapsed(!1)),
        W(e, t));
    };
  (K(C, (e) => {
    V(a) ? e(T, -1) : e(w);
  }),
    A(_));
  var E = z(_, 2);
  let D;
  (q(
    E,
    21,
    () => o,
    (e) => e.route,
    (e, t) => {
      var n = yg(),
        i = I(n),
        o = I(i);
      X(o, {
        get name() {
          return V(t).icon;
        },
        size: 18,
      });
      var s = z(o, 2),
        c = (e) => {
          var n = vg(),
            r = R(n, !0);
          (B((e) => G(r, e), [() => Z(V(t).key)]), W(e, n));
        },
        l = (e) => {
          var n = hg(),
            r = R(n, !0);
          (B((e) => G(r, e), [() => Z(V(t).key)]), W(e, n));
        };
      (K(s, (e) => {
        V(a) ? e(c) : e(l, -1);
      }),
        A(i),
        A(n),
        B(
          (e, n) => {
            (Y(i, `href`, e),
              Y(i, `aria-current`, Vh.route === V(t).route ? `page` : void 0),
              Y(i, `title`, n));
          },
          [() => Dm(V(t).route), () => (V(a) ? Z(V(t).key) : void 0)],
        ),
        H(`click`, i, function (...e) {
          r()?.apply(this, e);
        }),
        W(e, n));
    },
  ),
    A(E));
  var ee = z(E, 2),
    O = (e) => {
      ag(e, {
        get query() {
          return V(i);
        },
        get onNavigate() {
          return r();
        },
      });
    },
    k = (e) => {
      W(e, bg());
    };
  K(ee, (e) => {
    V(a) ? e(k, -1) : e(O);
  });
  var te = z(ee, 2);
  (zh(I(te), {
    get compact() {
      return V(a);
    },
    get onNavigate() {
      return r();
    },
  }),
    A(te),
    A(c),
    B(
      (e, t, n, r) => {
        ((l = J(c, 1, `side svelte-181dlmc`, null, l, { collapsed: V(a) })),
          Y(c, `aria-label`, e),
          Y(d, `href`, t),
          Y(d, `aria-label`, n),
          (y = J(v, 1, `new svelte-181dlmc`, null, y, { icon: V(a) })),
          Y(v, `title`, r),
          (D = J(E, 1, `nav svelte-181dlmc`, null, D, { rail: V(a) })));
      },
      [
        () => Z(`nav.label`),
        () => Dm(`chat`),
        () => Z(`app.name`),
        () => Z(`conversation.new`),
      ],
    ),
    H(`click`, d, function (...e) {
      r()?.apply(this, e);
    }),
    H(`click`, v, s),
    W(e, c),
    M());
}
ea([`click`]);
function Cg(e, t) {
  let n = e?.ctx_advice;
  if (
    !e ||
    !n ||
    typeof n.recommended != `number` ||
    typeof n.param != `string` ||
    !n.param
  )
    return null;
  let r = t?.find((e) => e.key === n.param);
  return {
    nCtx: e.n_ctx,
    recommended: n.recommended,
    short: n.short === !0,
    refused: n.refused === !0,
    warn: n.warn === !0,
    dismissKey: `${e.path}\n${e.n_ctx}${
      n.refused === !0
        ? `
refused`
        : ``
    }`,
    label: r?.label ?? n.param,
    href: jm(n.param),
  };
}
function wg(e) {
  let t = `Raising it takes memory from the expert cache.`;
  return e.refused
    ? `A request was refused: it did not fit the context of ${e.nCtx} tokens. Coding agents need ${e.recommended}. ${t}`
    : `Coding agents need a larger context: ${e.recommended} tokens, this model has ${e.nCtx}. ${t}`;
}
var Tg = `bmoe.ctxWarningDismissed`;
function Eg(e = cd()) {
  return ld(Tg, e) ?? ``;
}
function Dg(e, t = cd()) {
  ud(Tg, e, t);
}
var Og = U(`<p class="banner error svelte-161y12f"><!> </p>`),
  kg = U(
    `<p class="banner info svelte-161y12f"><span class="skeleton spin svelte-161y12f"></span> </p>`,
  ),
  Ag = U(`<span class="figure"> </span>`),
  jg = U(
    `<p class="banner info svelte-161y12f"><span class="skeleton spin svelte-161y12f"></span><span class="grow svelte-161y12f"> </span> <!> <button type="button" class="button small"> </button></p>`,
  ),
  Mg = U(
    `<p class="banner error svelte-161y12f"><!><span> </span> <a class="button small"> </a></p>`,
  ),
  Ng = U(
    `<p class="banner info svelte-161y12f"><!><span class="grow svelte-161y12f"> </span> <button type="button" class="ghost icon small"><!></button></p>`,
  ),
  Pg = U(
    `<p class="banner info svelte-161y12f"><span class="skeleton spin svelte-161y12f"></span><span class="grow svelte-161y12f"> </span> <button type="button" class="button small"> </button></p>`,
  ),
  Fg = U(
    `<p class="banner warn ctx svelte-161y12f"><!> <span class="grow svelte-161y12f"> </span> <a class="button small"> </a> <button type="button" class="ghost icon small"><!></button></p>`,
  ),
  Ig = U(
    `<div class="notices svelte-161y12f" role="status" aria-live="polite"><!> <!> <!> <!></div>`,
  );
function Lg(e, t) {
  j(t, !0);
  let n = N(() => Q.info),
    r = N(() => Cg(V(n)?.model, Q.params)),
    i = P(pn(Eg())),
    a = N(() => V(n)?.state === `planning` || V(n)?.state === `loading`),
    o = N(() => Q.measuring && V(n)?.state !== `loading`),
    s = N(() =>
      Q.loadBase
        ? Math.max(
            0,
            Math.round(Q.loadBase.elapsed + (Uh.now - Q.loadBase.at) / 1e3),
          )
        : 0,
    ),
    c = N(
      () =>
        !!V(n)?.generating &&
        (Vh.route !== `chat` || (!$.running && !$.sending)),
    ),
    l = P(!1);
  async function u() {
    F(l, !0);
    try {
      await tf.cancel();
    } catch {
    } finally {
      F(l, !1);
    }
  }
  function d(e) {
    (Dg(e), F(i, e, !0));
  }
  var f = Ig(),
    p = I(f),
    m = (e) => {
      var t = Og(),
        n = I(t);
      X(n, { name: `alert`, size: 16 });
      var r = z(n, 1, !0);
      (A(t), B((e) => G(r, e), [() => Z(`status.unreachable.long`)]), W(e, t));
    },
    h = (e) => {
      var t = kg(),
        n = z(I(t), 1, !0);
      (A(t), B((e) => G(n, e), [() => Z(`status.connecting`)]), W(e, t));
    };
  K(p, (e) => {
    !Q.connected && Q.everConnected ? e(m) : !Q.connected && !V(n) && e(h, 1);
  });
  var g = z(p, 2),
    _ = (e) => {
      var t = jg(),
        r = z(I(t)),
        i = R(r, !0),
        a = z(r, 2),
        c = (e) => {
          var t = Ag(),
            n = R(t, !0);
          (B((e) => G(n, e), [() => Z(`status.elapsed`, { s: V(s) })]),
            W(e, t));
        };
      K(a, (e) => {
        V(s) > 0 && e(c);
      });
      var l = z(a, 2),
        u = R(l, !0);
      (A(t),
        B(
          (e, t) => {
            (G(i, e), (l.disabled = Q.stopping), G(u, t));
          },
          [
            () =>
              V(o)
                ? Z(`status.measuring.long`)
                : V(n)?.state === `planning`
                  ? Z(`status.planning.long`)
                  : Z(`status.loading.long`),
            () => (Q.stopping ? Z(`status.stopping`) : Z(`status.stop`)),
          ],
        ),
        H(`click`, l, () => Q.stopLoad()),
        W(e, t));
    },
    v = (e) => {
      var t = Mg(),
        r = I(t);
      X(r, { name: `alert`, size: 16 });
      var i = z(r),
        a = R(i),
        o = z(i, 2),
        s = R(o, !0);
      (A(t),
        B(
          (e, t, r) => {
            (G(a, `${e ?? ``}${V(n).error ? `: ${V(n).error}` : ``}`),
              Y(o, `href`, t),
              G(s, r));
          },
          [
            () => Z(`status.error.long`),
            () => Dm(`models`),
            () => Z(`status.error.next`),
          ],
        ),
        W(e, t));
    },
    y = (e) => {
      var t = Ng(),
        n = I(t);
      X(n, { name: `info`, size: 16 });
      var r = z(n),
        i = R(r, !0),
        a = z(r, 2);
      (X(I(a), { name: `close`, size: 16 }),
        A(a),
        A(t),
        B(
          (e, t, n) => {
            (G(i, e), Y(a, `aria-label`, t), Y(a, `title`, n));
          },
          [
            () =>
              Q.stopped === `measure`
                ? Z(`status.stopped.measure`)
                : Z(`status.stopped.load`),
            () => Z(`action.dismiss`),
            () => Z(`action.dismiss`),
          ],
        ),
        H(`click`, a, () => Q.dismissStopped()),
        W(e, t));
    };
  K(g, (e) => {
    V(a) || V(o)
      ? e(_)
      : V(n)?.state === `error`
        ? e(v, 1)
        : Q.stopped && e(y, 2);
  });
  var b = z(g, 2),
    x = (e) => {
      var t = Pg(),
        n = z(I(t)),
        r = R(n, !0),
        i = z(n, 2),
        a = R(i, !0);
      (A(t),
        B(
          (e, t) => {
            (G(r, e), (i.disabled = V(l)), G(a, t));
          },
          [() => Z(`status.generating`), () => Z(`composer.stop`)],
        ),
        H(`click`, i, u),
        W(e, t));
    };
  K(b, (e) => {
    V(c) && e(x);
  });
  var S = z(b, 2),
    C = (e) => {
      var t = Fg(),
        n = I(t);
      X(n, { name: `info`, size: 16 });
      var i = z(n, 2),
        a = R(i, !0),
        o = z(i, 2),
        s = R(o, !0),
        c = z(o, 2);
      (X(I(c), { name: `close`, size: 16 }),
        A(c),
        A(t),
        B(
          (e, t, n, i) => {
            (G(a, e),
              Y(o, `href`, V(r).href),
              G(s, t),
              Y(c, `aria-label`, n),
              Y(c, `title`, i));
          },
          [
            () => wg(V(r)),
            () => Z(`context.raise`, { label: V(r).label }),
            () => Z(`context.dismiss`),
            () => Z(`action.dismiss`),
          ],
        ),
        H(`click`, c, () => V(r) && d(V(r).dismissKey)),
        W(e, t));
    };
  (K(S, (e) => {
    V(r)?.warn && V(r).dismissKey !== V(i) && e(C);
  }),
    A(f),
    W(e, f),
    M());
}
ea([`click`]);
var Rg = U(`<p class="banner warn"> </p>`),
  zg = U(
    `<div class="row svelte-fu0hp4"><code class="big svelte-fu0hp4"> </code> <button type="button"> </button></div>`,
  ),
  Bg = U(`<h3 class="svelte-fu0hp4"> </h3> <!>`, 1),
  Vg = U(`<span class="svelte-fu0hp4"> </span>`),
  Hg = U(`<p class="muted small"> </p>`),
  Ug = U(
    `<!> <h3 class="svelte-fu0hp4"> </h3> <code class="big key svelte-fu0hp4"></code> <div class="row svelte-fu0hp4"><button type="button"> </button> <button type="button"> </button> <button type="button"> </button></div> <!> <p class="warn-text small svelte-fu0hp4"> </p>`,
    1,
  ),
  Wg = U(
    `<details class="section network svelte-fu0hp4"><summary class="svelte-fu0hp4"><span class="title svelte-fu0hp4"> </span> <span> </span></summary> <div class="setting"><label class="what" for="serve-network"><span class="label"> </span> <span class="muted small"> </span></label> <input id="serve-network" type="checkbox" class="switch" role="switch"/></div> <!></details>`,
  );
function Gg(e, t) {
  j(t, !0);
  let n = P(!1),
    r = P(!1),
    i = P(!1),
    a = P(``),
    o = N(() => kh.prefs.serveOnNetwork === !0),
    s = N(() => kh.info?.network?.addresses ?? []),
    c = N(() => kh.info?.network?.key ?? ``),
    l = N(
      () =>
        (V(r) ? V(c) : `•`.repeat(V(c).length || 24)).match(/.{1,4}/gu) ?? [],
    ),
    u = N(() =>
      V(o)
        ? V(s).length
          ? Z(`network.on`, { address: V(s)[0] })
          : Z(`network.noNetwork`)
        : Z(`network.off`),
    );
  async function d(e) {
    F(i, !0);
    try {
      await kh.setServeOnNetwork(e);
    } finally {
      F(i, !1);
    }
  }
  async function f() {
    F(i, !0);
    try {
      await kh.newNetworkKey();
    } finally {
      F(i, !1);
    }
  }
  let p = rd((e, t) => F(a, t === `ok` ? e : ``, !0));
  var m = Wg(),
    h = I(m),
    g = I(h),
    _ = R(g, !0),
    v = z(g, 2);
  let y;
  var b = R(v, !0);
  A(h);
  var x = z(h, 2),
    S = I(x),
    C = I(S),
    w = R(C, !0),
    T = R(z(C, 2), !0);
  A(S);
  var E = z(S, 2);
  (co(E), A(x));
  var D = z(x, 2),
    ee = (e) => {
      var t = Ug(),
        n = L(t),
        o = (e) => {
          var t = Rg(),
            n = R(t, !0);
          (B((e) => G(n, e), [() => Z(`network.noNetwork.help`)]), W(e, t));
        },
        u = (e) => {
          var t = Bg(),
            n = L(t),
            r = R(n, !0);
          (q(
            z(n, 2),
            16,
            () => V(s),
            (e) => e,
            (e, t) => {
              var n = zg(),
                r = I(n),
                i = R(r, !0),
                o = z(r, 2),
                s = R(o, !0);
              (A(n),
                B(
                  (e) => {
                    (G(i, t), G(s, e));
                  },
                  [
                    () =>
                      V(a) === t ? Z(`network.copied`) : Z(`network.copy`),
                  ],
                ),
                H(`click`, o, () => p(t)),
                W(e, n));
            },
          ),
            B((e) => G(r, e), [() => Z(`network.address`)]),
            W(e, t));
        };
      K(n, (e) => {
        V(s).length === 0 ? e(o) : e(u, -1);
      });
      var d = z(n, 2),
        m = R(d, !0),
        h = z(d, 2);
      (q(
        h,
        21,
        () => V(l),
        Na,
        (e, t) => {
          var n = Vg(),
            r = R(n, !0);
          (B(() => G(r, V(t))), W(e, n));
        },
      ),
        A(h));
      var g = z(h, 2),
        _ = I(g),
        v = R(_, !0),
        y = z(_, 2),
        b = R(y, !0),
        x = z(y, 2),
        S = R(x, !0);
      A(g);
      var C = z(g, 2),
        w = (e) => {
          var t = Hg(),
            n = R(t, !0);
          (B(
            (e) => G(n, e),
            [() => Z(`network.client`, { url: `${V(s)[0]}/v1` })],
          ),
            W(e, t));
        };
      K(C, (e) => {
        V(s).length && e(w);
      });
      var T = R(z(C, 2), !0);
      (B(
        (e, t, n, r, a) => {
          (G(m, e),
            G(v, t),
            (y.disabled = !V(c)),
            G(b, n),
            (x.disabled = V(i)),
            G(S, r),
            G(T, a));
        },
        [
          () => Z(`network.key`),
          () => (V(r) ? Z(`network.hide`) : Z(`network.show`)),
          () =>
            V(a) === V(c) && V(c) ? Z(`network.copied`) : Z(`network.copy`),
          () => Z(`network.newKey`),
          () => Z(`network.unencrypted`),
        ],
      ),
        H(`click`, _, () => F(r, !V(r))),
        H(`click`, y, () => p(V(c))),
        H(`click`, x, f),
        W(e, t));
    };
  (K(D, (e) => {
    V(o) && e(ee);
  }),
    A(m),
    B(
      (e, t, n) => {
        (G(_, e),
          (y = J(v, 1, `status svelte-fu0hp4`, null, y, {
            warn: V(o) && V(s).length === 0,
            on: V(o) && V(s).length > 0,
          })),
          G(b, V(u)),
          G(w, t),
          G(T, n),
          uo(E, V(o)),
          (E.disabled = V(i)));
      },
      [
        () => Z(`network.title`),
        () => Z(`network.title`),
        () => Z(`network.help`),
      ],
    ),
    H(`change`, E, (e) => d(e.currentTarget.checked)),
    xo(
      `open`,
      `toggle`,
      m,
      (e) => F(n, e),
      () => V(n),
    ),
    W(e, m),
    M());
}
ea([`change`, `click`]);
var Kg = U(
    `<p class="start small svelte-p5qotw"> <code class="svelte-p5qotw"> </code> <button type="button" class="small"><!> </button></p>`,
  ),
  qg = U(
    `<p class="muted small svelte-p5qotw"> </p> <div class="snippet svelte-p5qotw"><pre class="svelte-p5qotw"> </pre> <button type="button" class="small copy svelte-p5qotw"><!> </button></div>`,
    1,
  ),
  Jg = U(
    `<li><span class="badge"> </span> <code class="small svelte-p5qotw"> </code></li>`,
  ),
  Yg = U(`<div class="net svelte-p5qotw"><!></div>`),
  Xg = U(
    `<section class="card server svelte-p5qotw" aria-labelledby="server-title"><h2 id="server-title" class="svelte-p5qotw"> </h2> <p class="muted svelte-p5qotw"> </p> <div class="url svelte-p5qotw"><span class="muted small"> </span> <code class="svelte-p5qotw"> </code> <button type="button" class="small"><!> </button></div> <ul class="apis svelte-p5qotw"></ul> <p class="small svelte-p5qotw"><!> </p></section> <!>`,
    1,
  ),
  Zg = U(
    `<p class="banner error" role="alert"> <button type="button" class="small"> </button></p>`,
  ),
  Qg = U(`<span class="skeleton card-skel svelte-p5qotw"></span>`),
  $g = U(`<div class="stack svelte-p5qotw"></div>`),
  e_ = U(`<div class="empty-state card"><!><h2> </h2></div>`),
  t_ = U(`<p class="svelte-p5qotw"> </p>`),
  n_ = U(
    `<div class="banner info notice svelte-p5qotw" role="note"><!> <div><strong> </strong> <p class="svelte-p5qotw"> </p> <!></div></div>`,
  ),
  r_ = U(`<p class="banner info" role="note"><!> </p>`),
  i_ = U(`<p class="svelte-p5qotw"><!><span> </span></p>`),
  a_ = U(` <a> </a>.`, 1),
  o_ = U(` <a target="_blank" rel="noopener noreferrer"> </a>`, 1),
  s_ = U(
    `<div class="facts small svelte-p5qotw"><!> <p class="svelte-p5qotw"><!> <span><!></span></p></div>`,
  ),
  c_ = U(`<span><span></span> </span>`),
  l_ = U(`<p class="small muted svelte-p5qotw"> </p>`),
  u_ = U(`<button type="button" class="primary"><!> </button>`),
  d_ = U(`<!> <button type="button"> </button>`, 1),
  f_ = U(`<p class="small note svelte-p5qotw"><!> </p>`),
  p_ = U(`<p class="small note warn svelte-p5qotw"><!> </p>`),
  m_ = U(`<p class="small svelte-p5qotw"> </p>`),
  h_ = U(
    `<div class="banner ok result svelte-p5qotw" role="status"><p class="svelte-p5qotw"><!> </p> <!> <!> <!></div>`,
  ),
  g_ = U(
    `<div class="banner ok result svelte-p5qotw" role="status"><p class="svelte-p5qotw"><!> </p> <!></div>`,
  ),
  __ = U(`<p class="banner error small svelte-p5qotw" role="alert"> </p>`),
  v_ = U(
    `<li class="svelte-p5qotw"><!><code class="svelte-p5qotw"> </code></li>`,
  ),
  y_ = U(
    `<!> <!> <div class="row wrap actions svelte-p5qotw"><!></div> <!> <!> <!> <!> <!> <details class="svelte-p5qotw"><summary class="small"> </summary> <p class="small muted svelte-p5qotw"> </p> <ul class="files small svelte-p5qotw"></ul></details> <details class="svelte-p5qotw"><summary class="small"> </summary> <!></details>`,
    1,
  ),
  b_ = U(`<a class="small" target="_blank" rel="noreferrer noopener"> <!></a>`),
  x_ = U(`<!> <!> <!>`, 1),
  S_ = U(
    `<section class="card client svelte-p5qotw"><div class="head svelte-p5qotw"><div class="title svelte-p5qotw"><h3 class="svelte-p5qotw"> </h3> <p class="muted small svelte-p5qotw"> </p></div> <!></div> <!></section>`,
  ),
  C_ = U(
    `<h2 class="section svelte-p5qotw"> </h2> <div class="stack svelte-p5qotw"></div>`,
    1,
  ),
  w_ = U(
    `<a class="button small" target="_blank" rel="noreferrer noopener"><!> </a>`,
  ),
  T_ = U(
    `<li class="svelte-p5qotw"><div class="title svelte-p5qotw"><strong> </strong> <span class="muted small"> </span></div> <div class="row wrap actions svelte-p5qotw"><!> <button type="button" class="small"> </button></div> <!></li>`,
  ),
  E_ = U(
    `<h2 class="section svelte-p5qotw"> </h2> <p class="muted small sub svelte-p5qotw"> </p> <ul class="card missing svelte-p5qotw"></ul>`,
    1,
  ),
  D_ = U(`<p class="muted small svelte-p5qotw"> </p>`),
  O_ = U(
    `<section class="card client svelte-p5qotw"><h3 class="svelte-p5qotw"> </h3> <!> <!></section>`,
  ),
  k_ = U(
    `<h2 class="section svelte-p5qotw"> </h2> <p class="muted small sub svelte-p5qotw"> </p> <div class="grid svelte-p5qotw"></div>`,
    1,
  ),
  A_ = U(`<!> <!> <!> <!>`, 1),
  j_ = U(
    `<div class="page-col"><div class="page-head"><h1> </h1> <p> </p></div> <!> <!> <!></div>`,
  );
function M_(e, t) {
  j(t, !0);
  let n = (e, t = d) => {
      var n = Kg(),
        r = I(n),
        i = z(r),
        a = R(i, !0),
        s = z(i, 2),
        c = I(s);
      {
        let e = N(() => (V(o) === `${t().id}:start` ? `check` : `copy`));
        X(c, {
          get name() {
            return V(e);
          },
          size: 12,
        });
      }
      var l = z(c, 1, !0);
      (A(s),
        A(n),
        B(
          (e, n) => {
            (G(r, `${e ?? ``} `), G(a, t().start), G(l, n));
          },
          [
            () => Z(`connect.done.start`),
            () =>
              V(o) === `${t().id}:start`
                ? Z(`action.copied`)
                : Z(`action.copy`),
          ],
        ),
        H(`click`, s, () => v(t().start, `${t().id}:start`)),
        W(e, n));
    },
    r = (e, t = d) => {
      var n = qg(),
        r = L(n),
        i = R(r, !0),
        a = z(r, 2),
        s = I(a),
        c = R(s, !0),
        l = z(s, 2),
        u = I(l);
      {
        let e = N(() => (V(o) === t().id ? `check` : `copy`));
        X(u, {
          get name() {
            return V(e);
          },
          size: 14,
        });
      }
      var f = z(u, 1, !0);
      (A(l),
        A(a),
        B(
          (e) => {
            (G(i, t().how), G(c, t().snippet), G(f, e));
          },
          [() => (V(o) === t().id ? Z(`action.copied`) : Z(`action.copy`))],
        ),
        H(`click`, l, () => v(t().snippet, t().id)),
        W(e, n));
    },
    i = P(null),
    a = P(``),
    o = P(``),
    s = P(null),
    c = P(pn({})),
    l = P(pn({})),
    u = N(() => !!V(i) && V(i).local && V(i).home),
    f = N(() => (V(i) ? V(i).clients.filter((e) => e.kind === `agent`) : [])),
    p = N(() =>
      V(u) ? V(f).filter((e) => e.installed !== !1 || e.state !== `off`) : V(f),
    ),
    m = N(() =>
      V(u) ? V(f).filter((e) => e.installed === !1 && e.state === `off`) : [],
    ),
    h = N(() => (V(i) ? V(i).clients.filter((e) => e.kind !== `agent`) : [])),
    g = P(null);
  async function _() {
    try {
      (F(i, await Nf.connections(), !0), F(a, ``));
    } catch (e) {
      F(
        a,
        e instanceof Jd && e.status === 404 ? Z(`connect.unavailable`) : qd(e),
        !0,
      );
    }
  }
  Oo(() => {
    (_(),
      Nf.serving().then(
        (e) => F(g, e, !0),
        () => {},
      ));
  });
  let v = rd((e, t) => F(o, t === `ok` ? e : ``, !0));
  async function y(e, t) {
    (F(s, { id: e.id, action: t }, !0), F(l, { ...V(l), [e.id]: `` }, !0));
    try {
      let n =
        t === `disconnect`
          ? { kind: `off`, r: await Nf.disconnect(e.id) }
          : { kind: `on`, r: await Nf.connect(e.id) };
      (F(c, { ...V(c), [e.id]: n }, !0), await _());
    } catch (t) {
      let n =
        t instanceof Jd && t.code === `local_only`
          ? Z(`error.localOnly`)
          : qd(t);
      F(l, { ...V(l), [e.id]: n }, !0);
    } finally {
      F(s, null);
    }
  }
  function b(e) {
    return e.state === `connected` && e.outdated
      ? { cls: `warn`, text: Z(`connect.state.outdated`) }
      : e.state === `connected`
        ? { cls: `ok`, text: Z(`connect.state.connected`) }
        : e.state === `changed`
          ? { cls: `info`, text: Z(`connect.state.changed`) }
          : { cls: ``, text: Z(`connect.state.off`) };
  }
  let x = (e, t) => V(s)?.id === e.id && V(s).action === t;
  var S = j_(),
    C = I(S),
    w = I(C),
    T = R(w, !0),
    E = R(z(w, 2), !0);
  A(C);
  var D = z(C, 2),
    ee = (e) => {
      var t = Xg(),
        n = L(t),
        r = I(n),
        i = R(r, !0),
        a = z(r, 2),
        s = R(a, !0),
        c = z(a, 2),
        l = I(c),
        d = R(l, !0),
        f = z(l, 2),
        p = R(f, !0),
        m = z(f, 2),
        h = I(m);
      {
        let e = N(() => (V(o) === `base` ? `check` : `copy`));
        X(h, {
          get name() {
            return V(e);
          },
          size: 14,
        });
      }
      var _ = z(h, 1, !0);
      (A(m), A(c));
      var y = z(c, 2);
      (q(
        y,
        21,
        () => V(g).apis,
        (e) => e.id,
        (e, t) => {
          var n = Jg(),
            r = I(n),
            i = R(r, !0),
            a = R(z(r, 2), !0);
          (A(n),
            B(() => {
              (G(i, V(t).label), G(a, V(t).path));
            }),
            W(e, n));
        },
      ),
        A(y));
      var b = z(y, 2),
        x = I(b),
        S = (e) => {
          var t = fa();
          (B(
            (e) => G(t, e),
            [
              () =>
                V(g).model
                  ? Z(`serving.model`, { model: V(g).model })
                  : Z(`serving.noModel`),
            ],
          ),
            W(e, t));
        };
      K(x, (e) => {
        V(u) || e(S);
      });
      var C = z(x);
      (A(b), A(n));
      var w = z(n, 2),
        T = (e) => {
          var t = Yg();
          (Gg(I(t), {}), A(t), W(e, t));
        };
      (K(w, (e) => {
        kh.present && e(T);
      }),
        B(
          (e, t, n, r, a, o) => {
            (G(i, e),
              G(s, t),
              G(d, n),
              G(p, V(g).base_url),
              G(_, r),
              Y(y, `aria-label`, a),
              G(C, ` ${o ?? ``}`));
          },
          [
            () => Z(`serving.title`),
            () => Z(`serving.lead`),
            () => Z(`serving.base`),
            () => (V(o) === `base` ? Z(`action.copied`) : Z(`action.copy`)),
            () => Z(`serving.speaks`),
            () => (V(g).key_required ? Z(`serving.key`) : ``),
          ],
        ),
        H(`click`, m, () => v(V(g).base_url, `base`)),
        W(e, t));
    };
  K(D, (e) => {
    V(g) && e(ee);
  });
  var O = z(D, 2),
    k = (e) => {
      var t = Zg(),
        n = I(t),
        r = z(n),
        i = R(r, !0);
      (A(t),
        B(
          (e) => {
            (G(n, `${V(a) ?? ``} `), G(i, e));
          },
          [() => Z(`action.retry`)],
        ),
        H(`click`, r, _),
        W(e, t));
    };
  K(O, (e) => {
    V(a) && e(k);
  });
  var te = z(O, 2),
    ne = (e) => {
      var t = $g();
      (q(
        t,
        20,
        () => [0, 1, 2],
        (e) => e,
        (e, t) => {
          W(e, Qg());
        },
      ),
        A(t),
        W(e, t));
    },
    re = (e) => {
      var t = e_(),
        n = I(t);
      X(n, { name: `plug`, size: 28 });
      var r = R(z(n), !0);
      (A(t), B((e) => G(r, e), [() => Z(`connect.none`)]), W(e, t));
    },
    ie = (e) => {
      var t = A_(),
        a = L(t),
        o = (e) => {
          var t = n_(),
            n = I(t);
          X(n, { name: `globe`, size: 20 });
          var r = z(n, 2),
            i = I(r),
            a = R(i, !0),
            o = z(i, 2),
            s = R(o, !0),
            c = z(o, 2),
            l = (e) => {
              var t = t_(),
                n = R(t, !0);
              (B((e) => G(n, e), [() => Z(`connect.remote.key`)]), W(e, t));
            };
          (K(c, (e) => {
            V(g)?.key_required && e(l);
          }),
            A(r),
            A(t),
            B(
              (e, t) => {
                (G(a, e), G(s, t));
              },
              [
                () => Z(`connect.remote.title`),
                () => Z(`connect.remote.body`, { origin: V(g)?.origin ?? `` }),
              ],
            ),
            W(e, t));
        },
        d = (e) => {
          var t = r_(),
            n = I(t);
          X(n, { name: `info`, size: 18 });
          var r = z(n, 1, !0);
          (A(t), B((e) => G(r, e), [() => Z(`connect.nohome`)]), W(e, t));
        },
        f = (e) => {
          var t = s_(),
            n = I(t),
            r = (e) => {
              var t = i_(),
                n = I(t);
              X(n, { name: `box`, size: 16 });
              var r = R(z(n), !0);
              (A(t),
                B(
                  (e) => G(r, e),
                  [
                    () =>
                      V(g).model
                        ? Z(`connect.model`, { model: V(g).model })
                        : Z(`connect.model.none`),
                  ],
                ),
                W(e, t));
            };
          K(n, (e) => {
            V(g) && e(r);
          });
          var a = z(n, 2),
            o = I(a);
          {
            let e = N(() => (V(i).network ? `globe` : `lock`));
            X(o, {
              get name() {
                return V(e);
              },
              size: 16,
            });
          }
          var s = z(o, 2),
            c = I(s),
            l = (e) => {
              var t = fa();
              (B((e) => G(t, e), [() => Z(`connect.network`)]), W(e, t));
            },
            u = (e) => {
              var t = fa();
              (B(
                (e) => G(t, e),
                [
                  () =>
                    Z(`connect.local.above`, { setting: Z(`network.title`) }),
                ],
              ),
                W(e, t));
            },
            d = (e) => {
              var t = a_(),
                n = L(t),
                r = z(n),
                i = R(r, !0);
              (De(),
                B(
                  (e, t, a) => {
                    (G(n, `${e ?? ``} `), Y(r, `href`, t), G(i, a));
                  },
                  [
                    () =>
                      Z(`connect.local.desktop`, {
                        setting: Z(`network.title`),
                      }),
                    () => Dm(`settings`),
                    () => Z(`nav.settings`),
                  ],
                ),
                W(e, t));
            },
            f = (e) => {
              var t = o_(),
                n = L(t),
                r = z(n);
              Y(
                r,
                `href`,
                `https://github.com/Helldez/BigMoeOnEdge/blob/main/docs/server-api.md#security-model`,
              );
              var i = R(r, !0);
              (B(
                (e, t) => {
                  (G(n, `${e ?? ``} `), G(i, t));
                },
                [() => Z(`connect.local`), () => Z(`connect.local.doc`)],
              ),
                W(e, t));
            };
          (K(c, (e) => {
            V(i).network
              ? e(l)
              : kh.present && V(g)
                ? e(u, 1)
                : kh.present
                  ? e(d, 2)
                  : e(f, -1);
          }),
            A(s),
            A(a),
            A(t),
            W(e, t));
        };
      K(a, (e) => {
        V(i).local ? (V(i).home ? e(f, -1) : e(d, 1)) : e(o);
      });
      var _ = z(a, 2),
        v = (e) => {
          var t = C_(),
            i = L(t),
            a = R(i, !0),
            o = z(i, 2);
          (q(
            o,
            21,
            () => V(p),
            (e) => e.id,
            (e, t) => {
              let i = N(() => b(V(t))),
                a = N(() => V(c)[V(t).id]);
              var o = S_(),
                d = I(o),
                f = I(d),
                p = I(f),
                m = R(p, !0),
                h = R(z(p, 2), !0);
              A(f);
              var g = z(f, 2),
                _ = (e) => {
                  var t = c_(),
                    n = I(t),
                    r = z(n, 1, !0);
                  (A(t),
                    B(() => {
                      (J(t, 1, `badge ${V(i).cls ?? ``}`, `svelte-p5qotw`),
                        J(n, 1, `dot ${V(i).cls ?? ``}`, `svelte-p5qotw`),
                        G(r, V(i).text));
                    }),
                    W(e, t));
                };
              (K(g, (e) => {
                V(u) && e(_);
              }),
                A(d));
              var v = z(d, 2),
                S = (e) => {
                  var i = y_(),
                    o = L(i),
                    c = (e) => {
                      var t = l_(),
                        n = R(t, !0);
                      (B((e) => G(n, e), [() => Z(`connect.outdated`)]),
                        W(e, t));
                    };
                  K(o, (e) => {
                    V(t).state === `connected` && V(t).outdated && e(c);
                  });
                  var u = z(o, 2),
                    d = (e) => {
                      var t = l_(),
                        n = R(t, !0);
                      (B((e) => G(n, e), [() => Z(`connect.changed.hint`)]),
                        W(e, t));
                    };
                  K(u, (e) => {
                    V(t).state === `changed` && e(d);
                  });
                  var f = z(u, 2),
                    p = I(f),
                    m = (e) => {
                      var n = u_(),
                        r = I(n);
                      X(r, { name: `plug`, size: 14 });
                      var i = z(r, 1, !0);
                      (A(n),
                        B(
                          (e) => {
                            ((n.disabled = !!V(s)), G(i, e));
                          },
                          [
                            () =>
                              x(V(t), `connect`)
                                ? Z(`connect.connecting`)
                                : Z(`connect.connect`),
                          ],
                        ),
                        H(`click`, n, () => y(V(t), `connect`)),
                        W(e, n));
                    },
                    h = (e) => {
                      var n = d_(),
                        r = L(n),
                        i = (e) => {
                          var n = u_(),
                            r = I(n);
                          X(r, { name: `refresh`, size: 14 });
                          var i = z(r, 1, !0);
                          (A(n),
                            B(
                              (e) => {
                                ((n.disabled = !!V(s)), G(i, e));
                              },
                              [
                                () =>
                                  x(V(t), `update`)
                                    ? Z(`connect.updating`)
                                    : Z(`connect.update`),
                              ],
                            ),
                            H(`click`, n, () => y(V(t), `update`)),
                            W(e, n));
                        };
                      K(r, (e) => {
                        V(t).outdated && e(i);
                      });
                      var a = z(r, 2),
                        o = R(a, !0);
                      (B(
                        (e) => {
                          ((a.disabled = !!V(s)), G(o, e));
                        },
                        [
                          () =>
                            x(V(t), `disconnect`)
                              ? Z(`connect.disconnecting`)
                              : Z(`connect.disconnect`),
                        ],
                      ),
                        H(`click`, a, () => y(V(t), `disconnect`)),
                        W(e, n));
                    };
                  (K(p, (e) => {
                    V(t).state === `off` ? e(m) : e(h, -1);
                  }),
                    A(f));
                  var g = z(f, 2),
                    _ = (e) => {
                      n(e, () => V(t));
                    };
                  K(g, (e) => {
                    V(t).state !== `off` &&
                      V(t).start &&
                      V(a)?.kind !== `on` &&
                      e(_);
                  });
                  var v = z(g, 2),
                    b = (e) => {
                      var n = f_(),
                        r = I(n);
                      X(r, { name: `key`, size: 14 });
                      var i = z(r, 1, !0);
                      (A(n),
                        B(
                          (e) => G(i, e),
                          [
                            () =>
                              Z(`connect.key.env`, {
                                env: V(t).key_env,
                                name: V(t).name,
                              }),
                          ],
                        ),
                        W(e, n));
                    };
                  K(v, (e) => {
                    V(t).key_env && e(b);
                  });
                  var S = z(v, 2),
                    C = (e) => {
                      var n = p_(),
                        r = I(n);
                      X(r, { name: `key`, size: 14 });
                      var i = z(r, 1, !0);
                      (A(n),
                        B(
                          (e) => G(i, e),
                          [() => Z(`connect.key.needs`, { name: V(t).name })],
                        ),
                        W(e, n));
                    };
                  K(S, (e) => {
                    V(t).needs_key && e(C);
                  });
                  var w = z(S, 2),
                    T = (e) => {
                      var r = h_(),
                        i = I(r),
                        o = I(i);
                      X(o, { name: `check`, size: 16 });
                      var s = z(o, 1, !0);
                      A(i);
                      var c = z(i, 2),
                        l = (e) => {
                          n(e, () => V(t));
                        };
                      K(c, (e) => {
                        V(t).start && e(l);
                      });
                      var u = z(c, 2);
                      (q(
                        u,
                        17,
                        () => V(a).r.files.filter((e) => e.backup),
                        (e) => e.path,
                        (e, t) => {
                          var n = m_(),
                            r = R(n, !0);
                          (B(
                            (e) => G(r, e),
                            [
                              () =>
                                Z(`connect.backup`, {
                                  file: V(t).backup ?? ``,
                                }),
                            ],
                          ),
                            W(e, n));
                        },
                      ),
                        q(
                          z(u, 2),
                          17,
                          () => V(a).r.skipped.filter((e) => e.why === `key`),
                          (e) => e.file + e.key,
                          (e, t) => {
                            var n = m_(),
                              r = R(n, !0);
                            (B(
                              (e) => G(r, e),
                              [
                                () =>
                                  Z(`connect.key.skipped`, { file: V(t).file }),
                              ],
                            ),
                              W(e, n));
                          },
                        ),
                        A(r),
                        B(
                          (e) => G(s, e),
                          [() => Z(`connect.done`, { name: V(t).name })],
                        ),
                        W(e, r));
                    },
                    E = (e) => {
                      var n = g_(),
                        r = I(n),
                        i = I(r);
                      X(i, { name: `check`, size: 16 });
                      var o = z(i, 1, !0);
                      (A(r),
                        q(
                          z(r, 2),
                          17,
                          () => V(a).r.kept,
                          (e) => e.file + e.key,
                          (e, t) => {
                            var n = m_(),
                              r = R(n, !0);
                            (B(
                              (e) => G(r, e),
                              [
                                () =>
                                  Z(`connect.kept`, {
                                    key: V(t).key,
                                    file: V(t).file,
                                  }),
                              ],
                            ),
                              W(e, n));
                          },
                        ),
                        A(n),
                        B(
                          (e) => G(o, e),
                          [() => Z(`connect.done.off`, { name: V(t).name })],
                        ),
                        W(e, n));
                    };
                  K(w, (e) => {
                    V(a)?.kind === `on`
                      ? e(T)
                      : V(a)?.kind === `off` && e(E, 1);
                  });
                  var D = z(w, 2),
                    ee = (e) => {
                      var n = __(),
                        r = R(n, !0);
                      (B(() => G(r, V(l)[V(t).id])), W(e, n));
                    };
                  K(D, (e) => {
                    V(l)[V(t).id] && e(ee);
                  });
                  var O = z(D, 2),
                    k = I(O),
                    te = R(k, !0),
                    ne = z(k, 2),
                    re = R(ne, !0),
                    ie = z(ne, 2);
                  (q(
                    ie,
                    20,
                    () => V(t).files,
                    (e) => e,
                    (e, t) => {
                      var n = v_(),
                        r = I(n);
                      X(r, { name: `file`, size: 14 });
                      var i = R(z(r), !0);
                      (A(n), B(() => G(i, t)), W(e, n));
                    },
                  ),
                    A(ie),
                    A(O));
                  var ae = z(O, 2),
                    oe = I(ae),
                    se = R(oe, !0),
                    ce = z(oe, 2);
                  (r(ce, () => V(t)),
                    A(ae),
                    B(
                      (e, t, n) => {
                        (G(te, e), G(re, t), G(se, n));
                      },
                      [
                        () => Z(`connect.what`),
                        () => Z(`connect.what.lead`, { name: V(t).name }),
                        () => Z(`connect.manual`),
                      ],
                    ),
                    W(e, i));
                },
                C = (e) => {
                  var n = x_(),
                    i = L(n);
                  r(i, () => V(t));
                  var a = z(i, 2),
                    o = (e) => {
                      var n = f_(),
                        r = I(n);
                      X(r, { name: `key`, size: 14 });
                      var i = z(r, 1, !0);
                      (A(n),
                        B(
                          (e) => G(i, e),
                          [
                            () =>
                              Z(`connect.key.remote`, {
                                env: V(t).key_env,
                                name: V(t).name,
                              }),
                          ],
                        ),
                        W(e, n));
                    };
                  K(a, (e) => {
                    V(t).key_env && e(o);
                  });
                  var s = z(a, 2),
                    c = (e) => {
                      var n = b_(),
                        r = I(n);
                      (X(z(r), { name: `external`, size: 12 }),
                        A(n),
                        B(
                          (e) => {
                            (Y(n, `href`, V(t).install), G(r, `${e ?? ``} `));
                          },
                          [() => Z(`connect.install`, { name: V(t).name })],
                        ),
                        W(e, n));
                    };
                  (K(s, (e) => {
                    V(t).install && e(c);
                  }),
                    W(e, n));
                };
              (K(v, (e) => {
                V(u) && V(t).writable ? e(S) : e(C, -1);
              }),
                A(o),
                B(() => {
                  (Y(o, `aria-labelledby`, `cl-${V(t).id ?? ``}`),
                    Y(p, `id`, `cl-${V(t).id ?? ``}`),
                    G(m, V(t).name),
                    G(h, V(t).about));
                }),
                W(e, o));
            },
          ),
            A(o),
            B((e) => G(a, e), [() => Z(`connect.agents`)]),
            W(e, t));
        };
      K(_, (e) => {
        V(p).length && e(v);
      });
      var S = z(_, 2),
        C = (e) => {
          var t = E_(),
            n = L(t),
            r = R(n, !0),
            i = z(n, 2),
            a = R(i, !0),
            o = z(i, 2);
          (q(
            o,
            21,
            () => V(m),
            (e) => e.id,
            (e, t) => {
              var n = T_(),
                r = I(n),
                i = I(r),
                a = R(i, !0),
                o = R(z(i, 2), !0);
              A(r);
              var c = z(r, 2),
                u = I(c),
                d = (e) => {
                  var n = w_(),
                    r = I(n);
                  X(r, { name: `external`, size: 12 });
                  var i = z(r, 1, !0);
                  (A(n),
                    B(
                      (e) => {
                        (Y(n, `href`, V(t).install), G(i, e));
                      },
                      [() => Z(`connect.install.short`)],
                    ),
                    W(e, n));
                };
              K(u, (e) => {
                V(t).install && e(d);
              });
              var f = z(u, 2),
                p = R(f, !0);
              A(c);
              var m = z(c, 2),
                h = (e) => {
                  var n = __(),
                    r = R(n, !0);
                  (B(() => G(r, V(l)[V(t).id])), W(e, n));
                };
              (K(m, (e) => {
                V(l)[V(t).id] && e(h);
              }),
                A(n),
                B(
                  (e) => {
                    (G(a, V(t).name),
                      G(o, V(t).about),
                      (f.disabled = !!V(s)),
                      G(p, e));
                  },
                  [
                    () =>
                      x(V(t), `connect`)
                        ? Z(`connect.connecting`)
                        : Z(`connect.connect`),
                  ],
                ),
                H(`click`, f, () => y(V(t), `connect`)),
                W(e, n));
            },
          ),
            A(o),
            B(
              (e, t) => {
                (G(r, e), G(a, t));
              },
              [
                () => Z(`connect.missing.title`),
                () => Z(`connect.missing.lead`),
              ],
            ),
            W(e, t));
        };
      K(S, (e) => {
        V(m).length && e(C);
      });
      var w = z(S, 2),
        T = (e) => {
          var t = k_(),
            n = L(t),
            i = R(n, !0),
            a = z(n, 2),
            o = R(a, !0),
            s = z(a, 2);
          (q(
            s,
            21,
            () => V(h),
            (e) => e.id,
            (e, t) => {
              var n = O_(),
                i = I(n),
                a = R(i, !0),
                o = z(i, 2),
                s = (e) => {
                  var n = D_(),
                    r = R(n, !0);
                  (B(() => G(r, V(t).about)), W(e, n));
                };
              K(o, (e) => {
                V(t).about && e(s);
              });
              var c = z(o, 2);
              (r(c, () => V(t)),
                A(n),
                B(() => {
                  (Y(n, `aria-labelledby`, `cl-${V(t).id ?? ``}`),
                    Y(i, `id`, `cl-${V(t).id ?? ``}`),
                    G(a, V(t).name));
                }),
                W(e, n));
            },
          ),
            A(s),
            B(
              (e, t) => {
                (G(i, e), G(o, t));
              },
              [() => Z(`connect.apps`), () => Z(`connect.apps.lead`)],
            ),
            W(e, t));
        };
      (K(w, (e) => {
        V(h).length && e(T);
      }),
        W(e, t));
    };
  (K(te, (e) => {
    V(i) === null && !V(a)
      ? e(ne)
      : V(i) && V(i).clients.length === 0
        ? e(re, 1)
        : V(i) && e(ie, 2);
  }),
    A(S),
    B(
      (e, t) => {
        (G(T, e), G(E, t));
      },
      [() => Z(`nav.connect`), () => Z(`connect.lead`)],
    ),
    W(e, S),
    M());
}
ea([`click`]);
var N_ = U(`<strong class="name svelte-19ynfaq"> </strong>`),
  P_ = U(
    `<div role="status" aria-live="polite"><!> <p class="said svelte-19ynfaq"><!> <span class="text svelte-19ynfaq"> </span></p></div>`,
  );
function F_(e, t) {
  j(t, !0);
  let n = N(() => Sm(Q.connected, Q.info?.state)),
    r = N(() => {
      let e = Q.info;
      return Q.connected
        ? e
          ? e.state === `planning`
            ? Z(`buddy.measuring`)
            : e.state === `loading`
              ? Z(`buddy.loading`)
              : e.state === `error`
                ? Z(`buddy.error`)
                : e.state === `empty`
                  ? Z(`buddy.noModel`)
                  : Z(`buddy.hello`)
          : Z(`buddy.waking`)
        : Z(`buddy.unreachable`);
    }),
    i = N(() =>
      Q.info?.state === `ready` && Q.info.model?.name
        ? Np(Q.info.model.name)
        : ``,
    );
  var a = P_(),
    o = I(a);
  hp(o, {
    get mood() {
      return V(n);
    },
    size: 40,
  });
  var s = z(o, 2),
    c = I(s),
    l = (e) => {
      var t = N_(),
        n = R(t, !0);
      (B(() => G(n, V(i))), W(e, t));
    };
  K(c, (e) => {
    V(i) && e(l);
  });
  var u = R(z(c, 2), !0);
  (A(s),
    A(a),
    B(() => {
      (J(a, 1, `buddy ${V(n) ?? ``}`, `svelte-19ynfaq`), G(u, V(r)));
    }),
    W(e, a),
    M());
}
var I_ = /^[+-]?\d+$/,
  L_ = /^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?$/;
function R_(e) {
  return e.trim().toLowerCase() === `auto`;
}
function z_(e, t) {
  return e.min !== void 0 && t < e.min
    ? { ok: !1, error: `must be at least ${e.min}` }
    : e.max !== void 0 && t > e.max
      ? { ok: !1, error: `must be at most ${e.max}` }
      : { ok: !0, value: t };
}
function B_(e, t) {
  if (e.type === `bool`) {
    if (typeof t == `boolean`) return { ok: !0, value: t };
    let e = t.trim().toLowerCase();
    return e === `true` || e === `1` || e === `on`
      ? { ok: !0, value: !0 }
      : e === `false` || e === `0` || e === `off`
        ? { ok: !0, value: !1 }
        : { ok: !1, error: `expected on or off` };
  }
  let n = String(t);
  if (e.type === `int` || e.type === `float`) {
    let t = n.trim();
    return e.accepts_auto && R_(t)
      ? { ok: !0, value: `auto` }
      : t === ``
        ? {
            ok: !1,
            error: e.accepts_auto
              ? `enter a number or "auto"`
              : `enter a number`,
          }
        : e.type === `int`
          ? I_.test(t)
            ? z_(e, parseInt(t, 10))
            : { ok: !1, error: `must be a whole number` }
          : L_.test(t)
            ? z_(e, parseFloat(t))
            : { ok: !1, error: `must be a number` };
  }
  return e.type === `choice` && !e.custom && e.choices && e.choices.length > 0
    ? e.choices.some((e) => e.value === n)
      ? { ok: !0, value: n }
      : { ok: !1, error: `not one of the choices` }
    : { ok: !0, value: n };
}
function V_(e) {
  return e == null ? `` : String(e);
}
function H_(e) {
  return e
    ? Array.isArray(e)
      ? e
      : Array.isArray(e.decisions)
        ? e.decisions
        : []
    : [];
}
function U_(e) {
  let t = new Map();
  for (let n of e) t.set(n.knob, n);
  return t;
}
function W_(e) {
  let t = { set: [], kept: [], notes: [] };
  for (let n of e) {
    let e = n.group ?? `set`;
    (e === `notes` ? t.notes : e === `kept` ? t.kept : t.set).push(n);
  }
  return t;
}
function G_(e) {
  return e.label || e.knob;
}
function K_(e) {
  return e.status === `refused` || e.status === `unusable`
    ? `err`
    : e.status === `used`
      ? `ok`
      : ``;
}
function q_(e) {
  return !Number.isFinite(e) || e <= 0
    ? `-`
    : e >= 0.1
      ? e.toFixed(1)
      : e.toPrecision(2);
}
function J_(e, t) {
  let n = e?.s_per_token ?? 0,
    r = t?.s_per_token ?? 0;
  return {
    predictedTokS: n > 0 ? 1 / n : null,
    measuredTokS: r > 0 ? 1 / r : null,
    predictedHitPct: e?.cache_hit_pct ?? null,
    measuredHitPct: t && t.cache_hit_pct >= 0 ? t.cache_hit_pct : null,
  };
}
function Y_(e, t) {
  if (t === void 0 || t === ``) return Z(`plan.applied.unset`);
  let n = e ? Wp(e, t) : void 0,
    r = e?.choices?.find((e) => e.value === String(t))?.label,
    i =
      n ??
      r ??
      (typeof t == `boolean`
        ? Z(t ? `plan.applied.on` : `plan.applied.off`)
        : V_(t));
  return e?.unit && typeof t == `number` && !n ? `${i} ${e.unit}` : i;
}
function X_(e, t, n) {
  let r = [],
    i = new Set(n.map((e) => e.key)),
    a = [...n.map((e) => e.key), ...Object.keys(t).filter((e) => !i.has(e))];
  for (let i of a) {
    if (!(i in t) || Up(e[i], t[i])) continue;
    let a = n.find((e) => e.key === i);
    r.push({
      key: i,
      label: a?.label || i,
      from: Y_(a, e[i]),
      to: Y_(a, t[i]),
    });
  }
  return r;
}
function Z_(e, t) {
  let n = e.length ? Uf(e) : `(no arguments: the plan declines streaming)`;
  return t.trim() ? `${n}\n\n${t.trim()}\n` : `${n}\n`;
}
var Q_ = U(`<span class="dp" aria-hidden="true"></span>`),
  $_ = U(`<!><span aria-hidden="true"> </span>`, 1),
  e1 = U(`<span class="readout figure" role="img"></span>`);
function t1(e, t) {
  j(t, !0);
  let n = N(() => t.value.split(`.`));
  var r = e1();
  let i;
  (q(
    r,
    21,
    () => V(n),
    Na,
    (e, t, n) => {
      var r = $_(),
        i = L(r),
        a = (e) => {
          W(e, Q_());
        };
      K(i, (e) => {
        n > 0 && e(a);
      });
      var o = R(z(i), !0);
      (B(() => G(o, V(t))), W(e, r));
    },
  ),
    A(r),
    B(() => {
      (Y(r, `aria-label`, t.value),
        (i = Xa(r, ``, i, { "--readout-size": t.size })));
    }),
    W(e, r),
    M());
}
var n1 = U(`<img loading="lazy" class="svelte-16nzsvf"/>`),
  r1 = U(`<span class="drawn svelte-16nzsvf" role="img"></span>`),
  i1 = U(`<span class="drawn svelte-16nzsvf" aria-hidden="true"></span>`);
function a1(e, t) {
  j(t, !0);
  let n = Do(t, `decorative`, 3, !1),
    r = P(!1),
    i = N(() => (n() ? `` : (t.picture.alt ?? t.alt)));
  var a = pa(),
    o = L(a),
    s = (e) => {
      var a = pa(),
        o = L(a),
        s = (e) => {
          var n = n1();
          (B(() => {
            (Y(n, `src`, t.picture.src), Y(n, `alt`, V(i)));
          }),
            $i(`error`, n, () => F(r, !0)),
            Zi(n),
            W(e, n));
        },
        c = (e) => {
          var n = r1();
          let r;
          (B(
            (e) => {
              (Y(n, `aria-label`, V(i)), (r = Xa(n, ``, r, { "--pic": e })));
            },
            [() => `url('${Mm(t.picture.src) ?? ``}')`],
          ),
            W(e, n));
        },
        l = (e) => {
          var n = i1();
          let r;
          (B(
            (e) => (r = Xa(n, ``, r, { "--pic": e })),
            [() => `url('${Mm(t.picture.src) ?? ``}')`],
          ),
            W(e, n));
        };
      (K(o, (e) => {
        t.picture.credit ? e(s) : n() ? e(l, -1) : e(c, 1);
      }),
        W(e, a));
    };
  (K(o, (e) => {
    V(r) || e(s);
  }),
    W(e, a),
    M());
}
var o1 = (e, t = d) => {
    var n = l1(),
      r = I(n);
    let i;
    var a = I(r),
      o = (e) => {
        var n = s1();
        (a1(I(n), {
          get picture() {
            return t().picture;
          },
          alt: ``,
          decorative: !0,
        }),
          A(n),
          W(e, n));
      };
    (K(a, (e) => {
      t().picture && e(o);
    }),
      A(r));
    var s = z(r, 2),
      c = I(s),
      l = R(z(I(c)), !0);
    A(c);
    var u = z(c, 2),
      f = (e) => {
        var n = c1(),
          r = R(n, !0);
        (B(() => G(r, t().fact)), W(e, n));
      };
    (K(u, (e) => {
      t().fact && e(f);
    }),
      A(s),
      A(n),
      B(() => {
        (J(n, 1, `part ${t().role ?? ``}`, `svelte-y078q5`),
          (i = J(r, 1, `pic svelte-y078q5`, null, i, {
            drawing: !t().picture?.credit,
          })),
          G(l, t().name));
      }),
      W(e, n));
  },
  s1 = U(`<span class="art svelte-y078q5"><!></span>`),
  c1 = U(`<span class="fact figure svelte-y078q5"> </span>`),
  l1 = U(
    `<span><span><!></span> <span class="words svelte-y078q5"><span class="name svelte-y078q5"><span class="role-key" aria-hidden="true"></span><span class="nm svelte-y078q5"> </span></span> <!></span></span>`,
  ),
  u1 = da(`<path class="memory svelte-y078q5"></path>`),
  d1 = U(
    `<span class="wire svelte-y078q5" aria-hidden="true"><svg viewBox="0 0 100 100" preserveAspectRatio="none" class="svelte-y078q5"></svg></span> <span class="cell devices svelte-y078q5"></span>`,
    1,
  ),
  f1 = da(
    `<path class="casing svelte-y078q5"></path><path class="compute svelte-y078q5"></path>`,
    1,
  ),
  p1 = U(
    `<span class="wire svelte-y078q5" aria-hidden="true"><svg viewBox="0 0 100 100" preserveAspectRatio="none" class="svelte-y078q5"></svg></span> <span class="result svelte-y078q5"><!> <span class="said svelte-y078q5"> </span></span>`,
    1,
  ),
  m1 = U(
    `<div class="frame svelte-y078q5"><a class="strip mat svelte-y078q5"><span class="cell svelte-y078q5"><!></span> <span class="wire svelte-y078q5" aria-hidden="true"><svg viewBox="0 0 100 100" preserveAspectRatio="none" class="svelte-y078q5"><path class="storage svelte-y078q5" d="M0 50 H100"></path></svg></span> <span class="cell svelte-y078q5"><!></span> <!> <!></a></div>`,
  );
function h1(e, t) {
  j(t, !0);
  let n = N(() => t.plan.host),
    r = N(() => rm(t.plan)),
    i = N(() => ({
      key: `storage`,
      role: `storage`,
      name: Z(`machine.storage`),
      fact:
        V(n).storage_mibs > 0
          ? Z(`strip.storage`, { rate: zf(V(n).storage_mibs) })
          : ``,
      picture: V(n).storage_picture,
    })),
    a = N(() => ({
      key: `memory`,
      role: `memory`,
      name: Z(`machine.memory.name`, { size: Ff(V(n).memory_total) }),
      fact: V(r) > 0 ? Z(`strip.memory`, { held: Ff(V(r)) }) : ``,
      picture: V(n).memory_picture,
    })),
    o = N(() =>
      im(t.plan, `used`).flatMap((e) =>
        e.device
          ? [
              {
                key: e.key,
                role: `compute`,
                name: s(e.device.description || e.device.name),
                fact: am(e.device),
                picture: e.picture,
              },
            ]
          : [],
      ),
    ),
    s = (e) => e.replace(/\s+(?:\d+-Core\s+)?Processor$/i, ``).trim() || e,
    c = N(() => J_(t.plan.predicted, t.plan.measured).measuredTokS),
    l = N(() => Math.max(1, V(o).length)),
    u = N(() => V(l) * 160 + (V(l) - 1) * 12 - 76),
    d = N(() =>
      Array.from({ length: V(l) }, (e, t) => ((t * 172 + 42) / V(u)) * 100),
    );
  var f = m1(),
    p = I(f);
  Xa(p, ``, {}, { "--pic-h": `84px`, "--words-h": `76px`, "--gap": `12px` });
  var m = I(p);
  (o1(I(m), () => V(i)), A(m));
  var h = z(m, 4);
  (o1(I(h), () => V(a)), A(h));
  var g = z(h, 2),
    _ = (e) => {
      var t = d1(),
        n = L(t),
        r = I(n);
      (q(
        r,
        21,
        () => V(d),
        Na,
        (e, t) => {
          var n = u1();
          (B(() =>
            Y(n, `d`, `M0 50 C50 50 50 ${V(t) ?? ``} 100 ${V(t) ?? ``}`),
          ),
            W(e, n));
        },
      ),
        A(r),
        A(n));
      var i = z(n, 2);
      (q(
        i,
        21,
        () => V(o),
        (e) => e.key,
        (e, t) => {
          o1(e, () => V(t));
        },
      ),
        A(i),
        W(e, t));
    };
  K(g, (e) => {
    V(o).length && e(_);
  });
  var v = z(g, 2),
    y = (e) => {
      var t = p1(),
        n = L(t),
        r = I(n);
      (q(
        r,
        21,
        () => V(d),
        Na,
        (e, t) => {
          var n = f1(),
            r = L(n),
            i = z(r);
          (B(() => {
            (Y(r, `d`, `M0 ${V(t) ?? ``} C50 ${V(t) ?? ``} 50 50 100 50`),
              Y(i, `d`, `M0 ${V(t) ?? ``} C50 ${V(t) ?? ``} 50 50 100 50`));
          }),
            W(e, n));
        },
      ),
        A(r),
        A(n));
      var i = z(n, 2),
        a = I(i);
      {
        let e = N(() => q_(V(c)));
        t1(a, {
          get value() {
            return V(e);
          },
          size: `4rem`,
        });
      }
      var o = R(z(a, 2), !0);
      (A(i), B((e) => G(o, e), [() => Z(`machine.result.measured`)]), W(e, t));
    };
  (K(v, (e) => {
    V(c) !== null && e(y);
  }),
    A(p),
    A(f),
    B(
      (e, t) => {
        (Y(p, `href`, e), Y(p, `aria-label`, t));
      },
      [() => Dm(`plan`), () => Z(`conversation.machine`)],
    ),
    W(e, f),
    M());
}
var g1 = U(`<span class="chev svelte-1qo109d"><!></span>`),
  _1 = U(`<span class="desc svelte-1qo109d"> </span>`),
  v1 = U(
    `<button type="button"><span class="check svelte-1qo109d"><!></span> <span class="words svelte-1qo109d"><span class="label svelte-1qo109d"> </span> <!></span></button>`,
  ),
  y1 = U(`<div class="menu-foot svelte-1qo109d"><!></div>`),
  b1 = U(`<div role="menu"><!> <!></div>`),
  x1 = U(
    `<div class="menu-root svelte-1qo109d"><button type="button" class="chip svelte-1qo109d" aria-haspopup="menu"><!> <!></button> <!></div>`,
  );
function S1(e, t) {
  j(t, !0);
  let n = Do(t, `value`, 3, ``),
    r = Do(t, `up`, 3, !0),
    i = Do(t, `switches`, 3, !1),
    a = Do(t, `chevron`, 3, !0),
    o = P(!1),
    s = P(void 0),
    c = P(void 0),
    l = `menu-${Math.random().toString(36).slice(2, 8)}`;
  function u(e = !0) {
    (F(o, !1), e && V(c)?.focus());
  }
  function d(e) {
    (t.onselect(e), u());
  }
  function f(e) {
    let t = [
      ...(V(s)?.querySelectorAll(`.item:not(:disabled), .menu-foot button`) ??
        []),
    ];
    t.length !== 0 &&
      t[(t.indexOf(document.activeElement) + e + t.length) % t.length].focus();
  }
  function p(e) {
    V(o) &&
      (e.key === `Escape`
        ? (e.preventDefault(), u())
        : e.key === `ArrowDown`
          ? (e.preventDefault(), f(1))
          : e.key === `ArrowUp` && (e.preventDefault(), f(-1)));
  }
  pr(() => {
    if (!V(o)) return;
    let e = (e) => {
      V(s) && !V(s).contains(e.target) && u(!1);
    };
    return (
      document.addEventListener(`pointerdown`, e),
      queueMicrotask(() => f(1)),
      () => document.removeEventListener(`pointerdown`, e)
    );
  });
  var m = x1(),
    h = I(m),
    g = I(h);
  qa(g, () => t.trigger);
  var _ = z(g, 2),
    v = (e) => {
      var t = g1();
      (X(I(t), { name: `chevronDown`, size: 14 }), A(t), W(e, t));
    };
  (K(_, (e) => {
    a() && e(v);
  }),
    A(h),
    bo(
      h,
      (e) => F(c, e),
      () => V(c),
    ));
  var y = z(h, 2),
    b = (e) => {
      var a = b1();
      let o;
      var s = I(a);
      q(
        s,
        17,
        () => t.items,
        (e) => e.value,
        (e, t) => {
          let r = N(() => (i() ? !!V(t).on : V(t).value === n()));
          var a = v1(),
            o = I(a),
            s = I(o),
            c = (e) => {
              X(e, { name: `check`, size: 16 });
            };
          (K(s, (e) => {
            V(r) && e(c);
          }),
            A(o));
          var l = z(o, 2),
            u = I(l),
            f = R(u, !0),
            p = z(u, 2),
            m = (e) => {
              var n = _1(),
                r = R(n, !0);
              (B(() => G(r, V(t).description)), W(e, n));
            };
          (K(p, (e) => {
            V(t).description && e(m);
          }),
            A(l),
            A(a),
            B(() => {
              (Y(a, `role`, i() ? `menuitemcheckbox` : `menuitemradio`),
                Y(a, `aria-checked`, V(r)),
                J(a, 1, `item ${V(t).tone ?? `` ?? ``}`, `svelte-1qo109d`),
                (a.disabled = V(t).disabled),
                G(f, V(t).label));
            }),
            H(`click`, a, () => d(V(t).value)),
            W(e, a));
        },
      );
      var c = z(s, 2),
        f = (e) => {
          var n = y1();
          (qa(
            I(n),
            () => t.footer,
            () => () => u(!1),
          ),
            A(n),
            W(e, n));
        };
      (K(c, (e) => {
        t.footer && e(f);
      }),
        A(a),
        B(() => {
          ((o = J(a, 1, `pop svelte-1qo109d`, null, o, { up: r() })),
            Y(a, `id`, l),
            Y(a, `aria-label`, t.label));
        }),
        W(e, a));
    };
  (K(y, (e) => {
    V(o) && e(b);
  }),
    A(m),
    bo(
      m,
      (e) => F(s, e),
      () => V(s),
    ),
    B(() => {
      (Y(h, `aria-expanded`, V(o)),
        Y(h, `aria-controls`, l),
        Y(h, `title`, t.label));
    }),
    H(`keydown`, m, p),
    H(`click`, h, () => F(o, !V(o))),
    W(e, m),
    M());
}
ea([`keydown`, `click`]);
var C1 = U(`<!><span class="chip-text squeeze"> </span>`, 1);
function w1(e, t) {
  j(t, !0);
  let n = N(() => $.caps.agents),
    r = N(() => $.items.length > 0),
    i = N(() =>
      V(n).map((e) => ({
        value: e.id,
        label: e.id === `builtin` ? Z(`agent.builtin`) : e.name,
        description: e.available
          ? e.id === `builtin`
            ? Z(`agent.builtin.desc`)
            : Z(`agent.external.desc`)
          : Z(`agent.missing`, { programs: (e.missing ?? []).join(`, `) }),
        tone: e.available ? `` : `err`,
      })),
    );
  function a(e) {
    let t = V(n).find((t) => t.id === e);
    t && t.available && !V(r) && $.setAgent(e);
  }
  var o = pa(),
    s = L(o),
    c = (e) => {
      {
        let n = (e) => {
            var n = C1(),
              r = L(n);
            X(r, { name: `spark`, size: 15 });
            var i = R(z(r), !0);
            (B(() => G(i, t.label)), W(e, n));
          },
          r = N(() => Z(`agent.label`));
        S1(e, {
          get items() {
            return V(i);
          },
          get value() {
            return $.agentId;
          },
          get label() {
            return V(r);
          },
          onselect: a,
          trigger: n,
          $$slots: { trigger: !0 },
        });
      }
    };
  (K(s, (e) => {
    V(n).length > 1 && !V(r) && e(c);
  }),
    W(e, o),
    M());
}
var T1 = U(
    `<li class="svelte-1hygy3e"><img alt="" class="svelte-1hygy3e"/> <button type="button" class="ghost icon small remove svelte-1hygy3e"><!></button></li>`,
  ),
  E1 = U(`<ul class="attachments svelte-1hygy3e"></ul>`),
  D1 = U(`<p class="err small svelte-1hygy3e" role="alert"> </p>`),
  O1 = U(
    `<input type="file" accept="image/*" multiple="" hidden=""/> <!> <!>`,
    1,
  );
function k1(e, t) {
  j(t, !0);
  let n = Do(t, `images`, 31, () => pn([])),
    r = P(``),
    i = P(void 0);
  function a() {
    V(i)?.click();
  }
  function o(e) {
    F(r, ``);
    let i = (e) => {
      V(r) || F(r, e, !0);
    };
    for (let r of e) {
      if (!r.type.startsWith(`image/`)) {
        i(Z(`composer.image.notImage`));
        continue;
      }
      if (r.size > t.limits.max_bytes) {
        i(
          Z(`composer.image.tooLarge`, {
            mb: String(Math.floor(t.limits.max_bytes / 1048576)),
          }),
        );
        continue;
      }
      if (n().length >= t.limits.max_images) {
        i(Z(`composer.image.max`, { n: String(t.limits.max_images) }));
        break;
      }
      let e = new FileReader();
      ((e.onload = () => {
        typeof e.result == `string` &&
          n().length < t.limits.max_images &&
          n([...n(), e.result]);
      }),
        e.readAsDataURL(r));
    }
  }
  function s(e) {
    let t = e.currentTarget;
    (t.files && o(t.files), (t.value = ``));
  }
  function c(e) {
    n(n().filter((t, n) => n !== e));
  }
  var l = { pick: a, add: o },
    u = O1(),
    d = L(u);
  bo(
    d,
    (e) => F(i, e),
    () => V(i),
  );
  var f = z(d, 2),
    p = (e) => {
      var t = E1();
      (q(
        t,
        23,
        n,
        (e, t) => e + t,
        (e, t, n) => {
          var r = T1(),
            i = I(r),
            a = z(i, 2);
          (X(I(a), { name: `close`, size: 13 }),
            A(a),
            A(r),
            B(
              (e, n) => {
                (Y(i, `src`, V(t)), Y(a, `aria-label`, e), Y(a, `title`, n));
              },
              [
                () => Z(`composer.image.remove`),
                () => Z(`composer.image.remove`),
              ],
            ),
            H(`click`, a, () => c(V(n))),
            W(e, r));
        },
      ),
        A(t),
        B((e) => Y(t, `aria-label`, e), [() => Z(`composer.image`)]),
        W(e, t));
    };
  K(f, (e) => {
    n().length && e(p);
  });
  var m = z(f, 2),
    h = (e) => {
      var t = D1(),
        n = R(t, !0);
      (B(() => G(n, V(r))), W(e, t));
    };
  return (
    K(m, (e) => {
      V(r) && e(h);
    }),
    H(`change`, d, s),
    W(e, u),
    M(l)
  );
}
ea([`change`, `click`]);
var A1 = U(`<!><span class="chip-text squeeze"> </span>`, 1),
  j1 = U(`<button type="button"><!> </button>`);
function M1(e, t) {
  j(t, !0);
  let n = N(() => $.workspaces.find((e) => e.id === $.workspace) ?? null),
    r = N(() => [
      {
        value: ``,
        label: Z(`workspace.none`),
        description: Z(`workspace.none.desc`),
      },
      ...$.workspaces.map((e) => ({
        value: e.id,
        label: e.name,
        description: e.path,
      })),
    ]);
  async function i(e) {
    if ((e(), !hh())) {
      t.ontype();
      return;
    }
    let n = await _h.pickFolder();
    if (n) {
      let e = await $.addWorkspace(n);
      e && $.setWorkspace(e.id);
    }
  }
  {
    let t = (e) => {
        var t = A1(),
          r = L(t);
        X(r, { name: `folder`, size: 15 });
        var i = R(z(r), !0);
        (B(
          (e) => G(i, e),
          [() => (V(n) ? V(n).name : Z(`workspace.none.short`))],
        ),
          W(e, t));
      },
      a = (e, t = d) => {
        var n = j1(),
          r = I(n);
        X(r, { name: `plus`, size: 15 });
        var a = z(r, 1, !0);
        (A(n),
          B((e) => G(a, e), [() => Z(`workspace.add`)]),
          H(`click`, n, () => i(t())),
          W(e, n));
      },
      o = N(() => $.workspace ?? ``),
      s = N(() => Z(`workspace.label`));
    S1(e, {
      get items() {
        return V(r);
      },
      get value() {
        return V(o);
      },
      get label() {
        return V(s);
      },
      onselect: (e) => $.setWorkspace(e || null),
      trigger: t,
      footer: a,
      $$slots: { trigger: !0, footer: !0 },
    });
  }
  M();
}
ea([`click`]);
var N1 = U(`<footer class="svelte-1kwbck4"><!></footer>`),
  P1 = U(
    `<div class="box svelte-1kwbck4"><header class="svelte-1kwbck4"><h2 id="dialog-title" class="svelte-1kwbck4"> </h2> <button type="button" class="ghost icon"><!></button></header> <div class="content svelte-1kwbck4"><!></div> <!></div>`,
  ),
  F1 = U(`<dialog aria-labelledby="dialog-title"><!></dialog>`);
function I1(e, t) {
  j(t, !0);
  let n = Do(t, `open`, 15, !1),
    r = Do(t, `wide`, 3, !1),
    i = Do(t, `onclose`, 3, () => {}),
    a = P(void 0);
  pr(() => {
    V(a) &&
      (n() && !V(a).open
        ? V(a).showModal()
        : !n() && V(a).open && V(a).close());
  });
  var o = F1();
  let s;
  var c = I(o),
    l = (e) => {
      var r = P1(),
        i = I(r),
        a = I(i),
        o = R(a, !0),
        s = z(a, 2);
      (X(I(s), { name: `close` }), A(s), A(i));
      var c = z(i, 2);
      (qa(I(c), () => t.children), A(c));
      var l = z(c, 2),
        u = (e) => {
          var n = N1();
          (qa(I(n), () => t.actions), A(n), W(e, n));
        };
      (K(l, (e) => {
        t.actions && e(u);
      }),
        A(r),
        B(
          (e) => {
            (G(o, t.title), Y(s, `aria-label`, e));
          },
          [() => Z(`action.close`)],
        ),
        H(`click`, s, () => n(!1)),
        W(e, r));
    };
  (K(c, (e) => {
    n() && e(l);
  }),
    A(o),
    bo(
      o,
      (e) => F(a, e),
      () => V(a),
    ),
    B(() => (s = J(o, 1, `svelte-1kwbck4`, null, s, { wide: r() }))),
    $i(`close`, o, () => {
      (n(!1), i()());
    }),
    H(`click`, o, (e) => {
      e.target === V(a) && n(!1);
    }),
    W(e, o),
    M());
}
ea([`click`]);
var L1 = U(
    `<button type="button"> </button> <button type="submit" form="path-form" class="primary"> </button>`,
    1,
  ),
  R1 = U(`<p class="err small svelte-1j3opu1" role="alert"> </p>`),
  z1 = U(
    `<form id="path-form"><p class="muted"> </p> <label for="ws-path" class="svelte-1j3opu1"> </label> <input id="ws-path" type="text" class="wide svelte-1j3opu1" autocomplete="off" spellcheck="false"/> <!></form>`,
  );
function B1(e, t) {
  j(t, !0);
  let n = Do(t, `open`, 15, !1),
    r = P(``),
    i = P(``);
  hr(() => {
    n() && (F(r, ``), F(i, ``));
  });
  async function a(e) {
    if ((e.preventDefault(), !V(r).trim())) return;
    let t = await $.addWorkspace(V(r).trim());
    t
      ? (n(!1), $.setWorkspace(t.id))
      : (F(i, $.actionError, !0), $.clearError());
  }
  {
    let t = (e) => {
        var t = L1(),
          i = L(t),
          a = R(i, !0),
          o = z(i, 2),
          s = R(o, !0);
        (B(
          (e, t, n) => {
            (G(a, e), (o.disabled = t), G(s, n));
          },
          [
            () => Z(`action.cancel`),
            () => !V(r).trim(),
            () => Z(`workspace.add.confirm`),
          ],
        ),
          H(`click`, i, () => n(!1)),
          W(e, t));
      },
      o = N(() => Z(`workspace.add`));
    I1(e, {
      get title() {
        return V(o);
      },
      get open() {
        return n();
      },
      set open(e) {
        n(e);
      },
      actions: t,
      children: (e, t) => {
        var n = z1(),
          o = I(n),
          s = R(o, !0),
          c = z(o, 2),
          l = R(c, !0),
          u = z(c, 2);
        co(u);
        var d = z(u, 2),
          f = (e) => {
            var t = R1(),
              n = R(t, !0);
            (B(() => G(n, V(i))), W(e, t));
          };
        (K(d, (e) => {
          V(i) && e(f);
        }),
          A(n),
          B(
            (e, t, n) => {
              (G(s, e), G(l, t), Y(u, `placeholder`, n));
            },
            [
              () => Z(`workspace.path.help`),
              () => Z(`workspace.path`),
              () => Z(`workspace.path.example`),
            ],
          ),
          $i(`submit`, n, a),
          ho(
            u,
            () => V(r),
            (e) => F(r, e),
          ),
          W(e, n));
      },
      $$slots: { actions: !0, default: !0 },
    });
  }
  M();
}
ea([`click`]);
function V1(e, t) {
  let n = () => {
    ((e.style.height = `auto`),
      (e.style.height = `${Math.min(e.scrollHeight, window.innerHeight / 3)}px`));
  };
  return (
    n(),
    window.addEventListener(`resize`, n),
    {
      update: () => void Li().then(n),
      destroy: () => window.removeEventListener(`resize`, n),
    }
  );
}
var H1 = U(`<p class="full-warning svelte-3fwrex"><!> </p>`),
  U1 = U(
    `<label class="visually-hidden" for="composer-options"> </label> <textarea id="composer-options" class="options svelte-3fwrex" rows="3"></textarea>`,
    1,
  ),
  W1 = U(`<!><span class="chip-text squeeze"> </span>`, 1),
  G1 = U(`<!> <!>`, 1),
  K1 = U(`<!><span class="chip-text"> </span>`, 1),
  q1 = U(`<span class="route svelte-3fwrex"><!></span>`),
  J1 = U(`<!><span class="visually-hidden"> </span>`, 1),
  Y1 = U(`<span class="state svelte-3fwrex"> </span>`),
  X1 = U(`<!> <!> <!>`, 1),
  Z1 = U(
    `<button type="button" class="stop svelte-3fwrex"><!><span class="stop-text svelte-3fwrex"> </span></button>`,
  ),
  Q1 = U(
    `<button type="submit" class="primary send icon svelte-3fwrex"><!></button>`,
  ),
  $1 = U(`<p class="hint muted small svelte-3fwrex"> </p>`),
  e0 = U(`<p class="hint muted small svelte-3fwrex"> <a> </a></p>`),
  t0 = U(
    `<form class="composer svelte-3fwrex"><!> <div><label class="visually-hidden" for="composer-text"> </label> <textarea id="composer-text" rows="1" class="svelte-3fwrex"></textarea> <!> <!> <div class="bar svelte-3fwrex"><!> <!> <!> <!> <span class="spacer svelte-3fwrex"></span> <!></div></div> <!> <!></form> <!>`,
    1,
  );
function n0(e, t) {
  j(t, !0);
  let n = P(``),
    r = P(``),
    i = P(pn([])),
    a = P(void 0),
    o = P(!1),
    s = P(null),
    c = P(void 0),
    l = P(!1),
    u = N(() => $.caps.agents.find((e) => e.id === $.agentId) ?? null),
    d = N(() => $.agentId !== lf),
    f = N(() =>
      V(u)
        ? V(u).id === `builtin`
          ? Z(`agent.builtin`)
          : V(u).name
        : Z(`agent.builtin`),
    ),
    p = N(() => V(d) && !$.workspace),
    m = N(() => $.route === `local`),
    h = N(() => Q.info?.model ?? null),
    g = N(() => V(m) && !!V(h) && V(h).think_ctl !== `none`),
    _ = N(() => V(m) && !!V(h) && !!V(h).vision && !V(o)),
    v = N(() => Q.config?.values?.think !== !1),
    y = N(() => V(s) ?? V(v)),
    b = N(() => Q.ready),
    x = N(() =>
      !V(h) || !V(b)
        ? Z(`composer.image.noModel`)
        : V(h).vision
          ? V(o)
            ? Z(`composer.image.choose`)
            : ``
          : Z(`composer.image.noVision`),
    ),
    S = N(() => !V(d) && V(m) && !V(b)),
    C = N(() => [
      ...(V(g)
        ? [
            {
              value: `think`,
              label: Z(`composer.think`),
              description: Z(`composer.think.hint`),
              on: V(y),
            },
          ]
        : []),
      ...(V(m)
        ? [
            {
              value: `image`,
              label: Z(`composer.image.add`),
              description: V(_) ? Z(`composer.image.hint`) : V(x),
              disabled: !V(_),
            },
          ]
        : []),
      ...(V(m) && V(b)
        ? [
            {
              value: `choose`,
              label: Z(`choose.toggle`),
              description: Z(`choose.hint`),
              on: V(o),
            },
          ]
        : []),
    ]);
  function w(e) {
    e === `think`
      ? F(s, !V(y))
      : e === `image`
        ? V(a)?.pick()
        : e === `choose` && F(o, !V(o));
  }
  let T = P(!1);
  pr(() => {
    let e = matchMedia(fp);
    F(T, e.matches, !0);
    let t = () => F(T, e.matches, !0);
    return (
      e.addEventListener(`change`, t),
      () => e.removeEventListener(`change`, t)
    );
  });
  let E = N(
    () =>
      !V(S) &&
      !V(p) &&
      !$.sending &&
      !$.running &&
      (V(n).trim() !== `` || (V(i).length > 0 && !V(o))) &&
      (!V(o) || V(r).trim() !== ``),
  );
  function D(e) {
    if (!V(_) || !e.clipboardData) return;
    let t = Array.from(e.clipboardData.items)
      .filter((e) => e.kind === `file` && e.type.startsWith(`image/`))
      .map((e) => e.getAsFile())
      .filter((e) => !!e);
    t.length && (e.preventDefault(), V(a)?.add(t));
  }
  let ee = N(() =>
      af.map((e) => ({
        value: e,
        label: Z(`mode.${e}`),
        description: Z(`mode.${e}.desc`),
        tone: e === `full` ? `warn` : ``,
      })),
    ),
    O = N(() => [
      {
        value: `local`,
        label: V(h) ? Np(V(h).name) : Z(`route.local`),
        description: V(h) ? Z(`route.local.desc`) : Z(`route.local.none`),
      },
      ...$.providers.flatMap((e) =>
        e.models.map((t) => ({
          value: `${e.id}/${t}`,
          label: t,
          description: Z(`route.provider.desc`, { name: e.name }),
        })),
      ),
    ]),
    k = N(() =>
      (V(O).find((e) => e.value === $.route)?.label ?? $.route).replace(
        /\.gguf$/i,
        ``,
      ),
    );
  async function te() {
    if (!V(E)) return;
    let e = V(n);
    if (V(o)) {
      (F(n, ``), await dh.decide(e.trim(), V(r)));
      return;
    }
    F(n, ``);
    let t = V(i);
    (F(i, [], !0),
      (await $.send(e, V(g) ? V(y) : void 0, t.length ? t : void 0)) ||
        (F(n, e, !0), F(i, t, !0)),
      V(c)?.focus());
  }
  function ne(e) {
    e.key === `Enter` &&
      !e.shiftKey &&
      !e.isComposing &&
      (e.preventDefault(), te());
  }
  var re = t0(),
    ie = L(re),
    ae = I(ie),
    oe = (e) => {
      var t = H1(),
        n = I(t);
      X(n, { name: `alert`, size: 15 });
      var r = z(n, 1, !0);
      (A(t), B((e) => G(r, e), [() => Z(`mode.full.warning`)]), W(e, t));
    };
  K(ae, (e) => {
    $.mode === `full` && $.workspace && e(oe);
  });
  var se = z(ae, 2);
  let ce;
  var le = I(se),
    ue = R(le, !0),
    de = z(le, 2);
  (Ir(de),
    bo(
      de,
      (e) => F(c, e),
      () => V(c),
    ),
    Ja(
      de,
      (e, t) => V1?.(e, t),
      () => V(n),
    ),
    vr(() =>
      ho(
        de,
        () => V(n),
        (e) => F(n, e),
      ),
    ));
  var fe = z(de, 2);
  bo(
    k1(fe, {
      get limits() {
        return $.caps.image_limits;
      },
      get images() {
        return V(i);
      },
      set images(e) {
        F(i, e, !0);
      },
    }),
    (e) => F(a, e, !0),
    () => V(a),
  );
  var pe = z(fe, 2),
    me = (e) => {
      var t = U1(),
        n = L(t),
        i = R(n, !0),
        a = z(n, 2);
      (Ir(a),
        B(
          (e, t) => {
            (G(i, e), Y(a, `placeholder`, t));
          },
          [() => Z(`choose.options`), () => Z(`choose.options.placeholder`)],
        ),
        ho(
          a,
          () => V(r),
          (e) => F(r, e),
        ),
        W(e, t));
    };
  K(pe, (e) => {
    V(o) && e(me);
  });
  var he = z(pe, 2),
    ge = I(he);
  w1(ge, {
    get label() {
      return V(f);
    },
  });
  var _e = z(ge, 2),
    ve = (e) => {
      var t = G1(),
        n = L(t);
      M1(n, { ontype: () => F(l, !0) });
      var r = z(n, 2);
      {
        let e = (e) => {
            var t = W1(),
              n = L(t);
            {
              let e = N(() =>
                $.mode === `full`
                  ? `alert`
                  : $.mode === `read_only`
                    ? `eye`
                    : `shield`,
              );
              X(n, {
                get name() {
                  return V(e);
                },
                size: 15,
              });
            }
            var r = R(z(n), !0);
            (B((e) => G(r, e), [() => Z(`mode.${$.mode}`)]), W(e, t));
          },
          t = N(() => Z(`mode.label`));
        S1(r, {
          get items() {
            return V(ee);
          },
          get value() {
            return $.mode;
          },
          get label() {
            return V(t);
          },
          onselect: (e) => $.setMode(e),
          trigger: e,
          $$slots: { trigger: !0 },
        });
      }
      W(e, t);
    };
  K(_e, (e) => {
    $.caps.tools && e(ve);
  });
  var ye = z(_e, 2),
    be = (e) => {
      var t = q1(),
        n = I(t);
      {
        let e = (e) => {
            var t = K1(),
              n = L(t);
            X(n, { name: `chip`, size: 15 });
            var r = R(z(n), !0);
            (B(() => G(r, V(k))), W(e, t));
          },
          t = N(() => Z(`route.label`));
        S1(n, {
          get items() {
            return V(O);
          },
          get value() {
            return $.route;
          },
          get label() {
            return V(t);
          },
          onselect: (e) => $.setRoute(e),
          trigger: e,
          $$slots: { trigger: !0 },
        });
      }
      (A(t), W(e, t));
    };
  K(ye, (e) => {
    V(d) || e(be);
  });
  var xe = z(ye, 2),
    Se = (e) => {
      var t = X1(),
        n = L(t);
      {
        let e = (e) => {
            var t = J1(),
              n = L(t);
            X(n, { name: `plus`, size: 16 });
            var r = R(z(n), !0);
            (B((e) => G(r, e), [() => Z(`composer.more`)]), W(e, t));
          },
          t = N(() => Z(`composer.more`));
        S1(n, {
          get items() {
            return V(C);
          },
          get label() {
            return V(t);
          },
          onselect: w,
          switches: !0,
          chevron: !1,
          trigger: e,
          $$slots: { trigger: !0 },
        });
      }
      var r = z(n, 2),
        i = (e) => {
          var t = Y1(),
            n = R(t, !0);
          (B((e) => G(n, e), [() => Z(`choose.on`)]), W(e, t));
        };
      K(r, (e) => {
        V(o) && e(i);
      });
      var a = z(r, 2),
        c = (e) => {
          var t = Y1(),
            n = R(t, !0);
          (B(
            (e) => G(n, e),
            [() => (V(y) ? Z(`composer.think`) : Z(`composer.think.off`))],
          ),
            W(e, t));
        };
      (K(a, (e) => {
        V(g) && V(s) !== null && V(s) !== V(v) && e(c);
      }),
        W(e, t));
    };
  K(xe, (e) => {
    V(C).length && e(Se);
  });
  var Ce = z(xe, 4),
    we = (e) => {
      var t = Z1(),
        n = I(t);
      X(n, { name: `stop`, size: 16 });
      var r = R(z(n), !0);
      (A(t),
        B(
          (e, n) => {
            (Y(t, `title`, e), G(r, n));
          },
          [() => Z(`composer.stop`), () => Z(`composer.stop`)],
        ),
        H(`click`, t, () => $.stop()),
        W(e, t));
    },
    Te = (e) => {
      var t = Q1();
      (X(I(t), { name: `send`, size: 18 }),
        A(t),
        B(
          (e, n) => {
            ((t.disabled = !V(E)), Y(t, `aria-label`, e), Y(t, `title`, n));
          },
          [
            () => (V(o) ? Z(`choose.send`) : Z(`composer.send`)),
            () => (V(o) ? Z(`choose.send`) : Z(`composer.send.hint`)),
          ],
        ),
        W(e, t));
    };
  (K(Ce, (e) => {
    $.running ? e(we) : e(Te, -1);
  }),
    A(he),
    A(se));
  var Ee = z(se, 2),
    De = (e) => {
      var t = pa(),
        n = L(t),
        r = (e) => {
          var t = $1(),
            n = R(t, !0);
          (B((e) => G(n, e), [() => Z(`composer.loading`)]), W(e, t));
        },
        i = (e) => {
          var t = e0(),
            n = I(t),
            r = z(n),
            i = R(r, !0);
          (A(t),
            B(
              (e, t, a) => {
                (G(n, `${e ?? ``} `), Y(r, `href`, t), G(i, a));
              },
              [
                () => Z(`composer.noModel`),
                () => Dm(`models`),
                () => Z(`nav.models`),
              ],
            ),
            W(e, t));
        };
      (K(n, (e) => {
        Q.info?.state === `loading` || Q.info?.state === `planning`
          ? e(r)
          : e(i, -1);
      }),
        W(e, t));
    };
  K(Ee, (e) => {
    V(S) && e(De);
  });
  var Oe = z(Ee, 2),
    ke = (e) => {
      var t = $1(),
        n = R(t, !0);
      (B((e) => G(n, e), [() => Z(`agent.needsFolder`, { name: V(f) })]),
        W(e, t));
    };
  (K(Oe, (e) => {
    V(p) && e(ke);
  }),
    A(ie),
    B1(z(ie, 2), {
      get open() {
        return V(l);
      },
      set open(e) {
        F(l, e, !0);
      },
    }),
    B(
      (e, t, n) => {
        ((ce = J(se, 1, `box svelte-3fwrex`, null, ce, { disabled: V(S) })),
          G(ue, e),
          Y(de, `placeholder`, t),
          Y(de, `title`, n));
      },
      [
        () => (V(o) ? Z(`choose.question`) : Z(`composer.label`)),
        () =>
          V(S)
            ? Z(`composer.placeholder.noModel`)
            : V(o)
              ? Z(`choose.question.placeholder`)
              : Z(`composer.placeholder`),
        () => (V(T) || V(S) || V(o) ? void 0 : Z(`composer.keys`)),
      ],
    ),
    $i(`submit`, ie, (e) => {
      (e.preventDefault(), te());
    }),
    H(`keydown`, de, ne),
    $i(`paste`, de, D),
    W(e, re),
    M());
}
ea([`keydown`, `click`]);
var r0 = U(`<span></span>`),
  i0 = U(`<span class="key svelte-3ujivz"><span></span> </span>`),
  a0 = U(
    `<span class="legend figure svelte-3ujivz" aria-hidden="true"></span>`,
  ),
  o0 = U(
    `<span class="split svelte-3ujivz"><span class="bar svelte-3ujivz" role="img"></span> <!></span>`,
  );
function s0(e, t) {
  j(t, !0);
  let n = Do(t, `legend`, 3, !1),
    r = [`disk`, `compute`, `mgmt`, `other`],
    i = N(() =>
      [...t.shares].sort((e, t) => r.indexOf(e.key) - r.indexOf(t.key)),
    ),
    a = N(() => {
      let e = V(i)
          .filter((e) => e.key === `mgmt` || e.key === `other`)
          .reduce((e, t) => e + t.pct, 0),
        t = V(i).filter((e) => e.key === `disk` || e.key === `compute`);
      return e > 0 ? [...t, { key: `other`, pct: e }] : t;
    });
  var o = pa(),
    s = L(o),
    c = (e) => {
      var t = o0(),
        r = I(t);
      (q(
        r,
        21,
        () => V(a),
        (e) => e.key,
        (e, t) => {
          var n = r0();
          let r;
          (B(
            (e) => {
              (J(n, 1, `seg ${V(t).key ?? ``}`, `svelte-3ujivz`),
                Y(n, `title`, `${e ?? ``} ${V(t).pct ?? ``}%`),
                (r = Xa(n, ``, r, { "flex-grow": V(t).pct })));
            },
            [() => Z(`metrics.split.${V(t).key}`)],
          ),
            W(e, n));
        },
      ),
        A(r));
      var i = z(r, 2),
        o = (e) => {
          var t = a0();
          (q(
            t,
            21,
            () => V(a),
            (e) => e.key,
            (e, t) => {
              var n = i0(),
                r = I(n),
                i = z(r);
              (A(n),
                B(
                  (e) => {
                    (J(r, 1, `sw ${V(t).key ?? ``}`, `svelte-3ujivz`),
                      G(i, `${e ?? ``} ${V(t).pct ?? ``}%`));
                  },
                  [() => Z(`metrics.split.${V(t).key}`)],
                ),
                W(e, n));
            },
          ),
            A(t),
            W(e, t));
        };
      (K(i, (e) => {
        n() && e(o);
      }),
        A(t),
        B(
          (e) => Y(r, `aria-label`, e),
          [
            () =>
              V(a)
                .map((e) => `${Z(`metrics.split.${e.key}`)} ${e.pct}%`)
                .join(`, `),
          ],
        ),
        W(e, t));
    };
  (K(s, (e) => {
    t.shares.length && e(c);
  }),
    W(e, o),
    M());
}
function c0(e) {
  if (!(e.tok_s > 0)) return [];
  let t = 1 / e.tok_s,
    n = Math.max(0, e.compute_s_tok),
    r = Math.max(0, e.flash_wait_s_tok ?? 0),
    i = Math.max(0, e.mgmt_s_tok),
    a = Math.max(0, t - n - r - i),
    o = [
      [`compute`, n],
      [`disk`, r],
      [`mgmt`, i],
      [`other`, a],
    ],
    s = Bf(o.map(([, e]) => e));
  return o.map(([e], t) => ({ key: e, pct: s[t] })).filter((e) => e.pct > 0);
}
function l0(e, t, n) {
  let r = [],
    i =
      n !== null && n > 0 ? Z(`figure.speed.expected`, { rate: Lf(n, 1) }) : ``;
  r.push({
    id: `speed`,
    label: Z(`figure.speed`),
    value: Z(`figure.rate`, { rate: Lf(e.tok_s, 1) }) + i,
    hint: Z(`figure.speed.hint`),
    lead: !0,
  });
  let a = c0(e);
  if (
    (a.length &&
      r.push({
        id: `time`,
        label: Z(`figure.time`),
        value: a
          .map((e) => Z(`figure.time.${e.key}`, { pct: e.pct }))
          .join(`, `),
        hint: Z(`figure.time.hint`),
        lead: !1,
      }),
    e.cache_hit_pct >= 0 &&
      r.push({
        id: `cache`,
        label: Z(`figure.cache`),
        value: Z(`figure.cache.value`, { n: Math.round(e.cache_hit_pct) }),
        hint: Z(`figure.cache.hint`),
        lead: !1,
      }),
    e.prefill_s > 0)
  ) {
    let t =
      e.prefill_tps > 0
        ? e.prefill_tps
        : e.n_prompt > 0
          ? e.n_prompt / e.prefill_s
          : 0;
    r.push({
      id: `prompt`,
      label: Z(`figure.prompt`),
      value: Z(`figure.prompt.value`, {
        rate: Lf(t, 1),
        n: Math.max(0, e.n_prompt),
        s: Lf(e.prefill_s, 1),
      }),
      hint: Z(`figure.prompt.hint`),
      lead: !1,
    });
  }
  e.n_past >= 0 &&
    t > 0 &&
    r.push({
      id: `context`,
      label: Z(`figure.context`),
      value: Z(`figure.context.value`, {
        used: e.n_past.toLocaleString(`en`),
        total: t.toLocaleString(`en`),
      }),
      hint: Z(`figure.context.hint`),
      lead: !1,
    });
  let o = e;
  return (
    (o.mtp_decodes ?? 0) > 0 &&
      (o.mtp_drafted ?? 0) > 0 &&
      r.push({
        id: `drafts`,
        label: Z(`figure.drafts`),
        value: Z(`figure.drafts.value`, {
          kept: o.mtp_accepted ?? 0,
          drafted: o.mtp_drafted ?? 0,
        }),
        hint: Z(`figure.drafts.hint`),
        lead: !1,
      }),
    e.cancelled &&
      r.push({
        id: `stopped`,
        label: Z(`figure.stopped`),
        value: ``,
        hint: Z(`figure.stopped.hint`),
        lead: !0,
      }),
    r
  );
}
var u0 = U(`<span class="pp svelte-lsjodr"> </span>`),
  d0 = U(`<span class="figure v svelte-lsjodr"> </span>`),
  f0 = U(`<div><dt> <!></dt> <dd class="svelte-lsjodr"> </dd></div>`),
  p0 = U(
    `<details class="turn svelte-lsjodr"><summary class="svelte-lsjodr"><span class="open svelte-lsjodr"> </span></summary> <div class="receipt figure svelte-lsjodr"><span class="rate svelte-lsjodr"> </span> <!> <!></div> <dl class="svelte-lsjodr"></dl> <p class="links svelte-lsjodr"><a> </a> <a> </a></p></details>`,
  );
function m0(e, t) {
  j(t, !0);
  let n = N(() => {
      let e = Q.plan;
      return !e?.available || e.error
        ? null
        : J_(e.predicted, e.measured).predictedTokS;
    }),
    r = N(() => l0(t.summary, t.nCtx, V(n))),
    i = N(() => c0(t.summary)),
    a = N(() =>
      t.summary.prefill_tps > 0
        ? t.summary.prefill_tps
        : t.summary.n_prompt > 0 && t.summary.prefill_s > 0
          ? t.summary.n_prompt / t.summary.prefill_s
          : 0,
    );
  var o = p0(),
    s = I(o),
    c = R(I(s), !0);
  A(s);
  var l = z(s, 2),
    u = I(l),
    d = R(u, !0),
    f = z(u, 2);
  s0(f, {
    get shares() {
      return V(i);
    },
    legend: !0,
  });
  var p = z(f, 2),
    m = (e) => {
      var t = u0(),
        n = R(t, !0);
      (B(
        (e, r) => {
          (Y(t, `title`, e), G(n, r));
        },
        [() => Z(`figure.prompt`), () => Z(`figure.pp`, { rate: Lf(V(a), 0) })],
      ),
        W(e, t));
    };
  (K(p, (e) => {
    V(a) > 0 && e(m);
  }),
    A(l));
  var h = z(l, 2);
  (q(
    h,
    21,
    () => V(r),
    (e) => e.id,
    (e, t) => {
      var n = f0(),
        r = I(n);
      let i;
      var a = I(r, !0),
        o = z(a),
        s = (e) => {
          var n = d0(),
            r = R(n, !0);
          (B(() => G(r, V(t).value)), W(e, n));
        };
      (K(o, (e) => {
        V(t).value && e(s);
      }),
        A(r));
      var c = R(z(r, 2), !0);
      (A(n),
        B(() => {
          ((i = J(r, 1, `svelte-lsjodr`, null, i, {
            stack: V(t).value.length > 24,
          })),
            G(a, V(t).label),
            G(c, V(t).hint));
        }),
        W(e, n));
    },
  ),
    A(h));
  var g = z(h, 2),
    _ = I(g),
    v = R(_, !0),
    y = z(_, 2),
    b = R(y, !0);
  (A(g),
    A(o),
    B(
      (e, t, n, r, i, a, o) => {
        (G(c, e),
          Y(u, `title`, t),
          G(d, n),
          Y(_, `href`, r),
          G(v, i),
          Y(y, `href`, a),
          G(b, o));
      },
      [
        () => Z(`figure.open`),
        () => Z(`figure.speed`),
        () => Z(`figure.rate`, { rate: Lf(t.summary.tok_s, 1) }),
        () => Dm(`plan`),
        () => Z(`figure.toPlan`),
        () => Am(`settings`, `metrics`),
        () => Z(`figure.toMetrics`),
      ],
    ),
    W(e, o),
    M());
}
var h0 = U(
    `<div class="edit svelte-15ihrhj"><label class="visually-hidden"> </label> <textarea rows="3" class="svelte-15ihrhj"></textarea> <p class="muted small svelte-15ihrhj"> </p> <div class="row"><span class="spacer"></span> <button type="button"> </button> <button type="button" class="primary"> </button></div></div>`,
  ),
  g0 = U(`<li><img alt="" class="svelte-15ihrhj"/></li>`),
  _0 = U(`<ul class="images svelte-15ihrhj"></ul>`),
  v0 = U(`<div class="bubble svelte-15ihrhj"> </div>`),
  y0 = U(
    `<!> <!> <div class="tools svelte-15ihrhj"><button type="button" class="ghost icon small"><!></button> <button type="button" class="ghost icon small"><!></button></div>`,
    1,
  ),
  b0 = U(`<article class="user svelte-15ihrhj"><!></article>`),
  x0 = U(
    `<details class="thinking svelte-15ihrhj"><summary class="svelte-15ihrhj"><!> </summary> <div class="reasoning svelte-15ihrhj"><!></div></details>`,
  ),
  S0 = U(`<div><!></div>`),
  C0 = U(
    `<button type="button" class="ghost small svelte-15ihrhj"><!> </button>`,
  ),
  w0 = U(
    `<div class="foot svelte-15ihrhj"><button type="button" class="ghost small svelte-15ihrhj"><!> </button> <!></div>`,
  ),
  T0 = U(
    `<article class="assistant on-mat svelte-15ihrhj"><!> <!> <!> <!></article>`,
  ),
  E0 = U(`<p><!><span> </span></p>`);
function D0(e, t) {
  j(t, !0);
  let n = Do(t, `last`, 3, !1),
    r = P(!1),
    i = P(``),
    a = P(!1),
    o = rd((e, t) => F(a, t === `ok`));
  function s(e) {
    (F(i, e, !0), F(r, !0));
  }
  async function c() {
    let e = t.item.kind === `user` ? t.item.images : void 0;
    (V(i).trim() || e?.length) &&
      (await $.edit(t.item.id, V(i), e)) &&
      F(r, !1);
  }
  function l(e) {
    e.key === `Enter` && !e.shiftKey && !e.isComposing
      ? (e.preventDefault(), c())
      : e.key === `Escape` && F(r, !1);
  }
  var u = pa(),
    d = L(u),
    f = (e) => {
      var n = b0(),
        u = I(n),
        d = (e) => {
          var n = h0(),
            a = I(n),
            o = R(a, !0),
            s = z(a, 2);
          (Ir(s), Fr(s, !0));
          var u = z(s, 2),
            d = R(u, !0),
            f = z(u, 2),
            p = z(I(f), 2),
            m = R(p, !0),
            h = z(p, 2),
            g = R(h, !0);
          (A(f),
            A(n),
            B(
              (e, n, r, i, c) => {
                (Y(a, `for`, `edit-${t.item.id ?? ``}`),
                  G(o, e),
                  Y(s, `id`, `edit-${t.item.id ?? ``}`),
                  G(d, n),
                  G(m, r),
                  (h.disabled = i),
                  G(g, c));
              },
              [
                () => Z(`message.edit`),
                () => Z(`message.edit.hint`),
                () => Z(`action.cancel`),
                () =>
                  (!V(i).trim() &&
                    !(t.item.kind === `user` && t.item.images?.length)) ||
                  $.running,
                () => Z(`message.edit.send`),
              ],
            ),
            H(`keydown`, s, l),
            ho(
              s,
              () => V(i),
              (e) => F(i, e),
            ),
            H(`click`, p, () => F(r, !1)),
            H(`click`, h, c),
            W(e, n));
        },
        f = (e) => {
          var n = y0(),
            r = L(n),
            i = (e) => {
              var n = _0();
              (q(
                n,
                21,
                () => t.item.images,
                Na,
                (e, t) => {
                  var n = g0(),
                    r = R(n);
                  (B(() => Y(r, `src`, V(t))), W(e, n));
                },
              ),
                A(n),
                B((e) => Y(n, `aria-label`, e), [() => Z(`composer.image`)]),
                W(e, n));
            };
          K(r, (e) => {
            t.item.images?.length && e(i);
          });
          var c = z(r, 2),
            l = (e) => {
              var n = v0(),
                r = R(n, !0);
              (B(() => G(r, t.item.text)), W(e, n));
            };
          K(c, (e) => {
            t.item.text && e(l);
          });
          var u = z(c, 2),
            d = I(u),
            f = I(d);
          {
            let e = N(() => (V(a) ? `check` : `copy`));
            X(f, {
              get name() {
                return V(e);
              },
              size: 15,
            });
          }
          A(d);
          var p = z(d, 2);
          (X(I(p), { name: `edit`, size: 15 }),
            A(p),
            A(u),
            B(
              (e, t, n, r) => {
                (Y(d, `title`, e),
                  Y(d, `aria-label`, t),
                  Y(p, `title`, n),
                  Y(p, `aria-label`, r),
                  (p.disabled = $.running));
              },
              [
                () => (V(a) ? Z(`action.copied`) : Z(`action.copy`)),
                () => Z(`action.copy`),
                () => Z(`message.edit`),
                () => Z(`message.edit`),
              ],
            ),
            H(`click`, d, () => o(t.item.text)),
            H(`click`, p, () => s(t.item.text)),
            W(e, n));
        };
      (K(u, (e) => {
        V(r) ? e(d) : e(f, -1);
      }),
        A(n),
        B((e) => Y(n, `aria-label`, e), [() => Z(`message.you`)]),
        W(e, n));
    },
    p = (e) => {
      var r = T0(),
        i = I(r),
        s = (e) => {
          var n = x0(),
            r = I(n),
            i = I(r);
          X(i, { name: `brain`, size: 15 });
          var a = z(i, 1, !0);
          A(r);
          var o = z(r, 2);
          (sd(I(o), {
            get text() {
              return t.item.reasoning;
            },
          }),
            A(o),
            A(n),
            B(
              (e) => {
                ((n.open = t.item.streaming && !t.item.text), G(a, e));
              },
              [
                () =>
                  t.item.streaming && !t.item.text
                    ? Z(`message.thinking.live`)
                    : Z(`message.thinking`),
              ],
            ),
            W(e, n));
        };
      K(i, (e) => {
        t.item.reasoning && e(s);
      });
      var c = z(i, 2),
        l = (e) => {
          var n = S0();
          let r;
          (sd(I(n), {
            get text() {
              return t.item.text;
            },
          }),
            A(n),
            B(
              () =>
                (r = J(n, 1, `answer svelte-15ihrhj`, null, r, {
                  writing: t.item.streaming,
                })),
            ),
            W(e, n));
        };
      K(c, (e) => {
        t.item.text && e(l);
      });
      var u = z(c, 2),
        d = (e) => {
          m0(e, {
            get summary() {
              return $.metrics[t.item.id].summary;
            },
            get nCtx() {
              return $.metrics[t.item.id].nCtx;
            },
          });
        };
      K(u, (e) => {
        !t.item.streaming && t.item.text && $.metrics[t.item.id] && e(d);
      });
      var f = z(u, 2),
        p = (e) => {
          var r = w0(),
            i = I(r),
            s = I(i);
          {
            let e = N(() => (V(a) ? `check` : `copy`));
            X(s, {
              get name() {
                return V(e);
              },
              size: 15,
            });
          }
          var c = z(s, 1, !0);
          A(i);
          var l = z(i, 2),
            u = (e) => {
              var t = C0(),
                n = I(t);
              X(n, { name: `refresh`, size: 15 });
              var r = z(n, 1, !0);
              (A(t),
                B(
                  (e) => {
                    ((t.disabled = $.running), G(r, e));
                  },
                  [() => Z(`message.regenerate`)],
                ),
                H(`click`, t, () => $.regenerate()),
                W(e, t));
            };
          (K(l, (e) => {
            n() && e(u);
          }),
            A(r),
            B(
              (e) => G(c, e),
              [() => (V(a) ? Z(`action.copied`) : Z(`action.copy`))],
            ),
            H(`click`, i, () => o(t.item.text)),
            W(e, r));
        };
      (K(f, (e) => {
        !t.item.streaming && t.item.text && e(p);
      }),
        A(r),
        B(
          (e) => {
            (Y(r, `aria-label`, e),
              Y(r, `aria-busy`, t.item.streaming ? `true` : void 0));
          },
          [() => Z(`message.assistant`)],
        ),
        W(e, r));
    },
    m = (e) => {
      var n = E0(),
        r = I(n);
      {
        let e = N(() => (t.item.level === `info` ? `info` : `alert`));
        X(r, {
          get name() {
            return V(e);
          },
          size: 16,
        });
      }
      var i = R(z(r), !0);
      (A(n),
        B(() => {
          (J(n, 1, `notice ${t.item.level ?? ``}`, `svelte-15ihrhj`),
            Y(n, `role`, t.item.level === `error` ? `alert` : void 0),
            G(i, t.item.text));
        }),
        W(e, n));
    };
  (K(d, (e) => {
    t.item.kind === `user`
      ? e(f)
      : t.item.kind === `assistant`
        ? e(p, 1)
        : e(m, -1);
  }),
    W(e, u),
    M());
}
ea([`keydown`, `click`]);
var O0 = U(`<span> </span>`),
  k0 = U(`<pre class="diff svelte-1qoofrd"></pre>`);
function A0(e, t) {
  j(t, !0);
  let n = N(() =>
    t.diff
      .replace(/\n$/, ``)
      .split(
        `
`,
      )
      .map((e) => ({
        text: e,
        kind:
          e.startsWith(`+++`) || e.startsWith(`---`)
            ? `head`
            : e.startsWith(`@@`)
              ? `hunk`
              : e.startsWith(`+`)
                ? `add`
                : e.startsWith(`-`)
                  ? `del`
                  : `ctx`,
      })),
  );
  var r = k0();
  (q(
    r,
    21,
    () => V(n),
    Na,
    (e, t) => {
      var n = O0(),
        r = R(n, !0);
      (B(() => {
        (J(n, 1, `line ${V(t).kind ?? ``}`, `svelte-1qoofrd`),
          G(r, V(t).text || ` `));
      }),
        W(e, n));
    },
  ),
    A(r),
    B((e) => Y(r, `aria-label`, e), [() => Z(`diff.label`)]),
    W(e, r),
    M());
}
function j0(e) {
  let t = ``,
    n = 0,
    r = !1,
    i = 0;
  for (; n < e.length; ) {
    let a = e[n];
    if (a === `{`) (i++, (r = !0), n++);
    else if (a === `}`) (i--, (r = !1), n++);
    else if (a === `,`) ((r = i > 0 && !N0(e, n)), n++);
    else if (a === `:`) ((r = !1), n++);
    else if (a === `"`) {
      let { text: i, end: a, closed: o } = F0(e, n + 1);
      if (!r && !o) return i;
      (!r && i.length > t.length && (t = i), (r = !1), (n = a));
    } else n++;
  }
  return t;
}
function M0(e, t = 16) {
  let n = e.split(`
`);
  return n.length <= t
    ? e
    : n.slice(-t).join(`
`);
}
function N0(e, t) {
  let n = [],
    r = !1;
  for (let i = 0; i < t; i++) {
    let t = e[i];
    r
      ? t === `\\`
        ? i++
        : t === `"` && (r = !1)
      : t === `"`
        ? (r = !0)
        : t === `{` || t === `[`
          ? n.push(t)
          : (t === `}` || t === `]`) && n.pop();
  }
  return n[n.length - 1] === `[`;
}
var P0 = {
  n: `
`,
  t: `	`,
  r: `\r`,
  b: `\b`,
  f: `\f`,
  '"': `"`,
  "\\": `\\`,
  "/": `/`,
};
function F0(e, t) {
  let n = ``,
    r = t;
  for (; r < e.length; ) {
    let t = e[r];
    if (t === `"`) return { text: n, end: r + 1, closed: !0 };
    if (t !== `\\`) {
      ((n += t), r++);
      continue;
    }
    let i = e[r + 1];
    if (i === void 0) break;
    if (i in P0) ((n += P0[i]), (r += 2));
    else if (i === `u`) {
      let t = e.slice(r + 2, r + 6);
      if (t.length < 4) break;
      ((n += String.fromCharCode(parseInt(t, 16))), (r += 6));
    } else ((n += i), (r += 2));
  }
  return { text: n, end: e.length, closed: !1 };
}
var I0 = {
    read_file: `file`,
    file_glob_search: `folder`,
    grep_search: `search`,
    get_info: `info`,
    write_file: `file`,
    edit_file: `edit`,
    exec_shell_command: `terminal`,
    use_skill: `spark`,
    read: `file`,
    edit: `edit`,
    delete: `edit`,
    move: `edit`,
    search: `search`,
    execute: `terminal`,
    fetch: `globe`,
    think: `spark`,
  },
  L0 = {
    composing: `info`,
    running: `info`,
    waiting: `warn`,
    done: `ok`,
    denied: ``,
    error: `err`,
  },
  R0 = U(
    `<span class="stat figure svelte-1l0tbwz"><span class="add svelte-1l0tbwz"> </span> <span class="del svelte-1l0tbwz"> </span></span>`,
  ),
  z0 = U(
    `<span class="badge info svelte-1l0tbwz"><span class="pulse svelte-1l0tbwz"></span> </span>`,
  ),
  B0 = U(`<span> </span>`),
  V0 = U(
    `<button type="button" class="ghost small svelte-1l0tbwz"><!> </button>`,
  ),
  H0 = U(
    `<button type="button" class="ghost icon small svelte-1l0tbwz"><!></button>`,
  ),
  U0 = U(
    `<div class="body svelte-1l0tbwz"><pre class="cmd live svelte-1l0tbwz"> </pre></div>`,
  ),
  W0 = U(`<pre class="cmd svelte-1l0tbwz"> </pre>`),
  G0 = U(`<pre class="cmd content svelte-1l0tbwz"> </pre>`),
  K0 = U(
    `<div class="approval svelte-1l0tbwz"><p class="lead svelte-1l0tbwz"><!><span class="svelte-1l0tbwz"> </span></p> <!> <!> <div class="buttons svelte-1l0tbwz"><button type="button" class="primary svelte-1l0tbwz"> </button> <button type="button" class="svelte-1l0tbwz"> </button> <span class="muted small svelte-1l0tbwz"> </span></div></div>`,
  ),
  q0 = U(`<pre class="result svelte-1l0tbwz"> </pre>`),
  J0 = U(`<div class="body svelte-1l0tbwz"><!> <!> <!></div>`),
  Y0 = U(
    `<div role="group"><div class="head svelte-1l0tbwz"><span class="ico svelte-1l0tbwz"><!></span> <span class="title svelte-1l0tbwz"> </span> <!> <!> <!> <!></div> <!></div>`,
  );
function X0(e, t) {
  j(t, !0);
  let n = N(() => t.item.state === `waiting`),
    r = P(!1),
    i = N(() => zm(t.item.diff)),
    a = (e) => {
      let n = t.item.args?.[e];
      return typeof n == `string` ? n : ``;
    },
    o = N(
      () =>
        a(`command`) ||
        a(`url`) ||
        a(`query`) ||
        (t.item.mcp && t.item.args ? JSON.stringify(t.item.args, null, 2) : ``),
    ),
    s = N(() => (t.item.tool === `write_file` ? a(`content`) : ``)),
    c = N(() => !!$.answering[t.item.id]),
    l = N(() =>
      t.item.state === `composing` && t.item.draft ? M0(j0(t.item.draft)) : ``,
    );
  var u = Y0();
  let d;
  var f = I(u),
    p = I(f),
    m = I(p);
  {
    let e = N(() => I0[t.item.tool] ?? (t.item.mcp ? `plug` : `more`));
    X(m, {
      get name() {
        return V(e);
      },
      size: 16,
    });
  }
  A(p);
  var h = z(p, 2),
    g = R(h, !0),
    _ = z(h, 2),
    v = (e) => {
      var t = R0(),
        n = I(t),
        r = R(n),
        a = R(z(n, 2));
      (A(t),
        B(() => {
          (G(r, `+${V(i).added ?? ``}`), G(a, `−${V(i).removed ?? ``}`));
        }),
        W(e, t));
    };
  K(_, (e) => {
    t.item.diff && (V(i).added || V(i).removed) && e(v);
  });
  var y = z(_, 2),
    b = (e) => {
      var n = z0(),
        r = z(I(n), 1, !0);
      (A(n),
        B(
          (e) => G(r, e),
          [
            () =>
              t.item.bytes
                ? Z(`tool.composing.size`, { size: Ff(t.item.bytes) })
                : Z(`tool.state.composing`),
          ],
        ),
        W(e, n));
    },
    x = (e) => {
      var t = z0(),
        n = z(I(t), 1, !0);
      (A(t), B((e) => G(n, e), [() => Z(`tool.state.running`)]), W(e, t));
    },
    S = (e) => {
      var n = B0(),
        r = R(n, !0);
      (B(
        (e) => {
          (J(n, 1, `badge ${L0[t.item.state] ?? `` ?? ``}`, `svelte-1l0tbwz`),
            G(r, e));
        },
        [() => Z(`tool.state.${t.item.state}`)],
      ),
        W(e, n));
    };
  K(y, (e) => {
    t.item.state === `composing`
      ? e(b)
      : t.item.state === `running`
        ? e(x, 1)
        : t.item.state !== `done` && e(S, 2);
  });
  var C = z(y, 2),
    w = (e) => {
      var n = V0(),
        r = I(n);
      X(r, { name: `eye`, size: 15 });
      var i = z(r, 1, !0);
      (A(n),
        B((e) => G(i, e), [() => Z(`preview.open`)]),
        H(`click`, n, () => $f.show(t.conversation, t.item.file ?? ``)),
        W(e, n));
    };
  K(C, (e) => {
    t.item.file && t.item.state === `done` && e(w);
  });
  var T = z(C, 2),
    E = (e) => {
      var t = H0(),
        n = I(t);
      {
        let e = N(() => (V(r) ? `chevronDown` : `chevronRight`));
        X(n, {
          get name() {
            return V(e);
          },
          size: 16,
        });
      }
      (A(t),
        B(
          (e, n) => {
            (Y(t, `aria-expanded`, V(r)),
              Y(t, `aria-label`, e),
              Y(t, `title`, n));
          },
          [
            () => (V(r) ? Z(`action.hideDetails`) : Z(`action.showDetails`)),
            () => (V(r) ? Z(`action.hideDetails`) : Z(`action.showDetails`)),
          ],
        ),
        H(`click`, t, () => F(r, !V(r))),
        W(e, t));
    };
  (K(T, (e) => {
    !V(n) &&
      t.item.state !== `composing` &&
      (t.item.result || t.item.diff || V(o) || t.item.args) &&
      e(E);
  }),
    A(f));
  var D = z(f, 2),
    ee = (e) => {
      var t = U0(),
        n = R(I(t), !0);
      (A(t), B(() => G(n, V(l))), W(e, t));
    },
    O = (e) => {
      var n = K0(),
        r = I(n),
        i = I(r);
      X(i, { name: `shield`, size: 16 });
      var a = R(z(i), !0);
      A(r);
      var l = z(r, 2),
        u = (e) => {
          var t = W0(),
            n = R(t, !0);
          (B(() => G(n, V(o))), W(e, t));
        };
      K(l, (e) => {
        V(o) && e(u);
      });
      var d = z(l, 2),
        f = (e) => {
          A0(e, {
            get diff() {
              return t.item.diff;
            },
          });
        },
        p = (e) => {
          var t = G0(),
            n = R(t, !0);
          (B(() => G(n, V(s))), W(e, t));
        };
      K(d, (e) => {
        t.item.diff ? e(f) : V(s) && e(p, 1);
      });
      var m = z(d, 2),
        h = I(m),
        g = R(h, !0),
        _ = z(h, 2),
        v = R(_, !0),
        y = R(z(_, 2), !0);
      (A(m),
        A(n),
        B(
          (e, t, n, r) => {
            (G(a, e),
              (h.disabled = V(c)),
              G(g, t),
              (_.disabled = V(c)),
              G(v, n),
              G(y, r));
          },
          [
            () => Z(`approval.lead`),
            () => Z(`approval.approve`),
            () => Z(`approval.deny`),
            () => Z(`approval.hint`),
          ],
        ),
        H(`click`, h, () => $.answer(t.item.id, `approve`)),
        H(`click`, _, () => $.answer(t.item.id, `deny`)),
        W(e, n));
    },
    k = (e) => {
      var n = J0(),
        r = I(n),
        i = (e) => {
          var t = W0(),
            n = R(t, !0);
          (B(() => G(n, V(o))), W(e, t));
        },
        a = (e) => {
          var n = W0(),
            r = R(n, !0);
          (B((e) => G(r, e), [() => JSON.stringify(t.item.args, null, 2)]),
            W(e, n));
        },
        s = N(() => t.item.args && Object.keys(t.item.args).length);
      K(r, (e) => {
        V(o) ? e(i) : V(s) && e(a, 1);
      });
      var c = z(r, 2),
        l = (e) => {
          A0(e, {
            get diff() {
              return t.item.diff;
            },
          });
        };
      K(c, (e) => {
        t.item.diff && e(l);
      });
      var u = z(c, 2),
        d = (e) => {
          var n = q0(),
            r = R(n, !0);
          (B(() => G(r, t.item.result)), W(e, n));
        };
      (K(u, (e) => {
        t.item.result && e(d);
      }),
        A(n),
        W(e, n));
    };
  (K(D, (e) => {
    V(l) ? e(ee) : V(n) ? e(O, 1) : V(r) && e(k, 2);
  }),
    A(u),
    B(() => {
      ((d = J(u, 1, `tool svelte-1l0tbwz`, null, d, { waiting: V(n) })),
        Y(u, `aria-label`, t.item.title),
        G(g, t.item.title || t.item.tool));
    }),
    W(e, u),
    M());
}
ea([`click`]);
var Z0 = U(`<span class="badge info"> </span>`),
  Q0 = U(`<span class="badge err"> </span>`),
  $0 = U(`<div class="calls svelte-otwugz"></div>`),
  ev = U(
    `<section class="run svelte-otwugz"><button type="button" class="ghost summary svelte-otwugz"><!> <span class="line on-mat"> </span> <!> <!></button> <!></section>`,
  );
function tv(e, t) {
  j(t, !0);
  let n = (e, n = d) => {
      var r = pa(),
        i = L(r),
        a = (e) => {
          X0(e, {
            get item() {
              return n();
            },
            get conversation() {
              return t.conversation;
            },
          });
        };
      (K(i, (e) => {
        n().kind === `tool` && e(a);
      }),
        W(e, r));
    },
    r = N(() => Hm(t.items)),
    i = N(() => Um(V(r), Z)),
    a = N(() => V(r).pending > 0),
    o = P(null),
    s = N(() => V(o) ?? V(a));
  var c = pa(),
    l = L(c),
    u = (e) => {
      n(e, () => t.items[0]);
    },
    f = (e) => {
      var c = ev(),
        l = I(c),
        u = I(l);
      {
        let e = N(() => (V(s) ? `chevronDown` : `chevronRight`));
        X(u, {
          get name() {
            return V(e);
          },
          size: 16,
        });
      }
      var d = z(u, 2),
        f = R(d, !0),
        p = z(d, 2),
        m = (e) => {
          var t = Z0(),
            n = R(t, !0);
          (B((e) => G(n, e), [() => Z(`tool.state.running`)]), W(e, t));
        };
      K(p, (e) => {
        V(a) && e(m);
      });
      var h = z(p, 2),
        g = (e) => {
          var t = Q0(),
            n = R(t, !0);
          (B((e) => G(n, e), [() => Z(`run.failed`, { n: V(r).failed })]),
            W(e, t));
        };
      (K(h, (e) => {
        V(r).failed && e(g);
      }),
        A(l));
      var _ = z(l, 2),
        v = (e) => {
          var r = $0();
          (q(
            r,
            21,
            () => t.items,
            (e) => e.id,
            (e, t) => {
              n(e, () => V(t));
            },
          ),
            A(r),
            W(e, r));
        },
        y = (e) => {
          var n = pa();
          (q(
            L(n),
            17,
            () => t.items,
            (e) => e.id,
            (e, n) => {
              var r = pa(),
                i = L(r),
                a = (e) => {
                  X0(e, {
                    get item() {
                      return V(n);
                    },
                    get conversation() {
                      return t.conversation;
                    },
                  });
                };
              (K(i, (e) => {
                V(n).kind === `tool` && V(n).state === `waiting` && e(a);
              }),
                W(e, r));
            },
          ),
            W(e, n));
        };
      (K(_, (e) => {
        V(s) ? e(v) : e(y, -1);
      }),
        A(c),
        B(
          (e) => {
            (Y(l, `aria-expanded`, V(s)), G(f, e));
          },
          [() => V(i) || Z(`run.steps`, { n: t.items.length })],
        ),
        H(`click`, l, () => F(o, !V(s))),
        W(e, c));
    };
  (K(l, (e) => {
    t.items.length === 1 ? e(u) : e(f, -1);
  }),
    W(e, c),
    M());
}
ea([`click`]);
var nv = U(`<button type="button" class="primary"> </button>`),
  rv = U(`<!> <button type="button" class="ghost"> </button>`, 1),
  iv = U(`<p> </p>`),
  av = U(`<p class="err small svelte-1izvs4" role="alert"> </p>`),
  ov = U(
    `<details><summary class="small"> </summary> <pre class="mono svelte-1izvs4"> </pre></details>`,
  ),
  sv = U(`<p class="muted small figure"> </p>`),
  cv = U(
    `<label for="system-own" class="muted small"> </label> <textarea id="system-own" rows="6" class="svelte-1izvs4"></textarea> <!> <!> <!>`,
    1,
  );
function lv(e, t) {
  j(t, !0);
  let n = Do(t, `open`, 15, !1),
    r = P(null),
    i = P(``),
    a = P(``),
    o = P(!1);
  async function s() {
    if ((F(r, null), F(a, ``), F(i, $.system, !0), $.currentId))
      try {
        (F(r, await Nf.systemPrompt($.currentId), !0), F(i, V(r).own, !0));
      } catch (e) {
        F(a, qd(e), !0);
      }
  }
  pr(() => {
    n() && s();
  });
  async function c() {
    (F(o, !0), F(a, ``));
    let e = await $.setSystem(V(i));
    (F(o, !1), e ? ($.currentId ? await s() : n(!1)) : F(a, $.actionError, !0));
  }
  let l = N(() => (V(r) && V(r).text !== V(r).own ? V(r).text : ``)),
    u = N(() => V(i) !== $.system);
  {
    let t = (e) => {
        var t = rv(),
          i = L(t),
          a = (e) => {
            var t = nv(),
              n = R(t, !0);
            (B(
              (e) => {
                ((t.disabled = !V(u) || V(o)), G(n, e));
              },
              [() => Z(`action.save`)],
            ),
              H(`click`, t, c),
              W(e, t));
          };
        K(i, (e) => {
          V(r)?.external || e(a);
        });
        var s = z(i, 2),
          l = R(s, !0);
        (B((e) => G(l, e), [() => Z(`action.close`)]),
          H(`click`, s, () => n(!1)),
          W(e, t));
      },
      s = N(() => Z(`system.title`));
    I1(e, {
      wide: !0,
      get title() {
        return V(s);
      },
      get open() {
        return n();
      },
      set open(e) {
        n(e);
      },
      actions: t,
      children: (e, t) => {
        var n = pa(),
          s = L(n),
          c = (e) => {
            var t = iv(),
              n = R(t, !0);
            (B((e) => G(n, e), [() => Z(`system.external`)]), W(e, t));
          },
          u = (e) => {
            var t = cv(),
              n = L(t),
              s = R(n, !0),
              c = z(n, 2);
            Ir(c);
            var u = z(c, 2),
              d = (e) => {
                var t = av(),
                  n = R(t);
                (B(
                  (e) => G(n, `${e ?? ``} ${V(a) ?? ``}`),
                  [() => Z(`system.failed`)],
                ),
                  W(e, t));
              };
            K(u, (e) => {
              V(a) && e(d);
            });
            var f = z(u, 2),
              p = (e) => {
                var t = ov(),
                  n = I(t),
                  r = R(n, !0),
                  i = R(z(n, 2), !0);
                (A(t),
                  B(
                    (e) => {
                      (G(r, e), G(i, V(l)));
                    },
                    [() => Z(`system.sent`)],
                  ),
                  W(e, t));
              };
            K(f, (e) => {
              V(l) && e(p);
            });
            var m = z(f, 2),
              h = (e) => {
                var t = sv(),
                  n = R(t, !0);
                (B((e) => G(n, e), [() => ad(`system.tokens`, V(r).tokens)]),
                  W(e, t));
              };
            (K(m, (e) => {
              V(r) && V(r).tokens !== null && e(h);
            }),
              B(
                (e, t) => {
                  (G(s, e), Y(c, `placeholder`, t), (c.disabled = V(o)));
                },
                [() => Z(`system.lead`), () => Z(`system.placeholder`)],
              ),
              ho(
                c,
                () => V(i),
                (e) => F(i, e),
              ),
              W(e, t));
          };
        (K(s, (e) => {
          V(r)?.external ? e(c) : e(u, -1);
        }),
          W(e, n));
      },
      $$slots: { actions: !0, default: !0 },
    });
  }
  M();
}
ea([`click`]);
var uv = U(
    `<span class="bar svelte-12kvki2" aria-hidden="true"><span class="fill svelte-12kvki2"></span></span>`,
  ),
  dv = U(
    `<div role="status" aria-live="polite"><!> <div class="body svelte-12kvki2"><p class="on-mat svelte-12kvki2"> </p> <!></div></div>`,
  );
function fv(e, t) {
  j(t, !0);
  let n = Do(t, `done`, 3, !1),
    r = Do(t, `gone`, 3, !1),
    i = N(() => $.prefill),
    a = N(() => (V(i) ? _f(V(i)) : 0)),
    o = N(() => V(i) !== null && V(a) < 1),
    s = N(() => V(i) !== null && V(i).total - V(i).cached >= 256),
    c = P(pn(Date.now()));
  hr(() => {
    V(o) && F(c, Date.now(), !0);
  });
  let l = N(() => {
    let e = Q.info?.state,
      t = $.items[$.items.length - 1];
    return Cm({
      loading: $.route === `local` && (e === `loading` || e === `planning`),
      asking: $.current?.state === `waiting`,
      sending: $.sending,
      reading: V(o),
      longRead: V(o) && (Uh.now - V(c)) / 1e3 > 10,
      writing: t?.kind === `assistant` && !!t.text,
      done: n(),
    });
  });
  var u = dv();
  let d;
  var f = I(u);
  hp(f, {
    get mood() {
      return V(l).mood;
    },
    size: 28,
  });
  var p = z(f, 2),
    m = I(p),
    h = R(m, !0),
    g = z(m, 2),
    _ = (e) => {
      var t = uv(),
        n = I(t);
      let r;
      (A(t),
        B(() => (r = Xa(n, ``, r, { transform: `scaleX(${V(a) ?? ``})` }))),
        W(e, t));
    };
  (K(g, (e) => {
    V(s) && !n() && e(_);
  }),
    A(p),
    A(u),
    B(
      (e) => {
        ((d = J(u, 1, `waiting svelte-12kvki2`, null, d, { gone: r() })),
          G(h, e));
      },
      [() => Z(V(l).words)],
    ),
    W(e, u),
    M());
}
var pv = U(`<span class="badge"><!> </span>`),
  mv = U(`<span> </span>`),
  hv = U(`<button type="button" class="ghost small"><!> </button>`),
  gv = U(
    `<p class="banner ok" role="status"> <button type="button" class="ghost small"> </button></p>`,
  ),
  _v = U(
    `<div class="banner error" role="alert"><span> </span> <button type="button"> </button></div>`,
  ),
  vv = U(
    `<div class="skel svelte-xlflbj" aria-hidden="true"><span class="skeleton user-skel svelte-xlflbj"></span> <span class="skeleton svelte-xlflbj"></span><span class="skeleton svelte-xlflbj"></span><span class="skeleton short svelte-xlflbj"></span></div>`,
  ),
  yv = U(
    `<!> <h2 class="on-mat svelte-xlflbj"> </h2> <p class="muted on-mat"> </p>`,
    1,
  ),
  bv = U(
    `<button type="button" class="try svelte-xlflbj"><span class="svelte-xlflbj"> </span></button>`,
  ),
  xv = U(`<div class="tries on-mat svelte-xlflbj" role="group"></div>`),
  Sv = U(`<div><!> <!></div>`),
  Cv = U(`<p class="muted"> </p>`),
  wv = U(`<p class="err svelte-xlflbj"> </p>`),
  Tv = U(
    `<li><span class="label"> </span> <span class="text svelte-xlflbj"> </span> <meter min="0" max="1" class="svelte-xlflbj"></meter> <span class="figure prob svelte-xlflbj"> </span></li>`,
  ),
  Ev = U(`<p class="muted small figure"> </p>`),
  Dv = U(`<ul class="svelte-xlflbj"></ul> <!>`, 1),
  Ov = U(
    `<section class="decision card svelte-xlflbj"><p class="q svelte-xlflbj"><strong> </strong></p> <!> <button type="button" class="ghost small"> </button></section>`,
  ),
  kv = U(`<button type="button" class="jump small svelte-xlflbj"> </button>`),
  Av = U(`<a class="button small"> </a>`),
  jv = U(`<a class="button small"> </a> <!>`, 1),
  Mv = U(
    `<div class="banner error svelte-xlflbj" role="alert"><span class="grow svelte-xlflbj"> </span> <!> <button type="button" class="ghost small"> </button></div>`,
  ),
  Nv = U(
    `<!> <div class="conversation svelte-xlflbj"><header class="head svelte-xlflbj"><h1 class="svelte-xlflbj"> </h1> <!> <!> <span class="spacer"></span> <button type="button" class="ghost small"> </button> <!></header> <div class="bench mat svelte-xlflbj"><div class="log svelte-xlflbj"><div class="column svelte-xlflbj"><!> <!> <!> <!> <!></div></div> <div class="foot svelte-xlflbj"><div class="column svelte-xlflbj"><!> <!> <!></div></div></div></div>`,
    1,
  );
function Pv(e, t) {
  j(t, !0);
  let n = P(void 0),
    r = P(!1),
    i = N(() => Rm($.items)),
    a = N(() => {
      for (let e = $.items.length - 1; e >= 0; e--)
        if ($.items[e].kind === `assistant`) return $.items[e].id;
      return ``;
    }),
    o = N(() => Gm($.items)),
    s = N(() => $.sending || $.running),
    c = gp(
      () => V(s),
      () => $.currentId,
      Ao.motion.gladMs,
    ),
    l = N(() => {
      let e = $.items[$.items.length - 1];
      return c.since && e?.kind === `assistant` && !!e.text && !$.actionError;
    }),
    u = N(() => Cg(Q.info?.model, Q.params)),
    d = N(() => $.workspaces.find((e) => e.id === $.workspace) ?? null),
    f = [`conversation.try.1`, `conversation.try.2`, `conversation.try.3`],
    p = N(() => !V(d) && !$.sending && ($.route !== `local` || Q.ready)),
    m = N(() => {
      let e = Q.plan;
      return !V(d) &&
        $.route === `local` &&
        Q.ready &&
        e?.available &&
        !e.error &&
        e.host
        ? e
        : null;
    }),
    h = N(() => {
      let e = Gd($.actionCode);
      return e ? Z(e) : $.actionError;
    }),
    g = N(
      () =>
        $.current?.title ||
        ($.currentId ? Z(`conversation.untitled`) : Z(`conversation.new`)),
    ),
    _ = P(!0);
  function v() {
    V(n) && F(_, V(n).scrollHeight - V(n).scrollTop - V(n).clientHeight < 96);
  }
  (hr(() => {
    ($.items,
      dh.list.length,
      V(n) &&
        V(_) &&
        queueMicrotask(() => V(n) && (V(n).scrollTop = V(n).scrollHeight)));
  }),
    pr(() => {
      ($.currentId, F(_, !0));
    }));
  function y() {
    (F(_, !0), V(n)?.scrollTo({ top: V(n).scrollHeight, behavior: `smooth` }));
  }
  var b = Nv(),
    x = L(b);
  lv(x, {
    get open() {
      return V(r);
    },
    set open(e) {
      F(r, e, !0);
    },
  });
  var S = z(x, 2),
    C = I(S),
    w = I(C),
    T = R(w, !0),
    E = z(w, 2),
    D = (e) => {
      var t = pv(),
        n = I(t);
      X(n, { name: `folder`, size: 13 });
      var r = z(n, 1, !0);
      (A(t),
        B(() => {
          (Y(t, `title`, V(d).path), G(r, V(d).name));
        }),
        W(e, t));
    };
  K(E, (e) => {
    V(d) && e(D);
  });
  var ee = z(E, 2),
    O = (e) => {
      var t = mv(),
        n = R(t, !0);
      (B(
        (e) => {
          (J(t, 1, `badge ${$.mode === `full` ? `warn` : ``}`), G(n, e));
        },
        [() => Z(`mode.${$.mode}`)],
      ),
        W(e, t));
    };
  K(ee, (e) => {
    $.current && $.mode !== `ask` && e(O);
  });
  var k = z(ee, 4),
    te = R(k, !0),
    ne = z(k, 2),
    re = (e) => {
      var t = hv(),
        n = I(t);
      X(n, { name: `eye`, size: 15 });
      var r = z(n, 1, !0);
      (A(t),
        B((e) => G(r, e), [() => Z(`preview.show`)]),
        H(`click`, t, () => $f.show($.currentId, V(o))),
        W(e, t));
    };
  (K(ne, (e) => {
    V(o) && !$f.open && e(re);
  }),
    A(C));
  var ie = z(C, 2),
    ae = I(ie),
    oe = I(ae),
    se = I(oe),
    ce = (e) => {
      var t = gv(),
        n = I(t),
        r = z(n),
        i = R(r, !0);
      (A(t),
        B(
          (e, t) => {
            (G(n, `${e ?? ``} `), G(i, t));
          },
          [
            () => ad(`conversation.imported`, $.imported),
            () => Z(`action.dismiss`),
          ],
        ),
        H(`click`, r, () => ($.imported = 0)),
        W(e, t));
    };
  K(se, (e) => {
    $.imported > 0 && e(ce);
  });
  var le = z(se, 2),
    ue = (e) => {
      var t = _v(),
        n = I(t),
        r = R(n),
        i = z(n, 2),
        a = R(i, !0);
      (A(t),
        B(
          (e, t) => {
            (G(r, `${e ?? ``} ${$.currentError ?? ``}`), G(a, t));
          },
          [() => Z(`conversation.openFailed`), () => Z(`action.retry`)],
        ),
        H(`click`, i, () => $.open($.currentId)),
        W(e, t));
    },
    de = (e) => {
      W(e, vv());
    },
    fe = (e) => {
      var t = Sv();
      let n;
      var r = I(t),
        i = (e) => {
          var t = yv(),
            n = L(t);
          h1(n, {
            get plan() {
              return V(m);
            },
          });
          var r = z(n, 2),
            i = R(r, !0),
            a = R(z(r, 2), !0);
          (B(
            (e, t) => {
              (G(i, e), G(a, t));
            },
            [
              () => Z(`conversation.welcome.here`),
              () =>
                Z(`conversation.welcome.loaded`, {
                  name: Np(Q.info?.model?.name ?? ``),
                }),
            ],
          ),
            W(e, t));
        },
        a = (e) => {
          var t = yv(),
            n = L(t);
          F_(n, {});
          var r = z(n, 2),
            i = R(r, !0),
            a = R(z(r, 2), !0);
          (B(
            (e, t) => {
              (G(i, e), G(a, t));
            },
            [
              () => Z(`conversation.welcome`),
              () =>
                V(d)
                  ? Z(`conversation.welcome.folder`, { name: V(d).name })
                  : Z(`conversation.welcome.plain`),
            ],
          ),
            W(e, t));
        };
      K(r, (e) => {
        V(m) ? e(i) : e(a, -1);
      });
      var o = z(r, 2),
        s = (e) => {
          var t = xv();
          (q(
            t,
            20,
            () => f,
            (e) => e,
            (e, t) => {
              var n = bv(),
                r = R(I(n), !0);
              (A(n),
                B(
                  (e, t) => {
                    (Y(n, `title`, e), G(r, t));
                  },
                  [() => Z(t), () => Z(t)],
                ),
                H(`click`, n, () => $.send(Z(t))),
                W(e, n));
            },
          ),
            A(t),
            B((e) => Y(t, `aria-label`, e), [() => Z(`conversation.try`)]),
            W(e, t));
        };
      (K(o, (e) => {
        V(p) && e(s);
      }),
        A(t),
        B(
          () =>
            (n = J(t, 1, `welcome svelte-xlflbj`, null, n, {
              machine: !!V(m),
            })),
        ),
        W(e, t));
    };
  K(le, (e) => {
    $.currentError
      ? e(ue)
      : $.loadingCurrent && $.items.length === 0
        ? e(de, 1)
        : $.items.length === 0 && dh.list.length === 0 && e(fe, 2);
  });
  var pe = z(le, 2);
  q(
    pe,
    17,
    () => V(i),
    (e) => (e.kind === `run` ? `run:${e.id}` : e.item.id),
    (e, t) => {
      var n = pa(),
        r = L(n),
        i = (e) => {
          tv(e, {
            get items() {
              return V(t).items;
            },
            get conversation() {
              return $.currentId;
            },
          });
        },
        o = (e) => {
          {
            let n = N(() => V(t).item.id === V(a));
            D0(e, {
              get item() {
                return V(t).item;
              },
              get last() {
                return V(n);
              },
            });
          }
        };
      (K(r, (e) => {
        V(t).kind === `run`
          ? e(i)
          : (V(t).item.kind === `user` ||
              V(t).item.kind === `assistant` ||
              V(t).item.kind === `notice`) &&
            e(o, 1);
      }),
        W(e, n));
    },
  );
  var me = z(pe, 2),
    he = (e) => {
      {
        let t = N(() => !V(s)),
          n = N(() => !V(s) && !c.now);
        fv(e, {
          get done() {
            return V(t);
          },
          get gone() {
            return V(n);
          },
        });
      }
    };
  (K(me, (e) => {
    (V(s) || V(l)) && e(he);
  }),
    q(
      z(me, 2),
      17,
      () => dh.list,
      (e) => e.id,
      (e, t) => {
        var n = Ov(),
          r = I(n),
          i = R(I(r), !0);
        A(r);
        var a = z(r, 2),
          o = (e) => {
            var t = Cv(),
              n = R(t, !0);
            (B((e) => G(n, e), [() => Z(`choose.pending`)]), W(e, t));
          },
          s = (e) => {
            var n = wv(),
              r = R(n, !0);
            (B(() => G(r, V(t).error)), W(e, n));
          },
          c = (e) => {
            var n = Dv(),
              r = L(n);
            (q(
              r,
              23,
              () => V(t).choices,
              (e) => e.label,
              (e, n, r) => {
                var i = Tv();
                let a;
                var o = I(i),
                  s = R(o, !0),
                  c = z(o, 2),
                  l = R(c, !0),
                  u = z(c, 2),
                  d = R(z(u, 2));
                (A(i),
                  B(
                    (e) => {
                      ((a = J(i, 1, `svelte-xlflbj`, null, a, {
                        picked: V(r) === V(t).best,
                      })),
                        G(s, V(n).label),
                        G(l, V(n).text),
                        lo(u, V(n).prob),
                        G(d, `${e ?? ``}%`));
                    },
                    [() => Math.round(100 * V(n).prob)],
                  ),
                  W(e, i));
              },
            ),
              A(r));
            var i = z(r, 2),
              a = (e) => {
                var n = Ev(),
                  r = R(n, !0);
                (B(() => G(r, V(t).metrics)), W(e, n));
              };
            (K(i, (e) => {
              V(t).metrics && e(a);
            }),
              W(e, n));
          };
        K(a, (e) => {
          V(t).pending ? e(o) : V(t).error ? e(s, 1) : V(t).choices && e(c, 2);
        });
        var l = z(a, 2),
          u = R(l, !0);
        (A(n),
          B(
            (e, r) => {
              (Y(n, `aria-label`, e), G(i, V(t).question), G(u, r));
            },
            [() => Z(`choose.result`), () => Z(`action.dismiss`)],
          ),
          H(`click`, l, () => dh.dismiss(V(t).id)),
          W(e, n));
      },
    ),
    A(oe),
    A(ae),
    bo(
      ae,
      (e) => F(n, e),
      () => V(n),
    ));
  var ge = z(ae, 2),
    _e = I(ge),
    ve = I(_e),
    ye = (e) => {
      var t = kv(),
        n = R(t);
      (B((e) => G(n, `↓ ${e ?? ``}`), [() => Z(`conversation.jump`)]),
        H(`click`, t, y),
        W(e, t));
    };
  K(ve, (e) => {
    !V(_) && $.items.length > 0 && e(ye);
  });
  var be = z(ve, 2),
    xe = (e) => {
      var t = Mv(),
        n = I(t),
        r = R(n, !0),
        i = z(n, 2),
        a = (e) => {
          var t = Av(),
            n = R(t, !0);
          (B(
            (e, r) => {
              (Y(t, `href`, e), G(n, r));
            },
            [() => Dm(`models`), () => Z(`nav.models`)],
          ),
            W(e, t));
        },
        o = (e) => {
          var t = jv(),
            n = L(t),
            r = R(n, !0),
            i = z(n, 2),
            a = (e) => {
              var t = Av(),
                n = R(t, !0);
              (B(
                (e) => {
                  (Y(t, `href`, V(u).href), G(n, e));
                },
                [() => Z(`context.raise`, { label: V(u).label })],
              ),
                W(e, t));
            };
          (K(i, (e) => {
            V(u) && e(a);
          }),
            B(
              (e, t) => {
                (Y(n, `href`, e), G(r, t));
              },
              [() => Dm(`chat`), () => Z(`conversation.new`)],
            ),
            H(`click`, n, () => $.newConversation()),
            W(e, t));
        };
      K(i, (e) => {
        $.actionCode === `no_model`
          ? e(a)
          : $.actionCode === `context_full` && e(o, 1);
      });
      var s = z(i, 2),
        c = R(s, !0);
      (A(t),
        B(
          (e) => {
            (G(r, V(h)), G(c, e));
          },
          [() => Z(`action.dismiss`)],
        ),
        H(`click`, s, () => $.clearError()),
        W(e, t));
    };
  (K(be, (e) => {
    $.actionError && e(xe);
  }),
    n0(z(be, 2), {}),
    A(_e),
    A(ge),
    A(ie),
    A(S),
    B(
      (e) => {
        (Y(w, `title`, V(g)), G(T, V(g)), G(te, e));
      },
      [() => Z(`system.show`)],
    ),
    H(`click`, k, () => F(r, !0)),
    $i(`scroll`, ae, v),
    W(e, b),
    M());
}
ea([`click`]);
function Fv(e) {
  return !!e && e !== `model`;
}
function Iv(e) {
  switch (e) {
    case `projector`:
      return Z(`role.projector`);
    case `draft`:
      return Z(`role.draft`);
    case `adapter`:
      return Z(`role.adapter`);
    case `model`:
      return Z(`role.model`);
    default:
      return Z(`role.other`);
  }
}
var Lv = 2;
function Rv(e, t, n) {
  let r = e.slice(0, Lv).join(`, `),
    i = e.length - Lv;
  return i > 0 ? Z(n, { names: r, n: i }) : Z(t, { names: r });
}
function zv(e, t) {
  return e
    ? e.length
      ? Rv(e, `models.companion.for`, `models.companion.forMore`)
      : t?.length
        ? Rv(t, `models.companion.fits`, `models.companion.fitsMore`)
        : Z(`models.companion.forNone`)
    : ``;
}
function Bv(e) {
  let t = [],
    n = [];
  for (let r of e) (Fv(r.role) ? n : t).push(r);
  return { models: t, companions: n };
}
function Vv(e) {
  return e && /^\d{4}-\d{2}-\d{2}/.test(e) ? e.slice(0, 10) : ``;
}
var Hv = U(`<li> </li>`),
  Uv = U(
    `<label class="row token svelte-1jxu5i5"><span class="muted"> </span> <input type="password" autocomplete="off" class="svelte-1jxu5i5"/></label>`,
  ),
  Wv = U(`<p class="banner error" role="alert"> </p>`),
  Gv = U(`<p class="muted"> <code> </code></p>`),
  Kv = U(`<span class="badge warn"> </span>`),
  qv = U(
    `<li class="svelte-1jxu5i5"><button type="button" class="link"> </button> <span class="muted"> <!></span> <!></li>`,
  ),
  Jv = U(`<ul class="models svelte-1jxu5i5"></ul>`),
  Yv = U(
    `<div class="opened svelte-1jxu5i5"><code class="svelte-1jxu5i5"> </code> <button type="button"> </button></div>`,
  ),
  Xv = U(`<span class="badge"> </span>`),
  Zv = U(`<span class="muted"> </span>`),
  Qv = U(`<span class="badge err svelte-1jxu5i5"> </span>`),
  $v = U(
    `<li><label class="svelte-1jxu5i5"><input type="radio" name="hf-model"/> <span class="name svelte-1jxu5i5"> </span> <!> <span class="muted"> </span> <!> <!></label></li>`,
  ),
  ey = U(
    `<details class="companions svelte-1jxu5i5"><summary class="muted svelte-1jxu5i5"> </summary> <ul class="models svelte-1jxu5i5"></ul></details>`,
  ),
  ty = U(
    `<ul class="models svelte-1jxu5i5"></ul> <!> <div class="actions svelte-1jxu5i5"><button type="button" class="primary"> <span class="visually-hidden"> </span></button> <!></div>`,
    1,
  ),
  ny = U(`<!> <!>`, 1),
  ry = U(
    `<dt class="svelte-1jxu5i5"> </dt> <dd class="svelte-1jxu5i5"> </dd> <dt class="svelte-1jxu5i5"> </dt> <dd class="svelte-1jxu5i5"> </dd> <dt class="svelte-1jxu5i5"> </dt> <dd class="svelte-1jxu5i5"> </dd>`,
    1,
  ),
  iy = U(
    `<dl class="svelte-1jxu5i5"><dt class="svelte-1jxu5i5"> </dt> <dd class="svelte-1jxu5i5"> </dd> <dt class="svelte-1jxu5i5"> </dt> <dd class="svelte-1jxu5i5"> </dd> <!> <dt class="svelte-1jxu5i5"> </dt> <dd class="svelte-1jxu5i5"> </dd></dl>`,
  ),
  ay = U(
    `<label class="with svelte-1jxu5i5"><input type="checkbox"/> <span> </span></label>`,
  ),
  oy = U(`<span class="badge ok"> </span> <span class="muted"> </span>`, 1),
  sy = U(
    `<button type="button" class="primary"> <span class="visually-hidden"> </span></button> <!>`,
    1,
  ),
  cy = U(
    `<div class="facts svelte-1jxu5i5"><p> </p> <header class="svelte-1jxu5i5"><strong> </strong> <span> </span> <!></header> <!> <p class="muted svelte-1jxu5i5"> </p> <p> </p> <!> <div class="actions svelte-1jxu5i5"><!></div></div>`,
  ),
  ly = U(
    `<section class="card hf svelte-1jxu5i5"><h3 class="svelte-1jxu5i5"> </h3> <ol class="steps svelte-1jxu5i5"></ol> <p class="muted"> </p> <form class="row svelte-1jxu5i5"><input type="text" autocomplete="off" class="svelte-1jxu5i5"/> <button type="submit" class="primary"> </button> <button type="button"> </button></form> <!> <!> <!> <!> <!></section>`,
  );
function uy(e, t) {
  j(t, !0);
  let n = P(``),
    r = P(``),
    i = P(!1),
    a = P(``),
    o = P(null),
    s = P(null),
    c = P(``),
    l = P(null),
    u = P(``),
    f = P(``),
    p = P(``),
    m = P(!0),
    h = N(() => V(o)?.find((e) => e.name === V(c)) ?? null),
    g = N(() => Bv(V(o) ?? [])),
    _ = [`find`, `pick`, `check`, `download`],
    v = N(() => (V(p) || (V(l) && V(h)) ? 3 : V(h) ? 2 : V(o) || V(s) ? 1 : 0));
  async function y(e, t) {
    (F(u, e, !0), F(f, ``));
    try {
      await t();
    } catch (e) {
      F(f, qd(e), !0);
    } finally {
      F(u, ``);
    }
  }
  function b(e = V(n), t = !1) {
    y(`list`, async () => {
      (F(l, null), F(p, ``), t || F(s, null));
      let n;
      try {
        n = await tf.hfModels(e, V(r) || void 0);
      } catch (t) {
        if (!(t instanceof Jd) || t.code !== `not_a_repo`) throw t;
        (F(o, null), F(s, (await tf.hfSearch(e, V(r) || void 0)).repos, !0));
        return;
      }
      (F(o, n.models, !0),
        F(a, n.repo, !0),
        F(
          c,
          n.file && n.models.some((e) => e.name === n.file)
            ? n.file
            : n.models.length === 1
              ? n.models[0].name
              : ``,
          !0,
        ));
    });
  }
  function x() {
    return {
      repo: V(a),
      name: V(c),
      projector: V(m),
      ...(V(r) ? { token: V(r) } : {}),
    };
  }
  function S() {
    y(`inspect`, async () => {
      F(l, await tf.hfInspect(x()), !0);
    });
  }
  function C() {
    y(`add`, async () => {
      let e = await tf.hfAdd(x());
      (await t.onAdded(e.id), F(p, e.id, !0));
    });
  }
  function w(e) {
    b(e.id, !0);
  }
  function T() {
    (F(o, null), F(a, ``), F(c, ``), F(l, null), F(p, ``));
  }
  function E(e) {
    (F(c, e, !0), F(m, !0), F(l, null), F(p, ``));
  }
  function D(e) {
    return e.verdict.fit
      ? Op(e.verdict.fit)
      : e.verdict.mode === `streams`
        ? `ok`
        : e.verdict.mode === `not readable` || e.verdict.mode === `not a model`
          ? `err`
          : `warn`;
  }
  var ee = ly(),
    O = I(ee),
    k = R(O, !0),
    te = z(O, 2);
  (q(
    te,
    22,
    () => _,
    (e) => e,
    (e, t, n) => {
      var r = Hv();
      let i;
      var a = R(r);
      (B(
        (e) => {
          (Y(r, `aria-current`, V(n) === V(v) ? `step` : void 0),
            (i = J(r, 1, `svelte-1jxu5i5`, null, i, {
              done: V(n) < V(v),
              current: V(n) === V(v),
            })),
            G(a, `${V(n) + 1} ${e ?? ``}`));
        },
        [() => Z(`hf.step.${t}`)],
      ),
        W(e, r));
    },
  ),
    A(te));
  var ne = z(te, 2),
    re = R(ne, !0),
    ie = z(ne, 2),
    ae = I(ie);
  co(ae);
  var oe = z(ae, 2),
    se = R(oe, !0),
    ce = z(oe, 2),
    le = R(ce, !0);
  A(ie);
  var ue = z(ie, 2),
    de = (e) => {
      var t = Uv(),
        n = I(t),
        i = R(n, !0),
        a = z(n, 2);
      (co(a),
        A(t),
        B(
          (e, t) => {
            (G(i, e), Y(a, `aria-label`, t));
          },
          [() => Z(`hf.token.help`), () => Z(`hf.token.label`)],
        ),
        ho(
          a,
          () => V(r),
          (e) => F(r, e),
        ),
        W(e, t));
    };
  K(ue, (e) => {
    V(i) && e(de);
  });
  var fe = z(ue, 2),
    pe = (e) => {
      var t = Wv(),
        n = R(t, !0);
      (B((e) => G(n, e), [() => Z(`hf.failed`, { error: V(f) })]), W(e, t));
    };
  K(fe, (e) => {
    V(f) && e(pe);
  });
  var me = z(fe, 2),
    he = (e) => {
      var t = pa(),
        r = L(t),
        i = (e) => {
          var t = Gv(),
            r = I(t),
            i = R(z(r), !0);
          (A(t),
            B(
              (e) => {
                (G(r, `${e ?? ``} `), G(i, V(n)));
              },
              [() => Z(`hf.noMatch`)],
            ),
            W(e, t));
        },
        a = (e) => {
          var t = Jv();
          (q(
            t,
            21,
            () => V(s),
            (e) => e.id,
            (e, t) => {
              var n = qv(),
                r = I(n),
                i = R(r, !0),
                a = z(r, 2),
                o = I(a, !0),
                s = z(o),
                c = (e) => {
                  var n = fa();
                  (B(
                    (e) => G(n, `, ${e ?? ``}`),
                    [() => Z(`hf.hit.updated`, { date: Vv(V(t).modified) })],
                  ),
                    W(e, n));
                },
                l = N(() => Vv(V(t).modified));
              (K(s, (e) => {
                V(l) && e(c);
              }),
                A(a));
              var u = z(a, 2),
                d = (e) => {
                  var t = Kv(),
                    n = R(t, !0);
                  (B(
                    (e, r) => {
                      (Y(t, `title`, e), G(n, r));
                    },
                    [() => Z(`hf.gated.title`), () => Z(`hf.gated`)],
                  ),
                    W(e, t));
                };
              (K(u, (e) => {
                V(t).gated && e(d);
              }),
                A(n),
                B(
                  (e) => {
                    (G(i, V(t).id), G(o, e));
                  },
                  [
                    () =>
                      Z(`hf.hit.stats`, {
                        downloads: Lf(V(t).downloads, 0),
                        likes: Lf(V(t).likes, 0),
                      }),
                  ],
                ),
                H(`click`, r, () => w(V(t))),
                W(e, n));
            },
          ),
            A(t),
            B((e) => Y(t, `aria-label`, e), [() => Z(`hf.found`)]),
            W(e, t));
        };
      (K(r, (e) => {
        V(s).length === 0 ? e(i) : e(a, -1);
      }),
        W(e, t));
    };
  K(me, (e) => {
    V(s) && !V(o) && e(he);
  });
  var ge = z(me, 2),
    _e = (e) => {
      var t = ny(),
        n = L(t),
        r = (e) => {
          var t = Yv(),
            n = I(t),
            r = R(n, !0),
            i = z(n, 2),
            o = R(i, !0);
          (A(t),
            B(
              (e) => {
                (G(r, V(a)), G(o, e));
              },
              [() => Z(`hf.back`)],
            ),
            H(`click`, i, T),
            W(e, t));
        };
      K(n, (e) => {
        V(s) && e(r);
      });
      var i = z(n, 2),
        l = (e) => {
          var t = Gv(),
            n = I(t),
            r = R(z(n), !0);
          (A(t),
            B(
              (e) => {
                (G(n, `${e ?? ``} `), G(r, V(a)));
              },
              [() => Z(`hf.noFiles`)],
            ),
            W(e, t));
        },
        f = (e) => {
          let t = (e, t = d) => {
            var n = $v();
            let r;
            var i = I(n),
              a = I(i);
            co(a);
            var o = z(a, 2),
              s = R(o, !0),
              l = z(o, 2),
              u = (e) => {
                var n = Xv(),
                  r = R(n, !0);
                (B(() => G(r, t().quant)), W(e, n));
              };
            K(l, (e) => {
              t().quant && e(u);
            });
            var f = z(l, 2),
              p = R(f, !0),
              m = z(f, 2),
              h = (e) => {
                var n = Zv(),
                  r = R(n, !0);
                (B(
                  (e) => G(r, e),
                  [
                    () =>
                      Z(`hf.shards`, { have: t().files.length, n: t().count }),
                  ],
                ),
                  W(e, n));
              };
            K(m, (e) => {
              t().count > 1 && e(h);
            });
            var g = z(m, 2),
              _ = (e) => {
                var t = Qv(),
                  n = R(t, !0);
                (B((e) => G(n, e), [() => Z(`hf.incomplete`)]), W(e, t));
              };
            (K(g, (e) => {
              t().complete || e(_);
            }),
              A(i),
              A(n),
              B(
                (e) => {
                  ((r = J(n, 1, `svelte-1jxu5i5`, null, r, {
                    chosen: t().name === V(c),
                  })),
                    lo(a, t().name),
                    uo(a, t().name === V(c)),
                    G(s, t().name),
                    G(p, e));
                },
                [() => Ff(t().bytes)],
              ),
              H(`change`, a, () => E(t().name)),
              W(e, n));
          };
          var n = ty(),
            r = L(n);
          (q(
            r,
            21,
            () => V(g).models,
            (e) => e.name,
            (e, n) => {
              t(e, () => V(n));
            },
          ),
            A(r));
          var i = z(r, 2),
            o = (e) => {
              var n = ey(),
                r = I(n),
                i = R(r, !0),
                o = z(r, 2);
              (q(
                o,
                21,
                () => V(g).companions,
                (e) => e.name,
                (e, n) => {
                  t(e, () => V(n));
                },
              ),
                A(o),
                A(n),
                B(
                  (e, t) => {
                    (G(i, e), Y(o, `aria-label`, t));
                  },
                  [
                    () => ad(`hf.companions`, V(g).companions.length),
                    () => Z(`hf.companionsIn`, { repo: V(a) }),
                  ],
                ),
                W(e, n));
            };
          K(i, (e) => {
            V(g).companions.length && e(o);
          });
          var s = z(i, 2),
            l = I(s),
            f = I(l, !0),
            p = R(z(f), !0);
          A(l);
          var m = z(l, 2),
            _ = (e) => {
              var t = Zv(),
                n = R(t, !0);
              (B((e) => G(n, e), [() => Z(`hf.pickFirst`)]), W(e, t));
            };
          (K(m, (e) => {
            V(h) || e(_);
          }),
            A(s),
            B(
              (e, t) => {
                (Y(r, `aria-label`, e),
                  (l.disabled = !V(h) || V(u) !== ``),
                  G(f, t),
                  G(p, V(c)));
              },
              [
                () => Z(`hf.modelsIn`, { repo: V(a) }),
                () => (V(u) === `inspect` ? Z(`hf.reading`) : Z(`hf.check`)),
              ],
            ),
            H(`click`, l, S),
            W(e, n));
        };
      (K(i, (e) => {
        V(o).length === 0 ? e(l) : e(f, -1);
      }),
        W(e, t));
    };
  K(ge, (e) => {
    V(o) && e(_e);
  });
  var ve = z(ge, 2),
    ye = (e) => {
      let t = N(() => V(l));
      var n = cy(),
        r = I(n),
        i = R(r, !0),
        a = z(r, 2),
        o = I(a),
        s = R(o, !0),
        c = z(o, 2),
        d = R(c, !0),
        f = z(c, 2),
        g = (e) => {
          var n = Xv(),
            r = R(n, !0);
          (B((e) => G(r, e), [() => Iv(V(t).model.role)]), W(e, n));
        };
      (K(f, (e) => {
        V(t).model.role && V(t).model.role !== `model` && e(g);
      }),
        A(a));
      var _ = z(a, 2),
        v = (e) => {
          var n = iy(),
            r = I(n),
            i = R(r, !0),
            a = z(r, 2),
            o = R(a, !0),
            s = z(a, 2),
            c = R(s, !0),
            l = z(s, 2),
            u = R(l, !0),
            d = z(l, 2),
            f = (e) => {
              var n = ry(),
                r = L(n),
                i = R(r, !0),
                a = z(r, 2),
                o = R(a, !0),
                s = z(a, 2),
                c = R(s, !0),
                l = z(s, 2),
                u = R(l, !0),
                d = z(l, 2),
                f = R(d, !0),
                p = R(z(d, 2), !0);
              (B(
                (e, t, n, r, a, s) => {
                  (G(i, e), G(o, t), G(c, n), G(u, r), G(f, a), G(p, s));
                },
                [
                  () => Z(`hf.fact.layers`),
                  () =>
                    Z(`hf.fact.layers.value`, {
                      n: V(t).model.n_layer,
                      moe: V(t).model.n_moe_layer,
                    }),
                  () => Z(`hf.fact.resident`),
                  () => Ff(V(t).model.resident_bytes ?? V(t).model.dense_bytes),
                  () => Z(`hf.fact.flash`),
                  () =>
                    Z(`hf.fact.flash.value`, {
                      size: Ff(V(t).model.expert_bytes),
                      token: Ff(V(t).model.token_cycle_bytes),
                    }),
                ],
              ),
                W(e, n));
            };
          K(d, (e) => {
            V(t).model.streamable && e(f);
          });
          var p = z(d, 2),
            m = R(p, !0),
            h = R(z(p, 2), !0);
          (A(n),
            B(
              (e, n, r, a, s) => {
                (G(i, e),
                  G(o, V(t).model.arch || `?`),
                  G(c, n),
                  G(u, r),
                  G(m, a),
                  G(h, s));
              },
              [
                () => Z(`hf.fact.arch`),
                () => Z(`hf.fact.experts`),
                () =>
                  V(t).model.is_moe
                    ? Z(`hf.fact.experts.value`, {
                        n: V(t).model.n_expert,
                        used: V(t).model.n_expert_used,
                      })
                    : Z(`hf.fact.dense`),
                () => Z(`hf.fact.disk`),
                () =>
                  V(t).files > 1
                    ? Z(`hf.fact.disk.files`, {
                        size: Ff(V(t).bytes),
                        n: V(t).files,
                      })
                    : Ff(V(t).bytes),
              ],
            ),
            W(e, n));
        };
      K(_, (e) => {
        V(t).model.readable && e(v);
      });
      var y = z(_, 2),
        b = R(y, !0),
        x = z(y, 2),
        w = R(x, !0),
        T = z(x, 2),
        E = (e) => {
          var t = ay(),
            n = I(t);
          co(n);
          var r = R(z(n, 2), !0);
          (A(t),
            B(
              (e) => {
                ((n.disabled = V(u) !== ``), G(r, e));
              },
              [() => Z(`hf.projector`, { size: Ff(V(h).projector.bytes) })],
            ),
            H(`change`, n, S),
            go(
              n,
              () => V(m),
              (e) => F(m, e),
            ),
            W(e, t));
        };
      K(T, (e) => {
        V(h).projector && !V(p) && e(E);
      });
      var ee = z(T, 2),
        O = I(ee),
        k = (e) => {
          var t = oy(),
            n = L(t),
            r = R(n, !0),
            i = R(z(n, 2), !0);
          (B(
            (e, t) => {
              (G(r, e), G(i, t));
            },
            [() => Z(`hf.downloading`), () => Z(`hf.downloading.help`)],
          ),
            W(e, t));
        },
        te = (e) => {
          var n = sy(),
            r = L(n),
            i = I(r, !0),
            a = R(z(i), !0);
          A(r);
          var o = z(r, 2),
            s = (e) => {
              var t = Zv(),
                n = R(t, !0);
              (B((e) => G(n, e), [() => Z(`hf.shardsMissing`)]), W(e, t));
            };
          (K(o, (e) => {
            V(h).complete || e(s);
          }),
            B(
              (e) => {
                ((r.disabled =
                  !V(t).verdict.downloadable || !V(h).complete || V(u) !== ``),
                  G(i, e),
                  G(a, V(t).name));
              },
              [() => (V(u) === `add` ? Z(`hf.starting`) : Z(`hf.download`))],
            ),
            H(`click`, r, C),
            W(e, n));
        };
      (K(O, (e) => {
        V(p) ? e(k) : e(te, -1);
      }),
        A(ee),
        A(n),
        B(
          (e, n) => {
            (J(r, 1, `headline ${e ?? ``}`, `svelte-1jxu5i5`),
              G(i, V(t).verdict.headline || V(t).verdict.mode),
              G(s, V(t).name),
              J(c, 1, `badge ${n ?? ``}`, `svelte-1jxu5i5`),
              G(d, V(t).verdict.mode),
              G(b, V(t).verdict.memory),
              J(
                x,
                1,
                Da(V(t).verdict.downloadable ? `muted` : `err`),
                `svelte-1jxu5i5`,
              ),
              G(w, V(t).verdict.disk));
          },
          [() => D(V(t)), () => D(V(t))],
        ),
        W(e, n));
    };
  (K(ve, (e) => {
    V(l) && V(h) && e(ye);
  }),
    A(ee),
    B(
      (e, t, n, r, i, a, o, s) => {
        (G(k, e),
          Y(te, `aria-label`, t),
          G(re, n),
          Y(ae, `placeholder`, r),
          Y(ae, `aria-label`, i),
          (oe.disabled = a),
          G(se, o),
          G(le, s));
      },
      [
        () => Z(`hf.title`),
        () => Z(`hf.steps`),
        () => Z(`hf.lead`),
        () => Z(`hf.repo.placeholder`),
        () => Z(`hf.repo.label`),
        () => !V(n).trim() || V(u) !== ``,
        () => (V(u) === `list` ? Z(`hf.looking`) : Z(`hf.find`)),
        () => (V(i) ? Z(`hf.token.hide`) : Z(`hf.token`)),
      ],
    ),
    $i(`submit`, ie, (e) => {
      (e.preventDefault(), b());
    }),
    ho(
      ae,
      () => V(n),
      (e) => F(n, e),
    ),
    H(`click`, ce, () => F(i, !V(i))),
    W(e, ee),
    M());
}
ea([`click`, `change`]);
var dy = U(`<button type="button"> </button>`),
  fy = U(`<p role="status"> </p>`),
  py = U(
    `<div class="cache svelte-f28pfa"><p class="svelte-f28pfa"> <code> </code></p> <button type="button"> </button></div>`,
  ),
  my = U(`<button type="button" class="primary"> </button>`),
  hy = U(
    `<form class="row svelte-f28pfa"><input autocomplete="off" class="svelte-f28pfa"/> <button type="submit" class="primary"> </button></form>`,
  ),
  gy = U(`<p class="banner error svelte-f28pfa" role="alert"> </p>`),
  _y = U(`<p class="lead svelte-f28pfa"> </p> <!> <!> <!> <!>`, 1);
function vy(e, t) {
  j(t, !0);
  let n = Do(t, `open`, 15, !1),
    r = P(``),
    i = P(!1),
    a = P(``),
    o = P(null);
  pr(() => {
    n() && (F(r, ``), F(a, ``), F(o, null));
  });
  async function s(e) {
    (F(i, !0), F(a, ``));
    let n = new Set(t.data.folders?.chosen_scan_dirs ?? []);
    try {
      let i = await tf.setModelFolders({ scan_dirs: [...n, e] });
      t.onChanged(i);
      let a = i.folders?.chosen_scan_dirs.find((e) => !n.has(e)) ?? e;
      (F(
        o,
        { dir: a, n: i.local.filter((e) => e.dir === a && !Fv(e.role)).length },
        !0,
      ),
        F(r, ``));
    } catch (e) {
      F(a, qd(e), !0);
    } finally {
      F(i, !1);
    }
  }
  async function c() {
    let e = await _h.pickFolder();
    e && (await s(e));
  }
  function l(e) {
    (e.preventDefault(), V(r).trim() && s(V(r).trim()));
  }
  {
    let u = (e) => {
        var t = dy(),
          r = R(t, !0);
        (B(
          (e) => G(r, e),
          [() => (V(o) ? Z(`action.done`) : Z(`action.cancel`))],
        ),
          H(`click`, t, () => n(!1)),
          W(e, t));
      },
      d = N(() => Z(`addFolder.title`));
    I1(e, {
      get title() {
        return V(d);
      },
      get open() {
        return n();
      },
      set open(e) {
        n(e);
      },
      actions: u,
      children: (e, n) => {
        var u = _y(),
          d = L(u),
          f = R(d, !0),
          p = z(d, 2),
          m = (e) => {
            var t = fy(),
              n = R(t, !0);
            (B(
              (e) => {
                (J(t, 1, `banner ${V(o).n ? `info` : `warn`}`, `svelte-f28pfa`),
                  G(n, e));
              },
              [
                () =>
                  V(o).n
                    ? ad(`addFolder.found`, V(o).n, { dir: V(o).dir })
                    : Z(`addFolder.none`, { dir: V(o).dir }),
              ],
            ),
              W(e, t));
          };
        K(p, (e) => {
          V(o) && e(m);
        });
        var h = z(p, 2),
          g = (e) => {
            let n = N(() => t.data.folders.hf_cache);
            var r = py(),
              a = I(r),
              o = I(a),
              c = R(z(o), !0);
            A(a);
            var l = z(a, 2),
              u = R(l, !0);
            (A(r),
              B(
                (e, t) => {
                  (G(o, `${e ?? ``} `),
                    G(c, V(n)),
                    (l.disabled = V(i)),
                    G(u, t));
                },
                [
                  () => Z(`addFolder.hfCache`),
                  () => Z(`addFolder.hfCache.add`),
                ],
              ),
              H(`click`, l, () => s(V(n))),
              W(e, r));
          };
        K(h, (e) => {
          t.data.folders?.hf_cache && e(g);
        });
        var _ = z(h, 2),
          v = (e) => {
            var t = my(),
              n = R(t, !0);
            (B(
              (e) => {
                ((t.disabled = V(i)), G(n, e));
              },
              [() => (V(o) ? Z(`addFolder.another`) : Z(`addFolder.choose`))],
            ),
              H(`click`, t, c),
              W(e, t));
          },
          y = N(() => hh()),
          b = (e) => {
            var t = hy(),
              n = I(t);
            (co(n), Fr(n, !0));
            var a = z(n, 2),
              o = R(a, !0);
            (A(t),
              B(
                (e, t, r, i) => {
                  (Y(n, `placeholder`, e),
                    Y(n, `aria-label`, t),
                    (a.disabled = r),
                    G(o, i));
                },
                [
                  () => Z(`folders.path.scan`),
                  () => Z(`folders.path.scan`),
                  () => !V(r).trim() || V(i),
                  () => Z(`folders.addOne`),
                ],
              ),
              $i(`submit`, t, l),
              ho(
                n,
                () => V(r),
                (e) => F(r, e),
              ),
              W(e, t));
          };
        K(_, (e) => {
          V(y) ? e(v) : e(b, -1);
        });
        var x = z(_, 2),
          S = (e) => {
            var t = gy(),
              n = R(t, !0);
            (B(() => G(n, V(a))), W(e, t));
          };
        (K(x, (e) => {
          V(a) && e(S);
        }),
          B((e) => G(f, e), [() => Z(`addFolder.what`)]),
          W(e, u));
      },
      $$slots: { actions: !0, default: !0 },
    });
  }
  M();
}
ea([`click`]);
function yy(e) {
  if (e?.state !== `done`) return ``;
  let t = e.check.verdict.tone;
  return t === `ok` || t === `warn` || t === `err` ? t : ``;
}
function by(e) {
  return e.verdict.summary || e.verdict.headline || e.verdict.mode;
}
function xy(e) {
  return !e || e.state === `pending`
    ? !1
    : e.state === `failed` || e.check.verdict.downloadable;
}
function Sy(e) {
  let t = e.verdict.fit ?? ``,
    n = e.bytes,
    r = e.machine?.budget_if_loaded || e.machine?.residency_budget || 0,
    i = (e) => ({ kind: e, held: null, heldBytes: 0, streamedBytes: 0 });
  if (t === `no_disk`) return i(`noDisk`);
  if (t === `not_a_model`) return i(`notModel`);
  if (!(r > 0) || !(n > 0)) return i(`unknown`);
  let a = Math.min(n, r),
    o = { held: a / n, heldBytes: a, streamedBytes: n - a };
  return t === `will_not_fit`
    ? { kind: `tooLarge`, ...o }
    : n <= r
      ? { kind: `whole`, ...o }
      : { kind: t === `fits` ? `streams` : `reads`, ...o };
}
var Cy = da(
    `<rect class="zone svelte-15yjn1u"></rect><line class="pace svelte-15yjn1u"></line><text class="pace-label svelte-15yjn1u"> </text>`,
    1,
  ),
  wy = da(
    `<line class="axis svelte-15yjn1u"></line><text text-anchor="middle" class="tick svelte-15yjn1u"> </text>`,
    1,
  ),
  Ty = da(
    `<line class="grid svelte-15yjn1u"></line><text text-anchor="end" class="tick svelte-15yjn1u"> </text>`,
    1,
  ),
  Ey = da(
    `<g role="button" tabindex="0"><rect class="svelte-15yjn1u"></rect><title> </title></g>`,
  ),
  Dy = da(
    `<svg class="chart svelte-15yjn1u" role="img"><!><!><!><line class="axis svelte-15yjn1u"></line><text text-anchor="middle" class="axis-label svelte-15yjn1u"> </text><text text-anchor="middle" class="axis-label svelte-15yjn1u"> </text><!></svg>`,
  );
function Oy(e, t) {
  j(t, !0);
  let n = Do(t, `selected`, 3, ``),
    r = { l: 44, r: 6, t: 12, b: 34 },
    i = (e) => {
      if (e.tone === `err`) return `err`;
      if (!e.check) return ``;
      let t = Sy(e.check).kind;
      return t === `whole`
        ? `held`
        : t === `streams` || t === `reads`
          ? `streamed`
          : ``;
    },
    a = N(() => t.rows.filter((e) => e.tokS && e.tokS > 0 && e.params > 0)),
    o = N(() => hm(t.rows)),
    s = Math.log10,
    c = N(() => {
      let e = V(a)
        .map((e) => s(e.tokS))
        .concat(V(o) ? [s(V(o))] : []);
      return [Math.min(...e) - 0.15, Math.max(...e) + 0.15];
    }),
    l = N(() => {
      let e = V(a).map((e) => s(e.params));
      return [Math.min(...e) - 0.15, Math.max(...e) + 0.15];
    }),
    u = (e) =>
      r.l + ((s(e) - V(c)[0]) / (V(c)[1] - V(c)[0])) * (256 - r.l - r.r),
    d = (e) =>
      220 - r.b - ((s(e) - V(l)[0]) / (V(l)[1] - V(l)[0])) * (220 - r.t - r.b),
    f = (e, t) => {
      let n = [];
      for (let r = Math.floor(e); r <= Math.ceil(t); r++)
        for (let i of [1, 2, 5]) {
          let a = i * 10 ** r;
          s(a) >= e && s(a) <= t && n.push(a);
        }
      return n;
    },
    p = (e) => (e === n() ? 7 : 5);
  var m = pa(),
    h = L(m),
    g = (e) => {
      var s = Dy();
      Y(s, `viewBox`, `0 0 256 220`);
      var m = I(s),
        h = (e) => {
          var t = Cy(),
            n = L(t),
            i = z(n),
            a = z(i),
            s = R(a, !0);
          (B(
            (e, t, o, c, l, u) => {
              (Y(n, `x`, e),
                Y(n, `y`, r.t),
                Y(n, `width`, t),
                Y(n, `height`, 220 - r.t - r.b),
                Y(i, `x1`, o),
                Y(i, `x2`, c),
                Y(i, `y1`, r.t),
                Y(i, `y2`, 220 - r.b),
                Y(a, `x`, l),
                Y(a, `y`, r.t + 12),
                G(s, u));
            },
            [
              () => u(V(o)),
              () => 256 - r.r - u(V(o)),
              () => u(V(o)),
              () => u(V(o)),
              () => u(V(o)) + 6,
              () => Z(`advisor.chart.pace`),
            ],
          ),
            W(e, t));
        };
      K(m, (e) => {
        V(o) && e(h);
      });
      var g = z(m);
      q(
        g,
        16,
        () => f(V(c)[0], V(c)[1]),
        (e) => e,
        (e, t) => {
          var n = wy(),
            i = L(n),
            a = z(i),
            o = R(a, !0);
          (B(
            (e, n, s) => {
              (Y(i, `x1`, e),
                Y(i, `x2`, n),
                Y(i, `y1`, 220 - r.b),
                Y(i, `y2`, 220 - r.b + 4),
                Y(a, `x`, s),
                Y(a, `y`, 220 - r.b + 16),
                G(o, t));
            },
            [() => u(t), () => u(t), () => u(t)],
          ),
            W(e, n));
        },
      );
      var _ = z(g);
      q(
        _,
        16,
        () => f(V(l)[0], V(l)[1]),
        (e) => e,
        (e, t) => {
          var n = Ty(),
            i = L(n),
            a = z(i),
            o = R(a, !0);
          (B(
            (e, t, n, s) => {
              (Y(i, `x1`, r.l - 4),
                Y(i, `x2`, 256 - r.r),
                Y(i, `y1`, e),
                Y(i, `y2`, t),
                Y(a, `x`, r.l - 8),
                Y(a, `y`, n),
                G(o, s));
            },
            [() => d(t), () => d(t), () => d(t) + 4, () => xm(t)],
          ),
            W(e, n));
        },
      );
      var v = z(_),
        y = z(v);
      Y(y, `y`, 214);
      var b = R(y, !0),
        x = z(y);
      Y(x, `x`, 10);
      var S = R(x, !0);
      (q(
        z(x),
        17,
        () => V(a),
        (e) => e.id,
        (e, r) => {
          var a = Ey();
          let o;
          var s = I(a),
            c = R(z(s), !0);
          (A(a),
            B(
              (e, t, i, l, u) => {
                ((o = J(a, 0, `pt ${e ?? ``}`, `svelte-15yjn1u`, o, {
                  sel: V(r).id === n(),
                })),
                  Y(a, `aria-label`, V(r).title),
                  Y(s, `x`, t),
                  Y(s, `y`, i),
                  Y(s, `width`, l),
                  Y(s, `height`, u),
                  G(c, V(r).title));
              },
              [
                () => i(V(r)),
                () => u(V(r).tokS) - p(V(r).id),
                () => d(V(r).params) - p(V(r).id),
                () => 2 * p(V(r).id),
                () => 2 * p(V(r).id),
              ],
            ),
            H(`click`, a, () => t.onPick?.(V(r).id)),
            H(`keydown`, a, (e) => e.key === `Enter` && t.onPick?.(V(r).id)),
            W(e, a));
        },
      ),
        A(s),
        B(
          (e, t, n) => {
            (Y(s, `aria-label`, e),
              Y(v, `x1`, r.l),
              Y(v, `x2`, 256 - r.r),
              Y(v, `y1`, 220 - r.b),
              Y(v, `y2`, 220 - r.b),
              Y(y, `x`, (r.l + 256 - r.r) / 2),
              G(b, t),
              Y(x, `y`, (r.t + 220 - r.b) / 2),
              Y(x, `transform`, `rotate(-90 10 ${(r.t + 220 - r.b) / 2})`),
              G(S, n));
          },
          [
            () => Z(`advisor.chart.label`),
            () => Z(`advisor.chart.x`),
            () => Z(`advisor.chart.y`),
          ],
        ),
        W(e, s));
    };
  (K(h, (e) => {
    V(a).length >= 1 && e(g);
  }),
    W(e, m),
    M());
}
ea([`click`, `keydown`]);
var ky = 4,
  Ay = new (class {
    #e = P(pn({}));
    get checks() {
      return V(this.#e);
    }
    set checks(e) {
      F(this.#e, e, !0);
    }
    #t = P(null);
    get discovered() {
      return V(this.#t);
    }
    set discovered(e) {
      F(this.#t, e, !0);
    }
    queue = [];
    running = 0;
    want(e, t) {
      t && !this.checks[t] && this.queue.unshift(t);
      for (let t of e)
        !this.checks[t] && !this.queue.includes(t) && this.queue.push(t);
      this.pump();
    }
    async discover(e = !1) {
      try {
        ((this.discovered = await tf.discover(e)),
          this.want(this.discovered.models.map((e) => e.id)));
      } catch {}
    }
    warmed = !1;
    #n = P(``);
    get warmError() {
      return V(this.#n);
    }
    set warmError(e) {
      F(this.#n, e, !0);
    }
    warm() {
      this.warmed ||
        ((this.warmed = !0),
        tf
          .models()
          .then((e) => {
            ((this.warmError = ``), this.want(e.catalog.map((e) => e.id)));
          })
          .catch((e) => {
            ((this.warmed = !1), (this.warmError = qd(e)));
          })
          .finally(() => this.discover()));
    }
    measured = ``;
    stale = new Set();
    generation = 0;
    measuredAs(e) {
      if (e === this.measured || e === ``) return;
      let t = this.measured !== `` || Object.keys(this.checks).length > 0;
      if (((this.measured = e), t)) {
        this.generation++;
        for (let e of Object.keys(this.checks)) this.stale.add(e);
        ((this.queue = [
          ...this.stale,
          ...this.queue.filter((e) => !this.stale.has(e)),
        ]),
          this.pump());
      }
    }
    pump() {
      for (; this.running < ky && this.queue.length; ) {
        let e = this.queue.shift();
        if (this.checks[e] && !this.stale.has(e)) continue;
        let t = this.stale.delete(e) && this.checks[e]?.state === `done`;
        (t || (this.checks[e] = { state: `pending` }), this.running++);
        let n = this.generation,
          r = (t) => {
            (n !== this.generation && this.stale.has(e)) ||
              (this.checks[e] = t);
          };
        tf.inspectEntry(e)
          .then(
            (e) => r({ state: `done`, check: e }),
            (e) => {
              t || r({ state: `failed`, why: qd(e) });
            },
          )
          .finally(() => {
            (this.running--, this.pump());
          });
      }
    }
  })(),
  jy = U(
    `<!> <p class="legend small svelte-bcs501"><span class="svelte-bcs501"><i class="key held svelte-bcs501"></i> </span> <span class="svelte-bcs501"><i class="key streamed svelte-bcs501"></i> </span></p>`,
    1,
  ),
  My = U(`<p class="muted small"> </p>`),
  Ny = U(`<p class="muted svelte-bcs501"> </p>`),
  Py = U(
    `<details class="why small svelte-bcs501"><summary class="muted svelte-bcs501"> </summary> <!> <!> <!> <!></details>`,
  ),
  Fy = U(`<p> </p> <!>`, 1),
  Iy = U(`<p class="muted small svelte-bcs501"> </p>`),
  Ly = U(
    `<div class="focus svelte-bcs501" aria-live="polite"><strong> </strong> <!></div>`,
  ),
  Ry = U(
    `<aside class="panel svelte-bcs501"><h2 class="svelte-bcs501"> </h2> <!> <!></aside>`,
  );
function zy(e, t) {
  j(t, !0);
  let n = N(() => (t.focus ? Ay.checks[t.focus.id] : void 0));
  var r = Ry(),
    i = I(r),
    a = R(i, !0),
    o = z(i, 2),
    s = (e) => {
      var n = jy(),
        r = L(n);
      {
        let e = N(() => t.focus?.id ?? ``);
        Oy(r, {
          get rows() {
            return t.rows;
          },
          get selected() {
            return V(e);
          },
          get onPick() {
            return t.onPick;
          },
        });
      }
      var i = z(r, 2),
        a = I(i),
        o = z(I(a), 1, !0);
      A(a);
      var s = z(a, 2),
        c = z(I(s), 1, !0);
      (A(s),
        A(i),
        B(
          (e, t) => {
            (G(o, e), G(c, t));
          },
          [() => Z(`advisor.fit.whole`), () => Z(`advisor.fit.streams`)],
        ),
        W(e, n));
    },
    c = (e) => {
      var t = My(),
        n = R(t, !0);
      (B((e) => G(n, e), [() => Z(`advisor.noSpeed`)]), W(e, t));
    };
  K(o, (e) => {
    t.priced ? e(s) : e(c, -1);
  });
  var l = z(o, 2),
    u = (e) => {
      var r = Ly(),
        i = I(r),
        a = R(i, !0),
        o = z(i, 2),
        s = (e) => {
          let r = N(() => V(n).check.estimate);
          var i = Fy(),
            a = L(i);
          let o;
          var s = R(a, !0),
            c = z(a, 2),
            l = (e) => {
              var t = Py(),
                i = I(t),
                a = R(i, !0),
                o = z(i, 2),
                s = (e) => {
                  var t = Ny(),
                    r = R(t, !0);
                  (B(() => G(r, V(n).check.model.size_text)), W(e, t));
                };
              K(o, (e) => {
                V(n).check.model?.size_text && e(s);
              });
              var c = z(o, 2),
                l = (e) => {
                  var t = Ny(),
                    n = R(t, !0);
                  (B(() => G(n, V(r).scope_text)), W(e, t));
                };
              K(c, (e) => {
                V(r)?.scope_text && e(l);
              });
              var u = z(c, 2),
                d = (e) => {
                  var t = Ny(),
                    n = R(t, !0);
                  (B(
                    (e) => G(n, e),
                    [
                      () =>
                        Z(`advisor.calibrated`, {
                          share: Math.round(100 * V(r).calibration),
                          planned: q_(V(r).planned_tok_s),
                        }),
                    ],
                  ),
                    W(e, t));
                };
              K(u, (e) => {
                V(r)?.calibration && V(r).planned_tok_s && e(d);
              });
              var f = z(u, 2),
                p = (e) => {
                  var t = Ny(),
                    n = R(t, !0);
                  (B((e) => G(n, e), [() => Z(`advisor.kept`)]), W(e, t));
                };
              (K(f, (e) => {
                V(r)?.kept && e(p);
              }),
                A(t),
                B((e) => G(a, e), [() => Z(`advisor.details`)]),
                W(e, t));
            };
          (K(c, (e) => {
            (V(n).check.model?.size_text ||
              V(r)?.scope_text ||
              V(r)?.calibration ||
              V(r)?.kept) &&
              e(l);
          }),
            B(
              (e) => {
                ((o = J(a, 1, `svelte-bcs501`, null, o, {
                  bad: t.focus.tone === `err`,
                })),
                  G(s, e));
              },
              [() => by(V(n).check)],
            ),
            W(e, i));
        },
        c = (e) => {
          var t = Iy(),
            n = R(t, !0);
          (B((e) => G(n, e), [() => Z(`advisor.failed`)]), W(e, t));
        };
      (K(o, (e) => {
        V(n)?.state === `done` ? e(s) : V(n)?.state === `failed` && e(c, 1);
      }),
        A(r),
        B((e) => G(a, e), [() => Np(t.focus.title)]),
        W(e, r));
    };
  (K(l, (e) => {
    t.focus && e(u);
  }),
    A(r),
    B(
      (e, t) => {
        (Y(r, `aria-label`, e), G(a, t));
      },
      [() => Z(`advisor.panel.title`), () => Z(`advisor.panel.title`)],
    ),
    W(e, r),
    M());
}
var By = U(
    `<th scope="col" class="svelte-17otylz"><span class="visually-hidden"> </span></th>`,
  ),
  Vy = U(`<span class="nw q svelte-17otylz"> </span>`),
  Hy = U(`<span class="nw svelte-17otylz"> </span>`),
  Uy = U(`<span class="streamed svelte-17otylz"></span>`),
  Wy = U(
    `<span class="track svelte-17otylz" role="img"><span class="span svelte-17otylz"><span class="held svelte-17otylz"></span><!></span></span>`,
  ),
  Gy = U(`<span class="fit-cell svelte-17otylz"><!> <span> </span></span>`),
  Ky = U(`<span class="muted small"> </span>`),
  qy = U(
    `<span class="skeleton sk-fit svelte-17otylz" aria-hidden="true"></span>`,
  ),
  Jy = U(
    `<strong class="svelte-17otylz"> </strong> <span class="muted"> </span>`,
    1,
  ),
  Yy = U(
    `<span class="skeleton sk-num svelte-17otylz" aria-hidden="true"></span>`,
  ),
  Xy = U(`<td class="act svelte-17otylz"><!></td>`),
  Zy = U(
    `<tr><td class="model svelte-17otylz"><button type="button" class="pick svelte-17otylz"><strong class="svelte-17otylz"> </strong> <span class="sub figure svelte-17otylz"><!><!><span class="nw svelte-17otylz"> </span></span></button></td><td class="fit svelte-17otylz"><!></td><td class="num speed figure svelte-17otylz"><!></td><td class="num size figure svelte-17otylz"><!></td><!></tr>`,
  ),
  Qy = U(
    `<button type="button" class="link more-rows svelte-17otylz"> </button>`,
  ),
  $y = U(
    `<div class="table-box svelte-17otylz"><table class="svelte-17otylz"><thead class="svelte-17otylz"><tr class="svelte-17otylz"><th scope="col" class="svelte-17otylz"> </th><th scope="col" class="svelte-17otylz"> <span class="scale figure svelte-17otylz" aria-hidden="true"><span>0</span><span> </span></span></th><th scope="col" class="num svelte-17otylz"> </th><th scope="col" class="num svelte-17otylz"> </th><!></tr></thead><tbody class="svelte-17otylz"></tbody></table> <!></div>`,
  );
function e2(e, t) {
  j(t, !0);
  let n = Do(t, `showAll`, 15, !1);
  var r = $y(),
    i = I(r),
    a = I(i),
    o = I(a),
    s = I(o),
    c = R(s, !0),
    l = z(s),
    u = I(l),
    d = z(u),
    f = R(z(I(d)), !0);
  (A(d), A(l));
  var p = z(l),
    m = R(p, !0),
    h = z(p),
    g = R(h, !0),
    _ = z(h),
    v = (e) => {
      var t = By(),
        n = R(I(t), !0);
      (A(t), B((e) => G(n, e), [() => Z(`advisor.col.action`)]), W(e, t));
    };
  (K(_, (e) => {
    t.action && e(v);
  }),
    A(o),
    A(a));
  var y = z(a);
  (q(
    y,
    21,
    () => t.rows,
    (e) => e.id,
    (e, n) => {
      let r = N(() => t.byId.get(V(n).id)),
        i = N(() => Ay.checks[V(n).id]),
        a = N(() => (V(i)?.state === `done` ? Sy(V(i).check) : null));
      var o = Zy();
      let s;
      var c = I(o),
        l = I(c),
        u = I(l),
        d = R(u, !0),
        f = z(u, 2),
        p = I(f),
        m = (e) => {
          var t = Vy(),
            r = R(t, !0);
          (B(() => G(r, V(n).quant)), W(e, t));
        };
      K(p, (e) => {
        V(n).quant && e(m);
      });
      var h = z(p),
        g = (e) => {
          var t = Hy(),
            r = R(t, !0);
          (B(
            (e) => G(r, e),
            [
              () =>
                Z(`advisor.bits`, {
                  n: ((8 * V(n).bytes) / V(n).params).toFixed(1),
                }),
            ],
          ),
            W(e, t));
        };
      K(h, (e) => {
        V(n).params > 0 && e(g);
      });
      var _ = R(z(h), !0);
      (A(f), A(l), A(c));
      var v = z(c),
        y = I(v),
        b = (e) => {
          var r = Gy(),
            o = I(r),
            s = (e) => {
              var r = Wy(),
                i = I(r);
              let o;
              var s = I(i);
              let c;
              var l = z(s),
                u = (e) => {
                  var t = Uy();
                  let n;
                  (B(() => (n = Xa(t, ``, n, { "flex-grow": 1 - V(a).held }))),
                    W(e, t));
                };
              (K(l, (e) => {
                V(a).held < 1 && e(u);
              }),
                A(i),
                A(r),
                B(
                  (e, t) => {
                    (Y(r, `aria-label`, e),
                      (o = Xa(i, ``, o, { width: t })),
                      (c = Xa(s, ``, c, { "flex-grow": V(a).held })));
                  },
                  [
                    () =>
                      Z(`advisor.fit.bar`, {
                        held: Ff(V(a).heldBytes),
                        streamed: Ff(V(a).streamedBytes),
                      }),
                    () => `${Math.max(4, (100 * V(n).bytes) / t.ruler)}%`,
                  ],
                ),
                W(e, r));
            };
          K(o, (e) => {
            V(a).held !== null && e(s);
          });
          var c = z(o, 2);
          let l;
          var u = R(c, !0);
          (A(r),
            B(
              (e, t) => {
                (Y(r, `title`, e),
                  (l = J(c, 1, `word svelte-17otylz`, null, l, {
                    bad: V(n).tone === `err`,
                  })),
                  G(u, t));
              },
              [
                () => (V(i)?.state === `done` ? by(V(i).check) : void 0),
                () => Z(`advisor.fit.${V(a).kind}`),
              ],
            ),
            W(e, r));
        },
        x = (e) => {
          var t = Ky(),
            n = R(t, !0);
          (B(
            (e) => {
              (Y(t, `title`, V(i).why), G(n, e));
            },
            [() => Z(`advisor.notChecked`)],
          ),
            W(e, t));
        },
        S = (e) => {
          W(e, qy());
        };
      (K(y, (e) => {
        V(a) ? e(b) : V(i)?.state === `failed` ? e(x, 1) : e(S, -1);
      }),
        A(v));
      var C = z(v),
        w = I(C),
        T = (e) => {
          var t = Jy(),
            r = L(t),
            i = R(r, !0),
            a = R(z(r, 2), !0);
          (B(
            (e, t) => {
              (G(i, e), G(a, t));
            },
            [() => q_(V(n).tokS), () => Z(`unit.tokPerSec`)],
          ),
            W(e, t));
        },
        E = (e) => {
          var t = Ky(),
            n = R(t, !0);
          (B((e) => G(n, e), [() => Z(`advisor.speed.unmeasured`)]), W(e, t));
        },
        D = (e) => {
          W(e, Yy());
        };
      (K(w, (e) => {
        V(n).tokS
          ? e(T)
          : V(i)?.state === `done`
            ? e(E, 1)
            : (V(i) && V(i).state !== `pending`) || e(D, 2);
      }),
        A(C));
      var ee = z(C),
        O = I(ee),
        k = (e) => {
          var t = fa();
          (B((e) => G(t, e), [() => xm(V(n).params)]), W(e, t));
        },
        te = (e) => {
          W(e, Yy());
        };
      (K(O, (e) => {
        V(n).params > 0 ? e(k) : (V(i) && V(i).state !== `pending`) || e(te, 1);
      }),
        A(ee));
      var ne = z(ee),
        re = (e) => {
          var n = Xy();
          (qa(
            I(n),
            () => t.action,
            () => V(r),
          ),
            A(n),
            W(e, n));
        };
      (K(ne, (e) => {
        t.action && e(re);
      }),
        A(o),
        B(
          (e, r) => {
            ((s = J(o, 1, `svelte-17otylz`, null, s, {
              sel: V(n).id === t.focusId,
            })),
              Y(l, `aria-pressed`, V(n).id === t.focusId),
              G(d, e),
              Y(f, `title`, V(n).title),
              G(_, r));
          },
          [() => Np(V(n).title), () => Ff(V(n).bytes)],
        ),
        H(`click`, l, () => t.onPick?.(V(n).id)),
        W(e, o));
    },
  ),
    A(y),
    A(i));
  var b = z(i, 2),
    x = (e) => {
      var r = Qy(),
        i = R(r, !0);
      (B(
        (e) => G(i, e),
        [
          () =>
            n()
              ? Z(`advisor.showGood`)
              : Z(`advisor.showAll`, { n: t.hiddenCount }),
        ],
      ),
        H(`click`, r, () => n(!n())),
        W(e, r));
    };
  (K(b, (e) => {
    t.more && e(x);
  }),
    A(r),
    B(
      (e, t, n, r, i) => {
        (G(c, e), G(u, `${t ?? ``} `), G(f, n), G(m, r), G(g, i));
      },
      [
        () => Z(`advisor.col.model`),
        () => Z(`advisor.col.fit`),
        () => Ff(t.ruler),
        () => Z(`advisor.col.speed`),
        () => Z(`advisor.col.size`),
      ],
    ),
    W(e, r),
    M());
}
ea([`click`]);
var t2 = U(`<button type="button" role="radio"> </button>`),
  n2 = U(
    `<span class="muted small"><span class="spinner" aria-hidden="true"></span> </span>`,
  ),
  r2 = U(
    `<div><div class="bar svelte-dvb3sq"><div class="seg svelte-dvb3sq" role="radiogroup"></div> <!></div> <div class="layout svelte-dvb3sq"><!> <!></div></div>`,
  );
function i2(e, t) {
  j(t, !0);
  let n = Do(t, `selected`, 3, ``),
    r = Do(t, `compact`, 3, !1),
    i = Do(t, `dominated`, 3, `show`),
    a = P(`balanced`);
  (pr(() => {
    let e = Q.plan;
    Ay.measuredAs(
      e?.available && !e.none ? `${e.model ?? ``}|${Q.turnsDone}` : ``,
    );
  }),
    pr(() =>
      Ay.want(
        t.entries.map((e) => e.id),
        n() || void 0,
      ),
    ));
  let o = N(() => {
      let e = t.entries.map((e) => {
          let t = Ay.checks[e.id];
          return vm(e, t?.state === `done` ? t.check : null);
        }),
        n = e.filter((e) => e.check?.verdict?.offered !== !1);
      return _m(i() === `hide` ? ym(n) : e, V(a));
    }),
    s = N(() => V(o).some((e) => e.tokS)),
    c = (e) => !e.check || (V(s) ? e.good : e.check.verdict?.runs_here === !0),
    l = P(!1),
    u = N(() => (i() === `hide` && !V(l) ? V(o).filter(c) : V(o))),
    d = N(() => V(o).length - V(u).length),
    f = N(() => Math.max(1, ...V(o).map((e) => e.bytes || 0))),
    p = N(() => new Map(t.entries.map((e) => [e.id, e]))),
    m = N(() =>
      t.entries.some(
        (e) => !Ay.checks[e.id] || Ay.checks[e.id].state === `pending`,
      ),
    ),
    h = N(() => V(o).find((e) => e.id === n()) ?? (r() ? void 0 : V(o)[0]));
  var g = r2();
  let _;
  var v = I(g),
    y = I(v);
  (q(
    y,
    20,
    () => [`balanced`, `quality`, `speed`],
    (e) => e,
    (e, t) => {
      var n = t2();
      let r;
      var i = R(n, !0);
      (B(
        (e) => {
          (Y(n, `aria-checked`, V(a) === t),
            (r = J(n, 1, `svelte-dvb3sq`, null, r, { on: V(a) === t })),
            G(i, e));
        },
        [() => Z(`advisor.sort.${t}`)],
      ),
        H(`click`, n, () => F(a, t, !0)),
        W(e, n));
    },
  ),
    A(y));
  var b = z(y, 2),
    x = (e) => {
      var t = n2(),
        n = z(I(t), 1, !0);
      (A(t), B((e) => G(n, e), [() => Z(`advisor.checking`)]), W(e, t));
    };
  (K(b, (e) => {
    V(m) && e(x);
  }),
    A(v));
  var S = z(v, 2),
    C = I(S);
  {
    let e = N(() => V(h)?.id ?? ``),
      n = N(() => i() === `hide` && (V(d) > 0 || V(l)));
    e2(C, {
      get rows() {
        return V(u);
      },
      get ruler() {
        return V(f);
      },
      get focusId() {
        return V(e);
      },
      get byId() {
        return V(p);
      },
      get onPick() {
        return t.onPick;
      },
      get action() {
        return t.action;
      },
      get more() {
        return V(n);
      },
      get hiddenCount() {
        return V(d);
      },
      get showAll() {
        return V(l);
      },
      set showAll(e) {
        F(l, e, !0);
      },
    });
  }
  var w = z(C, 2),
    T = (e) => {
      zy(e, {
        get rows() {
          return V(o);
        },
        get focus() {
          return V(h);
        },
        get priced() {
          return V(s);
        },
        get onPick() {
          return t.onPick;
        },
      });
    };
  (K(w, (e) => {
    r() || e(T);
  }),
    A(S),
    A(g),
    B(
      (e) => {
        ((_ = J(g, 1, `advisor svelte-dvb3sq`, null, _, { compact: r() })),
          Y(y, `aria-label`, e));
      },
      [() => Z(`advisor.sort`)],
    ),
    W(e, g),
    M());
}
ea([`click`]);
var a2 = U(`<span class="muted state-word svelte-1t0mt15"> </span>`),
  o2 = U(
    `<button type="button" class="small"> <span class="visually-hidden"> </span></button>`,
  ),
  s2 = U(`<span class="muted state-word figure svelte-1t0mt15"> </span>`),
  c2 = U(
    `<section class="block" aria-labelledby="advisor-title"><h2 id="advisor-title"> </h2> <p class="muted lead svelte-1t0mt15"> </p> <!></section>`,
  );
function l2(e, t) {
  j(t, !0);
  let n = (e, n = d) => {
      let a = N(() => V(s).get(n().id)),
        o = N(
          () =>
            V(a)?.state ??
            (n().status === `on_disk`
              ? `on_disk`
              : n().status === `downloading`
                ? `downloading`
                : `available`),
        );
      var c = pa(),
        l = L(c),
        u = (e) => {
          var t = a2(),
            n = R(t, !0);
          (B((e) => G(n, e), [() => Z(`advisor.loaded`)]), W(e, t));
        },
        f = (e) => {
          let i = N(() => V(a).local.path);
          var o = o2(),
            s = I(o, !0),
            c = R(z(s), !0);
          (A(o),
            B(
              (e) => {
                ((o.disabled = t.loading || V(r)[`load:${V(i)}`]),
                  G(s, e),
                  G(c, n().title));
              },
              [() => Z(`models.load`)],
            ),
            H(`click`, o, () => t.actions.load(V(i))),
            W(e, o));
        },
        p = (e) => {
          var t = a2(),
            n = R(t, !0);
          (B((e) => G(n, e), [() => Z(`advisor.onDisk`)]), W(e, t));
        },
        m = (e) => {
          let t = N(() => Q.downloads[n().id]),
            r = N(() => V(t)?.received ?? n().received ?? 0),
            i = N(() => V(t)?.total || n().bytes);
          var a = s2(),
            o = R(a, !0);
          (B(
            (e) => G(o, e),
            [
              () =>
                V(i) > 0
                  ? `${Math.floor((100 * V(r)) / V(i))}%`
                  : Z(`advisor.downloading`),
            ],
          ),
            W(e, a));
        },
        h = (e) => {
          let a = N(() => V(i).get(n().id)),
            o = N(() => Ay.checks[n().id]),
            s = N(() =>
              V(o)?.state === `done` && V(o).check.picked
                ? V(o).check.picked.bytes
                : n().bytes,
            );
          var c = o2(),
            l = I(c, !0),
            u = R(z(l));
          (A(c),
            B(
              (e, t, i) => {
                ((c.disabled = V(r)[`dl:${n().id}`]),
                  Y(c, `title`, e),
                  G(l, t),
                  G(
                    u,
                    `${(V(o)?.state === `done` && V(o).check.picked ? V(o).check.picked.name : n().title) ?? ``}, ${i ?? ``}`,
                  ));
              },
              [
                () => Z(`advisor.download`, { size: Ff(V(s)) }),
                () => Z(`advisor.get`),
                () => Ff(V(s)),
              ],
            ),
            H(`click`, c, () => t.actions.getFound(V(a))),
            W(e, c));
        },
        g = N(() => V(i).has(n().id)),
        _ = (e) => {
          var i = o2(),
            a = I(i, !0),
            o = R(z(a));
          (A(i),
            B(
              (e, t, s) => {
                ((i.disabled = V(r)[`dl:${n().id}`]),
                  Y(i, `title`, e),
                  G(a, t),
                  G(o, `${n().title ?? ``}, ${s ?? ``}`));
              },
              [
                () =>
                  n().partial
                    ? Wf(n().received ?? 0, n().bytes)
                    : Z(`advisor.download`, { size: Ff(n().bytes) }),
                () => (n().partial ? Z(`advisor.resume`) : Z(`advisor.get`)),
                () => Ff(n().bytes),
              ],
            ),
            H(`click`, i, () => t.actions.download(n())),
            W(e, i));
        };
      (K(l, (e) => {
        V(o) === `loaded`
          ? e(u)
          : V(o) === `on_disk` && V(a)?.local
            ? e(f, 1)
            : V(o) === `on_disk`
              ? e(p, 2)
              : V(o) === `downloading`
                ? e(m, 3)
                : V(g)
                  ? e(h, 4)
                  : e(_, -1);
      }),
        W(e, c));
    },
    r = N(() => t.actions.pending),
    i = N(
      () =>
        new Map(
          (Ay.discovered?.models ?? [])
            .filter(
              (e) =>
                !t.data.catalog.some(
                  (t) =>
                    t.id === e.id ||
                    (e.variants ?? []).some((e) => e.id === t.id),
                ),
            )
            .map((e) => [e.id, e]),
        ),
    ),
    a = N(() => [
      ...t.data.catalog,
      ...[...V(i).values()].map((e) => ({
        id: e.id,
        title: e.title,
        quant: e.quant,
        file: e.name,
        bytes: e.bytes,
        blurb: e.blurb,
        status: `available`,
        note: Z(`advisor.foundAt`, { publisher: e.publisher }),
      })),
    ]),
    o = P(``),
    s = N(
      () => new Map(t.rows.filter((e) => e.entry).map((e) => [e.entry.id, e])),
    ),
    c = N(
      () =>
        t.rows.find((e) => e.state === `loaded` && e.entry)?.entry?.id ?? ``,
    );
  var l = pa(),
    u = L(l),
    f = (e) => {
      var t = c2(),
        r = I(t),
        i = R(r, !0),
        s = z(r, 2),
        l = R(s, !0),
        u = z(s, 2);
      {
        let e = N(() => V(o) || V(c));
        i2(u, {
          get entries() {
            return V(a);
          },
          get selected() {
            return V(e);
          },
          onPick: (e) => F(o, e, !0),
          get action() {
            return n;
          },
          dominated: `hide`,
        });
      }
      (A(t),
        B(
          (e, t) => {
            (G(i, e), G(l, t));
          },
          [() => Z(`advisor.title`), () => Z(`advisor.lead`)],
        ),
        W(e, t));
    };
  (K(u, (e) => {
    V(a).length && e(f);
  }),
    W(e, l),
    M());
}
ea([`click`]);
var u2 = U(`<button type="button"> </button>`),
  d2 = U(
    `<div class="actions svelte-1uca78x"><button type="button"> </button> <!></div> <p class="muted hint svelte-1uca78x"> </p>`,
    1,
  ),
  f2 = U(`<p class="muted hint svelte-1uca78x"> <code> </code>).</p>`),
  p2 = U(
    `<li class="svelte-1uca78x"><code> </code> <span class="muted"> </span></li>`,
  ),
  m2 = U(
    `<li class="svelte-1uca78x"><code> </code> <button type="button" class="link"> </button></li>`,
  ),
  h2 = U(
    `<form class="row svelte-1uca78x"><input autocomplete="off" class="svelte-1uca78x"/> <button type="submit" class="primary"> </button> <button type="button"> </button></form>`,
  ),
  g2 = U(
    `<h4 class="svelte-1uca78x"> </h4> <p class="muted hint svelte-1uca78x"> </p> <ul class="list svelte-1uca78x"><!> <!></ul> <button type="button"> </button> <!>`,
    1,
  ),
  _2 = U(` <code> </code>`, 1),
  v2 = U(`<p class="muted svelte-1uca78x"> <!>.</p>`),
  y2 = U(`<p class="banner error svelte-1uca78x" role="alert"> </p>`),
  b2 = U(
    `<div class="folders svelte-1uca78x"><p class="muted svelte-1uca78x"> <code> </code> </p> <!> <!> <!></div>`,
  );
function x2(e, t) {
  j(t, !0);
  let n = N(() => t.data.folders),
    r = P(!1),
    i = P(``),
    a = P(!1),
    o = P(``);
  async function s(e) {
    (F(a, !0), F(o, ``));
    try {
      (t.onChanged(await tf.setModelFolders(e)), F(r, !1), F(i, ``));
    } catch (e) {
      F(o, qd(e), !0);
    } finally {
      F(a, !1);
    }
  }
  async function c() {
    if (!hh()) {
      (F(r, !0), F(i, ``));
      return;
    }
    let e = await _h.pickFolder();
    e && (await s({ models_dir: e }));
  }
  function l(e) {
    return s({
      scan_dirs: (V(n)?.chosen_scan_dirs ?? []).filter((t) => t !== e),
    });
  }
  function u(e) {
    (e.preventDefault(), V(r) && V(i).trim() && s({ models_dir: V(i).trim() }));
  }
  var d = b2(),
    f = I(d),
    p = I(f),
    m = z(p),
    h = R(m, !0),
    g = z(m, 1, !0);
  A(f);
  var _ = z(f, 2),
    v = (e) => {
      var t = d2(),
        r = L(t),
        i = I(r),
        o = R(i, !0),
        l = z(i, 2),
        u = (e) => {
          var t = u2(),
            n = R(t, !0);
          (B(
            (e) => {
              ((t.disabled = V(a)), G(n, e));
            },
            [() => Z(`folders.default`)],
          ),
            H(`click`, t, () => s({ models_dir: `` })),
            W(e, t));
        };
      (K(l, (e) => {
        V(n).chosen_models_dir && e(u);
      }),
        A(r));
      var d = R(z(r, 2), !0);
      (B(
        (e, t) => {
          ((i.disabled = V(a)), G(o, e), G(d, t));
        },
        [() => Z(`folders.change`), () => Z(`folders.moveHint`)],
      ),
        H(`click`, i, c),
        W(e, t));
    },
    y = (e) => {
      var t = f2(),
        n = I(t),
        r = R(z(n), !0);
      (De(),
        A(t),
        B(
          (e, t) => {
            (G(n, `${e ?? ``} (`), G(r, t));
          },
          [() => Z(`folders.atLaunch`), () => Z(`folders.atLaunch.flag`)],
        ),
        W(e, t));
    };
  K(_, (e) => {
    V(n) && !V(n).models_dir_at_launch ? e(v) : V(n) && e(y, 1);
  });
  var b = z(_, 2),
    x = (e) => {
      var o = g2(),
        s = L(o),
        c = R(s, !0),
        d = z(s, 2),
        f = R(d, !0),
        p = z(d, 2),
        m = I(p);
      (q(
        m,
        16,
        () => V(n).launch_scan_dirs,
        (e) => e,
        (e, t) => {
          var n = p2(),
            r = I(n),
            i = R(r, !0),
            a = R(z(r, 2), !0);
          (A(n),
            B(
              (e) => {
                (G(i, t), G(a, e));
              },
              [() => Z(`folders.scanAtLaunch`)],
            ),
            W(e, n));
        },
      ),
        q(
          z(m, 2),
          16,
          () => V(n).chosen_scan_dirs,
          (e) => e,
          (e, t) => {
            var n = m2(),
              r = I(n),
              i = R(r, !0),
              o = z(r, 2),
              s = R(o, !0);
            (A(n),
              B(
                (e, n) => {
                  (G(i, t),
                    (o.disabled = V(a)),
                    Y(o, `aria-label`, e),
                    G(s, n));
                },
                [
                  () => Z(`folders.stopListing`, { dir: t }),
                  () => Z(`action.remove`),
                ],
              ),
              H(`click`, o, () => l(t)),
              W(e, n));
          },
        ),
        A(p));
      var h = z(p, 2),
        g = R(h, !0),
        _ = z(h, 2),
        v = (e) => {
          var t = h2(),
            n = I(t);
          (co(n), Fr(n, !0));
          var o = z(n, 2),
            s = R(o, !0),
            c = z(o, 2),
            l = R(c, !0);
          (A(t),
            B(
              (e, t, r, i, a) => {
                (Y(n, `placeholder`, e),
                  Y(n, `aria-label`, t),
                  (o.disabled = r),
                  G(s, i),
                  G(l, a));
              },
              [
                () => Z(`folders.path.models`),
                () => Z(`folders.path.models`),
                () => !V(i).trim() || V(a),
                () => Z(`folders.use`),
                () => Z(`action.cancel`),
              ],
            ),
            $i(`submit`, t, u),
            ho(
              n,
              () => V(i),
              (e) => F(i, e),
            ),
            H(`click`, c, () => F(r, !1)),
            W(e, t));
        };
      (K(_, (e) => {
        V(r) && e(v);
      }),
        B(
          (e, t, n) => {
            (G(c, e), G(f, t), (h.disabled = V(a)), G(g, n));
          },
          [
            () => Z(`folders.other`),
            () => Z(`folders.other.help`),
            () => Z(`folders.add`),
          ],
        ),
        H(`click`, h, function (...e) {
          t.onAdd?.apply(this, e);
        }),
        W(e, o));
    },
    S = (e) => {
      var n = v2(),
        r = I(n);
      (q(
        z(r),
        18,
        () => t.data.scan_dirs,
        (e) => e,
        (e, t, n) => {
          De();
          var r = _2(),
            i = L(r, !0),
            a = R(z(i), !0);
          (B(() => {
            (G(i, V(n) ? `, ` : ``), G(a, t));
          }),
            W(e, r));
        },
      ),
        De(),
        A(n),
        B((e) => G(r, `${e ?? ``} `), [() => Z(`folders.alsoListed`)]),
        W(e, n));
    };
  K(b, (e) => {
    V(n) ? e(x) : t.data.scan_dirs?.length && e(S, 1);
  });
  var C = z(b, 2),
    w = (e) => {
      var t = y2(),
        n = R(t, !0);
      (B(() => G(n, V(o))), W(e, t));
    };
  (K(C, (e) => {
    V(o) && e(w);
  }),
    A(d),
    B(
      (e, n) => {
        (G(p, `${e ?? ``} `), G(h, t.data.models_dir), G(g, n));
      },
      [() => Z(`folders.land`), () => Z(`folders.land.after`)],
    ),
    W(e, d),
    M());
}
ea([`click`]);
var S2 = U(`<p class="banner error" role="alert"> </p>`),
  C2 = U(
    `<form class="row svelte-1q8dntf"><input type="url" autocomplete="off" class="svelte-1q8dntf"/> <button type="submit" class="primary"> </button></form> <p class="muted hint svelte-1q8dntf"> </p> <!>`,
    1,
  );
function w2(e, t) {
  j(t, !0);
  let n = P(``),
    r = P(!1),
    i = P(``);
  async function a(e) {
    (e.preventDefault(), F(r, !0), F(i, ``));
    try {
      let e = await tf.addUrl(V(n).trim());
      (F(n, ``), await t.onAdded(e.id));
    } catch (e) {
      F(i, qd(e), !0);
    } finally {
      F(r, !1);
    }
  }
  var o = C2(),
    s = L(o),
    c = I(s);
  co(c);
  var l = z(c, 2),
    u = R(l, !0);
  A(s);
  var d = z(s, 2),
    f = R(d, !0),
    p = z(d, 2),
    m = (e) => {
      var t = S2(),
        n = R(t, !0);
      (B(() => G(n, V(i))), W(e, t));
    };
  (K(p, (e) => {
    V(i) && e(m);
  }),
    B(
      (e, t, n, r, i) => {
        (Y(c, `placeholder`, e),
          Y(c, `aria-label`, t),
          (l.disabled = n),
          G(u, r),
          G(f, i));
      },
      [
        () => Z(`url.placeholder`),
        () => Z(`url.label`),
        () => !V(n).trim() || V(r),
        () => (V(r) ? Z(`url.checking`) : Z(`hf.download`)),
        () => Z(`url.help`),
      ],
    ),
    $i(`submit`, s, a),
    ho(
      c,
      () => V(n),
      (e) => F(n, e),
    ),
    W(e, o),
    M());
}
var T2 = U(
  `<div class="wrap svelte-um4ua8"><progress max="1" class="svelte-um4ua8"></progress> <span class="muted"> </span></div>`,
);
function E2(e, t) {
  j(t, !0);
  let n = N(() => Gf(t.received, t.total));
  var r = T2(),
    i = I(r),
    a = R(z(i, 2), !0);
  (A(r),
    B(
      (e) => {
        (lo(i, V(n) ?? void 0), Y(i, `aria-label`, t.label), G(a, e));
      },
      [
        () =>
          t.total > 0
            ? Z(`progress.ofTotal`, {
                got: Ff(t.received),
                total: Ff(t.total),
                pct: ((V(n) ?? 0) * 100).toFixed(1),
              })
            : Ff(t.received),
      ],
    ),
    W(e, r),
    M());
}
var D2 = U(`<span class="badge"> </span>`),
  O2 = U(`<span class="badge ok"> </span>`),
  k2 = U(`<span class="badge warn"> </span>`),
  A2 = U(`<!> <!> <!>`, 1),
  j2 = U(`, <code> </code>`, 1),
  M2 = U(` <code> </code>`, 1),
  N2 = U(`<!><!>`, 1),
  P2 = U(`<p class="blurb svelte-11om7ce"> </p>`),
  F2 = U(`<p class="muted note svelte-11om7ce"> </p>`),
  I2 = U(`<!> <!>`, 1),
  L2 = U(`<p class="err svelte-11om7ce"> </p>`),
  R2 = U(`<p class="err svelte-11om7ce" role="alert"> </p>`),
  z2 = U(
    `<button type="button"> <span class="visually-hidden"> </span></button> <button type="button"> </button> <a class="button primary"> </a>`,
    1,
  ),
  B2 = U(
    `<button type="button"> <span class="visually-hidden"> </span></button>`,
  ),
  V2 = U(
    `<button type="button" class="danger"> <span class="visually-hidden"> </span></button>`,
  ),
  H2 = U(
    `<button type="button"> <span class="visually-hidden"> </span></button> <!>`,
    1,
  ),
  U2 = U(`<button type="button"> </button>`),
  W2 = U(
    `<button type="button" class="danger"> <span class="visually-hidden"> </span></button> <!>`,
    1,
  ),
  G2 = U(
    `<li><div class="what svelte-11om7ce"><div class="title svelte-11om7ce"><span class="name svelte-11om7ce"> </span> <!> <span> </span> <!> <!></div> <p class="muted meta svelte-11om7ce"> <!><!><!><!></p> <!> <!> <!> <!></div> <div class="actions svelte-11om7ce"><!> <!> <!></div></li>`,
  ),
  K2 = U(`<span class="muted sub svelte-11om7ce"> </span>`),
  q2 = U(`<button type="button" class="link fold svelte-11om7ce"> </button>`),
  J2 = U(
    `<button type="button" class="small"> <span class="visually-hidden"> </span></button>`,
  ),
  Y2 = U(`<button type="button" class="small"> </button>`),
  X2 = U(
    `<button type="button" class="danger small"> <span class="visually-hidden"> </span></button> <!>`,
    1,
  ),
  Z2 = U(
    `<li class="svelte-11om7ce"><div class="what svelte-11om7ce"><div class="file svelte-11om7ce"><span class="name svelte-11om7ce"> </span> <span class="badge"> </span> <!></div> <p class="muted meta svelte-11om7ce"> </p> <!></div> <div class="actions svelte-11om7ce"><!> <!></div></li>`,
  ),
  Q2 = U(
    `<details class="companions svelte-11om7ce"><summary class="muted svelte-11om7ce"> </summary> <ul class="svelte-11om7ce"></ul></details>`,
  ),
  $2 = U(
    `<section class="block" aria-labelledby="yours-title"><h2 id="yours-title"> <!></h2> <ul class="rows svelte-11om7ce"></ul> <!> <!></section>`,
  );
function e4(e, t) {
  j(t, !0);
  let n = (e, n = d) => {
      let s = N(() => n().entry),
        c = N(() => n().local),
        l = N(() => (V(s) ? Q.downloads[V(s).id] : void 0)),
        p = N(() => (V(c) ? V(c).bytes : (V(s)?.bytes ?? 0)));
      var m = G2();
      let h;
      var g = I(m),
        _ = I(g),
        v = I(_),
        y = R(v, !0),
        b = z(v, 2),
        x = (e) => {
          var t = D2(),
            n = R(t, !0);
          (B(() => G(n, V(s).quant)), W(e, t));
        };
      K(b, (e) => {
        V(s)?.quant && e(x);
      });
      var S = z(b, 2),
        C = R(S, !0),
        w = z(S, 2),
        T = (e) => {
          var t = A2(),
            r = L(t),
            i = (e) => {
              var t = pa(),
                n = L(t),
                r = (e) => {
                  var t = O2(),
                    n = R(t, !0);
                  (B((e) => G(n, e), [() => Z(`models.streamable`)]), W(e, t));
                },
                i = (e) => {
                  var t = k2(),
                    n = R(t, !0);
                  (B(
                    (e, r) => {
                      (Y(t, `title`, e), G(n, r));
                    },
                    [
                      () => Z(`models.notStreamable.title`),
                      () => Z(`models.notStreamable`),
                    ],
                  ),
                    W(e, t));
                };
              (K(n, (e) => {
                V(c).streamable ? e(r) : e(i, -1);
              }),
                W(e, t));
            };
          K(r, (e) => {
            V(c).complete && V(c).arch && e(i);
          });
          var a = z(r, 2),
            o = (e) => {
              var t = D2(),
                n = R(t, !0);
              (B(
                (e, r) => {
                  (Y(t, `title`, e), G(n, r));
                },
                [
                  () => Z(`models.vision.title`, { file: V(c).projector }),
                  () => Z(`models.vision`),
                ],
              ),
                W(e, t));
            };
          K(a, (e) => {
            V(c).projector && e(o);
          });
          var s = z(a, 2),
            l = (e) => {
              var t = D2(),
                n = R(t, !0);
              (B(
                (e, r) => {
                  (Y(t, `title`, e), G(n, r));
                },
                [
                  () => Z(`models.lora.title`, { file: Q.info.model.lora }),
                  () => Z(`models.lora`),
                ],
              ),
                W(e, t));
            };
          (K(s, (e) => {
            n().state === `loaded` && Q.info?.model?.lora && e(l);
          }),
            W(e, t));
        };
      K(w, (e) => {
        V(c) && e(T);
      });
      var E = z(w, 2),
        D = (e) => {
          var t = D2(),
            n = R(t, !0);
          (B(
            (e, r) => {
              (Y(t, `title`, e), G(n, r));
            },
            [() => Z(`models.added.title`), () => Z(`models.added`)],
          ),
            W(e, t));
        };
      (K(E, (e) => {
        V(s)?.added && e(D);
      }),
        A(_));
      var ee = z(_, 2),
        O = I(ee, !0),
        k = z(O),
        te = (e) => {
          var t = fa();
          (B(() => G(t, `, ${V(c).arch ?? ``}`)), W(e, t));
        };
      K(k, (e) => {
        V(c)?.arch && e(te);
      });
      var ne = z(k),
        re = (e) => {
          var t = fa();
          (B(
            (e) => G(t, `, ${e ?? ``}`),
            [() => Z(`models.shards`, { n: V(c).shards })],
          ),
            W(e, t));
        },
        ie = (e) => {
          var t = fa();
          (B(() => G(t, `, ${V(s).note ?? ``}`)), W(e, t));
        };
      K(ne, (e) => {
        V(c) && V(c).shards > 1 ? e(re) : V(s)?.note && e(ie, 1);
      });
      var ae = z(ne),
        oe = (e) => {
          var t = j2(),
            n = R(z(L(t)), !0);
          (B(() => G(n, V(c).name)), W(e, t));
        },
        se = (e) => {
          var t = j2(),
            n = R(z(L(t)), !0);
          (B(() => G(n, V(s).file)), W(e, t));
        };
      K(ae, (e) => {
        V(c) && V(c).name !== n().title ? e(oe) : !V(c) && V(s) && e(se, 1);
      });
      var ce = z(ae),
        le = (e) => {
          var t = M2(),
            n = L(t),
            r = R(z(n), !0);
          (B(
            (e) => {
              (G(n, `, ${e ?? ``} `), G(r, V(c).repo));
            },
            [() => Z(`models.inHfCache`)],
          ),
            W(e, t));
        },
        ue = (e) => {
          var n = N2(),
            r = L(n),
            i = (e) => {
              var t = M2(),
                n = L(t),
                r = R(z(n), !0);
              (B(
                (e) => {
                  (G(n, `, ${e ?? ``} `), G(r, V(c).folder));
                },
                [() => Z(`models.in`)],
              ),
                W(e, t));
            };
          K(r, (e) => {
            V(c)?.folder && e(i);
          });
          var a = z(r),
            o = (e) => {
              var t = M2(),
                n = L(t),
                r = R(z(n), !0);
              (B(
                (e) => {
                  (G(n, `, ${e ?? ``} `), G(r, V(c).dir));
                },
                [() => Z(`models.in`)],
              ),
                W(e, t));
            };
          (K(a, (e) => {
            V(c) && V(c).dir !== t.data.models_dir && e(o);
          }),
            W(e, n));
        };
      (K(ce, (e) => {
        V(c)?.repo ? e(le) : e(ue, -1);
      }),
        A(ee));
      var de = z(ee, 2),
        fe = (e) => {
          var t = P2(),
            n = R(t, !0);
          (B(() => G(n, V(s).blurb)), W(e, t));
        };
      K(de, (e) => {
        V(s)?.blurb && !V(c) && e(fe);
      });
      var pe = z(de, 2),
        me = (e) => {
          var t = I2(),
            r = L(t);
          {
            let e = N(() => V(l)?.received ?? V(s)?.received ?? 0),
              t = N(() => V(l)?.total || V(s)?.bytes || 0),
              i = N(() => Z(`models.progress`, { name: n().title }));
            E2(r, {
              get received() {
                return V(e);
              },
              get total() {
                return V(t);
              },
              get label() {
                return V(i);
              },
            });
          }
          var i = z(r, 2),
            a = (e) => {
              var t = F2(),
                n = R(t, !0);
              (B(() => G(n, V(l).error)), W(e, t));
            };
          (K(i, (e) => {
            V(l)?.state === `running` && V(l).error && e(a);
          }),
            W(e, t));
        },
        he = (e) => {
          {
            let t = N(() => V(s).received ?? 0),
              r = N(() => Z(`models.partial`, { name: n().title }));
            E2(e, {
              get received() {
                return V(t);
              },
              get total() {
                return V(s).bytes;
              },
              get label() {
                return V(r);
              },
            });
          }
        };
      K(pe, (e) => {
        n().state === `downloading`
          ? e(me)
          : n().state === `partial` && V(s) && e(he, 1);
      });
      var ge = z(pe, 2),
        _e = (e) => {
          var t = L2(),
            n = R(t, !0);
          (B(
            (e) => G(n, e),
            [() => Z(`models.downloadFailed`, { error: V(l).error })],
          ),
            W(e, t));
        },
        ve = (e) => {
          var t = F2(),
            n = R(t, !0);
          (B((e) => G(n, e), [() => Z(`models.cancelled`)]), W(e, t));
        };
      K(ge, (e) => {
        V(l)?.state === `error`
          ? e(_e)
          : V(l)?.state === `cancelled` &&
            n().state !== `available` &&
            e(ve, 1);
      });
      var ye = z(ge, 2),
        be = (e) => {
          var t = R2(),
            n = R(t, !0);
          (B(
            (e) => G(n, e),
            [
              () =>
                ad(`models.confirmDelete`, V(c).files.length, {
                  size: Ff(V(c).bytes),
                }),
            ],
          ),
            W(e, t));
        };
      (K(ye, (e) => {
        V(a) === n().key && V(c) && e(be);
      }),
        A(g));
      var xe = z(g, 2),
        Se = I(xe),
        Ce = (e) => {
          var a = z2(),
            o = L(a),
            s = I(o, !0),
            l = R(z(s), !0);
          A(o);
          var u = z(o, 2),
            d = R(u, !0),
            f = z(u, 2),
            p = R(f, !0);
          (B(
            (e, r, a, m) => {
              ((o.disabled = t.loading || V(i)[`load:${V(c).path}`]),
                G(s, e),
                G(l, n().title),
                (u.disabled = V(i).unload),
                G(d, r),
                Y(f, `href`, a),
                G(p, m));
            },
            [
              () => Z(`models.reload`),
              () => Z(`models.unload`),
              () => Dm(`chat`),
              () => Z(`models.goToChat`),
            ],
          ),
            H(`click`, o, () => r().load(V(c).path)),
            H(`click`, u, () => r().unload()),
            W(e, a));
        },
        we = (e) => {
          var a = B2(),
            o = I(a, !0),
            s = R(z(o), !0);
          (A(a),
            B(
              (e) => {
                ((a.disabled = t.loading || V(i)[`load:${V(c).path}`]),
                  G(o, e),
                  G(s, n().title));
              },
              [() => Z(`models.load`)],
            ),
            H(`click`, a, () => r().load(V(c).path)),
            W(e, a));
        },
        Te = (e) => {
          var t = V2(),
            a = I(t, !0),
            o = R(z(a), !0);
          (A(t),
            B(
              (e, n) => {
                ((t.disabled = V(i)[`cancel:${V(s).id}`]), G(a, e), G(o, n));
              },
              [
                () => Z(`action.cancel`),
                () => Z(`models.downloadOf`, { name: n().title }),
              ],
            ),
            H(`click`, t, () => r().cancelDownload(V(s).id)),
            W(e, t));
        },
        Ee = (e) => {
          var t = H2(),
            a = L(t),
            o = I(a, !0),
            c = R(z(o), !0);
          A(a);
          var l = z(a, 2),
            u = (e) => {
              var t = V2(),
                a = I(t, !0),
                o = R(z(a), !0);
              (A(t),
                B(
                  (e, n, r) => {
                    ((t.disabled = V(i)[`part:${V(s).id}`]),
                      Y(t, `title`, e),
                      G(a, n),
                      G(o, r));
                  },
                  [
                    () => Z(`models.deletePartial.title`),
                    () => Z(`models.deletePartial`),
                    () => Z(`models.downloadOf`, { name: n().title }),
                  ],
                ),
                H(`click`, t, () => r().deletePartial(V(s))),
                W(e, t));
            };
          (K(l, (e) => {
            V(s).partial && e(u);
          }),
            B(
              (e) => {
                ((a.disabled = V(i)[`dl:${V(s).id}`]),
                  G(o, e),
                  G(c, n().title));
              },
              [
                () =>
                  V(s).partial
                    ? Wf(V(s).received ?? 0, V(s).bytes)
                    : Z(`hf.download`),
              ],
            ),
            H(`click`, a, () => r().download(V(s))),
            W(e, t));
        };
      K(Se, (e) => {
        n().state === `loaded` && V(c)
          ? e(Ce)
          : n().state === `on_disk` && V(c)
            ? e(we, 1)
            : n().state === `downloading` && V(s)
              ? e(Te, 2)
              : (n().state === `partial` ||
                  n().state === `available` ||
                  n().state === `incomplete`) &&
                V(s) &&
                e(Ee, 3);
      });
      var De = z(Se, 2),
        Oe = (e) => {
          var t = W2(),
            o = L(t),
            s = I(o, !0),
            c = R(z(s), !0);
          A(o);
          var l = z(o, 2),
            u = (e) => {
              var t = U2(),
                n = R(t, !0);
              (B((e) => G(n, e), [() => Z(`action.keep`)]),
                H(`click`, t, () => (r().confirming = ``)),
                W(e, t));
            };
          (K(l, (e) => {
            V(a) === n().key && e(u);
          }),
            B(
              (e, t) => {
                ((o.disabled = V(i)[`del:${n().key}`]), G(s, e), G(c, t));
              },
              [
                () =>
                  V(a) === n().key ? Z(`action.delete`) : Z(`models.deleteAsk`),
                () => Z(`models.fromDisk`, { name: n().title }),
              ],
            ),
            H(`click`, o, () => r().deleteModel(n())),
            W(e, t));
        };
      K(De, (e) => {
        n().deleteName &&
          n().state !== `loaded` &&
          n().state !== `downloading` &&
          e(Oe);
      });
      var ke = z(De, 2),
        Ae = (e) => {
          var t = B2(),
            a = I(t, !0),
            o = R(z(a), !0);
          (A(t),
            B(
              (e, r) => {
                ((t.disabled = V(i)[`rm:${V(s).id}`]),
                  Y(t, `title`, e),
                  G(a, r),
                  G(o, n().title));
              },
              [() => Z(`models.forget.title`), () => Z(`models.forget`)],
            ),
            H(`click`, t, () => r().forget(V(s))),
            W(e, t));
        };
      (K(ke, (e) => {
        V(s)?.added && n().state !== `downloading` && e(Ae);
      }),
        A(xe),
        A(m),
        Ja(
          m,
          (e, t) => u?.(e, t),
          () => !!V(s) && V(s).id === V(o),
        ),
        B(
          (e, t) => {
            ((h = J(m, 1, `row svelte-11om7ce`, null, h, {
              loaded: n().state === `loaded`,
              followed: !!V(s) && V(s).id === V(o),
            })),
              G(y, n().title),
              J(S, 1, `badge ${f[n().state] ?? ``}`, `svelte-11om7ce`),
              G(C, e),
              G(O, t));
          },
          [() => Z(`models.state.${n().state}`), () => Ff(V(p))],
        ),
        W(e, m));
    },
    r = Do(t, `actions`, 7),
    i = N(() => r().pending),
    a = N(() => r().confirming),
    o = N(() => r().focusId),
    s = P(!1),
    c = N(() => Ep(t.yours, t.data.recent ?? [])),
    l = N(() => (V(s) || !V(c) ? t.yours : V(c)));
  function u(e, t) {
    let n = (t) => {
      t && e.scrollIntoView({ block: `nearest`, behavior: `smooth` });
    };
    return (n(t), { update: n });
  }
  let f = {
    available: ``,
    downloading: `info`,
    partial: `warn`,
    on_disk: `ok`,
    loaded: `ok`,
    incomplete: `err`,
  };
  var p = $2(),
    m = I(p),
    h = I(m, !0),
    g = z(h),
    _ = (e) => {
      var t = K2(),
        n = R(t, !0);
      (B((e) => G(n, e), [() => Z(`models.yours.recent`)]), W(e, t));
    };
  (K(g, (e) => {
    V(c) && !V(s) && e(_);
  }),
    A(m));
  var v = z(m, 2);
  (q(
    v,
    21,
    () => V(l),
    (e) => e.key,
    (e, t) => {
      n(e, () => V(t));
    },
  ),
    A(v));
  var y = z(v, 2),
    b = (e) => {
      var n = q2(),
        r = R(n, !0);
      (B(
        (e) => {
          (Y(n, `aria-expanded`, V(s)), G(r, e));
        },
        [
          () =>
            V(s)
              ? Z(`models.yours.fewer`)
              : ad(`models.yours.all`, t.yours.length),
        ],
      ),
        H(`click`, n, () => F(s, !V(s))),
        W(e, n));
    };
  K(y, (e) => {
    V(c) && e(b);
  });
  var x = z(y, 2),
    S = (e) => {
      var n = Q2(),
        o = I(n),
        s = R(o, !0),
        c = z(o, 2);
      (q(
        c,
        21,
        () => t.companions,
        (e) => e.path,
        (e, n) => {
          let o = N(() => yp(V(n), t.data));
          var s = Z2(),
            c = I(s),
            l = I(c),
            u = I(l),
            d = R(u, !0),
            f = z(u, 2),
            p = R(f, !0),
            m = z(f, 2),
            h = (e) => {
              var t = O2(),
                n = R(t, !0);
              (B((e) => G(n, e), [() => Z(`models.adapter.used`)]), W(e, t));
            };
          (K(m, (e) => {
            V(n).setting?.chosen && e(h);
          }),
            A(l));
          var g = z(l, 2),
            _ = R(g, !0),
            v = z(g, 2),
            y = (e) => {
              var t = F2(),
                n = R(t, !0);
              (B((e) => G(n, e), [() => Z(`models.adapter.help`)]), W(e, t));
            };
          (K(v, (e) => {
            V(n).setting &&
              (V(n).setting.chosen || V(n).goes_with?.length) &&
              e(y);
          }),
            A(c));
          var b = z(c, 2),
            x = I(b),
            S = (e) => {
              var t = J2(),
                a = I(t, !0),
                o = R(z(a), !0);
              (A(t),
                B(
                  (e) => {
                    ((t.disabled = V(i)[`use:${V(n).path}`]),
                      G(a, e),
                      G(o, V(n).name));
                  },
                  [
                    () =>
                      V(n).setting.chosen
                        ? Z(`models.adapter.stop`)
                        : Z(`models.adapter.use`),
                  ],
                ),
                H(`click`, t, () => r().toggleCompanion(V(n))),
                W(e, t));
            };
          K(x, (e) => {
            V(n).setting &&
              (V(n).setting.chosen || V(n).goes_with?.length) &&
              e(S);
          });
          var C = z(x, 2),
            w = (e) => {
              var t = X2(),
                s = L(t),
                c = I(s, !0),
                l = R(z(c), !0);
              A(s);
              var u = z(s, 2),
                d = (e) => {
                  var t = Y2(),
                    n = R(t, !0);
                  (B((e) => G(n, e), [() => Z(`action.keep`)]),
                    H(`click`, t, () => (r().confirming = ``)),
                    W(e, t));
                };
              (K(u, (e) => {
                V(a) === V(n).path && e(d);
              }),
                B(
                  (e) => {
                    ((s.disabled = V(i)[`del:${V(n).path}`]),
                      G(c, e),
                      G(l, V(n).name));
                  },
                  [
                    () =>
                      V(a) === V(n).path
                        ? Z(`action.delete`)
                        : Z(`models.deleteAsk`),
                  ],
                ),
                H(`click`, s, () => r().deleteModel(V(o))),
                W(e, t));
            };
          (K(C, (e) => {
            V(o).deleteName && e(w);
          }),
            A(b),
            A(s),
            B(
              (e, t) => {
                (G(d, V(n).name), G(p, e), G(_, t));
              },
              [
                () => Iv(V(n).role ?? ``),
                () =>
                  [
                    Ff(V(n).bytes),
                    zv(V(n).goes_with, V(n).fits),
                    V(n).repo
                      ? `${Z(`models.inHfCache`)} ${V(n).repo}`
                      : V(n).folder
                        ? `${Z(`models.in`)} ${V(n).folder}`
                        : ``,
                  ]
                    .filter(Boolean)
                    .join(`, `),
              ],
            ),
            W(e, s));
        },
      ),
        A(c),
        A(n),
        B((e) => G(s, e), [() => ad(`models.companions`, t.companions.length)]),
        W(e, n));
    };
  (K(x, (e) => {
    t.companions.length && e(S);
  }),
    A(p),
    B(
      (e, t) => {
        (G(h, e), Y(v, `aria-label`, t));
      },
      [() => Z(`models.yours`), () => Z(`models.yours`)],
    ),
    W(e, p),
    M());
}
ea([`click`]);
var t4 = U(
    `<li class="svelte-fatumo"><span class="badge ok svelte-fatumo"> </span> </li>`,
  ),
  n4 = U(
    `<li class="muted svelte-fatumo"><span class="badge svelte-fatumo"> </span> </li>`,
  ),
  r4 = U(
    `<li class="svelte-fatumo"><span class="badge info svelte-fatumo"> </span> </li> <!>`,
    1,
  ),
  i4 = U(
    `<div class="card progress svelte-fatumo" role="status"><p class="title svelte-fatumo"> </p> <progress class="svelte-fatumo"></progress> <ul class="svelte-fatumo"><!> <!></ul></div>`,
  );
function a4(e, t) {
  j(t, !0);
  let n = (e) => e.label ?? e.step,
    r = P(pn([])),
    i = ``;
  pr(() => {
    let e = t.progress;
    e &&
      (e.index === 0 && F(r, [], !0),
      i && i !== n(e) && !V(r).includes(i) && F(r, [...V(r), i], !0),
      (i = n(e)));
  });
  let a = N(() =>
    t.progress?.count && t.progress.index !== void 0
      ? t.progress.count - t.progress.index - 1
      : 0,
  );
  var o = i4(),
    s = I(o),
    c = R(s, !0),
    l = z(s, 2),
    u = z(l, 2),
    d = I(u);
  q(
    d,
    16,
    () => V(r),
    (e) => e,
    (e, t) => {
      var n = t4(),
        r = I(n),
        i = R(r, !0),
        a = z(r);
      (A(n),
        B(
          (e) => {
            (G(i, e), G(a, ` ${t ?? ``}`));
          },
          [() => Z(`plan.progress.done`)],
        ),
        W(e, n));
    },
  );
  var f = z(d, 2),
    p = (e) => {
      var r = r4(),
        i = L(r),
        o = I(i),
        s = R(o, !0),
        c = z(o);
      A(i);
      var l = z(i, 2),
        u = (e) => {
          var t = n4(),
            n = I(t),
            r = R(n, !0),
            i = z(n);
          (A(t),
            B(
              (e, t) => {
                (G(r, e), G(i, ` ${t ?? ``}`));
              },
              [
                () => Z(`plan.progress.next`),
                () => Z(`plan.progress.more`, { n: V(a) }),
              ],
            ),
            W(e, t));
        };
      (K(l, (e) => {
        V(a) > 0 && e(u);
      }),
        B(
          (e, t) => {
            (G(s, e), G(c, ` ${t ?? ``}`));
          },
          [() => Z(`plan.progress.running`), () => n(t.progress)],
        ),
        W(e, r));
    };
  (K(f, (e) => {
    t.progress && e(p);
  }),
    A(u),
    A(o),
    B(
      (e) => {
        (G(c, e),
          Y(l, `max`, t.progress?.count ?? 1),
          lo(l, t.progress?.index ?? 0));
      },
      [() => Z(`plan.progress.title`)],
    ),
    W(e, o),
    M());
}
var o4 = U(`<span class="badge ok"> </span>`),
  s4 = U(`<span class="badge warn"> </span>`);
function c4(e, t) {
  j(t, !0);
  var n = pa(),
    r = L(n),
    i = (e) => {
      var t = o4(),
        n = R(t, !0);
      (B(
        (e, r) => {
          (Y(t, `title`, e), G(n, r));
        },
        [() => Z(`streaming.on.hint`), () => Z(`streaming.on`)],
      ),
        W(e, t));
    },
    a = (e) => {
      var t = s4(),
        n = R(t, !0);
      (B(
        (e, r) => {
          (Y(t, `title`, e), G(n, r));
        },
        [() => Z(`streaming.off.hint`), () => Z(`streaming.off`)],
      ),
        W(e, t));
    };
  (K(r, (e) => {
    t.streaming ? e(i) : e(a, -1);
  }),
    W(e, n),
    M());
}
var l4 = new (class {
    #e = P(null);
    get data() {
      return V(this.#e);
    }
    set data(e) {
      F(this.#e, e, !0);
    }
    #t = P(``);
    get error() {
      return V(this.#t);
    }
    set error(e) {
      F(this.#t, e, !0);
    }
    async refresh() {
      try {
        ((this.data = await tf.models()), (this.error = ``));
      } catch (e) {
        this.error = qd(e);
      }
    }
    follow() {
      return (
        this.refresh(),
        gr(() => {
          let e = Q.downloadsFinished;
          pr(() => {
            Q.downloadsFinished !== e &&
              ((e = Q.downloadsFinished), this.refresh());
          });
        })
      );
    }
  })(),
  u4 = class {
    #e = P(pn({}));
    get pending() {
      return V(this.#e);
    }
    set pending(e) {
      F(this.#e, e, !0);
    }
    #t = P(``);
    get error() {
      return V(this.#t);
    }
    set error(e) {
      F(this.#t, e, !0);
    }
    #n = P(``);
    get focusId() {
      return V(this.#n);
    }
    set focusId(e) {
      F(this.#n, e, !0);
    }
    #r = P(``);
    get confirming() {
      return V(this.#r);
    }
    set confirming(e) {
      F(this.#r, e, !0);
    }
    #i = P(``);
    get loading() {
      return V(this.#i);
    }
    set loading(e) {
      F(this.#i, e, !0);
    }
    async run(e, t) {
      this.error = ``;
      try {
        await this.pend(e, t);
      } catch (e) {
        Kd(e) || (this.error = qd(e));
      }
    }
    async pend(e, t) {
      this.pending = { ...this.pending, [e]: !0 };
      try {
        return await t();
      } finally {
        this.pending = { ...this.pending, [e]: !1 };
      }
    }
    download(e) {
      ((this.focusId = e.id),
        this.run(`dl:${e.id}`, async () => {
          (await tf.download(e.id), await l4.refresh());
        }));
    }
    async added(e) {
      ((this.focusId = e), await l4.refresh());
      try {
        await this.pend(`dl:${e}`, () => tf.download(e));
      } finally {
        await l4.refresh();
      }
    }
    getFound(e) {
      this.focusId = e.id;
      let t = Ay.checks[e.id],
        n =
          t?.state === `done` && t.check.picked ? t.check.picked.name : e.name;
      this.run(`dl:${e.id}`, async () => {
        let t = await tf.discoverAdd({ ...e, name: n });
        await this.added(t.id);
      });
    }
    toggleCompanion(e) {
      let t = e.setting;
      t &&
        this.run(`use:${e.path}`, async () => {
          (Q.setConfig(
            await tf.updateConfig(
              t.chosen ? { reset: [t.key] } : { values: { [t.key]: e.path } },
            ),
          ),
            await l4.refresh());
        });
    }
    deletePartial(e) {
      this.run(`part:${e.id}`, async () => {
        (await tf.deletePartial(e.id),
          Q.forgetDownload(e.id),
          await l4.refresh());
      });
    }
    forget(e) {
      this.run(`rm:${e.id}`, async () => {
        (await tf.removeAdded(e.id), await l4.refresh());
      });
    }
    deleteModel(e) {
      let t = e.deleteName;
      t &&
        (this.confirming === e.key
          ? ((this.confirming = ``),
            this.run(`del:${e.key}`, async () => {
              (await tf.deleteModel(t, e.deleteDir),
                e.entry && Q.forgetDownload(e.entry.id),
                await l4.refresh());
            }))
          : (this.confirming = e.key));
    }
    load(e) {
      ((this.loading = e), this.run(`load:${e}`, () => tf.load(e)));
    }
    unload() {
      this.run(`unload`, tf.unload);
    }
    cancelDownload(e) {
      this.run(`cancel:${e}`, () => tf.cancelDownload(e));
    }
  },
  d4 = U(
    `<p class="banner error" role="alert"> <button type="button"> </button></p>`,
  ),
  f4 = U(`<p class="banner error" role="alert"> </p>`),
  p4 = U(`<p class="banner error"> </p>`),
  m4 = U(
    `<div class="banner info"><span> <strong> </strong> </span> <!> <button type="button"> </button> <a class="button primary"> </a></div>`,
  ),
  h4 = U(
    `<!> <section class="block search" aria-labelledby="another-title"><h2 id="another-title"> </h2> <!> <details class="more svelte-p8xmpw"><summary class="svelte-p8xmpw"> </summary> <!></details></section>`,
    1,
  ),
  g4 = U(
    `<section class="block first"><h2> </h2> <p class="have svelte-p8xmpw"> <button type="button" class="link"> </button></p> <ol class="three svelte-p8xmpw"><li class="svelte-p8xmpw"><strong> </strong> </li> <li class="svelte-p8xmpw"><strong> </strong> </li> <li class="svelte-p8xmpw"><strong> </strong> </li></ol> <!> <details class="more svelte-p8xmpw"><summary class="svelte-p8xmpw"> </summary> <!></details></section>`,
  ),
  _4 = U(
    `<!> <!> <!> <details class="where svelte-p8xmpw"><summary class="muted svelte-p8xmpw"> </summary> <!></details> <!>`,
    1,
  ),
  v4 = U(`<span class="skeleton svelte-p8xmpw"></span>`),
  y4 = U(`<div class="skel svelte-p8xmpw" aria-hidden="true"></div>`),
  b4 = U(
    `<div class="page-col models-page svelte-p8xmpw"><div class="page-head svelte-p8xmpw"><h1 class="svelte-p8xmpw"> </h1> <div class="head-actions svelte-p8xmpw"><button type="button"> </button></div> <p> </p></div> <!> <!> <!> <!> <!></div>`,
  );
function x4(e, t) {
  j(t, !0);
  let n = new u4(),
    r = N(() => l4.data),
    i = N(() => l4.error),
    a = () => l4.refresh(),
    o = (e) => n.added(e),
    s = N(() => Q.info?.model?.path ?? null),
    c = N(() => Bv(V(r)?.local ?? [])),
    l = N(() => (V(r) ? Tp(V(r), V(c).models, Q.downloads, V(s)) : [])),
    u = N(() => V(l).filter((e) => !e.suggested)),
    d = N(
      () =>
        !!V(r) &&
        V(u).length === 0 &&
        V(c).companions.length === 0 &&
        !Q.info?.model,
    ),
    f = N(() => Q.info?.state === `planning`),
    p = N(() => Q.info?.state === `loading` || V(f));
  Oo(() => {
    let e = l4.follow();
    Ay.discover();
    let t = Q.subscribe((e) => {
      e.event === `discover` && Ay.discover();
    });
    return () => {
      (e(), t());
    };
  });
  let m = !1,
    h = ``;
  pr(() => {
    let e = n.loading;
    if ((e !== h && ((h = e), (m = !1)), !e)) return;
    let t = Q.info?.state;
    t === `planning` || t === `loading`
      ? (m = !0)
      : t === `ready` && m && Q.info?.model?.path === e
        ? ((n.loading = ``), (location.hash = Dm(`chat`)))
        : (t === `error` || (t === `empty` && m)) && (n.loading = ``);
  });
  let g = P(!1);
  function _() {
    F(g, !0);
  }
  let v = !1;
  pr(() => {
    let e = Vh.target === `add-folder` && !!V(r);
    (e && !v && _(), (v = e));
  });
  var y = b4(),
    b = I(y),
    x = I(b),
    S = R(x, !0),
    C = z(x, 2),
    w = I(C),
    T = R(w, !0);
  A(C);
  var E = R(z(C, 2), !0);
  A(b);
  var D = z(b, 2),
    ee = (e) => {
      var t = d4(),
        n = I(t),
        r = z(n),
        o = R(r, !0);
      (A(t),
        B(
          (e, t) => {
            (G(n, `${e ?? ``} ${V(i) ?? ``} `), G(o, t));
          },
          [() => Z(`models.listFailed`), () => Z(`action.retry`)],
        ),
        H(`click`, r, a),
        W(e, t));
    };
  K(D, (e) => {
    V(i) && e(ee);
  });
  var O = z(D, 2),
    k = (e) => {
      var t = f4(),
        r = R(t, !0);
      (B(() => G(r, n.error)), W(e, t));
    };
  K(O, (e) => {
    n.error && e(k);
  });
  var te = z(O, 2),
    ne = (e) => {
      var t = p4(),
        n = R(t);
      (B(
        (e) => G(n, `${e ?? ``} ${Q.info.error ?? ``}`),
        [() => Z(`models.loadFailed`)],
      ),
        W(e, t));
    };
  K(te, (e) => {
    Q.info?.state === `error` && e(ne);
  });
  var re = z(te, 2),
    ie = (e) => {
      var t = m4(),
        r = I(t),
        i = I(r),
        a = z(i),
        o = R(a, !0),
        s = z(a);
      A(r);
      var c = z(r, 2);
      c4(c, {
        get streaming() {
          return Q.info.model.streaming;
        },
      });
      var l = z(c, 2),
        u = R(l, !0),
        d = z(l, 2),
        f = R(d, !0);
      (A(t),
        B(
          (e, t, r, a, c) => {
            (G(i, `${e ?? ``} `),
              G(o, Q.info.model.name),
              G(s, ` (${Q.info.model.arch ?? ``}, ${t ?? ``})`),
              (l.disabled = n.pending.unload),
              G(u, r),
              Y(d, `href`, a),
              G(f, c));
          },
          [
            () => Z(`models.loaded`),
            () => Z(`models.loadTime`, { s: Q.info.model.load_s.toFixed(1) }),
            () => Z(`models.unload`),
            () => Dm(`chat`),
            () => Z(`models.goToChat`),
          ],
        ),
        H(`click`, l, () => n.unload()),
        W(e, t));
    },
    ae = N(() => Q.info?.model && !V(l).some((e) => e.state === `loaded`)),
    oe = (e) => {
      var t = pa(),
        n = L(t),
        r = (e) => {
          a4(e, {
            get progress() {
              return Q.planProgress;
            },
          });
        };
      (K(n, (e) => {
        V(f) && e(r);
      }),
        W(e, t));
    };
  K(re, (e) => {
    V(ae) ? e(ie) : V(p) && e(oe, 1);
  });
  var se = z(re, 2),
    ce = (e) => {
      var t = _4(),
        i = L(t),
        a = (e) => {
          var t = h4(),
            i = L(t);
          e4(i, {
            get data() {
              return V(r);
            },
            get yours() {
              return V(u);
            },
            get companions() {
              return V(c).companions;
            },
            get loading() {
              return V(p);
            },
            get actions() {
              return n;
            },
          });
          var a = z(i, 2),
            s = I(a),
            l = R(s, !0),
            d = z(s, 2);
          uy(d, { onAdded: o });
          var f = z(d, 2),
            m = I(f),
            h = R(m, !0);
          (w2(z(m, 2), { onAdded: o }),
            A(f),
            A(a),
            B(
              (e, t) => {
                (G(l, e), G(h, t));
              },
              [() => Z(`models.another`), () => Z(`models.anyLink`)],
            ),
            W(e, t));
        };
      K(i, (e) => {
        V(d) || e(a);
      });
      var s = z(i, 2);
      l2(s, {
        get data() {
          return V(r);
        },
        get rows() {
          return V(l);
        },
        get loading() {
          return V(p);
        },
        get actions() {
          return n;
        },
      });
      var f = z(s, 2),
        m = (e) => {
          var t = g4(),
            n = I(t),
            i = R(n, !0),
            a = z(n, 2),
            s = I(a),
            c = z(s),
            l = R(c, !0);
          A(a);
          var u = z(a, 2),
            d = I(u),
            f = I(d),
            p = R(f, !0),
            m = z(f, 1, !0);
          A(d);
          var h = z(d, 2),
            g = I(h),
            v = R(g, !0),
            y = z(g, 1, !0);
          A(h);
          var b = z(h, 2),
            x = I(b),
            S = R(x, !0),
            C = z(x, 1, !0);
          (A(b), A(u));
          var w = z(u, 2);
          uy(w, { onAdded: o });
          var T = z(w, 2),
            E = I(T),
            D = R(E, !0);
          (w2(z(E, 2), { onAdded: o }),
            A(T),
            A(t),
            B(
              (e, t, n, r, a, o, c, u, d, f) => {
                (G(i, e),
                  G(s, `${t ?? ``} `),
                  G(l, n),
                  G(p, r),
                  G(m, a),
                  G(v, o),
                  G(y, c),
                  G(S, u),
                  G(C, d),
                  G(D, f));
              },
              [
                () => Z(`models.first`),
                () =>
                  V(r).folders?.hf_cache
                    ? Z(`models.have.hfCache`)
                    : Z(`models.have`),
                () =>
                  V(r).folders?.hf_cache
                    ? Z(`addFolder.hfCache.add`)
                    : Z(`models.have.add`),
                () => Z(`models.first.find`),
                () => Z(`models.first.find.how`),
                () => Z(`hf.check`),
                () => Z(`models.first.check.how`),
                () => Z(`models.first.download`),
                () => Z(`models.first.download.how`),
                () => Z(`models.orLink`),
              ],
            ),
            H(`click`, c, _),
            W(e, t));
        };
      K(f, (e) => {
        V(d) && e(m);
      });
      var h = z(f, 2),
        v = I(h),
        y = R(v, !0);
      (x2(z(v, 2), {
        get data() {
          return V(r);
        },
        onChanged: (e) => (l4.data = e),
        onAdd: _,
      }),
        A(h),
        vy(z(h, 2), {
          get data() {
            return V(r);
          },
          onChanged: (e) => (l4.data = e),
          get open() {
            return V(g);
          },
          set open(e) {
            F(g, e, !0);
          },
        }),
        B((e) => G(y, e), [() => Z(`models.where`)]),
        W(e, t));
    },
    le = (e) => {
      var t = y4();
      (q(
        t,
        20,
        () => [0, 1, 2],
        (e) => e,
        (e, t) => {
          W(e, v4());
        },
      ),
        A(t),
        W(e, t));
    };
  (K(se, (e) => {
    V(r) ? e(ce) : V(i) || e(le, 1);
  }),
    A(y),
    B(
      (e, t, n) => {
        (G(S, e), G(T, t), G(E, n));
      },
      [
        () => Z(`nav.models`),
        () => Z(`models.addFolder`),
        () => Z(`models.lead`),
      ],
    ),
    H(`click`, w, _),
    W(e, y),
    M());
}
ea([`click`]);
var S4 = U(`<span> </span>`);
function C4(e, t) {
  j(t, !0);
  let n = {
    measured: `ok`,
    derived: `info`,
    policy: ``,
    operator: `warn`,
    unprobed: `err`,
  };
  var r = S4(),
    i = R(r, !0);
  (B(
    (e) => {
      (J(r, 1, `badge ${n[t.source] ?? `` ?? ``}`), G(i, e));
    },
    [
      () =>
        Z(`source.${t.source}`) === `source.${t.source}`
          ? t.source
          : Z(`source.${t.source}`),
    ],
  ),
    W(e, r),
    M());
}
var w4 = U(`<span class="hint muted svelte-500l7q"> </span>`),
  T4 = U(
    `<details class="why svelte-500l7q"><summary class="svelte-500l7q"> </summary><p class="svelte-500l7q"> </p></details>`,
  ),
  E4 = U(`<a> </a>`),
  D4 = U(
    `<details class="row svelte-500l7q"><summary class="own-marker svelte-500l7q"><span class="label svelte-500l7q"> </span> <span class="figure value svelte-500l7q"> </span> <span class="end svelte-500l7q"><!><span class="chev svelte-500l7q" aria-hidden="true"><!></span></span></summary> <div class="reason svelte-500l7q"><p class="svelte-500l7q"> </p> <!> <!></div></details>`,
  ),
  O4 = U(
    `<details class="card group svelte-500l7q"><summary class="own-marker svelte-500l7q"><span class="title svelte-500l7q"> </span> <span class="badge"> </span> <span class="chev svelte-500l7q" aria-hidden="true"><!></span> <!></summary> <!></details>`,
  );
function k4(e, t) {
  j(t, !0);
  let n = N(() => W_(t.decisions)),
    r = N(() => [
      { title: Z(`plan.group.set`), hint: ``, rows: V(n).set, open: !0 },
      {
        title: Z(`plan.group.kept`),
        hint: Z(`plan.group.kept.hint`),
        rows: V(n).kept,
        open: !1,
      },
      {
        title: Z(`plan.group.notes`),
        hint: Z(`plan.group.notes.hint`),
        rows: V(n).notes,
        open: !1,
      },
    ]);
  var i = pa();
  (q(
    L(i),
    17,
    () => V(r),
    (e) => e.title,
    (e, t) => {
      var n = pa(),
        r = L(n),
        i = (e) => {
          var n = O4(),
            r = I(n),
            i = I(r),
            a = R(i, !0),
            o = z(i, 2),
            s = R(o, !0),
            c = z(o, 2);
          (X(I(c), { name: `chevronDown`, size: 16 }), A(c));
          var l = z(c, 2),
            u = (e) => {
              var n = w4(),
                r = R(n, !0);
              (B(() => G(r, V(t).hint)), W(e, n));
            };
          (K(l, (e) => {
            V(t).hint && e(u);
          }),
            A(r),
            q(
              z(r, 2),
              17,
              () => V(t).rows,
              Na,
              (e, t) => {
                var n = D4(),
                  r = I(n),
                  i = I(r),
                  a = R(i, !0),
                  o = z(i, 2),
                  s = R(o, !0),
                  c = z(o, 2),
                  l = I(c);
                C4(l, {
                  get source() {
                    return V(t).source;
                  },
                  get reason() {
                    return V(t).reason;
                  },
                });
                var u = z(l);
                (X(I(u), { name: `chevronDown`, size: 16 }), A(u), A(c), A(r));
                var d = z(r, 2),
                  f = I(d),
                  p = R(f, !0),
                  m = z(f, 2),
                  h = (e) => {
                    var n = T4(),
                      r = I(n),
                      i = R(r, !0),
                      a = R(z(r), !0);
                    (A(n),
                      B(
                        (e) => {
                          (G(i, e), G(a, V(t).reason));
                        },
                        [() => Z(`plan.why`)],
                      ),
                      W(e, n));
                  };
                K(m, (e) => {
                  V(t).brief && V(t).brief !== V(t).reason && e(h);
                });
                var g = z(m, 2),
                  _ = (e) => {
                    var n = E4(),
                      r = R(n, !0);
                    (B(
                      (e, t) => {
                        (Y(n, `href`, e), G(r, t));
                      },
                      [
                        () => jm(V(t).knob),
                        () => Z(`plan.inSettings`, { label: V(t).label }),
                      ],
                    ),
                      W(e, n));
                  };
                (K(g, (e) => {
                  V(t).label && V(t).group !== `notes` && e(_);
                }),
                  A(d),
                  A(n),
                  B(
                    (e) => {
                      (G(a, e),
                        G(
                          s,
                          V(t).value_text ??
                            (V(t).value && V(t).value !== `-`
                              ? V(t).value
                              : ``),
                        ),
                        G(p, V(t).brief || V(t).reason));
                    },
                    [() => G_(V(t))],
                  ),
                  W(e, n));
              },
            ),
            A(n),
            B(() => {
              ((n.open = V(t).open), G(a, V(t).title), G(s, V(t).rows.length));
            }),
            W(e, n));
        };
      (K(r, (e) => {
        V(t).rows.length && e(i);
      }),
        W(e, n));
    },
  ),
    W(e, i),
    M());
}
var A4 = U(`<p class="warn-text svelte-1ozgtnc"> </p>`),
  j4 = U(
    `<details class="command svelte-1ozgtnc"><summary class="svelte-1ozgtnc"> </summary> <pre class="cmd svelte-1ozgtnc"> </pre> <button type="button" class="small"> </button></details>`,
  ),
  M4 = U(`<span class="ok-text svelte-1ozgtnc" role="status"> </span>`),
  N4 = U(
    `<div class="banner warn"><span> </span> <pre class="cmd svelte-1ozgtnc"> </pre></div>`,
  ),
  P4 = U(
    `<details class="dev svelte-1ozgtnc"><summary class="svelte-1ozgtnc"> </summary> <!> <!> <div class="row svelte-1ozgtnc"><button type="button"> </button> <span class="muted"> </span> <!> <a class="doc svelte-1ozgtnc" target="_blank" rel="noopener noreferrer"> </a></div> <!></details>`,
  );
function F4(e, t) {
  j(t, !0);
  let n = N(() => (t.plan.args?.length ? Uf(t.plan.args) : ``)),
    r = P(`idle`),
    i = rd((e, t) => F(r, t, !0), { failureStays: !1 }),
    a = P(`idle`),
    o = rd((e, t) => F(a, t, !0));
  var s = P4(),
    c = I(s),
    l = R(c, !0),
    u = z(c, 2),
    d = (e) => {
      var n = A4(),
        r = R(n);
      (B(
        (e, t) => G(r, `${e ?? ``} ${t ?? ``}`),
        [() => Z(`plan.notApplicable`), () => t.plan.not_applicable.join(`, `)],
      ),
        W(e, n));
    };
  K(u, (e) => {
    t.plan.not_applicable?.length && e(d);
  });
  var f = z(u, 2),
    p = (e) => {
      var t = j4(),
        a = I(t),
        o = R(a, !0),
        s = z(a, 2),
        c = R(s, !0),
        l = z(s, 2),
        u = R(l, !0);
      (A(t),
        B(
          (e, t) => {
            (G(o, e), G(c, V(n)), G(u, t));
          },
          [
            () => Z(`plan.section.command`),
            () =>
              V(r) === `ok`
                ? Z(`action.copied`)
                : V(r) === `failed`
                  ? Z(`action.copyFailed`)
                  : Z(`action.copy`),
          ],
        ),
        H(`click`, l, () => i(V(n))),
        W(e, t));
    };
  K(f, (e) => {
    V(n) && e(p);
  });
  var m = z(f, 2),
    h = I(m),
    g = R(h, !0),
    _ = z(h, 2),
    v = R(_, !0),
    y = z(_, 2),
    b = (e) => {
      var t = M4(),
        n = R(t, !0);
      (B((e) => G(n, e), [() => Z(`plan.diagnostic.copied`)]), W(e, t));
    };
  K(y, (e) => {
    V(a) === `ok` && e(b);
  });
  var x = z(y, 2);
  Y(
    x,
    `href`,
    `https://github.com/Helldez/BigMoeOnEdge/blob/main/docs/hardware-planning.md`,
  );
  var S = R(x, !0);
  A(m);
  var C = z(m, 2),
    w = (e) => {
      var n = N4(),
        r = I(n),
        i = R(r, !0),
        a = R(z(r, 2), !0);
      (A(n),
        B(
          (e, t) => {
            (G(i, e), G(a, t));
          },
          [
            () => Z(`plan.clipboard`),
            () => Z_(t.plan.args ?? [], t.plan.explain ?? ``),
          ],
        ),
        W(e, n));
    };
  (K(C, (e) => {
    V(a) === `failed` && e(w);
  }),
    A(s),
    B(
      (e, t, n, r) => {
        (G(l, e), G(g, t), G(v, n), G(S, r));
      },
      [
        () => Z(`machine.dev`),
        () => Z(`plan.diagnostic`),
        () => Z(`plan.diagnostic.help`),
        () => Z(`plan.howItDecides`),
      ],
    ),
    H(`click`, h, () => o(Z_(t.plan.args ?? [], t.plan.explain ?? ``))),
    W(e, s),
    M());
}
ea([`click`]);
var I4 = U(
    `<li class="svelte-8rd2q0"><span class="k svelte-8rd2q0"> </span> <span class="fig figure svelte-8rd2q0"> <span class="of svelte-8rd2q0"> </span></span> <span class="txt svelte-8rd2q0"> </span></li>`,
  ),
  L4 = U(
    `<li class="svelte-8rd2q0"><span class="k svelte-8rd2q0"> </span> <span class="fig figure svelte-8rd2q0"> </span> <span class="txt svelte-8rd2q0"> </span></li>`,
  ),
  R4 = U(`<span class="txt svelte-8rd2q0"> </span>`),
  z4 = U(`<span> </span> `, 1),
  B4 = U(
    `<li class="svelte-8rd2q0"><span class="k svelte-8rd2q0"> </span> <span class="fig figure svelte-8rd2q0"> <span class="of svelte-8rd2q0"> </span></span> <span class="txt svelte-8rd2q0"><!></span></li>`,
  ),
  V4 = U(
    `<div class="wrap svelte-8rd2q0"><ol class="story svelte-8rd2q0"><!> <!> <li class="so svelte-8rd2q0"><span class="k svelte-8rd2q0"> </span> <span class="fig sentence svelte-8rd2q0"> </span> <!></li> <!></ol></div>`,
  );
function H4(e, t) {
  j(t, !0);
  let n = N(() => t.plan.host),
    r = N(() => t.plan.model_facts),
    i = N(() => t.plan.decisions.find((e) => e.knob === `regime`)),
    a = N(() => J_(t.plan.predicted, t.plan.measured)),
    o = N(() => V(a).measuredTokS ?? V(a).predictedTokS);
  var s = V4(),
    c = I(s),
    l = I(c),
    u = (e) => {
      var t = I4(),
        r = I(t),
        i = R(r, !0),
        a = z(r, 2),
        o = I(a),
        s = R(z(o));
      A(a);
      var c = R(z(a, 2), !0);
      (A(t),
        B(
          (e, t, r) => {
            (G(i, e),
              G(o, `${t ?? ``} `),
              G(s, `/ ${r ?? ``}`),
              G(c, V(n).text));
          },
          [
            () => Z(`machine.story.memory`),
            () => Ff(V(n).holdable),
            () => Ff(V(n).memory_total),
          ],
        ),
        W(e, t));
    };
  K(l, (e) => {
    V(n) && V(n).memory_total > 0 && e(u);
  });
  var d = z(l, 2),
    f = (e) => {
      var t = L4(),
        n = I(t),
        i = R(n, !0),
        a = z(n, 2),
        o = R(a, !0),
        s = R(z(a, 2), !0);
      (A(t),
        B(
          (e, t) => {
            (G(i, e), G(o, t), G(s, V(r).size_text));
          },
          [() => Z(`machine.story.model`), () => Ff(V(r).file_bytes)],
        ),
        W(e, t));
    };
  K(d, (e) => {
    V(r) && V(r).file_bytes > 0 && e(f);
  });
  var p = z(d, 2),
    m = I(p),
    h = R(m, !0),
    g = z(m, 2),
    _ = R(g, !0),
    v = z(g, 2),
    y = (e) => {
      var t = R4(),
        n = R(t, !0);
      (B(() => G(n, V(i).brief)), W(e, t));
    };
  (K(v, (e) => {
    V(i)?.brief && e(y);
  }),
    A(p));
  var b = z(p, 2),
    x = (e) => {
      var n = B4(),
        r = I(n),
        i = R(r, !0),
        s = z(r, 2),
        c = I(s),
        l = R(z(c), !0);
      A(s);
      var u = z(s, 2),
        d = I(u),
        f = (e) => {
          var n = z4(),
            r = L(n),
            i = R(r, !0),
            a = z(r);
          (B(() => {
            (J(
              r,
              1,
              `badge ${t.plan.speed_check.tone === `ok` ? `ok` : `warn`}`,
            ),
              G(i, t.plan.speed_check.badge),
              G(a, ` ${t.plan.speed_check.against ?? ``}`));
          }),
            W(e, n));
        },
        p = (e) => {
          var t = fa();
          (B((e) => G(t, e), [() => Z(`machine.story.afterLoad`)]), W(e, t));
        };
      (K(d, (e) => {
        t.plan.speed_check ? e(f) : V(a).measuredTokS === null && e(p, 1);
      }),
        A(u),
        A(n),
        B(
          (e, t, n) => {
            (G(i, e), G(c, `${t ?? ``} `), G(l, n));
          },
          [
            () =>
              V(a).measuredTokS === null
                ? Z(`machine.story.expected`)
                : Z(`machine.story.measured`),
            () => q_(V(o)),
            () => Z(`unit.tokPerSec`),
          ],
        ),
        W(e, n));
    };
  (K(b, (e) => {
    V(o) !== null && e(x);
  }),
    A(c),
    A(s),
    B(
      (e) => {
        (G(h, e), G(_, t.plan.summary?.sentence ?? t.plan.regime));
      },
      [() => Z(`machine.story.so`)],
    ),
    W(e, s),
    M());
}
var U4 = U(`<span></span>`),
  W4 = U(`<span class="part onstorage svelte-1ag4mym"></span>`),
  G4 = U(
    `<div class="row svelte-1ag4mym"><span class="name svelte-1ag4mym"> </span> <div class="track model svelte-1ag4mym"><span class="part inmem svelte-1ag4mym"></span> <!> <span class="edge svelte-1ag4mym"></span></div></div>`,
  ),
  K4 = U(
    `<li class="svelte-1ag4mym"><span></span> <span class="figure"> </span></li>`,
  ),
  q4 = U(
    `<li class="svelte-1ag4mym"><span class="sw onstorage svelte-1ag4mym"></span> <span class="figure"> </span></li>`,
  ),
  J4 = U(
    `<div class="band svelte-1ag4mym" role="img"><div class="row svelte-1ag4mym"><span class="name svelte-1ag4mym"> </span> <div class="track svelte-1ag4mym"></div></div> <!> <ul class="legend svelte-1ag4mym"><!> <!></ul></div>`,
  );
function Y4(e, t) {
  j(t, !0);
  let n = N(() => om(t.plan, Z(`machine.band.other`), Z(`machine.band.free`))),
    r = N(() => sm(t.plan)),
    i = N(() => (V(r) ? Math.max(1, V(r).file / V(r).scale) : 1)),
    a = (e, t) => `${(100 * e) / t / V(i)}%`,
    o = (e) =>
      `color-mix(in srgb, var(--series-2) ${Math.max(28, 100 - e * 18)}%, var(--surface))`;
  var s = pa(),
    c = L(s),
    l = (e) => {
      let i = N(() => t.plan.host?.memory_total ?? 1);
      var s = J4(),
        c = I(s),
        l = I(c),
        u = R(l, !0),
        d = z(l, 2);
      (q(
        d,
        23,
        () => V(n),
        (e) => e.key,
        (e, t, r) => {
          let s = N(() =>
            V(t).kind === `held`
              ? V(n)
                  .slice(0, V(r))
                  .filter((e) => e.kind === `held`).length
              : 0,
          );
          var c = U4();
          let l;
          (B(
            (e, n, r) => {
              (J(c, 1, `part ${V(t).kind ?? ``}`, `svelte-1ag4mym`),
                Y(c, `title`, `${V(t).label ?? ``}: ${e ?? ``}`),
                (l = Xa(c, ``, l, { width: n, background: r })));
            },
            [
              () => Ff(V(t).bytes),
              () => a(V(t).bytes, V(i)),
              () => (V(t).kind === `held` ? o(V(s)) : void 0),
            ],
          ),
            W(e, c));
        },
      ),
        A(d),
        A(c));
      var f = z(c, 2),
        p = (e) => {
          var t = G4(),
            n = I(t),
            o = R(n, !0),
            s = z(n, 2),
            c = I(s);
          let l;
          var u = z(c, 2),
            d = (e) => {
              var t = W4();
              let n;
              (B(
                (e, r) => {
                  (Y(t, `title`, e), (n = Xa(t, ``, n, { width: r })));
                },
                [
                  () => Z(`machine.band.onStorage`),
                  () => a(V(r).onStorage, V(r).scale),
                ],
              ),
                W(e, t));
            };
          K(u, (e) => {
            V(r).onStorage > 0 && e(d);
          });
          var f = z(u, 2);
          let p;
          (A(s),
            A(t),
            B(
              (e, t, n, r, i) => {
                (G(o, e),
                  Y(c, `title`, t),
                  (l = Xa(c, ``, l, { width: n })),
                  Y(f, `title`, r),
                  (p = Xa(f, ``, p, { left: i })));
              },
              [
                () => Z(`machine.band.model`),
                () => Z(`machine.band.inMemory`),
                () => a(V(r).inMemory, V(r).scale),
                () => Z(`machine.band.edge`),
                () => a(V(i), V(r).scale),
              ],
            ),
            W(e, t));
        };
      K(f, (e) => {
        V(r) && e(p);
      });
      var m = z(f, 2),
        h = I(m);
      q(
        h,
        19,
        () => V(n),
        (e) => e.key,
        (e, t, r) => {
          let i = N(() =>
            V(t).kind === `held`
              ? V(n)
                  .slice(0, V(r))
                  .filter((e) => e.kind === `held`).length
              : 0,
          );
          var a = K4(),
            s = I(a);
          let c;
          var l = z(s),
            u = R(z(l), !0);
          (A(a),
            B(
              (e, n) => {
                (J(s, 1, `sw ${V(t).kind ?? ``}`, `svelte-1ag4mym`),
                  (c = Xa(s, ``, c, { background: e })),
                  G(l, `${V(t).label ?? ``} `),
                  G(u, n));
              },
              [
                () => (V(t).kind === `held` ? o(V(i)) : void 0),
                () => Ff(V(t).bytes),
              ],
            ),
            W(e, a));
        },
      );
      var g = z(h, 2),
        _ = (e) => {
          var t = q4(),
            n = z(I(t)),
            i = R(z(n), !0);
          (A(t),
            B(
              (e, t) => {
                (G(n, `${e ?? ``} `), G(i, t));
              },
              [() => Z(`machine.band.onStorage`), () => Ff(V(r).onStorage)],
            ),
            W(e, t));
        };
      (K(g, (e) => {
        V(r) && V(r).onStorage > 0 && e(_);
      }),
        A(m),
        A(s),
        B(
          (e, t) => {
            (Y(s, `aria-label`, e), G(u, t));
          },
          [
            () =>
              V(n)
                .map((e) => `${e.label} ${Ff(e.bytes)}`)
                .join(`, `),
            () => Z(`machine.band.memory`),
          ],
        ),
        W(e, s));
    };
  (K(c, (e) => {
    V(n).length && e(l);
  }),
    W(e, s),
    M());
}
var X4 = U(`<span><!></span>`),
  Z4 = U(`<small class="svelte-9g7jys"> </small>`),
  Q4 = U(`<p class="fig figure svelte-9g7jys"> <!></p>`),
  $4 = U(`<p class="sub figure svelte-9g7jys"> </p>`),
  e3 = U(`<span> </span>`),
  t3 = U(`<p class="roles svelte-9g7jys"></p>`),
  n3 = U(`<p class="why svelte-9g7jys"> </p>`),
  r3 = U(`<a target="_blank" rel="noopener noreferrer"> </a>`),
  i3 = U(`<p class="credit svelte-9g7jys"><!> </p>`),
  a3 = U(
    `<article><div class="pic svelte-9g7jys"><!></div> <div class="body svelte-9g7jys"><h3 class="svelte-9g7jys"><span class="sw svelte-9g7jys" aria-hidden="true"></span><span class="nm svelte-9g7jys"> </span></h3> <!> <!> <!> <!> <!></div></article>`,
  );
function o3(e, t) {
  j(t, !0);
  let n = Do(t, `figure`, 3, ``),
    r = Do(t, `unit`, 3, ``),
    i = Do(t, `sub`, 3, ``),
    a = Do(t, `roles`, 19, () => []),
    o = Do(t, `why`, 3, ``),
    s = Do(t, `dim`, 3, !1),
    c = Do(t, `anchor`, 15),
    l = N(() => !!t.picture?.credit);
  var u = a3();
  let d;
  var f = I(u),
    p = I(f),
    m = (e) => {
      var n = X4();
      let r;
      (a1(I(n), {
        get picture() {
          return t.picture;
        },
        get alt() {
          return t.name;
        },
      }),
        A(n),
        B(() => (r = J(n, 1, `art svelte-9g7jys`, null, r, { photo: V(l) }))),
        W(e, n));
    };
  (K(p, (e) => {
    t.picture && e(m);
  }),
    A(f),
    bo(
      f,
      (e) => c(e),
      () => c(),
    ));
  var h = z(f, 2),
    g = I(h),
    _ = R(z(I(g)), !0);
  A(g);
  var v = z(g, 2),
    y = (e) => {
      var t = Q4(),
        i = I(t, !0),
        a = z(i),
        o = (e) => {
          var t = Z4(),
            n = R(t, !0);
          (B(() => G(n, r())), W(e, t));
        };
      (K(a, (e) => {
        r() && e(o);
      }),
        A(t),
        B(() => G(i, n())),
        W(e, t));
    };
  K(v, (e) => {
    n() && e(y);
  });
  var b = z(v, 2),
    x = (e) => {
      var t = $4(),
        n = R(t, !0);
      (B(() => G(n, i())), W(e, t));
    };
  K(b, (e) => {
    i() && e(x);
  });
  var S = z(b, 2),
    C = (e) => {
      var t = t3();
      (q(
        t,
        21,
        a,
        (e) => e.text,
        (e, t) => {
          var n = e3(),
            r = R(n, !0);
          (B(() => {
            (J(
              n,
              1,
              `badge ${(V(t).tone === `ok` ? `job` : (V(t).tone ?? ``)) ?? ``}`,
              `svelte-9g7jys`,
            ),
              G(r, V(t).text));
          }),
            W(e, n));
        },
      ),
        A(t),
        W(e, t));
    };
  K(S, (e) => {
    a().length && e(C);
  });
  var w = z(S, 2),
    T = (e) => {
      var t = n3(),
        n = R(t, !0);
      (B(() => G(n, o())), W(e, t));
    };
  K(w, (e) => {
    o() && e(T);
  });
  var E = z(w, 2),
    D = (e) => {
      var n = i3(),
        r = I(n),
        i = (e) => {
          var n = r3(),
            r = R(n, !0);
          (B(
            (e) => {
              (Y(n, `href`, t.picture.source), G(r, e));
            },
            [() => Z(`machine.photo`)],
          ),
            W(e, n));
        },
        a = (e) => {
          var t = fa();
          (B((e) => G(t, e), [() => Z(`machine.photo`)]), W(e, t));
        };
      K(r, (e) => {
        t.picture.source ? e(i) : e(a, -1);
      });
      var o = z(r);
      (A(n),
        B(() =>
          G(
            o,
            `:
        ${t.picture.credit ?? ``}${t.picture.license ? `, ${t.picture.license}` : ``}`,
          ),
        ),
        W(e, n));
    };
  (K(E, (e) => {
    V(l) && t.picture && e(D);
  }),
    A(h),
    A(u),
    B(() => {
      ((d = J(u, 1, `node ${t.role ?? ``}`, `svelte-9g7jys`, d, { dim: s() })),
        Y(g, `title`, t.name),
        G(_, t.name));
    }),
    W(e, u),
    M());
}
var s3 = da(`<path></path>`),
  c3 = da(`<!><path></path>`, 1),
  l3 = U(`<span class="flow-label figure svelte-19sieqk"> </span>`),
  u3 = U(`<p class="flow-note figure svelte-19sieqk"> </p>`),
  d3 = U(
    `<div class="part storage-part svelte-19sieqk"><!> <!></div> <div class="part memory-part svelte-19sieqk"><!></div>`,
    1,
  ),
  f3 = U(`<p class="muted none svelte-19sieqk"> </p>`),
  p3 = U(`<p class="said svelte-19sieqk"><span> </span> </p>`),
  m3 = U(
    `<p class="big svelte-19sieqk"><!></p> <p class="said svelte-19sieqk"> </p> <!>`,
    1,
  ),
  h3 = U(`<p class="said svelte-19sieqk"> </p>`),
  g3 = U(`<span><strong class="svelte-19sieqk"> </strong> </span>`),
  _3 = U(`<p class="lanes svelte-19sieqk"></p>`),
  v3 = U(
    `<div class="wrap svelte-19sieqk"><div role="group"><svg class="flows svelte-19sieqk" aria-hidden="true"></svg> <!> <!> <div><!> <!></div> <div class="part result-part svelte-19sieqk"><span class="end svelte-19sieqk" aria-hidden="true"></span> <div class="result svelte-19sieqk" aria-live="polite"><!></div></div></div></div> <!>`,
    1,
  );
function y3(e, t) {
  j(t, !0);
  let n = N(() => t.plan.host),
    r = N(
      () => t.plan.regime === `experts-stream` && !t.plan.streaming_declined,
    ),
    i = N(() => (V(n) && V(n).storage_mibs > 0 ? Rf(V(n).storage_mibs) : 0)),
    a = N(() => sm(t.plan)),
    o = N(() => nm(t.plan)),
    s = N(() => rm(t.plan)),
    c = N(() =>
      [...(t.plan.devices ?? [])].sort(
        (e, t) => Number(t.status === `used`) - Number(e.status === `used`),
      ),
    ),
    l = (e) => {
      let n = t.plan.devices?.find((t) => t.name === e);
      return n?.description && n.description !== e ? n.description : e;
    },
    u = N(() => t.plan.summary?.lanes ?? []),
    d = N(() => J_(t.plan.predicted, t.plan.measured)),
    f = (e) => {
      let t = e.lastIndexOf(` `);
      return t > 0 ? { n: e.slice(0, t), u: e.slice(t + 1) } : { n: e, u: `` };
    },
    p = N(() => f(Ff(V(s)))),
    m = P(void 0),
    h = P(void 0),
    g = P(void 0),
    _ = P(void 0),
    v = pn([]),
    y = N(() => {
      let e = [];
      V(h) &&
        V(g) &&
        e.push({
          from: V(h),
          to: V(g),
          role: `storage`,
          heavy: V(r),
          dashed: !V(r),
        });
      let t = V(c)
          .map((e, t) => ({ d: e, el: v[t] }))
          .filter((e) => e.d.status === `used` && e.el),
        n = V(g);
      if (n)
        for (let r of t)
          e.push({ from: n, to: r.el, role: `memory`, shift: -4 });
      if (V(_)) {
        for (let n of t)
          e.push({ from: n.el, to: V(_), role: `compute`, shift: 4 });
        !t.length && n && e.push({ from: n, to: V(_), role: `memory` });
      }
      return e;
    }),
    b = P(pn([])),
    x = P(null),
    S = P(pn({ w: 0, h: 0 })),
    C = () => [V(h), V(g), ...v].filter((e) => !!e);
  function w() {
    if (!V(m)) return;
    let e = V(m).getBoundingClientRect();
    F(S, { w: e.width, h: e.height }, !0);
    let t = [];
    F(x, null);
    for (let n of V(y)) {
      let r = n.from.getBoundingClientRect(),
        i = n.to.getBoundingClientRect(),
        a = i.left >= r.right - 1,
        o,
        s;
      if (a) {
        let t = r.right - e.left,
          n = r.top + r.height / 2 - e.top,
          a = i.left - e.left,
          c = i.top + i.height / 2 - e.top,
          l = (t + a) / 2;
        ((o = `M${t} ${n} C${l} ${n} ${l} ${c} ${a} ${c}`),
          (s = { x: l, y: (n + c) / 2 }));
      } else {
        let t = n.shift ?? 0,
          a = r.left + r.width / 2 - e.left + t,
          c = r.bottom - e.top,
          l = i.left + i.width / 2 - e.left + t,
          u = i.top - e.top,
          d = (c + u) / 2;
        if (
          C().some((t) => {
            if (t === n.from || t === n.to) return !1;
            let o = t.getBoundingClientRect(),
              s = Math.min(a, l) + e.left;
            return (
              o.left < s && o.right > s && o.bottom > r.bottom && o.top < i.top
            );
          })
        ) {
          let n = (Math.min(r.left, i.left) - e.left) / 2 + t,
            a = r.top + r.height / 2 - e.top,
            c = i.top + i.height / 2 - e.top;
          ((o = `M${r.left - e.left} ${a} H${n} V${c} H${i.left - e.left}`),
            (s = { x: n, y: (a + c) / 2 }));
        } else
          ((o = `M${a} ${c} C${a} ${d} ${l} ${d} ${l} ${u}`),
            (s = { x: Math.max(a, l), y: d }));
      }
      (n.role === `storage` && F(x, { ...s, stacked: !a }, !0),
        t.push({ d: o, role: n.role, heavy: n.heavy, dashed: n.dashed }));
    }
    F(b, t, !0);
  }
  pr(() => {
    let e = V(y).flatMap((e) => [e.from, e.to]);
    if (!V(m)) return;
    let t = new ResizeObserver(() => w());
    t.observe(V(m));
    for (let n of new Set(e)) t.observe(n);
    return (w(), () => t.disconnect());
  });
  let T = N(() =>
    V(r) && V(a) && V(a).onStorage > 0
      ? Z(`machine.flow.streams`, { size: Ff(V(a).onStorage) })
      : V(r)
        ? Z(`machine.flow.stream`)
        : Z(`machine.flow.load`),
  );
  var E = v3(),
    D = L(E),
    ee = I(D);
  let O;
  var k = I(ee);
  (q(
    k,
    21,
    () => V(b),
    Na,
    (e, t) => {
      var n = c3(),
        r = L(n),
        i = (e) => {
          var n = s3();
          let r;
          (B(() => {
            (Y(n, `d`, V(t).d),
              (r = J(n, 0, `flow casing svelte-19sieqk`, null, r, {
                heavy: V(t).heavy,
                dashed: V(t).dashed,
              })));
          }),
            W(e, n));
        };
      K(r, (e) => {
        V(t).role === `compute` && e(i);
      });
      var a = z(r);
      let o;
      (B(() => {
        (Y(a, `d`, V(t).d),
          (o = J(a, 0, `flow ${V(t).role ?? ``}`, `svelte-19sieqk`, o, {
            heavy: V(t).heavy,
            dashed: V(t).dashed,
          })));
      }),
        W(e, n));
    },
  ),
    A(k));
  var te = z(k, 2),
    ne = (e) => {
      var t = l3();
      let n;
      var r = R(t, !0);
      (B(() => {
        ((n = Xa(t, ``, n, {
          left: `${V(x).x ?? ``}px`,
          top: `${V(x).y ?? ``}px`,
        })),
          G(r, V(T)));
      }),
        W(e, t));
    };
  K(te, (e) => {
    V(n) && V(x) && !V(x).stacked && e(ne);
  });
  var re = z(te, 2),
    ie = (e) => {
      var a = d3(),
        c = L(a),
        l = I(c);
      {
        let e = N(() => Z(`machine.storage`)),
          a = N(() => (V(i) > 0 ? V(i).toFixed(1) : ``)),
          o = N(() => (V(i) > 0 ? Z(`unit.gbPerSec`) : ``)),
          s = N(() =>
            Z(`machine.storage.holds`, {
              size: Ff(t.plan.model_facts?.file_bytes ?? 0),
            }),
          ),
          c = N(() =>
            V(r) ? Z(`machine.storage.streams`) : Z(`machine.storage.once`),
          );
        o3(l, {
          role: `storage`,
          get picture() {
            return V(n).storage_picture;
          },
          get name() {
            return V(e);
          },
          get figure() {
            return V(a);
          },
          get unit() {
            return V(o);
          },
          get sub() {
            return V(s);
          },
          get why() {
            return V(c);
          },
          get anchor() {
            return V(h);
          },
          set anchor(e) {
            F(h, e, !0);
          },
        });
      }
      var u = z(l, 2),
        d = (e) => {
          var t = u3(),
            n = R(t, !0);
          (B(() => G(n, V(T))), W(e, t));
        };
      (K(u, (e) => {
        V(x)?.stacked && e(d);
      }),
        A(c));
      var f = z(c, 2),
        m = I(f);
      {
        let e = N(() =>
            Z(`machine.memory.name`, { size: Ff(V(n).memory_total) }),
          ),
          t = N(() => (V(s) > 0 ? V(p).n : ``)),
          r = N(() =>
            V(s) > 0 ? `${V(p).u} ${Z(`machine.memory.held`)}` : ``,
          ),
          i = N(() => Z(`machine.memory.free`, { size: Ff(V(n).holdable) })),
          a = N(() =>
            V(o)
              .map((e) => `${e.label ?? e.name} ${Ff(e.bytes)}`)
              .join(`, `),
          );
        o3(m, {
          role: `memory`,
          get picture() {
            return V(n).memory_picture;
          },
          get name() {
            return V(e);
          },
          get figure() {
            return V(t);
          },
          get unit() {
            return V(r);
          },
          get sub() {
            return V(i);
          },
          get why() {
            return V(a);
          },
          get anchor() {
            return V(g);
          },
          set anchor(e) {
            F(g, e, !0);
          },
        });
      }
      (A(f), W(e, a));
    };
  K(re, (e) => {
    V(n) && e(ie);
  });
  var ae = z(re, 2);
  let oe;
  var se = I(ae);
  q(
    se,
    19,
    () => V(c),
    (e) => e.name,
    (e, t, n) => {
      {
        let r = N(() => V(t).description || V(t).name),
          i = N(() =>
            [
              V(t).backend && V(t).backend !== V(t).description
                ? V(t).backend
                : ``,
              V(t).own_memory && V(t).memory_total > 0
                ? Z(`machine.device.own`, { size: Ff(V(t).memory_total) })
                : ``,
            ]
              .filter(Boolean)
              .join(`, `),
          ),
          a = N(() =>
            V(t).badge ? [{ text: V(t).badge, tone: K_(V(t)) }] : [],
          ),
          o = N(() => [V(t).rate_text, V(t).why].filter(Boolean).join(`. `)),
          s = N(() => V(t).status !== `used`);
        o3(e, {
          role: `compute`,
          get picture() {
            return V(t).picture;
          },
          get name() {
            return V(r);
          },
          get sub() {
            return V(i);
          },
          get roles() {
            return V(a);
          },
          get why() {
            return V(o);
          },
          get dim() {
            return V(s);
          },
          get anchor() {
            return v[V(n)];
          },
          set anchor(e) {
            v[V(n)] = e;
          },
        });
      }
    },
  );
  var ce = z(se, 2),
    le = (e) => {
      var n = f3(),
        r = R(n, !0);
      (B(() => G(r, t.plan.devices_none_text)), W(e, n));
    };
  (K(ce, (e) => {
    t.plan.devices_none_text && e(le);
  }),
    A(ae));
  var ue = z(ae, 2),
    de = I(ue);
  bo(
    de,
    (e) => F(_, e),
    () => V(_),
  );
  var fe = z(de, 2),
    pe = I(fe),
    me = (e) => {
      var n = m3(),
        r = L(n),
        i = I(r);
      {
        let e = N(() => q_(V(d).measuredTokS));
        t1(i, {
          get value() {
            return V(e);
          },
          size: `clamp(3rem, 8cqi, 5rem)`,
        });
      }
      A(r);
      var a = z(r, 2),
        o = R(a, !0),
        s = z(a, 2),
        c = (e) => {
          var n = p3(),
            r = I(n),
            i = R(r, !0),
            a = z(r);
          (A(n),
            B(() => {
              (J(
                r,
                1,
                `badge ${t.plan.speed_check.tone === `ok` ? `ok` : `warn`}`,
              ),
                G(i, t.plan.speed_check.badge),
                G(a, ` ${t.plan.speed_check.against ?? ``}`));
            }),
            W(e, n));
        };
      (K(s, (e) => {
        t.plan.speed_check && e(c);
      }),
        B((e) => G(o, e), [() => Z(`machine.result.measured`)]),
        W(e, n));
    },
    he = (e) => {
      var t = h3(),
        n = R(t, !0);
      (B(
        (e) => G(n, e),
        [() => Z(`machine.result.expected`, { rate: q_(V(d).predictedTokS) })],
      ),
        W(e, t));
    },
    ge = (e) => {
      var t = h3(),
        n = R(t, !0);
      (B((e) => G(n, e), [() => Z(`machine.result.none`)]), W(e, t));
    };
  (K(pe, (e) => {
    V(d).measuredTokS === null
      ? V(d).predictedTokS === null
        ? e(ge, -1)
        : e(he, 1)
      : e(me);
  }),
    A(fe),
    A(ue),
    A(ee),
    bo(
      ee,
      (e) => F(m, e),
      () => V(m),
    ),
    A(D));
  var _e = z(D, 2),
    ve = (e) => {
      var t = _3();
      (q(
        t,
        21,
        () => V(u),
        (e) => e.phase,
        (e, t) => {
          var n = g3(),
            r = I(n),
            i = R(r, !0),
            a = z(r);
          (A(n),
            B(
              (e) => {
                (G(i, V(t).label ?? V(t).phase), G(a, ` ${e ?? ``}`));
              },
              [() => V(t).on.map(l).join(` + `)],
            ),
            W(e, n));
        },
      ),
        A(t),
        W(e, t));
    };
  (K(_e, (e) => {
    V(u).length && e(ve);
  }),
    B(
      (e) => {
        ((O = J(ee, 1, `stage mat svelte-19sieqk`, null, O, {
          hosted: !!V(n),
        })),
          Y(ee, `aria-label`, e),
          Y(k, `width`, V(S).w),
          Y(k, `height`, V(S).h),
          Y(k, `viewBox`, `0 0 ${(V(S).w || 1) ?? ``} ${(V(S).h || 1) ?? ``}`),
          (oe = J(ae, 1, `part compute-part svelte-19sieqk`, null, oe, {
            many: V(c).length > 1,
          })));
      },
      [() => Z(`machine.stage`)],
    ),
    W(e, E),
    M());
}
var b3 = new (class {
    #e = P(pn({}));
    get rejected() {
      return V(this.#e);
    }
    set rejected(e) {
      F(this.#e, e, !0);
    }
    #t = P(!1);
    get saving() {
      return V(this.#t);
    }
    set saving(e) {
      F(this.#t, e, !0);
    }
    #n = P(``);
    get requestError() {
      return V(this.#n);
    }
    set requestError(e) {
      F(this.#n, e, !0);
    }
    tail = Promise.resolve();
    set(e, t) {
      return this.queue({ values: { [e]: t } }, [e]);
    }
    async reset(...e) {
      e.length && (await this.queue({ reset: e }, e));
    }
    flush() {
      return this.tail;
    }
    queue(e, t) {
      return ((this.tail = this.tail.then(() => this.send(e, t))), this.tail);
    }
    async send(e, t) {
      this.saving = !0;
      try {
        let n = await tf.updateConfig(e),
          r = { ...this.rejected };
        for (let e of t) delete r[e];
        (Object.assign(r, n.rejected ?? {}),
          (this.rejected = r),
          (this.requestError = ``),
          Q.setConfig(n));
      } catch (e) {
        this.requestError = qd(e);
      } finally {
        this.saving = !1;
      }
    }
  })(),
  x3 = U(
    `<button type="button" class="help svelte-mkt269" aria-haspopup="dialog">?</button> <!>`,
    1,
  );
function S3(e, t) {
  j(t, !0);
  let n = P(!1),
    r = P(!1);
  var i = x3(),
    a = L(i),
    o = z(a, 2),
    s = (e) => {
      I1(e, {
        get title() {
          return t.title;
        },
        get children() {
          return t.children;
        },
        get open() {
          return V(n);
        },
        set open(e) {
          F(n, e, !0);
        },
      });
    };
  (K(o, (e) => {
    V(r) && e(s);
  }),
    B(
      (e) => Y(a, `aria-label`, e),
      [() => Z(`param.help.about`, { label: t.title })],
    ),
    H(`click`, a, () => {
      (F(r, !0), F(n, !0));
    }),
    W(e, i),
    M());
}
ea([`click`]);
var C3 = U(`<p class="svelte-6iot7k"> </p>`),
  w3 = U(`<dt class="svelte-6iot7k"> </dt><dd class="svelte-6iot7k"> </dd>`, 1),
  T3 = U(`<dl class="svelte-6iot7k"></dl>`),
  E3 = U(`<p class="details svelte-6iot7k"> </p>`),
  D3 = U(`<p class="warn-text svelte-6iot7k"> </p>`),
  O3 = U(`<h3 class="svelte-6iot7k"> </h3> <p class="svelte-6iot7k"> </p>`, 1),
  k3 = U(
    `<h3 class="svelte-6iot7k"> </h3> <pre class="svelte-6iot7k"> </pre> <p class="muted svelte-6iot7k"> <code> </code><!></p>`,
    1,
  ),
  A3 = U(`<!> <!> <!> <!> <!> <!>`, 1);
function j3(e, t) {
  j(t, !0);
  let n = Do(t, `flag`, 3, ``),
    r = Do(t, `why`, 3, ``),
    i = N(() => t.spec.type === `int` || t.spec.type === `float`),
    a = N(
      () =>
        n() ||
        t.spec.flag ||
        (t.spec.switches ?? []).map((e) => e.flag).join(` `),
    ),
    o = N(() => (t.spec.choices ?? []).filter((e) => e.verdict?.why));
  (S3(e, {
    get title() {
      return t.spec.label;
    },
    children: (e, n) => {
      var s = A3(),
        c = L(s),
        l = (e) => {
          var n = C3(),
            r = R(n, !0);
          (B(() => G(r, t.spec.help)), W(e, n));
        };
      K(c, (e) => {
        t.spec.help && e(l);
      });
      var u = z(c, 2),
        d = (e) => {
          var n = T3();
          (q(
            n,
            21,
            () => t.spec.effects,
            (e) => e.label,
            (e, t) => {
              var n = w3(),
                r = L(n),
                i = R(r, !0),
                a = R(z(r), !0);
              (B(() => {
                (G(i, V(t).label), G(a, V(t).text));
              }),
                W(e, n));
            },
          ),
            A(n),
            W(e, n));
        };
      K(u, (e) => {
        t.spec.effects?.length && e(d);
      });
      var f = z(u, 2),
        p = (e) => {
          var n = E3(),
            r = R(n, !0);
          (B(() => G(r, t.spec.details)), W(e, n));
        };
      K(f, (e) => {
        t.spec.details && e(p);
      });
      var m = z(f, 2);
      q(
        m,
        17,
        () => V(o),
        (e) => e.value,
        (e, t) => {
          var n = D3(),
            r = R(n);
          (B(() => G(r, `${V(t).label ?? ``}: ${V(t).verdict?.why ?? ``}`)),
            W(e, n));
        },
      );
      var h = z(m, 2),
        g = (e) => {
          var t = O3(),
            n = L(t),
            i = R(n, !0),
            a = R(z(n, 2), !0);
          (B(
            (e) => {
              (G(i, e), G(a, r()));
            },
            [() => Z(`param.help.why`)],
          ),
            W(e, t));
        };
      K(h, (e) => {
        r() && e(g);
      });
      var _ = z(h, 2),
        v = (e) => {
          var n = k3(),
            r = L(n),
            o = R(r, !0),
            s = z(r, 2),
            c = R(s, !0),
            l = z(s, 2),
            u = I(l),
            d = z(u),
            f = R(d, !0),
            p = z(d),
            m = (e) => {
              var n = fa();
              (B(
                (e) => G(n, e),
                [
                  () =>
                    t.spec.max === void 0
                      ? Z(`param.rangeFrom`, { min: t.spec.min })
                      : Z(`param.range`, { min: t.spec.min, max: t.spec.max }),
                ],
              ),
                W(e, n));
            };
          (K(p, (e) => {
            t.spec.min !== void 0 && V(i) && e(m);
          }),
            A(l),
            B(
              (e, t, n) => {
                (G(o, e), G(c, V(a)), G(u, `${t ?? ``} `), G(f, n));
              },
              [
                () => Z(`param.help.command`),
                () => Z(`param.default`),
                () => V_(t.spec.default) || Z(`param.none`),
              ],
            ),
            W(e, n));
        };
      (K(_, (e) => {
        V(a) && e(v);
      }),
        W(e, s));
    },
    $$slots: { default: !0 },
  }),
    M());
}
var M3 = U(`<span class="label svelte-1emn295"> </span>`),
  N3 = U(`<span class="badge source you svelte-1emn295"> </span>`),
  P3 = U(
    `<span class="name svelte-1emn295"><label class="label svelte-1emn295"> </label> <!></span> <!>`,
    1,
  ),
  F3 = U(`<span class="badge warn"> </span>`),
  I3 = U(
    `<output class="readonly figure svelte-1emn295" tabindex="-1"> </output>`,
  ),
  L3 = U(`<input type="checkbox" class="switch" role="switch"/>`),
  R3 = U(`<p class="lead warn-text svelte-1emn295"> </p>`),
  z3 = U(`<label><input type="checkbox"/> <!></label> <!>`, 1),
  B3 = U(`<p class="lead muted svelte-1emn295"> </p>`),
  V3 = U(
    `<fieldset class="ticks svelte-1emn295"><legend class="visually-hidden"> </legend> <label class="svelte-1emn295"><input type="checkbox"/> </label> <!> <!></fieldset>`,
  ),
  H3 = U(`<option> </option>`),
  U3 = U(`<select class="svelte-1emn295"><option> </option><!><!><!></select>`),
  W3 = U(`<span class="muted unit svelte-1emn295"> </span>`),
  G3 = U(
    `<span class="typed svelte-1emn295"><input type="text"/> <!> <button type="button"> </button></span>`,
  ),
  K3 = U(`<button type="button" class="link svelte-1emn295"> </button>`),
  q3 = U(
    `<div class="note svelte-1emn295"><code class="flag svelte-1emn295"> </code></div>`,
  ),
  J3 = U(`<p class="lead warn-text svelte-1emn295" role="status"> </p>`),
  Y3 = U(`<p class="err svelte-1emn295" role="alert"> </p>`),
  X3 = U(
    `<div><div class="what svelte-1emn295"><div class="head svelte-1emn295"><!> <!> <!> <!></div></div> <div class="control svelte-1emn295"><!> <!> <!></div> <!> <!> <!> <!> <!></div>`,
  );
function Z3(e, t) {
  j(t, !0);
  let n = Do(t, `rejected`, 3, ``),
    r = Do(t, `needsReload`, 3, !1),
    i = Do(t, `readOnly`, 3, !1),
    a = Do(t, `showLevel`, 3, !1),
    o = Do(t, `flag`, 3, ``),
    s = Do(t, `unmet`, 3, ``),
    c = Do(t, `place`, 3, ``),
    l = N(() => `param-${c()}${t.spec.key}`),
    u = P(``),
    d = P(``),
    f = P(!1),
    p = P(void 0),
    m = P(!1);
  pr(() => {
    let e = V_(t.value);
    Hi(() => {
      V(f) || (F(u, e, !0), F(d, ``));
    });
  });
  let h = N(() => t.spec.type === `int` || t.spec.type === `float`),
    g = N(() => em(t.spec)),
    _ = N(() => !i() && t.spec.type !== `bool` && (!V(g) || V(m))),
    v = N(() => V(u) !== V_(t.value)),
    y = N(() => t.spec.automatic_label || Z(`param.source.default`)),
    b = N(() => {
      let e = t.userSet ? `` : $p(t.spec, t.value, t.decision);
      return e ? Z(`param.automatic.now`, { label: V(y), value: e }) : V(y);
    }),
    x = N(() => (t.spec.multiple ? void 0 : qp(t.spec, t.value))),
    S = N(() => (V(m) ? Kp : t.userSet ? (V(x)?.value ?? V_(t.value)) : Gp)),
    C = N(() => (t.spec.multiple ? Jp(t.spec, t.value) : []));
  function w(e) {
    e
      ? b3.reset(t.spec.key)
      : b3.set(t.spec.key, V(C).join(`,`) || (t.spec.empty_value ?? ``));
  }
  async function T(e) {
    if (e === `\0custom` && t.spec.file && ph(`pickFile`)) {
      let e = await _h.pickFile();
      (e && E(e), (V(p).value = V(S)));
    } else if ((F(m, e === Kp), V(m))) {
      (F(u, V_(t.value), !0), await Li());
      let e = document.getElementById(`${V(l)}-typed`);
      (e?.focus(), e?.select());
    } else e === `\0automatic` ? b3.reset(t.spec.key) : E(e);
  }
  function E(e) {
    let n = B_(t.spec, e);
    return (
      F(d, n.ok ? `` : n.error, !0),
      n.ok && b3.set(t.spec.key, n.value),
      n.ok
    );
  }
  function D() {
    (!V(v) || E(V(u))) && F(m, !1);
  }
  function ee() {
    (F(f, !1), D());
  }
  var O = X3();
  let k;
  var te = I(O),
    ne = I(te),
    re = I(ne),
    ie = (e) => {
      var n = M3(),
        r = R(n, !0);
      (B(() => G(r, t.spec.label)), W(e, n));
    },
    ae = (e) => {
      var n = P3(),
        r = L(n),
        i = I(r),
        a = R(i, !0),
        s = z(i, 2);
      {
        let e = N(() => (t.userSet ? `` : (t.decision?.brief ?? ``)));
        j3(s, {
          get spec() {
            return t.spec;
          },
          get flag() {
            return o();
          },
          get why() {
            return V(e);
          },
        });
      }
      A(r);
      var u = z(r, 2),
        d = (e) => {
          var t = N3(),
            n = R(t, !0);
          (B((e) => G(n, e), [() => Z(`param.source.you`)]), W(e, t));
        };
      (K(u, (e) => {
        t.userSet && !c() && e(d);
      }),
        B(() => {
          (Y(i, `for`, V(l)), G(a, t.spec.label));
        }),
        W(e, n));
    };
  K(re, (e) => {
    i() ? e(ie) : e(ae, -1);
  });
  var oe = z(re, 2),
    se = (e) => {
      var n = F3(),
        r = R(n, !0);
      (B(
        (e, t) => {
          (Y(n, `title`, e), G(r, t));
        },
        [
          () => Z(`param.level.${t.spec.level}.title`),
          () => Z(`param.level.${t.spec.level}`),
        ],
      ),
        W(e, n));
    };
  K(oe, (e) => {
    a() &&
      (t.spec.level === `experimental` || t.spec.level === `debug`) &&
      e(se);
  });
  var ce = z(oe, 2),
    le = (e) => {
      var t = F3(),
        n = R(t, !0);
      (B(
        (e, r) => {
          (Y(t, `title`, e), G(n, r));
        },
        [() => Z(`param.lossy.title`), () => Z(`param.lossy`)],
      ),
        W(e, t));
    };
  K(ce, (e) => {
    t.spec.lossy && e(le);
  });
  var ue = z(ce, 2),
    de = (e) => {
      var t = F3(),
        n = R(t, !0);
      (B(
        (e, r) => {
          (Y(t, `title`, e), G(n, r));
        },
        [() => Z(`param.reload.title`), () => Z(`param.reload`)],
      ),
        W(e, t));
    };
  (K(ue, (e) => {
    r() && e(de);
  }),
    A(ne),
    A(te));
  var fe = z(te, 2),
    pe = I(fe),
    me = (e) => {
      var n = I3(),
        r = R(n, !0);
      (B(
        (e) => {
          (Y(n, `id`, V(l)), G(r, e));
        },
        [() => V_(t.value) || Z(`param.none`)],
      ),
        W(e, n));
    },
    he = (e) => {
      var n = L3();
      (co(n),
        B(() => {
          (Y(n, `id`, V(l)), uo(n, t.value === !0));
        }),
        H(`change`, n, (e) => E(e.currentTarget.checked)),
        W(e, n));
    },
    ge = (e) => {
      var n = V3(),
        r = I(n),
        i = R(r, !0),
        a = z(r, 2),
        o = I(a);
      co(o);
      var s = z(o);
      A(a);
      var c = z(a, 2);
      q(
        c,
        17,
        () => t.spec.choices ?? [],
        (e) => e.value,
        (e, n) => {
          var r = z3(),
            i = L(r);
          let a;
          var o = I(i);
          co(o);
          var s = z(o),
            c = z(s),
            l = (e) => {
              var t = F3(),
                r = R(t, !0);
              (B(() => G(r, V(n).verdict.badge)), W(e, t));
            };
          (K(c, (e) => {
            V(n).verdict?.badge && e(l);
          }),
            A(i));
          var u = z(i, 2),
            d = (e) => {
              var t = R3(),
                r = R(t, !0);
              (B(() => G(r, V(n).verdict.why)), W(e, t));
            },
            f = N(
              () => V(n).verdict?.why && t.userSet && V(C).includes(V(n).value),
            );
          (K(u, (e) => {
            V(f) && e(d);
          }),
            B(
              (e) => {
                ((a = J(i, 1, `svelte-1emn295`, null, a, { off: !t.userSet })),
                  uo(o, e),
                  (o.disabled = !t.userSet),
                  G(s, ` ${V(n).label ?? ``} `));
              },
              [() => V(C).includes(V(n).value)],
            ),
            H(`change`, o, (e) =>
              b3.set(
                t.spec.key,
                Yp(t.spec, V(C), V(n), e.currentTarget.checked),
              ),
            ),
            W(e, r));
        },
      );
      var u = z(c, 2),
        d = (e) => {
          var n = B3(),
            r = R(n, !0);
          (B(() => G(r, t.spec.empty_label)), W(e, n));
        };
      (K(u, (e) => {
        t.userSet && !V(C).length && e(d);
      }),
        A(n),
        B(() => {
          (Y(n, `id`, V(l)),
            G(i, t.spec.label),
            uo(o, !t.userSet),
            G(s, ` ${V(b) ?? ``}`));
        }),
        H(`change`, o, (e) => w(e.currentTarget.checked)),
        W(e, n));
    },
    _e = (e) => {
      var n = U3(),
        r = I(n),
        i = R(r, !0),
        a = {},
        o = z(r);
      q(
        o,
        17,
        () => t.spec.choices ?? [],
        (e) => e.value,
        (e, t) => {
          var n = H3(),
            r = R(n, !0),
            i = {};
          (B(() => {
            (G(
              r,
              V(t).verdict?.badge
                ? `${V(t).label} (${V(t).verdict.badge})`
                : V(t).label,
            ),
              i !== (i = V(t).value) && (n.value = (n.__value = i) ?? ``));
          }),
            W(e, n));
        },
      );
      var s = z(o),
        c = (e) => {
          var n = H3(),
            r = R(n, !0),
            i = {};
          (B(
            (e, t) => {
              (G(r, e), i !== (i = t) && (n.value = (n.__value = i) ?? ``));
            },
            [() => Qp(t.spec, t.value), () => V_(t.value)],
          ),
            W(e, n));
        };
      K(s, (e) => {
        t.userSet && !V(x) && e(c);
      });
      var u = z(s),
        d = (e) => {
          var n = H3(),
            r = R(n, !0),
            i = {};
          (B(
            (e) => {
              (G(r, e),
                i !== (i = `\0custom`) && (n.value = (n.__value = i) ?? ``));
            },
            [() => Z(t.spec.file ? `param.file` : `param.custom`)],
          ),
            W(e, n));
        };
      (K(u, (e) => {
        (t.spec.custom || t.spec.file) && e(d);
      }),
        A(n),
        bo(
          n,
          (e) => F(p, e),
          () => V(p),
        ));
      var f;
      (eo(n),
        B(() => {
          (Y(n, `id`, V(l)),
            G(i, V(b)),
            a !== (a = `\0automatic`) && (r.value = (r.__value = a) ?? ``),
            f !== (f = V(S)) && ((n.value = (n.__value = f) ?? ``), $a(n, f)));
        }),
        H(`change`, n, (e) => T(e.currentTarget.value)),
        W(e, n));
    };
  K(pe, (e) => {
    i()
      ? e(me)
      : t.spec.type === `bool`
        ? e(he, 1)
        : t.spec.multiple
          ? e(ge, 2)
          : V(g) && e(_e, 3);
  });
  var ve = z(pe, 2),
    ye = (e) => {
      var n = G3(),
        r = I(n);
      co(r);
      let i;
      var a = z(r, 2),
        o = (e) => {
          var n = W3(),
            r = R(n, !0);
          (B(() => G(r, t.spec.unit)), W(e, n));
        };
      K(a, (e) => {
        t.spec.unit && V(h) && e(o);
      });
      var s = z(a, 2),
        c = R(s, !0);
      (A(n),
        B(
          (e) => {
            (Y(r, `id`, V(g) ? `${V(l)}-typed` : V(l)),
              Y(r, `inputmode`, V(h) ? `decimal` : void 0),
              Y(r, `aria-label`, t.spec.label),
              lo(r, V(u)),
              (i = J(r, 1, `svelte-1emn295`, null, i, {
                figure: V(h),
                wide: !V(h),
              })),
              (s.disabled = !V(v)),
              G(c, e));
          },
          [() => Z(`param.save`)],
        ),
        H(`input`, r, (e) => {
          (F(u, e.currentTarget.value, !0), F(d, ``));
        }),
        $i(`focus`, r, () => F(f, !0)),
        $i(`blur`, r, ee),
        H(`keydown`, r, (e) => e.key === `Enter` && D()),
        H(`mousedown`, s, (e) => e.preventDefault()),
        H(`click`, s, D),
        W(e, n));
    };
  K(ve, (e) => {
    V(_) && e(ye);
  });
  var be = z(ve, 2),
    xe = (e) => {
      var t = K3(),
        n = R(t, !0);
      (B(
        (e) => G(n, e),
        [() => Z(`param.backTo`, { label: V(y).toLowerCase() })],
      ),
        H(`click`, t, () => T(Gp)),
        W(e, t));
    };
  (K(be, (e) => {
    t.userSet && !i() && !t.spec.multiple && e(xe);
  }),
    A(fe));
  var Se = z(fe, 2),
    Ce = (e) => {
      var t = q3(),
        n = R(I(t), !0);
      (A(t), B(() => G(n, o())), W(e, t));
    };
  K(Se, (e) => {
    t.userSet && o() && !i() && e(Ce);
  });
  var we = z(Se, 2),
    Te = (e) => {
      var t = R3(),
        n = R(t, !0);
      (B(() => G(n, V(x).verdict.why)), W(e, t));
    };
  K(we, (e) => {
    V(x)?.verdict?.why && e(Te);
  });
  var Ee = z(we, 2),
    De = (e) => {
      var t = J3(),
        n = R(t, !0);
      (B(() => G(n, s())), W(e, t));
    };
  K(Ee, (e) => {
    s() && e(De);
  });
  var Oe = z(Ee, 2),
    ke = (e) => {
      var t = B3(),
        n = R(t, !0);
      (B((e) => G(n, e), [() => Z(`param.file.typed`)]), W(e, t));
    };
  K(Oe, (e) => {
    V(m) && t.spec.file && e(ke);
  });
  var Ae = z(Oe, 2),
    je = (e) => {
      var t = Y3(),
        r = R(t, !0);
      (B(() => G(r, V(d) || n())), W(e, t));
    };
  (K(Ae, (e) => {
    (V(d) || n()) && e(je);
  }),
    A(O),
    B(
      () =>
        (k = J(O, 1, `field svelte-1emn295`, null, k, {
          inline: !i() && t.spec.type === `bool`,
          block:
            !i() &&
            (t.spec.multiple ||
              (!V(g) && (t.spec.type === `path` || t.spec.type === `text`))),
        })),
    ),
    W(e, O),
    M());
}
ea([`change`, `input`, `keydown`, `mousedown`, `click`]);
function Q3(e, t) {
  j(t, !0);
  let n = Do(t, `readOnly`, 3, !1),
    r = Do(t, `showLevel`, 3, !1),
    i = Do(t, `place`, 3, ``),
    a = N(() => Q.config),
    o = N(() => U_(H_(V(a)?.plan)).get(t.spec.key));
  var s = pa(),
    c = L(s),
    l = (e) => {
      {
        let s = N(() => (V(a).user_keys ?? []).includes(t.spec.key)),
          c = N(() => (V(a).reload_keys ?? []).includes(t.spec.key)),
          l = N(() => V(a).flags?.[t.spec.key]),
          u = N(() => V(a).unmet?.[t.spec.key]);
        Z3(e, {
          get spec() {
            return t.spec;
          },
          get value() {
            return V(a).values[t.spec.key];
          },
          get userSet() {
            return V(s);
          },
          get rejected() {
            return b3.rejected[t.spec.key];
          },
          get decision() {
            return V(o);
          },
          get needsReload() {
            return V(c);
          },
          get readOnly() {
            return n();
          },
          get showLevel() {
            return r();
          },
          get flag() {
            return V(l);
          },
          get unmet() {
            return V(u);
          },
          get place() {
            return i();
          },
        });
      }
    };
  (K(c, (e) => {
    V(a) && e(l);
  }),
    W(e, s),
    M());
}
var $3 = U(`<span aria-hidden="true"><!></span>`),
  e6 = U(`<p class="muted"> </p>`),
  t6 = U(`<span class="yours svelte-745fst"> </span>`),
  n6 = U(
    `<li><button type="button"><!> <span class="name"><span class="n figure svelte-745fst"> </span> </span> <!></button></li>`,
  ),
  r6 = U(`<p class="svelte-745fst"> </p>`),
  i6 = U(`<div class="rows"></div>`),
  a6 = U(
    `<details class="more svelte-745fst"><summary class="svelte-745fst"> </summary> <div class="rows"></div></details>`,
  ),
  o6 = U(`<button type="button"> </button>`),
  s6 = U(`<button type="button" class="primary"> </button>`),
  c6 = U(
    `<section class="card step-card svelte-745fst" id="machine-step" aria-labelledby="machine-step-title"><header class="svelte-745fst"><!> <div><p class="count muted figure svelte-745fst"> </p> <div class="name-row svelte-745fst"><h3 id="machine-step-title" class="svelte-745fst"> </h3> <!></div></div></header> <!> <!> <div class="walk svelte-745fst"><!> <span></span> <!></div></section>`,
  ),
  l6 = U(
    `<nav class="path svelte-745fst"><ol class="svelte-745fst"></ol></nav> <!>`,
    1,
  ),
  u6 = U(`<h4 class="svelte-745fst"> </h4> <div class="rows"></div>`, 1),
  d6 = U(`<span class="figure nv svelte-745fst"> </span>`),
  f6 = U(
    `<dt class="svelte-745fst"> <!></dt> <dd class="svelte-745fst"> </dd>`,
    1,
  ),
  p6 = U(
    `<details class="more svelte-745fst"><summary class="svelte-745fst"> </summary> <dl class="notes svelte-745fst"></dl></details>`,
  ),
  m6 = U(`<!> <!> <!>`, 1);
function h6(e, t) {
  j(t, !0);
  let n = (e, n = d, r = d) => {
      let i = N(() => um(t.plan, n()));
      var a = $3();
      let o;
      var s = I(a),
        c = (e) => {
          a1(e, {
            get picture() {
              return V(i);
            },
            alt: ``,
          });
        },
        l = (e) => {
          {
            let t = N(() => (r() ? 28 : 18));
            X(e, {
              name: `gear`,
              get size() {
                return V(t);
              },
            });
          }
        };
      (K(s, (e) => {
        V(i) ? e(c) : e(l, -1);
      }),
        A(a),
        B(() => (o = J(a, 1, `pic svelte-745fst`, null, o, { big: r() }))),
        W(e, a));
    },
    r = Do(t, `target`, 3, ``),
    i = N(() => Q.params ?? []),
    a = N(() => new Set(Q.config?.user_keys ?? [])),
    o = N(() => lm(t.plan, V(i), V(a))),
    s = N(() => dm(t.plan.decisions, V(i))),
    c = N(() => pm(t.plan.decisions)),
    l = P(0),
    u = N(() => V(o)[Math.min(V(l), Math.max(0, V(o).length - 1))]),
    f = ``;
  pr(() => {
    if ((r() || (f = ``), !r() || r() === f || V(o).length === 0)) return;
    let e = fm(V(o), r());
    (e < 0 && !V(s).some((e) => e.key === r())) ||
      ((f = r()),
      e >= 0 && F(l, e, !0),
      Li().then(() => {
        document
          .getElementById(`param-${r()}`)
          ?.scrollIntoView({ block: `center` });
      }));
  });
  function p(e) {
    (F(l, e, !0),
      Li().then(() =>
        document
          .getElementById(`machine-step`)
          ?.scrollIntoView({ block: `nearest` }),
      ));
  }
  var m = m6(),
    h = L(m),
    g = (e) => {
      var t = e6(),
        n = R(t, !0);
      (B((e) => G(n, e), [() => Z(`plan.decisions.none`)]), W(e, t));
    },
    _ = (e) => {
      var t = l6(),
        i = L(t),
        a = I(i);
      (q(
        a,
        23,
        () => V(o),
        (e) => e.group,
        (e, t, r) => {
          var i = n6(),
            a = I(i);
          let o;
          var s = I(a);
          n(
            s,
            () => V(t).part,
            () => !1,
          );
          var c = z(s, 2),
            u = I(c),
            d = R(u, !0),
            f = z(u, 1, !0);
          A(c);
          var m = z(c, 2),
            h = (e) => {
              var n = t6(),
                r = R(n, !0);
              (B(
                (e) => G(r, e),
                [() => Z(`machine.step.yours`, { n: V(t).yours })],
              ),
                W(e, n));
            };
          (K(m, (e) => {
            V(t).yours && e(h);
          }),
            A(a),
            A(i),
            B(() => {
              (Y(a, `aria-current`, V(r) === V(l) ? `step` : void 0),
                (o = J(a, 1, `svelte-745fst`, null, o, { on: V(r) === V(l) })),
                G(d, V(r) + 1),
                G(f, V(t).label));
            }),
            H(`click`, a, () => p(V(r))),
            W(e, i));
        },
      ),
        A(a),
        A(i));
      var s = z(i, 2),
        c = (e) => {
          var t = c6(),
            i = I(t),
            a = I(i);
          n(
            a,
            () => V(u).part,
            () => !0,
          );
          var s = z(a, 2),
            c = I(s),
            d = R(c, !0),
            f = z(c, 2),
            m = I(f),
            h = R(m, !0),
            g = z(m, 2),
            _ = (e) => {
              S3(e, {
                get title() {
                  return V(u).label;
                },
                children: (e, t) => {
                  var n = r6(),
                    r = R(n, !0);
                  (B(() => G(r, V(u).help)), W(e, n));
                },
                $$slots: { default: !0 },
              });
            };
          (K(g, (e) => {
            V(u).help && e(_);
          }),
            A(f),
            A(s),
            A(i));
          var v = z(i, 2),
            y = (e) => {
              var t = i6();
              (q(
                t,
                21,
                () => V(u).rows,
                (e) => e.key,
                (e, t) => {
                  Q3(e, {
                    get spec() {
                      return V(t);
                    },
                  });
                },
              ),
                A(t),
                W(e, t));
            };
          K(v, (e) => {
            V(u).rows.length && e(y);
          });
          var b = z(v, 2),
            x = (e) => {
              var t = a6(),
                n = I(t),
                i = R(n, !0),
                a = z(n, 2);
              (q(
                a,
                21,
                () => V(u).more,
                (e) => e.key,
                (e, t) => {
                  Q3(e, {
                    get spec() {
                      return V(t);
                    },
                    showLevel: !0,
                  });
                },
              ),
                A(a),
                A(t),
                B(
                  (e, n) => {
                    ((t.open = e), G(i, n));
                  },
                  [
                    () => V(u).more.some((e) => e.key === r()),
                    () => Z(`machine.step.more`, { n: V(u).more.length }),
                  ],
                ),
                W(e, t));
            };
          K(b, (e) => {
            V(u).more.length && e(x);
          });
          var S = z(b, 2),
            C = I(S),
            w = (e) => {
              var t = o6(),
                n = R(t, !0);
              (B(
                (e) => G(n, e),
                [() => Z(`machine.step.back`, { label: V(o)[V(l) - 1].label })],
              ),
                H(`click`, t, () => p(V(l) - 1)),
                W(e, t));
            };
          K(C, (e) => {
            V(l) > 0 && e(w);
          });
          var T = z(C, 4),
            E = (e) => {
              var t = s6(),
                n = R(t, !0);
              (B(
                (e) => G(n, e),
                [() => Z(`machine.step.next`, { label: V(o)[V(l) + 1].label })],
              ),
                H(`click`, t, () => p(V(l) + 1)),
                W(e, t));
            };
          (K(T, (e) => {
            V(l) < V(o).length - 1 && e(E);
          }),
            A(S),
            A(t),
            B(
              (e) => {
                (G(d, e), G(h, V(u).label));
              },
              [() => Z(`machine.step.of`, { n: V(l) + 1, total: V(o).length })],
            ),
            W(e, t));
        };
      (K(s, (e) => {
        V(u) && e(c);
      }),
        B((e) => Y(i, `aria-label`, e), [() => Z(`machine.path`)]),
        W(e, t));
    };
  K(h, (e) => {
    V(o).length === 0 && V(s).length === 0 ? e(g) : V(o).length && e(_, 1);
  });
  var v = z(h, 2),
    y = (e) => {
      var t = u6(),
        n = L(t),
        r = R(n, !0),
        i = z(n, 2);
      (q(
        i,
        21,
        () => V(s),
        (e) => e.key,
        (e, t) => {
          Q3(e, {
            get spec() {
              return V(t);
            },
          });
        },
      ),
        A(i),
        B((e) => G(r, e), [() => Z(`machine.others`)]),
        W(e, t));
    };
  K(v, (e) => {
    V(s).length && e(y);
  });
  var b = z(v, 2),
    x = (e) => {
      var t = p6(),
        n = I(t),
        r = R(n, !0),
        i = z(n, 2);
      (q(
        i,
        21,
        () => V(c),
        (e) => e.knob,
        (e, t) => {
          var n = f6(),
            r = L(n),
            i = I(r, !0),
            a = z(i),
            o = (e) => {
              var n = d6(),
                r = R(n, !0);
              (B(() => G(r, V(t).value_text)), W(e, n));
            };
          (K(a, (e) => {
            V(t).value_text && e(o);
          }),
            A(r));
          var s = R(z(r, 2), !0);
          (B(() => {
            (G(i, V(t).label ?? V(t).knob), G(s, V(t).brief));
          }),
            W(e, n));
        },
      ),
        A(i),
        A(t),
        B((e) => G(r, e), [() => Z(`machine.notes`, { n: V(c).length })]),
        W(e, t));
    };
  (K(b, (e) => {
    V(c).length && e(x);
  }),
    W(e, m),
    M());
}
ea([`click`]);
var g6 = U(`<div class="skeleton"></div>`),
  _6 = U(`<p class="muted"> </p>`),
  v6 = U(`<span class="chip svelte-yop52x"> </span>`),
  y6 = U(`<span> </span>`),
  b6 = U(
    `<tr><td class="svelte-yop52x"><strong> </strong><br/><span class="muted small"> </span></td><td class="svelte-yop52x"><span> </span> <!></td><td class="r figure svelte-yop52x"> </td><td class="r figure svelte-yop52x"> <!></td></tr>`,
  ),
  x6 = U(
    `<table class="runs svelte-yop52x"><thead><tr><th class="svelte-yop52x"> </th><th class="svelte-yop52x"> </th><th class="r svelte-yop52x"> </th><th class="r svelte-yop52x"> </th></tr></thead><tbody></tbody></table> <p class="muted small"> </p>`,
    1,
  );
function S6(e, t) {
  j(t, !0);
  let n = P(null);
  Oo(() => {
    tf.runs().then(
      (e) => F(n, e.runs, !0),
      () => F(n, [], !0),
    );
  });
  let r = (e) =>
    new Date(e * 1e3).toLocaleString(void 0, {
      month: `short`,
      day: `numeric`,
      hour: `2-digit`,
      minute: `2-digit`,
    });
  var i = pa(),
    a = L(i),
    o = (e) => {
      var t = g6();
      (Xa(t, ``, {}, { height: `4rem` }), W(e, t));
    },
    s = (e) => {
      var t = _6(),
        n = R(t, !0);
      (B((e) => G(n, e), [() => Z(`machine.runs.none`)]), W(e, t));
    },
    c = (e) => {
      var t = x6(),
        i = L(t),
        a = I(i),
        o = I(a),
        s = I(o),
        c = R(s, !0),
        l = z(s),
        u = R(l, !0),
        d = z(l),
        f = R(d, !0),
        p = R(z(d), !0);
      (A(o), A(a));
      var m = z(a);
      (q(
        m,
        21,
        () => V(n),
        Na,
        (e, t) => {
          let n = N(() => mm(V(t).measured_tok_s, V(t).predicted_tok_s));
          var i = b6(),
            a = I(i),
            o = I(a),
            s = R(o, !0),
            c = R(z(o, 2), !0);
          A(a);
          var l = z(a),
            u = I(l),
            d = R(u, !0);
          (q(
            z(u, 2),
            17,
            () => V(t).changed,
            (e) => e.key,
            (e, t) => {
              var n = v6(),
                r = R(n);
              (B(() => G(r, `${V(t).label ?? ``}: ${V(t).value_text ?? ``}`)),
                W(e, n));
            },
          ),
            A(l));
          var f = z(l),
            p = R(f, !0),
            m = z(f),
            h = I(m),
            g = z(h),
            _ = (e) => {
              var t = y6(),
                r = R(t);
              (B(
                (e) => {
                  (J(t, 1, `badge ${V(n) >= 1 ? `ok` : `warn`}`),
                    G(r, `${V(n) >= 1 ? `+` : ``}${e ?? ``}%`));
                },
                [() => Math.round((V(n) - 1) * 100)],
              ),
                W(e, t));
            };
          (K(g, (e) => {
            V(n) !== null && e(_);
          }),
            A(m),
            A(i),
            B(
              (e, n, r, i) => {
                (G(s, V(t).model),
                  G(c, e),
                  J(u, 1, `badge ${V(t).auto ? `ok` : ``}`),
                  G(d, n),
                  G(p, r),
                  G(h, `${i ?? ``} `));
              },
              [
                () => r(V(t).started),
                () =>
                  V(t).auto ? Z(`machine.runs.auto`) : Z(`machine.runs.manual`),
                () => (V(t).predicted_tok_s ? q_(V(t).predicted_tok_s) : `-`),
                () => (V(t).measured_tok_s > 0 ? q_(V(t).measured_tok_s) : `-`),
              ],
            ),
            W(e, i));
        },
      ),
        A(m),
        A(i));
      var h = R(z(i, 2), !0);
      (B(
        (e, t, n, r, i) => {
          (G(c, e), G(u, t), G(f, n), G(p, r), G(h, i));
        },
        [
          () => Z(`machine.runs.model`),
          () => Z(`machine.runs.setup`),
          () => Z(`machine.runs.expected`),
          () => Z(`machine.runs.measured`),
          () => Z(`machine.runs.note`),
        ],
      ),
        W(e, t));
    };
  (K(a, (e) => {
    V(n) === null ? e(o) : V(n).length === 0 ? e(s, 1) : e(c, -1);
  }),
    W(e, i),
    M());
}
var C6 = U(`<span class="badge"> </span>`),
  w6 = U(
    `<p class="for svelte-mibix7"><span> <strong> </strong></span> <a> </a> <!></p>`,
  ),
  T6 = U(`<p class="for muted svelte-mibix7"> </p>`),
  E6 = U(
    `<div class="actions svelte-mibix7"><button type="button" class="svelte-mibix7"> </button> <button type="button" class="primary svelte-mibix7"> </button></div>`,
  ),
  D6 = U(
    `<label class="auto svelte-mibix7"><input type="checkbox" class="switch svelte-mibix7" role="switch"/> <span><strong> </strong> </span></label>`,
  ),
  O6 = U(`<p class="svelte-mibix7"> </p>`),
  k6 = U(
    `<li><a> </a> <span class="muted figure"> </span> → <span class="figure"> </span></li>`,
  ),
  A6 = U(`<p class="svelte-mibix7"> </p> <ul class="svelte-mibix7"></ul>`, 1),
  j6 = U(
    `<div class="banner ok applied svelte-mibix7" role="status"><!></div>`,
  ),
  M6 = U(
    `<div class="banner error" role="alert"><span> </span> <button type="button"> </button></div>`,
  ),
  N6 = U(
    `<div class="skel svelte-mibix7" aria-hidden="true"><span class="skeleton svelte-mibix7"></span><span class="skeleton svelte-mibix7"></span></div>`,
  ),
  P6 = U(
    `<div class="card"><p><strong> </strong></p> <p class="muted"> </p> <p> <a> </a>.</p></div>`,
  ),
  F6 = U(
    `<p class="muted"> </p> <div class="apply svelte-mibix7"><button type="button" class="primary"> </button></div>`,
    1,
  ),
  I6 = U(
    `<p class="muted"> </p> <div class="apply svelte-mibix7"><a class="button primary"> </a></div>`,
    1,
  ),
  L6 = U(
    `<section class="card summary svelte-mibix7"><p class="sentence svelte-mibix7"> </p> <!></section>`,
  ),
  R6 = U(`<p class="banner warn" role="status"> </p>`),
  z6 = U(`<p class="muted" role="status"> </p>`),
  B6 = U(`<div class="card band"><!></div>`),
  V6 = U(`<button type="button" role="tab" class="svelte-mibix7"> </button>`),
  H6 = U(
    `<!> <!> <!> <section class="why svelte-mibix7" aria-labelledby="why-title"><h2 id="why-title" class="svelte-mibix7"> </h2> <!> <!></section> <div class="tabs svelte-mibix7" role="tablist"></div> <div class="panel svelte-mibix7" role="tabpanel" tabindex="0" id="mpanel-choices" aria-labelledby="mtab-choices"><!> <p class="muted foot svelte-mibix7"> </p></div> <div class="panel svelte-mibix7" role="tabpanel" tabindex="0" id="mpanel-runs" aria-labelledby="mtab-runs"><!></div> <!>`,
    1,
  ),
  U6 = U(`<h2> </h2> <p class="muted"> </p> <!>`, 1),
  W6 = U(
    `<div class="page-col wide svelte-mibix7"><header class="head svelte-mibix7"><div class="title svelte-mibix7"><h1 class="svelte-mibix7"> </h1> <p class="verdict svelte-mibix7"> </p> <!></div> <!></header> <!> <!> <!> <!> <!> <!></div>`,
  );
function G6(e, t) {
  j(t, !0);
  let n = P(``),
    r = P(!1),
    i = P(null);
  async function a() {
    (F(n, ``), F(i, null), await Q.measurePlan());
  }
  async function o() {
    (F(r, !0), F(i, null), F(n, ``));
    let e = { ...(Q.config?.values ?? {}) };
    try {
      let t = await tf.applyPlan({ load: !0 });
      (Q.setConfig(t), F(i, X_(e, t.values, Q.params ?? []), !0));
    } catch (e) {
      Kd(e) || F(n, qd(e), !0);
    } finally {
      F(r, !1);
    }
  }
  let s = P(!1);
  async function c(e) {
    (F(s, !0), F(n, ``));
    try {
      Q.setConfig(await tf.updateConfig({ auto_plan: e }));
    } catch (e) {
      F(n, qd(e), !0);
    } finally {
      F(s, !1);
    }
  }
  Oo(() => {
    !Q.plan && Q.connected && Q.refreshPlan();
  });
  let l = N(() => Q.plan),
    u = N(() => Q.info?.state === `loading` || Q.info?.state === `planning`),
    d = N(
      () =>
        (V(l)?.available ? V(l).model : ``) ||
        Q.info?.load_model ||
        Q.info?.model?.path ||
        ``,
    ),
    f = N(() => V(d).split(/[\\/]/).pop() ?? ``),
    p = N(() => Q.measuring),
    m = N(() => (V(l)?.available && !V(l).error ? V(l) : null)),
    h = N(() => V(p) || Q.planProgress !== null),
    g = N(
      () => V(n) || Q.planError || (V(l)?.available ? (V(l).error ?? ``) : ``),
    ),
    _ = N(() => H_(Q.config?.plan)),
    v = N(
      () =>
        !Q.ready &&
        V(_).length > 0 &&
        (!V(l) || !V(l).available || V(l).none || !!V(l).error),
    ),
    y = [`choices`, `runs`],
    b = P(`choices`);
  pr(() => {
    Vh.target && F(b, `choices`);
  });
  function x(e) {
    let t = e.key === `ArrowRight` ? 1 : e.key === `ArrowLeft` ? -1 : 0;
    t &&
      (e.preventDefault(),
      F(b, y[(y.indexOf(V(b)) + t + y.length) % y.length], !0),
      document.getElementById(`mtab-${V(b)}`)?.focus());
  }
  var S = W6(),
    C = I(S),
    w = I(C),
    T = I(w),
    E = R(T, !0),
    D = z(T, 2),
    ee = R(D, !0),
    O = z(D, 2),
    k = (e) => {
      var t = w6(),
        n = I(t),
        r = I(n),
        i = z(r),
        a = R(i, !0);
      A(n);
      var o = z(n, 2),
        s = R(o, !0),
        c = z(o, 2),
        l = (e) => {
          var t = pa(),
            n = L(t),
            r = (e) => {
              var t = C6(),
                n = R(t, !0);
              (B((e) => G(n, e), [() => Z(`plan.badge.before`)]), W(e, t));
            },
            i = (e) => {
              var t = C6(),
                n = R(t, !0);
              (B((e) => G(n, e), [() => Z(`plan.badge.runs`)]), W(e, t));
            },
            a = (e) => {
              var t = C6(),
                n = R(t, !0);
              (B((e) => G(n, e), [() => Z(`plan.badge.last`)]), W(e, t));
            };
          (K(n, (e) => {
            V(u)
              ? e(r)
              : V(m).from_last_load
                ? e(i, 1)
                : V(m).cached && e(a, 2);
          }),
            W(e, t));
        };
      (K(c, (e) => {
        V(m) && e(l);
      }),
        A(t),
        B(
          (e, t, n) => {
            (G(r, `${e ?? ``} `),
              Y(i, `title`, V(d)),
              G(a, V(f)),
              Y(o, `href`, t),
              G(s, n));
          },
          [() => Z(`plan.for`), () => Dm(`models`), () => Z(`plan.change`)],
        ),
        W(e, t));
    },
    te = (e) => {
      var t = T6(),
        n = R(t, !0);
      (B((e) => G(n, e), [() => Z(`plan.noModel`)]), W(e, t));
    };
  (K(O, (e) => {
    V(f) ? e(k) : V(m)?.none || e(te, 1);
  }),
    A(w));
  var ne = z(w, 2),
    re = (e) => {
      var t = E6(),
        n = I(t),
        i = R(n, !0),
        s = z(n, 2),
        c = R(s, !0);
      (A(t),
        B(
          (e, t, a) => {
            ((n.disabled = V(p)),
              G(i, e),
              (s.disabled = V(r) || V(p)),
              Y(s, `title`, t),
              G(c, a));
          },
          [
            () => (V(p) ? Z(`plan.measuring`) : Z(`plan.measureAgain`)),
            () => Z(`plan.apply.help`),
            () => Z(`plan.apply`),
          ],
        ),
        H(`click`, n, a),
        H(`click`, s, o),
        W(e, t));
    };
  (K(ne, (e) => {
    V(m) && !V(m).none && V(d) && e(re);
  }),
    A(C));
  var ie = z(C, 2),
    ae = (e) => {
      var t = D6(),
        n = I(t);
      co(n);
      var r = z(n, 2),
        i = I(r),
        a = R(i, !0),
        o = z(i, 1, !0);
      (A(r),
        A(t),
        B(
          (e, t) => {
            (uo(n, Q.config?.auto_plan ?? !1),
              (n.disabled = V(s)),
              G(a, e),
              G(o, t));
          },
          [() => Z(`plan.auto`), () => Z(`plan.auto.help`)],
        ),
        H(`change`, n, (e) => c(e.currentTarget.checked)),
        W(e, t));
    };
  K(ie, (e) => {
    V(l)?.available && e(ae);
  });
  var oe = z(ie, 2),
    se = (e) => {
      var t = j6(),
        n = I(t),
        r = (e) => {
          var t = O6(),
            n = R(t, !0);
          (B((e) => G(n, e), [() => Z(`plan.applied.none`)]), W(e, t));
        },
        a = (e) => {
          var t = A6(),
            n = L(t),
            r = R(n, !0),
            a = z(n, 2);
          (q(
            a,
            21,
            () => V(i),
            (e) => e.key,
            (e, t) => {
              var n = k6(),
                r = I(n),
                i = R(r, !0),
                a = z(r, 2),
                o = R(a, !0),
                s = R(z(a, 2), !0);
              (A(n),
                B(
                  (e) => {
                    (Y(r, `href`, e),
                      G(i, V(t).label),
                      G(o, V(t).from),
                      G(s, V(t).to));
                  },
                  [() => jm(V(t).key)],
                ),
                W(e, n));
            },
          ),
            A(a),
            B((e) => G(r, e), [() => ad(`plan.applied`, V(i).length)]),
            W(e, t));
        };
      (K(n, (e) => {
        V(i).length === 0 ? e(r) : e(a, -1);
      }),
        A(t),
        W(e, t));
    };
  K(oe, (e) => {
    V(i) && e(se);
  });
  var ce = z(oe, 2),
    le = (e) => {
      var t = M6(),
        n = I(t),
        r = R(n, !0),
        i = z(n, 2),
        o = R(i, !0);
      (A(t),
        B(
          (e) => {
            (G(r, V(g)), (i.disabled = V(p)), G(o, e));
          },
          [() => (V(p) ? Z(`plan.measuring`) : Z(`plan.measureAgain`))],
        ),
        H(`click`, i, a),
        W(e, t));
    };
  K(ce, (e) => {
    V(g) && e(le);
  });
  var ue = z(ce, 2),
    de = (e) => {
      a4(e, {
        get progress() {
          return Q.planProgress;
        },
      });
    };
  K(ue, (e) => {
    V(h) && e(de);
  });
  var fe = z(ue, 2),
    pe = (e) => {
      var t = pa(),
        n = L(t),
        r = (e) => {
          W(e, N6());
        };
      (K(n, (e) => {
        !V(g) && !V(h) && e(r);
      }),
        W(e, t));
    },
    me = (e) => {
      var t = P6(),
        n = I(t),
        r = R(I(n), !0);
      A(n);
      var i = z(n, 2),
        a = R(i, !0),
        o = z(i, 2),
        s = I(o),
        c = z(s),
        u = R(c, !0);
      (De(),
        A(o),
        A(t),
        B(
          (e, t, n, i) => {
            (G(r, e),
              G(a, V(l).reason),
              G(s, `${t ?? ``} `),
              Y(c, `href`, n),
              G(u, i));
          },
          [
            () => Z(`plan.unavailable`),
            () => Z(`plan.unavailable.help`),
            () => Dm(`settings`),
            () => Z(`nav.settings`),
          ],
        ),
        W(e, t));
    },
    he = (e) => {
      var t = pa(),
        n = L(t),
        r = (e) => {
          var t = L6(),
            n = I(t),
            r = R(n, !0),
            i = z(n, 2),
            o = (e) => {
              var t = F6(),
                n = L(t),
                r = R(n, !0),
                i = z(n, 2),
                o = I(i),
                s = R(o, !0);
              (A(i),
                B(
                  (e, t) => {
                    (G(r, e), (o.disabled = V(p)), G(s, t));
                  },
                  [
                    () => Z(`plan.measureFor`, { name: V(f) }),
                    () => (V(p) ? Z(`plan.measuring`) : Z(`plan.measure`)),
                  ],
                ),
                H(`click`, o, a),
                W(e, t));
            },
            s = (e) => {
              var t = I6(),
                n = L(t),
                r = R(n, !0),
                i = z(n, 2),
                a = I(i),
                o = R(a, !0);
              (A(i),
                B(
                  (e, t, n) => {
                    (G(r, e), Y(a, `href`, t), G(o, n));
                  },
                  [
                    () => Z(`plan.measureNeedsModel`),
                    () => Dm(`models`),
                    () => Z(`plan.chooseModel`),
                  ],
                ),
                W(e, t));
            };
          (K(i, (e) => {
            V(d) ? e(o) : e(s, -1);
          }),
            A(t),
            B((e) => G(r, e), [() => Z(`plan.notMeasured`)]),
            W(e, t));
        },
        i = (e) => {
          var t = H6(),
            n = L(t),
            r = (e) => {
              var t = R6(),
                n = R(t, !0);
              (B(() => G(n, V(m).warning)), W(e, t));
            };
          K(n, (e) => {
            V(m).warning && e(r);
          });
          var i = z(n, 2),
            a = (e) => {
              var t = z6(),
                n = R(t, !0);
              (B((e) => G(n, e), [() => Z(`plan.loading`)]), W(e, t));
            };
          K(i, (e) => {
            V(u) && e(a);
          });
          var o = z(i, 2);
          y3(o, {
            get plan() {
              return V(m);
            },
          });
          var s = z(o, 2),
            c = I(s),
            l = R(c, !0),
            d = z(c, 2);
          H4(d, {
            get plan() {
              return V(m);
            },
          });
          var f = z(d, 2),
            p = (e) => {
              var t = B6();
              (Y4(I(t), {
                get plan() {
                  return V(m);
                },
              }),
                A(t),
                W(e, t));
            };
          (K(f, (e) => {
            V(m).host && e(p);
          }),
            A(s));
          var h = z(s, 2);
          (q(
            h,
            20,
            () => y,
            (e) => e,
            (e, t) => {
              var n = V6(),
                r = R(n, !0);
              (B(
                (e) => {
                  (Y(n, `id`, `mtab-${t ?? ``}`),
                    Y(n, `aria-selected`, V(b) === t),
                    Y(n, `aria-controls`, `mpanel-${t ?? ``}`),
                    Y(n, `tabindex`, V(b) === t ? 0 : -1),
                    G(r, e));
                },
                [() => Z(`machine.tab.${t}`)],
              ),
                H(`click`, n, () => F(b, t, !0)),
                H(`keydown`, n, x),
                W(e, n));
            },
          ),
            A(h));
          var g = z(h, 2),
            _ = I(g);
          h6(_, {
            get plan() {
              return V(m);
            },
            get target() {
              return Vh.target;
            },
          });
          var v = R(z(_, 2));
          A(g);
          var S = z(g, 2);
          (S6(I(S), {}),
            A(S),
            F4(z(S, 2), {
              get plan() {
                return V(m);
              },
            }),
            B(
              (e, t, n, r) => {
                (G(l, e),
                  Y(h, `aria-label`, t),
                  Y(g, `hidden`, V(b) !== `choices`),
                  G(v, `${n ?? ``}: ${r ?? ``}`),
                  Y(S, `hidden`, V(b) !== `runs`));
              },
              [
                () => Z(`machine.why`),
                () => Z(`machine.tabs`),
                () => Z(`plan.apply`),
                () => Z(`plan.apply.help`),
              ],
            ),
            W(e, t));
        };
      (K(n, (e) => {
        V(l).none ? e(r) : V(m) && e(i, 1);
      }),
        W(e, t));
    };
  K(fe, (e) => {
    V(l) ? (V(l).available ? e(he, -1) : e(me, 1)) : e(pe);
  });
  var ge = z(fe, 2),
    _e = (e) => {
      var t = U6(),
        n = L(t),
        r = R(n, !0),
        i = z(n, 2),
        a = R(i, !0);
      (k4(z(i, 2), {
        get decisions() {
          return V(_);
        },
      }),
        B(
          (e, t) => {
            (G(r, e), G(a, t));
          },
          [() => Z(`plan.carried`), () => Z(`plan.carried.help`)],
        ),
        W(e, t));
    };
  (K(ge, (e) => {
    V(v) && e(_e);
  }),
    A(S),
    B(
      (e, t) => {
        (G(E, e), G(ee, t));
      },
      [
        () => Z(`machine.title`),
        () => V(m)?.summary?.sentence || Z(`machine.lead`),
      ],
    ),
    W(e, S),
    M());
}
ea([`click`, `change`, `keydown`]);
var K6 = U(
    `<button type="button" role="radio" class="svelte-17wg9fm"> </button>`,
  ),
  q6 = U(`<div class="seg svelte-17wg9fm" role="radiogroup"></div>`);
function J6(e, t) {
  j(t, !0);
  function n(e, n) {
    let r =
      e.key === `ArrowRight` || e.key === `ArrowDown`
        ? 1
        : e.key === `ArrowLeft` || e.key === `ArrowUp`
          ? -1
          : 0;
    if (!r) return;
    e.preventDefault();
    let i = t.options[(n + r + t.options.length) % t.options.length];
    t.onchange(i.value);
    let a = e.currentTarget.parentElement;
    queueMicrotask(() => a?.querySelector(`[aria-checked="true"]`)?.focus());
  }
  var r = q6();
  (q(
    r,
    23,
    () => t.options,
    (e) => e.value,
    (e, r, i) => {
      var a = K6(),
        o = R(a, !0);
      (B(() => {
        (Y(a, `aria-checked`, V(r).value === t.value),
          Y(a, `tabindex`, V(r).value === t.value ? 0 : -1),
          G(o, V(r).label));
      }),
        H(`click`, a, () => t.onchange(V(r).value)),
        H(`keydown`, a, (e) => n(e, V(i))),
        W(e, a));
    },
  ),
    A(r),
    B(() => {
      (Y(r, `aria-label`, t.label),
        Y(r, `id`, t.id),
        Y(r, `tabindex`, t.id ? -1 : void 0));
    }),
    $i(`focus`, r, (e) => {
      e.target === e.currentTarget &&
        e.currentTarget.querySelector(`[aria-checked="true"]`)?.focus();
    }),
    W(e, r),
    M());
}
ea([`click`, `keydown`]);
var Y6 = U(`<p class="muted small"> </p>`),
  X6 = U(`<p class="err small svelte-1u3lewo" role="alert"> </p>`),
  Z6 = U(`<p class="muted small" role="status"> </p>`),
  Q6 = U(
    `<section class="section" aria-labelledby="app-title"><h2 id="app-title"> </h2> <!> <div class="setting"><label class="what" for="tray"><span class="label"> </span> <span class="muted small"> </span></label> <input id="tray" type="checkbox" class="switch" role="switch"/></div> <div class="setting"><label class="what" for="notify"><span class="label"> </span> <span class="muted small"> </span></label> <input id="notify" type="checkbox" class="switch" role="switch"/></div> <div class="setting"><div class="what"><span class="label"> </span> <span class="muted small"> </span></div> <!></div> <div class="setting"><label class="what" for="port"><span class="label"> </span> <span class="muted small"> </span></label> <form class="row"><input id="port" type="number" min="1024" max="65535" class="port figure svelte-1u3lewo"/> <button type="submit"> </button></form></div> <!> <!></section>`,
  );
function $6(e, t) {
  j(t, !0);
  let n = [0.9, 1, 1.1, 1.25, 1.5],
    r = P(pn(String(kh.prefs.port ?? ``))),
    i = P(``),
    a = P(!1);
  async function o() {
    let e = Number(V(r));
    !Number.isInteger(e) || e < 1024 || e > 65535
      ? F(i, Z(`app.port.invalid`), !0)
      : (F(i, ``), await kh.setPrefs({ port: e }), F(a, !0));
  }
  var s = Q6(),
    c = I(s),
    l = R(c, !0),
    u = z(c, 2),
    d = (e) => {
      var t = Y6(),
        n = R(t, !0);
      (B(
        (e) => G(n, e),
        [
          () =>
            Z(`app.version`, {
              version: kh.info.version,
              target: kh.info.target,
            }),
        ],
      ),
        W(e, t));
    };
  K(u, (e) => {
    kh.info && e(d);
  });
  var f = z(u, 2),
    p = I(f),
    m = I(p),
    h = R(m, !0),
    g = R(z(m, 2), !0);
  A(p);
  var _ = z(p, 2);
  (co(_), A(f));
  var v = z(f, 2),
    y = I(v),
    b = I(y),
    x = R(b, !0),
    S = R(z(b, 2), !0);
  A(y);
  var C = z(y, 2);
  (co(C), A(v));
  var w = z(v, 2),
    T = I(w),
    E = I(T),
    D = R(E, !0),
    ee = R(z(E, 2), !0);
  A(T);
  var O = z(T, 2);
  {
    let e = N(() => Z(`app.scale`)),
      t = N(() => kh.prefs.uiScale ?? 1),
      r = N(() =>
        n.map((e) => ({ value: e, label: `${Math.round(e * 100)}%` })),
      );
    J6(O, {
      get label() {
        return V(e);
      },
      get value() {
        return V(t);
      },
      get options() {
        return V(r);
      },
      onchange: (e) => kh.setPrefs({ uiScale: e }),
    });
  }
  A(w);
  var k = z(w, 2),
    te = I(k),
    ne = I(te),
    re = R(ne, !0),
    ie = R(z(ne, 2), !0);
  A(te);
  var ae = z(te, 2),
    oe = I(ae);
  co(oe);
  var se = R(z(oe, 2), !0);
  (A(ae), A(k));
  var ce = z(k, 2),
    le = (e) => {
      var t = X6(),
        n = R(t, !0);
      (B(() => G(n, V(i))), W(e, t));
    };
  K(ce, (e) => {
    V(i) && e(le);
  });
  var ue = z(ce, 2),
    de = (e) => {
      var t = Z6(),
        n = R(t, !0);
      (B((e) => G(n, e), [() => Z(`app.port.saved`)]), W(e, t));
    };
  (K(ue, (e) => {
    V(a) && e(de);
  }),
    A(s),
    B(
      (e, t, n, r, i, a, o, s, c, u) => {
        (G(l, e),
          G(h, t),
          G(g, n),
          uo(_, kh.prefs.closeToTray === !0),
          G(x, r),
          G(S, i),
          uo(C, kh.prefs.notifications !== !1),
          G(D, a),
          G(ee, o),
          G(re, s),
          G(ie, c),
          G(se, u));
      },
      [
        () => Z(`settings.app`),
        () => Z(`app.tray`),
        () => Z(`app.tray.help`),
        () => Z(`app.notifications`),
        () => Z(`app.notifications.help`),
        () => Z(`app.scale`),
        () => Z(`app.scale.help`),
        () => Z(`app.port`),
        () => Z(`app.port.help`),
        () => Z(`action.apply`),
      ],
    ),
    H(`change`, _, (e) =>
      kh.setPrefs({ closeToTray: e.currentTarget.checked }),
    ),
    H(`change`, C, (e) =>
      kh.setPrefs({ notifications: e.currentTarget.checked }),
    ),
    $i(`submit`, ae, (e) => {
      (e.preventDefault(), o());
    }),
    ho(
      oe,
      () => V(r),
      (e) => F(r, e),
    ),
    W(e, s),
    M());
}
(ea([`change`]), Ge());
var eb = U(
  `<section class="section" aria-labelledby="appearance-title"><h2 id="appearance-title" class="svelte-1se1wvk"> </h2> <div class="setting"><div class="what"><span class="label" id="theme-label"> </span> <span class="muted small"> </span></div> <!></div> <div class="setting"><div class="what"><span class="label"> </span> <span class="muted small"> </span></div> <!></div></section>`,
);
function tb(e, t) {
  (j(t, !1), Co());
  var n = eb(),
    r = I(n),
    i = R(r, !0),
    a = z(r, 2),
    o = I(a),
    s = I(o),
    c = R(s, !0),
    l = R(z(s, 2), !0);
  A(o);
  var u = z(o, 2);
  {
    let e = mt(() => Z(`settings.theme`)),
      t = mt(() =>
        lg.map((e) => ({ value: e, label: Z(`settings.theme.${e}`) })),
      );
    J6(u, {
      get label() {
        return V(e);
      },
      get value() {
        return mg.theme;
      },
      get options() {
        return V(t);
      },
      onchange: (e) => mg.setTheme(e),
    });
  }
  A(a);
  var d = z(a, 2),
    f = I(d),
    p = I(f),
    m = R(p, !0),
    h = R(z(p, 2), !0);
  A(f);
  var g = z(f, 2);
  {
    let e = mt(() => Z(`settings.textSize`)),
      t = mt(() =>
        fg.map((e) => ({ value: e, label: `${Math.round(e * 100)}%` })),
      );
    J6(g, {
      get label() {
        return V(e);
      },
      get value() {
        return mg.textScale;
      },
      get options() {
        return V(t);
      },
      onchange: (e) => mg.setTextScale(e),
    });
  }
  (A(d),
    A(n),
    B(
      (e, t, n, r, a) => {
        (G(i, e), G(c, t), G(l, n), G(m, r), G(h, a));
      },
      [
        () => Z(`settings.appearance`),
        () => Z(`settings.theme`),
        () =>
          Z(`settings.theme.help`, {
            light: Z(`settings.theme.${sg.light}`),
            dark: Z(`settings.theme.${sg.dark}`),
          }),
        () => Z(`settings.textSize`),
        () => Z(`settings.textSize.help`),
      ],
    ),
    W(e, n),
    M());
}
function nb(e) {
  return e.installed && e.loads === !1;
}
function rb(e) {
  let t = e.packs.filter((e) => e.applies),
    n = t.find((e) => !e.installed || nb(e));
  if (n) return { kind: `offer`, pack: n };
  let r = t.find((e) => e.installed);
  return r
    ? { kind: `installed`, pack: r }
    : e.feed_error && e.packs.length === 0
      ? { kind: `unchecked` }
      : e.graphics
        ? {
            kind: `ready`,
            cards: [
              ...new Set(
                e.graphics
                  .map((e) => e.description || e.backend)
                  .filter(Boolean),
              ),
            ],
          }
        : { kind: `unknown` };
}
function ib(e) {
  let t;
  try {
    t = JSON.parse(e);
  } catch {
    return null;
  }
  return !_d(t) || typeof t.received != `number`
    ? null
    : {
        id: typeof t.id == `string` ? t.id : ``,
        received: t.received,
        total: typeof t.total == `number` ? t.total : 0,
        state: typeof t.state == `string` ? t.state : `running`,
      };
}
var ab = U(`<h2 id="backends-title"> </h2>`),
  ob = U(`<p class="muted"> </p>`),
  sb = U(
    `<p class="banner error svelte-18a55s3" role="alert"> <button type="button" class="small"> </button></p>`,
  ),
  cb = U(
    `<span class="skeleton line svelte-18a55s3"></span><span class="skeleton line short svelte-18a55s3"></span>`,
    1,
  ),
  lb = U(`<span class="badge ok"> </span>`),
  ub = U(`<span class="muted small"> </span>`),
  db = U(
    `<div class="setting"><div class="what"><span class="label"> </span> <span class="muted small"> </span></div> <div class="badges svelte-18a55s3"></div></div>`,
  ),
  fb = U(`<p class="muted small"> </p>`),
  pb = U(`<span class="small warn-text svelte-18a55s3" role="status"> </span>`),
  mb = U(`<span class="muted small" role="status"> </span>`),
  hb = U(`<button type="button"><!> </button>`),
  gb = U(`<span class="badge ok"><!> </span>`),
  _b = U(
    `<div class="setting"><div class="what"><span class="label"> </span> <!> <!></div> <!></div>`,
  ),
  vb = U(`<li class="small"> </li>`),
  yb = U(
    `<details class="others svelte-18a55s3"><summary class="muted small"> </summary> <ul class="svelte-18a55s3"></ul></details>`,
  ),
  bb = U(`<p class="banner error svelte-18a55s3" role="alert"> </p>`),
  xb = U(`<button type="button" class="primary small"> </button>`),
  Sb = U(
    `<div class="banner info svelte-18a55s3" role="status"><span> </span> <!></div>`,
  ),
  Cb = U(`<!> <!> <!> <!> <!> <!> <!>`, 1),
  wb = U(`<section aria-labelledby="backends-title"><!> <!></section>`);
function Tb(e, t) {
  j(t, !0);
  let n = Do(t, `compact`, 3, !1),
    r = P(null),
    i = P(``),
    a = P(!1),
    o = P(``),
    s = P(null),
    c = P(``),
    l = P(!1),
    u = P(!1);
  async function d() {
    try {
      (F(r, await Nf.backends(), !0), F(i, ``));
    } catch (e) {
      e instanceof Jd && e.status === 404 ? F(a, !0) : F(i, qd(e), !0);
    }
  }
  Oo(
    () => (
      d(),
      Q.subscribe((e) => {
        if (e.event !== `backend` || !V(o)) return;
        let t = ib(e.data);
        t && (!t.id || t.id === V(o)) && F(s, t, !0);
      })
    ),
  );
  async function f(e) {
    (F(o, e, !0), F(s, null), F(c, ``));
    try {
      (await Nf.installBackend(e), F(l, !0), await d());
    } catch (e) {
      F(c, qd(e), !0);
    } finally {
      F(o, ``);
    }
  }
  async function p() {
    (F(u, !0), await _h.restartServer());
  }
  let m = N(() => (V(r)?.packs ?? []).filter((e) => e.applies)),
    h = N(
      () =>
        !!(
          V(r)?.feed?.version &&
          V(r)?.version &&
          V(r).feed.version !== V(r).version
        ),
    ),
    g = N(() => (V(r)?.packs ?? []).filter((e) => !e.applies));
  var _ = wb();
  let v;
  var y = I(_),
    b = (e) => {
      var t = ab(),
        n = R(t, !0);
      (B((e) => G(n, e), [() => Z(`backends.title`)]), W(e, t));
    };
  K(y, (e) => {
    n() || e(b);
  });
  var x = z(y, 2),
    S = (e) => {
      var t = ob(),
        n = R(t, !0);
      (B((e) => G(n, e), [() => Z(`backends.unavailable`)]), W(e, t));
    },
    C = (e) => {
      var t = sb(),
        n = I(t),
        r = z(n),
        a = R(r, !0);
      (A(t),
        B(
          (e, t) => {
            (G(n, `${e ?? ``} ${V(i) ?? ``} `), G(a, t));
          },
          [() => Z(`backends.failed`), () => Z(`action.retry`)],
        ),
        H(`click`, r, d),
        W(e, t));
    },
    w = (e) => {
      var t = cb();
      (De(), W(e, t));
    },
    T = (e) => {
      var t = Cb(),
        i = L(t),
        a = (e) => {
          var t = db(),
            n = I(t),
            i = I(n),
            a = R(i, !0),
            o = R(z(i, 2), !0);
          A(n);
          var s = z(n, 2);
          (q(
            s,
            20,
            () => V(r).registered,
            (e) => e,
            (e, t) => {
              var n = lb(),
                r = R(n, !0);
              (B(() => G(r, t)), W(e, n));
            },
            (e) => {
              var t = ub(),
                n = R(t, !0);
              (B((e) => G(n, e), [() => Z(`backends.cpuOnly`)]), W(e, t));
            },
          ),
            A(s),
            A(t),
            B(
              (e, t) => {
                (G(a, e), G(o, t));
              },
              [() => Z(`backends.loaded`), () => Z(`backends.loaded.help`)],
            ),
            W(e, t));
        };
      K(i, (e) => {
        n() || e(a);
      });
      var d = z(i, 2),
        _ = (e) => {
          var t = fb(),
            n = R(t);
          (B(
            (e) => G(n, `${e ?? ``} ${V(r).feed_error ?? ``}`),
            [() => Z(`backends.feedFailed`)],
          ),
            W(e, t));
        };
      K(d, (e) => {
        V(r).feed_error && e(_);
      });
      var v = z(d, 2),
        y = (e) => {
          var t = fb(),
            n = R(t, !0);
          (B((e) => G(n, e), [() => Z(`backends.noneApply`)]), W(e, t));
        };
      K(v, (e) => {
        V(m).length === 0 && !n() && e(y);
      });
      var b = z(v, 2);
      q(
        b,
        17,
        () => V(m),
        (e) => e.id,
        (e, t) => {
          var i = _b(),
            a = I(i),
            c = I(a),
            l = R(c, !0),
            u = z(c, 2),
            d = (e) => {
              var n = pb(),
                i = R(n);
              (B(
                (e, t) => G(i, `${e ?? ``} ${t ?? ``}`),
                [
                  () =>
                    Z(`backends.stale`, {
                      old: V(t).installed_version || `?`,
                      current: V(r).version || `?`,
                    }),
                  () =>
                    V(h)
                      ? Z(`backends.stale.updateFirst`)
                      : Z(`backends.stale.reinstall`),
                ],
              ),
                W(e, n));
            },
            p = N(() => nb(V(t))),
            m = (e) => {
              var n = ub(),
                r = R(n);
              (B(
                (e, t) => G(r, `${e ?? ``}${t ?? ``}`),
                [
                  () =>
                    V(t).installed
                      ? V(t).installed_version
                        ? Z(`backends.installed.version`, {
                            version: V(t).installed_version,
                          })
                        : Z(`backends.installed`)
                      : Z(`backends.applies`),
                  () => (V(t).size ? `, ${Ff(V(t).size)}` : ``),
                ],
              ),
                W(e, n));
            };
          K(u, (e) => {
            V(p) ? e(d) : e(m, -1);
          });
          var g = z(u, 2),
            _ = (e) => {
              var n = pa(),
                r = L(n),
                i = (e) => {
                  {
                    let n = N(() =>
                      Z(`backends.installing`, { name: V(t).title }),
                    );
                    E2(e, {
                      get received() {
                        return V(s).received;
                      },
                      get total() {
                        return V(s).total;
                      },
                      get label() {
                        return V(n);
                      },
                    });
                  }
                },
                a = (e) => {
                  var n = mb(),
                    r = R(n, !0);
                  (B(
                    (e) => G(r, e),
                    [() => Z(`backends.installing`, { name: V(t).title })],
                  ),
                    W(e, n));
                };
              (K(r, (e) => {
                V(s) && V(s).total > 0 ? e(i) : e(a, -1);
              }),
                W(e, n));
            };
          (K(g, (e) => {
            V(o) === V(t).id && e(_);
          }),
            A(a));
          var v = z(a, 2),
            y = (e) => {
              var r = pa(),
                i = L(r),
                a = (e) => {
                  var r = hb();
                  let i;
                  var a = I(r);
                  X(a, { name: `download`, size: 16 });
                  var s = z(a, 1, !0);
                  (A(r),
                    B(
                      (e) => {
                        ((r.disabled = !!V(o)),
                          (i = J(r, 1, ``, null, i, { primary: !n() })),
                          G(s, e));
                      },
                      [() => Z(`backends.reinstall`)],
                    ),
                    H(`click`, r, () => f(V(t).id)),
                    W(e, r));
                };
              (K(i, (e) => {
                V(h) || e(a);
              }),
                W(e, r));
            },
            b = N(() => nb(V(t))),
            x = (e) => {
              var t = gb(),
                n = I(t);
              X(n, { name: `check`, size: 13 });
              var r = z(n, 1, !0);
              (A(t),
                B((e) => G(r, e), [() => Z(`backends.installed.short`)]),
                W(e, t));
            },
            S = (e) => {
              var r = hb();
              let i;
              var a = I(r);
              X(a, { name: `download`, size: 16 });
              var s = z(a, 1, !0);
              (A(r),
                B(
                  (e) => {
                    ((r.disabled = !!V(o)),
                      (i = J(r, 1, ``, null, i, { primary: !n() })),
                      G(s, e));
                  },
                  [() => Z(`backends.install`)],
                ),
                H(`click`, r, () => f(V(t).id)),
                W(e, r));
            };
          (K(v, (e) => {
            V(b) ? e(y) : V(t).installed ? e(x, 1) : e(S, -1);
          }),
            A(i),
            B(() => G(l, V(t).title)),
            W(e, i));
        },
      );
      var x = z(b, 2),
        S = (e) => {
          var t = yb(),
            n = I(t),
            r = R(n, !0),
            i = z(n, 2);
          (q(
            i,
            21,
            () => V(g),
            (e) => e.id,
            (e, t) => {
              var n = vb(),
                r = R(n, !0);
              (B(() => G(r, V(t).title)), W(e, n));
            },
          ),
            A(i),
            A(t),
            B((e) => G(r, e), [() => ad(`backends.others`, V(g).length)]),
            W(e, t));
        };
      K(x, (e) => {
        V(g).length && !n() && e(S);
      });
      var C = z(x, 2),
        w = (e) => {
          var t = bb(),
            n = R(t);
          (B(
            (e) => G(n, `${e ?? ``} ${V(c) ?? ``}`),
            [() => Z(`backends.installFailed`)],
          ),
            W(e, t));
        };
      K(C, (e) => {
        V(c) && e(w);
      });
      var T = z(C, 2),
        E = (e) => {
          var t = Sb(),
            n = I(t),
            r = R(n, !0),
            i = z(n, 2),
            a = (e) => {
              var t = xb(),
                n = R(t, !0);
              (B(
                (e) => {
                  ((t.disabled = V(u)), G(n, e));
                },
                [() => Z(`backends.restart`)],
              ),
                H(`click`, t, p),
                W(e, t));
            },
            o = N(() => hh());
          (K(i, (e) => {
            V(o) && e(a);
          }),
            A(t),
            B(
              (e) => G(r, e),
              [
                () =>
                  hh()
                    ? Z(`backends.restart.app`)
                    : Z(`backends.restart.browser`),
              ],
            ),
            W(e, t));
        };
      (K(T, (e) => {
        V(l) && e(E);
      }),
        W(e, t));
    };
  (K(x, (e) => {
    V(a) ? e(S) : V(i) ? e(C, 1) : V(r) ? e(T, -1) : e(w, 2);
  }),
    A(_),
    B(() => (v = J(_, 1, `section`, null, v, { compact: n() }))),
    W(e, _),
    M());
}
ea([`click`]);
var Eb = U(`<span class="badge info"> </span>`),
  Db = U(
    `<summary class="svelte-1nfztsx"><span class="title svelte-1nfztsx"> </span> <span class="badge"> </span> <!></summary>`,
  ),
  Ob = U(`<details class="group svelte-1nfztsx"><!> <!></details>`),
  kb = U(`<p class="banner error" role="alert"> </p>`),
  Ab = U(
    `<div class="banner warn"><span> </span> <button type="button" class="primary"> </button></div>`,
  ),
  jb = U(`<span class="skeleton card-skel svelte-1nfztsx"></span>`),
  Mb = U(`<div class="skel svelte-1nfztsx" aria-hidden="true"></div>`),
  Nb = U(
    `<span class="muted"> </span> <button type="button" class="primary"> </button> <button type="button"> </button>`,
    1,
  ),
  Pb = U(`<button type="button"> </button>`),
  Fb = U(
    `<details class="group svelte-1nfztsx"><!> <!> <div class="reset svelte-1nfztsx"><!></div></details>`,
  ),
  Ib = U(
    `<a class="group on-machine svelte-1nfztsx"><span class="title svelte-1nfztsx"> </span> <span class="open svelte-1nfztsx"> </span></a>`,
  ),
  Lb = U(`<details class="advanced svelte-1nfztsx"><!> <!></details>`),
  Rb = U(`<!> <!> <!> <!>`, 1),
  zb = U(
    `<div class="head svelte-1nfztsx"><span class="muted saving svelte-1nfztsx" aria-live="polite"> </span></div> <!> <!> <!> <!> <!> <!>`,
    1,
  );
function Bb(e, t) {
  j(t, !0);
  let n = (e, t = d, n = d, r) => {
      let i = mt(() => h(r?.(), !0)),
        a = N(() => (V(i) ? zp(n(), V(o)).length : 0));
      var s = Db(),
        c = I(s),
        l = R(c, !0),
        u = z(c, 2),
        f = R(u, !0),
        p = z(u, 2),
        m = (e) => {
          var t = Eb(),
            n = R(t, !0);
          (B((e) => G(n, e), [() => Z(`machine.step.yours`, { n: V(a) })]),
            W(e, t));
        };
      (K(p, (e) => {
        V(a) > 0 && e(m);
      }),
        A(s),
        B(() => {
          (G(l, t()), G(f, n().length));
        }),
        W(e, s));
    },
    r = (e, t = d, r = d, i) => {
      let a = mt(() => h(i?.(), !1));
      var o = Ob(),
        s = I(o);
      (n(
        s,
        () => t().label,
        () => t().params,
      ),
        q(
          z(s, 2),
          17,
          () => t().params,
          (e) => e.key,
          (e, n) => {
            Q3(e, {
              get spec() {
                return V(n);
              },
              get readOnly() {
                return t().readOnly;
              },
              get showLevel() {
                return V(a);
              },
            });
          },
        ),
        A(o),
        B(() => (o.open = V(m)[r()] === !0)),
        $i(`toggle`, o, (e) => y(r(), e.currentTarget.open)),
        W(e, o));
    },
    i = N(() => Q.config),
    a = N(() => Q.params ?? []),
    o = N(() => new Set(V(i)?.user_keys ?? [])),
    s = N(() => Hp(V(i)?.user_keys ?? [], V(i)?.launch_keys ?? [], V(a))),
    c = N(() => Ip(V(a))),
    l = N(() => Rp(V(a))),
    u = `__advanced`,
    f = `__yours`,
    p = (e) => `__advanced:${e}`,
    m = P(pn({})),
    g = N(() => zp(V(a), V(o))),
    _ = P(pn([])),
    v = N(() => (V(m)[f] ? V(a).filter((e) => V(_).includes(e.key)) : V(g)));
  function y(e, t) {
    (e === f &&
      t &&
      F(
        _,
        V(g).map((e) => e.key),
        !0,
      ),
      F(m, { ...V(m), [e]: t }, !0));
  }
  let b = ``;
  pr(() => {
    let e = Vh.target;
    if ((e || (b = ``), !e || e === b || !V(i) || V(a).length === 0)) return;
    b = e;
    let t = V(l).find((t) => t.params.some((t) => t.key === e))?.group,
      n =
        V(c).find((t) => t.params.some((t) => t.key === e))?.group ??
        (t && p(t));
    n &&
      (F(m, { ...V(m), [n]: !0, ...(t ? { [u]: !0 } : {}) }, !0),
      Li().then(() => {
        let t = document.getElementById(`param-${e}`);
        (t?.scrollIntoView({ block: `center` }),
          t?.focus({ preventScroll: !0 }));
      }));
  });
  let x = P(``),
    S = P(!1);
  async function C() {
    (F(x, ``), await b3.flush());
    try {
      await tf.load();
    } catch (e) {
      Kd(e) || F(x, qd(e), !0);
    }
  }
  async function w() {
    (F(S, !1), await b3.flush(), await b3.reset(...V(s)));
  }
  var T = zb(),
    E = L(T),
    D = R(I(E), !0);
  A(E);
  var ee = z(E, 2),
    O = (e) => {
      var t = kb(),
        n = R(t);
      (B(
        (e) => G(n, `${e ?? ``} ${Q.paramsError ?? ``}`),
        [() => Z(`settings.schemaFailed`)],
      ),
        W(e, t));
    };
  K(ee, (e) => {
    Q.paramsError && e(O);
  });
  var k = z(ee, 2),
    te = (e) => {
      var t = kb(),
        n = R(t);
      (B(
        (e) => G(n, `${e ?? ``} ${b3.requestError ?? ``}`),
        [() => Z(`settings.saveFailed`)],
      ),
        W(e, t));
    };
  K(k, (e) => {
    b3.requestError && e(te);
  });
  var ne = z(k, 2),
    re = (e) => {
      var t = kb(),
        n = R(t, !0);
      (B(
        (e) => G(n, e),
        [
          () =>
            Z(`settings.invalid`, {
              error: V(i).error ? `: ${V(i).error}` : ``,
            }),
        ],
      ),
        W(e, t));
    };
  K(ne, (e) => {
    V(i) && !V(i).valid && e(re);
  });
  var ie = z(ne, 2),
    ae = (e) => {
      var t = Ab(),
        n = I(t),
        r = R(n, !0),
        a = z(n, 2),
        o = R(a, !0);
      (A(t),
        B(
          (e, t) => {
            (G(r, e), (a.disabled = !V(i).valid), G(o, t));
          },
          [() => Z(`settings.reloadNeeded`), () => Z(`settings.reload`)],
        ),
        H(`click`, a, C),
        W(e, t));
    };
  K(ie, (e) => {
    V(i)?.reload_required && Q.ready && e(ae);
  });
  var oe = z(ie, 2),
    se = (e) => {
      var t = kb(),
        n = R(t);
      (B(
        (e) => G(n, `${e ?? ``} ${V(x) ?? ``}`),
        [() => Z(`settings.reloadFailed`)],
      ),
        W(e, t));
    };
  K(oe, (e) => {
    V(x) && e(se);
  });
  var ce = z(oe, 2),
    le = (e) => {
      var t = Mb();
      (q(
        t,
        20,
        () => [0, 1, 2, 3],
        (e) => e,
        (e, t) => {
          W(e, jb());
        },
      ),
        A(t),
        W(e, t));
    },
    ue = (e) => {
      var t = Rb(),
        i = L(t),
        o = (e) => {
          var t = Fb(),
            r = I(t);
          {
            let e = N(() => Z(`settings.yours`));
            n(
              r,
              () => V(e),
              () => V(v),
              () => !1,
            );
          }
          var i = z(r, 2);
          q(
            i,
            17,
            () => V(v),
            (e) => e.key,
            (e, t) => {
              Q3(e, {
                get spec() {
                  return V(t);
                },
                showLevel: !0,
                place: `yours-`,
              });
            },
          );
          var a = z(i, 2),
            o = I(a),
            c = (e) => {
              var t = pa(),
                n = L(t),
                r = (e) => {
                  var t = Nb(),
                    n = L(t),
                    r = R(n, !0),
                    i = z(n, 2),
                    a = R(i, !0),
                    o = z(i, 2),
                    c = R(o, !0);
                  (B(
                    (e, t, n) => {
                      (G(r, e), G(a, t), G(c, n));
                    },
                    [
                      () => ad(`settings.reset.confirm`, V(s).length),
                      () => Z(`settings.reset`),
                      () => Z(`action.keep`),
                    ],
                  ),
                    H(`click`, i, w),
                    H(`click`, o, () => F(S, !1)),
                    W(e, t));
                },
                i = (e) => {
                  var t = Pb(),
                    n = R(t, !0);
                  (B((e) => G(n, e), [() => Z(`settings.reset.all`)]),
                    H(`click`, t, () => F(S, !0)),
                    W(e, t));
                };
              (K(n, (e) => {
                V(S) ? e(r) : e(i, -1);
              }),
                W(e, t));
            };
          (K(o, (e) => {
            V(s).length > 0 && e(c);
          }),
            A(a),
            A(t),
            B(() => (t.open = V(m)[f] === !0)),
            $i(`toggle`, t, (e) => y(f, e.currentTarget.open)),
            W(e, t));
        };
      K(i, (e) => {
        V(v).length > 0 && e(o);
      });
      var d = z(i, 2);
      q(
        d,
        17,
        () => V(c),
        (e) => e.group,
        (e, t) => {
          r(
            e,
            () => V(t),
            () => V(t).group,
          );
        },
      );
      var h = z(d, 2),
        g = (e) => {
          var t = Ib(),
            n = I(t),
            r = R(n, !0),
            i = R(z(n, 2));
          (A(t),
            B(
              (e, n, a) => {
                (Y(t, `href`, e), G(r, n), G(i, `${a ?? ``} →`));
              },
              [
                () => Dm(`plan`),
                () => Z(`settings.onMachine`),
                () => Z(`settings.onMachine.open`),
              ],
            ),
            W(e, t));
        },
        _ = N(() => V(a).some(Fp));
      K(h, (e) => {
        V(_) && e(g);
      });
      var b = z(h, 2),
        x = (e) => {
          var t = Lb(),
            i = I(t);
          {
            let e = N(() => Z(`settings.advanced`)),
              t = N(() => V(l).flatMap((e) => e.params));
            n(
              i,
              () => V(e),
              () => V(t),
            );
          }
          (q(
            z(i, 2),
            17,
            () => V(l),
            (e) => e.group,
            (e, t) => {
              {
                let n = N(() => p(V(t).group));
                r(
                  e,
                  () => V(t),
                  () => V(n),
                  () => !0,
                );
              }
            },
          ),
            A(t),
            B(() => (t.open = V(m)[u] === !0)),
            $i(`toggle`, t, (e) => y(u, e.currentTarget.open)),
            W(e, t));
        };
      (K(b, (e) => {
        V(l).length > 0 && e(x);
      }),
        W(e, t));
    };
  (K(ce, (e) => {
    !Q.params || !V(i) ? e(le) : e(ue, -1);
  }),
    B((e) => G(D, e), [() => (b3.saving ? Z(`settings.saving`) : ``)]),
    W(e, T),
    M());
}
ea([`click`]);
function Vb(e, t, n = `text/plain`, r = document) {
  let i = URL.createObjectURL(new Blob([t], { type: n })),
    a = r.createElement(`a`);
  ((a.href = i),
    (a.download = e),
    (a.rel = `noopener`),
    r.body.appendChild(a),
    a.click(),
    a.remove(),
    setTimeout(() => URL.revokeObjectURL(i), 1e3));
}
var Hb = U(`<p class="banner error" role="alert"> </p>`),
  Ub = U(`<p class="muted"> </p>`),
  Wb = U(`<pre class="lines svelte-9dn84m"> </pre>`),
  Gb = U(
    `<details class="log svelte-9dn84m"><summary class="svelte-9dn84m"> </summary> <p class="muted small"> </p> <div class="actions svelte-9dn84m"><button type="button" class="small"> </button> <button type="button" class="small"> </button> <button type="button" class="small"> </button></div> <!> <!></details>`,
  );
function Kb(e, t) {
  j(t, !0);
  let n = P(!1),
    r = P(null),
    i = P(``),
    a = P(`idle`),
    o = rd((e, t) => F(a, t, !0), { failureStays: !1 });
  async function s() {
    F(i, ``);
    try {
      F(r, (await tf.log()).lines, !0);
    } catch (e) {
      F(i, qd(e), !0);
    }
  }
  async function c() {
    F(i, ``);
    try {
      Vb(`bmoe-engine.log`, await tf.logText());
    } catch (e) {
      F(i, qd(e), !0);
    }
  }
  pr(() => {
    V(n) && V(r) === null && s();
  });
  var l = Gb(),
    u = I(l),
    d = R(u, !0),
    f = z(u, 2),
    p = R(f, !0),
    m = z(f, 2),
    h = I(m),
    g = R(h, !0),
    _ = z(h, 2),
    v = R(_, !0),
    y = z(_, 2),
    b = R(y, !0);
  A(m);
  var x = z(m, 2),
    S = (e) => {
      var t = Hb(),
        n = R(t);
      (B((e) => G(n, `${e ?? ``} ${V(i) ?? ``}`), [() => Z(`log.failed`)]),
        W(e, t));
    };
  K(x, (e) => {
    V(i) && e(S);
  });
  var C = z(x, 2),
    w = (e) => {
      var t = pa(),
        n = L(t),
        i = (e) => {
          var t = Ub(),
            n = R(t, !0);
          (B((e) => G(n, e), [() => Z(`log.empty`)]), W(e, t));
        },
        a = (e) => {
          var t = Wb(),
            n = R(t, !0);
          (B(
            (e) => G(n, e),
            [
              () =>
                V(r).join(`
`),
            ],
          ),
            W(e, t));
        };
      (K(n, (e) => {
        V(r).length === 0 ? e(i) : e(a, -1);
      }),
        W(e, t));
    };
  (K(C, (e) => {
    V(r) !== null && e(w);
  }),
    A(l),
    B(
      (e, t, n, i, a) => {
        (G(d, e),
          G(p, t),
          G(g, n),
          (_.disabled = !V(r)?.length),
          G(v, i),
          G(b, a));
      },
      [
        () => Z(`log.title`),
        () => Z(`log.help`),
        () => Z(`log.refresh`),
        () =>
          V(a) === `ok`
            ? Z(`action.copied`)
            : V(a) === `failed`
              ? Z(`action.copyFailed`)
              : Z(`action.copy`),
        () => Z(`log.download`),
      ],
    ),
    H(`click`, h, s),
    H(`click`, _, () =>
      o(
        (V(r) ?? []).join(`
`),
      ),
    ),
    H(`click`, y, c),
    xo(
      `open`,
      `toggle`,
      l,
      (e) => F(n, e),
      () => V(n),
    ),
    W(e, l),
    M());
}
ea([`click`]);
var qb = [
    `step`,
    `steps`,
    `wall_ms`,
    `io_ms`,
    `compute_ms`,
    `mgmt_ms`,
    `stall_ms`,
    `flash_wait_ms`,
    `read_mib`,
    `cache_hit_pct`,
    `cache_budget_mib`,
    `rss_mib`,
    `mem_available_mib`,
    `majflt`,
    `cpu_ms`,
    `dense_resident_frac`,
    `mtp_batch`,
    `cpu_temp_c`,
    `turn`,
  ],
  Jb = (e) => e in id;
function Yb(e) {
  return Jb(`metrics.column.${e}`) ? Z(`metrics.column.${e}`) : e;
}
function Xb(e) {
  return Jb(`metrics.column.${e}.help`) ? Z(`metrics.column.${e}.help`) : ``;
}
function Zb(e) {
  let t = e.summaries
    .map((e) => Number(e[`tok/s`]))
    .filter((e) => Number.isFinite(e) && e > 0);
  return t.length
    ? `${t.map((e) => e.toFixed(1)).join(` → `)} ${Z(`unit.tokPerSec`)}`
    : ``;
}
var Qb = new Set([`step`, `steps`, `turn`]),
  $b = new Set([`cache_hit_pct`, `dense_resident_frac`]);
function e8(e) {
  let t = {};
  for (let n of e.trim().split(/\s+/)) {
    let e = n.indexOf(`=`);
    e > 0 && (t[n.slice(0, e)] = n.slice(e + 1));
  }
  return t;
}
function t8(e) {
  let t = e.split(/\r?\n/),
    n = {},
    r = [],
    i = [],
    a = [];
  for (let e of t)
    if (e.trim()) {
      if (e.startsWith(`#`)) {
        let t = e.slice(1).trim();
        t.startsWith(`summary`)
          ? r.push(e8(t.slice(7)))
          : Object.assign(n, e8(t.replace(/^bmoe_metrics\b/, ``)));
      } else
        i.length === 0
          ? (i = e.split(`,`).map((e) => e.trim()))
          : a.push(e.split(`,`));
    }
  return { header: i, rows: a, info: n, summaries: r };
}
function n8(e, t) {
  let n = e.header.indexOf(t);
  if (n < 0) return;
  let r = $b.has(t);
  return e.rows.map((e) => {
    let t = e[n]?.trim();
    if (!t) return null;
    let i = Number(t);
    return !Number.isFinite(i) || (r && i === -1) ? null : i;
  });
}
function r8(e) {
  return e.header.filter(
    (t) => !Qb.has(t) && (n8(e, t) ?? []).some((e) => e !== null),
  );
}
function i8(e) {
  let t = e.filter((e) => e !== null);
  return t.length === 0
    ? null
    : {
        min: Math.min(...t),
        mean: t.reduce((e, t) => e + t, 0) / t.length,
        max: Math.max(...t),
      };
}
function a8(e, t) {
  let n = [];
  for (let r = 0; r < Math.min(e.length, t.length); r++) {
    let i = e[r],
      a = t[r];
    i !== null && a !== null && n.push([i, a]);
  }
  if (n.length < 3) return null;
  let r = n.reduce((e, [t]) => e + t, 0) / n.length,
    i = n.reduce((e, [, t]) => e + t, 0) / n.length,
    a = 0,
    o = 0,
    s = 0;
  for (let [e, t] of n)
    ((a += (e - r) * (t - i)), (o += (e - r) ** 2), (s += (t - i) ** 2));
  return o <= 0 || s <= 0 ? null : a / Math.sqrt(o * s);
}
function o8(e) {
  let t = Math.abs(e);
  return t >= 0.8
    ? e > 0
      ? `metrics.records.r.together`
      : `metrics.records.r.opposite`
    : t >= 0.4
      ? e > 0
        ? `metrics.records.r.looseTogether`
        : `metrics.records.r.looseOpposite`
      : `metrics.records.r.none`;
}
function s8(e, t, n, r, i, a) {
  let o = r - n || 1,
    s = t > 1 ? i / (t - 1) : 0,
    c = ``,
    l = !1;
  return (
    e.forEach((e, r) => {
      if (e === null) {
        l = !1;
        return;
      }
      let u = t > 1 ? r * s : i / 2,
        d = a - ((e - n) / o) * a;
      ((c += `${l ? `L` : `M`}${u8(u)},${u8(d)}`), (l = !0));
    }),
    c
  );
}
function c8(e) {
  let t = i8(e);
  if (!t) return e.map(() => null);
  let n = t.max - t.min || 1;
  return e.map((e) => (e === null ? null : (e - t.min) / n));
}
function l8(e) {
  let t = Math.abs(e);
  return e.toFixed(t >= 1e3 ? 0 : t >= 10 ? 1 : 2);
}
function u8(e) {
  return Math.round(e * 10) / 10;
}
var d8 = U(
    `<dt class="svelte-1ng4ybi"> <code class="muted svelte-1ng4ybi"> </code></dt> <dd class="svelte-1ng4ybi"> </dd>`,
    1,
  ),
  f8 = U(
    `<details class="glossary svelte-1ng4ybi"><summary> </summary> <dl class="svelte-1ng4ybi"></dl></details>`,
  );
function p8(e, t) {
  (j(t, !1), Co());
  var n = f8(),
    r = I(n),
    i = R(r, !0),
    a = z(r, 2);
  (q(
    a,
    5,
    () => qb,
    (e) => e,
    (e, t) => {
      var n = d8(),
        r = L(n),
        i = I(r),
        a = R(z(i), !0);
      A(r);
      var o = R(z(r, 2), !0);
      (B(
        (e, n) => {
          (G(i, `${e ?? ``} `), G(a, V(t)), G(o, n));
        },
        [
          () => Z(`metrics.column.${V(t)}`),
          () => Z(`metrics.column.${V(t)}.help`),
        ],
      ),
        W(e, n));
    },
  ),
    A(a),
    A(n),
    B((e) => G(i, e), [() => Z(`metrics.records.columns`)]),
    W(e, n),
    M());
}
var m8 = da(
    `<path fill="none" stroke-width="1.5" vector-effect="non-scaling-stroke"></path>`,
  ),
  h8 = da(
    `<svg preserveAspectRatio="none" role="img" class="svelte-19w8amh"><title> </title><!></svg>`,
  );
function g8(e, t) {
  j(t, !0);
  let n = Do(t, `height`, 3, 64),
    r = N(() => Math.max(0, ...t.series.map((e) => e.values.length))),
    i = N(() => {
      let e = i8(t.series.flatMap((e) => e.values));
      return e ? { lo: e.min, hi: e.max } : null;
    });
  var a = h8();
  let o;
  var s = I(a),
    c = R(s, !0),
    l = z(s),
    u = (e) => {
      var a = pa();
      (q(
        L(a),
        17,
        () => t.series,
        Na,
        (e, t) => {
          var a = m8();
          (B(
            (e) => {
              (Y(a, `d`, e), Y(a, `stroke`, V(t).color));
            },
            [() => s8(V(t).values, V(r), V(i).lo, V(i).hi, 320, n())],
          ),
            W(e, a));
        },
      ),
        W(e, a));
    };
  (K(l, (e) => {
    V(i) && e(u);
  }),
    A(a),
    B(() => {
      (Y(a, `viewBox`, `0 0 320 ${n() ?? ``}`),
        Y(a, `aria-label`, t.label),
        (o = Xa(a, ``, o, { height: `${n() ?? ``}px` })),
        G(c, t.label));
    }),
    W(e, a),
    M());
}
var _8 = U(`<p class="muted"> </p>`),
  v8 = U(`<span class="figure"> </span>`),
  y8 = U(`<span class="badge"> </span>`),
  b8 = U(`<dt> </dt><dd class="svelte-j1ismi"> </dd>`, 1),
  x8 = U(
    `<p class="lead svelte-j1ismi"><strong> </strong> <!> <!></p> <details class="svelte-j1ismi"><summary> </summary> <dl class="svelte-j1ismi"></dl></details>`,
    1,
  ),
  S8 = U(
    `<details class="svelte-j1ismi"><summary> </summary> <pre class="svelte-j1ismi"> </pre></details>`,
  ),
  C8 = U(`<!> <!>`, 1);
function w8(e, t) {
  j(t, !0);
  let n = N(() => Object.entries(t.record.info));
  var r = C8(),
    i = L(r),
    a = (e) => {
      var t = _8(),
        n = R(t, !0);
      (B((e) => G(n, e), [() => Z(`metrics.records.config.unknown`)]), W(e, t));
    },
    o = (e) => {
      var r = x8(),
        i = L(r),
        a = I(i),
        o = R(a, !0),
        s = z(a, 2),
        c = (e) => {
          var n = v8(),
            r = R(n, !0);
          (B((e) => G(r, e), [() => Zb(t.record)]), W(e, n));
        },
        l = N(() => Zb(t.record));
      K(s, (e) => {
        V(l) && e(c);
      });
      var u = z(s, 2),
        d = (e) => {
          var n = y8(),
            r = R(n, !0);
          (B(
            (e) => G(r, e),
            [
              () =>
                t.record.info.streaming === `1`
                  ? Z(`metrics.records.streamed`)
                  : Z(`metrics.records.notStreamed`),
            ],
          ),
            W(e, n));
        };
      (K(u, (e) => {
        t.record.info.streaming && e(d);
      }),
        A(i));
      var f = z(i, 2),
        p = I(f),
        m = R(p, !0),
        h = z(p, 2);
      (q(
        h,
        21,
        () => V(n),
        ([e, t]) => e,
        (e, t) => {
          var n = N(() => g(V(t), 2));
          let r = () => V(n)[0],
            i = () => V(n)[1];
          var a = b8(),
            o = L(a),
            s = R(o, !0),
            c = R(z(o), !0);
          (B(() => {
            (G(s, r()), G(c, i()));
          }),
            W(e, a));
        },
      ),
        A(h),
        A(f),
        B(
          (e) => {
            (G(o, t.record.info.model ?? `?`), G(m, e));
          },
          [() => ad(`metrics.records.config.show`, V(n).length)],
        ),
        W(e, r));
    };
  K(i, (e) => {
    V(n).length === 0 ? e(a) : e(o, -1);
  });
  var s = z(i, 2),
    c = (e) => {
      var n = S8(),
        r = I(n),
        i = R(r, !0),
        a = R(z(r, 2), !0);
      (A(n),
        B(
          (e, t) => {
            (G(i, e), G(a, t));
          },
          [
            () => ad(`metrics.records.answers`, t.record.summaries.length),
            () =>
              t.record.summaries.map((e) =>
                Object.entries(e)
                  .map(([e, t]) => `${e}=${t}`)
                  .join(`  `),
              ).join(`
`),
          ],
        ),
        W(e, n));
    };
  (K(s, (e) => {
    t.record.summaries.length && e(c);
  }),
    W(e, r),
    M());
}
var T8 = U(`<p class="banner error" role="alert"> </p>`),
  E8 = U(`<div class="skeleton"></div>`),
  D8 = U(`<p class="muted"> </p>`),
  O8 = U(`<option> </option>`),
  k8 = U(`<p class="muted small"> </p>`),
  A8 = U(`<span class="muted small figure"> </span>`),
  j8 = U(
    `<div class="side svelte-17dqp0q"><p class="legend svelte-17dqp0q"><span class="swatch svelte-17dqp0q"></span><span class="figure"> </span> <!></p> <!></div>`,
  ),
  M8 = U(
    `<select class="svelte-17dqp0q"></select> <!> <!> <p class="muted small"> </p> <!>`,
    1,
  ),
  N8 = U(
    `<div class="head svelte-17dqp0q"><button type="button" class="small"> </button> <h3 class="svelte-17dqp0q"> </h3></div> <!>`,
    1,
  );
function P8(e, t) {
  j(t, !0);
  let n = P(null),
    r = P(null),
    i = P(``);
  pr(() => {
    let [e, a] = [t.a, t.b];
    (F(n, F(r, null), !0),
      F(i, ``),
      Promise.all([tf.metricsRecord(e), tf.metricsRecord(a)]).then(
        ([e, t]) => {
          (F(n, t8(e), !0), F(r, t8(t), !0));
        },
        (e) => F(i, qd(e), !0),
      ));
  });
  let a = N(() =>
      V(n) && V(r) ? r8(V(n)).filter((e) => r8(V(r)).includes(e)) : [],
    ),
    o = P(``);
  pr(() => {
    V(a).includes(V(o)) ||
      F(o, V(a).includes(`wall_ms`) ? `wall_ms` : (V(a)[0] ?? ``), !0);
  });
  let s = N(() =>
    V(n) && V(r)
      ? [
          {
            name: t.a,
            record: V(n),
            values: n8(V(n), V(o)) ?? [],
            color: `var(--series-1)`,
          },
          {
            name: t.b,
            record: V(r),
            values: n8(V(r), V(o)) ?? [],
            color: `var(--series-2)`,
          },
        ]
      : [],
  );
  var c = N8(),
    l = L(c),
    u = I(l),
    d = R(u),
    f = R(z(u, 2), !0);
  A(l);
  var p = z(l, 2),
    m = (e) => {
      var t = T8(),
        n = R(t);
      (B(
        (e) => G(n, `${e ?? ``} ${V(i) ?? ``}`),
        [() => Z(`metrics.records.openFailed`)],
      ),
        W(e, t));
    },
    h = (e) => {
      var t = E8();
      (Xa(t, ``, {}, { height: `6rem` }), W(e, t));
    },
    g = (e) => {
      var t = D8(),
        n = R(t, !0);
      (B((e) => G(n, e), [() => Z(`metrics.records.compare.none`)]), W(e, t));
    },
    _ = (e) => {
      var t = M8(),
        n = L(t);
      (q(
        n,
        20,
        () => V(a),
        (e) => e,
        (e, t) => {
          var n = O8(),
            r = R(n, !0),
            i = {};
          (B(
            (e) => {
              (G(r, e), i !== (i = t) && (n.value = (n.__value = i) ?? ``));
            },
            [() => Yb(t)],
          ),
            W(e, n));
        },
      ),
        A(n),
        eo(n));
      var r = z(n, 2),
        i = (e) => {
          var t = k8(),
            n = R(t, !0);
          (B((e) => G(n, e), [() => Xb(V(o))]), W(e, t));
        },
        c = N(() => Xb(V(o)));
      K(r, (e) => {
        V(c) && e(i);
      });
      var l = z(r, 2);
      {
        let e = N(() =>
            V(s).map((e) => ({ values: e.values, color: e.color })),
          ),
          t = N(() => Yb(V(o)));
        g8(l, {
          get series() {
            return V(e);
          },
          get label() {
            return V(t);
          },
          height: 180,
        });
      }
      var u = z(l, 2),
        d = R(u, !0);
      (q(
        z(u, 2),
        17,
        () => V(s),
        (e) => e.name,
        (e, t) => {
          let n = N(() => i8(V(t).values));
          var r = j8(),
            i = I(r),
            a = I(i);
          let o;
          var s = z(a),
            c = R(s, !0),
            l = z(s, 2),
            u = (e) => {
              var t = A8(),
                r = R(t, !0);
              (B(
                (e) => G(r, e),
                [
                  () =>
                    Z(`metrics.records.range`, {
                      min: l8(V(n).min),
                      mean: l8(V(n).mean),
                      max: l8(V(n).max),
                    }),
                ],
              ),
                W(e, t));
            };
          (K(l, (e) => {
            V(n) && e(u);
          }),
            A(i),
            w8(z(i, 2), {
              get record() {
                return V(t).record;
              },
            }),
            A(r),
            B(() => {
              ((o = Xa(a, ``, o, { background: V(t).color })), G(c, V(t).name));
            }),
            W(e, r));
        },
      ),
        B(
          (e, t) => {
            (Y(n, `aria-label`, e), G(d, t));
          },
          [
            () => Z(`metrics.records.compare.column`),
            () => Z(`metrics.records.compare.axes`),
          ],
        ),
        to(
          n,
          () => V(o),
          (e) => F(o, e),
        ),
        W(e, t));
    };
  (K(p, (e) => {
    V(i)
      ? e(m)
      : !V(n) || !V(r)
        ? e(h, 1)
        : V(a).length === 0
          ? e(g, 2)
          : e(_, -1);
  }),
    B(
      (e, t) => {
        (G(d, `← ${e ?? ``}`), G(f, t));
      },
      [() => Z(`metrics.records.back`), () => Z(`metrics.records.compare`)],
    ),
    H(`click`, u, function (...e) {
      t.onback?.apply(this, e);
    }),
    W(e, c),
    M());
}
ea([`click`]);
var F8 = U(`<option> </option>`),
  I8 = U(
    `<section class="correlate svelte-1gznair" aria-labelledby="corr-title"><h3 id="corr-title" class="svelte-1gznair"> </h3> <div class="pick svelte-1gznair"><label class="svelte-1gznair"><span class="swatch one svelte-1gznair"></span><select></select></label> <label class="svelte-1gznair"><span class="swatch two svelte-1gznair"></span><select></select></label></div> <!> <p class="figure svelte-1gznair"> </p> <p class="muted small svelte-1gznair"> </p></section>`,
  );
function L8(e, t) {
  j(t, !0);
  let n = P(``),
    r = P(``);
  pr(() => {
    (t.columns.includes(V(n)) ||
      F(
        n,
        t.columns.includes(`wall_ms`) ? `wall_ms` : (t.columns[0] ?? ``),
        !0,
      ),
      t.columns.includes(V(r)) ||
        F(
          r,
          t.columns.find(
            (e) => e !== V(n) && (e === `flash_wait_ms` || e === `read_mib`),
          ) ??
            t.columns.find((e) => e !== V(n)) ??
            V(n),
          !0,
        ));
  });
  let i = N(() => n8(t.record, V(n)) ?? []),
    a = N(() => n8(t.record, V(r)) ?? []),
    o = N(() => (V(n) && V(r) && V(n) !== V(r) ? a8(V(i), V(a)) : null));
  var s = I8(),
    c = I(s),
    l = R(c, !0),
    u = z(c, 2),
    d = I(u),
    f = z(I(d));
  (q(
    f,
    20,
    () => t.columns,
    (e) => e,
    (e, t) => {
      var n = F8(),
        r = R(n, !0),
        i = {};
      (B(
        (e) => {
          (G(r, e), i !== (i = t) && (n.value = (n.__value = i) ?? ``));
        },
        [() => Yb(t)],
      ),
        W(e, n));
    },
  ),
    A(f),
    eo(f),
    A(d));
  var p = z(d, 2),
    m = z(I(p));
  (q(
    m,
    20,
    () => t.columns,
    (e) => e,
    (e, t) => {
      var n = F8(),
        r = R(n, !0),
        i = {};
      (B(
        (e) => {
          (G(r, e), i !== (i = t) && (n.value = (n.__value = i) ?? ``));
        },
        [() => Yb(t)],
      ),
        W(e, n));
    },
  ),
    A(m),
    eo(m),
    A(p),
    A(u));
  var h = z(u, 2);
  {
    let e = N(() => [
        { values: c8(V(i)), color: `var(--series-1)` },
        { values: c8(V(a)), color: `var(--series-2)` },
      ]),
      t = N(() => `${Yb(V(n))}, ${Yb(V(r))}`);
    g8(h, {
      get series() {
        return V(e);
      },
      get label() {
        return V(t);
      },
      height: 140,
    });
  }
  var g = z(h, 2),
    _ = R(g, !0),
    v = R(z(g, 2), !0);
  (A(s),
    B(
      (e, t, n, r, i) => {
        (G(l, e),
          Y(f, `aria-label`, t),
          Y(m, `aria-label`, n),
          G(_, r),
          G(v, i));
      },
      [
        () => Z(`metrics.records.correlate`),
        () => Z(`metrics.records.correlate.first`),
        () => Z(`metrics.records.correlate.second`),
        () =>
          V(o) === null
            ? Z(`metrics.records.r.unknown`)
            : Z(`metrics.records.r.value`, { r: l8(V(o)), words: Z(o8(V(o))) }),
        () => Z(`metrics.records.correlate.axes`),
      ],
    ),
    to(
      f,
      () => V(n),
      (e) => F(n, e),
    ),
    to(
      m,
      () => V(r),
      (e) => F(r, e),
    ),
    W(e, s),
    M());
}
var R8 = U(`<p class="banner error" role="alert"> </p>`),
  z8 = U(`<div class="skeleton"></div>`),
  B8 = U(`<p class="muted"> </p>`),
  V8 = U(`<span class="muted small figure svelte-1n36sre"> </span>`),
  H8 = U(
    `<figure class="svelte-1n36sre"><figcaption class="svelte-1n36sre"><span> </span> <!></figcaption> <!></figure>`,
  ),
  U8 = U(`<div class="charts svelte-1n36sre"></div> <!>`, 1),
  W8 = U(`<!> <p class="muted small"> </p> <!>`, 1),
  G8 = U(
    `<div class="head svelte-1n36sre"><button type="button" class="small"> </button> <span class="figure muted name svelte-1n36sre"> </span> <button type="button" class="small"> </button> <button type="button" class="small"> </button></div> <!>`,
    1,
  );
function K8(e, t) {
  j(t, !0);
  let n = P(null),
    r = P(``);
  pr(() => {
    let e = t.name;
    (F(n, null),
      F(r, ``),
      tf.metricsRecord(e).then(
        (e) => F(n, t8(e), !0),
        (e) => F(r, qd(e), !0),
      ));
  });
  let i = N(() => (V(n) ? r8(V(n)) : []));
  var a = G8(),
    o = L(a),
    s = I(o),
    c = R(s),
    l = z(s, 2),
    u = R(l, !0),
    d = z(l, 2),
    f = R(d, !0),
    p = z(d, 2),
    m = R(p, !0);
  A(o);
  var h = z(o, 2),
    g = (e) => {
      var t = R8(),
        n = R(t);
      (B(
        (e) => G(n, `${e ?? ``} ${V(r) ?? ``}`),
        [() => Z(`metrics.records.openFailed`)],
      ),
        W(e, t));
    },
    _ = (e) => {
      var t = z8();
      (Xa(t, ``, {}, { height: `6rem` }), W(e, t));
    },
    v = (e) => {
      var t = W8(),
        r = L(t);
      w8(r, {
        get record() {
          return V(n);
        },
      });
      var a = z(r, 2),
        o = R(a, !0),
        s = z(a, 2),
        c = (e) => {
          var t = B8(),
            n = R(t, !0);
          (B((e) => G(n, e), [() => Z(`metrics.records.nothing`)]), W(e, t));
        },
        l = (e) => {
          var t = U8(),
            r = L(t);
          (q(
            r,
            20,
            () => V(i),
            (e) => e,
            (e, t) => {
              let r = N(() => n8(V(n), t) ?? []),
                i = N(() => i8(V(r)));
              var a = H8(),
                o = I(a),
                s = I(o),
                c = R(s, !0),
                l = z(s, 2),
                u = (e) => {
                  var t = V8(),
                    n = R(t, !0);
                  (B(
                    (e) => G(n, e),
                    [
                      () =>
                        Z(`metrics.records.range`, {
                          min: l8(V(i).min),
                          mean: l8(V(i).mean),
                          max: l8(V(i).max),
                        }),
                    ],
                  ),
                    W(e, t));
                };
              (K(l, (e) => {
                V(i) && e(u);
              }),
                A(o));
              var d = z(o, 2);
              {
                let e = N(() => [{ values: V(r), color: `var(--series-1)` }]),
                  n = N(() => Yb(t));
                g8(d, {
                  get series() {
                    return V(e);
                  },
                  get label() {
                    return V(n);
                  },
                });
              }
              (A(a),
                B(
                  (e, t) => {
                    (Y(o, `title`, e), G(c, t));
                  },
                  [() => Xb(t), () => Yb(t)],
                ),
                W(e, a));
            },
          ),
            A(r),
            L8(z(r, 2), {
              get record() {
                return V(n);
              },
              get columns() {
                return V(i);
              },
            }),
            W(e, t));
        };
      (K(s, (e) => {
        V(i).length === 0 ? e(c) : e(l, -1);
      }),
        B(
          (e) => G(o, e),
          [
            () =>
              Z(`metrics.records.rows`, {
                n: V(n).rows.length,
                columns: V(n).header.length,
              }),
          ],
        ),
        W(e, t));
    };
  (K(h, (e) => {
    V(r) ? e(g) : V(n) ? e(v, -1) : e(_, 1);
  }),
    B(
      (e, n, r) => {
        (G(c, `← ${e ?? ``}`), G(u, t.name), G(f, n), G(m, r));
      },
      [
        () => Z(`metrics.records.back`),
        () => Z(`metrics.records.download`),
        () => Z(`action.delete`),
      ],
    ),
    H(`click`, s, function (...e) {
      t.onback?.apply(this, e);
    }),
    H(`click`, d, () => t.ondownload(t.name)),
    H(`click`, p, () => t.ondelete(t.name)),
    W(e, a),
    M());
}
ea([`click`]);
var q8 = U(`<p class="banner error" role="alert"> </p>`),
  J8 = U(`<div class="skeleton"></div>`),
  Y8 = U(`<p class="muted"> </p>`),
  X8 = U(`<span class="badge ok"> </span>`),
  Z8 = U(
    `<li class="svelte-5dmsi8"><input type="checkbox"/> <button type="button" class="name svelte-5dmsi8"><span class="svelte-5dmsi8"> </span> <span class="muted small figure svelte-5dmsi8"> </span></button> <!> <button type="button" class="ghost small"> </button> <button type="button" class="ghost small"> </button></li>`,
  ),
  Q8 = U(
    `<p class="muted small"> </p> <ul class="list svelte-5dmsi8"></ul> <button type="button"> </button>`,
    1,
  ),
  $8 = U(
    `<section class="records svelte-5dmsi8" aria-labelledby="records-title"><h2 id="records-title" class="svelte-5dmsi8"> </h2> <div class="setting"><label class="what" for="recording"><span class="label"> </span> <span class="muted small"> </span></label> <input id="recording" type="checkbox" class="switch" role="switch"/></div> <!> <!> <!></section>`,
  );
function ex(e, t) {
  j(t, !0);
  let n = P(null),
    r = P(``),
    i = P(!1),
    a = P(pn([])),
    o = P(pn({ kind: `list` }));
  async function s() {
    try {
      (F(n, await tf.metricsRecords(), !0),
        F(
          a,
          V(a).filter((e) => V(n)?.records.some((t) => t.name === e)),
          !0,
        ));
    } catch (e) {
      F(r, qd(e), !0);
    }
  }
  Oo(s);
  async function c(e) {
    (F(i, !0), F(r, ``));
    try {
      let t = await tf.setRecording(e);
      V(n) && (V(n).recording = t.recording);
    } catch (e) {
      F(r, qd(e), !0);
    } finally {
      F(i, !1);
    }
  }
  async function l(e) {
    F(r, ``);
    try {
      Vb(e, await tf.metricsRecord(e), `text/csv`);
    } catch (e) {
      F(r, qd(e), !0);
    }
  }
  async function u(e) {
    F(r, ``);
    try {
      (await tf.deleteMetricsRecord(e),
        V(o).kind !== `list` && F(o, { kind: `list` }, !0),
        await s());
    } catch (e) {
      F(r, qd(e), !0);
    }
  }
  function d(e, t) {
    F(
      a,
      t
        ? [...V(a).filter((t) => t !== e), e].slice(-2)
        : V(a).filter((t) => t !== e),
      !0,
    );
  }
  let f = (e) =>
    new Date(e * 1e3).toLocaleString(`en`, {
      month: `short`,
      day: `numeric`,
      hour: `2-digit`,
      minute: `2-digit`,
    });
  var p = $8(),
    m = I(p),
    h = R(m, !0),
    g = z(m, 2),
    _ = I(g),
    v = I(_),
    y = R(v, !0),
    b = R(z(v, 2), !0);
  A(_);
  var x = z(_, 2);
  (co(x), A(g));
  var S = z(g, 2),
    C = (e) => {
      var t = q8(),
        n = R(t);
      (B(
        (e) => G(n, `${e ?? ``} ${V(r) ?? ``}`),
        [() => Z(`metrics.records.failed`)],
      ),
        W(e, t));
    };
  K(S, (e) => {
    V(r) && e(C);
  });
  var w = z(S, 2),
    T = (e) => {
      K8(e, {
        get name() {
          return V(o).name;
        },
        onback: () => F(o, { kind: `list` }, !0),
        ondownload: l,
        ondelete: u,
      });
    },
    E = (e) => {
      P8(e, {
        get a() {
          return V(o).a;
        },
        get b() {
          return V(o).b;
        },
        onback: () => F(o, { kind: `list` }, !0),
      });
    },
    D = (e) => {
      var t = pa(),
        n = L(t),
        i = (e) => {
          var t = J8();
          (Xa(t, ``, {}, { height: `3rem` }), W(e, t));
        };
      (K(n, (e) => {
        V(r) || e(i);
      }),
        W(e, t));
    },
    ee = (e) => {
      var t = Y8(),
        r = R(t, !0);
      (B(
        (e) => G(r, e),
        [
          () =>
            V(n).recording
              ? Z(`metrics.records.none.on`)
              : Z(`metrics.records.none`),
        ],
      ),
        W(e, t));
    },
    O = (e) => {
      var t = Q8(),
        r = L(t),
        i = R(r, !0),
        s = z(r, 2);
      (q(
        s,
        21,
        () => V(n).records,
        (e) => e.name,
        (e, t) => {
          var n = Z8(),
            r = I(n);
          co(r);
          var i = z(r, 2),
            s = I(i),
            c = R(s, !0),
            p = R(z(s, 2));
          A(i);
          var m = z(i, 2),
            h = (e) => {
              var t = X8(),
                n = R(t, !0);
              (B((e) => G(n, e), [() => Z(`metrics.records.current`)]),
                W(e, t));
            };
          K(m, (e) => {
            V(t).current && e(h);
          });
          var g = z(m, 2),
            _ = R(g, !0),
            v = z(g, 2),
            y = R(v, !0);
          (A(n),
            B(
              (e, n, i, a, o, s, l) => {
                (uo(r, e),
                  Y(r, `aria-label`, n),
                  G(c, i),
                  G(p, `${V(t).name ?? ``}, ${a ?? ``}`),
                  G(_, o),
                  (v.disabled = V(t).current),
                  Y(v, `title`, s),
                  G(y, l));
              },
              [
                () => V(a).includes(V(t).name),
                () => Z(`metrics.records.tick`, { name: V(t).name }),
                () => f(V(t).modified),
                () => Ff(V(t).bytes),
                () => Z(`metrics.records.download`),
                () => (V(t).current ? Z(`metrics.records.current.help`) : ``),
                () => Z(`action.delete`),
              ],
            ),
            H(`change`, r, (e) => d(V(t).name, e.currentTarget.checked)),
            H(`click`, i, () => F(o, { kind: `open`, name: V(t).name }, !0)),
            H(`click`, g, () => l(V(t).name)),
            H(`click`, v, () => u(V(t).name)),
            W(e, n));
        },
      ),
        A(s));
      var c = z(s, 2),
        p = R(c, !0);
      (B(
        (e, t) => {
          (G(i, e), (c.disabled = V(a).length !== 2), G(p, t));
        },
        [
          () => Z(`metrics.records.tickTwo`),
          () => Z(`metrics.records.compare`),
        ],
      ),
        H(`click`, c, () =>
          F(o, { kind: `compare`, a: V(a)[0], b: V(a)[1] }, !0),
        ),
        W(e, t));
    };
  (K(w, (e) => {
    V(o).kind === `open`
      ? e(T)
      : V(o).kind === `compare`
        ? e(E, 1)
        : V(n) === null
          ? e(D, 2)
          : V(n).records.length === 0
            ? e(ee, 3)
            : e(O, -1);
  }),
    p8(z(w, 2), {}),
    A(p),
    B(
      (e, t, r) => {
        (G(h, e),
          G(y, t),
          G(b, r),
          uo(x, V(n)?.recording === !0),
          (x.disabled = !V(n) || V(i)));
      },
      [
        () => Z(`metrics.records.title`),
        () => Z(`metrics.records.recording`),
        () => Z(`metrics.records.recording.help`),
      ],
    ),
    H(`change`, x, (e) => c(e.currentTarget.checked)),
    W(e, p),
    M());
}
ea([`change`, `click`]);
var tx = U(
    `<dt class="svelte-ae7m8c"> </dt> <dd class="svelte-ae7m8c"> </dd>`,
    1,
  ),
  nx = U(
    `<dl class="summary figure svelte-ae7m8c"><dt class="svelte-ae7m8c"> </dt> <dd class="svelte-ae7m8c"> </dd> <dt class="svelte-ae7m8c"> </dt> <dd class="svelte-ae7m8c"> </dd> <dt class="svelte-ae7m8c"> </dt> <dd class="svelte-ae7m8c"> </dd> <dt class="svelte-ae7m8c"> </dt> <dd class="svelte-ae7m8c"> </dd> <dt class="svelte-ae7m8c"> </dt> <dd class="svelte-ae7m8c"> </dd> <dt class="svelte-ae7m8c"> </dt> <dd class="svelte-ae7m8c"> </dd> <dt class="svelte-ae7m8c"> </dt> <dd class="svelte-ae7m8c"> </dd> <!> <!> <!></dl>`,
  );
function rx(e, t) {
  j(t, !0);
  let n = Do(t, `nCtx`, 3, 0),
    r = N(() => t.done.cache_budget_mib > 0),
    i = N(() =>
      V(r) && t.done.tokens > 0 && typeof t.done.cache_rereads == `number`
        ? t.done.cache_rereads / t.done.tokens
        : null,
    ),
    a = N(() =>
      t.done.read_mib > 0 &&
      typeof t.done.flash_wait_s_tok == `number` &&
      t.done.flash_wait_s_tok >= 0
        ? t.done.flash_wait_s_tok * 1e3
        : null,
    );
  var o = nx(),
    s = I(o),
    c = R(s, !0),
    l = z(s, 2),
    u = R(l),
    d = z(l, 2),
    f = R(d, !0),
    p = z(d, 2),
    m = R(p, !0),
    h = z(p, 2),
    g = R(h, !0),
    _ = z(h, 2),
    v = R(_, !0),
    y = z(_, 2),
    b = R(y, !0),
    x = z(y, 2),
    S = R(x),
    C = z(x, 2),
    w = R(C, !0),
    T = z(C, 2),
    E = R(T, !0),
    D = z(T, 2),
    ee = R(D, !0),
    O = z(D, 2),
    k = R(O, !0),
    te = z(O, 2),
    ne = R(te, !0),
    re = z(te, 2),
    ie = R(re, !0),
    ae = z(re, 2),
    oe = (e) => {
      var n = tx(),
        r = L(n),
        i = R(r, !0),
        a = R(z(r, 2), !0);
      (B(
        (e, t) => {
          (G(i, e), G(a, t));
        },
        [
          () => Z(`done.cacheSize`),
          () =>
            Z(`done.cacheSize.value`, {
              held: If(t.done.cache_resident_mib),
              budget: If(t.done.cache_budget_mib),
            }),
        ],
      ),
        W(e, n));
    };
  K(ae, (e) => {
    V(r) && e(oe);
  });
  var se = z(ae, 2),
    ce = (e) => {
      var t = tx(),
        n = L(t),
        r = R(n, !0),
        a = R(z(n, 2), !0);
      (B(
        (e, t) => {
          (G(r, e), G(a, t));
        },
        [
          () => Z(`done.rereads`),
          () => Z(`done.rereads.value`, { n: Lf(V(i), 1) }),
        ],
      ),
        W(e, t));
    };
  K(se, (e) => {
    V(i) !== null && e(ce);
  });
  var le = z(se, 2),
    ue = (e) => {
      var t = tx(),
        n = L(t),
        r = R(n, !0),
        i = R(z(n, 2), !0);
      (B(
        (e, t) => {
          (G(r, e), G(i, t));
        },
        [
          () => Z(`figure.disk`),
          () => Z(`done.wait.value`, { ms: Lf(V(a), 0) }),
        ],
      ),
        W(e, t));
    };
  (K(le, (e) => {
    V(a) !== null && e(ue);
  }),
    A(o),
    B(
      (e, n, r, i, a, o, s, l, d, p, h, _, y, x) => {
        (G(c, e),
          G(u, `${t.done.tokens ?? ``}${n ?? ``}`),
          G(f, r),
          G(m, i),
          G(g, a),
          G(v, o),
          G(b, s),
          G(S, `${l ?? ``} s`),
          G(w, d),
          G(E, p),
          G(ee, h),
          G(k, _),
          G(ne, y),
          G(ie, x));
      },
      [
        () => Z(`done.tokens`),
        () => (t.done.cancelled ? ` (${Z(`done.stopped`)})` : ``),
        () => Z(`figure.speed`),
        () => Z(`figure.rate`, { rate: Lf(t.done.tok_s, 1) }),
        () => Z(`figure.prompt`),
        () =>
          Z(`figure.prompt.value`, {
            rate: Lf(t.done.prefill_tps, 1),
            n: Math.max(0, t.done.n_prompt),
            s: Lf(t.done.prefill_s, 1),
          }),
        () => Z(`done.first`),
        () => Lf(t.done.ttft_s, 2),
        () => Z(`figure.context`),
        () =>
          n() > 0
            ? Z(`figure.context.value`, {
                used: t.done.n_past.toLocaleString(`en`),
                total: n().toLocaleString(`en`),
              })
            : t.done.n_past.toLocaleString(`en`),
        () => Z(`figure.cache`),
        () =>
          t.done.cache_hit_pct < 0
            ? Z(`metrics.cache.none`)
            : Z(`figure.cache.value`, { n: Math.round(t.done.cache_hit_pct) }),
        () => Z(`done.read`),
        () => If(t.done.read_mib),
      ],
    ),
    W(e, o),
    M());
}
var ix = da(
    `<polyline fill="none" stroke="currentColor" stroke-width="1.5" vector-effect="non-scaling-stroke"></polyline>`,
  ),
  ax = da(
    `<svg preserveAspectRatio="none" role="img" class="svelte-pz5mwn"><title> </title><!></svg>`,
  );
function ox(e, t) {
  j(t, !0);
  let n = Do(t, `width`, 3, 160),
    r = Do(t, `height`, 3, 32),
    i = N(() => Ch(t.values, n(), r()));
  var a = ax(),
    o = I(a),
    s = R(o, !0),
    c = z(o),
    l = (e) => {
      var t = ix();
      (B(() => Y(t, `points`, V(i))), W(e, t));
    };
  (K(c, (e) => {
    V(i) && e(l);
  }),
    A(a),
    B(() => {
      (Y(a, `viewBox`, `0 0 ${n() ?? ``} ${r() ?? ``}`),
        Y(a, `aria-label`, t.label),
        G(s, t.label));
    }),
    W(e, a),
    M());
}
var sx = U(
    `<section class="card empty svelte-xmcyfn" aria-labelledby="metrics-empty"><h2 id="metrics-empty" class="svelte-xmcyfn"> </h2> <p class="muted svelte-xmcyfn"> </p></section>`,
  ),
  cx = U(`<meter min="0" max="1" class="svelte-xmcyfn"></meter>`),
  lx = U(`<meter min="0" max="100" class="svelte-xmcyfn"></meter>`),
  ux = U(`<p class="note muted temp figure svelte-xmcyfn"> </p>`),
  dx = U(
    `<div class="tiles svelte-xmcyfn"><section class="card tile svelte-xmcyfn" aria-labelledby="tile-speed"><h2 id="tile-speed" class="svelte-xmcyfn"> </h2> <p class="value figure svelte-xmcyfn"> <small class="svelte-xmcyfn"> </small></p> <!> <p class="note muted svelte-xmcyfn"> </p></section> <section class="card tile svelte-xmcyfn" aria-labelledby="tile-disk"><h2 id="tile-disk" class="svelte-xmcyfn"> </h2> <p class="value figure svelte-xmcyfn"> <small class="svelte-xmcyfn"> </small></p> <!> <p class="note muted svelte-xmcyfn"> </p></section> <section class="card tile svelte-xmcyfn" aria-labelledby="tile-mem"><h2 id="tile-mem" class="svelte-xmcyfn"> </h2> <p class="value figure svelte-xmcyfn"> </p> <!> <p class="note muted svelte-xmcyfn"> </p></section> <section class="card tile svelte-xmcyfn" aria-labelledby="tile-cache"><h2 id="tile-cache" class="svelte-xmcyfn"> </h2> <p class="value figure svelte-xmcyfn"> </p> <!> <p class="note muted svelte-xmcyfn"> </p></section></div> <!>`,
    1,
  ),
  fx = U(`<span></span>`),
  px = U(
    `<li class="svelte-xmcyfn"><span></span> <span class="figure muted"> </span></li>`,
  ),
  mx = U(
    `<section class="card block svelte-xmcyfn" aria-labelledby="split-title"><h2 id="split-title" class="svelte-xmcyfn"> </h2> <div class="bar svelte-xmcyfn" role="img"></div> <ul class="legend svelte-xmcyfn"></ul></section>`,
  ),
  hx = U(
    `<section class="card block svelte-xmcyfn" aria-labelledby="last-title"><h2 id="last-title" class="svelte-xmcyfn"> </h2> <!></section>`,
  ),
  gx = U(`<dt class="svelte-xmcyfn"> </dt><dd class="svelte-xmcyfn"> </dd>`, 1),
  _x = U(
    `<!> <!> <!> <details class="meaning svelte-xmcyfn"><summary> </summary> <dl class="svelte-xmcyfn"><dt class="svelte-xmcyfn"> </dt><dd class="svelte-xmcyfn"> </dd> <dt class="svelte-xmcyfn"> </dt><dd class="svelte-xmcyfn"> </dd> <dt class="svelte-xmcyfn"> </dt><dd class="svelte-xmcyfn"> </dd> <dt class="svelte-xmcyfn"> </dt><dd class="svelte-xmcyfn"> </dd> <dt class="svelte-xmcyfn"> </dt><dd class="svelte-xmcyfn"> </dd> <!></dl></details>`,
    1,
  );
function vx(e, t) {
  j(t, !0);
  let n = N(() => Q.metrics),
    r = N(() => V(n).last),
    i = N(() => Q.lastDone),
    a = N(() =>
      Q.plan?.available && !Q.plan.error
        ? J_(Q.plan.predicted, Q.plan.measured).predictedTokS
        : null,
    ),
    o = N(() =>
      V(r) && V(r).rss_mib > 0 && V(r).mem_available_mib > 0
        ? V(r).rss_mib / (V(r).rss_mib + V(r).mem_available_mib)
        : null,
    ),
    s = N(() => (V(i) ? c0(V(i)) : []));
  var c = _x(),
    l = L(c),
    u = (e) => {
      var t = sx(),
        n = I(t),
        r = R(n, !0),
        i = R(z(n, 2), !0);
      (A(t),
        B(
          (e, t) => {
            (G(r, e), G(i, t));
          },
          [
            () => Z(`metrics.empty`),
            () =>
              V(a) === null
                ? Z(`metrics.empty.help`)
                : Z(`metrics.empty.expected`, { rate: Lf(V(a), 1) }),
          ],
        ),
        W(e, t));
    },
    d = (e) => {
      var t = dx(),
        a = L(t),
        s = I(a),
        c = I(s),
        l = R(c, !0),
        u = z(c, 2),
        d = I(u),
        f = R(z(d), !0);
      A(u);
      var p = z(u, 2);
      {
        let e = N(() => Z(`metrics.speed.history`));
        ox(p, {
          get values() {
            return V(n).tokHistory;
          },
          get label() {
            return V(e);
          },
        });
      }
      var m = R(z(p, 2), !0);
      A(s);
      var h = z(s, 2),
        g = I(h),
        _ = R(g, !0),
        v = z(g, 2),
        y = I(v),
        b = R(z(y), !0);
      A(v);
      var x = z(v, 2);
      {
        let e = N(() => Z(`metrics.disk.history`));
        ox(x, {
          get values() {
            return V(n).readHistory;
          },
          get label() {
            return V(e);
          },
        });
      }
      var S = R(z(x, 2), !0);
      A(h);
      var C = z(h, 2),
        w = I(C),
        T = R(w, !0),
        E = z(w, 2),
        D = R(E, !0),
        ee = z(E, 2),
        O = (e) => {
          var t = cx();
          (B(
            (e) => {
              (lo(t, V(o)), Y(t, `aria-label`, e));
            },
            [() => Z(`metrics.memory`)],
          ),
            W(e, t));
        };
      K(ee, (e) => {
        V(o) !== null && e(O);
      });
      var k = R(z(ee, 2), !0);
      A(C);
      var te = z(C, 2),
        ne = I(te),
        re = R(ne, !0),
        ie = z(ne, 2),
        ae = R(ie, !0),
        oe = z(ie, 2),
        se = (e) => {
          var t = lx();
          (B(
            (e) => {
              (lo(t, V(r).cache_hit_pct), Y(t, `aria-label`, e));
            },
            [() => Z(`metrics.cache`)],
          ),
            W(e, t));
        };
      K(oe, (e) => {
        V(r) && V(r).cache_hit_pct >= 0 && e(se);
      });
      var ce = R(z(oe, 2), !0);
      (A(te), A(a));
      var le = z(a, 2),
        ue = (e) => {
          var t = ux(),
            n = R(t, !0);
          (B(
            (e) => G(n, e),
            [() => Z(`metrics.cpuTemp`, { temp: Lf(V(r).cpu_temp_c, 1) })],
          ),
            W(e, t));
        };
      (K(le, (e) => {
        V(r)?.cpu_temp_c !== void 0 && V(r).cpu_temp_c > 0 && e(ue);
      }),
        B(
          (e, t, n, r, i, a, o, s, c, u, p, h, g, v) => {
            (G(l, e),
              G(d, `${t ?? ``} `),
              G(f, n),
              G(m, r),
              G(_, i),
              G(y, `${a ?? ``} `),
              G(b, o),
              G(S, s),
              G(T, c),
              G(D, u),
              G(k, p),
              G(re, h),
              G(ae, g),
              G(ce, v));
          },
          [
            () => Z(`metrics.speed`),
            () => Lf(V(n).tokS, 1),
            () => Z(`unit.tokPerSec`),
            () =>
              V(i)
                ? Z(`metrics.speed.avg`, { rate: Lf(V(i).tok_s, 1) })
                : Z(`metrics.waiting`),
            () => Z(`metrics.disk`),
            () => Lf(V(n).readMibS === null ? null : Rf(V(n).readMibS), 2),
            () => Z(`unit.gbPerSec`),
            () =>
              V(n).flashWait === null
                ? Z(`metrics.waiting`)
                : Z(`metrics.disk.wait`, { pct: Vf(V(n).flashWait) }),
            () => Z(`metrics.memory`),
            () => (V(r) && V(r).rss_mib > 0 ? If(V(r).rss_mib) : `–`),
            () =>
              V(r)
                ? Z(`metrics.memory.free`, { free: If(V(r).mem_available_mib) })
                : Z(`metrics.waiting`),
            () => Z(`metrics.cache`),
            () =>
              V(r)
                ? V(r).cache_hit_pct < 0
                  ? Z(`metrics.cache.none`)
                  : `${Lf(V(r).cache_hit_pct, 0)}%`
                : `–`,
            () =>
              V(r) && V(r).cache_budget_mib > 0
                ? Z(`metrics.cache.budget`, { size: If(V(r).cache_budget_mib) })
                : Z(`metrics.waiting`),
          ],
        ),
        W(e, t));
    };
  K(l, (e) => {
    !V(r) && !V(i) ? e(u) : e(d, -1);
  });
  var f = z(l, 2),
    p = (e) => {
      var t = mx(),
        n = I(t),
        r = R(n, !0),
        i = z(n, 2);
      (q(
        i,
        21,
        () => V(s),
        (e) => e.key,
        (e, t) => {
          var n = fx();
          let r;
          (B(() => {
            (J(n, 1, `seg ${V(t).key ?? ``}`, `svelte-xmcyfn`),
              (r = Xa(n, ``, r, { width: `${V(t).pct ?? ``}%` })));
          }),
            W(e, n));
        },
      ),
        A(i));
      var a = z(i, 2);
      (q(
        a,
        21,
        () => V(s),
        (e) => e.key,
        (e, t) => {
          var n = px(),
            r = I(n),
            i = z(r),
            a = R(z(i));
          (A(n),
            B(
              (e) => {
                (J(r, 1, `swatch ${V(t).key ?? ``}`, `svelte-xmcyfn`),
                  G(i, `${e ?? ``} `),
                  G(a, `${V(t).pct ?? ``}%`));
              },
              [() => Z(`metrics.split.${V(t).key}`)],
            ),
            W(e, n));
        },
      ),
        A(a),
        A(t),
        B(
          (e, t) => {
            (G(r, e), Y(i, `aria-label`, t));
          },
          [
            () => Z(`metrics.split`),
            () =>
              V(s)
                .map((e) => `${Z(`metrics.split.${e.key}`)} ${e.pct}%`)
                .join(`, `),
          ],
        ),
        W(e, t));
    };
  K(f, (e) => {
    V(s).length && e(p);
  });
  var m = z(f, 2),
    h = (e) => {
      var t = hx(),
        n = I(t),
        r = R(n, !0),
        a = z(n, 2);
      {
        let e = N(() => Q.info?.model?.n_ctx ?? 0);
        rx(a, {
          get done() {
            return V(i);
          },
          get nCtx() {
            return V(e);
          },
        });
      }
      (A(t), B((e) => G(r, e), [() => Z(`metrics.last`)]), W(e, t));
    };
  K(m, (e) => {
    V(i) && e(h);
  });
  var g = z(m, 2),
    _ = I(g),
    v = R(_, !0),
    y = z(_, 2),
    b = I(y),
    x = R(b, !0),
    S = z(b),
    C = R(S, !0),
    w = z(S, 2),
    T = R(w, !0),
    E = z(w),
    D = R(E, !0),
    ee = z(E, 2),
    O = R(ee, !0),
    k = z(ee),
    te = R(k, !0),
    ne = z(k, 2),
    re = R(ne, !0),
    ie = z(ne),
    ae = R(ie, !0),
    oe = z(ie, 2),
    se = R(oe, !0),
    ce = z(oe),
    le = R(ce, !0);
  (q(
    z(ce, 2),
    16,
    () => [`compute`, `mgmt`, `other`],
    (e) => e,
    (e, t) => {
      var n = gx(),
        r = L(n),
        i = R(r, !0),
        a = R(z(r), !0);
      (B(
        (e, t) => {
          (G(i, e), G(a, t));
        },
        [() => Z(`metrics.split.${t}`), () => Z(`metrics.split.${t}.hint`)],
      ),
        W(e, n));
    },
  ),
    A(y),
    A(g),
    B(
      (e, t, n, r, i, a, o, s, c, l, u) => {
        (G(v, e),
          G(x, t),
          G(C, n),
          G(T, r),
          G(D, i),
          G(O, a),
          G(te, o),
          G(re, s),
          G(ae, c),
          G(se, l),
          G(le, u));
      },
      [
        () => Z(`metrics.meaning`),
        () => Z(`figure.speed`),
        () => Z(`figure.speed.hint`),
        () => Z(`figure.cache`),
        () => Z(`figure.cache.hint`),
        () => Z(`figure.disk`),
        () => Z(`figure.disk.hint`),
        () => Z(`done.cacheSize`),
        () => Z(`done.cacheSize.hint`),
        () => Z(`done.rereads`),
        () => Z(`done.rereads.hint`),
      ],
    ),
    W(e, c),
    M());
}
var yx = U(
    `<div class="empty-state card"><h2> </h2> <p> </p> <a class="button primary"> </a></div>`,
  ),
  bx = U(`<p class="banner info"> </p>`),
  xx = U(`<!> <!>`, 1),
  Sx = U(`<div><p class="muted lead svelte-tcfeid"> </p> <!> <!> <!></div>`);
function Cx(e, t) {
  (j(t, !1), Co());
  var n = Sx(),
    r = I(n),
    i = R(r, !0),
    a = z(r, 2),
    o = (e) => {
      var t = yx(),
        n = I(t),
        r = R(n, !0),
        i = z(n, 2),
        a = R(i, !0),
        o = z(i, 2),
        s = R(o, !0);
      (A(t),
        B(
          (e, t, n, i) => {
            (G(r, e), G(a, t), Y(o, `href`, n), G(s, i));
          },
          [
            () => Z(`metrics.noModel`),
            () => Z(`metrics.noModel.help`),
            () => Dm(`models`),
            () => Z(`nav.models`),
          ],
        ),
        W(e, t));
    },
    s = (e) => {
      var t = xx(),
        n = L(t),
        r = (e) => {
          var t = bx(),
            n = R(t, !0);
          (B((e) => G(n, e), [() => Z(`metrics.noStreaming`)]), W(e, t));
        };
      (K(n, (e) => {
        Q.info.model.streaming || e(r);
      }),
        vx(z(n, 2), {}),
        W(e, t));
    };
  K(a, (e) => {
    Q.info?.model ? e(s, -1) : e(o);
  });
  var c = z(a, 2);
  (ex(c, {}),
    Kb(z(c, 2), {}),
    A(n),
    B((e) => G(i, e), [() => Z(`metrics.lead`)]),
    W(e, n),
    M());
}
var wx = U(`<p class="banner error" role="alert"> </p>`),
  Tx = U(`<p class="empty muted svelte-r79lss"> </p>`),
  Ex = U(
    `<span class="small"> </span> <button type="button" class="danger small"> </button> <button type="button" class="small"> </button>`,
    1,
  ),
  Dx = U(
    `<button type="button" class="small"> </button> <button type="button" class="small danger"> </button>`,
    1,
  ),
  Ox = U(
    `<li class="setting"><div class="what"><span class="label"> </span> <span class="muted small mono svelte-r79lss"> </span> <span class="muted small"> </span></div> <div class="row"><!></div></li>`,
  ),
  kx = U(`<ul class="list svelte-r79lss"></ul>`),
  Ax = U(
    `<button type="button"> </button> <button type="submit" form="provider-form" class="primary"> </button>`,
    1,
  ),
  jx = U(`<p class="err-text small" role="alert"> </p>`),
  Mx = U(
    `<form id="provider-form"><div class="field-row"><label for="pv-name"> </label> <input id="pv-name" type="text" autocomplete="off"/></div> <div class="field-row"><label for="pv-url"> </label> <input id="pv-url" type="url" class="mono svelte-r79lss" autocomplete="off" spellcheck="false"/> <p class="hint"> </p></div> <div class="field-row"><label for="pv-models"> </label> <textarea id="pv-models" rows="3" class="mono svelte-r79lss" spellcheck="false"></textarea> <p class="hint"> </p></div> <div class="field-row"><label for="pv-key"> </label> <input id="pv-key" type="password" autocomplete="new-password"/> <p class="hint"> </p></div> <!></form>`,
  ),
  Nx = U(
    `<section class="section" aria-labelledby="providers-title"><div class="row head svelte-r79lss"><h2 id="providers-title" class="svelte-r79lss"> </h2> <span class="spacer"></span> <button type="button"><!> </button></div> <p class="muted small"> </p> <!> <!></section> <!>`,
    1,
  );
function Px(e, t) {
  j(t, !0);
  let n = P(null),
    r = P(!1),
    i = P(``),
    a = P(``),
    o = P(``),
    s = P(``),
    c = P(``),
    l = P(!1),
    u = P(``),
    d = P(``);
  function f(e) {
    (F(n, e, !0),
      F(i, e?.name ?? ``, !0),
      F(a, e?.base_url ?? ``, !0),
      F(
        o,
        (e?.models ?? []).join(`
`),
        !0,
      ),
      F(s, ``),
      F(c, ``),
      F(r, !0));
  }
  let p = N(() =>
      V(o)
        .split(/[\n,]/)
        .map((e) => e.trim())
        .filter(Boolean),
    ),
    m = N(
      () =>
        V(i).trim() !== `` &&
        /^https?:\/\/\S+$/.test(V(a).trim()) &&
        V(p).length > 0,
    );
  async function h(e) {
    if ((e.preventDefault(), !V(m))) return;
    (F(l, !0), F(c, ``));
    let t = { name: V(i).trim(), base_url: V(a).trim(), models: V(p) };
    V(s) && (t.api_key = V(s));
    try {
      (V(n) ? await Nf.updateProvider(V(n).id, t) : await Nf.createProvider(t),
        F(r, !1),
        await $.refreshProviders());
    } catch (e) {
      F(c, qd(e), !0);
    } finally {
      (F(l, !1), F(s, ``));
    }
  }
  async function g(e) {
    if (V(u) !== e.id) F(u, e.id, !0);
    else {
      F(u, ``);
      try {
        (await Nf.deleteProvider(e.id), await $.refreshProviders());
      } catch (e) {
        F(d, qd(e), !0);
      }
    }
  }
  var _ = Nx(),
    v = L(_),
    y = I(v),
    b = I(y),
    x = R(b, !0),
    S = z(b, 4),
    C = I(S);
  X(C, { name: `plus`, size: 16 });
  var w = z(C, 1, !0);
  (A(S), A(y));
  var T = z(y, 2),
    E = R(T, !0),
    D = z(T, 2),
    ee = (e) => {
      var t = wx(),
        n = R(t, !0);
      (B(() => G(n, V(d))), W(e, t));
    };
  K(D, (e) => {
    V(d) && e(ee);
  });
  var O = z(D, 2),
    k = (e) => {
      var t = Tx(),
        n = R(t, !0);
      (B((e) => G(n, e), [() => Z(`providers.none`)]), W(e, t));
    },
    te = (e) => {
      var t = kx();
      (q(
        t,
        21,
        () => $.providers,
        (e) => e.id,
        (e, t) => {
          var n = Ox(),
            r = I(n),
            i = I(r),
            a = R(i, !0),
            o = z(i, 2),
            s = R(o, !0),
            c = R(z(o, 2));
          A(r);
          var l = z(r, 2),
            d = I(l),
            p = (e) => {
              var n = Ex(),
                r = L(n),
                i = R(r, !0),
                a = z(r, 2),
                o = R(a, !0),
                s = z(a, 2),
                c = R(s, !0);
              (B(
                (e, t, n) => {
                  (G(i, e), G(o, t), G(c, n));
                },
                [
                  () => Z(`providers.remove.confirm`),
                  () => Z(`action.remove`),
                  () => Z(`action.keep`),
                ],
              ),
                H(`click`, a, () => g(V(t))),
                H(`click`, s, () => F(u, ``)),
                W(e, n));
            },
            m = (e) => {
              var n = Dx(),
                r = L(n),
                i = R(r, !0),
                a = z(r, 2),
                o = R(a, !0);
              (B(
                (e, t) => {
                  (G(i, e), G(o, t));
                },
                [() => Z(`action.edit`), () => Z(`action.remove`)],
              ),
                H(`click`, r, () => f(V(t))),
                H(`click`, a, () => g(V(t))),
                W(e, n));
            };
          (K(d, (e) => {
            V(u) === V(t).id ? e(p) : e(m, -1);
          }),
            A(l),
            A(n),
            B(
              (e, n) => {
                (G(a, V(t).name),
                  G(s, V(t).base_url),
                  G(c, `${e ?? ``}, ${n ?? ``}`));
              },
              [
                () => ad(`providers.models`, V(t).models.length),
                () =>
                  V(t).has_key ? Z(`providers.keySaved`) : Z(`providers.noKey`),
              ],
            ),
            W(e, n));
        },
      ),
        A(t),
        W(e, t));
    };
  (K(O, (e) => {
    $.providers.length === 0 ? e(k) : e(te, -1);
  }),
    A(v));
  var ne = z(v, 2);
  {
    let e = (e) => {
        var t = Ax(),
          n = L(t),
          i = R(n, !0),
          a = z(n, 2),
          o = R(a, !0);
        (B(
          (e, t) => {
            (G(i, e), (a.disabled = !V(m) || V(l)), G(o, t));
          },
          [() => Z(`action.cancel`), () => Z(`action.save`)],
        ),
          H(`click`, n, () => F(r, !1)),
          W(e, t));
      },
      t = N(() => (V(n) ? Z(`providers.edit`) : Z(`providers.add`)));
    I1(ne, {
      get title() {
        return V(t);
      },
      get open() {
        return V(r);
      },
      set open(e) {
        F(r, e, !0);
      },
      actions: e,
      children: (e, t) => {
        var r = Mx(),
          l = I(r),
          u = I(l),
          d = R(u, !0),
          f = z(u, 2);
        (co(f), A(l));
        var p = z(l, 2),
          m = I(p),
          g = R(m, !0),
          _ = z(m, 2);
        co(_);
        var v = R(z(_, 2), !0);
        A(p);
        var y = z(p, 2),
          b = I(y),
          x = R(b, !0),
          S = z(b, 2);
        Ir(S);
        var C = R(z(S, 2), !0);
        A(y);
        var w = z(y, 2),
          T = I(w),
          E = R(T, !0),
          D = z(T, 2);
        co(D);
        var ee = R(z(D, 2), !0);
        A(w);
        var O = z(w, 2),
          k = (e) => {
            var t = jx(),
              n = R(t, !0);
            (B(() => G(n, V(c))), W(e, t));
          };
        (K(O, (e) => {
          V(c) && e(k);
        }),
          A(r),
          B(
            (e, t, n, r, i, a, o, s, c) => {
              (G(d, e),
                G(g, t),
                Y(_, `placeholder`, n),
                G(v, r),
                G(x, i),
                G(C, a),
                G(E, o),
                Y(D, `placeholder`, s),
                G(ee, c));
            },
            [
              () => Z(`providers.name`),
              () => Z(`providers.url`),
              () => Z(`providers.url.example`),
              () => Z(`providers.url.help`),
              () => Z(`providers.modelNames`),
              () => Z(`providers.modelNames.help`),
              () => Z(`providers.key`),
              () => (V(n)?.has_key ? Z(`providers.key.keep`) : ``),
              () => Z(`providers.key.help`),
            ],
          ),
          $i(`submit`, r, h),
          ho(
            f,
            () => V(i),
            (e) => F(i, e),
          ),
          ho(
            _,
            () => V(a),
            (e) => F(a, e),
          ),
          ho(
            S,
            () => V(o),
            (e) => F(o, e),
          ),
          ho(
            D,
            () => V(s),
            (e) => F(s, e),
          ),
          W(e, r));
      },
      $$slots: { actions: !0, default: !0 },
    });
  }
  (B(
    (e, t, n) => {
      (G(x, e), G(w, t), G(E, n));
    },
    [
      () => Z(`providers.title`),
      () => Z(`providers.add`),
      () => Z(`providers.help`),
    ],
  ),
    H(`click`, S, () => f(null)),
    W(e, _),
    M());
}
ea([`click`]);
var Fx = U(`<span class="muted small" role="status"> </span>`),
  Ix = U(`<a class="small" target="_blank" rel="noopener noreferrer"> </a>`),
  Lx = U(`<button type="button" class="primary"> </button>`),
  Rx = U(`<button type="button" class="primary"><!> </button>`),
  zx = U(`<span class="muted small"> </span>`),
  Bx = U(`<p class="muted small"> </p>`),
  Vx = U(
    `<div class="setting"><div class="what"><span class="label"> </span> <!></div> <!></div> <!>`,
    1,
  ),
  Hx = U(`<p class="banner error" role="alert"> </p>`),
  Ux = U(
    `<section class="section" aria-labelledby="updates-title"><h2 id="updates-title"> </h2> <div class="setting"><div class="what"><span class="label"> </span> <!></div> <button type="button"><!> </button></div> <!> <!></section>`,
  );
function Wx(e, t) {
  j(t, !0);
  let n = P(null),
    r = P(!1),
    i = P(!1),
    a = P(``),
    o = P(``);
  async function s() {
    (F(r, !0), F(a, ``));
    try {
      F(n, await Nf.update(), !0);
    } catch (e) {
      F(
        a,
        e instanceof Jd && e.status === 404 ? Z(`updates.unavailable`) : qd(e),
        !0,
      );
    } finally {
      F(r, !1);
    }
  }
  async function c() {
    (F(i, !0), F(a, ``));
    try {
      let e = await Nf.downloadUpdate();
      F(o, e.path, !0);
    } catch (e) {
      F(a, qd(e), !0);
    } finally {
      F(i, !1);
    }
  }
  var l = Ux(),
    u = I(l),
    d = R(u, !0),
    f = z(u, 2),
    p = I(f),
    m = I(p),
    h = R(m, !0),
    g = z(m, 2),
    _ = (e) => {
      var t = Fx(),
        r = R(t, !0);
      (B(
        (e) => G(r, e),
        [
          () =>
            V(n).available
              ? Z(`updates.available`, { version: V(n).latest })
              : Z(`updates.latest`),
        ],
      ),
        W(e, t));
    };
  (K(g, (e) => {
    V(n) && e(_);
  }),
    A(p));
  var v = z(p, 2),
    y = I(v);
  X(y, { name: `refresh`, size: 16 });
  var b = z(y, 1, !0);
  (A(v), A(f));
  var x = z(f, 2),
    S = (e) => {
      var t = Vx(),
        r = L(t),
        a = I(r),
        s = I(a),
        l = R(s, !0),
        u = z(s, 2),
        d = (e) => {
          var t = Ix(),
            r = R(t, !0);
          (B(
            (e) => {
              (Y(t, `href`, V(n).notes), G(r, e));
            },
            [() => Z(`updates.notes`)],
          ),
            W(e, t));
        };
      (K(u, (e) => {
        V(n).notes && e(d);
      }),
        A(a));
      var f = z(a, 2),
        p = (e) => {
          var t = pa(),
            n = L(t),
            r = (e) => {
              var t = Lx(),
                n = R(t, !0);
              (B((e) => G(n, e), [() => Z(`updates.install`)]),
                H(`click`, t, () => _h.applyUpdate(V(o))),
                W(e, t));
            },
            a = (e) => {
              var t = Rx(),
                n = I(t);
              X(n, { name: `download`, size: 16 });
              var r = z(n, 1, !0);
              (A(t),
                B(
                  (e) => {
                    ((t.disabled = V(i)), G(r, e));
                  },
                  [
                    () =>
                      V(i) ? Z(`updates.downloading`) : Z(`updates.download`),
                  ],
                ),
                H(`click`, t, c),
                W(e, t));
            };
          (K(n, (e) => {
            V(o) ? e(r) : e(a, -1);
          }),
            W(e, t));
        },
        m = N(() => hh() && V(n).installer),
        h = (e) => {
          var t = zx(),
            n = R(t, !0);
          (B((e) => G(n, e), [() => Z(`updates.browser`)]), W(e, t));
        };
      (K(f, (e) => {
        V(m) ? e(p) : e(h, -1);
      }),
        A(r));
      var g = z(r, 2),
        _ = (e) => {
          var t = Bx(),
            n = R(t, !0);
          (B((e) => G(n, e), [() => Z(`updates.ready`)]), W(e, t));
        };
      (K(g, (e) => {
        V(o) && e(_);
      }),
        B((e) => G(l, e), [() => Z(`updates.new`, { version: V(n).latest })]),
        W(e, t));
    };
  K(x, (e) => {
    V(n)?.available && e(S);
  });
  var C = z(x, 2),
    w = (e) => {
      var t = Hx(),
        n = R(t);
      (B((e) => G(n, `${e ?? ``} ${V(a) ?? ``}`), [() => Z(`updates.failed`)]),
        W(e, t));
    };
  (K(C, (e) => {
    V(a) && e(w);
  }),
    A(l),
    B(
      (e, t, n) => {
        (G(d, e), G(h, t), (v.disabled = V(r)), G(b, n));
      },
      [
        () => Z(`updates.title`),
        () =>
          V(n)
            ? Z(`updates.current`, { version: V(n).current })
            : Z(`updates.check.help`),
        () => (V(r) ? Z(`updates.checking`) : Z(`updates.check`)),
      ],
    ),
    H(`click`, v, s),
    W(e, l),
    M());
}
ea([`click`]);
var Gx = U(
    `<button type="button" role="tab" class="svelte-15j4tnx"> </button>`,
  ),
  Kx = U(`<!> <!> <!>`, 1),
  qx = U(`<!> <!>`, 1),
  Jx = U(
    `<div class="page-col wide svelte-15j4tnx"><div class="page-head"><h1> </h1></div> <div class="layout svelte-15j4tnx"><div class="sub svelte-15j4tnx" role="tablist" aria-orientation="vertical"></div> <div class="panel svelte-15j4tnx" role="tabpanel"><!></div></div></div>`,
  );
function Yx(e, t) {
  j(t, !0);
  let n = [`general`, `providers`, `system`, `engine`, `metrics`],
    r = P(null),
    i = N(() =>
      Vh.target ? (n.includes(Vh.target) ? Vh.target : `engine`) : null,
    ),
    a = N(() => V(r) ?? V(i) ?? `general`),
    o = N(() => V(a));
  (pr(() => {
    (Vh.target, F(r, null));
  }),
    pr(() => {
      let e = Vh.target,
        t = e ? Q.params?.find((t) => t.key === e) : void 0;
      t && Fp(t) && location.replace(Am(`plan`, e));
    }));
  var s = Jx(),
    c = I(s),
    l = R(I(c), !0);
  A(c);
  var u = z(c, 2),
    d = I(u);
  (q(
    d,
    20,
    () => n,
    (e) => e,
    (e, t) => {
      var n = Gx(),
        i = R(n, !0);
      (B(
        (e) => {
          (Y(n, `id`, `tab-${t ?? ``}`),
            Y(n, `aria-selected`, V(o) === t),
            Y(n, `aria-controls`, `panel-${t ?? ``}`),
            G(i, e));
        },
        [() => Z(`settings.section.${t}`)],
      ),
        H(`click`, n, () => F(r, t, !0)),
        W(e, n));
    },
  ),
    A(d));
  var f = z(d, 2),
    p = I(f),
    m = (e) => {
      var t = Kx(),
        n = L(t),
        r = (e) => {
          Gg(e, {});
        };
      K(n, (e) => {
        kh.present && e(r);
      });
      var i = z(n, 2);
      tb(i, {});
      var a = z(i, 2),
        o = (e) => {
          $6(e, {});
        };
      (K(a, (e) => {
        kh.present && e(o);
      }),
        W(e, t));
    },
    h = (e) => {
      Px(e, {});
    },
    g = (e) => {
      var t = qx(),
        n = L(t);
      (Tb(n, {}), Wx(z(n, 2), {}), W(e, t));
    },
    _ = (e) => {
      Bb(e, {});
    },
    v = (e) => {
      Cx(e, {});
    };
  (K(p, (e) => {
    V(o) === `general`
      ? e(m)
      : V(o) === `providers`
        ? e(h, 1)
        : V(o) === `system`
          ? e(g, 2)
          : V(o) === `engine`
            ? e(_, 3)
            : e(v, -1);
  }),
    A(f),
    A(u),
    A(s),
    B(
      (e, t) => {
        (G(l, e),
          Y(d, `aria-label`, t),
          Y(f, `id`, `panel-${V(o) ?? ``}`),
          Y(f, `aria-labelledby`, `tab-${V(o) ?? ``}`));
      },
      [() => Z(`nav.settings`), () => Z(`nav.settings`)],
    ),
    W(e, s),
    M());
}
ea([`click`]);
function Xx(e, t, n = 2e4) {
  return [...e.filter((e) => t.at - e.at <= n && e.received <= t.received), t];
}
function Zx(e) {
  if (e.length < 2) return null;
  let t = e[0],
    n = e[e.length - 1],
    r = (n.at - t.at) / 1e3;
  return r < 1 ? null : Math.max(0, (n.received - t.received) / r);
}
function Qx(e, t) {
  let n = Zx(e),
    r = e[e.length - 1];
  return !n || !r || !(t > 0) ? null : Math.max(0, (t - r.received) / n);
}
function $x(e) {
  if (e < 60) return Z(`eta.underMinute`);
  let t = Math.round(e / 60);
  if (t < 60) return Z(`eta.min`, { min: t });
  let n = Math.floor(t / 60),
    r = t % 60;
  return r ? Z(`eta.hMin`, { h: n, min: r }) : Z(`eta.h`, { h: n });
}
var e5 = U(`<p class="banner error" role="alert"> </p>`),
  t5 = U(
    `<h1 class="title"> </h1> <!> <p class="muted small"> </p> <!> <div class="actions"><button type="button" class="primary"><!> </button> <button type="button"> </button></div>`,
    1,
  ),
  n5 = U(`<span class="muted"> </span>`),
  r5 = U(`<strong> </strong><!>`, 1),
  i5 = U(`<p class="muted small"> </p>`),
  a5 = U(
    `<h1 class="title"> </h1> <!> <p class="eta svelte-bzcrhg"><!></p> <p class="muted small"> </p> <!> <div class="actions"><button type="button"> </button></div>`,
    1,
  );
function o5(e, t) {
  j(t, !0);
  let n = P(pn([]));
  pr(() => {
    let e = t.dl?.received ?? 0;
    Hi(() => {
      e > 0 && F(n, Xx(V(n), { at: performance.now(), received: e }), !0);
    });
  });
  let r = N(() => t.dl?.total || t.chosen.bytes || 0),
    i = N(() => Qx(V(n), V(r))),
    a = N(() => Zx(V(n)));
  var o = pa(),
    s = L(o),
    c = (e) => {
      var n = t5(),
        i = L(n),
        a = R(i, !0),
        o = z(i, 2);
      {
        let e = N(() => t.chosen.received ?? 0),
          n = N(() => Z(`setup.paused`, { name: t.chosen.title }));
        E2(o, {
          get received() {
            return V(e);
          },
          get total() {
            return V(r);
          },
          get label() {
            return V(n);
          },
        });
      }
      var s = z(o, 2),
        c = R(s, !0),
        l = z(s, 2),
        u = (e) => {
          var n = e5(),
            r = R(n);
          (B(
            (e) => G(r, `${e ?? ``} ${t.dl.error ?? ``}`),
            [() => Z(`setup.downloadFailed`)],
          ),
            W(e, n));
        };
      K(l, (e) => {
        t.dl?.state === `error` && e(u);
      });
      var d = z(l, 2),
        f = I(d),
        p = I(f);
      X(p, { name: `download`, size: 16 });
      var m = z(p, 1, !0);
      A(f);
      var h = z(f, 2),
        g = R(h, !0);
      (A(d),
        B(
          (e, n, r, i) => {
            (G(a, e), G(c, n), (f.disabled = t.busy), G(m, r), G(g, i));
          },
          [
            () => Z(`setup.paused`, { name: t.chosen.title }),
            () => Z(`setup.paused.help`),
            () => Wf(t.chosen.received ?? 0, t.chosen.bytes),
            () => Z(`setup.repick`),
          ],
        ),
        H(`click`, f, function (...e) {
          t.onresume?.apply(this, e);
        }),
        H(`click`, h, function (...e) {
          t.onrepick?.apply(this, e);
        }),
        W(e, n));
    },
    l = (e) => {
      var n = a5(),
        o = L(n),
        s = R(o, !0),
        c = z(o, 2);
      {
        let e = N(() => t.dl?.received ?? t.chosen.received ?? 0),
          n = N(() => Z(`setup.downloading`, { name: t.chosen.title }));
        E2(c, {
          get received() {
            return V(e);
          },
          get total() {
            return V(r);
          },
          get label() {
            return V(n);
          },
        });
      }
      var l = z(c, 2),
        u = I(l),
        d = (e) => {
          var t = r5(),
            n = L(t),
            r = R(n, !0),
            o = z(n),
            s = (e) => {
              var t = n5(),
                n = R(t);
              (B(
                (e) => G(n, `, ${e ?? ``}`),
                [() => Z(`setup.speed`, { rate: Ff(V(a)) })],
              ),
                W(e, t));
            };
          (K(o, (e) => {
            V(a) && e(s);
          }),
            B((e) => G(r, e), [() => Z(`setup.left`, { time: $x(V(i)) })]),
            W(e, t));
        },
        f = (e) => {
          var t = n5(),
            n = R(t, !0);
          (B((e) => G(n, e), [() => Z(`setup.measuring`)]), W(e, t));
        };
      (K(u, (e) => {
        V(i) === null ? e(f, -1) : e(d);
      }),
        A(l));
      var p = z(l, 2),
        m = R(p, !0),
        h = z(p, 2),
        g = (e) => {
          var n = i5(),
            r = R(n, !0);
          (B(() => G(r, t.dl.error)), W(e, n));
        };
      K(h, (e) => {
        t.dl?.error && e(g);
      });
      var _ = z(h, 2),
        v = I(_),
        y = R(v, !0);
      (A(_),
        B(
          (e, t, n) => {
            (G(s, e), G(m, t), G(y, n));
          },
          [
            () => Z(`setup.downloading`, { name: t.chosen.title }),
            () => Z(`setup.download.keep`),
            () => Z(`action.pause`),
          ],
        ),
        H(`click`, v, function (...e) {
          t.onpause?.apply(this, e);
        }),
        W(e, n));
    };
  (K(s, (e) => {
    t.paused ? e(c) : e(l, -1);
  }),
    W(e, o),
    M());
}
ea([`click`]);
var s5 = U(`<p class="muted svelte-10ndozo" role="status"> </p>`),
  c5 = U(
    `<div class="actions"><button type="button" class="primary"><!> </button> <button type="button"> </button></div>`,
  ),
  l5 = U(`<p class="banner error svelte-10ndozo" role="alert"> </p>`),
  u5 = U(
    `<div class="gfx svelte-10ndozo"><h2 class="svelte-10ndozo"> </h2> <p class="svelte-10ndozo"> </p> <p class="muted small svelte-10ndozo"> </p> <!> <!></div>`,
  );
function d5(e, t) {
  j(t, !0);
  var n = u5(),
    r = I(n),
    i = R(r, !0),
    a = z(r, 2),
    o = R(a, !0),
    s = z(a, 2),
    c = R(s, !0),
    l = z(s, 2),
    u = (e) => {
      var n = pa(),
        r = L(n),
        i = (e) => {
          {
            let n = N(() => Z(`backends.installing`, { name: t.pack.title }));
            E2(e, {
              get received() {
                return t.progress.received;
              },
              get total() {
                return t.progress.total;
              },
              get label() {
                return V(n);
              },
            });
          }
        },
        a = (e) => {
          var n = s5(),
            r = R(n, !0);
          (B(
            (e) => G(r, e),
            [() => Z(`backends.installing`, { name: t.pack.title })],
          ),
            W(e, n));
        };
      (K(r, (e) => {
        t.progress && t.progress.total > 0 ? e(i) : e(a, -1);
      }),
        W(e, n));
    },
    d = (e) => {
      var n = c5(),
        r = I(n),
        i = I(r);
      X(i, { name: `download`, size: 16 });
      var a = z(i, 1, !0);
      A(r);
      var o = z(r, 2),
        s = R(o, !0);
      (A(n),
        B(
          (e, t) => {
            (G(a, e), G(s, t));
          },
          [
            () =>
              t.pack.size
                ? Z(`setup.graphics.install.size`, {
                    name: t.pack.title,
                    size: Ff(t.pack.size),
                  })
                : Z(`setup.graphics.install`, { name: t.pack.title }),
            () => Z(`setup.graphics.skip`),
          ],
        ),
        H(`click`, r, function (...e) {
          t.oninstall?.apply(this, e);
        }),
        H(`click`, o, function (...e) {
          t.onskip?.apply(this, e);
        }),
        W(e, n));
    };
  K(l, (e) => {
    t.installing ? e(u) : e(d, -1);
  });
  var f = z(l, 2),
    p = (e) => {
      var n = l5(),
        r = R(n);
      (B(
        (e) => G(r, `${e ?? ``} ${t.error ?? ``}`),
        [() => Z(`backends.installFailed`)],
      ),
        W(e, n));
    };
  (K(f, (e) => {
    t.error && e(p);
  }),
    A(n),
    B(
      (e, t, n) => {
        (G(i, e), G(o, t), G(c, n));
      },
      [
        () => Z(`setup.graphics.title`),
        () => Z(`setup.graphics.lead`, { name: t.pack.title }),
        () =>
          hh()
            ? Z(`setup.graphics.after.app`)
            : Z(`setup.graphics.after.browser`),
      ],
    ),
    W(e, n),
    M());
}
ea([`click`]);
var f5 = U(`<p class="svelte-102wv1x"> </p>`),
  p5 = U(`<span class="art svelte-102wv1x"><!></span>`),
  m5 = U(`<span class="sub figure svelte-102wv1x"> </span>`),
  h5 = U(
    `<li class="svelte-102wv1x"><div><!></div> <strong class="svelte-102wv1x"> </strong> <!></li>`,
  ),
  g5 = U(`<ul class="parts svelte-102wv1x"></ul>`),
  _5 = U(`<p class="muted small"> </p>`),
  v5 = U(
    `<h1 class="claim svelte-102wv1x"> </h1> <div class="lead svelte-102wv1x"><!> <p class="svelte-102wv1x"> </p> <p class="muted svelte-102wv1x"> </p></div> <!> <!> <!>`,
    1,
  );
function y5(e, t) {
  j(t, !0);
  let n = N(() => t.plan?.host?.holdable ?? 0),
    r = N(() =>
      (t.plan?.devices ?? [])
        .filter((e) => !e.cpu)
        .map((e) => e.description || e.name),
    ),
    i = (e) => Math.round(e / 1024),
    a = N(() => {
      if (!t.plan) return [];
      let e = t.plan,
        n = im(e),
        r = (e) =>
          e.device ? Number(e.device.cpu) : e.role === `memory` ? 2 : 3,
        i = (t) => {
          let n = t.device,
            r = e.host;
          if (n) {
            let e = n.cpu
              ? r?.cores
                ? Z(`setup.part.threads`, { n: r.cores })
                : ``
              : [
                  n.own_memory && n.memory_total > 0 ? Ff(n.memory_total) : ``,
                  am(n),
                ]
                  .filter(Boolean)
                  .join(`, `);
            return { ...t, name: n.description || n.name, sub: e };
          }
          return t.role === `memory`
            ? {
                ...t,
                name: Z(`setup.part.memory`),
                sub: r
                  ? Z(`setup.part.memory.sub`, {
                      total: Ff(r.memory_total),
                      free: Ff(r.holdable),
                    })
                  : ``,
              }
            : {
                ...t,
                name: Z(`machine.storage`),
                sub:
                  r && r.storage_mibs > 0
                    ? Z(`machine.storage.rate`, { rate: zf(r.storage_mibs) })
                    : ``,
              };
        };
      return [...n].sort((e, t) => r(e) - r(t)).map(i);
    });
  var o = v5(),
    s = L(o),
    c = R(s, !0),
    l = z(s, 2),
    u = I(l),
    d = (e) => {
      var n = f5(),
        r = R(n, !0);
      (B(() => G(r, t.plan.host.text)), W(e, n));
    };
  K(u, (e) => {
    t.plan?.host?.text && e(d);
  });
  var f = z(u, 2),
    p = R(f, !0),
    m = R(z(f, 2), !0);
  A(l);
  var h = z(l, 2),
    g = (e) => {
      var t = g5();
      (q(
        t,
        21,
        () => V(a),
        (e) => e.key,
        (e, t) => {
          var n = h5(),
            r = I(n);
          let i;
          var a = I(r),
            o = (e) => {
              var n = p5();
              (a1(I(n), {
                get picture() {
                  return V(t).picture;
                },
                get alt() {
                  return V(t).name;
                },
              }),
                A(n),
                W(e, n));
            };
          (K(a, (e) => {
            V(t).picture && e(o);
          }),
            A(r));
          var s = z(r, 2),
            c = R(s, !0),
            l = z(s, 2),
            u = (e) => {
              var n = m5(),
                r = R(n, !0);
              (B(() => G(r, V(t).sub)), W(e, n));
            };
          (K(l, (e) => {
            V(t).sub && e(u);
          }),
            A(n),
            B(() => {
              ((i = J(r, 1, `pic svelte-102wv1x`, null, i, {
                drawing: !!V(t).picture && !V(t).picture.credit,
              })),
                G(c, V(t).name));
            }),
            W(e, n));
        },
      ),
        A(t),
        W(e, t));
    },
    _ = (e) => {
      var n = _5(),
        a = R(n, !0);
      (B(
        (e) => G(a, e),
        [
          () =>
            [
              Z(`setup.memory`, { gb: i(t.host.ram_total_mib) }),
              Z(`setup.cores`, { n: t.host.cpu_threads }),
              ...V(r),
            ].join(`, `),
        ],
      ),
        W(e, n));
    };
  K(h, (e) => {
    V(a).length ? e(g) : t.host && e(_, 1);
  });
  var v = z(h, 2),
    y = (e) => {
      var n = _5(),
        r = R(n, !0);
      (B(() => G(r, t.gfxLine)), W(e, n));
    };
  (K(v, (e) => {
    t.gfxLine && e(y);
  }),
    qa(z(v, 2), () => t.children),
    B(
      (e, t, n) => {
        (G(c, e), G(p, t), G(m, n));
      },
      [
        () =>
          V(n) > 0
            ? Z(`setup.machine.title`, { size: Ff(V(n)) })
            : Z(`setup.machine.unknown`),
        () => Z(`setup.machine.streams`),
        () => Z(`setup.lead`),
      ],
    ),
    W(e, o),
    M());
}
var b5 = U(
    `<div class="single svelte-17iwcjr"><strong> </strong> <span class="muted small"> </span></div>`,
  ),
  x5 = U(
    `<p class="muted svelte-17iwcjr"><span class="spinner" aria-hidden="true"></span> </p>`,
  ),
  S5 = U(
    `<p class="verdict svelte-17iwcjr"> </p> <p class="muted small svelte-17iwcjr"> </p>`,
    1,
  ),
  C5 = U(`<p class="small svelte-17iwcjr"> </p>`),
  w5 = U(
    `<p> </p> <p> </p> <details><summary class="small"> </summary> <!> <p class="muted small svelte-17iwcjr"> </p></details>`,
    1,
  ),
  T5 = U(`<p class="banner error" role="alert"> </p>`),
  E5 = U(
    `<h1 class="title"> </h1> <p class="note svelte-17iwcjr"> </p> <div class="actions"><a class="button"><!> </a> <a class="button"><!> </a></div> <h2 class="sub-title svelte-17iwcjr"> </h2> <!> <div class="check svelte-17iwcjr" aria-live="polite"><!></div> <div class="actions"><button type="button" class="primary"><!> </button> <button type="button"> </button> <span class="muted small"> </span></div> <!>`,
    1,
  );
function D5(e, t) {
  j(t, !0);
  let n = N(() => Ay.checks[t.chosen.id]);
  var r = E5(),
    i = L(r),
    a = R(i, !0),
    o = z(i, 2),
    s = R(o, !0),
    c = z(o, 2),
    l = I(c),
    u = I(l);
  X(u, { name: `folder`, size: 16 });
  var d = z(u, 1, !0);
  A(l);
  var f = z(l, 2),
    p = I(f);
  X(p, { name: `search`, size: 16 });
  var m = z(p, 1, !0);
  (A(f), A(c));
  var h = z(c, 2),
    g = R(h, !0),
    _ = z(h, 2),
    v = (e) => {
      i2(e, {
        get entries() {
          return t.choices;
        },
        get selected() {
          return t.chosen.id;
        },
        get onPick() {
          return t.onpick;
        },
        compact: !0,
      });
    },
    y = (e) => {
      var n = b5(),
        r = I(n),
        i = R(r, !0),
        a = R(z(r, 2), !0);
      (A(n),
        B(
          (e) => {
            (G(i, t.chosen.title), G(a, e));
          },
          [() => Ff(t.chosen.bytes)],
        ),
        W(e, n));
    };
  K(_, (e) => {
    t.choices.length ? e(v) : e(y, -1);
  });
  var b = z(_, 2),
    x = I(b),
    S = (e) => {
      var n = x5(),
        r = z(I(n), 1, !0);
      (A(n),
        B(
          (e) => G(r, e),
          [() => Z(`setup.check.pending`, { name: t.chosen.title })],
        ),
        W(e, n));
    },
    C = (e) => {
      var r = S5(),
        i = L(r),
        a = R(i, !0),
        o = R(z(i, 2), !0);
      (B(
        (e) => {
          (G(a, e), G(o, V(n).why));
        },
        [() => Z(`setup.check.failed`, { name: t.chosen.title })],
      ),
        W(e, r));
    },
    w = (e) => {
      let r = N(() => V(n).check.verdict);
      var i = w5(),
        a = L(i),
        o = R(a),
        s = z(a, 2);
      let c;
      var l = R(s, !0),
        u = z(s, 2),
        d = I(u),
        f = R(d, !0),
        p = z(d, 2),
        m = (e) => {
          var t = C5(),
            n = R(t, !0);
          (B(() => G(n, V(r).headline)), W(e, t));
        };
      K(p, (e) => {
        V(r).headline && e(m);
      });
      var h = R(z(p, 2), !0);
      (A(u),
        B(
          (e, n, i) => {
            (J(a, 1, `verdict ${e ?? ``}`, `svelte-17iwcjr`),
              G(o, `${t.chosen.title ?? ``}: ${n ?? ``}`),
              (c = J(s, 1, `small svelte-17iwcjr`, null, c, {
                muted: V(r).downloadable,
                bad: !V(r).downloadable,
              })),
              G(l, V(r).disk),
              G(f, i),
              G(h, V(r).memory));
          },
          [() => yy(V(n)), () => by(V(n).check), () => Z(`setup.check.how`)],
        ),
        W(e, i));
    };
  (K(x, (e) => {
    !V(n) || V(n).state === `pending`
      ? e(S)
      : V(n).state === `failed`
        ? e(C, 1)
        : e(w, -1);
  }),
    A(b));
  var T = z(b, 2),
    E = I(T),
    D = I(E);
  X(D, { name: `download`, size: 16 });
  var ee = z(D, 1, !0);
  A(E);
  var O = z(E, 2),
    k = R(O, !0),
    te = R(z(O, 2), !0);
  A(T);
  var ne = z(T, 2),
    re = (e) => {
      var n = T5(),
        r = R(n);
      (B(
        (e) => G(r, `${e ?? ``} ${t.dl.error ?? ``}`),
        [() => Z(`setup.downloadFailed`)],
      ),
        W(e, n));
    };
  (K(ne, (e) => {
    t.dl?.state === `error` && e(re);
  }),
    B(
      (e, t, n, r, i, o, c, u, p, h, _) => {
        (G(a, e),
          G(s, t),
          Y(l, `href`, n),
          G(d, r),
          Y(f, `href`, i),
          G(m, o),
          G(g, c),
          (E.disabled = u),
          G(ee, p),
          G(k, h),
          G(te, _));
      },
      [
        () => Z(`setup.pick.title`),
        () => Z(`setup.pick.any`),
        () => Am(`models`, `add-folder`),
        () => Z(`setup.other.have`),
        () => Dm(`models`),
        () => Z(`setup.other.find`),
        () => Z(`setup.pick.suggested`),
        () => t.busy || !xy(V(n)),
        () =>
          t.chosen.partial
            ? Wf(t.chosen.received ?? 0, t.chosen.bytes)
            : Z(`setup.download.size`, { size: Ff(t.chosen.bytes) }),
        () => Z(`setup.back`),
        () => Z(`setup.download.help`),
      ],
    ),
    H(`click`, E, function (...e) {
      t.ondownload?.apply(this, e);
    }),
    H(`click`, O, function (...e) {
      t.onback?.apply(this, e);
    }),
    W(e, r),
    M());
}
ea([`click`]);
var O5 = U(
    `<p class="banner error" role="alert"> </p> <div class="actions"><button type="button" class="primary"> </button></div>`,
    1,
  ),
  k5 = U(
    `<p class="banner info" role="status"> </p> <div class="actions"><button type="button" class="primary"> </button></div>`,
    1,
  ),
  A5 = U(`<span class="skeleton line"></span>`),
  j5 = U(`<h1 class="title"> </h1> <p class="muted"> </p> <!>`, 1);
function M5(e, t) {
  j(t, !0);
  var n = j5(),
    r = L(n),
    i = R(r, !0),
    a = z(r, 2),
    o = R(a, !0),
    s = z(a, 2),
    c = (e) => {
      var n = O5(),
        r = L(n),
        i = R(r, !0),
        a = z(r, 2),
        o = I(a),
        s = R(o, !0);
      (A(a),
        B(
          (e) => {
            (G(i, t.error), G(s, e));
          },
          [() => Z(`action.retry`)],
        ),
        H(`click`, o, function (...e) {
          t.onretry?.apply(this, e);
        }),
        W(e, n));
    },
    l = (e) => {
      var n = k5(),
        r = L(n),
        i = R(r, !0),
        a = z(r, 2),
        o = I(a),
        s = R(o, !0);
      (A(a),
        B(
          (e, t) => {
            (G(i, e), G(s, t));
          },
          [() => Z(`status.stopped.load`), () => Z(`setup.startAgain`)],
        ),
        H(`click`, o, function (...e) {
          t.onstartAgain?.apply(this, e);
        }),
        W(e, n));
    },
    u = (e) => {
      W(e, A5());
    };
  (K(s, (e) => {
    t.error ? e(c) : t.stopped ? e(l, 1) : e(u, -1);
  }),
    B(
      (e, t) => {
        (G(i, e), G(o, t));
      },
      [
        () => Z(`setup.starting`, { name: t.title }),
        () => Z(`setup.starting.help`),
      ],
    ),
    W(e, n),
    M());
}
ea([`click`]);
var N5 = U(`<li><span class="figure"> </span> <!></li>`),
  P5 = U(
    `<div class="actions"><button type="button" class="primary"> </button> <a class="button"> </a></div>`,
  ),
  F5 = U(
    `<p class="banner error" role="alert"> <button type="button" class="small"> </button></p>`,
  ),
  I5 = U(
    `<span class="skeleton line"></span><span class="skeleton line"></span>`,
    1,
  ),
  L5 = U(`<p> <a> </a></p>`),
  R5 = U(`<p class="banner error" role="alert"> </p>`),
  z5 = U(`<a> </a> <a> </a>`, 1),
  B5 = U(
    `<div class="page-col setup svelte-1hvzpe3"><header class="top svelte-1hvzpe3"><span class="who svelte-1hvzpe3"><!> <strong> </strong></span> <ol class="steps svelte-1hvzpe3"></ol></header> <section class="body svelte-1hvzpe3" aria-live="polite"><!> <!></section> <p class="aside small svelte-1hvzpe3"><!> <a> </a></p></div>`,
  );
function V5(e, t) {
  j(t, !0);
  let n = N(() => l4.data),
    r = N(() => l4.error),
    i = () => l4.refresh(),
    a = P(``),
    o = P(!1),
    s = P(``),
    c = P(null);
  async function l(e) {
    try {
      F(c, await Nf.backends(e), !0);
    } catch {
      F(c, null);
    }
  }
  Oo(() => {
    let e = l4.follow();
    l(!0);
    let t = Q.subscribe((e) => {
      if (e.event !== `backend` || !V(p)) return;
      let t = ib(e.data);
      t && (!t.id || t.id === V(p)) && F(m, t, !0);
    });
    return () => {
      (e(), t());
    };
  });
  let u = N(() => (V(c) ? rb(V(c)) : null)),
    d = P(!1);
  pr(() => {
    V(u)?.kind === `offer` && F(d, !0);
  });
  let f = P(!1),
    p = P(``),
    m = P(null),
    h = P(``),
    g = P(!1),
    _ = N(() => V(d) && !V(f) && !V(g) && V(u)?.kind === `offer`);
  async function v(e) {
    (F(p, e, !0), F(m, null), F(h, ``));
    try {
      (await Nf.installBackend(e),
        F(g, !0),
        hh() && (await _h.restartServer()),
        await l(!1));
    } catch (e) {
      F(h, qd(e), !0);
    } finally {
      F(p, ``);
    }
  }
  let y = N(() => Q.info?.host ?? null),
    b = N(() => (V(y)?.ram_total_mib ?? 0) * 1024 * 1024),
    x = N(() => (Q.plan && Q.plan.available ? Q.plan : null)),
    S = N(() => (V(n) ? kp(V(n).catalog, V(b)) : null)),
    C = N(
      () =>
        V(n)?.catalog.find((e) => Q.downloads[e.id]?.state === `running`) ??
        V(n)?.catalog.find((e) => e.partial) ??
        null,
    ),
    w = N(() => V(n)?.catalog.find((e) => e.id === V(a)) ?? V(C) ?? V(S)),
    T = N(() =>
      V(n)
        ? Tp(V(n), V(n).local, Q.downloads, Q.info?.model?.path ?? null)
        : [],
    ),
    E = N(() => (V(w) ? V(T).find((e) => e.entry?.id === V(w).id) : void 0)),
    D = N(() => (V(w) ? Q.downloads[V(w).id] : void 0)),
    ee = N(() => Ap(V(n)?.catalog ?? []));
  pr(() => {
    let e = V(oe) === 1 ? V(w)?.id : void 0;
    e && Hi(() => Ay.want([], e));
  });
  let O = N(() => Q.info?.state === `loading` || Q.info?.state === `planning`),
    k = P(!1);
  pr(() => {
    V(k) && F(ie, !0);
  });
  let te = N(() => !!V(w)?.partial && V(E)?.state !== `downloading`),
    ne = N(() =>
      V(O) || V(E)?.state === `on_disk` || V(E)?.state === `loaded`
        ? 3
        : V(E)?.state === `downloading` || (V(te) && !V(k))
          ? 2
          : 1,
    ),
    re = [`setup.step.machine`, `setup.step.model`, `setup.step.download`],
    ie = P(!1),
    ae = N(() => (V(_) || (!V(ie) && V(ne) === 1) ? 1 : V(ne) === 1 ? 2 : 3)),
    oe = N(() => V(ne));
  async function se() {
    if (V(w)) {
      (F(o, !0), F(s, ``));
      try {
        (await tf.download(V(w).id), await i());
      } catch (e) {
        F(s, qd(e), !0);
      } finally {
        F(o, !1);
      }
    }
  }
  let ce = P(!1);
  async function le() {
    let e = V(E)?.local?.path;
    if (e && !V(ce)) {
      (F(ce, !0), F(o, !0), F(s, ``));
      try {
        await tf.load(e);
      } catch (e) {
        if (Kd(e)) return;
        (F(ce, !1), F(s, qd(e), !0));
      } finally {
        F(o, !1);
      }
    }
  }
  let ue = N(() => V(ce) && !V(o) && !V(O) && Q.stopped === `load`);
  function de() {
    (Q.dismissStopped(), F(s, ``), F(ce, !1), le());
  }
  (pr(() => {
    V(oe) !== 3 ||
      V(O) ||
      V(E)?.state !== `on_disk` ||
      V(s) ||
      Q.stopped ||
      le();
  }),
    pr(() => {
      V(ce) && Q.ready && ($.newConversation(), (location.hash = Dm(`chat`)));
    }));
  let fe = N(() =>
      V(r) || V(h) || V(s) || V(D)?.state === `error`
        ? `alert`
        : V(p) || V(O) || V(D)?.state === `running`
          ? `load`
          : Q.ready
            ? `idle`
            : `sleep`,
    ),
    pe = N(() =>
      V(u)
        ? V(u).kind === `ready`
          ? V(u).cards.length
            ? Z(`setup.graphics.using`, { names: V(u).cards.join(`, `) })
            : Z(`setup.graphics.cpu`)
          : V(u).kind === `installed`
            ? V(g) && !hh()
              ? Z(`setup.graphics.restart`, { name: V(u).pack.title })
              : Z(`setup.graphics.installed`, { name: V(u).pack.title })
            : V(u).kind === `unchecked`
              ? Z(`setup.graphics.unknown`)
              : ``
        : ``,
    );
  var me = B5(),
    he = I(me),
    ge = I(he),
    _e = I(ge);
  hp(_e, {
    get mood() {
      return V(fe);
    },
    size: 40,
  });
  var ve = R(z(_e, 2), !0);
  A(ge);
  var ye = z(ge, 2);
  (q(
    ye,
    22,
    () => re,
    (e) => e,
    (e, t, n) => {
      var r = N5();
      let i;
      var a = I(r),
        o = R(a, !0),
        s = z(a),
        c = z(s),
        l = (e) => {
          X(e, { name: `check`, size: 14 });
        };
      (K(c, (e) => {
        V(ae) > V(n) + 1 && e(l);
      }),
        A(r),
        B(
          (e) => {
            (Y(r, `aria-current`, V(ae) === V(n) + 1 ? `step` : void 0),
              (i = J(r, 1, `svelte-1hvzpe3`, null, i, {
                done: V(ae) > V(n) + 1,
                now: V(ae) === V(n) + 1,
              })),
              G(o, V(n) + 1),
              G(s, ` ${e ?? ``}`));
          },
          [() => Z(t)],
        ),
        W(e, r));
    },
  ),
    A(ye),
    A(he));
  var be = z(he, 2),
    xe = I(be),
    Se = (e) => {
      {
        let t = N(() => (V(_) ? `` : V(pe)));
        y5(e, {
          get plan() {
            return V(x);
          },
          get host() {
            return V(y);
          },
          get gfxLine() {
            return V(t);
          },
          children: (e, t) => {
            var n = pa(),
              r = L(n),
              i = (e) => {
                let t = N(() => V(u).pack);
                {
                  let n = N(() => !!V(p));
                  d5(e, {
                    get pack() {
                      return V(t);
                    },
                    get installing() {
                      return V(n);
                    },
                    get progress() {
                      return V(m);
                    },
                    get error() {
                      return V(h);
                    },
                    oninstall: () => v(V(t).id),
                    onskip: () => F(f, !0),
                  });
                }
              },
              a = (e) => {
                var t = P5(),
                  n = I(t),
                  r = R(n, !0),
                  i = z(n, 2),
                  a = R(i, !0);
                (A(t),
                  B(
                    (e, t, n) => {
                      (G(r, e), Y(i, `href`, t), G(a, n));
                    },
                    [
                      () => Z(`setup.machine.choose`),
                      () => Am(`models`, `add-folder`),
                      () => Z(`setup.machine.have`),
                    ],
                  ),
                  H(`click`, n, () => F(ie, !0)),
                  W(e, t));
              };
            (K(r, (e) => {
              V(_) && V(u)?.kind === `offer` ? e(i) : e(a, -1);
            }),
              W(e, n));
          },
          $$slots: { default: !0 },
        });
      }
    },
    Ce = (e) => {
      var t = F5(),
        n = I(t),
        a = z(n),
        o = R(a, !0);
      (A(t),
        B(
          (e, t) => {
            (G(n, `${e ?? ``} ${V(r) ?? ``} `), G(o, t));
          },
          [() => Z(`setup.modelsFailed`), () => Z(`action.retry`)],
        ),
        H(`click`, a, i),
        W(e, t));
    },
    we = (e) => {
      var t = I5();
      (De(), W(e, t));
    },
    Te = (e) => {
      var t = L5(),
        n = I(t),
        r = z(n),
        i = R(r, !0);
      (A(t),
        B(
          (e, t, a) => {
            (G(n, `${e ?? ``} `), Y(r, `href`, t), G(i, a));
          },
          [
            () => Z(`setup.noCatalog`),
            () => Dm(`models`),
            () => Z(`nav.models`),
          ],
        ),
        W(e, t));
    },
    Ee = (e) => {
      D5(e, {
        get chosen() {
          return V(w);
        },
        get choices() {
          return V(ee);
        },
        get busy() {
          return V(o);
        },
        get dl() {
          return V(D);
        },
        onpick: (e) => F(a, e, !0),
        ondownload: () => {
          (F(k, !1), se());
        },
        onback: () => F(ie, !1),
      });
    },
    Oe = (e) => {
      let t = N(() => V(w));
      o5(e, {
        get chosen() {
          return V(t);
        },
        get dl() {
          return V(D);
        },
        get paused() {
          return V(te);
        },
        get busy() {
          return V(o);
        },
        onresume: se,
        onpause: () => tf.cancelDownload(V(t).id).then(i),
        onrepick: () => F(k, !0),
      });
    },
    ke = (e) => {
      M5(e, {
        get title() {
          return V(w).title;
        },
        get error() {
          return V(s);
        },
        get stopped() {
          return V(ue);
        },
        onretry: () => {
          (F(s, ``), le());
        },
        onstartAgain: de,
      });
    };
  K(xe, (e) => {
    V(ae) === 1
      ? e(Se)
      : V(r)
        ? e(Ce, 1)
        : V(n)
          ? V(w)
            ? V(oe) === 1
              ? e(Ee, 4)
              : V(oe) === 2
                ? e(Oe, 5)
                : e(ke, -1)
            : e(Te, 3)
          : e(we, 2);
  });
  var Ae = z(xe, 2),
    je = (e) => {
      var t = R5(),
        n = R(t, !0);
      (B(() => G(n, V(s))), W(e, t));
    };
  (K(Ae, (e) => {
    V(s) && V(oe) !== 3 && e(je);
  }),
    A(be));
  var Me = z(be, 2),
    Ne = I(Me),
    Pe = (e) => {
      var t = z5(),
        n = L(t),
        r = R(n, !0),
        i = z(n, 2),
        a = R(i, !0);
      (B(
        (e, t, o, s) => {
          (Y(n, `href`, e), G(r, t), Y(i, `href`, o), G(a, s));
        },
        [
          () => Am(`models`, `add-folder`),
          () => Z(`setup.have`),
          () => Dm(`models`),
          () => Z(`setup.more`),
        ],
      ),
        W(e, t));
    };
  K(Ne, (e) => {
    (V(ae) !== 3 && V(w)) || e(Pe);
  });
  var Fe = z(Ne, 2),
    Ie = R(Fe, !0);
  (A(Me),
    A(me),
    B(
      (e, t, n, r) => {
        (G(ve, e), Y(ye, `aria-label`, t), Y(Fe, `href`, n), G(Ie, r));
      },
      [
        () => Z(`setup.title`),
        () => Z(`setup.steps`),
        () => Dm(`chat`),
        () => Z(`setup.skip`),
      ],
    ),
    W(e, me),
    M());
}
ea([`click`]);
var H5 = U(
    `<p class="banner error" role="alert"> <button type="button" class="small"> </button></p>`,
  ),
  U5 = U(`<p class="banner error" role="alert"> </p>`),
  W5 = U(`<span class="skeleton row-skel svelte-1jolfm4"></span>`),
  G5 = U(`<div class="list svelte-1jolfm4"></div>`),
  K5 = U(
    `<div class="empty-state card svelte-1jolfm4"><!> <h2> </h2> <p> </p> <button type="button" class="primary"> </button></div>`,
  ),
  q5 = U(`<input class="search svelte-1jolfm4" type="search"/>`),
  J5 = U(
    `<button type="button" class="small danger"> </button> <button type="button" class="small"> </button>`,
    1,
  ),
  Y5 = U(
    `<button type="button" class="small"> </button> <button type="button" class="small danger"> </button>`,
    1,
  ),
  X5 = U(`<div class="row"><!></div>`),
  Z5 = U(`<button type="button" class="small ghost"> </button>`),
  Q5 = U(
    `<li><div class="what svelte-1jolfm4"><div class="row"><strong> </strong> <span> </span></div> <p class="muted small svelte-1jolfm4"> </p> <code class="small"> </code></div> <div class="side svelte-1jolfm4"><label class="row small"><input type="checkbox" class="switch" role="switch"/> <span> </span></label> <!></div></li>`,
  ),
  $5 = U(`<!> <ul class="list sheet svelte-1jolfm4"></ul>`, 1),
  e7 = U(`<button type="submit" form="skill-form" class="primary"> </button>`),
  t7 = U(`<button type="button"> </button> <!>`, 1),
  n7 = U(`<p class="err-text small" role="alert"> </p>`),
  r7 = U(
    `<form id="skill-form"><fieldset class="svelte-1jolfm4"><div class="field-row"><label for="sk-name"> </label> <input id="sk-name" type="text" class="mono svelte-1jolfm4" autocomplete="off" spellcheck="false"/> <p> </p></div> <div class="field-row"><label for="sk-desc"> </label> <input id="sk-desc" type="text"/> <p class="hint"> </p></div> <div class="field-row"><label for="sk-body"> </label> <textarea id="sk-body" rows="12" class="mono svelte-1jolfm4"></textarea> <p class="hint"> </p></div></fieldset> <!></form>`,
  ),
  i7 = U(
    `<div class="page-col"><div class="page-head"><h1> </h1> <button type="button" class="primary"><!> </button> <p> </p></div> <!> <!> <!></div> <!>`,
    1,
  );
function a7(e, t) {
  j(t, !0);
  let n = P(null),
    r = P(``),
    i = P(``),
    a = P(!1),
    o = P(null),
    s = P(``),
    c = P(``),
    l = P(``),
    u = P(``),
    d = P(!1),
    f = P(``),
    p = P(``),
    m = /^[a-z0-9]+(-[a-z0-9]+)*$/;
  async function h() {
    try {
      (F(n, await Nf.skills(), !0), F(r, ``));
    } catch (e) {
      F(
        r,
        e instanceof Jd && e.status === 404 ? Z(`skills.unavailable`) : qd(e),
        !0,
      );
    }
  }
  Oo(h);
  function g(e) {
    (F(o, e, !0),
      F(s, e?.name ?? ``, !0),
      F(c, e?.description ?? ``, !0),
      F(l, e?.body ?? ``, !0),
      F(u, ``),
      F(a, !0));
  }
  let _ = N(() => m.test(V(s))),
    v = N(() => V(_) && V(c).trim() !== `` && V(l).trim() !== ``);
  async function y(e) {
    if ((e.preventDefault(), !V(v))) return;
    (F(d, !0), F(u, ``));
    let t = { name: V(s), description: V(c).trim(), body: V(l) };
    try {
      (V(o) ? await Nf.updateSkill(V(o).name, t) : await Nf.createSkill(t),
        F(a, !1),
        await h());
    } catch (e) {
      F(u, qd(e), !0);
    } finally {
      F(d, !1);
    }
  }
  async function b(e, t) {
    (F(i, ``),
      F(
        n,
        (V(n) ?? []).map((n) => (n.name === e.name ? { ...n, enabled: t } : n)),
        !0,
      ));
    try {
      await Nf.enableSkill(e.name, t);
    } catch (e) {
      (F(i, qd(e), !0), await h());
    }
  }
  async function x(e) {
    if (V(f) !== e.name) F(f, e.name, !0);
    else {
      F(f, ``);
      try {
        (await Nf.deleteSkill(e.name), await h());
      } catch (e) {
        F(i, qd(e), !0);
      }
    }
  }
  let S = N(() =>
      (V(n) ?? []).filter((e) => {
        let t = V(p).trim().toLowerCase();
        return (
          !t ||
          e.name.includes(t) ||
          e.description.toLowerCase().includes(t) ||
          (e.title ?? ``).toLowerCase().includes(t)
        );
      }),
    ),
    C = { bundled: ``, user: `info`, workspace: `ok` };
  var w = i7(),
    T = L(w),
    E = I(T),
    D = I(E),
    ee = R(D, !0),
    O = z(D, 2),
    k = I(O);
  X(k, { name: `plus`, size: 16 });
  var te = z(k, 1, !0);
  A(O);
  var ne = R(z(O, 2), !0);
  A(E);
  var re = z(E, 2),
    ie = (e) => {
      var t = H5(),
        n = I(t),
        i = z(n),
        a = R(i, !0);
      (A(t),
        B(
          (e) => {
            (G(n, `${V(r) ?? ``} `), G(a, e));
          },
          [() => Z(`action.retry`)],
        ),
        H(`click`, i, h),
        W(e, t));
    };
  K(re, (e) => {
    V(r) && e(ie);
  });
  var ae = z(re, 2),
    oe = (e) => {
      var t = U5(),
        n = R(t, !0);
      (B(() => G(n, V(i))), W(e, t));
    };
  K(ae, (e) => {
    V(i) && e(oe);
  });
  var se = z(ae, 2),
    ce = (e) => {
      var t = G5();
      (q(
        t,
        20,
        () => [0, 1, 2],
        (e) => e,
        (e, t) => {
          W(e, W5());
        },
      ),
        A(t),
        W(e, t));
    },
    le = (e) => {
      var t = K5(),
        n = I(t);
      X(n, { name: `spark`, size: 28 });
      var r = z(n, 2),
        i = R(r, !0),
        a = z(r, 2),
        o = R(a, !0),
        s = z(a, 2),
        c = R(s, !0);
      (A(t),
        B(
          (e, t, n) => {
            (G(i, e), G(o, t), G(c, n));
          },
          [
            () => Z(`skills.none`),
            () => Z(`skills.none.help`),
            () => Z(`skills.new`),
          ],
        ),
        H(`click`, s, () => g(null)),
        W(e, t));
    },
    ue = (e) => {
      var t = $5(),
        r = L(t),
        i = (e) => {
          var t = q5();
          (co(t),
            B(
              (e, n) => {
                (Y(t, `placeholder`, e), Y(t, `aria-label`, n));
              },
              [() => Z(`skills.search`), () => Z(`skills.search`)],
            ),
            ho(
              t,
              () => V(p),
              (e) => F(p, e),
            ),
            W(e, t));
        };
      K(r, (e) => {
        V(n).length > 6 && e(i);
      });
      var a = z(r, 2);
      (q(
        a,
        21,
        () => V(S),
        (e) => e.name,
        (e, t) => {
          var n = Q5();
          let r;
          var i = I(n),
            a = I(i),
            o = I(a),
            s = R(o, !0),
            c = z(o, 2),
            l = R(c, !0);
          A(a);
          var u = z(a, 2),
            d = R(u, !0),
            p = R(z(u, 2), !0);
          A(i);
          var m = z(i, 2),
            h = I(m),
            _ = I(h);
          co(_);
          var v = R(z(_, 2), !0);
          A(h);
          var y = z(h, 2),
            S = (e) => {
              var n = X5(),
                r = I(n),
                i = (e) => {
                  var n = J5(),
                    r = L(n),
                    i = R(r, !0),
                    a = z(r, 2),
                    o = R(a, !0);
                  (B(
                    (e, t) => {
                      (G(i, e), G(o, t));
                    },
                    [() => Z(`action.delete`), () => Z(`action.keep`)],
                  ),
                    H(`click`, r, () => x(V(t))),
                    H(`click`, a, () => F(f, ``)),
                    W(e, n));
                },
                a = (e) => {
                  var n = Y5(),
                    r = L(n),
                    i = R(r, !0),
                    a = z(r, 2),
                    o = R(a, !0);
                  (B(
                    (e, t) => {
                      (G(i, e), G(o, t));
                    },
                    [() => Z(`action.edit`), () => Z(`action.delete`)],
                  ),
                    H(`click`, r, () => g(V(t))),
                    H(`click`, a, () => x(V(t))),
                    W(e, n));
                };
              (K(r, (e) => {
                V(f) === V(t).name ? e(i) : e(a, -1);
              }),
                A(n),
                W(e, n));
            },
            w = (e) => {
              var n = Z5(),
                r = R(n, !0);
              (B((e) => G(r, e), [() => Z(`skills.view`)]),
                H(`click`, n, () => g(V(t))),
                W(e, n));
            };
          (K(y, (e) => {
            V(t).source === `user` ? e(S) : e(w, -1);
          }),
            A(m),
            A(n),
            B(
              (e, i) => {
                ((r = J(n, 1, `skill svelte-1jolfm4`, null, r, {
                  off: !V(t).enabled,
                })),
                  G(s, V(t).title || V(t).name),
                  J(
                    c,
                    1,
                    `badge ${C[V(t).source] ?? `` ?? ``}`,
                    `svelte-1jolfm4`,
                  ),
                  G(l, e),
                  G(d, V(t).description),
                  G(p, V(t).name),
                  uo(_, V(t).enabled),
                  G(v, i));
              },
              [
                () => Z(`skills.source.${V(t).source}`),
                () => (V(t).enabled ? Z(`skills.on`) : Z(`skills.off`)),
              ],
            ),
            H(`change`, _, (e) => b(V(t), e.currentTarget.checked)),
            W(e, n));
        },
      ),
        A(a),
        W(e, t));
    };
  (K(se, (e) => {
    V(n) === null && !V(r)
      ? e(ce)
      : V(n) && V(n).length === 0
        ? e(le, 1)
        : V(n) && e(ue, 2);
  }),
    A(T));
  var de = z(T, 2);
  {
    let e = (e) => {
        var t = t7(),
          n = L(t),
          r = R(n, !0),
          i = z(n, 2),
          s = (e) => {
            var t = e7(),
              n = R(t, !0);
            (B(
              (e) => {
                ((t.disabled = !V(v) || V(d)), G(n, e));
              },
              [() => Z(`action.save`)],
            ),
              W(e, t));
          };
        (K(i, (e) => {
          (V(o) && V(o).source !== `user`) || e(s);
        }),
          B(
            (e) => G(r, e),
            [
              () =>
                V(o) && V(o).source !== `user`
                  ? Z(`action.close`)
                  : Z(`action.cancel`),
            ],
          ),
          H(`click`, n, () => F(a, !1)),
          W(e, t));
      },
      t = N(() =>
        V(o)
          ? V(o).source === `user`
            ? Z(`skills.edit`)
            : V(o).title || V(o).name
          : Z(`skills.new`),
      );
    I1(de, {
      wide: !0,
      get title() {
        return V(t);
      },
      get open() {
        return V(a);
      },
      set open(e) {
        F(a, e, !0);
      },
      actions: e,
      children: (e, t) => {
        var n = r7(),
          r = I(n),
          i = I(r),
          a = I(i),
          d = R(a, !0),
          f = z(a, 2);
        co(f);
        var p = z(f, 2);
        let m;
        var h = R(p, !0);
        A(i);
        var g = z(i, 2),
          v = I(g),
          b = R(v, !0),
          x = z(v, 2);
        co(x);
        var S = R(z(x, 2), !0);
        A(g);
        var C = z(g, 2),
          w = I(C),
          T = R(w, !0),
          E = z(w, 2);
        Ir(E);
        var D = R(z(E, 2), !0);
        (A(C), A(r));
        var ee = z(r, 2),
          O = (e) => {
            var t = n7(),
              n = R(t, !0);
            (B(() => G(n, V(u))), W(e, t));
          };
        (K(ee, (e) => {
          V(u) && e(O);
        }),
          A(n),
          B(
            (e, t, n, i, a, c, l) => {
              ((r.disabled = !!V(o) && V(o).source !== `user`),
                G(d, e),
                Y(f, `placeholder`, t),
                (m = J(p, 1, `hint`, null, m, {
                  "err-text": V(s) !== `` && !V(_),
                })),
                G(h, n),
                G(b, i),
                G(S, a),
                G(T, c),
                G(D, l));
            },
            [
              () => Z(`skills.name`),
              () => Z(`skills.name.example`),
              () => Z(`skills.name.help`),
              () => Z(`skills.description`),
              () => Z(`skills.description.help`),
              () => Z(`skills.instructions`),
              () => Z(`skills.instructions.help`),
            ],
          ),
          $i(`submit`, n, y),
          ho(
            f,
            () => V(s),
            (e) => F(s, e),
          ),
          ho(
            x,
            () => V(c),
            (e) => F(c, e),
          ),
          ho(
            E,
            () => V(l),
            (e) => F(l, e),
          ),
          W(e, n));
      },
      $$slots: { actions: !0, default: !0 },
    });
  }
  (B(
    (e, t, n) => {
      (G(ee, e), G(te, t), G(ne, n));
    },
    [() => Z(`nav.skills`), () => Z(`skills.new`), () => Z(`skills.lead`)],
  ),
    H(`click`, O, () => g(null)),
    W(e, w),
    M());
}
ea([`click`, `change`]);
function o7(e, t = `long`) {
  let n = new Intl.DateTimeFormat(e, { weekday: t, timeZone: `UTC` });
  return Array.from({ length: 7 }, (e, t) =>
    n.format(new Date(Date.UTC(2023, 0, 1 + t))),
  );
}
var s7 = [1, 2, 3, 4, 5, 6, 0];
function c7(e, t) {
  try {
    return new Intl.ListFormat(t, {
      style: `long`,
      type: `conjunction`,
    }).format(e);
  } catch {
    return e.join(`, `);
  }
}
function l7(e, t) {
  if (e % 1440 == 0) {
    let n = e / 1440;
    return t(n === 1 ? `schedule.every.day.one` : `schedule.every.day.other`, {
      n,
    });
  }
  if (e % 60 == 0) {
    let n = e / 60;
    return t(
      n === 1 ? `schedule.every.hour.one` : `schedule.every.hour.other`,
      { n },
    );
  }
  return t(
    e === 1 ? `schedule.every.minute.one` : `schedule.every.minute.other`,
    { n: e },
  );
}
function u7(e, t, n) {
  switch (e.kind) {
    case `once`: {
      let r = Af(e.at ?? ``);
      return Number.isNaN(r)
        ? t(`schedule.once.unset`)
        : t(`schedule.once`, {
            when: new Intl.DateTimeFormat(n, {
              dateStyle: `medium`,
              timeStyle: `short`,
            }).format(new Date(r)),
          });
    }
    case `interval`:
      return e.every_minutes && e.every_minutes > 0
        ? l7(e.every_minutes, t)
        : t(`schedule.interval.unset`);
    case `daily`:
      return t(`schedule.daily`, { time: e.at || `00:00` });
    case `weekly`: {
      let r = [...new Set(e.weekdays ?? [])].filter((e) => e >= 0 && e <= 6);
      if (r.length === 0) return t(`schedule.weekly.unset`);
      let i = e.at || `00:00`;
      if (r.length === 7) return t(`schedule.daily`, { time: i });
      let a = new Set(r);
      if (r.length === 5 && [1, 2, 3, 4, 5].every((e) => a.has(e)))
        return t(`schedule.weekdays`, { time: i });
      if (r.length === 2 && a.has(0) && a.has(6))
        return t(`schedule.weekends`, { time: i });
      let o = o7(n);
      return t(`schedule.weekly`, {
        days: c7(
          s7.filter((e) => a.has(e)).map((e) => o[e]),
          n,
        ),
        time: i,
      });
    }
    default:
      return String(e.kind);
  }
}
var d7 = /^([01]\d|2[0-3]):[0-5]\d$/;
function f7(e) {
  switch (e.kind) {
    case `once`:
      return Number.isNaN(Af(e.at ?? ``)) ? `schedule.problem.when` : ``;
    case `interval`:
      return !e.every_minutes ||
        e.every_minutes < 1 ||
        !Number.isInteger(e.every_minutes)
        ? `schedule.problem.every`
        : ``;
    case `daily`:
      return d7.test(e.at ?? ``) ? `` : `schedule.problem.time`;
    case `weekly`:
      return d7.test(e.at ?? ``)
        ? (e.weekdays ?? []).length === 0
          ? `schedule.problem.days`
          : ``
        : `schedule.problem.time`;
    default:
      return `schedule.problem.kind`;
  }
}
function p7(e, t, n) {
  let r = Af(e);
  if (Number.isNaN(r)) return ``;
  let i = r - t,
    a = Math.abs(i),
    o = new Intl.RelativeTimeFormat(n, { numeric: `auto`, style: `short` }),
    s = 6e4,
    c = 60 * s,
    l = 24 * c;
  return a < s
    ? o.format(Math.round(i / 1e3), `second`)
    : a < c
      ? o.format(Math.round(i / s), `minute`)
      : a < l
        ? o.format(Math.round(i / c), `hour`)
        : a < 7 * l
          ? o.format(Math.round(i / l), `day`)
          : new Intl.DateTimeFormat(n, {
              dateStyle: `medium`,
              timeStyle: `short`,
            }).format(new Date(r));
}
var m7 = U(
    `<p class="banner error" role="alert"> <button type="button" class="small"> </button></p>`,
  ),
  h7 = U(`<p class="banner error" role="alert"> </p>`),
  g7 = U(`<span class="skeleton row-skel svelte-1eiifug"></span>`),
  _7 = U(`<div class="list svelte-1eiifug"></div>`),
  v7 = U(
    `<div class="empty-state card svelte-1eiifug"><!> <h2> </h2> <p> </p> <button type="button" class="primary"> </button></div>`,
  ),
  y7 = U(`<span class="badge"><!> </span>`),
  b7 = U(`<span> </span>`),
  x7 = U(`<a> </a>`),
  S7 = U(`<span> </span> <!>`, 1),
  C7 = U(`<p class="small warn-line svelte-1eiifug"><!> </p>`),
  w7 = U(
    `<button type="button" class="small danger"> </button> <button type="button" class="small"> </button>`,
    1,
  ),
  T7 = U(
    `<button type="button" class="small"> </button> <button type="button" class="small ghost icon"><!></button>`,
    1,
  ),
  E7 = U(
    `<li><div class="what svelte-1eiifug"><div class="row wrap svelte-1eiifug"><strong> </strong> <!> <span> </span></div> <p class="sched svelte-1eiifug"> </p> <p class="muted small figure when svelte-1eiifug"><!> <!></p> <!></div> <div class="side svelte-1eiifug"><label class="row small"><input type="checkbox" class="switch" role="switch"/> <span> </span></label> <div class="row"><button type="button" class="small"><!> </button> <!></div></div></li>`,
  ),
  D7 = U(`<ul class="list sheet svelte-1eiifug"></ul>`),
  O7 = U(
    `<button type="button"> </button> <button type="submit" form="task-form" class="primary"> </button>`,
    1,
  ),
  k7 = U(
    `<div class="field-row"><label for="tk-once"> </label> <input id="tk-once" type="datetime-local"/></div>`,
  ),
  A7 = U(
    `<div class="field-row"><label for="tk-every"> </label> <div class="row"><input id="tk-every" type="number" min="1" step="1" class="num svelte-1eiifug"/> <select><option> </option><option> </option><option> </option></select></div></div>`,
  ),
  j7 = U(`<button type="button" class="svelte-1eiifug"> </button>`),
  M7 = U(
    `<div class="field-row"><span class="label"> </span> <div class="days svelte-1eiifug" role="group"></div></div>`,
  ),
  N7 = U(
    `<!> <div class="field-row"><label for="tk-at"> </label> <input id="tk-at" type="time" class="time svelte-1eiifug"/></div>`,
    1,
  ),
  P7 = U(`<option> </option>`),
  F7 = U(`<p class="err-text small" role="alert"> </p>`),
  I7 = U(
    `<form id="task-form"><div class="field-row"><label for="tk-title"> </label> <input id="tk-title" type="text"/></div> <div class="field-row"><label for="tk-prompt"> </label> <textarea id="tk-prompt" rows="5"></textarea></div> <div class="field-row"><span class="label"> </span> <!></div> <!> <p> </p> <div class="grid svelte-1eiifug"><div class="field-row"><label for="tk-ws"> </label> <select id="tk-ws"><option> </option><!></select></div> <div class="field-row"><label for="tk-mode"> </label> <select id="tk-mode"></select></div> <div class="field-row"><label for="tk-route"> </label> <select id="tk-route"></select></div></div> <p class="hint muted small svelte-1eiifug"> </p> <!></form>`,
  ),
  L7 = U(
    `<div class="page-col"><div class="page-head"><h1> </h1> <button type="button" class="primary"><!> </button> <p> </p></div> <!> <!> <!></div> <!>`,
    1,
  );
function R7(e, t) {
  j(t, !0);
  let n = P(null),
    r = P(``),
    i = P(``),
    a = P(pn({})),
    o = P(``),
    s = N(() => Math.floor(Uh.now / 3e4) * 3e4),
    c = P(!1),
    l = P(null),
    u = P(``),
    d = P(``),
    f = P(`daily`),
    p = P(`09:00`),
    m = P(``),
    h = P(60),
    g = P(`hours`),
    _ = P(pn([1, 2, 3, 4, 5])),
    v = P(``),
    y = P(`read_only`),
    b = P(`local`),
    x = P(!0),
    S = P(``),
    C = P(!1),
    w = { minutes: 1, hours: 60, days: 1440 },
    T = {
      running: `tasks.outcome.running`,
      done: `tasks.outcome.done`,
      error: `tasks.outcome.error`,
      stopped: `tasks.outcome.stopped`,
    },
    E = (e) => (T[e] ? Z(T[e]) : e);
  async function D() {
    try {
      (F(n, await Nf.tasks(), !0), F(r, ``));
    } catch (e) {
      F(
        r,
        e instanceof Jd && e.status === 404 ? Z(`tasks.unavailable`) : qd(e),
        !0,
      );
    }
  }
  Oo(
    () => (
      D(),
      Q.on(`task`, Sf, (e) => {
        if (!V(n)) return;
        let t = V(n).findIndex((t) => t.id === e.id);
        F(
          n,
          t < 0 ? [...V(n), e] : V(n).map((t) => (t.id === e.id ? e : t)),
          !0,
        );
      })
    ),
  );
  function ee(e) {
    (F(l, e, !0), F(u, e?.title ?? ``, !0), F(d, e?.prompt ?? ``, !0));
    let t = e?.schedule;
    (F(f, t?.kind ?? `daily`, !0),
      F(
        p,
        t && (t.kind === `daily` || t.kind === `weekly`)
          ? (t.at ?? `09:00`)
          : `09:00`,
        !0,
      ),
      F(m, t?.kind === `once` && t.at ? t.at.slice(0, 16) : ``, !0));
    let n = t?.every_minutes ?? 60;
    (F(g, n % 1440 == 0 ? `days` : n % 60 == 0 ? `hours` : `minutes`, !0),
      F(h, n / w[V(g)]),
      F(_, t?.weekdays?.length ? [...t.weekdays] : [1, 2, 3, 4, 5], !0),
      F(v, e?.workspace ?? ``, !0),
      F(y, (e?.mode ?? `read_only`) || `read_only`, !0),
      F(b, e?.route ?? `local`, !0),
      F(x, e?.enabled ?? !0, !0),
      F(S, ``),
      F(c, !0));
  }
  let O = N(() =>
      V(f) === `once`
        ? { kind: V(f), at: V(m) }
        : V(f) === `interval`
          ? { kind: V(f), every_minutes: Math.round(Number(V(h)) * w[V(g)]) }
          : V(f) === `daily`
            ? { kind: V(f), at: V(p) }
            : { kind: V(f), at: V(p), weekdays: [...V(_)].sort() },
    ),
    k = N(() => f7(V(O))),
    te = N(() => V(u).trim() !== `` && V(d).trim() !== `` && V(k) === ``);
  async function ne(e) {
    if ((e.preventDefault(), !V(te))) return;
    (F(C, !0), F(S, ``));
    let t = {
      title: V(u).trim(),
      prompt: V(d).trim(),
      workspace: V(v) || null,
      mode: V(y),
      route: V(b),
      schedule: V(O),
      enabled: V(x),
    };
    try {
      (V(l) ? await Nf.updateTask(V(l).id, t) : await Nf.createTask(t),
        F(c, !1),
        await D());
    } catch (e) {
      F(S, qd(e), !0);
    } finally {
      F(C, !1);
    }
  }
  async function re(e) {
    (F(a, { ...V(a), [e.id]: !0 }, !0), F(i, ``));
    try {
      (await Nf.runTask(e.id), await D());
    } catch (e) {
      F(i, qd(e), !0);
    } finally {
      F(a, { ...V(a), [e.id]: !1 }, !0);
    }
  }
  async function ie(e, t) {
    let { id: r, last_run: a, next_run: o, ...s } = e;
    F(
      n,
      (V(n) ?? []).map((n) => (n.id === e.id ? { ...n, enabled: t } : n)),
      !0,
    );
    try {
      await Nf.updateTask(e.id, { ...s, enabled: t });
    } catch (e) {
      (F(i, qd(e), !0), await D());
    }
  }
  async function ae(e) {
    if (V(o) !== e.id) F(o, e.id, !0);
    else {
      F(o, ``);
      try {
        (await Nf.deleteTask(e.id), await D());
      } catch (e) {
        F(i, qd(e), !0);
      }
    }
  }
  function oe(e) {
    F(_, V(_).includes(e) ? V(_).filter((t) => t !== e) : [...V(_), e], !0);
  }
  let se = N(() => o7(`en`, `short`)),
    ce = (e) => $.workspaces.find((t) => t.id === e)?.name ?? ``,
    le = N(() => [
      { value: `local`, label: Z(`route.local`) },
      ...$.providers.flatMap((e) =>
        e.models.map((t) => ({
          value: `${e.id}/${t}`,
          label: `${t} (${e.name})`,
        })),
      ),
    ]);
  var ue = L7(),
    de = L(ue),
    fe = I(de),
    pe = I(fe),
    me = R(pe, !0),
    he = z(pe, 2),
    ge = I(he);
  X(ge, { name: `plus`, size: 16 });
  var _e = z(ge, 1, !0);
  A(he);
  var ve = R(z(he, 2), !0);
  A(fe);
  var ye = z(fe, 2),
    be = (e) => {
      var t = m7(),
        n = I(t),
        i = z(n),
        a = R(i, !0);
      (A(t),
        B(
          (e) => {
            (G(n, `${V(r) ?? ``} `), G(a, e));
          },
          [() => Z(`action.retry`)],
        ),
        H(`click`, i, D),
        W(e, t));
    };
  K(ye, (e) => {
    V(r) && e(be);
  });
  var xe = z(ye, 2),
    Se = (e) => {
      var t = h7(),
        n = R(t, !0);
      (B(() => G(n, V(i))), W(e, t));
    };
  K(xe, (e) => {
    V(i) && e(Se);
  });
  var Ce = z(xe, 2),
    we = (e) => {
      var t = _7();
      (q(
        t,
        20,
        () => [0, 1],
        (e) => e,
        (e, t) => {
          W(e, g7());
        },
      ),
        A(t),
        W(e, t));
    },
    Te = (e) => {
      var t = v7(),
        n = I(t);
      X(n, { name: `clock`, size: 28 });
      var r = z(n, 2),
        i = R(r, !0),
        a = z(r, 2),
        o = R(a, !0),
        s = z(a, 2),
        c = R(s, !0);
      (A(t),
        B(
          (e, t, n) => {
            (G(i, e), G(o, t), G(c, n));
          },
          [
            () => Z(`tasks.none`),
            () => Z(`tasks.none.help`),
            () => Z(`tasks.new`),
          ],
        ),
        H(`click`, s, () => ee(null)),
        W(e, t));
    },
    Ee = (e) => {
      var t = D7();
      (q(
        t,
        21,
        () => V(n),
        (e) => e.id,
        (e, t) => {
          var n = E7();
          let r;
          var i = I(n),
            c = I(i),
            l = I(c),
            u = R(l, !0),
            d = z(l, 2),
            f = (e) => {
              var n = y7(),
                r = I(n);
              X(r, { name: `folder`, size: 12 });
              var i = z(r, 1, !0);
              (A(n), B((e) => G(i, e), [() => ce(V(t).workspace)]), W(e, n));
            },
            p = N(() => V(t).workspace && ce(V(t).workspace));
          K(d, (e) => {
            V(p) && e(f);
          });
          var m = z(d, 2),
            h = R(m, !0);
          A(c);
          var g = z(c, 2),
            _ = R(g, !0),
            v = z(g, 2),
            y = I(v),
            b = (e) => {
              var n = b7(),
                r = R(n, !0);
              (B(
                (e) => G(r, e),
                [
                  () =>
                    Z(`tasks.next`, { when: p7(V(t).next_run, V(s), `en`) }),
                ],
              ),
                W(e, n));
            },
            x = (e) => {
              var t = b7(),
                n = R(t, !0);
              (B((e) => G(n, e), [() => Z(`tasks.paused`)]), W(e, t));
            };
          K(y, (e) => {
            V(t).enabled && V(t).next_run ? e(b) : V(t).enabled || e(x, 1);
          });
          var S = z(y, 2),
            C = (e) => {
              var n = S7(),
                r = L(n),
                i = R(r),
                a = z(r, 2),
                o = (e) => {
                  var n = x7(),
                    r = R(n, !0);
                  (B(
                    (e, t) => {
                      (Y(n, `href`, e), G(r, t));
                    },
                    [
                      () => Om(V(t).last_run.conversation),
                      () => Z(`tasks.openRun`),
                    ],
                  ),
                    W(e, n));
                };
              (K(a, (e) => {
                V(t).last_run.conversation && e(o);
              }),
                B(
                  (e, t) => G(i, `${e ?? ``}${t ?? ``}`),
                  [
                    () =>
                      Z(`tasks.last`, {
                        when: p7(V(t).last_run.at, V(s), `en`),
                      }),
                    () =>
                      V(t).last_run.outcome &&
                      V(t).last_run.outcome !== `needs_approval`
                        ? `, ${E(V(t).last_run.outcome)}`
                        : ``,
                  ],
                ),
                W(e, n));
            };
          (K(S, (e) => {
            V(t).last_run?.at && e(C);
          }),
            A(v));
          var w = z(v, 2),
            T = (e) => {
              var n = C7(),
                r = I(n);
              X(r, { name: `alert`, size: 14 });
              var i = z(r, 1, !0);
              (A(n),
                B(
                  (e) => G(i, e),
                  [
                    () =>
                      V(t).last_run.denied
                        ? Z(`tasks.needsApproval`, { n: V(t).last_run.denied })
                        : Z(`tasks.needsApproval.some`),
                  ],
                ),
                W(e, n));
            };
          (K(w, (e) => {
            V(t).last_run?.outcome === `needs_approval` && e(T);
          }),
            A(i));
          var D = z(i, 2),
            O = I(D),
            k = I(O);
          co(k);
          var te = R(z(k, 2), !0);
          A(O);
          var ne = z(O, 2),
            oe = I(ne),
            se = I(oe);
          X(se, { name: `play`, size: 14 });
          var le = z(se, 1, !0);
          A(oe);
          var ue = z(oe, 2),
            de = (e) => {
              var n = w7(),
                r = L(n),
                i = R(r, !0),
                a = z(r, 2),
                s = R(a, !0);
              (B(
                (e, t) => {
                  (G(i, e), G(s, t));
                },
                [() => Z(`action.delete`), () => Z(`action.keep`)],
              ),
                H(`click`, r, () => ae(V(t))),
                H(`click`, a, () => F(o, ``)),
                W(e, n));
            },
            fe = (e) => {
              var n = T7(),
                r = L(n),
                i = R(r, !0),
                a = z(r, 2);
              (X(I(a), { name: `trash`, size: 15 }),
                A(a),
                B(
                  (e, n, r) => {
                    (G(i, e),
                      Y(a, `aria-label`, `${n ?? ``}: ${V(t).title ?? ``}`),
                      Y(a, `title`, r));
                  },
                  [
                    () => Z(`action.edit`),
                    () => Z(`action.delete`),
                    () => Z(`action.delete`),
                  ],
                ),
                H(`click`, r, () => ee(V(t))),
                H(`click`, a, () => ae(V(t))),
                W(e, n));
            };
          (K(ue, (e) => {
            V(o) === V(t).id ? e(de) : e(fe, -1);
          }),
            A(ne),
            A(D),
            A(n),
            B(
              (e, i, o, s) => {
                ((r = J(n, 1, `task svelte-1eiifug`, null, r, {
                  off: !V(t).enabled,
                })),
                  G(u, V(t).title),
                  J(m, 1, `badge ${V(t).mode === `full` ? `warn` : ``}`),
                  G(h, e),
                  G(_, i),
                  uo(k, V(t).enabled),
                  G(te, o),
                  (oe.disabled = V(a)[V(t).id]),
                  G(le, s));
              },
              [
                () => Z(`mode.${V(t).mode}`),
                () => u7(V(t).schedule, Z, `en`),
                () => (V(t).enabled ? Z(`tasks.on`) : Z(`tasks.off`)),
                () => Z(`tasks.runNow`),
              ],
            ),
            H(`change`, k, (e) => ie(V(t), e.currentTarget.checked)),
            H(`click`, oe, () => re(V(t))),
            W(e, n));
        },
      ),
        A(t),
        W(e, t));
    };
  (K(Ce, (e) => {
    V(n) === null && !V(r)
      ? e(we)
      : V(n) && V(n).length === 0
        ? e(Te, 1)
        : V(n) && e(Ee, 2);
  }),
    A(de));
  var De = z(de, 2);
  {
    let e = (e) => {
        var t = O7(),
          n = L(t),
          r = R(n, !0),
          i = z(n, 2),
          a = R(i, !0);
        (B(
          (e, t) => {
            (G(r, e), (i.disabled = !V(te) || V(C)), G(a, t));
          },
          [() => Z(`action.cancel`), () => Z(`action.save`)],
        ),
          H(`click`, n, () => F(c, !1)),
          W(e, t));
      },
      t = N(() => (V(l) ? Z(`tasks.edit`) : Z(`tasks.new`)));
    I1(De, {
      wide: !0,
      get title() {
        return V(t);
      },
      get open() {
        return V(c);
      },
      set open(e) {
        F(c, e, !0);
      },
      actions: e,
      children: (e, t) => {
        var n = I7(),
          r = I(n),
          i = I(r),
          a = R(i, !0),
          o = z(i, 2);
        (co(o), A(r));
        var s = z(r, 2),
          c = I(s),
          l = R(c, !0),
          x = z(c, 2);
        (Ir(x), A(s));
        var C = z(s, 2),
          w = I(C),
          T = R(w, !0),
          E = z(w, 2);
        {
          let e = N(() => Z(`tasks.when`)),
            t = N(() =>
              [`once`, `interval`, `daily`, `weekly`].map((e) => ({
                value: e,
                label: Z(`tasks.kind.${e}`),
              })),
            );
          J6(E, {
            get label() {
              return V(e);
            },
            get value() {
              return V(f);
            },
            get options() {
              return V(t);
            },
            onchange: (e) => F(f, e, !0),
          });
        }
        A(C);
        var D = z(C, 2),
          ee = (e) => {
            var t = k7(),
              n = I(t),
              r = R(n, !0),
              i = z(n, 2);
            (co(i),
              A(t),
              B((e) => G(r, e), [() => Z(`tasks.date`)]),
              ho(
                i,
                () => V(m),
                (e) => F(m, e),
              ),
              W(e, t));
          },
          te = (e) => {
            var t = A7(),
              n = I(t),
              r = R(n, !0),
              i = z(n, 2),
              a = I(i);
            co(a);
            var o = z(a, 2),
              s = I(o),
              c = R(s, !0);
            s.value = s.__value = `minutes`;
            var l = z(s),
              u = R(l, !0);
            l.value = l.__value = `hours`;
            var d = z(l),
              f = R(d, !0);
            ((d.value = d.__value = `days`),
              A(o),
              eo(o),
              A(i),
              A(t),
              B(
                (e, t, n, i, a) => {
                  (G(r, e), Y(o, `aria-label`, t), G(c, n), G(u, i), G(f, a));
                },
                [
                  () => Z(`tasks.every`),
                  () => Z(`tasks.unit`),
                  () => Z(`tasks.unit.minutes`),
                  () => Z(`tasks.unit.hours`),
                  () => Z(`tasks.unit.days`),
                ],
              ),
              ho(
                a,
                () => V(h),
                (e) => F(h, e),
              ),
              to(
                o,
                () => V(g),
                (e) => F(g, e),
              ),
              W(e, t));
          },
          re = (e) => {
            var t = N7(),
              n = L(t),
              r = (e) => {
                var t = M7(),
                  n = I(t),
                  r = R(n, !0),
                  i = z(n, 2);
                (q(
                  i,
                  20,
                  () => s7,
                  (e) => e,
                  (e, t) => {
                    var n = j7(),
                      r = R(n, !0);
                    (B(
                      (e) => {
                        (Y(n, `aria-pressed`, e), G(r, V(se)[t]));
                      },
                      [() => V(_).includes(t)],
                    ),
                      H(`click`, n, () => oe(t)),
                      W(e, n));
                  },
                ),
                  A(i),
                  A(t),
                  B(
                    (e, t) => {
                      (G(r, e), Y(i, `aria-label`, t));
                    },
                    [() => Z(`tasks.days`), () => Z(`tasks.days`)],
                  ),
                  W(e, t));
              };
            K(n, (e) => {
              V(f) === `weekly` && e(r);
            });
            var i = z(n, 2),
              a = I(i),
              o = R(a, !0),
              s = z(a, 2);
            (co(s),
              A(i),
              B((e) => G(o, e), [() => Z(`tasks.time`)]),
              ho(
                s,
                () => V(p),
                (e) => F(p, e),
              ),
              W(e, t));
          };
        K(D, (e) => {
          V(f) === `once` ? e(ee) : V(f) === `interval` ? e(te, 1) : e(re, -1);
        });
        var ie = z(D, 2);
        let ae;
        var ce = R(ie, !0),
          ue = z(ie, 2),
          de = I(ue),
          fe = I(de),
          pe = R(fe, !0),
          me = z(fe, 2),
          he = I(me),
          ge = R(he, !0);
        ((he.value = he.__value = ``),
          q(
            z(he),
            17,
            () => $.workspaces,
            (e) => e.id,
            (e, t) => {
              var n = P7(),
                r = R(n, !0),
                i = {};
              (B(() => {
                (G(r, V(t).name),
                  i !== (i = V(t).id) && (n.value = (n.__value = i) ?? ``));
              }),
                W(e, n));
            },
          ),
          A(me),
          eo(me),
          A(de));
        var _e = z(de, 2),
          ve = I(_e),
          ye = R(ve, !0),
          be = z(ve, 2);
        (q(
          be,
          20,
          () => af,
          (e) => e,
          (e, t) => {
            var n = P7(),
              r = R(n, !0),
              i = {};
            (B(
              (e) => {
                (G(r, e), i !== (i = t) && (n.value = (n.__value = i) ?? ``));
              },
              [() => Z(`mode.${t}`)],
            ),
              W(e, n));
          },
        ),
          A(be),
          eo(be),
          A(_e));
        var xe = z(_e, 2),
          Se = I(xe),
          Ce = R(Se, !0),
          we = z(Se, 2);
        (q(
          we,
          21,
          () => V(le),
          (e) => e.value,
          (e, t) => {
            var n = P7(),
              r = R(n, !0),
              i = {};
            (B(() => {
              (G(r, V(t).label),
                i !== (i = V(t).value) && (n.value = (n.__value = i) ?? ``));
            }),
              W(e, n));
          },
        ),
          A(we),
          eo(we),
          A(xe),
          A(ue));
        var Te = z(ue, 2),
          Ee = R(Te, !0),
          De = z(Te, 2),
          Oe = (e) => {
            var t = F7(),
              n = R(t, !0);
            (B(() => G(n, V(S))), W(e, t));
          };
        (K(De, (e) => {
          V(S) && e(Oe);
        }),
          A(n),
          B(
            (e, t, n, r, i, s, c, u, d, f, p) => {
              (G(a, e),
                Y(o, `placeholder`, t),
                G(l, n),
                Y(x, `placeholder`, r),
                G(T, i),
                (ae = J(ie, 1, `summary svelte-1eiifug`, null, ae, {
                  "err-text": V(k) !== ``,
                })),
                G(ce, s),
                G(pe, c),
                G(ge, u),
                G(ye, d),
                G(Ce, f),
                G(Ee, p));
            },
            [
              () => Z(`tasks.title`),
              () => Z(`tasks.title.placeholder`),
              () => Z(`tasks.prompt`),
              () => Z(`tasks.prompt.placeholder`),
              () => Z(`tasks.when`),
              () => (V(k) ? Z(V(k)) : u7(V(O), Z, `en`)),
              () => Z(`workspace.label`),
              () => Z(`workspace.none`),
              () => Z(`mode.label`),
              () => Z(`route.label`),
              () => Z(`tasks.mode.${V(y)}`),
            ],
          ),
          $i(`submit`, n, ne),
          ho(
            o,
            () => V(u),
            (e) => F(u, e),
          ),
          ho(
            x,
            () => V(d),
            (e) => F(d, e),
          ),
          to(
            me,
            () => V(v),
            (e) => F(v, e),
          ),
          to(
            be,
            () => V(y),
            (e) => F(y, e),
          ),
          to(
            we,
            () => V(b),
            (e) => F(b, e),
          ),
          W(e, n));
      },
      $$slots: { actions: !0, default: !0 },
    });
  }
  (B(
    (e, t, n) => {
      (G(me, e), G(_e, t), G(ve, n));
    },
    [() => Z(`nav.tasks`), () => Z(`tasks.new`), () => Z(`tasks.lead`)],
  ),
    H(`click`, he, () => ee(null)),
    W(e, ue),
    M());
}
ea([`click`, `change`]);
var z7 = U(
    `<div class="scrim svelte-1n46o8q"></div> <div class="drawer svelte-1n46o8q"><!></div>`,
    1,
  ),
  B7 = U(
    `<header class="topbar svelte-1n46o8q"><button type="button" class="ghost icon"><!></button> <span class="top-title svelte-1n46o8q"> </span> <!> <a class="button ghost icon svelte-1n46o8q"><!></a></header> <!>`,
    1,
  ),
  V7 = U(`<aside class="sidebar svelte-1n46o8q"><!></aside>`),
  H7 = U(
    `<div class="handle svelte-1n46o8q" role="separator" aria-orientation="vertical" tabindex="0"></div> <div class="preview svelte-1n46o8q"><!></div>`,
    1,
  ),
  U7 = U(`<div class="preview overlay svelte-1n46o8q"><!></div>`),
  W7 = U(
    `<div class="veil svelte-1n46o8q" role="dialog" aria-modal="true" aria-labelledby="key-title"><form class="key card svelte-1n46o8q"><span class="mark"><!></span> <h2 id="key-title" class="svelte-1n46o8q"> </h2> <p class="muted svelte-1n46o8q"> </p> <label class="visually-hidden" for="api-key"> </label> <input id="api-key" type="password" autocomplete="off"/> <button type="submit" class="primary"> </button></form></div>`,
  ),
  G7 = U(
    `<a class="skip svelte-1n46o8q" href="#main"> </a> <div><!> <main id="main" class="main svelte-1n46o8q" tabindex="-1"><!> <div><!></div></main> <!></div> <!>`,
    1,
  );
function K7(e, t) {
  j(t, !0);
  let n = P(``),
    r = P(!1),
    i = P(pn(typeof window > `u` ? 1280 : window.innerWidth)),
    a = N(() => V(i) < 900),
    o = N(() => V(i) >= 1100 && !$f.fullscreen);
  (Oo(() => {
    (mg.apply(),
      Vh.start(),
      kh.start().finally(() => {
        (Q.start(), $.start(), Ay.warm());
      }),
      location.hash ||
        tf
          .models()
          .then((e) => {
            let t = e.catalog.some((e) => e.status === `downloading`);
            !location.hash &&
              e.local.length === 0 &&
              !t &&
              (location.hash = Dm(`setup`));
          })
          .catch(() => {}));
  }),
    pr(() => {
      let e = Vh.route,
        t = Vh.target;
      Hi(() => {
        (e === `chat` && $.open(t), F(r, !1));
      });
    }),
    pr(() => {
      Q.starts !== 0 &&
        Hi(() => {
          Vh.route !== `plan` &&
            Vh.route !== `setup` &&
            (location.hash = Dm(`plan`));
        });
    }));
  let s = P(null);
  (pr(() => {
    (Vh.route, Hi(() => V(s)?.scrollTo(0, 0)));
  }),
    pr(() => {
      let e = $.currentId;
      Hi(() => {
        $f.open && $f.conversation !== e && $f.close();
      });
    }));
  function c(e) {
    (e.preventDefault(),
      V(n).trim() && (Q.submitKey(V(n)), $.refreshList(), F(n, ``)));
  }
  function l(e) {
    let t = e.currentTarget;
    t.setPointerCapture(e.pointerId);
    let n = (e) => mg.setPreviewWidth(window.innerWidth - e.clientX),
      r = () => {
        (t.removeEventListener(`pointermove`, n),
          t.removeEventListener(`pointerup`, r));
      };
    (t.addEventListener(`pointermove`, n), t.addEventListener(`pointerup`, r));
  }
  function u(e) {
    let t = e.shiftKey ? 80 : 20;
    if (e.key === `ArrowLeft`) mg.setPreviewWidth(mg.previewWidth + t);
    else if (e.key === `ArrowRight`) mg.setPreviewWidth(mg.previewWidth - t);
    else return;
    e.preventDefault();
  }
  function d(e) {
    (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === `k`
      ? (e.preventDefault(),
        V(a) ? F(r, !0) : mg.setSidebarCollapsed(!1),
        queueMicrotask(() =>
          document.querySelector(`.side input[type="search"]`)?.focus(),
        ))
      : e.key === `Escape` && V(r) && F(r, !1);
  }
  let f = N(() =>
    Vh.route === `chat`
      ? $.current?.title || Z(`conversation.new`)
      : Z(`nav.${Vh.route}`),
  );
  var p = G7();
  $i(`keydown`, gn, d);
  var m = L(p),
    h = R(m, !0),
    g = z(m, 2);
  let _;
  var v = I(g),
    y = (e) => {
      var t = B7(),
        n = L(t),
        i = I(n);
      (X(I(i), { name: `menu` }), A(i));
      var a = z(i, 2),
        o = R(a, !0),
        s = z(a, 2);
      zh(s, { inline: !0 });
      var c = z(s, 2);
      (X(I(c), { name: `plus` }), A(c), A(n));
      var l = z(n, 2),
        u = (e) => {
          var t = z7(),
            n = L(t),
            i = z(n, 2);
          (Sg(I(i), { drawer: !0, onNavigate: () => F(r, !1) }),
            A(i),
            H(`click`, n, () => F(r, !1)),
            W(e, t));
        };
      (K(l, (e) => {
        V(r) && e(u);
      }),
        B(
          (e, t, n, a) => {
            (Y(i, `aria-label`, e),
              Y(i, `aria-expanded`, V(r)),
              G(o, V(f)),
              Y(c, `href`, t),
              Y(c, `aria-label`, n),
              Y(c, `title`, a));
          },
          [
            () => Z(`nav.open`),
            () => Dm(`chat`),
            () => Z(`conversation.new`),
            () => Z(`conversation.new`),
          ],
        ),
        H(`click`, i, () => F(r, !0)),
        H(`click`, c, () => $.newConversation()),
        W(e, t));
    },
    b = (e) => {
      var t = V7();
      (Sg(I(t), {}), A(t), W(e, t));
    };
  K(v, (e) => {
    V(a) ? e(y) : e(b, -1);
  });
  var x = z(v, 2),
    S = I(x);
  Lg(S, {});
  var C = z(S, 2);
  let w;
  var T = I(C),
    E = (e) => {
      Pv(e, {});
    },
    D = (e) => {
      x4(e, {});
    },
    ee = (e) => {
      Yx(e, {});
    },
    O = (e) => {
      a7(e, {});
    },
    k = (e) => {
      R7(e, {});
    },
    te = (e) => {
      M_(e, {});
    },
    ne = (e) => {
      V5(e, {});
    },
    re = (e) => {
      G6(e, {});
    };
  (K(T, (e) => {
    Vh.route === `chat`
      ? e(E)
      : Vh.route === `models`
        ? e(D, 1)
        : Vh.route === `settings`
          ? e(ee, 2)
          : Vh.route === `skills`
            ? e(O, 3)
            : Vh.route === `tasks`
              ? e(k, 4)
              : Vh.route === `connect`
                ? e(te, 5)
                : Vh.route === `setup`
                  ? e(ne, 6)
                  : e(re, -1);
  }),
    A(C),
    bo(
      C,
      (e) => F(s, e),
      () => V(s),
    ),
    A(x));
  var ie = z(x, 2),
    ae = (e) => {
      var t = pa(),
        n = L(t),
        r = (e) => {
          var t = H7(),
            n = L(t),
            r = z(n, 2);
          let i;
          (dp(I(r), {}),
            A(r),
            B(
              (e) => {
                (Y(n, `aria-label`, e),
                  Y(n, `aria-valuemin`, 320),
                  Y(n, `aria-valuemax`, pg),
                  Y(n, `aria-valuenow`, mg.previewWidth),
                  (i = Xa(r, ``, i, { width: `${mg.previewWidth ?? ``}px` })));
              },
              [() => Z(`preview.resize`)],
            ),
            H(`pointerdown`, n, l),
            H(`keydown`, n, u),
            W(e, t));
        },
        i = (e) => {
          var t = U7();
          (dp(I(t), {}), A(t), W(e, t));
        };
      (K(n, (e) => {
        V(o) ? e(r) : e(i, -1);
      }),
        W(e, t));
    };
  (K(ie, (e) => {
    $f.open && Vh.route === `chat` && e(ae);
  }),
    A(g));
  var oe = z(g, 2),
    se = (e) => {
      var t = W7(),
        r = I(t),
        i = I(r);
      (Lo(I(i), { size: 32 }), A(i));
      var a = z(i, 2),
        o = R(a, !0),
        s = z(a, 2),
        l = R(s, !0),
        u = z(s, 2),
        d = R(u, !0),
        f = z(u, 2);
      (co(f), Fr(f, !0));
      var p = z(f, 2),
        m = R(p, !0);
      (A(r),
        A(t),
        B(
          (e, t, n, r, i, a) => {
            (G(o, e),
              G(l, t),
              G(d, n),
              Y(f, `placeholder`, r),
              (p.disabled = i),
              G(m, a));
          },
          [
            () => Z(`key.title`),
            () => Z(`key.help`),
            () => Z(`key.label`),
            () => Z(`key.label`),
            () => !V(n).trim(),
            () => Z(`key.connect`),
          ],
        ),
        $i(`submit`, r, c),
        ho(
          f,
          () => V(n),
          (e) => F(n, e),
        ),
        W(e, t));
    };
  (K(oe, (e) => {
    Q.authRequired && e(se);
  }),
    B(
      (e) => {
        (G(h, e),
          (_ = J(g, 1, `app svelte-1n46o8q`, null, _, {
            collapsed: mg.sidebarCollapsed && !V(a),
            narrow: V(a),
          })),
          (w = J(C, 1, `screen svelte-1n46o8q`, null, w, {
            scroll: Vh.route !== `chat`,
          })));
      },
      [() => Z(`nav.skip`)],
    ),
    So(`innerWidth`, (e) => F(i, e, !0)),
    W(e, p),
    M());
}
ea([`click`, `pointerdown`, `keydown`]);
var q7 = document.getElementById(`app`);
if (!q7) throw Error(`missing #app`);
(mg.apply(), va(K7, { target: q7 }));
