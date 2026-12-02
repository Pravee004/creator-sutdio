const n=`function dp(s) {
  return s && s.__esModule && Object.prototype.hasOwnProperty.call(s, "default") ? s.default : s;
}
var Ro = { exports: {} }, Pl = {};
var Mg;
function hp() {
  if (Mg) return Pl;
  Mg = 1;
  var s = /* @__PURE__ */ Symbol.for("react.transitional.element"), i = /* @__PURE__ */ Symbol.for("react.fragment");
  function c(r, o, f) {
    var h = null;
    if (f !== void 0 && (h = "" + f), o.key !== void 0 && (h = "" + o.key), "key" in o) {
      f = {};
      for (var m in o)
        m !== "key" && (f[m] = o[m]);
    } else f = o;
    return o = f.ref, {
      $$typeof: s,
      type: r,
      key: h,
      ref: o !== void 0 ? o : null,
      props: f
    };
  }
  return Pl.Fragment = i, Pl.jsx = c, Pl.jsxs = c, Pl;
}
var kg;
function mp() {
  return kg || (kg = 1, Ro.exports = hp()), Ro.exports;
}
var N = mp(), Do = { exports: {} }, es = {}, jo = { exports: {} }, Uo = {};
var Eg;
function gp() {
  return Eg || (Eg = 1, (function(s) {
    function i(k, I) {
      var F = k.length;
      k.push(I);
      e: for (; 0 < F; ) {
        var be = F - 1 >>> 1, ve = k[be];
        if (0 < o(ve, I))
          k[be] = I, k[F] = ve, F = be;
        else break e;
      }
    }
    function c(k) {
      return k.length === 0 ? null : k[0];
    }
    function r(k) {
      if (k.length === 0) return null;
      var I = k[0], F = k.pop();
      if (F !== I) {
        k[0] = F;
        e: for (var be = 0, ve = k.length, Ke = ve >>> 1; be < Ke; ) {
          var kt = 2 * (be + 1) - 1, yn = k[kt], x = kt + 1, B = k[x];
          if (0 > o(yn, F))
            x < ve && 0 > o(B, yn) ? (k[be] = B, k[x] = F, be = x) : (k[be] = yn, k[kt] = F, be = kt);
          else if (x < ve && 0 > o(B, F))
            k[be] = B, k[x] = F, be = x;
          else break e;
        }
      }
      return I;
    }
    function o(k, I) {
      var F = k.sortIndex - I.sortIndex;
      return F !== 0 ? F : k.id - I.id;
    }
    if (s.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var f = performance;
      s.unstable_now = function() {
        return f.now();
      };
    } else {
      var h = Date, m = h.now();
      s.unstable_now = function() {
        return h.now() - m;
      };
    }
    var b = [], y = [], T = 1, v = null, S = 3, O = !1, M = !1, U = !1, H = !1, Y = typeof setTimeout == "function" ? setTimeout : null, Q = typeof clearTimeout == "function" ? clearTimeout : null, j = typeof setImmediate < "u" ? setImmediate : null;
    function ne(k) {
      for (var I = c(y); I !== null; ) {
        if (I.callback === null) r(y);
        else if (I.startTime <= k)
          r(y), I.sortIndex = I.expirationTime, i(b, I);
        else break;
        I = c(y);
      }
    }
    function de(k) {
      if (U = !1, ne(k), !M)
        if (c(b) !== null)
          M = !0, he || (he = !0, Qe());
        else {
          var I = c(y);
          I !== null && De(de, I.startTime - k);
        }
    }
    var he = !1, G = -1, W = 5, Ce = -1;
    function K() {
      return H ? !0 : !(s.unstable_now() - Ce < W);
    }
    function ue() {
      if (H = !1, he) {
        var k = s.unstable_now();
        Ce = k;
        var I = !0;
        try {
          e: {
            M = !1, U && (U = !1, Q(G), G = -1), O = !0;
            var F = S;
            try {
              t: {
                for (ne(k), v = c(b); v !== null && !(v.expirationTime > k && K()); ) {
                  var be = v.callback;
                  if (typeof be == "function") {
                    v.callback = null, S = v.priorityLevel;
                    var ve = be(
                      v.expirationTime <= k
                    );
                    if (k = s.unstable_now(), typeof ve == "function") {
                      v.callback = ve, ne(k), I = !0;
                      break t;
                    }
                    v === c(b) && r(b), ne(k);
                  } else r(b);
                  v = c(b);
                }
                if (v !== null) I = !0;
                else {
                  var Ke = c(y);
                  Ke !== null && De(
                    de,
                    Ke.startTime - k
                  ), I = !1;
                }
              }
              break e;
            } finally {
              v = null, S = F, O = !1;
            }
            I = void 0;
          }
        } finally {
          I ? Qe() : he = !1;
        }
      }
    }
    var Qe;
    if (typeof j == "function")
      Qe = function() {
        j(ue);
      };
    else if (typeof MessageChannel < "u") {
      var qe = new MessageChannel(), pe = qe.port2;
      qe.port1.onmessage = ue, Qe = function() {
        pe.postMessage(null);
      };
    } else
      Qe = function() {
        Y(ue, 0);
      };
    function De(k, I) {
      G = Y(function() {
        k(s.unstable_now());
      }, I);
    }
    s.unstable_IdlePriority = 5, s.unstable_ImmediatePriority = 1, s.unstable_LowPriority = 4, s.unstable_NormalPriority = 3, s.unstable_Profiling = null, s.unstable_UserBlockingPriority = 2, s.unstable_cancelCallback = function(k) {
      k.callback = null;
    }, s.unstable_forceFrameRate = function(k) {
      0 > k || 125 < k ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : W = 0 < k ? Math.floor(1e3 / k) : 5;
    }, s.unstable_getCurrentPriorityLevel = function() {
      return S;
    }, s.unstable_next = function(k) {
      switch (S) {
        case 1:
        case 2:
        case 3:
          var I = 3;
          break;
        default:
          I = S;
      }
      var F = S;
      S = I;
      try {
        return k();
      } finally {
        S = F;
      }
    }, s.unstable_requestPaint = function() {
      H = !0;
    }, s.unstable_runWithPriority = function(k, I) {
      switch (k) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          k = 3;
      }
      var F = S;
      S = k;
      try {
        return I();
      } finally {
        S = F;
      }
    }, s.unstable_scheduleCallback = function(k, I, F) {
      var be = s.unstable_now();
      switch (typeof F == "object" && F !== null ? (F = F.delay, F = typeof F == "number" && 0 < F ? be + F : be) : F = be, k) {
        case 1:
          var ve = -1;
          break;
        case 2:
          ve = 250;
          break;
        case 5:
          ve = 1073741823;
          break;
        case 4:
          ve = 1e4;
          break;
        default:
          ve = 5e3;
      }
      return ve = F + ve, k = {
        id: T++,
        callback: I,
        priorityLevel: k,
        startTime: F,
        expirationTime: ve,
        sortIndex: -1
      }, F > be ? (k.sortIndex = F, i(y, k), c(b) === null && k === c(y) && (U ? (Q(G), G = -1) : U = !0, De(de, F - be))) : (k.sortIndex = ve, i(b, k), M || O || (M = !0, he || (he = !0, Qe()))), k;
    }, s.unstable_shouldYield = K, s.unstable_wrapCallback = function(k) {
      var I = S;
      return function() {
        var F = S;
        S = I;
        try {
          return k.apply(this, arguments);
        } finally {
          S = F;
        }
      };
    };
  })(Uo)), Uo;
}
var Og;
function vp() {
  return Og || (Og = 1, jo.exports = gp()), jo.exports;
}
var wo = { exports: {} }, fe = {};
var zg;
function yp() {
  if (zg) return fe;
  zg = 1;
  var s = /* @__PURE__ */ Symbol.for("react.transitional.element"), i = /* @__PURE__ */ Symbol.for("react.portal"), c = /* @__PURE__ */ Symbol.for("react.fragment"), r = /* @__PURE__ */ Symbol.for("react.strict_mode"), o = /* @__PURE__ */ Symbol.for("react.profiler"), f = /* @__PURE__ */ Symbol.for("react.consumer"), h = /* @__PURE__ */ Symbol.for("react.context"), m = /* @__PURE__ */ Symbol.for("react.forward_ref"), b = /* @__PURE__ */ Symbol.for("react.suspense"), y = /* @__PURE__ */ Symbol.for("react.memo"), T = /* @__PURE__ */ Symbol.for("react.lazy"), v = /* @__PURE__ */ Symbol.for("react.activity"), S = /* @__PURE__ */ Symbol.for("react.view_transition"), O = Symbol.iterator;
  function M(x) {
    return x === null || typeof x != "object" ? null : (x = O && x[O] || x["@@iterator"], typeof x == "function" ? x : null);
  }
  var U = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, H = Object.assign, Y = {};
  function Q(x, B, ae) {
    this.props = x, this.context = B, this.refs = Y, this.updater = ae || U;
  }
  Q.prototype.isReactComponent = {}, Q.prototype.setState = function(x, B) {
    if (typeof x != "object" && typeof x != "function" && x != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, x, B, "setState");
  }, Q.prototype.forceUpdate = function(x) {
    this.updater.enqueueForceUpdate(this, x, "forceUpdate");
  };
  function j() {
  }
  j.prototype = Q.prototype;
  function ne(x, B, ae) {
    this.props = x, this.context = B, this.refs = Y, this.updater = ae || U;
  }
  var de = ne.prototype = new j();
  de.constructor = ne, H(de, Q.prototype), de.isPureReactComponent = !0;
  var he = Array.isArray;
  function G() {
  }
  var W = { H: null, A: null, T: null, S: null }, Ce = Object.prototype.hasOwnProperty;
  function K(x, B, ae) {
    var ie = ae.ref;
    return {
      $$typeof: s,
      type: x,
      key: B,
      ref: ie !== void 0 ? ie : null,
      props: ae
    };
  }
  function ue(x, B) {
    return K(x.type, B, x.props);
  }
  function Qe(x) {
    return typeof x == "object" && x !== null && x.$$typeof === s;
  }
  function qe(x) {
    var B = { "=": "=0", ":": "=2" };
    return "$" + x.replace(/[=:]/g, function(ae) {
      return B[ae];
    });
  }
  var pe = /\\/+/g;
  function De(x, B) {
    return typeof x == "object" && x !== null && x.key != null ? qe("" + x.key) : B.toString(36);
  }
  function k(x) {
    switch (x.status) {
      case "fulfilled":
        return x.value;
      case "rejected":
        throw x.reason;
      default:
        switch (typeof x.status == "string" ? x.then(G, G) : (x.status = "pending", x.then(
          function(B) {
            x.status === "pending" && (x.status = "fulfilled", x.value = B);
          },
          function(B) {
            x.status === "pending" && (x.status = "rejected", x.reason = B);
          }
        )), x.status) {
          case "fulfilled":
            return x.value;
          case "rejected":
            throw x.reason;
        }
    }
    throw x;
  }
  function I(x, B, ae, ie, Me) {
    var Se = typeof x;
    (Se === "undefined" || Se === "boolean") && (x = null);
    var ke = !1;
    if (x === null) ke = !0;
    else
      switch (Se) {
        case "bigint":
        case "string":
        case "number":
          ke = !0;
          break;
        case "object":
          switch (x.$$typeof) {
            case s:
            case i:
              ke = !0;
              break;
            case T:
              return ke = x._init, I(
                ke(x._payload),
                B,
                ae,
                ie,
                Me
              );
          }
      }
    if (ke)
      return Me = Me(x), ke = ie === "" ? "." + De(x, 0) : ie, he(Me) ? (ae = "", ke != null && (ae = ke.replace(pe, "$&/") + "/"), I(Me, B, ae, "", function(on) {
        return on;
      })) : Me != null && (Qe(Me) && (Me = ue(
        Me,
        ae + (Me.key == null || x && x.key === Me.key ? "" : ("" + Me.key).replace(
          pe,
          "$&/"
        ) + "/") + ke
      )), B.push(Me)), 1;
    ke = 0;
    var ee = ie === "" ? "." : ie + ":";
    if (he(x))
      for (var ce = 0; ce < x.length; ce++)
        ie = x[ce], Se = ee + De(ie, ce), ke += I(
          ie,
          B,
          ae,
          Se,
          Me
        );
    else if (ce = M(x), typeof ce == "function")
      for (x = ce.call(x), ce = 0; !(ie = x.next()).done; )
        ie = ie.value, Se = ee + De(ie, ce++), ke += I(
          ie,
          B,
          ae,
          Se,
          Me
        );
    else if (Se === "object") {
      if (typeof x.then == "function")
        return I(
          k(x),
          B,
          ae,
          ie,
          Me
        );
      throw B = String(x), Error(
        "Objects are not valid as a React child (found: " + (B === "[object Object]" ? "object with keys {" + Object.keys(x).join(", ") + "}" : B) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return ke;
  }
  function F(x, B, ae) {
    if (x == null) return x;
    var ie = [], Me = 0;
    return I(x, ie, "", "", function(Se) {
      return B.call(ae, Se, Me++);
    }), ie;
  }
  function be(x) {
    if (x._status === -1) {
      var B = x._result, ae = B();
      ae.then(
        function(ie) {
          (x._status === 0 || x._status === -1) && (x._status = 1, x._result = ie, ae.status === void 0 && (ae.status = "fulfilled", ae.value = ie));
        },
        function(ie) {
          (x._status === 0 || x._status === -1) && (x._status = 2, x._result = ie, ae.status === void 0 && (ae.status = "rejected", ae.reason = ie));
        }
      ), x._status === -1 && (x._status = 0, x._result = ae);
    }
    if (x._status === 1) return x._result.default;
    throw x._result;
  }
  var ve = typeof reportError == "function" ? reportError : function(x) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var B = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof x == "object" && x !== null && typeof x.message == "string" ? String(x.message) : String(x),
        error: x
      });
      if (!window.dispatchEvent(B)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", x);
      return;
    }
    console.error(x);
  };
  function Ke(x) {
    var B = W.T, ae = {};
    ae.types = B !== null ? B.types : null, W.T = ae;
    try {
      var ie = x(), Me = W.S;
      Me !== null && Me(ae, ie), typeof ie == "object" && ie !== null && typeof ie.then == "function" && ie.then(G, ve);
    } catch (Se) {
      ve(Se);
    } finally {
      B !== null && ae.types !== null && (B.types = ae.types), W.T = B;
    }
  }
  function kt(x) {
    var B = W.T;
    if (B !== null) {
      var ae = B.types;
      ae === null ? B.types = [x] : ae.indexOf(x) === -1 && ae.push(x);
    } else Ke(kt.bind(null, x));
  }
  var yn = {
    map: F,
    forEach: function(x, B, ae) {
      F(
        x,
        function() {
          B.apply(this, arguments);
        },
        ae
      );
    },
    count: function(x) {
      var B = 0;
      return F(x, function() {
        B++;
      }), B;
    },
    toArray: function(x) {
      return F(x, function(B) {
        return B;
      }) || [];
    },
    only: function(x) {
      if (!Qe(x))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return x;
    }
  };
  return fe.Activity = v, fe.Children = yn, fe.Component = Q, fe.Fragment = c, fe.Profiler = o, fe.PureComponent = ne, fe.StrictMode = r, fe.Suspense = b, fe.ViewTransition = S, fe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = W, fe.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(x) {
      return W.H.useMemoCache(x);
    }
  }, fe.addTransitionType = kt, fe.cache = function(x) {
    return function() {
      return x.apply(null, arguments);
    };
  }, fe.cacheSignal = function() {
    return null;
  }, fe.cloneElement = function(x, B, ae) {
    if (x == null)
      throw Error(
        "The argument must be a React element, but you passed " + x + "."
      );
    var ie = H({}, x.props), Me = x.key;
    if (B != null)
      for (Se in B.key !== void 0 && (Me = "" + B.key), B)
        !Ce.call(B, Se) || Se === "key" || Se === "__self" || Se === "__source" || Se === "ref" && B.ref === void 0 || (ie[Se] = B[Se]);
    var Se = arguments.length - 2;
    if (Se === 1) ie.children = ae;
    else if (1 < Se) {
      for (var ke = Array(Se), ee = 0; ee < Se; ee++)
        ke[ee] = arguments[ee + 2];
      ie.children = ke;
    }
    return K(x.type, Me, ie);
  }, fe.createContext = function(x) {
    return x = {
      $$typeof: h,
      _currentValue: x,
      _currentValue2: x,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, x.Provider = x, x.Consumer = {
      $$typeof: f,
      _context: x
    }, x;
  }, fe.createElement = function(x, B, ae) {
    var ie, Me = {}, Se = null;
    if (B != null)
      for (ie in B.key !== void 0 && (Se = "" + B.key), B)
        Ce.call(B, ie) && ie !== "key" && ie !== "__self" && ie !== "__source" && (Me[ie] = B[ie]);
    var ke = arguments.length - 2;
    if (ke === 1) Me.children = ae;
    else if (1 < ke) {
      for (var ee = Array(ke), ce = 0; ce < ke; ce++)
        ee[ce] = arguments[ce + 2];
      Me.children = ee;
    }
    if (x && x.defaultProps)
      for (ie in ke = x.defaultProps, ke)
        Me[ie] === void 0 && (Me[ie] = ke[ie]);
    return K(x, Se, Me);
  }, fe.createRef = function() {
    return { current: null };
  }, fe.forwardRef = function(x) {
    return { $$typeof: m, render: x };
  }, fe.isValidElement = Qe, fe.lazy = function(x) {
    return {
      $$typeof: T,
      _payload: { _status: -1, _result: x },
      _init: be
    };
  }, fe.memo = function(x, B) {
    return {
      $$typeof: y,
      type: x,
      compare: B === void 0 ? null : B
    };
  }, fe.startTransition = Ke, fe.unstable_useCacheRefresh = function() {
    return W.H.useCacheRefresh();
  }, fe.use = function(x) {
    return W.H.use(x);
  }, fe.useActionState = function(x, B, ae) {
    return W.H.useActionState(x, B, ae);
  }, fe.useCallback = function(x, B) {
    return W.H.useCallback(x, B);
  }, fe.useContext = function(x) {
    return W.H.useContext(x);
  }, fe.useDebugValue = function() {
  }, fe.useDeferredValue = function(x, B) {
    return W.H.useDeferredValue(x, B);
  }, fe.useEffect = function(x, B) {
    return W.H.useEffect(x, B);
  }, fe.useEffectEvent = function(x) {
    return W.H.useEffectEvent(x);
  }, fe.useId = function() {
    return W.H.useId();
  }, fe.useImperativeHandle = function(x, B, ae) {
    return W.H.useImperativeHandle(x, B, ae);
  }, fe.useInsertionEffect = function(x, B) {
    return W.H.useInsertionEffect(x, B);
  }, fe.useLayoutEffect = function(x, B) {
    return W.H.useLayoutEffect(x, B);
  }, fe.useMemo = function(x, B) {
    return W.H.useMemo(x, B);
  }, fe.useOptimistic = function(x, B) {
    return W.H.useOptimistic(x, B);
  }, fe.useReducer = function(x, B, ae) {
    return W.H.useReducer(x, B, ae);
  }, fe.useRef = function(x) {
    return W.H.useRef(x);
  }, fe.useState = function(x) {
    return W.H.useState(x);
  }, fe.useSyncExternalStore = function(x, B, ae) {
    return W.H.useSyncExternalStore(
      x,
      B,
      ae
    );
  }, fe.useTransition = function() {
    return W.H.useTransition();
  }, fe.version = "19.3.1", fe;
}
var Ng;
function Wo() {
  return Ng || (Ng = 1, wo.exports = yp()), wo.exports;
}
var qo = { exports: {} }, pt = {};
var Cg;
function pp() {
  if (Cg) return pt;
  Cg = 1;
  var s = Wo();
  function i(T) {
    var v = "https://react.dev/errors/" + T;
    if (1 < arguments.length) {
      v += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var S = 2; S < arguments.length; S++)
        v += "&args[]=" + encodeURIComponent(arguments[S]);
    }
    return "Minified React error #" + T + "; visit " + v + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function c() {
  }
  var r = {
    d: {
      f: c,
      r: function() {
        throw Error(i(522));
      },
      D: c,
      C: c,
      L: c,
      m: c,
      X: c,
      S: c,
      M: c
    },
    p: 0,
    findDOMNode: null
  }, o = /* @__PURE__ */ Symbol.for("react.portal"), f = /* @__PURE__ */ Symbol.for("react.recoverable"), h = /* @__PURE__ */ Symbol.for("react.optimistic_key");
  function m(T, v, S) {
    var O = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: o,
      key: O == null ? null : O === h ? h : "" + O,
      children: T,
      containerInfo: v,
      implementation: S
    };
  }
  var b = s.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function y(T, v) {
    if (T === "font") return "";
    if (typeof v == "string")
      return v === "use-credentials" ? v : "";
  }
  return pt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = r, pt.browser = function(T) {
    return { $$typeof: f, _reason: T };
  }, pt.createPortal = function(T, v) {
    var S = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!v || v.nodeType !== 1 && v.nodeType !== 9 && v.nodeType !== 11)
      throw Error(i(299));
    return m(T, v, null, S);
  }, pt.flushSync = function(T) {
    var v = b.T, S = r.p;
    try {
      if (b.T = null, r.p = 2, T) return T();
    } finally {
      b.T = v, r.p = S, r.d.f();
    }
  }, pt.preconnect = function(T, v) {
    typeof T == "string" && (v ? (v = v.crossOrigin, v = typeof v == "string" ? v === "use-credentials" ? v : "" : void 0) : v = null, r.d.C(T, v));
  }, pt.prefetchDNS = function(T) {
    typeof T == "string" && r.d.D(T);
  }, pt.preinit = function(T, v) {
    if (typeof T == "string" && v && typeof v.as == "string") {
      var S = v.as, O = y(S, v.crossOrigin), M = typeof v.integrity == "string" ? v.integrity : void 0, U = typeof v.fetchPriority == "string" ? v.fetchPriority : void 0;
      S === "style" ? r.d.S(
        T,
        typeof v.precedence == "string" ? v.precedence : void 0,
        {
          crossOrigin: O,
          integrity: M,
          fetchPriority: U
        }
      ) : S === "script" && r.d.X(T, {
        crossOrigin: O,
        integrity: M,
        fetchPriority: U,
        nonce: typeof v.nonce == "string" ? v.nonce : void 0
      });
    }
  }, pt.preinitModule = function(T, v) {
    if (typeof T == "string")
      if (typeof v == "object" && v !== null) {
        if (v.as == null || v.as === "script") {
          var S = y(
            v.as,
            v.crossOrigin
          );
          r.d.M(T, {
            crossOrigin: S,
            integrity: typeof v.integrity == "string" ? v.integrity : void 0,
            nonce: typeof v.nonce == "string" ? v.nonce : void 0,
            fetchPriority: typeof v.fetchPriority == "string" ? v.fetchPriority : void 0
          });
        }
      } else v == null && r.d.M(T);
  }, pt.preload = function(T, v) {
    if (typeof T == "string" && typeof v == "object" && v !== null && typeof v.as == "string") {
      var S = v.as, O = y(S, v.crossOrigin);
      r.d.L(T, S, {
        crossOrigin: O,
        integrity: typeof v.integrity == "string" ? v.integrity : void 0,
        nonce: typeof v.nonce == "string" ? v.nonce : void 0,
        type: typeof v.type == "string" ? v.type : void 0,
        fetchPriority: typeof v.fetchPriority == "string" ? v.fetchPriority : void 0,
        referrerPolicy: typeof v.referrerPolicy == "string" ? v.referrerPolicy : void 0,
        imageSrcSet: typeof v.imageSrcSet == "string" ? v.imageSrcSet : void 0,
        imageSizes: typeof v.imageSizes == "string" ? v.imageSizes : void 0,
        media: typeof v.media == "string" ? v.media : void 0
      });
    }
  }, pt.preloadModule = function(T, v) {
    if (typeof T == "string")
      if (v) {
        var S = y(v.as, v.crossOrigin);
        r.d.m(T, {
          as: typeof v.as == "string" && v.as !== "script" ? v.as : void 0,
          crossOrigin: S,
          integrity: typeof v.integrity == "string" ? v.integrity : void 0,
          nonce: typeof v.nonce == "string" ? v.nonce : void 0,
          fetchPriority: typeof v.fetchPriority == "string" ? v.fetchPriority : void 0
        });
      } else r.d.m(T);
  }, pt.requestFormReset = function(T) {
    r.d.r(T);
  }, pt.unstable_batchedUpdates = function(T, v) {
    return T(v);
  }, pt.useFormState = function(T, v, S) {
    return b.H.useFormState(T, v, S);
  }, pt.useFormStatus = function() {
    return b.H.useHostTransitionStatus();
  }, pt.version = "19.3.1", pt;
}
var Rg;
function bp() {
  if (Rg) return qo.exports;
  Rg = 1;
  function s() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s);
      } catch (i) {
        console.error(i);
      }
  }
  return s(), qo.exports = pp(), qo.exports;
}
var Dg;
function _p() {
  if (Dg) return es;
  Dg = 1;
  var s = vp(), i = Wo(), c = bp();
  function r(e) {
    var t = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var n = 2; n < arguments.length; n++)
        t += "&args[]=" + encodeURIComponent(arguments[n]);
    }
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function o(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function f(e) {
    for (var t = e, n = t; n && !n.alternate; )
      t = n, (t.flags & 4098) !== 0 && (e = t.return), n = t.return;
    for (; t.return; ) t = t.return;
    return t.tag === 3 ? e : null;
  }
  function h(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function m(e) {
    if (e.tag === 31) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function b(e) {
    if (f(e) !== e)
      throw Error(r(188));
  }
  function y(e) {
    var t = e.alternate;
    if (!t) {
      if (t = f(e), t === null) throw Error(r(188));
      return t !== e ? null : e;
    }
    for (var n = e, a = t; ; ) {
      var l = n.return;
      if (l === null) break;
      var u = l.alternate;
      if (u === null) {
        if (a = l.return, a !== null) {
          n = a;
          continue;
        }
        break;
      }
      if (l.child === u.child) {
        for (u = l.child; u; ) {
          if (u === n) return b(l), e;
          if (u === a) return b(l), t;
          u = u.sibling;
        }
        throw Error(r(188));
      }
      if (n.return !== a.return) n = l, a = u;
      else {
        for (var d = !1, g = l.child; g; ) {
          if (g === n) {
            d = !0, n = l, a = u;
            break;
          }
          if (g === a) {
            d = !0, a = l, n = u;
            break;
          }
          g = g.sibling;
        }
        if (!d) {
          for (g = u.child; g; ) {
            if (g === n) {
              d = !0, n = u, a = l;
              break;
            }
            if (g === a) {
              d = !0, a = u, n = l;
              break;
            }
            g = g.sibling;
          }
          if (!d) throw Error(r(189));
        }
      }
      if (n.alternate !== a) throw Error(r(190));
    }
    if (n.tag !== 3) throw Error(r(188));
    return n.stateNode.current === n ? e : t;
  }
  function T(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null; ) {
      if (t = T(e), t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  function v(e, t, n, a, l, u) {
    for (; e !== null; ) {
      if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && n(e, a, l, u) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && v(
        e.child,
        t,
        n,
        a,
        l,
        u
      ))
        return !0;
      e = e.sibling;
    }
    return !1;
  }
  function S(e) {
    for (e = e.return; e !== null; ) {
      if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
      e = e.return;
    }
    return null;
  }
  function O(e) {
    var t = !1;
    for (e = e.return; e !== null && (e.tag === 4 && (t = !0), !(e.tag === 3 || e.tag === 5 || e.tag === 27)); )
      e = e.return;
    return t;
  }
  function M(e) {
    var t = [null, null], n = S(e);
    return n === null || U(
      t,
      e,
      n.child,
      { foundSelf: !1 }
    ), t;
  }
  function U(e, t, n, a) {
    for (; n !== null; ) {
      if (n === t) a.foundSelf = !0;
      else if (n.tag === 5 || n.tag === 27 || n.tag === 6) {
        if (a.foundSelf) return e[1] = n, !0;
        e[0] = n;
      } else if ((n.tag !== 22 || n.memoizedState === null) && U(
        e,
        t,
        n.child,
        a
      ))
        return !0;
      n = n.sibling;
    }
    return !1;
  }
  function H(e) {
    switch (e.tag) {
      case 5:
      case 27:
      case 6:
        return e.stateNode;
      case 3:
        return e.stateNode.containerInfo;
      default:
        throw Error(r(559));
    }
  }
  var Y = null, Q = null;
  function j(e, t, n) {
    return e === n ? !0 : e === t ? (Y = e, !0) : !1;
  }
  function ne(e, t, n) {
    return e === n ? (Q = e, !1) : e === t ? (Q !== null && (Y = e), !0) : !1;
  }
  function de(e) {
    if (e === null) return null;
    do
      e = e === null ? null : e.return;
    while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
    return e || null;
  }
  function he(e, t, n) {
    for (var a = 0, l = e; l; l = n(l)) a++;
    l = 0;
    for (var u = t; u; u = n(u)) l++;
    for (; 0 < a - l; ) e = n(e), a--;
    for (; 0 < l - a; ) t = n(t), l--;
    for (; a--; ) {
      if (e === t || t !== null && e === t.alternate)
        return e;
      e = n(e), t = n(t);
    }
    return null;
  }
  var G = Object.assign, W = /* @__PURE__ */ Symbol.for("react.element"), Ce = /* @__PURE__ */ Symbol.for("react.transitional.element"), K = /* @__PURE__ */ Symbol.for("react.portal"), ue = /* @__PURE__ */ Symbol.for("react.fragment"), Qe = /* @__PURE__ */ Symbol.for("react.strict_mode"), qe = /* @__PURE__ */ Symbol.for("react.profiler"), pe = /* @__PURE__ */ Symbol.for("react.consumer"), De = /* @__PURE__ */ Symbol.for("react.context"), k = /* @__PURE__ */ Symbol.for("react.forward_ref"), I = /* @__PURE__ */ Symbol.for("react.suspense"), F = /* @__PURE__ */ Symbol.for("react.suspense_list"), be = /* @__PURE__ */ Symbol.for("react.memo"), ve = /* @__PURE__ */ Symbol.for("react.lazy"), Ke = /* @__PURE__ */ Symbol.for("react.activity"), kt = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), yn = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), x = /* @__PURE__ */ Symbol.for("react.view_transition"), B = /* @__PURE__ */ Symbol.for("react.recoverable"), ae = Symbol.iterator;
  function ie(e) {
    return e === null || typeof e != "object" ? null : (e = ae && e[ae] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var Me = /* @__PURE__ */ Symbol.for("react.client.reference");
  function Se(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === Me ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case ue:
        return "Fragment";
      case qe:
        return "Profiler";
      case Qe:
        return "StrictMode";
      case I:
        return "Suspense";
      case F:
        return "SuspenseList";
      case Ke:
        return "Activity";
      case x:
        return "ViewTransition";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case K:
          return "Portal";
        case De:
          return e.displayName || "Context";
        case pe:
          return (e._context.displayName || "Context") + ".Consumer";
        case k:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case be:
          return t = e.displayName || null, t !== null ? t : Se(e.type) || "Memo";
        case ve:
          t = e._payload, e = e._init;
          try {
            return Se(e(t));
          } catch {
          }
      }
    return null;
  }
  var ke = Array.isArray, ee = i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ce = c.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, on = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, ea = [], ta = -1;
  function qt(e) {
    return { current: e };
  }
  function tt(e) {
    0 > ta || (e.current = ea[ta], ea[ta] = null, ta--);
  }
  function Ze(e, t) {
    ta++, ea[ta] = e.current, e.current = t;
  }
  var Jt = qt(null), Je = qt(null), Rn = qt(null), na = qt(null);
  function Da(e, t) {
    switch (Ze(Rn, t), Ze(Je, e), Ze(Jt, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? jm(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = jm(t), e = Um(t, e);
        else
          switch (e) {
            case "svg":
              e = 1;
              break;
            case "math":
              e = 2;
              break;
            default:
              e = 0;
          }
    }
    tt(Jt), Ze(Jt, e);
  }
  function Ft() {
    tt(Jt), tt(Je), tt(Rn);
  }
  function ri(e) {
    var t = e.memoizedState;
    t !== null && (Fi._currentValue = t.memoizedState, Ze(na, e)), t = Jt.current;
    var n = Um(t, e.type);
    t !== n && (Ze(Je, e), Ze(Jt, n));
  }
  function ja(e) {
    Je.current === e && (tt(Jt), tt(Je)), na.current === e && (tt(na), Fi._currentValue = on);
  }
  var oi, ll;
  function aa(e) {
    if (oi === void 0)
      try {
        throw Error();
      } catch (n) {
        var t = n.stack.trim().match(/\\n( *(at )?)/);
        oi = t && t[1] || "", ll = -1 < n.stack.indexOf(\`
    at\`) ? " (<anonymous>)" : -1 < n.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return \`
\` + oi + e + ll;
  }
  var Pu = !1;
  function ec(e, t) {
    if (!e || Pu) return "";
    Pu = !0;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var q = function() {
                throw Error();
              };
              if (Object.defineProperty(q.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(q, []);
                } catch (V) {
                  var A = V;
                }
                Reflect.construct(e, [], q);
              } else {
                try {
                  q.call();
                } catch (V) {
                  A = V;
                }
                q = !1;
                try {
                  var R = Object.getOwnPropertyDescriptor(
                    e.prototype,
                    "props"
                  );
                  Object.defineProperty(e.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), q = !0, new e();
                } finally {
                  q && (R !== void 0 ? Object.defineProperty(e.prototype, "props", R) : delete e.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (V) {
                A = V;
              }
              (q = e()) && typeof q.catch == "function" && q.catch(function() {
              });
            }
          } catch (V) {
            if (V && A && typeof V.stack == "string")
              return [V.stack, A.stack];
          }
          return [null, null];
        }
      };
      a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var l = Object.getOwnPropertyDescriptor(
        a.DetermineComponentFrameRoot,
        "name"
      );
      l && l.configurable && Object.defineProperty(
        a.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var u = a.DetermineComponentFrameRoot(), d = u[0], g = u[1];
      if (d && g) {
        var p = d.split(\`
\`), z = g.split(\`
\`);
        for (l = a = 0; a < p.length && !p[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; l < z.length && !z[l].includes(
          "DetermineComponentFrameRoot"
        ); )
          l++;
        if (a === p.length || l === z.length)
          for (a = p.length - 1, l = z.length - 1; 1 <= a && 0 <= l && p[a] !== z[l]; )
            l--;
        for (; 1 <= a && 0 <= l; a--, l--)
          if (p[a] !== z[l]) {
            if (a !== 1 || l !== 1)
              do
                if (a--, l--, 0 > l || p[a] !== z[l]) {
                  var D = \`
\` + p[a].replace(" at new ", " at ");
                  return e.displayName && D.includes("<anonymous>") && (D = D.replace("<anonymous>", e.displayName)), D;
                }
              while (1 <= a && 0 <= l);
            break;
          }
      }
    } finally {
      Pu = !1, Error.prepareStackTrace = n;
    }
    return (n = e ? e.displayName || e.name : "") ? aa(n) : "";
  }
  function vv(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return aa(e.type);
      case 16:
        return aa("Lazy");
      case 13:
        return e.child !== t && t !== null ? aa("Suspense Fallback") : aa("Suspense");
      case 19:
        return aa("SuspenseList");
      case 0:
      case 15:
        return ec(e.type, !1);
      case 11:
        return ec(e.type.render, !1);
      case 1:
        return ec(e.type, !0);
      case 31:
        return aa("Activity");
      case 30:
        return aa("ViewTransition");
      default:
        return "";
    }
  }
  function tf(e) {
    try {
      var t = "", n = null;
      do
        t += vv(e, n), n = e, e = e.return;
      while (e);
      return t;
    } catch (a) {
      return \`
Error generating stack: \` + a.message + \`
\` + a.stack;
    }
  }
  var tc = Object.prototype.hasOwnProperty, nc = s.unstable_scheduleCallback, ac = s.unstable_cancelCallback, yv = s.unstable_shouldYield, pv = s.unstable_requestPaint, It = s.unstable_now, bv = s.unstable_getCurrentPriorityLevel, nf = s.unstable_ImmediatePriority, af = s.unstable_UserBlockingPriority, os = s.unstable_NormalPriority, _v = s.unstable_LowPriority, lf = s.unstable_IdlePriority, Sv = s.log, xv = s.unstable_setDisableYieldValue, sl = null, Ht = null;
  function ia(e) {
    if (typeof Sv == "function" && xv(e), Ht && typeof Ht.setStrictMode == "function")
      try {
        Ht.setStrictMode(sl, e);
      } catch {
      }
  }
  var Bt = Math.clz32 ? Math.clz32 : Mv, Tv = Math.log, Av = Math.LN2;
  function Mv(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (Tv(e) / Av | 0) | 0;
  }
  var fs = 256, ds = 262144, hs = 4194304;
  function Ua(e) {
    var t = e & 42;
    if (t !== 0) return t;
    switch (e & -e) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
        return e & -e;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return e & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return e;
    }
  }
  function ms(e, t, n) {
    var a = e.pendingLanes;
    if (a === 0) return 0;
    var l = 0, u = e.suspendedLanes, d = e.pingedLanes;
    e = e.warmLanes;
    var g = a & 134217727;
    return g !== 0 ? (a = g & ~u, a !== 0 ? l = Ua(a) : (d &= g, d !== 0 ? l = Ua(d) : n || (n = g & ~e, n !== 0 && (l = Ua(n))))) : (g = a & ~u, g !== 0 ? l = Ua(g) : d !== 0 ? l = Ua(d) : n || (n = a & ~e, n !== 0 && (l = Ua(n)))), l === 0 ? 0 : t !== 0 && t !== l && (t & u) === 0 && (u = l & -l, n = t & -t, u >= n || u === 32 && (n & 4194048) !== 0) ? t : l;
  }
  function ul(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function sf(e, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var n = e.entangledLanes;
    if (n !== 0)
      for (e = e.entanglements, n &= t; 0 < n; ) {
        var a = 31 - Bt(n), l = 1 << a;
        t |= e[a], n &= ~l;
      }
    return t;
  }
  function kv(e, t) {
    switch (e) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return t + 250;
      case 16:
      case 32:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function uf() {
    var e = hs;
    return hs <<= 1, (hs & 62914560) === 0 && (hs = 4194304), e;
  }
  function ic(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function cl(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function Ev(e, t, n, a, l, u) {
    var d = e.pendingLanes;
    e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
    var g = e.entanglements, p = e.expirationTimes, z = e.hiddenUpdates;
    for (n = d & ~n; 0 < n; ) {
      var D = 31 - Bt(n), q = 1 << D;
      g[D] = 0, p[D] = -1;
      var A = z[D];
      if (A !== null)
        for (z[D] = null, D = 0; D < A.length; D++) {
          var R = A[D];
          R !== null && (R.lane &= -536870913);
        }
      n &= ~q;
    }
    a !== 0 && cf(e, a, 0), u !== 0 && l === 0 && e.tag !== 0 && (e.suspendedLanes |= u & ~(d & ~t));
  }
  function cf(e, t, n) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var a = 31 - Bt(t);
    e.entangledLanes |= t, e.entanglements[a] = e.entanglements[a] | 1073741824 | n & 261930;
  }
  function rf(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var a = 31 - Bt(n), l = 1 << a;
      l & t | e[a] & t && (e[a] |= t), n &= ~l;
    }
  }
  function of(e, t) {
    var n = t & -t;
    return n = (n & 42) !== 0 ? 1 : lc(n), (n & (e.suspendedLanes | t)) !== 0 ? 0 : n;
  }
  function lc(e) {
    switch (e) {
      case 2:
        e = 1;
        break;
      case 8:
        e = 4;
        break;
      case 32:
        e = 16;
        break;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        e = 128;
        break;
      case 268435456:
        e = 134217728;
        break;
      default:
        e = 0;
    }
    return e;
  }
  function sc(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function ff() {
    var e = ce.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : pg(e.type));
  }
  function df(e, t) {
    var n = ce.p;
    try {
      return ce.p = e, t();
    } finally {
      ce.p = n;
    }
  }
  var Dn = Math.random().toString(36).slice(2), dt = "__reactFiber$" + Dn, Et = "__reactProps$" + Dn, fi = "__reactContainer$" + Dn, hf = "__reactEvents$" + Dn, Ov = "__reactListeners$" + Dn, zv = "__reactHandles$" + Dn, mf = "__reactResources$" + Dn, rl = "__reactMarker$" + Dn, gs = "__reactLoad$" + Dn;
  function vs(e) {
    delete e[dt], delete e[Et], delete e[Ov], delete e[zv];
  }
  function wa(e) {
    var t;
    if (t = e[dt]) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[fi] || n[dt]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null)
          for (e = Wm(e); e !== null; ) {
            if (n = e[dt]) return n;
            e = Wm(e);
          }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function di(e) {
    if (e = e[dt] || e[fi]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function ol(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(r(33));
  }
  function hi(e) {
    var t = e[mf];
    return t || (t = e[mf] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function ct(e) {
    e[rl] = !0;
  }
  function gf(e) {
    e[gs] = void 0;
  }
  var vf = /* @__PURE__ */ new Set(), yf = {};
  function qa(e, t) {
    mi(e, t), mi(e + "Capture", t);
  }
  function mi(e, t) {
    for (yf[e] = t, e = 0; e < t.length; e++)
      vf.add(t[e]);
  }
  var Nv = RegExp(
    "^[:A-Z_a-z\\\\u00C0-\\\\u00D6\\\\u00D8-\\\\u00F6\\\\u00F8-\\\\u02FF\\\\u0370-\\\\u037D\\\\u037F-\\\\u1FFF\\\\u200C-\\\\u200D\\\\u2070-\\\\u218F\\\\u2C00-\\\\u2FEF\\\\u3001-\\\\uD7FF\\\\uF900-\\\\uFDCF\\\\uFDF0-\\\\uFFFD][:A-Z_a-z\\\\u00C0-\\\\u00D6\\\\u00D8-\\\\u00F6\\\\u00F8-\\\\u02FF\\\\u0370-\\\\u037D\\\\u037F-\\\\u1FFF\\\\u200C-\\\\u200D\\\\u2070-\\\\u218F\\\\u2C00-\\\\u2FEF\\\\u3001-\\\\uD7FF\\\\uF900-\\\\uFDCF\\\\uFDF0-\\\\uFFFD\\\\-.0-9\\\\u00B7\\\\u0300-\\\\u036F\\\\u203F-\\\\u2040]*$"
  ), pf = {}, bf = {};
  function Cv(e) {
    return tc.call(bf, e) ? !0 : tc.call(pf, e) ? !1 : Nv.test(e) ? bf[e] = !0 : (pf[e] = !0, !1);
  }
  var Ue = !1;
  function _f() {
    var e = Ue;
    return Ue = !1, e;
  }
  function ys(e, t, n) {
    if (Cv(t))
      if (n === null) e.removeAttribute(t);
      else {
        switch (typeof n) {
          case "undefined":
          case "function":
          case "symbol":
            e.removeAttribute(t);
            return;
          case "boolean":
            var a = t.toLowerCase().slice(0, 5);
            if (a !== "data-" && a !== "aria-") {
              e.removeAttribute(t);
              return;
            }
        }
        e.setAttribute(t, n);
      }
  }
  function ps(e, t, n) {
    if (n === null) e.removeAttribute(t);
    else {
      switch (typeof n) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(t);
          return;
      }
      e.setAttribute(t, n);
    }
  }
  function jn(e, t, n, a) {
    if (a === null) e.removeAttribute(n);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(n);
          return;
      }
      e.setAttributeNS(t, n, a);
    }
  }
  function Yt(e) {
    switch (typeof e) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return e;
      case "object":
        return e;
      default:
        return "";
    }
  }
  function Sf(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function Rv(e, t, n) {
    var a = Object.getOwnPropertyDescriptor(
      e.constructor.prototype,
      t
    );
    if (!e.hasOwnProperty(t) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
      var l = a.get, u = a.set;
      return Object.defineProperty(e, t, {
        configurable: !0,
        get: function() {
          return l.call(this);
        },
        set: function(d) {
          n = "" + d, u.call(this, d);
        }
      }), Object.defineProperty(e, t, {
        enumerable: a.enumerable
      }), {
        getValue: function() {
          return n;
        },
        setValue: function(d) {
          n = "" + d;
        },
        stopTracking: function() {
          e._valueTracker = null, delete e[t];
        }
      };
    }
  }
  function uc(e) {
    if (!e._valueTracker) {
      var t = Sf(e) ? "checked" : "value";
      e._valueTracker = Rv(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function xf(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(), a = "";
    return e && (a = Sf(e) ? e.checked ? "true" : "false" : e.value), e = a, e !== n ? (t.setValue(e), !0) : !1;
  }
  var Dv = /[\\n"\\\\]/g;
  function Wt(e) {
    return e.replace(
      Dv,
      function(t) {
        return "\\\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function cc(e, t, n, a, l, u, d, g) {
    e.name = "", d != null && typeof d != "function" && typeof d != "symbol" && typeof d != "boolean" ? e.type = d : e.removeAttribute("type"), t != null ? d === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Yt(t)) : e.value !== "" + Yt(t) && (e.value = "" + Yt(t)) : d !== "submit" && d !== "reset" || e.removeAttribute("value"), t != null ? d === "number" && e.value == t ? rc(e, Yt(e.value)) : rc(e, Yt(t)) : n != null ? rc(e, Yt(n)) : a != null && e.removeAttribute("value"), l == null && u != null && (e.defaultChecked = !!u), l != null && (e.checked = l && typeof l != "function" && typeof l != "symbol"), g != null && typeof g != "function" && typeof g != "symbol" && typeof g != "boolean" ? e.name = "" + Yt(g) : e.removeAttribute("name");
  }
  function Tf(e, t, n, a, l, u, d, g) {
    if (u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (e.type = u), t != null || n != null) {
      if (!(u !== "submit" && u !== "reset" || t != null)) {
        uc(e);
        return;
      }
      n = n != null ? "" + Yt(n) : "", t = t != null ? "" + Yt(t) : n, g || t === e.value || (e.value = t), e.defaultValue = t;
    }
    a = a ?? l, a = typeof a != "function" && typeof a != "symbol" && !!a, e.checked = g ? e.checked : !!a, e.defaultChecked = !!a, d != null && typeof d != "function" && typeof d != "symbol" && typeof d != "boolean" && (e.name = d), uc(e);
  }
  function rc(e, t) {
    e.defaultValue !== "" + t && (e.defaultValue = "" + t);
  }
  function gi(e, t, n, a) {
    if (e = e.options, t) {
      t = {};
      for (var l = 0; l < n.length; l++)
        t["$" + n[l]] = !0;
      for (n = 0; n < e.length; n++)
        l = t.hasOwnProperty("$" + e[n].value), e[n].selected !== l && (e[n].selected = l), l && a && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + Yt(n), t = null, l = 0; l < e.length; l++) {
        if (e[l].value === n) {
          e[l].selected = !0, a && (e[l].defaultSelected = !0);
          return;
        }
        t !== null || e[l].disabled || (t = e[l]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Af(e, t, n) {
    if (t != null && (t = "" + Yt(t), t !== e.value && (e.value = t), n == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = n != null ? "" + Yt(n) : "";
  }
  function Mf(e, t, n, a) {
    if (t == null) {
      if (a != null) {
        if (n != null) throw Error(r(92));
        if (ke(a)) {
          if (1 < a.length) throw Error(r(93));
          a = a[0];
        }
        n = a;
      }
      n == null && (n = ""), t = n;
    }
    n = Yt(t), e.defaultValue = n, a = e.textContent, a === n && a !== "" && a !== null && (e.value = a), uc(e);
  }
  function vi(e, t) {
    if (t) {
      var n = e.firstChild;
      if (n && n === e.lastChild && n.nodeType === 3) {
        n.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var jv = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function kf(e, t, n) {
    var a = t.indexOf("--") === 0;
    n == null || typeof n == "boolean" || n === "" ? a ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : a ? e.setProperty(t, n) : typeof n != "number" || n === 0 || jv.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
  }
  function Ef(e, t, n) {
    if (t != null && typeof t != "object")
      throw Error(r(62));
    if (e = e.style, n != null) {
      for (var a in n)
        !n.hasOwnProperty(a) || t != null && t.hasOwnProperty(a) || (a.indexOf("--") === 0 ? e.setProperty(a, "") : a === "float" ? e.cssFloat = "" : e[a] = "", Ue = !0);
      for (var l in t)
        a = t[l], t.hasOwnProperty(l) && n[l] !== a && (kf(e, l, a), Ue = !0);
    } else
      for (var u in t)
        t.hasOwnProperty(u) && kf(e, u, t[u]);
  }
  function oc(e) {
    if (e.indexOf("-") === -1) return !1;
    switch (e) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var Uv = /* @__PURE__ */ new Map([
    ["acceptCharset", "accept-charset"],
    ["htmlFor", "for"],
    ["httpEquiv", "http-equiv"],
    ["crossOrigin", "crossorigin"],
    ["accentHeight", "accent-height"],
    ["alignmentBaseline", "alignment-baseline"],
    ["arabicForm", "arabic-form"],
    ["baselineShift", "baseline-shift"],
    ["capHeight", "cap-height"],
    ["clipPath", "clip-path"],
    ["clipRule", "clip-rule"],
    ["colorInterpolation", "color-interpolation"],
    ["colorInterpolationFilters", "color-interpolation-filters"],
    ["colorProfile", "color-profile"],
    ["colorRendering", "color-rendering"],
    ["dominantBaseline", "dominant-baseline"],
    ["enableBackground", "enable-background"],
    ["fillOpacity", "fill-opacity"],
    ["fillRule", "fill-rule"],
    ["floodColor", "flood-color"],
    ["floodOpacity", "flood-opacity"],
    ["fontFamily", "font-family"],
    ["fontSize", "font-size"],
    ["fontSizeAdjust", "font-size-adjust"],
    ["fontStretch", "font-stretch"],
    ["fontStyle", "font-style"],
    ["fontVariant", "font-variant"],
    ["fontWeight", "font-weight"],
    ["glyphName", "glyph-name"],
    ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
    ["glyphOrientationVertical", "glyph-orientation-vertical"],
    ["horizAdvX", "horiz-adv-x"],
    ["horizOriginX", "horiz-origin-x"],
    ["imageRendering", "image-rendering"],
    ["letterSpacing", "letter-spacing"],
    ["lightingColor", "lighting-color"],
    ["markerEnd", "marker-end"],
    ["markerMid", "marker-mid"],
    ["markerStart", "marker-start"],
    ["maskType", "mask-type"],
    ["overlinePosition", "overline-position"],
    ["overlineThickness", "overline-thickness"],
    ["paintOrder", "paint-order"],
    ["panose-1", "panose-1"],
    ["pointerEvents", "pointer-events"],
    ["renderingIntent", "rendering-intent"],
    ["shapeRendering", "shape-rendering"],
    ["stopColor", "stop-color"],
    ["stopOpacity", "stop-opacity"],
    ["strikethroughPosition", "strikethrough-position"],
    ["strikethroughThickness", "strikethrough-thickness"],
    ["strokeDasharray", "stroke-dasharray"],
    ["strokeDashoffset", "stroke-dashoffset"],
    ["strokeLinecap", "stroke-linecap"],
    ["strokeLinejoin", "stroke-linejoin"],
    ["strokeMiterlimit", "stroke-miterlimit"],
    ["strokeOpacity", "stroke-opacity"],
    ["strokeWidth", "stroke-width"],
    ["textAnchor", "text-anchor"],
    ["textDecoration", "text-decoration"],
    ["textRendering", "text-rendering"],
    ["transformOrigin", "transform-origin"],
    ["underlinePosition", "underline-position"],
    ["underlineThickness", "underline-thickness"],
    ["unicodeBidi", "unicode-bidi"],
    ["unicodeRange", "unicode-range"],
    ["unitsPerEm", "units-per-em"],
    ["vAlphabetic", "v-alphabetic"],
    ["vHanging", "v-hanging"],
    ["vIdeographic", "v-ideographic"],
    ["vMathematical", "v-mathematical"],
    ["vectorEffect", "vector-effect"],
    ["vertAdvY", "vert-adv-y"],
    ["vertOriginX", "vert-origin-x"],
    ["vertOriginY", "vert-origin-y"],
    ["wordSpacing", "word-spacing"],
    ["writingMode", "writing-mode"],
    ["xmlnsXlink", "xmlns:xlink"],
    ["xHeight", "x-height"]
  ]), wv = /^[\\u0000-\\u001F ]*j[\\r\\n\\t]*a[\\r\\n\\t]*v[\\r\\n\\t]*a[\\r\\n\\t]*s[\\r\\n\\t]*c[\\r\\n\\t]*r[\\r\\n\\t]*i[\\r\\n\\t]*p[\\r\\n\\t]*t[\\r\\n\\t]*:/i;
  function bs(e) {
    return wv.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function pn() {
  }
  var fc = null;
  function dc(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var yi = null, pi = null;
  function Of(e) {
    var t = di(e);
    if (t && (e = t.stateNode)) {
      var n = e[Et] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (cc(
            e,
            n.value,
            n.defaultValue,
            n.defaultValue,
            n.checked,
            n.defaultChecked,
            n.type,
            n.name
          ), t = n.name, n.type === "radio" && t != null) {
            for (n = e; n.parentNode; ) n = n.parentNode;
            for (n = n.querySelectorAll(
              'input[name="' + Wt(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < n.length; t++) {
              var a = n[t];
              if (a !== e && a.form === e.form) {
                var l = a[Et] || null;
                if (!l) throw Error(r(90));
                cc(
                  a,
                  l.value,
                  l.defaultValue,
                  l.defaultValue,
                  l.checked,
                  l.defaultChecked,
                  l.type,
                  l.name
                );
              }
            }
            for (t = 0; t < n.length; t++)
              a = n[t], a.form === e.form && xf(a);
          }
          break e;
        case "textarea":
          Af(e, n.value, n.defaultValue);
          break e;
        case "select":
          t = n.value, t != null && gi(e, !!n.multiple, t, !1);
      }
    }
  }
  var hc = !1;
  function zf(e, t, n) {
    if (hc) return e(t, n);
    hc = !0;
    try {
      var a = e(t);
      return a;
    } finally {
      if (hc = !1, (yi !== null || pi !== null) && (bu(), yi && (t = yi, e = pi, pi = yi = null, Of(t), e)))
        for (t = 0; t < e.length; t++) Of(e[t]);
    }
  }
  function fl(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var a = n[Et] || null;
    if (a === null) return null;
    n = a[t];
    e: switch (t) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (a = !a.disabled) || (e = e.type, a = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !a;
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (n && typeof n != "function")
      throw Error(
        r(231, t, typeof n)
      );
    return n;
  }
  var Un = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), mc = !1;
  if (Un)
    try {
      var dl = {};
      Object.defineProperty(dl, "passive", {
        get: function() {
          mc = !0;
        }
      }), window.addEventListener("test", dl, dl), window.removeEventListener("test", dl, dl);
    } catch {
      mc = !1;
    }
  var la = null, gc = null, _s = null;
  function Nf() {
    if (_s) return _s;
    var e, t = gc, n = t.length, a, l = "value" in la ? la.value : la.textContent, u = l.length;
    for (e = 0; e < n && t[e] === l[e]; e++) ;
    var d = n - e;
    for (a = 1; a <= d && t[n - a] === l[u - a]; a++) ;
    return _s = l.slice(e, 1 < a ? 1 - a : void 0);
  }
  function Ss(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function xs() {
    return !0;
  }
  function Cf() {
    return !1;
  }
  function _t(e) {
    function t(n, a, l, u, d) {
      this._reactName = n, this._targetInst = l, this.type = a, this.nativeEvent = u, this.target = d, this.currentTarget = null;
      for (var g in e)
        e.hasOwnProperty(g) && (n = e[g], this[g] = n ? n(u) : u[g]);
      return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? xs : Cf, this.isPropagationStopped = Cf, this;
    }
    return G(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var n = this.nativeEvent;
        n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = xs);
      },
      stopPropagation: function() {
        var n = this.nativeEvent;
        n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = xs);
      },
      persist: function() {
      },
      isPersistent: xs
    }), t;
  }
  var sa = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Ts = _t(sa), hl = G({}, sa, { view: 0, detail: 0 }), qv = _t(hl), vc, yc, ml, As = G({}, hl, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: bc,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== ml && (ml && e.type === "mousemove" ? (vc = e.screenX - ml.screenX, yc = e.screenY - ml.screenY) : yc = vc = 0, ml = e), vc);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : yc;
    }
  }), Rf = _t(As), Iv = G({}, As, { dataTransfer: 0 }), Hv = _t(Iv), Bv = G({}, hl, { relatedTarget: 0 }), pc = _t(Bv), Yv = G({}, sa, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Zv = _t(Yv), Vv = G({}, sa, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), Xv = _t(Vv), Lv = G({}, sa, { data: 0 }), Df = _t(Lv), Gv = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
  }, Qv = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
  }, Kv = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function $v(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = Kv[e]) ? !!t[e] : !1;
  }
  function bc() {
    return $v;
  }
  var Jv = G({}, hl, {
    key: function(e) {
      if (e.key) {
        var t = Gv[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = Ss(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Qv[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: bc,
    charCode: function(e) {
      return e.type === "keypress" ? Ss(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? Ss(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), Fv = _t(Jv), Wv = G({}, As, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0
  }), jf = _t(Wv), Pv = G({}, sa, { submitter: 0 }), ey = _t(Pv), ty = G({}, hl, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: bc
  }), ny = _t(ty), ay = G({}, sa, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), iy = _t(ay), ly = G({}, As, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), sy = _t(ly), uy = G({}, sa, {
    newState: 0,
    oldState: 0,
    source: 0
  }), cy = _t(uy), ry = [9, 13, 27, 32], _c = Un && "CompositionEvent" in window, gl = null;
  Un && "documentMode" in document && (gl = document.documentMode);
  var oy = Un && "TextEvent" in window && !gl, Uf = Un && (!_c || gl && 8 < gl && 11 >= gl), wf = " ", qf = !1;
  function If(e, t) {
    switch (e) {
      case "keyup":
        return ry.indexOf(t.keyCode) !== -1;
      case "keydown":
        return t.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function Hf(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var bi = !1;
  function fy(e, t) {
    switch (e) {
      case "compositionend":
        return Hf(t);
      case "keypress":
        return t.which !== 32 ? null : (qf = !0, wf);
      case "textInput":
        return e = t.data, e === wf && qf ? null : e;
      default:
        return null;
    }
  }
  function dy(e, t) {
    if (bi)
      return e === "compositionend" || !_c && If(e, t) ? (e = Nf(), _s = gc = la = null, bi = !1, e) : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
          if (t.char && 1 < t.char.length)
            return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return Uf && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var hy = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0
  };
  function Bf(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!hy[e.type] : t === "textarea";
  }
  function Yf(e, t, n, a) {
    yi ? pi ? pi.push(a) : pi = [a] : yi = a, t = Mu(t, "onChange"), 0 < t.length && (n = new Ts(
      "onChange",
      "change",
      null,
      n,
      a
    ), e.push({ event: n, listeners: t }));
  }
  var vl = null, yl = null;
  function my(e) {
    Om(e, 0);
  }
  function Ms(e) {
    var t = ol(e);
    if (xf(t)) return e;
  }
  function Zf(e, t) {
    if (e === "change") return t;
  }
  var Vf = !1;
  if (Un) {
    var Sc;
    if (Un) {
      var xc = "oninput" in document;
      if (!xc) {
        var Xf = document.createElement("div");
        Xf.setAttribute("oninput", "return;"), xc = typeof Xf.oninput == "function";
      }
      Sc = xc;
    } else Sc = !1;
    Vf = Sc && (!document.documentMode || 9 < document.documentMode);
  }
  function Lf() {
    vl && (vl.detachEvent("onpropertychange", Gf), yl = vl = null);
  }
  function Gf(e) {
    if (e.propertyName === "value" && Ms(yl)) {
      var t = [];
      Yf(
        t,
        yl,
        e,
        dc(e)
      ), zf(my, t);
    }
  }
  function gy(e, t, n) {
    e === "focusin" ? (Lf(), vl = t, yl = n, vl.attachEvent("onpropertychange", Gf)) : e === "focusout" && Lf();
  }
  function vy(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return Ms(yl);
  }
  function yy(e, t) {
    if (e === "click") return Ms(t);
  }
  function py(e, t) {
    if (e === "input" || e === "change")
      return Ms(t);
  }
  function by(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var Zt = typeof Object.is == "function" ? Object.is : by;
  function pl(e, t) {
    if (Zt(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var n = Object.keys(e), a = Object.keys(t);
    if (n.length !== a.length) return !1;
    for (a = 0; a < n.length; a++) {
      var l = n[a];
      if (!tc.call(t, l) || !Zt(e[l], t[l]))
        return !1;
    }
    return !0;
  }
  function Tc(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function Qf(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Kf(e, t) {
    var n = Qf(e);
    e = 0;
    for (var a; n; ) {
      if (n.nodeType === 3) {
        if (a = e + n.textContent.length, e <= t && a >= t)
          return { node: n, offset: t - e };
        e = a;
      }
      e: {
        for (; n; ) {
          if (n.nextSibling) {
            n = n.nextSibling;
            break e;
          }
          n = n.parentNode;
        }
        n = void 0;
      }
      n = Qf(n);
    }
  }
  function $f(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? $f(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Jf(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var t = Tc(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = Tc(e.document);
    }
    return t;
  }
  function Ac(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var _y = Un && "documentMode" in document && 11 >= document.documentMode, _i = null, Mc = null, bl = null, kc = !1;
  function Ff(e, t, n) {
    var a = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    kc || _i == null || _i !== Tc(a) || (a = _i, "selectionStart" in a && Ac(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), bl && pl(bl, a) || (bl = a, a = Mu(Mc, "onSelect"), 0 < a.length && (t = new Ts(
      "onSelect",
      "select",
      null,
      t,
      n
    ), e.push({ event: t, listeners: a }), t.target = _i)));
  }
  function Ia(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var Si = {
    animationend: Ia("Animation", "AnimationEnd"),
    animationiteration: Ia("Animation", "AnimationIteration"),
    animationstart: Ia("Animation", "AnimationStart"),
    transitionrun: Ia("Transition", "TransitionRun"),
    transitionstart: Ia("Transition", "TransitionStart"),
    transitioncancel: Ia("Transition", "TransitionCancel"),
    transitionend: Ia("Transition", "TransitionEnd")
  }, Ec = {}, Wf = {};
  Un && (Wf = document.createElement("div").style, "AnimationEvent" in window || (delete Si.animationend.animation, delete Si.animationiteration.animation, delete Si.animationstart.animation), "TransitionEvent" in window || delete Si.transitionend.transition);
  function Ha(e) {
    if (Ec[e]) return Ec[e];
    if (!Si[e]) return e;
    var t = Si[e], n;
    for (n in t)
      if (t.hasOwnProperty(n) && n in Wf)
        return Ec[e] = t[n];
    return e;
  }
  var Pf = Ha("animationend"), ed = Ha("animationiteration"), td = Ha("animationstart"), Sy = Ha("transitionrun"), xy = Ha("transitionstart"), Ty = Ha("transitioncancel"), nd = Ha("transitionend"), ad = /* @__PURE__ */ new Map(), Oc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Oc.push("scrollEnd");
  function fn(e, t) {
    ad.set(e, t), qa(t, [e]);
  }
  var Ay = 0;
  function wn(e, t) {
    if (e.name != null && e.name !== "auto") return e.name;
    if (t.autoName !== null) return t.autoName;
    e = gn.identifierPrefix;
    var n = Ay++;
    return e = "_" + e + "t_" + n.toString(32) + "_", t.autoName = e;
  }
  function id(e) {
    if (e == null || typeof e == "string")
      return e;
    var t = null, n = Yi;
    if (n !== null)
      for (var a = 0; a < n.length; a++) {
        var l = e[n[a]];
        if (l != null) {
          if (l === "none") return "none";
          t = t == null ? l : t + (" " + l);
        }
      }
    return t ?? e.default;
  }
  function qn(e, t) {
    return e = id(e), t = id(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
  }
  var ks = typeof reportError == "function" ? reportError : function(e) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var t = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof e == "object" && e !== null && typeof e.message == "string" ? String(e.message) : String(e),
        error: e
      });
      if (!window.dispatchEvent(t)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", e);
      return;
    }
    console.error(e);
  }, Pt = [], xi = 0, zc = 0;
  function Es() {
    for (var e = xi, t = zc = xi = 0; t < e; ) {
      var n = Pt[t];
      Pt[t++] = null;
      var a = Pt[t];
      Pt[t++] = null;
      var l = Pt[t];
      Pt[t++] = null;
      var u = Pt[t];
      if (Pt[t++] = null, a !== null && l !== null) {
        var d = a.pending;
        d === null ? l.next = l : (l.next = d.next, d.next = l), a.pending = l;
      }
      u !== 0 && ld(n, l, u);
    }
  }
  function Os(e, t, n, a) {
    Pt[xi++] = e, Pt[xi++] = t, Pt[xi++] = n, Pt[xi++] = a, zc |= a, e.lanes |= a, e = e.alternate, e !== null && (e.lanes |= a);
  }
  function Nc(e, t, n, a) {
    return Os(e, t, n, a), zs(e);
  }
  function Ba(e, t) {
    return Os(e, null, null, t), zs(e);
  }
  function ld(e, t, n) {
    e.lanes |= n;
    var a = e.alternate;
    a !== null && (a.lanes |= n);
    for (var l = !1, u = e.return; u !== null; )
      u.childLanes |= n, a = u.alternate, a !== null && (a.childLanes |= n), u.tag === 22 && (e = u.stateNode, e === null || e._visibility & 1 || (l = !0)), e = u, u = u.return;
    return e.tag === 3 ? (u = e.stateNode, l && t !== null && (l = 31 - Bt(n), e = u.hiddenUpdates, a = e[l], a === null ? e[l] = [t] : a.push(t), t.lane = n | 536870912), u) : null;
  }
  function zs(e) {
    if (50 < Yl)
      throw Yl = 0, pu = null, Error(r(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var Ti = {};
  function My(e, t, n, a) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Ot(e, t, n, a) {
    return new My(e, t, n, a);
  }
  function Cc(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function In(e, t) {
    var n = e.alternate;
    return n === null ? (n = Ot(
      e.tag,
      t,
      e.key,
      e.mode
    ), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 1206910976, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
  }
  function sd(e, t) {
    e.flags &= 1206910978;
    var n = e.alternate;
    return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function Ns(e, t, n, a, l, u) {
    var d = 0;
    if (a = e, typeof a == "function") Cc(a) && (d = 1);
    else if (typeof a == "string")
      d = P0(
        e,
        n,
        Jt.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (a) {
        case Ke:
          return e = Ot(31, n, t, l), e.elementType = Ke, e.lanes = u, e;
        case ue:
          return Ya(n.children, l, u, t);
        case Qe:
          d = 8, l |= 24;
          break;
        case qe:
          return e = Ot(12, n, t, l | 2), e.elementType = qe, e.lanes = u, e;
        case I:
          return e = Ot(13, n, t, l), e.elementType = I, e.lanes = u, e;
        case F:
          return e = Ot(19, n, t, l), e.elementType = F, e.lanes = u, e;
        case kt:
        case x:
          return e = l | 32, e = Ot(30, n, t, e), e.elementType = x, e.lanes = u, e.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, e;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case De:
                d = 10;
                break e;
              case pe:
                d = 9;
                break e;
              case k:
                d = 11;
                break e;
              case be:
                d = 14;
                break e;
              case ve:
                d = 16, a = null;
                break e;
            }
          d = 29, n = Error(
            r(130, e === null ? "null" : typeof e, "")
          ), a = null;
      }
    return t = Ot(d, n, t, l), t.elementType = e, t.type = a, t.lanes = u, t;
  }
  function Ya(e, t, n, a) {
    return e = Ot(7, e, a, t), e.lanes = n, e;
  }
  function Rc(e, t, n) {
    return e = Ot(6, e, null, t), e.lanes = n, e;
  }
  function ud(e) {
    var t = Ot(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function Dc(e, t, n) {
    return t = Ot(
      4,
      e.children !== null ? e.children : [],
      e.key,
      t
    ), t.lanes = n, t.stateNode = {
      containerInfo: e.containerInfo,
      pendingChildren: null,
      implementation: e.implementation
    }, t;
  }
  var cd = /* @__PURE__ */ new WeakMap();
  function en(e, t) {
    if (typeof e == "object" && e !== null) {
      var n = cd.get(e);
      return n !== void 0 ? n : (t = {
        value: e,
        source: t,
        stack: tf(t)
      }, cd.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: tf(t)
    };
  }
  var Ai = [], Mi = 0, Cs = null, _l = 0, tn = [], nn = 0, ua = null, bn = 1, _n = "";
  function Hn(e, t) {
    Ai[Mi++] = _l, Ai[Mi++] = Cs, Cs = e, _l = t;
  }
  function rd(e, t, n) {
    tn[nn++] = bn, tn[nn++] = _n, tn[nn++] = ua, ua = e;
    var a = bn;
    e = _n;
    var l = 32 - Bt(a) - 1;
    a &= ~(1 << l), n += 1;
    var u = 32 - Bt(t) + l;
    if (30 < u) {
      var d = l - l % 5;
      u = (a & (1 << d) - 1).toString(32), a >>= d, l -= d, bn = 1 << 32 - Bt(t) + l | n << l | a, _n = u + e;
    } else
      bn = 1 << u | n << l | a, _n = e;
  }
  function Rs(e) {
    e.return !== null && (Hn(e, 1), rd(e, 1, 0));
  }
  function jc(e) {
    for (; e === Cs; )
      Cs = Ai[--Mi], Ai[Mi] = null, _l = Ai[--Mi], Ai[Mi] = null;
    for (; e === ua; )
      ua = tn[--nn], tn[nn] = null, _n = tn[--nn], tn[nn] = null, bn = tn[--nn], tn[nn] = null;
  }
  function od(e, t) {
    tn[nn++] = bn, tn[nn++] = _n, tn[nn++] = ua, bn = t.id, _n = t.overflow, ua = e;
  }
  var rt = null, Le = null, _e = !1, ca = null, an = !1, Uc = Error(r(519));
  function ra(e) {
    var t = Error(
      r(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Sl(en(t, e)), Uc;
  }
  function fd(e) {
    var t = e.stateNode, n = e.type, a = e.memoizedProps;
    switch (t[dt] = e, t[Et] = a, n) {
      case "dialog":
        Te("cancel", t), Te("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        Te("load", t);
        break;
      case "video":
      case "audio":
        for (n = 0; n < Vl.length; n++)
          Te(Vl[n], t);
        break;
      case "source":
        Te("error", t);
        break;
      case "img":
      case "image":
      case "link":
        Te("error", t), Te("load", t);
        break;
      case "details":
        Te("toggle", t);
        break;
      case "input":
        Te("invalid", t), Tf(
          t,
          a.value,
          a.defaultValue,
          a.checked,
          a.defaultChecked,
          a.type,
          a.name,
          !0
        );
        break;
      case "select":
        Te("invalid", t);
        break;
      case "textarea":
        Te("invalid", t), Mf(t, a.value, a.defaultValue, a.children);
    }
    n = a.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || a.suppressHydrationWarning === !0 || Rm(t.textContent, n) ? (a.popover != null && (Te("beforetoggle", t), Te("toggle", t)), a.onScroll != null && Te("scroll", t), a.onScrollEnd != null && Te("scrollend", t), a.onClick != null && (t.onclick = pn), t = !0) : t = !1, t || ra(e, !0);
  }
  function Ds(e) {
    for (rt = e.return; rt; )
      switch (rt.tag) {
        case 5:
        case 31:
        case 13:
          an = !1;
          return;
        case 27:
        case 3:
          an = !0;
          return;
        default:
          rt = rt.return;
      }
  }
  function ki(e) {
    if (e !== rt) return !1;
    if (!_e) return Ds(e), _e = !0, !1;
    var t = e.tag, n;
    if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = !(n !== "form" && n !== "button") || fo(e.type, e.memoizedProps)), n = !n), n && Le && ra(e), Ds(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(317));
      Le = Fm(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(317));
      Le = Fm(e);
    } else
      t === 27 ? (t = Le, Ma(e.type) ? (e = So, So = null, Le = e) : Le = t) : Le = rt ? sn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Za() {
    Le = rt = null, _e = !1;
  }
  function wc() {
    var e = ca;
    return e !== null && (Ct === null ? Ct = e : Ct.push.apply(
      Ct,
      e
    ), ca = null), e;
  }
  function Sl(e) {
    ca === null ? ca = [e] : ca.push(e);
  }
  var qc = qt(null), Va = null, Bn = null;
  function oa(e, t, n) {
    Ze(qc, t._currentValue), t._currentValue = n;
  }
  function Yn(e) {
    e._currentValue = qc.current, tt(qc);
  }
  function js(e, t, n) {
    for (; e !== null; ) {
      var a = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, a !== null && (a.childLanes |= t)) : a !== null && (a.childLanes & t) !== t && (a.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function Ic(e, t, n, a) {
    var l = e.child;
    for (l !== null && (l.return = e); l !== null; ) {
      var u = l.dependencies;
      if (u !== null) {
        var d = l.child;
        u = u.firstContext;
        e: for (; u !== null; ) {
          var g = u;
          u = l;
          for (var p = 0; p < t.length; p++)
            if (g.context === t[p]) {
              u.lanes |= n, g = u.alternate, g !== null && (g.lanes |= n), js(
                u.return,
                n,
                e
              ), a || (d = null);
              break e;
            }
          u = g.next;
        }
      } else if (l.tag === 18) {
        if (d = l.return, d === null) throw Error(r(341));
        d.lanes |= n, u = d.alternate, u !== null && (u.lanes |= n), js(d, n, e), d = null;
      } else
        l.tag === 13 && l.memoizedState !== null && l.memoizedState.dehydrated === null ? (l.lanes |= n, d = l.alternate, d !== null && (d.lanes |= n), js(
          l.return,
          n,
          e
        ), d = l.child, d = d !== null ? d.sibling : null) : d = l.child;
      if (d !== null) d.return = l;
      else
        for (d = l; d !== null; ) {
          if (d === e) {
            d = null;
            break;
          }
          if (l = d.sibling, l !== null) {
            l.return = d.return, d = l;
            break;
          }
          d = d.return;
        }
      l = d;
    }
  }
  function Xa(e, t, n, a) {
    e = null;
    for (var l = t, u = !1; l !== null; ) {
      if (!u) {
        if ((l.flags & 524288) !== 0) u = !0;
        else if ((l.flags & 262144) !== 0) break;
      }
      if (l.tag === 10) {
        var d = l.alternate;
        if (d === null) throw Error(r(387));
        if (d = d.memoizedProps, d !== null) {
          var g = l.type;
          Zt(l.pendingProps.value, d.value) || (e !== null ? e.push(g) : e = [g]);
        }
      } else if (l === na.current) {
        if (d = l.alternate, d === null) throw Error(r(387));
        d.memoizedState.memoizedState !== l.memoizedState.memoizedState && (e !== null ? e.push(Fi) : e = [Fi]);
      }
      l = l.return;
    }
    return e !== null && Ic(
      t,
      e,
      n,
      a
    ), t.flags |= 262144, e !== null;
  }
  function Us(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!Zt(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function La(e) {
    Va = e, Bn = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function ht(e) {
    return dd(Va, e);
  }
  function ws(e, t) {
    return Va === null && La(e), dd(e, t);
  }
  function dd(e, t) {
    var n = t._currentValue;
    if (t = { context: t, memoizedValue: n, next: null }, Bn === null) {
      if (e === null) throw Error(r(308));
      Bn = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else Bn = Bn.next = t;
    return n;
  }
  var ky = typeof AbortController < "u" ? AbortController : function() {
    var e = [], t = this.signal = {
      aborted: !1,
      addEventListener: function(n, a) {
        e.push(a);
      }
    };
    this.abort = function() {
      t.aborted = !0, e.forEach(function(n) {
        return n();
      });
    };
  }, Ey = s.unstable_scheduleCallback, Oy = s.unstable_NormalPriority, nt = {
    $$typeof: De,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Hc() {
    return {
      controller: new ky(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function xl(e) {
    e.refCount--, e.refCount === 0 && Ey(Oy, function() {
      e.controller.abort();
    });
  }
  function hd(e, t) {
    if ((e.pendingLanes & 4194048) !== 0) {
      var n = e.transitionTypes;
      for (n === null && (n = e.transitionTypes = []), e = 0; e < t.length; e++) {
        var a = t[e];
        n.indexOf(a) === -1 && n.push(a);
      }
    }
  }
  var Tl = null;
  function zy(e) {
    var t = e.transitionTypes;
    return e.transitionTypes = null, t;
  }
  var Al = null, Bc = 0, Ga = 0, Ei = null;
  function Ny(e, t) {
    if (Al === null) {
      var n = Al = [];
      Bc = 0, Ga = no(), Ei = {
        status: "pending",
        value: void 0,
        then: function(a) {
          n.push(a);
        }
      };
    }
    return Bc++, t.then(md, md), t;
  }
  function md() {
    if (--Bc === 0 && (Tl = null, Al !== null)) {
      Ei !== null && (Ei.status = "fulfilled");
      var e = Al;
      Al = null, Ga = 0, Ei = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function Cy(e, t) {
    var n = [], a = {
      status: "pending",
      value: null,
      reason: null,
      then: function(l) {
        n.push(l);
      }
    };
    return e.then(
      function() {
        a.status = "fulfilled", a.value = t;
        for (var l = 0; l < n.length; l++) (0, n[l])(t);
      },
      function(l) {
        for (a.status = "rejected", a.reason = l, l = 0; l < n.length; l++)
          (0, n[l])(void 0);
      }
    ), a;
  }
  var gd = ee.S;
  ee.S = function(e, t) {
    if (um = It(), typeof t == "object" && t !== null && typeof t.then == "function" && Ny(e, t), Tl !== null)
      for (var n = Li; n !== null; )
        hd(n, Tl), n = n.next;
    if (n = e.types, n !== null) {
      for (var a = Li; a !== null; )
        hd(a, n), a = a.next;
      if (Ga !== 0) {
        a = Tl, a === null && (a = Tl = []);
        for (var l = 0; l < n.length; l++) {
          var u = n[l];
          a.indexOf(u) === -1 && a.push(u);
        }
      }
    }
    gd !== null && gd(e, t);
  };
  var Qa = qt(null);
  function Yc() {
    var e = Qa.current;
    return e !== null ? e : Xe.pooledCache;
  }
  function qs(e, t) {
    t === null ? Ze(Qa, Qa.current) : Ze(Qa, t.pool);
  }
  function vd() {
    var e = Yc();
    return e === null ? null : { parent: nt._currentValue, pool: e };
  }
  var Oi = Error(r(460)), Zc = Error(r(474)), Is = Error(r(542)), Hs = { then: function() {
  } };
  function yd(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function pd(e, t, n) {
    switch (n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then(pn, pn), t = n), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, _d(e), e === void 0 && !("reason" in t) ? Error(r(600)) : e;
      default:
        if (typeof t.status == "string") t.then(pn, pn);
        else {
          if (e = Xe, e !== null && 100 < e.shellSuspendCounter)
            throw Error(r(482));
          e = t, e.status = "pending", e.then(
            function(a) {
              if (t.status === "pending") {
                var l = t;
                l.status = "fulfilled", l.value = a;
              }
            },
            function(a) {
              if (t.status === "pending") {
                var l = t;
                l.status = "rejected", l.reason = a;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw e = t.reason, _d(e), e;
        }
        throw $a = t, Oi;
    }
  }
  function Ka(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (n) {
      throw n !== null && typeof n == "object" && typeof n.then == "function" ? ($a = n, Oi) : n;
    }
  }
  var $a = null;
  function bd() {
    if ($a === null) throw Error(r(459));
    var e = $a;
    return $a = null, e;
  }
  function _d(e) {
    if (e === Oi || e === Is)
      throw Error(r(483));
  }
  var zi = null, Ml = 0;
  function Bs(e) {
    var t = Ml;
    return Ml += 1, zi === null && (zi = []), pd(zi, e, t);
  }
  function fa(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function Ys(e, t) {
    throw t.$$typeof === W ? Error(r(525)) : (e = Object.prototype.toString.call(t), Error(
      r(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function Sd(e) {
    function t(E, _) {
      if (e) {
        var C = E.deletions;
        C === null ? (E.deletions = [_], E.flags |= 16) : C.push(_);
      }
    }
    function n(E, _) {
      if (!e) return null;
      for (; _ !== null; )
        t(E, _), _ = _.sibling;
      return null;
    }
    function a(E) {
      for (var _ = /* @__PURE__ */ new Map(); E !== null; )
        E.key === null ? _.set(E.index, E) : _.set(E.key, E), E = E.sibling;
      return _;
    }
    function l(E, _) {
      return E = In(E, _), E.index = 0, E.sibling = null, E;
    }
    function u(E, _, C) {
      return E.index = C, e ? (C = E.alternate, C !== null ? (C = C.index, C < _ ? (E.flags |= 2, _) : C) : (E.flags |= 134217730, _)) : (E.flags |= 1048576, _);
    }
    function d(E) {
      return e && E.alternate === null && (E.flags |= 134217730), E;
    }
    function g(E, _, C, w) {
      return _ === null || _.tag !== 6 ? (_ = Rc(C, E.mode, w), _.return = E, _) : (_ = l(_, C), _.return = E, _);
    }
    function p(E, _, C, w) {
      var $ = C.type;
      return $ === ue ? (E = D(
        E,
        _,
        C.props.children,
        w,
        C.key
      ), fa(E, C), E) : _ !== null && (_.elementType === $ || typeof $ == "object" && $ !== null && $.$$typeof === ve && Ka($) === _.type) ? (_ = l(_, C.props), fa(_, C), _.return = E, _) : (_ = Ns(
        C.type,
        C.key,
        C.props,
        null,
        E.mode,
        w
      ), fa(_, C), _.return = E, _);
    }
    function z(E, _, C, w) {
      return _ === null || _.tag !== 4 || _.stateNode.containerInfo !== C.containerInfo || _.stateNode.implementation !== C.implementation ? (_ = Dc(C, E.mode, w), _.return = E, _) : (_ = l(_, C.children || []), _.return = E, _);
    }
    function D(E, _, C, w, $) {
      return _ === null || _.tag !== 7 ? (_ = Ya(
        C,
        E.mode,
        w,
        $
      ), _.return = E, _) : (_ = l(_, C), _.return = E, _);
    }
    function q(E, _, C) {
      if (typeof _ == "string" && _ !== "" || typeof _ == "number" || typeof _ == "bigint")
        return _ = Rc(
          "" + _,
          E.mode,
          C
        ), _.return = E, _;
      if (typeof _ == "object" && _ !== null) {
        switch (_.$$typeof) {
          case Ce:
            return C = Ns(
              _.type,
              _.key,
              _.props,
              null,
              E.mode,
              C
            ), fa(C, _), C.return = E, C;
          case K:
            return _ = Dc(
              _,
              E.mode,
              C
            ), _.return = E, _;
          case ve:
            return _ = Ka(_), q(E, _, C);
        }
        if (ke(_) || ie(_))
          return _ = Ya(
            _,
            E.mode,
            C,
            null
          ), _.return = E, _;
        if (typeof _.then == "function")
          return q(E, Bs(_), C);
        if (_.$$typeof === De)
          return q(
            E,
            ws(E, _),
            C
          );
        Ys(E, _);
      }
      return null;
    }
    function A(E, _, C, w) {
      var $ = _ !== null ? _.key : null;
      if (typeof C == "string" && C !== "" || typeof C == "number" || typeof C == "bigint")
        return $ !== null ? null : g(E, _, "" + C, w);
      if (typeof C == "object" && C !== null) {
        switch (C.$$typeof) {
          case Ce:
            return C.key === $ ? p(E, _, C, w) : null;
          case K:
            return C.key === $ ? z(E, _, C, w) : null;
          case ve:
            return C = Ka(C), A(E, _, C, w);
        }
        if (ke(C) || ie(C))
          return $ !== null ? null : D(E, _, C, w, null);
        if (typeof C.then == "function")
          return A(
            E,
            _,
            Bs(C),
            w
          );
        if (C.$$typeof === De)
          return A(
            E,
            _,
            ws(E, C),
            w
          );
        Ys(E, C);
      }
      return null;
    }
    function R(E, _, C, w, $) {
      if (typeof w == "string" && w !== "" || typeof w == "number" || typeof w == "bigint")
        return E = E.get(C) || null, g(_, E, "" + w, $);
      if (typeof w == "object" && w !== null) {
        switch (w.$$typeof) {
          case Ce:
            return E = E.get(
              w.key === null ? C : w.key
            ) || null, p(_, E, w, $);
          case K:
            return E = E.get(
              w.key === null ? C : w.key
            ) || null, z(_, E, w, $);
          case ve:
            return w = Ka(w), R(
              E,
              _,
              C,
              w,
              $
            );
        }
        if (ke(w) || ie(w))
          return E = E.get(C) || null, D(_, E, w, $, null);
        if (typeof w.then == "function")
          return R(
            E,
            _,
            C,
            Bs(w),
            $
          );
        if (w.$$typeof === De)
          return R(
            E,
            _,
            C,
            ws(_, w),
            $
          );
        Ys(_, w);
      }
      return null;
    }
    function V(E, _, C, w) {
      for (var $ = null, Oe = null, le = _, se = _ = 0, lt = null; le !== null && se < C.length; se++) {
        le.index > se ? (lt = le, le = null) : lt = le.sibling;
        var Re = A(
          E,
          le,
          C[se],
          w
        );
        if (Re === null) {
          le === null && (le = lt);
          break;
        }
        e && le && Re.alternate === null && t(E, le), _ = u(Re, _, se), Oe === null ? $ = Re : Oe.sibling = Re, Oe = Re, le = lt;
      }
      if (se === C.length)
        return n(E, le), _e && Hn(E, se), $;
      if (le === null) {
        for (; se < C.length; se++)
          le = q(E, C[se], w), le !== null && (_ = u(
            le,
            _,
            se
          ), Oe === null ? $ = le : Oe.sibling = le, Oe = le);
        return _e && Hn(E, se), $;
      }
      for (le = a(le); se < C.length; se++)
        lt = R(
          le,
          E,
          se,
          C[se],
          w
        ), lt !== null && (e && (Re = lt.alternate, Re !== null && le.delete(Re.key === null ? se : Re.key)), _ = u(
          lt,
          _,
          se
        ), Oe === null ? $ = lt : Oe.sibling = lt, Oe = lt);
      return e && le.forEach(function(Na) {
        return t(E, Na);
      }), _e && Hn(E, se), $;
    }
    function P(E, _, C, w) {
      if (C == null) throw Error(r(151));
      for (var $ = null, Oe = null, le = _, se = _ = 0, lt = null, Re = C.next(); le !== null && !Re.done; se++, Re = C.next()) {
        le.index > se ? (lt = le, le = null) : lt = le.sibling;
        var Na = A(E, le, Re.value, w);
        if (Na === null) {
          le === null && (le = lt);
          break;
        }
        e && le && Na.alternate === null && t(E, le), _ = u(Na, _, se), Oe === null ? $ = Na : Oe.sibling = Na, Oe = Na, le = lt;
      }
      if (Re.done)
        return n(E, le), _e && Hn(E, se), $;
      if (le === null) {
        for (; !Re.done; se++, Re = C.next())
          Re = q(E, Re.value, w), Re !== null && (_ = u(Re, _, se), Oe === null ? $ = Re : Oe.sibling = Re, Oe = Re);
        return _e && Hn(E, se), $;
      }
      for (le = a(le); !Re.done; se++, Re = C.next())
        Re = R(le, E, se, Re.value, w), Re !== null && (e && (lt = Re.alternate, lt !== null && le.delete(
          lt.key === null ? se : lt.key
        )), _ = u(Re, _, se), Oe === null ? $ = Re : Oe.sibling = Re, Oe = Re);
      return e && le.forEach(function(fp) {
        return t(E, fp);
      }), _e && Hn(E, se), $;
    }
    function ge(E, _, C, w) {
      if (typeof C == "object" && C !== null && C.type === ue && C.key === null && C.props.ref === void 0 && (C = C.props.children), typeof C == "object" && C !== null) {
        switch (C.$$typeof) {
          case Ce:
            e: {
              for (var $ = C.key; _ !== null; ) {
                if (_.key === $) {
                  if ($ = C.type, $ === ue) {
                    if (_.tag === 7) {
                      n(
                        E,
                        _.sibling
                      ), w = l(
                        _,
                        C.props.children
                      ), fa(w, C), w.return = E, E = w;
                      break e;
                    }
                  } else if (_.elementType === $ || typeof $ == "object" && $ !== null && $.$$typeof === ve && Ka($) === _.type) {
                    n(
                      E,
                      _.sibling
                    ), w = l(_, C.props), fa(w, C), w.return = E, E = w;
                    break e;
                  }
                  n(E, _);
                  break;
                } else t(E, _);
                _ = _.sibling;
              }
              C.type === ue ? (w = Ya(
                C.props.children,
                E.mode,
                w,
                C.key
              ), fa(w, C), w.return = E, E = w) : (w = Ns(
                C.type,
                C.key,
                C.props,
                null,
                E.mode,
                w
              ), fa(w, C), w.return = E, E = w);
            }
            return d(E);
          case K:
            e: {
              for ($ = C.key; _ !== null; ) {
                if (_.key === $)
                  if (_.tag === 4 && _.stateNode.containerInfo === C.containerInfo && _.stateNode.implementation === C.implementation) {
                    n(
                      E,
                      _.sibling
                    ), w = l(_, C.children || []), w.return = E, E = w;
                    break e;
                  } else {
                    n(E, _);
                    break;
                  }
                else t(E, _);
                _ = _.sibling;
              }
              w = Dc(C, E.mode, w), w.return = E, E = w;
            }
            return d(E);
          case ve:
            return C = Ka(C), ge(
              E,
              _,
              C,
              w
            );
        }
        if (ke(C))
          return V(
            E,
            _,
            C,
            w
          );
        if (ie(C)) {
          if ($ = ie(C), typeof $ != "function") throw Error(r(150));
          return C = $.call(C), P(
            E,
            _,
            C,
            w
          );
        }
        if (typeof C.then == "function")
          return ge(
            E,
            _,
            Bs(C),
            w
          );
        if (C.$$typeof === De)
          return ge(
            E,
            _,
            ws(E, C),
            w
          );
        Ys(E, C);
      }
      return typeof C == "string" && C !== "" || typeof C == "number" || typeof C == "bigint" ? (C = "" + C, _ !== null && _.tag === 6 ? (n(E, _.sibling), w = l(_, C), w.return = E, E = w) : (n(E, _), w = Rc(C, E.mode, w), w.return = E, E = w), d(E)) : n(E, _);
    }
    return function(E, _, C, w) {
      try {
        Ml = 0;
        var $ = ge(
          E,
          _,
          C,
          w
        );
        return zi = null, $;
      } catch (le) {
        if (le === Oi || le === Is) throw le;
        var Oe = Ot(29, le, null, E.mode);
        return Oe.lanes = w, Oe.return = E, Oe;
      }
    };
  }
  var Ja = Sd(!0), xd = Sd(!1), da = !1;
  function Vc(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Xc(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function ha(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function ma(e, t, n) {
    var a = e.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (we & 2) !== 0) {
      var l = a.pending;
      return l === null ? t.next = t : (t.next = l.next, l.next = t), a.pending = t, t = zs(e), ld(e, null, n), t;
    }
    return Os(e, a, t, n), zs(e);
  }
  function kl(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194048) !== 0)) {
      var a = t.lanes;
      a &= e.pendingLanes, n |= a, t.lanes = n, rf(e, n);
    }
  }
  function Lc(e, t) {
    var n = e.updateQueue, a = e.alternate;
    if (a !== null && (a = a.updateQueue, n === a)) {
      var l = null, u = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var d = {
            lane: n.lane,
            tag: n.tag,
            payload: n.payload,
            callback: null,
            next: null
          };
          u === null ? l = u = d : u = u.next = d, n = n.next;
        } while (n !== null);
        u === null ? l = u = t : u = u.next = t;
      } else l = u = t;
      n = {
        baseState: a.baseState,
        firstBaseUpdate: l,
        lastBaseUpdate: u,
        shared: a.shared,
        callbacks: a.callbacks
      }, e.updateQueue = n;
      return;
    }
    e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
  }
  var Gc = !1;
  function El() {
    if (Gc) {
      var e = Ei;
      if (e !== null) throw e;
    }
  }
  function Ol(e, t, n, a) {
    Gc = !1;
    var l = e.updateQueue;
    da = !1;
    var u = l.firstBaseUpdate, d = l.lastBaseUpdate, g = l.shared.pending;
    if (g !== null) {
      l.shared.pending = null;
      var p = g, z = p.next;
      p.next = null, d === null ? u = z : d.next = z, d = p;
      var D = e.alternate;
      D !== null && (D = D.updateQueue, g = D.lastBaseUpdate, g !== d && (g === null ? D.firstBaseUpdate = z : g.next = z, D.lastBaseUpdate = p));
    }
    if (u !== null) {
      var q = l.baseState;
      d = 0, D = z = p = null, g = u;
      do {
        var A = g.lane & -536870913, R = A !== g.lane;
        if (R ? (Ee & A) === A : (a & A) === A) {
          A !== 0 && A === Ga && (Gc = !0), D !== null && (D = D.next = {
            lane: 0,
            tag: g.tag,
            payload: g.payload,
            callback: null,
            next: null
          });
          e: {
            var V = e, P = g;
            A = t;
            var ge = n;
            switch (P.tag) {
              case 1:
                if (V = P.payload, typeof V == "function") {
                  q = V.call(ge, q, A);
                  break e;
                }
                q = V;
                break e;
              case 3:
                V.flags = V.flags & -65537 | 128;
              case 0:
                if (V = P.payload, A = typeof V == "function" ? V.call(ge, q, A) : V, A == null) break e;
                q = G({}, q, A);
                break e;
              case 2:
                da = !0;
            }
          }
          A = g.callback, A !== null && (e.flags |= 64, R && (e.flags |= 8192), R = l.callbacks, R === null ? l.callbacks = [A] : R.push(A));
        } else
          R = {
            lane: A,
            tag: g.tag,
            payload: g.payload,
            callback: g.callback,
            next: null
          }, D === null ? (z = D = R, p = q) : D = D.next = R, d |= A;
        if (g = g.next, g === null) {
          if (g = l.shared.pending, g === null)
            break;
          R = g, g = R.next, R.next = null, l.lastBaseUpdate = R, l.shared.pending = null;
        }
      } while (!0);
      D === null && (p = q), l.baseState = p, l.firstBaseUpdate = z, l.lastBaseUpdate = D, u === null && (l.shared.lanes = 0), Sa |= d, e.lanes = d, e.memoizedState = q;
    }
  }
  function Td(e, t) {
    if (typeof e != "function")
      throw Error(r(191, e));
    e.call(t);
  }
  function Ad(e, t) {
    var n = e.callbacks;
    if (n !== null)
      for (e.callbacks = null, e = 0; e < n.length; e++)
        Td(n[e], t);
  }
  var ga = qt(null), Zs = qt(0);
  function Md(e, t) {
    e = Gn, Ze(Zs, e), Ze(ga, t), Gn = e | t.baseLanes;
  }
  function Qc() {
    Ze(Zs, Gn), Ze(ga, ga.current);
  }
  function Kc() {
    Gn = Zs.current, tt(ga), tt(Zs);
  }
  var mt = qt(null), bt = null;
  function va(e) {
    var t = e.alternate;
    Ze(gt, gt.current & 1), Ze(mt, e), bt === null && (t === null || ga.current !== null || t.memoizedState !== null) && (bt = e);
  }
  function $c(e) {
    Ze(gt, gt.current), Ze(mt, e), bt === null && (bt = e);
  }
  function kd(e) {
    e.tag === 22 ? (Ze(gt, gt.current), Ze(mt, e), bt === null && (bt = e)) : ya();
  }
  function ya() {
    Ze(gt, gt.current), Ze(mt, mt.current);
  }
  function Vt(e) {
    tt(mt), bt === e && (bt = null), tt(gt);
  }
  var gt = qt(0);
  function zl(e, t) {
    Ze(mt, mt.current), Ze(gt, t);
  }
  function Jc(e) {
    tt(gt), tt(mt), bt === e && (bt = null);
  }
  function Vs(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var n = t.memoizedState;
        if (n !== null && (n = n.dehydrated, n === null || bo(n) || _o(n)))
          return t;
      } else if (t.tag === 19 && t.memoizedProps.revealOrder !== "independent") {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        t.child.return = t, t = t.child;
        continue;
      }
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return null;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
    return null;
  }
  var Zn = 0, me = null, Ve = null, at = null, Xs = !1, Ni = !1, Fa = !1, Ls = 0, Nl = 0, Ci = null, Ry = 0;
  function We() {
    throw Error(r(321));
  }
  function Fc(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++)
      if (!Zt(e[n], t[n])) return !1;
    return !0;
  }
  function Wc(e, t, n, a, l, u) {
    return Zn = u, me = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, ee.H = e === null || e.memoizedState === null ? rh : oh, Fa = !1, u = n(a, l), Fa = !1, Ni && (u = Od(
      t,
      n,
      a,
      l
    )), Ed(e), u;
  }
  function Ed(e) {
    ee.H = Ws;
    var t = Ve !== null && Ve.next !== null;
    if (Zn = 0, at = Ve = me = null, Xs = !1, Nl = 0, Ci = null, t) throw Error(r(300));
    e === null || it || (e = e.dependencies, e !== null && Us(e) && (it = !0));
  }
  function Od(e, t, n, a) {
    me = e;
    var l = 0;
    do {
      if (Ni && (Ci = null), Nl = 0, Ni = !1, 25 <= l) throw Error(r(301));
      if (l += 1, at = Ve = null, e.updateQueue != null) {
        var u = e.updateQueue;
        u.lastEffect = null, u.events = null, u.stores = null, u.memoCache != null && (u.memoCache.index = 0);
      }
      ee.H = By, u = t(n, a);
    } while (Ni);
    return u;
  }
  function Dy() {
    var e = ee.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? Cl(t) : t, e = e.useState()[0], (Ve !== null ? Ve.memoizedState : null) !== e && (me.flags |= 1024), t;
  }
  function Pc() {
    var e = Ls !== 0;
    return Ls = 0, e;
  }
  function er(e, t, n) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
  }
  function tr(e) {
    if (Xs) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      Xs = !1;
    }
    Zn = 0, at = Ve = me = null, Ni = !1, Nl = Ls = 0, Ci = null;
  }
  function St() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return at === null ? me.memoizedState = at = e : at = at.next = e, at;
  }
  function et() {
    if (Ve === null) {
      var e = me.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Ve.next;
    var t = at === null ? me.memoizedState : at.next;
    if (t !== null)
      at = t, Ve = e;
    else {
      if (e === null)
        throw me.alternate === null ? Error(r(467)) : Error(r(310));
      Ve = e, e = {
        memoizedState: Ve.memoizedState,
        baseState: Ve.baseState,
        baseQueue: Ve.baseQueue,
        queue: Ve.queue,
        next: null
      }, at === null ? me.memoizedState = at = e : at = at.next = e;
    }
    return at;
  }
  function Gs() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Cl(e) {
    var t = Nl;
    return Nl += 1, Ci === null && (Ci = []), e = pd(Ci, e, t), t = me, (at === null ? t.memoizedState : at.next) === null && (t = t.alternate, ee.H = t === null || t.memoizedState === null ? rh : oh), e;
  }
  function Qs(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return Cl(e);
      if (e.$$typeof === B) return;
      if (e.$$typeof === De) return ht(e);
    }
    throw Error(r(438, String(e)));
  }
  function nr(e) {
    var t = null, n = me.updateQueue;
    if (n !== null && (t = n.memoCache), t == null) {
      var a = me.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (t = {
        data: a.data.map(function(l) {
          return l.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), n === null && (n = Gs(), me.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0)
      for (n = t.data[t.index] = Array(e), a = 0; a < e; a++)
        n[a] = yn;
    return t.index++, n;
  }
  function Vn(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Ks(e) {
    var t = et();
    return ar(t, Ve, e);
  }
  function ar(e, t, n) {
    var a = e.queue;
    if (a === null) throw Error(r(311));
    a.lastRenderedReducer = n;
    var l = e.baseQueue, u = a.pending;
    if (u !== null) {
      if (l !== null) {
        var d = l.next;
        l.next = u.next, u.next = d;
      }
      t.baseQueue = l = u, a.pending = null;
    }
    if (u = e.baseState, l === null) e.memoizedState = u;
    else {
      t = l.next;
      var g = d = null, p = null, z = t, D = !1;
      do {
        var q = z.lane & -536870913;
        if (q !== z.lane ? (Ee & q) === q : (Zn & q) === q) {
          var A = z.revertLane;
          if (A === 0)
            p !== null && (p = p.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: z.action,
              hasEagerState: z.hasEagerState,
              eagerState: z.eagerState,
              next: null
            }), q === Ga && (D = !0);
          else if ((Zn & A) === A) {
            z = z.next, A === Ga && (D = !0);
            continue;
          } else
            q = {
              lane: 0,
              revertLane: z.revertLane,
              gesture: null,
              action: z.action,
              hasEagerState: z.hasEagerState,
              eagerState: z.eagerState,
              next: null
            }, p === null ? (g = p = q, d = u) : p = p.next = q, me.lanes |= A, Sa |= A;
          q = z.action, Fa && n(u, q), u = z.hasEagerState ? z.eagerState : n(u, q);
        } else
          A = {
            lane: q,
            revertLane: z.revertLane,
            gesture: z.gesture,
            action: z.action,
            hasEagerState: z.hasEagerState,
            eagerState: z.eagerState,
            next: null
          }, p === null ? (g = p = A, d = u) : p = p.next = A, me.lanes |= q, Sa |= q;
        z = z.next;
      } while (z !== null && z !== t);
      if (p === null ? d = u : p.next = g, !Zt(u, e.memoizedState) && (it = !0, D && (n = Ei, n !== null)))
        throw n;
      e.memoizedState = u, e.baseState = d, e.baseQueue = p, a.lastRenderedState = u;
    }
    return l === null && (a.lanes = 0), [e.memoizedState, a.dispatch];
  }
  function ir(e) {
    var t = et(), n = t.queue;
    if (n === null) throw Error(r(311));
    n.lastRenderedReducer = e;
    var a = n.dispatch, l = n.pending, u = t.memoizedState;
    if (l !== null) {
      n.pending = null;
      var d = l = l.next;
      do
        u = e(u, d.action), d = d.next;
      while (d !== l);
      Zt(u, t.memoizedState) || (it = !0), t.memoizedState = u, t.baseQueue === null && (t.baseState = u), n.lastRenderedState = u;
    }
    return [u, a];
  }
  function zd(e, t, n) {
    var a = me, l = et(), u = _e;
    if (u) {
      if (n === void 0) throw Error(r(407));
      n = n();
    } else n = t();
    var d = !Zt(
      (Ve || l).memoizedState,
      n
    );
    if (d && (l.memoizedState = n, it = !0), l = l.queue, ur(Rd.bind(null, a, l, e), [
      e
    ]), e = l.getSnapshot !== t || d || at !== null && (at.memoizedState.tag & 1) !== 0, Ri(
      e ? 9 : 8,
      { destroy: void 0 },
      Cd.bind(null, a, l, n, t),
      null
    ), e) {
      if (a.flags |= 2048, Xe === null) throw Error(r(349));
      u || (Zn & 127) !== 0 || Nd(a, t, n);
    }
    return n;
  }
  function Nd(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = me.updateQueue, t === null ? (t = Gs(), me.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function Cd(e, t, n, a) {
    t.value = n, t.getSnapshot = a, Dd(t) && jd(e);
  }
  function Rd(e, t, n) {
    return n(function() {
      Dd(t) && jd(e);
    });
  }
  function Dd(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !Zt(e, n);
    } catch {
      return !0;
    }
  }
  function jd(e) {
    var t = Ba(e, 2);
    t !== null && Rt(t, e, 2);
  }
  function lr(e) {
    var t = St();
    if (typeof e == "function") {
      var n = e;
      if (e = n(), Fa) {
        ia(!0);
        try {
          n();
        } finally {
          ia(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = e, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Vn,
      lastRenderedState: e
    }, t;
  }
  function Ud(e, t, n, a) {
    return e.baseState = n, ar(
      e,
      Ve,
      typeof a == "function" ? a : Vn
    );
  }
  function jy(e, t, n, a, l) {
    if (Fs(e)) throw Error(r(485));
    if (e = t.action, e !== null) {
      var u = {
        payload: l,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(d) {
          u.listeners.push(d);
        }
      };
      ee.T !== null ? n(!0) : u.isTransition = !1, a(u), n = t.pending, n === null ? (u.next = t.pending = u, wd(t, u)) : (u.next = n.next, t.pending = n.next = u);
    }
  }
  function wd(e, t) {
    var n = t.action, a = t.payload, l = e.state;
    if (t.isTransition) {
      var u = ee.T, d = {};
      d.types = u !== null ? u.types : null, ee.T = d;
      try {
        var g = n(l, a), p = ee.S;
        p !== null && p(d, g), qd(e, t, g);
      } catch (z) {
        sr(e, t, z);
      } finally {
        u !== null && d.types !== null && (u.types = d.types), ee.T = u;
      }
    } else
      try {
        u = n(l, a), qd(e, t, u);
      } catch (z) {
        sr(e, t, z);
      }
  }
  function qd(e, t, n) {
    n !== null && typeof n == "object" && typeof n.then == "function" ? n.then(
      function(a) {
        Id(e, t, a);
      },
      function(a) {
        return sr(e, t, a);
      }
    ) : Id(e, t, n);
  }
  function Id(e, t, n) {
    t.status = "fulfilled", t.value = n, Hd(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, wd(e, n)));
  }
  function sr(e, t, n) {
    var a = e.pending;
    if (e.pending = null, a !== null) {
      a = a.next;
      do
        t.status = "rejected", t.reason = n, Hd(t), t = t.next;
      while (t !== a);
    }
    e.action = null;
  }
  function Hd(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function Bd(e, t) {
    return t;
  }
  function Yd(e, t) {
    if (_e) {
      var n = Xe.formState;
      if (n !== null) {
        e: {
          var a = me;
          if (_e) {
            if (Le) {
              t: {
                for (var l = Le, u = an; l.nodeType !== 8; ) {
                  if (!u) {
                    l = null;
                    break t;
                  }
                  if (l = sn(
                    l.nextSibling
                  ), l === null) {
                    l = null;
                    break t;
                  }
                }
                u = l.data, l = u === "F!" || u === "F" ? l : null;
              }
              if (l) {
                Le = sn(
                  l.nextSibling
                ), a = l.data === "F!";
                break e;
              }
            }
            ra(a);
          }
          a = !1;
        }
        a && (t = n[0]);
      }
    }
    return n = St(), n.memoizedState = n.baseState = t, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Bd,
      lastRenderedState: t
    }, n.queue = a, n = sh.bind(
      null,
      me,
      a
    ), a.dispatch = n, a = lr(!1), u = dr.bind(
      null,
      me,
      !1,
      a.queue
    ), a = St(), l = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, a.queue = l, n = jy.bind(
      null,
      me,
      l,
      u,
      n
    ), l.dispatch = n, a.memoizedState = e, [t, n, !1];
  }
  function Zd(e) {
    var t = et();
    return Vd(t, Ve, e);
  }
  function Vd(e, t, n) {
    if (t = ar(
      e,
      t,
      Bd
    )[0], e = Ks(Vn)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var a = Cl(t);
      } catch (d) {
        throw d === Oi ? Is : d;
      }
    else a = t;
    t = et();
    var l = t.queue, u = l.dispatch;
    return n !== t.memoizedState && (me.flags |= 2048, Ri(
      9,
      { destroy: void 0 },
      Uy.bind(null, l, n),
      null
    )), [a, u, e];
  }
  function Uy(e, t) {
    e.action = t;
  }
  function Xd(e) {
    var t = et(), n = Ve;
    if (n !== null)
      return Vd(t, n, e);
    et(), t = t.memoizedState, n = et();
    var a = n.queue.dispatch;
    return n.memoizedState = e, [t, a, !1];
  }
  function Ri(e, t, n, a) {
    return e = { tag: e, create: n, deps: a, inst: t, next: null }, t = me.updateQueue, t === null && (t = Gs(), me.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (a = n.next, n.next = e, e.next = a, t.lastEffect = e), e;
  }
  function Ld() {
    return et().memoizedState;
  }
  function $s(e, t, n, a) {
    var l = St();
    me.flags |= e, l.memoizedState = Ri(
      1 | t,
      { destroy: void 0 },
      n,
      a === void 0 ? null : a
    );
  }
  function Js(e, t, n, a) {
    var l = et();
    a = a === void 0 ? null : a;
    var u = l.memoizedState.inst;
    Ve !== null && a !== null && Fc(a, Ve.memoizedState.deps) ? l.memoizedState = Ri(t, u, n, a) : (me.flags |= e, l.memoizedState = Ri(
      1 | t,
      u,
      n,
      a
    ));
  }
  function Gd(e, t) {
    $s(8390656, 8, e, t);
  }
  function ur(e, t) {
    Js(2048, 8, e, t);
  }
  function wy(e) {
    me.flags |= 4;
    var t = me.updateQueue;
    if (t === null)
      t = Gs(), me.updateQueue = t, t.events = [e];
    else {
      var n = t.events;
      n === null ? t.events = [e] : n.push(e);
    }
  }
  function Qd(e) {
    var t = et().memoizedState;
    return wy({ ref: t, nextImpl: e }), function() {
      if ((we & 2) !== 0) throw Error(r(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function Kd(e, t) {
    return Js(4, 2, e, t);
  }
  function $d(e, t) {
    return Js(4, 4, e, t);
  }
  function Jd(e, t) {
    if (typeof t == "function") {
      e = e();
      var n = t(e);
      return function() {
        typeof n == "function" ? n() : t(null);
      };
    }
    if (t != null)
      return e = e(), t.current = e, function() {
        t.current = null;
      };
  }
  function Fd(e, t, n) {
    n = n != null ? n.concat([e]) : null, Js(4, 4, Jd.bind(null, t, e), n);
  }
  function cr() {
  }
  function Wd(e, t) {
    var n = et();
    t = t === void 0 ? null : t;
    var a = n.memoizedState;
    return t !== null && Fc(t, a[1]) ? a[0] : (n.memoizedState = [e, t], e);
  }
  function Pd(e, t) {
    var n = et();
    t = t === void 0 ? null : t;
    var a = n.memoizedState;
    if (t !== null && Fc(t, a[1]))
      return a[0];
    if (a = e(), Fa) {
      ia(!0);
      try {
        e();
      } finally {
        ia(!1);
      }
    }
    return n.memoizedState = [a, t], a;
  }
  function rr(e, t, n) {
    return n === void 0 || (Zn & 1073741824) !== 0 && (Ee & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = n, e = rm(), me.lanes |= e, Sa |= e, n);
  }
  function eh(e, t, n, a) {
    return Zt(n, t) ? n : ga.current !== null ? (e = rr(e, n, a), Zt(e, t) || (it = !0), e) : (Zn & 106) === 0 || (Zn & 1073741824) !== 0 && (Ee & 261930) === 0 ? (it = !0, e.memoizedState = n) : (e = rm(), me.lanes |= e, Sa |= e, t);
  }
  function th(e, t, n, a, l) {
    var u = ce.p;
    ce.p = u !== 0 && 8 > u ? u : 8;
    var d = ee.T, g = {};
    g.types = d !== null ? d.types : null, ee.T = g, dr(e, !1, t, n);
    try {
      var p = l(), z = ee.S;
      if (z !== null && z(g, p), p !== null && typeof p == "object" && typeof p.then == "function") {
        var D = Cy(
          p,
          a
        );
        Rl(
          e,
          t,
          D,
          Qt(e)
        );
      } else
        Rl(
          e,
          t,
          a,
          Qt(e)
        );
    } catch (q) {
      Rl(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: q },
        Qt()
      );
    } finally {
      ce.p = u, d !== null && g.types !== null && (d.types = g.types), ee.T = d;
    }
  }
  function qy() {
  }
  function or(e, t, n, a) {
    if (e.tag !== 5) throw Error(r(476));
    var l = nh(e).queue;
    th(
      e,
      l,
      t,
      on,
      n === null ? qy : function() {
        return ah(e), n(a);
      }
    );
  }
  function nh(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: on,
      baseState: on,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Vn,
        lastRenderedState: on
      },
      next: null
    };
    var n = {};
    return t.next = {
      memoizedState: n,
      baseState: n,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Vn,
        lastRenderedState: n
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function ah(e) {
    var t = nh(e);
    t.next === null && (t = e.alternate.memoizedState), Rl(
      e,
      t.next.queue,
      {},
      Qt()
    );
  }
  function fr() {
    return ht(Fi);
  }
  function ih() {
    return et().memoizedState;
  }
  function lh() {
    return et().memoizedState;
  }
  function Iy(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var n = Qt();
          e = ha(n);
          var a = ma(t, e, n);
          a !== null && (Rt(a, t, n), kl(a, t, n)), t = { cache: Hc() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function Hy(e, t, n) {
    var a = Qt();
    n = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Fs(e) ? uh(t, n) : (n = Nc(e, t, n, a), n !== null && (Rt(n, e, a), ch(n, t, a)));
  }
  function sh(e, t, n) {
    var a = Qt();
    Rl(e, t, n, a);
  }
  function Rl(e, t, n, a) {
    var l = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (Fs(e)) uh(t, l);
    else {
      var u = e.alternate;
      if (e.lanes === 0 && (u === null || u.lanes === 0) && (u = t.lastRenderedReducer, u !== null))
        try {
          var d = t.lastRenderedState, g = u(d, n);
          if (l.hasEagerState = !0, l.eagerState = g, Zt(g, d))
            return Os(e, t, l, 0), Xe === null && Es(), !1;
        } catch {
        }
      if (n = Nc(e, t, l, a), n !== null)
        return Rt(n, e, a), ch(n, t, a), !0;
    }
    return !1;
  }
  function dr(e, t, n, a) {
    if (a = {
      lane: 2,
      revertLane: no(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Fs(e)) {
      if (t) throw Error(r(479));
    } else
      t = Nc(
        e,
        n,
        a,
        2
      ), t !== null && Rt(t, e, 2);
  }
  function Fs(e) {
    var t = e.alternate;
    return e === me || t !== null && t === me;
  }
  function uh(e, t) {
    Ni = Xs = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function ch(e, t, n) {
    if ((n & 4194048) !== 0) {
      var a = t.lanes;
      a &= e.pendingLanes, n |= a, t.lanes = n, rf(e, n);
    }
  }
  var Ws = {
    readContext: ht,
    use: Qs,
    useCallback: We,
    useContext: We,
    useEffect: We,
    useImperativeHandle: We,
    useLayoutEffect: We,
    useInsertionEffect: We,
    useMemo: We,
    useReducer: We,
    useRef: We,
    useState: We,
    useDebugValue: We,
    useDeferredValue: We,
    useTransition: We,
    useSyncExternalStore: We,
    useId: We,
    useHostTransitionStatus: We,
    useFormState: We,
    useActionState: We,
    useOptimistic: We,
    useMemoCache: We,
    useCacheRefresh: We,
    useEffectEvent: We
  }, rh = {
    readContext: ht,
    use: Qs,
    useCallback: function(e, t) {
      return St().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: ht,
    useEffect: Gd,
    useImperativeHandle: function(e, t, n) {
      n = n != null ? n.concat([e]) : null, $s(
        4194308,
        4,
        Jd.bind(null, t, e),
        n
      );
    },
    useLayoutEffect: function(e, t) {
      return $s(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      $s(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var n = St();
      t = t === void 0 ? null : t;
      var a = e();
      if (Fa) {
        ia(!0);
        try {
          e();
        } finally {
          ia(!1);
        }
      }
      return n.memoizedState = [a, t], a;
    },
    useReducer: function(e, t, n) {
      var a = St();
      if (n !== void 0) {
        var l = n(t);
        if (Fa) {
          ia(!0);
          try {
            n(t);
          } finally {
            ia(!1);
          }
        }
      } else l = t;
      return a.memoizedState = a.baseState = l, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: l
      }, a.queue = e, e = e.dispatch = Hy.bind(
        null,
        me,
        e
      ), [a.memoizedState, e];
    },
    useRef: function(e) {
      var t = St();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = lr(e);
      var t = e.queue, n = sh.bind(null, me, t);
      return t.dispatch = n, [e.memoizedState, n];
    },
    useDebugValue: cr,
    useDeferredValue: function(e, t) {
      var n = St();
      return rr(n, e, t);
    },
    useTransition: function() {
      var e = lr(!1);
      return e = th.bind(
        null,
        me,
        e.queue,
        !0,
        !1
      ), St().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, n) {
      var a = me, l = St();
      if (_e) {
        if (n === void 0)
          throw Error(r(407));
        n = n();
      } else {
        if (n = t(), Xe === null)
          throw Error(r(349));
        (Ee & 127) !== 0 || Nd(a, t, n);
      }
      l.memoizedState = n;
      var u = { value: n, getSnapshot: t };
      return l.queue = u, Gd(Rd.bind(null, a, u, e), [
        e
      ]), a.flags |= 2048, Ri(
        9,
        { destroy: void 0 },
        Cd.bind(
          null,
          a,
          u,
          n,
          t
        ),
        null
      ), n;
    },
    useId: function() {
      var e = St(), t = Xe.identifierPrefix;
      if (_e) {
        var n = _n, a = bn;
        n = (a & ~(1 << 32 - Bt(a) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = Ls++, 0 < n && (t += "H" + n.toString(32)), t += "_";
      } else
        n = Ry++, t = "_" + t + "r_" + n.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: fr,
    useFormState: Yd,
    useActionState: Yd,
    useOptimistic: function(e) {
      var t = St();
      t.memoizedState = t.baseState = e;
      var n = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = n, t = dr.bind(
        null,
        me,
        !0,
        n
      ), n.dispatch = t, [e, t];
    },
    useMemoCache: nr,
    useCacheRefresh: function() {
      return St().memoizedState = Iy.bind(
        null,
        me
      );
    },
    useEffectEvent: function(e) {
      var t = St(), n = { impl: e };
      return t.memoizedState = n, function() {
        if ((we & 2) !== 0)
          throw Error(r(440));
        return n.impl.apply(void 0, arguments);
      };
    }
  }, oh = {
    readContext: ht,
    use: Qs,
    useCallback: Wd,
    useContext: ht,
    useEffect: ur,
    useImperativeHandle: Fd,
    useInsertionEffect: Kd,
    useLayoutEffect: $d,
    useMemo: Pd,
    useReducer: Ks,
    useRef: Ld,
    useState: function() {
      return Ks(Vn);
    },
    useDebugValue: cr,
    useDeferredValue: function(e, t) {
      var n = et();
      return eh(
        n,
        Ve.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Ks(Vn)[0], t = et().memoizedState;
      return [
        typeof e == "boolean" ? e : Cl(e),
        t
      ];
    },
    useSyncExternalStore: zd,
    useId: ih,
    useHostTransitionStatus: fr,
    useFormState: Zd,
    useActionState: Zd,
    useOptimistic: function(e, t) {
      var n = et();
      return Ud(n, Ve, e, t);
    },
    useMemoCache: nr,
    useCacheRefresh: lh,
    useEffectEvent: Qd
  }, By = {
    readContext: ht,
    use: Qs,
    useCallback: Wd,
    useContext: ht,
    useEffect: ur,
    useImperativeHandle: Fd,
    useInsertionEffect: Kd,
    useLayoutEffect: $d,
    useMemo: Pd,
    useReducer: ir,
    useRef: Ld,
    useState: function() {
      return ir(Vn);
    },
    useDebugValue: cr,
    useDeferredValue: function(e, t) {
      var n = et();
      return Ve === null ? rr(n, e, t) : eh(
        n,
        Ve.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = ir(Vn)[0], t = et().memoizedState;
      return [
        typeof e == "boolean" ? e : Cl(e),
        t
      ];
    },
    useSyncExternalStore: zd,
    useId: ih,
    useHostTransitionStatus: fr,
    useFormState: Xd,
    useActionState: Xd,
    useOptimistic: function(e, t) {
      var n = et();
      return Ve !== null ? Ud(n, Ve, e, t) : (n.baseState = e, [e, n.queue.dispatch]);
    },
    useMemoCache: nr,
    useCacheRefresh: lh,
    useEffectEvent: Qd
  };
  function hr(e, t, n, a) {
    t = e.memoizedState, n = n(a, t), n = n == null ? t : G({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var mr = {
    enqueueSetState: function(e, t, n) {
      e = e._reactInternals;
      var a = Qt(), l = ha(a);
      l.payload = t, n != null && (l.callback = n), t = ma(e, l, a), t !== null && (Rt(t, e, a), kl(t, e, a));
    },
    enqueueReplaceState: function(e, t, n) {
      e = e._reactInternals;
      var a = Qt(), l = ha(a);
      l.tag = 1, l.payload = t, n != null && (l.callback = n), t = ma(e, l, a), t !== null && (Rt(t, e, a), kl(t, e, a));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var n = Qt(), a = ha(n);
      a.tag = 2, t != null && (a.callback = t), t = ma(e, a, n), t !== null && (Rt(t, e, n), kl(t, e, n));
    }
  };
  function fh(e, t, n, a, l, u, d) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(a, u, d) : t.prototype && t.prototype.isPureReactComponent ? !pl(n, a) || !pl(l, u) : !0;
  }
  function dh(e, t, n, a) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, a), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, a), t.state !== e && mr.enqueueReplaceState(t, t.state, null);
  }
  function Wa(e, t) {
    var n = t;
    if ("ref" in t) {
      n = {};
      for (var a in t)
        a !== "ref" && (n[a] = t[a]);
    }
    if (e = e.defaultProps) {
      n === t && (n = G({}, n));
      for (var l in e)
        n[l] === void 0 && (n[l] = e[l]);
    }
    return n;
  }
  function hh(e) {
    ks(e);
  }
  function mh(e) {
    console.error(e);
  }
  function gh(e) {
    ks(e);
  }
  function Ps(e, t) {
    try {
      var n = e.onUncaughtError;
      n(t.value, { componentStack: t.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function vh(e, t, n) {
    try {
      var a = e.onCaughtError;
      a(n.value, {
        componentStack: n.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (l) {
      setTimeout(function() {
        throw l;
      });
    }
  }
  function gr(e, t, n) {
    return n = ha(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
      Ps(e, t);
    }, n;
  }
  function yh(e) {
    return e = ha(e), e.tag = 3, e;
  }
  function ph(e, t, n, a) {
    var l = n.type.getDerivedStateFromError;
    if (typeof l == "function") {
      var u = a.value;
      e.payload = function() {
        return l(u);
      }, e.callback = function() {
        vh(t, n, a);
      };
    }
    var d = n.stateNode;
    d !== null && typeof d.componentDidCatch == "function" && (e.callback = function() {
      vh(t, n, a), typeof l != "function" && (xa === null ? xa = /* @__PURE__ */ new Set([this]) : xa.add(this));
      var g = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: g !== null ? g : ""
      });
    });
  }
  function Yy(e, t, n, a, l) {
    if (n.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (t = n.alternate, t !== null && Xa(
        t,
        n,
        l,
        !0
      ), n = mt.current, n !== null) {
        switch (n.tag) {
          case 31:
          case 13:
          case 19:
            return bt === null ? _u() : n.alternate === null && Pe === 0 && (Pe = 3), n.flags &= -257, n.flags |= 65536, n.lanes = l, a === Hs ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = /* @__PURE__ */ new Set([a]) : t.add(a), Pr(e, a, l)), !1;
          case 22:
            return n.flags |= 65536, a === Hs ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = /* @__PURE__ */ new Set([a]) : n.add(a)), Pr(e, a, l)), !1;
        }
        throw Error(r(435, n.tag));
      }
      return Pr(e, a, l), _u(), !1;
    }
    if (_e)
      return t = mt.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = l, a !== Uc && (e = Error(r(422), { cause: a }), Sl(en(e, n)))) : (a !== Uc && (t = Error(r(423), {
        cause: a
      }), Sl(
        en(t, n)
      )), e = e.current.alternate, e.flags |= 65536, l &= -l, e.lanes |= l, a = en(a, n), l = gr(
        e.stateNode,
        a,
        l
      ), Lc(e, l), Pe !== 4 && (Pe = 2)), !1;
    var u = Error(r(520), { cause: a });
    if (u = en(u, n), Bl === null ? Bl = [u] : Bl.push(u), Pe !== 4 && (Pe = 2), t === null) return !0;
    a = en(a, n), n = t;
    do {
      switch (n.tag) {
        case 3:
          return n.flags |= 65536, e = l & -l, n.lanes |= e, e = gr(n.stateNode, a, e), Lc(n, e), !1;
        case 1:
          if (t = n.type, u = n.stateNode, (n.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || u !== null && typeof u.componentDidCatch == "function" && (xa === null || !xa.has(u))))
            return n.flags |= 65536, l &= -l, n.lanes |= l, l = yh(l), ph(
              l,
              e,
              n,
              a
            ), Lc(n, l), !1;
          break;
        case 22:
          if (n.memoizedState !== null)
            return n.flags |= 65536, !1;
      }
      n = n.return;
    } while (n !== null);
    return !1;
  }
  var vr = Error(r(461)), it = !1;
  function ut(e, t, n, a) {
    t.child = e === null ? xd(t, null, n, a) : Ja(
      t,
      e.child,
      n,
      a
    );
  }
  function bh(e, t, n, a, l) {
    n = n.render;
    var u = t.ref;
    if ("ref" in a) {
      var d = {};
      for (var g in a)
        g !== "ref" && (d[g] = a[g]);
    } else d = a;
    return La(t), a = Wc(
      e,
      t,
      n,
      d,
      u,
      l
    ), g = Pc(), e !== null && !it ? (er(e, t, l), Xn(e, t, l)) : (_e && g && Rs(t), t.flags |= 1, ut(e, t, a, l), t.child);
  }
  function _h(e, t, n, a, l) {
    if (e === null) {
      var u = n.type;
      return typeof u == "function" && !Cc(u) && u.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = u, Sh(
        e,
        t,
        u,
        a,
        l
      )) : (e = Ns(
        n.type,
        null,
        a,
        t,
        t.mode,
        l
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (u = e.child, !Ar(e, l)) {
      var d = u.memoizedProps;
      if (n = n.compare, n = n !== null ? n : pl, n(d, a) && e.ref === t.ref)
        return Xn(e, t, l);
    }
    return t.flags |= 1, e = In(u, a), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Sh(e, t, n, a, l) {
    if (e !== null) {
      var u = e.memoizedProps;
      if (pl(u, a) && e.ref === t.ref)
        if (it = !1, t.pendingProps = a = u, Ar(e, l))
          (e.flags & 131072) !== 0 && (it = !0);
        else
          return t.lanes = e.lanes, Xn(e, t, l);
    }
    return yr(
      e,
      t,
      n,
      a,
      l
    );
  }
  function xh(e, t, n, a) {
    var l = a.children, u = e !== null ? e.memoizedState : null;
    if (e === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), a.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (u = u !== null ? u.baseLanes | n : n, e !== null) {
          for (a = t.child = e.child, l = 0; a !== null; )
            l = l | a.lanes | a.childLanes, a = a.sibling;
          a = l & ~u;
        } else a = 0, t.child = null;
        return Th(
          e,
          t,
          u,
          n,
          a
        );
      }
      if ((n & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && qs(
          t,
          u !== null ? u.cachePool : null
        ), u !== null ? Md(t, u) : Qc(), kd(t);
      else
        return a = t.lanes = 536870912, Th(
          e,
          t,
          u !== null ? u.baseLanes | n : n,
          n,
          a
        );
    } else
      u !== null ? (qs(t, u.cachePool), Md(t, u), ya(), t.memoizedState = null) : (e !== null && qs(t, null), Qc(), ya());
    return ut(e, t, l, n), t.child;
  }
  function Dl(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function Th(e, t, n, a, l) {
    var u = Yc();
    return u = u === null ? null : { parent: nt._currentValue, pool: u }, t.memoizedState = {
      baseLanes: n,
      cachePool: u
    }, e !== null && qs(t, null), Qc(), kd(t), e !== null && Xa(e, t, a, !0), t.childLanes = l, null;
  }
  function eu(e, t) {
    return t = tu(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function Ah(e, t, n) {
    return Ja(t, e.child, null, n), e = eu(t, t.pendingProps), e.flags |= 2, Vt(t), t.memoizedState = null, e;
  }
  function Zy(e, t, n) {
    var a = t.pendingProps, l = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (_e) {
        if (a.mode === "hidden")
          return e = eu(t, a), t.lanes = 536870912, e.memoizedState = { baseLanes: 0, cachePool: null }, Dl(null, e);
        if ($c(t), (e = Le) ? (e = Jm(
          e,
          an
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: ua !== null ? { id: bn, overflow: _n } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = ud(e), n.return = t, t.child = n, rt = t, Le = null)) : e = null, e === null) throw ra(t);
        return t.lanes = 536870912, null;
      }
      return eu(t, a);
    }
    var u = e.memoizedState;
    if (u !== null) {
      var d = u.dehydrated;
      if ($c(t), l)
        if (t.flags & 256)
          t.flags &= -257, t = Ah(
            e,
            t,
            n
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(r(558));
      else if (it || Xa(e, t, n, !1), l = (n & e.childLanes) !== 0, it || l) {
        if (ga.current === null) {
          if (a = Xe, a !== null && (d = of(a, n), d !== 0 && d !== u.retryLane))
            throw u.retryLane = d, Ba(e, d), Rt(a, e, d), vr;
          _u();
        }
        t = Ah(
          e,
          t,
          n
        );
      } else
        e = u.treeContext, Le = sn(d.nextSibling), rt = t, _e = !0, ca = null, an = !1, e !== null && od(t, e), t = eu(t, a), t.flags |= 134221824;
      return t;
    }
    return e = In(e.child, {
      mode: a.mode,
      children: a.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function Di(e, t) {
    var n = t.ref;
    if (n === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof n != "function" && typeof n != "object")
        throw Error(r(284));
      (e === null || e.ref !== n) && (t.flags |= 4194816);
    }
  }
  function yr(e, t, n, a, l) {
    return La(t), n = Wc(
      e,
      t,
      n,
      a,
      void 0,
      l
    ), a = Pc(), e !== null && !it ? (er(e, t, l), Xn(e, t, l)) : (_e && a && Rs(t), t.flags |= 1, ut(e, t, n, l), t.child);
  }
  function Mh(e, t, n, a, l, u) {
    return La(t), t.updateQueue = null, n = Od(
      t,
      a,
      n,
      l
    ), Ed(e), a = Pc(), e !== null && !it ? (er(e, t, u), Xn(e, t, u)) : (_e && a && Rs(t), t.flags |= 1, ut(e, t, n, u), t.child);
  }
  function kh(e, t, n, a, l) {
    if (La(t), t.stateNode === null) {
      var u = Ti, d = n.contextType;
      typeof d == "object" && d !== null && (u = ht(d)), u = new n(a, u), t.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, u.updater = mr, t.stateNode = u, u._reactInternals = t, u = t.stateNode, u.props = a, u.state = t.memoizedState, u.refs = {}, Vc(t), d = n.contextType, u.context = typeof d == "object" && d !== null ? ht(d) : Ti, u.state = t.memoizedState, d = n.getDerivedStateFromProps, typeof d == "function" && (hr(
        t,
        n,
        d,
        a
      ), u.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (d = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), d !== u.state && mr.enqueueReplaceState(u, u.state, null), Ol(t, a, u, l), El(), u.state = t.memoizedState), typeof u.componentDidMount == "function" && (t.flags |= 4194308), a = !0;
    } else if (e === null) {
      u = t.stateNode;
      var g = t.memoizedProps, p = Wa(n, g);
      u.props = p;
      var z = u.context, D = n.contextType;
      d = Ti, typeof D == "object" && D !== null && (d = ht(D));
      var q = n.getDerivedStateFromProps;
      D = typeof q == "function" || typeof u.getSnapshotBeforeUpdate == "function", g = t.pendingProps !== g, D || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (g || z !== d) && dh(
        t,
        u,
        a,
        d
      ), da = !1;
      var A = t.memoizedState;
      u.state = A, Ol(t, a, u, l), El(), z = t.memoizedState, g || A !== z || da ? (typeof q == "function" && (hr(
        t,
        n,
        q,
        a
      ), z = t.memoizedState), (p = da || fh(
        t,
        n,
        p,
        a,
        A,
        z,
        d
      )) ? (D || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = a, t.memoizedState = z), u.props = a, u.state = z, u.context = d, a = p) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), a = !1);
    } else {
      u = t.stateNode, Xc(e, t), d = t.memoizedProps, D = Wa(n, d), u.props = D, q = t.pendingProps, A = u.context, z = n.contextType, p = Ti, typeof z == "object" && z !== null && (p = ht(z)), g = n.getDerivedStateFromProps, (z = typeof g == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (d !== q || A !== p) && dh(
        t,
        u,
        a,
        p
      ), da = !1, A = t.memoizedState, u.state = A, Ol(t, a, u, l), El();
      var R = t.memoizedState;
      d !== q || A !== R || da || e !== null && e.dependencies !== null && Us(e.dependencies) ? (typeof g == "function" && (hr(
        t,
        n,
        g,
        a
      ), R = t.memoizedState), (D = da || fh(
        t,
        n,
        D,
        a,
        A,
        R,
        p
      ) || e !== null && e.dependencies !== null && Us(e.dependencies)) ? (z || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(a, R, p), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(
        a,
        R,
        p
      )), typeof u.componentDidUpdate == "function" && (t.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || d === e.memoizedProps && A === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || d === e.memoizedProps && A === e.memoizedState || (t.flags |= 1024), t.memoizedProps = a, t.memoizedState = R), u.props = a, u.state = R, u.context = p, a = D) : (typeof u.componentDidUpdate != "function" || d === e.memoizedProps && A === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || d === e.memoizedProps && A === e.memoizedState || (t.flags |= 1024), a = !1);
    }
    return u = a, Di(e, t), a = (t.flags & 128) !== 0, u || a ? (u = t.stateNode, n = a && typeof n.getDerivedStateFromError != "function" ? null : u.render(), t.flags |= 1, e !== null && a ? (t.child = Ja(
      t,
      e.child,
      null,
      l
    ), t.child = Ja(
      t,
      null,
      n,
      l
    )) : ut(e, t, n, l), t.memoizedState = u.state, e = t.child) : e = Xn(
      e,
      t,
      l
    ), e;
  }
  function Eh(e, t, n, a) {
    return Za(), t.flags |= 256, ut(e, t, n, a), t.child;
  }
  var pr = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function br(e) {
    return { baseLanes: e, cachePool: vd() };
  }
  function _r(e, t, n) {
    return e = e !== null ? e.childLanes & ~n : 0, t && (e |= Gt), e;
  }
  function Oh(e, t, n) {
    var a = t.pendingProps, l = !1, u = (t.flags & 128) !== 0, d;
    if ((d = u) || (d = e !== null && e.memoizedState === null ? !1 : (gt.current & 2) !== 0), d && (l = !0, t.flags &= -129), d = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (_e) {
        if (l ? va(t) : ya(), (e = Le) ? (e = Jm(
          e,
          an
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: ua !== null ? { id: bn, overflow: _n } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = ud(e), n.return = t, t.child = n, rt = t, Le = null)) : e = null, e === null) throw ra(t);
        return _o(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return u = a.children, a = a.fallback, l ? (ya(), l = t.mode, u = tu(
        { mode: "hidden", children: u },
        l
      ), a = Ya(
        a,
        l,
        n,
        null
      ), u.return = t, a.return = t, u.sibling = a, t.child = u, a = t.child, a.memoizedState = br(n), a.childLanes = _r(
        e,
        d,
        n
      ), t.memoizedState = pr, Dl(null, a)) : (va(t), Sr(t, u));
    }
    var g = e.memoizedState;
    if (g !== null) {
      var p = g.dehydrated;
      if (p !== null)
        return Vy(
          e,
          t,
          u,
          d,
          a,
          p,
          g,
          n
        );
    }
    return l ? (ya(), l = a.fallback, u = t.mode, g = e.child, p = g.sibling, a = In(g, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = g.subtreeFlags & 1206910976, p !== null ? l = In(p, l) : (l = Ya(
      l,
      u,
      n,
      null
    ), l.flags |= 2), l.return = t, a.return = t, a.sibling = l, t.child = a, Dl(null, a), a = t.child, l = e.child.memoizedState, l === null ? l = br(n) : (u = l.cachePool, u !== null ? (g = nt._currentValue, u = u.parent !== g ? { parent: g, pool: g } : u) : u = vd(), l = {
      baseLanes: l.baseLanes | n,
      cachePool: u
    }), a.memoizedState = l, a.childLanes = _r(
      e,
      d,
      n
    ), t.memoizedState = pr, Dl(e.child, a)) : (va(t), n = e.child, e = n.sibling, n = In(n, {
      mode: "visible",
      children: a.children
    }), n.return = t, n.sibling = null, e !== null && (d = t.deletions, d === null ? (t.deletions = [e], t.flags |= 16) : d.push(e)), t.child = n, t.memoizedState = null, n);
  }
  function Sr(e, t) {
    return t = tu(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function tu(e, t) {
    return e = Ot(22, e, null, t), e.lanes = 0, e;
  }
  function nu(e, t, n) {
    return Ja(t, e.child, null, n), e = Sr(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function Vy(e, t, n, a, l, u, d, g) {
    if (n)
      return t.flags & 256 ? (va(t), t.flags &= -257, nu(
        e,
        t,
        g
      )) : t.memoizedState !== null ? (ya(), t.child = e.child, t.flags |= 128, null) : (ya(), u = l.fallback, d = t.mode, l = tu(
        { mode: "visible", children: l.children },
        d
      ), u = Ya(
        u,
        d,
        g,
        null
      ), u.flags |= 2, l.return = t, u.return = t, l.sibling = u, t.child = l, Ja(t, e.child, null, g), l = t.child, l.memoizedState = br(g), l.childLanes = _r(
        e,
        a,
        g
      ), t.memoizedState = pr, Dl(null, l));
    if (va(t), _o(u)) {
      if (a = u.nextSibling && u.nextSibling.dataset, a) var p = a.dgst;
      return a = p, a !== "" && (l = Error(r(419)), l.stack = "", l.digest = a, Sl({ value: l, source: null, stack: null })), nu(
        e,
        t,
        g
      );
    }
    if (it || Xa(e, t, g, !1), a = (g & e.childLanes) !== 0, it || a) {
      if (ga.current !== null)
        return nu(
          e,
          t,
          g
        );
      if (a = Xe, a !== null && (l = of(
        a,
        g
      ), l !== 0 && l !== d.retryLane))
        throw d.retryLane = l, Ba(e, l), Rt(a, e, l), vr;
      return bo(u) || _u(), nu(
        e,
        t,
        g
      );
    }
    return bo(u) ? (t.flags |= 192, t.child = e.child, null) : (e = d.treeContext, Le = sn(u.nextSibling), rt = t, _e = !0, ca = null, an = !1, e !== null && od(t, e), t = Sr(
      t,
      l.children
    ), t.flags |= 134221824, t);
  }
  function zh(e, t, n) {
    e.lanes |= t;
    var a = e.alternate;
    a !== null && (a.lanes |= t), js(e.return, t, n);
  }
  function Nh(e) {
    for (var t = null; e !== null; ) {
      var n = e.alternate;
      n !== null && Vs(n) === null && (t = e), e = e.sibling;
    }
    return t;
  }
  function au(e, t, n, a, l, u) {
    var d = e.memoizedState;
    d === null ? e.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: n,
      tailMode: l,
      treeForkCount: u
    } : (d.isBackwards = t, d.rendering = null, d.renderingStartTime = 0, d.last = a, d.tail = n, d.tailMode = l, d.treeForkCount = u);
  }
  function xr(e) {
    var t = e.child;
    for (e.child = null; t !== null; ) {
      var n = t.sibling;
      t.sibling = e.child, e.child = t, t = n;
    }
  }
  function Tr(e, t, n) {
    var a = t.pendingProps, l = a.revealOrder, u = a.tail;
    a = a.children;
    var d = gt.current;
    if (t.flags & 128)
      return zl(t, d), null;
    var g = (d & 2) !== 0;
    if (g ? (d = d & 1 | 2, t.flags |= 128) : d &= 1, zl(t, d), l === "backwards" && e !== null ? (xr(e), ut(e, t, a, n), xr(e)) : ut(e, t, a, n), a = _e ? _l : 0, !g && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && zh(e, n, t);
        else if (e.tag === 19)
          zh(e, n, t);
        else if (e.child !== null) {
          e.child.return = e, e = e.child;
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t)
            break e;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
    switch (l) {
      case "backwards":
        n = Nh(t.child), n === null ? (l = t.child, t.child = null) : (l = n.sibling, n.sibling = null, xr(t)), au(
          t,
          !0,
          l,
          null,
          u,
          a
        );
        break;
      case "unstable_legacy-backwards":
        for (n = null, l = t.child, t.child = null; l !== null; ) {
          if (e = l.alternate, e !== null && Vs(e) === null) {
            t.child = l;
            break;
          }
          e = l.sibling, l.sibling = n, n = l, l = e;
        }
        au(
          t,
          !0,
          n,
          null,
          u,
          a
        );
        break;
      case "together":
        au(
          t,
          !1,
          null,
          null,
          void 0,
          a
        );
        break;
      case "independent":
        t.memoizedState = null;
        break;
      default:
        n = Nh(t.child), n === null ? (l = t.child, t.child = null) : (l = n.sibling, n.sibling = null), au(
          t,
          !1,
          l,
          n,
          u,
          a
        );
    }
    return t.child;
  }
  function Ch(e, t, n) {
    var a = t.pendingProps;
    return oa(t, t.type, a.value), ut(e, t, a.children, n), t.child;
  }
  function Xn(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), Sa |= t.lanes, (n & t.childLanes) === 0)
      if (e !== null) {
        if (Xa(
          e,
          t,
          n,
          !1
        ), (n & t.childLanes) === 0)
          return null;
      } else return null;
    if (e !== null && t.child !== e.child)
      throw Error(r(153));
    if (t.child !== null) {
      for (e = t.child, n = In(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; )
        e = e.sibling, n = n.sibling = In(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function Ar(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && Us(e)));
  }
  function Xy(e, t, n) {
    switch (t.tag) {
      case 3:
        Da(t, t.stateNode.containerInfo), oa(t, nt, e.memoizedState.cache), Za();
        break;
      case 27:
      case 5:
        ri(t);
        break;
      case 4:
        Da(t, t.stateNode.containerInfo);
        break;
      case 10:
        oa(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, $c(t), null;
        break;
      case 13:
        var a = t.memoizedState;
        if (a !== null) {
          if (a.dehydrated !== null)
            return va(t), t.flags |= 128, null;
          a = Xa(
            e,
            t,
            n,
            !1
          );
          var l = t.child.childLanes;
          return a || (n & l) !== 0 ? Oh(e, t, n) : (va(t), e = Xn(
            e,
            t,
            n
          ), e !== null ? e.sibling : null);
        }
        va(t);
        break;
      case 19:
        if (t.flags & 128)
          return Tr(
            e,
            t,
            n
          );
        if (l = (e.flags & 128) !== 0, a = (n & t.childLanes) !== 0, a || (Xa(
          e,
          t,
          n,
          !1
        ), a = (n & t.childLanes) !== 0), l) {
          if (a)
            return Tr(
              e,
              t,
              n
            );
          t.flags |= 128;
        }
        if (l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), zl(t, gt.current), a) break;
        return null;
      case 22:
        return t.lanes = 0, xh(
          e,
          t,
          n,
          t.pendingProps
        );
      case 24:
        oa(t, nt, e.memoizedState.cache);
    }
    return Xn(e, t, n);
  }
  function Rh(e, t, n) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        it = !0;
      else {
        if (!Ar(e, n) && (t.flags & 128) === 0)
          return it = !1, Xy(
            e,
            t,
            n
          );
        it = (e.flags & 131072) !== 0;
      }
    else
      it = !1, _e && (t.flags & 1048576) !== 0 && rd(t, _l, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var a = t.pendingProps;
          if (e = Ka(t.elementType), t.type = e, typeof e == "function")
            Cc(e) ? (a = Wa(e, a), t.tag = 1, t = kh(
              null,
              t,
              e,
              a,
              n
            )) : (t.tag = 0, t = yr(
              null,
              t,
              e,
              a,
              n
            ));
          else {
            if (e != null) {
              var l = e.$$typeof;
              if (l === k) {
                t.tag = 11, t = bh(
                  null,
                  t,
                  e,
                  a,
                  n
                );
                break e;
              } else if (l === be) {
                t.tag = 14, t = _h(
                  null,
                  t,
                  e,
                  a,
                  n
                );
                break e;
              } else if (l === De) {
                t.tag = 10, t.type = e, t = Ch(
                  null,
                  t,
                  n
                );
                break e;
              }
            }
            throw t = Se(e) || e, Error(r(306, t, ""));
          }
        }
        return t;
      case 0:
        return yr(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 1:
        return a = t.type, l = Wa(
          a,
          t.pendingProps
        ), kh(
          e,
          t,
          a,
          l,
          n
        );
      case 3:
        e: {
          if (Da(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(r(387));
          a = t.pendingProps;
          var u = t.memoizedState;
          l = u.element, Xc(e, t), Ol(t, a, null, n);
          var d = t.memoizedState;
          if (a = d.cache, oa(t, nt, a), a !== u.cache && Ic(
            t,
            [nt],
            n,
            !0
          ), El(), a = d.element, u.isDehydrated)
            if (u = {
              element: a,
              isDehydrated: !1,
              cache: d.cache
            }, t.updateQueue.baseState = u, t.memoizedState = u, t.flags & 256) {
              t = Eh(
                e,
                t,
                a,
                n
              );
              break e;
            } else if (a !== l) {
              l = en(
                Error(r(424)),
                t
              ), Sl(l), t = Eh(
                e,
                t,
                a,
                n
              );
              break e;
            } else
              for (e = t.stateNode.containerInfo, e.nodeType === 9 ? e = e.body : e = e.nodeName === "HTML" ? e.ownerDocument.body : e, Le = sn(e.firstChild), rt = t, _e = !0, ca = null, an = !0, n = xd(
                t,
                null,
                a,
                n
              ), t.child = n; n; )
                n.flags = n.flags & -3 | 134221824, n = n.sibling;
          else {
            if (Za(), a === l) {
              t = Xn(
                e,
                t,
                n
              );
              break e;
            }
            ut(e, t, a, n);
          }
          t = t.child;
        }
        return t;
      case 26:
        return Di(e, t), e === null ? (n = ag(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = n : _e || (t.stateNode = wm(
          t.type,
          t.pendingProps,
          Rn.current,
          t
        )) : t.memoizedState = ag(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return ri(t), e === null && _e && (a = t.stateNode = Pm(
          t.type,
          t.pendingProps,
          Rn.current
        ), rt = t, an = !0, l = Le, Ma(t.type) ? (So = l, Le = sn(a.firstChild)) : Le = l), ut(
          e,
          t,
          t.pendingProps.children,
          n
        ), Di(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && _e && ((l = a = Le) && (a = I0(
          a,
          t.type,
          t.pendingProps,
          an
        ), a !== null ? (t.stateNode = a, rt = t, Le = sn(a.firstChild), an = !1, l = !0) : l = !1), l || ra(t)), ri(t), l = t.type, u = t.pendingProps, d = e !== null ? e.memoizedProps : null, a = u.children, fo(l, u) ? a = null : d !== null && fo(l, d) && (t.flags |= 32), t.memoizedState !== null && (l = Wc(
          e,
          t,
          Dy,
          null,
          null,
          n
        ), Fi._currentValue = l), Di(e, t), ut(e, t, a, n), t.child;
      case 6:
        return e === null && _e && ((e = n = Le) && (n = H0(
          n,
          t.pendingProps,
          an
        ), n !== null ? (t.stateNode = n, rt = t, Le = null, e = !0) : e = !1), e || ra(t)), null;
      case 13:
        return Oh(e, t, n);
      case 4:
        return Da(
          t,
          t.stateNode.containerInfo
        ), a = t.pendingProps, e === null ? t.child = Ja(
          t,
          null,
          a,
          n
        ) : ut(e, t, a, n), t.child;
      case 11:
        return bh(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 7:
        return a = t.pendingProps, Di(e, t), ut(e, t, a, n), t.child;
      case 8:
        return ut(
          e,
          t,
          t.pendingProps.children,
          n
        ), t.child;
      case 12:
        return ut(
          e,
          t,
          t.pendingProps.children,
          n
        ), t.child;
      case 10:
        return Ch(e, t, n);
      case 9:
        return l = t.type._context, a = t.pendingProps.children, La(t), l = ht(l), a = a(l), t.flags |= 1, ut(e, t, a, n), t.child;
      case 14:
        return _h(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 15:
        return Sh(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 19:
        return Tr(e, t, n);
      case 31:
        return Zy(e, t, n);
      case 22:
        return xh(
          e,
          t,
          n,
          t.pendingProps
        );
      case 24:
        return La(t), a = ht(nt), e === null ? (l = Yc(), l === null && (l = Xe, u = Hc(), l.pooledCache = u, u.refCount++, u !== null && (l.pooledCacheLanes |= n), l = u), t.memoizedState = { parent: a, cache: l }, Vc(t), oa(t, nt, l)) : ((e.lanes & n) !== 0 && (Xc(e, t), Ol(t, null, null, n), El()), l = e.memoizedState, u = t.memoizedState, l.parent !== a ? (l = { parent: a, cache: a }, t.memoizedState = l, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = l), oa(t, nt, a)) : (a = u.cache, oa(t, nt, a), a !== l.cache && Ic(
          t,
          [nt],
          n,
          !0
        ))), ut(
          e,
          t,
          t.pendingProps.children,
          n
        ), t.child;
      case 30:
        return t.stateNode === null && (t.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), a = t.pendingProps, a.name != null && a.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : _e && Rs(t), e !== null && e.memoizedProps.name !== a.name ? t.flags |= 4194816 : Di(e, t), ut(e, t, a.children, n), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(r(156, t.tag));
  }
  function Ln(e) {
    e.flags |= 4;
  }
  function Mr(e, t, n, a, l) {
    var u;
    if ((u = (e.mode & 32) !== 0) && (u = n === null ? ug(t, a) : ug(t, a) && (a.src !== n.src || a.srcSet !== n.srcSet)), u) {
      if (e.flags |= 16777216, (l & 335544128) === l)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (hm()) e.flags |= 8192;
        else
          throw $a = Hs, Zc;
    } else e.flags &= -16777217;
  }
  function Dh(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !cg(t))
      if (hm()) e.flags |= 8192;
      else
        throw $a = Hs, Zc;
  }
  function iu(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? uf() : 536870912, e.lanes |= t, Ii |= t);
  }
  function jl(e, t) {
    if (!_e)
      switch (e.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var n = e.tail, a = null; n !== null; )
            n.alternate !== null && (a = n), n = n.sibling;
          a === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : a.sibling = null;
          break;
        default:
          for (t = e.tail, n = null; t !== null; )
            t.alternate !== null && (n = t), t = t.sibling;
          n === null ? e.tail = null : n.sibling = null;
      }
  }
  function Ge(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, n = 0, a = 0;
    if (t)
      for (var l = e.child; l !== null; )
        n |= l.lanes | l.childLanes, a |= l.subtreeFlags & 1206910976, a |= l.flags & 1206910976, l.return = e, l = l.sibling;
    else
      for (l = e.child; l !== null; )
        n |= l.lanes | l.childLanes, a |= l.subtreeFlags, a |= l.flags, l.return = e, l = l.sibling;
    return e.subtreeFlags |= a, e.childLanes = n, t;
  }
  function Ly(e, t, n) {
    var a = t.pendingProps;
    switch (jc(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Ge(t), null;
      case 1:
        return Ge(t), null;
      case 3:
        return n = t.stateNode, a = null, e !== null && (a = e.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), Yn(nt), Ft(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (ki(t) ? Ln(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, wc())), Ge(t), null;
      case 26:
        var l = t.type, u = t.memoizedState;
        return e === null ? (Ln(t), u !== null ? (Ge(t), Dh(t, u)) : (Ge(t), Mr(
          t,
          l,
          null,
          a,
          n
        ))) : u ? u !== e.memoizedState ? (Ln(t), Ge(t), Dh(t, u)) : (Ge(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== a && Ln(t), Ge(t), Mr(
          t,
          l,
          e,
          a,
          n
        )), null;
      case 27:
        if (ja(t), n = Rn.current, l = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && Ln(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(r(166));
            return Ge(t), t.subtreeFlags &= -33554433, null;
          }
          e = Jt.current, ki(t) ? fd(t) : (e = Pm(l, a, n), t.stateNode = e, Ln(t));
        }
        return Ge(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (ja(t), l = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && Ln(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(r(166));
            return Ge(t), t.subtreeFlags &= -33554433, null;
          }
          if (u = Jt.current, ki(t))
            fd(t);
          else {
            var d = Ll(
              Rn.current
            );
            switch (u) {
              case 1:
                u = d.createElementNS(
                  "http://www.w3.org/2000/svg",
                  l
                );
                break;
              case 2:
                u = d.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  l
                );
                break;
              default:
                switch (l) {
                  case "svg":
                    u = d.createElementNS(
                      "http://www.w3.org/2000/svg",
                      l
                    );
                    break;
                  case "math":
                    u = d.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      l
                    );
                    break;
                  case "script":
                    u = d.createElement("div"), u.innerHTML = "<script><\\/script>", u = u.removeChild(
                      u.firstChild
                    );
                    break;
                  case "select":
                    u = typeof a.is == "string" ? d.createElement("select", {
                      is: a.is
                    }) : d.createElement("select"), a.multiple ? u.multiple = !0 : a.size && (u.size = a.size);
                    break;
                  default:
                    u = typeof a.is == "string" ? d.createElement(l, { is: a.is }) : d.createElement(l);
                }
            }
            u[dt] = t, u[Et] = a;
            e: for (d = t.child; d !== null; ) {
              if (d.tag === 5 || d.tag === 6)
                u.appendChild(d.stateNode);
              else if (d.tag !== 4 && d.tag !== 27 && d.child !== null) {
                d.child.return = d, d = d.child;
                continue;
              }
              if (d === t) break e;
              for (; d.sibling === null; ) {
                if (d.return === null || d.return === t)
                  break e;
                d = d.return;
              }
              d.sibling.return = d.return, d = d.sibling;
            }
            t.stateNode = u;
            e: switch (yt(u, l, a), l) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                a = !!a.autoFocus;
                break e;
              case "img":
                a = !0;
                break e;
              default:
                a = !1;
            }
            a && Ln(t);
          }
        }
        return Ge(t), t.subtreeFlags &= -33554433, Mr(
          t,
          t.type,
          e === null ? null : e.memoizedProps,
          t.pendingProps,
          n
        ), null;
      case 6:
        if (e && t.stateNode != null)
          e.memoizedProps !== a && Ln(t);
        else {
          if (typeof a != "string" && t.stateNode === null)
            throw Error(r(166));
          if (e = Rn.current, ki(t)) {
            if (e = t.stateNode, n = t.memoizedProps, a = null, l = rt, l !== null)
              switch (l.tag) {
                case 27:
                case 5:
                  a = l.memoizedProps;
              }
            e[dt] = t, e = !!(e.nodeValue === n || a !== null && a.suppressHydrationWarning === !0 || Rm(e.nodeValue, n)), e || ra(t, !0);
          } else
            e = Ll(e).createTextNode(
              a
            ), e[dt] = t, t.stateNode = e;
        }
        return Ge(t), null;
      case 31:
        if (n = t.memoizedState, e === null || e.memoizedState !== null) {
          if (a = ki(t), n !== null) {
            if (e === null) {
              if (!a) throw Error(r(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(557));
              e[dt] = t;
            } else
              Za(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Ge(t), e = !1;
          } else
            n = wc(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
          if (!e)
            return t.flags & 256 ? (Vt(t), t) : (Vt(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(r(558));
        }
        return Ge(t), null;
      case 13:
        if (a = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (l = ki(t), a !== null && a.dehydrated !== null) {
            if (e === null) {
              if (!l) throw Error(r(318));
              if (l = t.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(r(317));
              l[dt] = t;
            } else
              Za(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Ge(t), l = !1;
          } else
            l = wc(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = l), l = !0;
          if (!l)
            return t.flags & 256 ? (Vt(t), t) : (Vt(t), null);
        }
        return Vt(t), (t.flags & 128) !== 0 ? (t.lanes = n, t) : (n = a !== null, e = e !== null && e.memoizedState !== null, n && (a = t.child, l = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (l = a.alternate.memoizedState.cachePool.pool), u = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (u = a.memoizedState.cachePool.pool), u !== l && (a.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), iu(t, t.updateQueue), Ge(t), null);
      case 4:
        return Ft(), e === null && so(t.stateNode.containerInfo), t.flags |= 67108864, Ge(t), null;
      case 10:
        return Yn(t.type), Ge(t), null;
      case 19:
        if (Jc(t), a = t.memoizedState, a === null) return Ge(t), null;
        if (l = (t.flags & 128) !== 0, u = a.rendering, u === null)
          if (l) jl(a, !1);
          else {
            if (Pe !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (u = Vs(e), u !== null) {
                  for (t.flags |= 128, jl(a, !1), e = u.updateQueue, t.updateQueue = e, iu(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null; )
                    sd(n, e), n = n.sibling;
                  return zl(
                    t,
                    gt.current & 1 | 2
                  ), _e && Hn(t, a.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            a.tail !== null && It() > vu && (t.flags |= 128, l = !0, jl(a, !1), t.lanes = 4194304);
          }
        else {
          if (!l)
            if (e = Vs(u), e !== null) {
              if (t.flags |= 128, l = !0, e = e.updateQueue, t.updateQueue = e, iu(t, e), jl(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !u.alternate && !_e)
                return Ge(t), null;
            } else
              2 * It() - a.renderingStartTime > vu && n !== 536870912 && (t.flags |= 128, l = !0, jl(a, !1), t.lanes = 4194304);
          a.isBackwards ? (u.sibling = t.child, t.child = u) : (e = a.last, e !== null ? e.sibling = u : t.child = u, a.last = u);
        }
        if (a.tail !== null) {
          e = a.tail;
          e: {
            for (n = e; n !== null; ) {
              if (n.alternate !== null) {
                n = !1;
                break e;
              }
              n = n.sibling;
            }
            n = !0;
          }
          return a.rendering = e, a.tail = e.sibling, a.renderingStartTime = It(), e.sibling = null, u = gt.current, u = l ? u & 1 | 2 : u & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !n || _e ? zl(t, u) : (n = u, Ze(mt, t), Ze(gt, n), bt === null && (bt = t)), _e && Hn(t, a.treeForkCount), e;
        }
        return Ge(t), null;
      case 22:
      case 23:
        return Vt(t), Kc(), a = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== a && (t.flags |= 8192) : a && (t.flags |= 8192), a ? (n & 536870912) !== 0 && (t.flags & 128) === 0 && (Ge(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Ge(t), n = t.updateQueue, n !== null && iu(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), a = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), a !== n && (t.flags |= 2048), e !== null && tt(Qa), null;
      case 24:
        return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), Yn(nt), Ge(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, Ge(t), null;
    }
    throw Error(r(156, t.tag));
  }
  function Gy(e, t) {
    switch (jc(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Yn(nt), Ft(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return ja(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (Vt(t), t.alternate === null)
            throw Error(r(340));
          Za();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (Vt(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(r(340));
          Za();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return Jc(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
      case 4:
        return Ft(), null;
      case 10:
        return Yn(t.type), null;
      case 22:
      case 23:
        return Vt(t), Kc(), e !== null && tt(Qa), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return Yn(nt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function jh(e, t) {
    switch (jc(t), t.tag) {
      case 3:
        Yn(nt), Ft();
        break;
      case 26:
      case 27:
      case 5:
        ja(t);
        break;
      case 4:
        Ft();
        break;
      case 31:
        t.memoizedState !== null && Vt(t);
        break;
      case 13:
        Vt(t);
        break;
      case 19:
        Jc(t);
        break;
      case 10:
        Yn(t.type);
        break;
      case 22:
      case 23:
        Vt(t), Kc(), e !== null && tt(Qa);
        break;
      case 24:
        Yn(nt);
    }
  }
  function Ul(e, t) {
    try {
      var n = t.updateQueue, a = n !== null ? n.lastEffect : null;
      if (a !== null) {
        var l = a.next;
        n = l;
        do {
          if ((n.tag & e) === e) {
            a = void 0;
            var u = n.create, d = n.inst;
            a = u(), d.destroy = a;
          }
          n = n.next;
        } while (n !== l);
      }
    } catch (g) {
      Be(t, t.return, g);
    }
  }
  function pa(e, t, n) {
    try {
      var a = t.updateQueue, l = a !== null ? a.lastEffect : null;
      if (l !== null) {
        var u = l.next;
        a = u;
        do {
          if ((a.tag & e) === e) {
            var d = a.inst, g = d.destroy;
            if (g !== void 0) {
              d.destroy = void 0, l = t;
              var p = n, z = g;
              try {
                z();
              } catch (D) {
                Be(
                  l,
                  p,
                  D
                );
              }
            }
          }
          a = a.next;
        } while (a !== u);
      }
    } catch (D) {
      Be(t, t.return, D);
    }
  }
  function Uh(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var n = e.stateNode;
      try {
        Ad(t, n);
      } catch (a) {
        Be(e, e.return, a);
      }
    }
  }
  function wh(e, t, n) {
    n.props = Wa(
      e.type,
      e.memoizedProps
    ), n.state = e.memoizedState;
    try {
      n.componentWillUnmount();
    } catch (a) {
      Be(e, t, a);
    }
  }
  function Sn(e, t) {
    try {
      var n = e.ref;
      if (n !== null) {
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            var a = e.stateNode;
            break;
          case 30:
            var l = e.stateNode, u = wn(e.memoizedProps, l);
            (l.ref === null || l.ref.name !== u) && (l.ref = Vm(u)), a = l.ref;
            break;
          case 7:
            if (e.stateNode === null) {
              var d = new Kt(e);
              v(
                e.child,
                !1,
                w0,
                d,
                void 0,
                void 0
              ), e.stateNode = d;
            }
            a = e.stateNode;
            break;
          default:
            a = e.stateNode;
        }
        typeof n == "function" ? e.refCleanup = n(a) : n.current = a;
      }
    } catch (g) {
      Be(e, t, g);
    }
  }
  function vt(e, t) {
    var n = e.ref, a = e.refCleanup;
    if (n !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (l) {
          Be(e, t, l);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof n == "function")
        try {
          n(null);
        } catch (l) {
          Be(e, t, l);
        }
      else n.current = null;
  }
  function lu(e, t) {
    if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null)
      for (var n = 0; n < t.length; n++)
        $m(
          e.stateNode,
          t[n]
        );
  }
  function qh(e) {
    for (var t = e.return; t !== null && (Er(t) && $m(e.stateNode, t.stateNode), !kr(t)); )
      t = t.return;
  }
  function wl(e) {
    for (var t = e.return; t !== null && (Er(t) && q0(e.stateNode, t.stateNode), !kr(t)); )
      t = t.return;
  }
  function kr(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 27;
  }
  function Er(e) {
    return e && e.tag === 7 && e.stateNode !== null;
  }
  function Or(e) {
    var t = e.type, n = e.memoizedProps, a = e.stateNode;
    try {
      e: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          n.autoFocus && a.focus();
          break e;
        case "img":
          n.src ? a.src = n.src : n.srcSet && (a.srcset = n.srcSet);
      }
    } catch (l) {
      Be(e, e.return, l);
    }
  }
  function zr(e, t, n) {
    try {
      var a = e.stateNode;
      p0(a, e.type, n, t), a[Et] = t;
    } catch (l) {
      Be(e, e.return, l);
    }
  }
  function Ih(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Ma(e.type) || e.tag === 4;
  }
  function Nr(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || Ih(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && Ma(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function Cr(e, t, n, a) {
    var l = e.tag;
    if (l === 5 || l === 6)
      l = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(l, t) : (t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, t.appendChild(l), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = pn)), lu(e, a), Ue = !0;
    else if (l !== 4 && (l === 27 && (lu(e, a), a = null, Ma(e.type) && (n = e.stateNode, t = null)), e = e.child, e !== null))
      for (Cr(
        e,
        t,
        n,
        a
      ), e = e.sibling; e !== null; )
        Cr(
          e,
          t,
          n,
          a
        ), e = e.sibling;
  }
  function su(e, t, n, a) {
    var l = e.tag;
    if (l === 5 || l === 6)
      l = e.stateNode, t ? n.insertBefore(l, t) : n.appendChild(l), lu(e, a), Ue = !0;
    else if (l !== 4 && (l === 27 && (lu(e, a), a = null, Ma(e.type) && (n = e.stateNode)), e = e.child, e !== null))
      for (su(
        e,
        t,
        n,
        a
      ), e = e.sibling; e !== null; )
        su(
          e,
          t,
          n,
          a
        ), e = e.sibling;
  }
  function Hh(e) {
    var t = e.stateNode, n = e.memoizedProps;
    try {
      for (var a = e.type, l = t.attributes; l.length; )
        t.removeAttributeNode(l[0]);
      yt(t, a, n), t[dt] = e, t[Et] = n;
    } catch (u) {
      Be(e, e.return, u);
    }
  }
  var uu = !1, Xt = null;
  function Bh(e) {
    (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) && (uu = !0);
  }
  var xn = null;
  function Yh() {
    var e = xn;
    return xn = null, e;
  }
  var zt = 0;
  function ji(e, t, n, a, l) {
    return zt = 0, Zh(
      e.child,
      t,
      n,
      a,
      l
    );
  }
  function Zh(e, t, n, a, l) {
    for (var u = !1; e !== null; ) {
      if (e.tag === 5) {
        var d = e.stateNode;
        if (a !== null) {
          var g = go(d);
          a.push(g), g.view && (u = !0);
        } else
          u || go(d).view && (u = !0);
        uu = !0, Ym(
          d,
          zt === 0 ? t : t + "_" + zt,
          n
        ), zt++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && l || Zh(
        e.child,
        t,
        n,
        a,
        l
      ) && (u = !0));
      e = e.sibling;
    }
    return u;
  }
  function Tn(e, t) {
    for (; e !== null; )
      e.tag === 5 ? Zm(e.stateNode, e.memoizedProps) : (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && t || Tn(
        e.child,
        t
      )), e = e.sibling;
  }
  function cu(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if ((e.tag !== 22 || e.memoizedState === null) && (cu(e), e.tag === 30 && (e.flags & 18874368) !== 0 && e.stateNode.paired)) {
          var t = e.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(r(544));
          var n = t.name;
          t = qn(t.default, t.share), t !== "none" && (ji(
            e,
            n,
            t,
            null,
            !1
          ) || Tn(e.child, !1));
        }
        e = e.sibling;
      }
  }
  function Rr(e, t) {
    if (e.tag === 30) {
      var n = e.stateNode, a = e.memoizedProps, l = wn(a, n), u = qn(
        a.default,
        n.paired ? a.share : a.enter
      );
      u !== "none" ? ji(e, l, u, null, !1) ? (cu(e), n.paired || t || Zi(e, a.onEnter)) : Tn(e.child, !1) : cu(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Rr(e, t), e = e.sibling;
    else cu(e);
  }
  function Dr(e) {
    if (Xt !== null && Xt.size !== 0) {
      var t = Xt;
      if ((e.subtreeFlags & 18874368) !== 0)
        for (e = e.child; e !== null; ) {
          if (e.tag !== 22 || e.memoizedState === null) {
            if (e.tag === 30 && (e.flags & 18874368) !== 0) {
              var n = e.memoizedProps, a = n.name;
              if (a != null && a !== "auto") {
                var l = t.get(a);
                if (l !== void 0) {
                  var u = qn(
                    n.default,
                    n.share
                  );
                  if (u !== "none" && (ji(
                    e,
                    a,
                    u,
                    null,
                    !1
                  ) ? (u = e.stateNode, l.paired = u, u.paired = l, Zi(e, n.onShare)) : Tn(e.child, !1)), t.delete(a), t.size === 0) break;
                }
              }
            }
            Dr(e);
          }
          e = e.sibling;
        }
    }
  }
  function jr(e) {
    if (e.tag === 30) {
      var t = e.memoizedProps, n = wn(t, e.stateNode), a = Xt !== null ? Xt.get(n) : void 0, l = qn(
        t.default,
        a !== void 0 ? t.share : t.exit
      );
      l !== "none" && (ji(e, n, l, null, !1) ? a !== void 0 ? (l = e.stateNode, a.paired = l, l.paired = a, Xt.delete(n), Zi(e, t.onShare)) : Zi(e, t.onExit) : Tn(e.child, !1)), Xt !== null && Dr(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        jr(e), e = e.sibling;
    else
      Xt !== null && Dr(e);
  }
  function Vh(e) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var t = e.memoizedProps, n = wn(t, e.stateNode);
        t = qn(t.default, t.update), e.flags &= -5, t !== "none" && ji(
          e,
          n,
          t,
          e.memoizedState = [],
          !1
        );
      } else
        (e.subtreeFlags & 33554432) !== 0 && Vh(e);
      e = e.sibling;
    }
  }
  function Ur(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if (e.tag !== 22 || e.memoizedState === null) {
          if (e.tag === 30 && (e.flags & 18874368) !== 0) {
            var t = e.stateNode;
            t.paired !== null && (t.paired = null, Tn(e.child, !1));
          }
          Ur(e);
        }
        e = e.sibling;
      }
  }
  function ru(e) {
    if (e.tag === 30)
      e.stateNode.paired = null, Tn(e.child, !1), Ur(e);
    else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        ru(e), e = e.sibling;
    else Ur(e);
  }
  function Xh(e) {
    for (e = e.child; e !== null; )
      e.tag === 30 ? Tn(e.child, !1) : (e.subtreeFlags & 33554432) !== 0 && Xh(e), e = e.sibling;
  }
  function wr(e, t, n, a, l, u, d) {
    for (var g = !1; t !== null; ) {
      if (t.tag === 5) {
        var p = t.stateNode;
        if (u !== null && zt < u.length) {
          var z = u[zt], D = go(p);
          (z.view || D.view) && (g = !0);
          var q;
          if (q = (e.flags & 4) === 0)
            if (D.clip) q = !0;
            else {
              q = z.rect;
              var A = D.rect;
              q = q.y !== A.y || q.x !== A.x || q.height !== A.height || q.width !== A.width;
            }
          q && (e.flags |= 4), D.abs ? D = !z.abs : (z = z.rect, D = D.rect, D = z.height !== D.height || z.width !== D.width), D && (e.flags |= 32);
        } else e.flags |= 32;
        (e.flags & 4) !== 0 && Ym(
          p,
          zt === 0 ? n : n + "_" + zt,
          l
        ), g && (e.flags & 4) !== 0 || (xn === null && (xn = []), xn.push(
          p,
          zt === 0 ? a : a + "_" + zt,
          t.memoizedProps
        )), zt++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && d ? e.flags |= t.flags & 32 : wr(
        e,
        t.child,
        n,
        a,
        l,
        u,
        d
      ) && (g = !0));
      t = t.sibling;
    }
    return g;
  }
  function Lh(e, t) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var n = e.memoizedProps, a = e.stateNode, l = wn(n, a), u = qn(n.default, n.update), d;
        d = e.memoizedState, e.memoizedState = null, a = e;
        var g = e.child;
        zt = 0, l = wr(
          a,
          g,
          l,
          l,
          u,
          d,
          !1
        ), (e.flags & 4) !== 0 && l && Zi(e, n.onUpdate);
      } else
        (e.subtreeFlags & 33554432) !== 0 && Lh(e);
      e = e.sibling;
    }
  }
  var ot = !1, Ie = !1, An = !1, qr = !1, Gh = typeof WeakSet == "function" ? WeakSet : Set, ft = null, Mn = !1, ql = !1, ou = !1, Ir = !1;
  function Qy(e, t, n) {
    if (e = e.containerInfo, ro = Wi, e = Jf(e), Ac(e)) {
      if ("selectionStart" in e)
        var a = {
          start: e.selectionStart,
          end: e.selectionEnd
        };
      else
        e: {
          a = (a = e.ownerDocument) && a.defaultView || window;
          var l = a.getSelection && a.getSelection();
          if (l && l.rangeCount !== 0) {
            a = l.anchorNode;
            var u = l.anchorOffset, d = l.focusNode;
            l = l.focusOffset;
            try {
              a.nodeType, d.nodeType;
            } catch {
              a = null;
              break e;
            }
            var g = 0, p = -1, z = -1, D = 0, q = 0, A = e, R = null;
            t: for (; ; ) {
              for (var V; A !== a || u !== 0 && A.nodeType !== 3 || (p = g + u), A !== d || l !== 0 && A.nodeType !== 3 || (z = g + l), A.nodeType === 3 && (g += A.nodeValue.length), (V = A.firstChild) !== null; )
                R = A, A = V;
              for (; ; ) {
                if (A === e) break t;
                if (R === a && ++D === u && (p = g), R === d && ++q === l && (z = g), (V = A.nextSibling) !== null) break;
                A = R, R = A.parentNode;
              }
              A = V;
            }
            a = p === -1 || z === -1 ? null : { start: p, end: z };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (oo = { focusedElem: e, selectionRange: a }, Wi = !1, n = (n & 335544064) === n, ft = t, t = n ? 9270 : 1024; ft !== null; ) {
      if (e = ft, n && (a = e.deletions, a !== null))
        for (u = 0; u < a.length; u++)
          n && jr(a[u]);
      if (e.alternate === null && (e.flags & 2) !== 0)
        n && Bh(e), fu(n);
      else {
        if (e.tag === 22) {
          if (a = e.alternate, e.memoizedState !== null) {
            a !== null && a.memoizedState === null && n && jr(a), fu(n);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            n && Bh(e), fu(n);
            continue;
          }
        }
        a = e.child, (e.subtreeFlags & t) !== 0 && a !== null ? (a.return = e, ft = a) : (n && Vh(e), fu(n));
      }
    }
    Xt = null;
  }
  function fu(e) {
    for (; ft !== null; ) {
      var t = ft, n = e, a = t.alternate, l = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((l & 1024) !== 0 && a !== null) {
            n = void 0, l = a.memoizedProps, a = a.memoizedState;
            var u = t.stateNode;
            try {
              var d = Wa(
                t.type,
                l
              );
              n = u.getSnapshotBeforeUpdate(
                d,
                a
              ), u.__reactInternalSnapshotBeforeUpdate = n;
            } catch (g) {
              Be(t, t.return, g);
            }
          }
          break;
        case 3:
          if ((l & 1024) !== 0) {
            if (a = t.stateNode.containerInfo, n = a.nodeType, n === 9)
              po(a);
            else if (n === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  po(a);
                  break;
                default:
                  a.textContent = "";
              }
          }
          break;
        case 5:
        case 26:
        case 27:
        case 6:
        case 4:
        case 17:
          break;
        case 30:
          n && a !== null && (n = wn(
            a.memoizedProps,
            a.stateNode
          ), l = t.memoizedProps, l = qn(l.default, l.update), l !== "none" && ji(
            a,
            n,
            l,
            a.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((l & 1024) !== 0) throw Error(r(163));
      }
      if (a = t.sibling, a !== null) {
        a.return = t.return, ft = a;
        break;
      }
      ft = t.return;
    }
  }
  function Qh(e, t, n) {
    var a = n.flags;
    switch (n.tag) {
      case 0:
      case 11:
      case 15:
        kn(e, n), a & 4 && Ul(5, n);
        break;
      case 1:
        if (kn(e, n), a & 4)
          if (e = n.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (d) {
              Be(n, n.return, d);
            }
          else {
            var l = Wa(
              n.type,
              t.memoizedProps
            );
            t = t.memoizedState;
            try {
              e.componentDidUpdate(
                l,
                t,
                e.__reactInternalSnapshotBeforeUpdate
              );
            } catch (d) {
              Be(
                n,
                n.return,
                d
              );
            }
          }
        a & 64 && Uh(n), a & 512 && Sn(n, n.return);
        break;
      case 3:
        if (kn(e, n), a & 64 && (e = n.updateQueue, e !== null)) {
          if (t = null, n.child !== null)
            switch (n.child.tag) {
              case 27:
              case 5:
                t = n.child.stateNode;
                break;
              case 1:
                t = n.child.stateNode;
            }
          try {
            Ad(e, t);
          } catch (d) {
            Be(n, n.return, d);
          }
        }
        break;
      case 27:
        t === null && a & 4 && Hh(n);
      case 26:
      case 5:
        kn(e, n), t === null && a & 4 && Or(n), a & 512 && Sn(n, n.return);
        break;
      case 12:
        kn(e, n);
        break;
      case 31:
        kn(e, n), a & 4 && Fh(e, n);
        break;
      case 13:
        kn(e, n), a & 4 && Wh(e, n), a & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (n = l0.bind(
          null,
          n
        ), B0(e, n))));
        break;
      case 22:
        if (a = n.memoizedState !== null || ot, !a) {
          var u = t !== null && t.memoizedState !== null || Ie;
          t = ot, l = Ie, ot = a, (Ie = u) && !l ? (a = 2, (n.subtreeFlags & 8772) !== 0 && (a |= 1), mn(
            e,
            n,
            a
          )) : kn(e, n), ot = t, Ie = l;
        }
        break;
      case 30:
        kn(e, n), a & 512 && Sn(n, n.return);
        break;
      case 7:
        a & 512 && Sn(n, n.return);
      default:
        kn(e, n);
    }
  }
  function Hr(e, t) {
    for (e = e.child; e !== null; )
      Kh(e, t), e = e.sibling;
  }
  function Kh(e, t) {
    switch (e.tag) {
      case 5:
      case 26:
        try {
          var n = e.stateNode;
          if (t) {
            var a = n.style;
            typeof a.setProperty == "function" ? a.setProperty("display", "none", "important") : a.display = "none";
          } else {
            var l = e.stateNode, u = e.memoizedProps.style, d = u != null && u.hasOwnProperty("display") ? u.display : null;
            l.style.display = d == null || typeof d == "boolean" ? "" : ("" + d).trim();
          }
        } catch (p) {
          Be(e, e.return, p);
        }
        Br(e, t);
        break;
      case 6:
        try {
          e.stateNode.nodeValue = t ? "" : e.memoizedProps, Ue = !0;
        } catch (p) {
          Be(e, e.return, p);
        }
        break;
      case 18:
        try {
          var g = e.stateNode;
          t ? Bm(g, !0) : Bm(e.stateNode, !1);
        } catch (p) {
          Be(e, e.return, p);
        }
        break;
      case 22:
      case 23:
        e.memoizedState === null && Hr(e, t);
        break;
      default:
        Hr(e, t);
    }
  }
  function Br(e, t) {
    if (e.subtreeFlags & 67108864)
      for (e = e.child; e !== null; ) {
        e: {
          var n = e, a = t;
          switch (n.tag) {
            case 4:
              Kh(n, a);
              break e;
            case 22:
              n.memoizedState === null && Br(n, a);
              break e;
            default:
              Br(n, a);
          }
        }
        e = e.sibling;
      }
  }
  function $h(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, $h(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && vs(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var $e = null, Nt = !1;
  function dn(e, t, n) {
    for (n = n.child; n !== null; )
      Jh(e, t, n), n = n.sibling;
  }
  function Jh(e, t, n) {
    if (Ht && typeof Ht.onCommitFiberUnmount == "function")
      try {
        Ht.onCommitFiberUnmount(sl, n);
      } catch {
      }
    switch (n.tag) {
      case 26:
        Ie || vt(n, t), dn(
          e,
          t,
          n
        ), n.memoizedState ? n.memoizedState.count-- : n.stateNode && !Ie && (n = n.stateNode, n.parentNode.removeChild(n));
        break;
      case 27:
        Ie || vt(n, t), wl(n);
        var a = $e, l = Nt;
        Ma(n.type) && ($e = n.stateNode, Nt = !1), dn(
          e,
          t,
          n
        ), eg(
          n.stateNode,
          n.type,
          n.memoizedProps
        ), $e = a, Nt = l;
        break;
      case 5:
        Ie || vt(n, t), wl(n);
      case 6:
        if (n.tag === 6 && wl(n), a = $e, l = Nt, $e = null, dn(
          e,
          t,
          n
        ), $e = a, Nt = l, $e !== null)
          if (Nt)
            try {
              ($e.nodeType === 9 ? $e.body : $e.nodeName === "HTML" ? $e.ownerDocument.body : $e).removeChild(n.stateNode), Ue = !0;
            } catch (u) {
              Be(
                n,
                t,
                u
              );
            }
          else
            try {
              $e.removeChild(n.stateNode), Ue = !0;
            } catch (u) {
              Be(
                n,
                t,
                u
              );
            }
        break;
      case 18:
        $e !== null && (Nt ? (e = $e, Hm(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          n.stateNode
        ), Pi(e)) : Hm($e, n.stateNode));
        break;
      case 4:
        a = $e, l = Nt, $e = n.stateNode.containerInfo, Nt = !0, dn(
          e,
          t,
          n
        ), $e = a, Nt = l;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        pa(2, n, t), Ie || pa(4, n, t), dn(
          e,
          t,
          n
        );
        break;
      case 1:
        Ie || (vt(n, t), a = n.stateNode, typeof a.componentWillUnmount == "function" && wh(
          n,
          t,
          a
        )), dn(
          e,
          t,
          n
        );
        break;
      case 21:
        dn(
          e,
          t,
          n
        );
        break;
      case 22:
        Ie = (a = Ie) || n.memoizedState !== null, dn(
          e,
          t,
          n
        ), Ie = a;
        break;
      case 30:
        vt(n, t), dn(
          e,
          t,
          n
        );
        break;
      case 7:
        Ie || vt(n, t), dn(
          e,
          t,
          n
        );
        break;
      default:
        dn(
          e,
          t,
          n
        );
    }
  }
  function Fh(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        Pi(e);
      } catch (n) {
        Be(t, t.return, n);
      }
    }
  }
  function Wh(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        Pi(e);
      } catch (n) {
        Be(t, t.return, n);
      }
  }
  function Ky(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new Gh()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new Gh()), t;
      default:
        throw Error(r(435, e.tag));
    }
  }
  function du(e, t) {
    var n = Ky(e);
    t.forEach(function(a) {
      if (!n.has(a)) {
        n.add(a);
        var l = s0.bind(null, e, a);
        a.then(l, l);
      }
    });
  }
  function xt(e, t, n) {
    var a = t.deletions;
    if (a !== null)
      for (var l = 0; l < a.length; l++) {
        var u = a[l], d = e, g = t, p = g;
        e: for (; p !== null; ) {
          switch (p.tag) {
            case 27:
              if (Ma(p.type)) {
                $e = p.stateNode, Nt = !1;
                break e;
              }
              break;
            case 5:
              $e = p.stateNode, Nt = !1;
              break e;
            case 3:
            case 4:
              $e = p.stateNode.containerInfo, Nt = !0;
              break e;
          }
          p = p.return;
        }
        if ($e === null) throw Error(r(160));
        Jh(d, g, u), $e = null, Nt = !1, d = u.alternate, d !== null && (d.return = null), u.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        Ph(t, e, n), t = t.sibling;
  }
  var hn = null;
  function Ph(e, t, n) {
    var a = e.alternate, l = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (l & 4 && (a = e.updateQueue, a = a !== null ? a.events : null, a !== null))
          for (var u = 0; u < a.length; u++) {
            var d = a[u];
            d.ref.impl = d.nextImpl;
          }
        xt(t, e, n), Tt(e), l & 4 && (pa(3, e, e.return), Ul(3, e), pa(5, e, e.return));
        break;
      case 1:
        xt(t, e, n), Tt(e), l & 512 && (Ie || a === null || vt(a, a.return)), l & 64 && ot && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? t : n.concat(t))));
        break;
      case 26:
        if (u = hn, xt(t, e, n), Tt(e), l & 512 && (Ie || a === null || vt(a, a.return)), l & 4)
          if (l = a !== null ? a.memoizedState : null, n = e.memoizedState, a === null)
            if (n === null)
              if (e.stateNode === null)
                if (ot)
                  e.stateNode = wm(
                    e.type,
                    e.memoizedProps,
                    t.containerInfo,
                    e
                  );
                else {
                  e: {
                    t = e.type, n = e.memoizedProps, l = u.ownerDocument || u;
                    t: switch (t) {
                      case "title":
                        a = l.getElementsByTagName("title")[0], (!a || a[rl] || a[dt] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = l.createElement(t), l.head.insertBefore(
                          a,
                          l.querySelector("head > title")
                        )), yt(a, t, n), a[dt] = e, ct(a), t = a;
                        break e;
                      case "link":
                        if (u = sg(
                          "link",
                          "href",
                          l
                        ).get(t + (n.href || ""))) {
                          for (d = 0; d < u.length; d++)
                            if (a = u[d], a.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && a.getAttribute("rel") === (n.rel == null ? null : n.rel) && a.getAttribute("title") === (n.title == null ? null : n.title) && a.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
                              u.splice(d, 1);
                              break t;
                            }
                        }
                        a = l.createElement(t), yt(a, t, n), l.head.appendChild(a);
                        break;
                      case "meta":
                        if (u = sg(
                          "meta",
                          "content",
                          l
                        ).get(t + (n.content || ""))) {
                          for (d = 0; d < u.length; d++)
                            if (a = u[d], a.getAttribute("content") === (n.content == null ? null : "" + n.content) && a.getAttribute("name") === (n.name == null ? null : n.name) && a.getAttribute("property") === (n.property == null ? null : n.property) && a.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && a.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
                              u.splice(d, 1);
                              break t;
                            }
                        }
                        a = l.createElement(t), yt(a, t, n), l.head.appendChild(a);
                        break;
                      default:
                        throw Error(r(468, t));
                    }
                    a[dt] = e, ct(a), t = a;
                  }
                  e.stateNode = t;
                }
              else
                ot || Mo(u, e.type, e.stateNode);
            else
              e.stateNode = lg(
                u,
                n,
                e.memoizedProps
              );
          else
            l !== n ? (l === null ? (t = a.stateNode, t === null || Ie || t.parentNode.removeChild(t)) : l.count--, n === null ? ot || Mo(u, e.type, e.stateNode) : lg(u, n, e.memoizedProps)) : n === null && e.stateNode !== null && zr(
              e,
              e.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        xt(t, e, n), Tt(e), l & 512 && (Ie || a === null || vt(a, a.return)), a !== null && l & 4 && zr(
          e,
          e.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (u = An, An = !1, xt(t, e, n), An = u, Tt(e), l & 512 && (Ie || a === null || vt(a, a.return)), e.flags & 32) {
          t = e.stateNode;
          try {
            vi(t, ""), Ue = !0;
          } catch (D) {
            Be(e, e.return, D);
          }
        }
        l & 4 && e.stateNode != null && (t = e.memoizedProps, zr(
          e,
          t,
          a !== null ? a.memoizedProps : t
        )), l & 1024 && (qr = !0);
        break;
      case 6:
        if (xt(t, e, n), Tt(e), l & 4) {
          if (e.stateNode === null)
            throw Error(r(162));
          t = e.memoizedProps, n = e.stateNode;
          try {
            n.nodeValue = t, Ue = !0;
          } catch (D) {
            Be(e, e.return, D);
          }
        }
        break;
      case 3:
        if (Ue = !1, Eu = null, u = hn, hn = Gl(t.containerInfo), xt(t, e, n), hn = u, Tt(e), l & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            Pi(t.containerInfo);
          } catch (D) {
            Be(e, e.return, D);
          }
        qr && (qr = !1, em(e)), Ue = !1;
        break;
      case 4:
        l = An, An = ot, a = _f(), u = hn, hn = Gl(
          e.stateNode.containerInfo
        ), xt(t, e, n), Tt(e), hn = u, Ue && ql && (ou = !0), Ue = a, An = l;
        break;
      case 12:
        xt(t, e, n), Tt(e);
        break;
      case 31:
        xt(t, e, n), Tt(e), l & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, du(e, t)));
        break;
      case 13:
        xt(t, e, n), Tt(e), e.child.flags & 8192 && e.memoizedState !== null != (a !== null && a.memoizedState !== null) && (gu = It()), l & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, du(e, t)));
        break;
      case 22:
        u = e.memoizedState !== null, d = a !== null && a.memoizedState !== null;
        var g = ot, p = Ie, z = An;
        ot = g || u, An = z || u, Ie = p || d, xt(t, e, n), Ie = p, An = z, ot = g, Tt(e), l & 8192 && (t = e.stateNode, t._visibility = u ? t._visibility & -2 : t._visibility | 1, !u || a === null || d || ot || Ie || (t = d || Ie, n = ot, a = Ie, ot = u || ot, Ie = t, ba(e, 2), ot = n, Ie = a), !u && An || Hr(e, u)), l & 4 && (t = e.updateQueue, t !== null && (n = t.retryQueue, n !== null && (t.retryQueue = null, du(e, n))));
        break;
      case 19:
        xt(t, e, n), Tt(e), l & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, du(e, t)));
        break;
      case 30:
        l & 512 && (Ie || a === null || vt(a, a.return)), l = _f(), u = ql, d = (n & 335544064) === n, g = e.memoizedProps, ql = d && qn(
          g.default,
          g.update
        ) !== "none", xt(t, e, n), Tt(e), d && a !== null && Ue && (e.flags |= 4), ql = u, Ue = l;
        break;
      case 21:
        break;
      case 7:
        l & 512 && (Ie || a === null || vt(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = e);
      default:
        xt(t, e, n), Tt(e);
    }
  }
  function Tt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var n, a = e.return; a !== null; ) {
          if (Ih(a)) {
            n = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var l = e.return; l !== null; ) {
          if (Er(l)) {
            var u = l.stateNode;
            a === null ? a = [u] : a.push(u);
          }
          if (kr(l)) break;
          l = l.return;
        }
        var d = a;
        if (n == null) throw Error(r(160));
        switch (n.tag) {
          case 27:
            var g = n.stateNode, p = Nr(e);
            su(
              e,
              p,
              g,
              d
            );
            break;
          case 5:
            var z = n.stateNode;
            n.flags & 32 && (vi(z, ""), n.flags &= -33);
            var D = Nr(e);
            su(
              e,
              D,
              z,
              d
            );
            break;
          case 3:
          case 4:
            var q = n.stateNode.containerInfo, A = Nr(e);
            Cr(
              e,
              A,
              q,
              d
            );
            break;
          default:
            throw Error(r(161));
        }
      } catch (R) {
        Be(e, e.return, R);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function em(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        em(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, Wi = !0, t.reset(), Wi = !1), e = e.sibling;
      }
  }
  function Ui(e, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        tm(t, e), t = t.sibling;
    else Lh(t);
  }
  function tm(e, t) {
    var n = e.alternate;
    if (n === null) Rr(e, !1);
    else
      switch (e.tag) {
        case 3:
          if (Ir = Mn = !1, Yh(), Ui(t, e), !Mn && !ou) {
            if (e = xn, e !== null)
              for (var a = 0; a < e.length; a += 3) {
                n = e[a];
                var l = e[a + 1];
                Zm(n, e[a + 2]), n = n.ownerDocument.documentElement, n !== null && n.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + l + ")"
                  }
                );
              }
            e = t.containerInfo, e = e.nodeType === 9 ? e.documentElement : e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "" && (e.style.viewTransitionName = "none", e.animate(
              { opacity: [0, 0], pointerEvents: ["none", "none"] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition-group(root)"
              }
            ), e.animate(
              { width: [0, 0], height: [0, 0] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition"
              }
            )), Ir = !0;
          }
          xn = null;
          break;
        case 5:
          Ui(t, e);
          break;
        case 4:
          a = Mn, Mn = !1, Ui(t, e), Mn && (ou = !0), Mn = a;
          break;
        case 22:
          e.memoizedState === null && (n.memoizedState !== null ? Rr(e, !1) : Ui(t, e));
          break;
        case 30:
          a = Mn, l = Yh(), Mn = !1, Ui(t, e), Mn && (e.flags |= 4);
          var u = e.memoizedProps, d = e.stateNode;
          t = wn(u, d), d = wn(n.memoizedProps, d);
          var g = qn(u.default, u.update);
          g === "none" ? t = !1 : (u = n.memoizedState, n.memoizedState = null, n = e.child, zt = 0, t = wr(
            e,
            n,
            t,
            d,
            g,
            u,
            !0
          ), zt !== (u === null ? 0 : u.length) && (e.flags |= 32)), (e.flags & 4) !== 0 && t ? (Zi(
            e,
            e.memoizedProps.onUpdate
          ), xn = l) : l !== null && (l.push.apply(l, xn), xn = l), Mn = (e.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          Ui(t, e);
      }
  }
  function kn(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        Qh(e, t.alternate, t), t = t.sibling;
  }
  function ba(e, t) {
    for (e = e.child; e !== null; ) {
      var n = e, a = t;
      switch (n.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          pa(4, n, n.return), ba(
            n,
            a
          );
          break;
        case 1:
          vt(n, n.return);
          var l = n.stateNode;
          typeof l.componentWillUnmount == "function" && wh(
            n,
            n.return,
            l
          ), ba(
            n,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && eg(
            n.stateNode,
            n.type,
            n.memoizedProps
          );
        case 5:
          vt(n, n.return), n.tag !== 5 && n.tag !== 27 || wl(n), ba(
            n,
            a
          );
          break;
        case 6:
          wl(n);
          break;
        case 26:
          vt(n, n.return), l = n.stateNode, n.memoizedState !== null || l === null || Ie || l.parentNode.removeChild(l), ba(
            n,
            a
          );
          break;
        case 22:
          n.memoizedState === null && ba(
            n,
            a
          );
          break;
        case 30:
          vt(n, n.return), ba(
            n,
            a
          );
          break;
        case 7:
          vt(n, n.return);
        default:
          ba(
            n,
            a
          );
      }
      e = e.sibling;
    }
  }
  function mn(e, t, n) {
    for (n = (t.subtreeFlags & 8772) !== 0 ? n : n & -2, t = t.child; t !== null; ) {
      var a = t.alternate, l = e, u = t, d = u.flags, g = (n & 1) !== 0;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          mn(
            l,
            u,
            n
          ), Ul(4, u);
          break;
        case 1:
          if (mn(
            l,
            u,
            n
          ), a = u, l = a.stateNode, typeof l.componentDidMount == "function")
            try {
              l.componentDidMount();
            } catch (D) {
              Be(a, a.return, D);
            }
          if (a = u, l = a.updateQueue, l !== null) {
            var p = a.stateNode;
            try {
              var z = l.shared.hiddenCallbacks;
              if (z !== null)
                for (l.shared.hiddenCallbacks = null, l = 0; l < z.length; l++)
                  Td(z[l], p);
            } catch (D) {
              Be(a, a.return, D);
            }
          }
          g && d & 64 && Uh(u), Sn(u, u.return);
          break;
        case 27:
          (n & 2) !== 0 && Hh(u);
        case 5:
          u.tag !== 5 && u.tag !== 27 || qh(u), mn(
            l,
            u,
            n
          ), g && a === null && d & 4 && Or(u), Sn(u, u.return);
          break;
        case 6:
          qh(u);
          break;
        case 26:
          p = u.stateNode, u.memoizedState !== null || p === null || ot || Mo(
            Gl(p.ownerDocument),
            u.type,
            p
          ), mn(
            l,
            u,
            n
          ), g && a === null && d & 4 && Or(u), Sn(u, u.return);
          break;
        case 12:
          mn(
            l,
            u,
            n
          );
          break;
        case 31:
          mn(
            l,
            u,
            n
          ), g && d & 4 && Fh(l, u);
          break;
        case 13:
          mn(
            l,
            u,
            n
          ), g && d & 4 && Wh(l, u);
          break;
        case 22:
          u.memoizedState === null && mn(
            l,
            u,
            n
          ), Sn(u, u.return);
          break;
        case 30:
          mn(
            l,
            u,
            n
          ), Sn(u, u.return);
          break;
        case 7:
          Sn(u, u.return);
        default:
          mn(
            l,
            u,
            n
          );
      }
      t = t.sibling;
    }
  }
  function Yr(e, t) {
    var n = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && xl(n));
  }
  function Zr(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && xl(e));
  }
  function ln(e, t, n, a) {
    var l = (n & 335544064) === n;
    if (t.subtreeFlags & (l ? 10262 : 10256))
      for (t = t.child; t !== null; )
        nm(
          e,
          t,
          n,
          a
        ), t = t.sibling;
    else l && Xh(t);
  }
  function nm(e, t, n, a) {
    var l = (n & 335544064) === n;
    l && t.alternate === null && t.return !== null && t.return.alternate !== null && ru(t);
    var u = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        ln(
          e,
          t,
          n,
          a
        ), u & 2048 && Ul(9, t);
        break;
      case 1:
        ln(
          e,
          t,
          n,
          a
        );
        break;
      case 3:
        ln(
          e,
          t,
          n,
          a
        ), l && Ir && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), u & 2048 && (u = null, t.alternate !== null && (u = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== u && (t.refCount++, u != null && xl(u)));
        break;
      case 12:
        if (u & 2048) {
          ln(
            e,
            t,
            n,
            a
          ), u = t.stateNode;
          try {
            var d = t.memoizedProps, g = d.id, p = d.onPostCommit;
            typeof p == "function" && p(
              g,
              t.alternate === null ? "mount" : "update",
              u.passiveEffectDuration,
              -0
            );
          } catch (z) {
            Be(t, t.return, z);
          }
        } else
          ln(
            e,
            t,
            n,
            a
          );
        break;
      case 31:
        ln(
          e,
          t,
          n,
          a
        );
        break;
      case 13:
        ln(
          e,
          t,
          n,
          a
        );
        break;
      case 23:
        break;
      case 22:
        d = t.stateNode, g = t.alternate, t.memoizedState !== null ? (l && g !== null && g.memoizedState === null && ru(g), d._visibility & 2 ? ln(
          e,
          t,
          n,
          a
        ) : Il(
          e,
          t
        )) : (l && g !== null && g.memoizedState !== null && ru(t), d._visibility & 2 ? ln(
          e,
          t,
          n,
          a
        ) : (d._visibility |= 2, wi(
          e,
          t,
          n,
          a,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), u & 2048 && Yr(g, t);
        break;
      case 24:
        ln(
          e,
          t,
          n,
          a
        ), u & 2048 && Zr(t.alternate, t);
        break;
      case 30:
        l && (u = t.alternate, u !== null && (Tn(u.child, !0), Tn(t.child, !0))), ln(
          e,
          t,
          n,
          a
        );
        break;
      default:
        ln(
          e,
          t,
          n,
          a
        );
    }
  }
  function wi(e, t, n, a, l) {
    for (l = l && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var u = e, d = t, g = n, p = a, z = d.flags;
      switch (d.tag) {
        case 0:
        case 11:
        case 15:
          wi(
            u,
            d,
            g,
            p,
            l
          ), Ul(8, d);
          break;
        case 23:
          break;
        case 22:
          var D = d.stateNode;
          d.memoizedState !== null ? D._visibility & 2 ? wi(
            u,
            d,
            g,
            p,
            l
          ) : Il(
            u,
            d
          ) : (D._visibility |= 2, wi(
            u,
            d,
            g,
            p,
            l
          )), l && z & 2048 && Yr(
            d.alternate,
            d
          );
          break;
        case 24:
          wi(
            u,
            d,
            g,
            p,
            l
          ), l && z & 2048 && Zr(d.alternate, d);
          break;
        default:
          wi(
            u,
            d,
            g,
            p,
            l
          );
      }
      t = t.sibling;
    }
  }
  function Il(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var n = e, a = t, l = a.flags;
        switch (a.tag) {
          case 22:
            Il(n, a), l & 2048 && Yr(
              a.alternate,
              a
            );
            break;
          case 24:
            Il(n, a), l & 2048 && Zr(a.alternate, a);
            break;
          default:
            Il(n, a);
        }
        t = t.sibling;
      }
  }
  var Pa = 8192;
  function ei(e, t, n) {
    if (e.subtreeFlags & Pa)
      for (e = e.child; e !== null; )
        am(
          e,
          t,
          n
        ), e = e.sibling;
  }
  function am(e, t, n) {
    switch (e.tag) {
      case 26:
        ei(
          e,
          t,
          n
        ), e.flags & Pa && (e.memoizedState !== null ? ep(
          n,
          hn,
          e.memoizedState,
          e.memoizedProps
        ) : (e = e.stateNode, (t & 335544128) === t && og(n, e)));
        break;
      case 5:
        ei(
          e,
          t,
          n
        ), e.flags & Pa && (e = e.stateNode, (t & 335544128) === t && og(n, e));
        break;
      case 3:
      case 4:
        var a = hn;
        hn = Gl(e.stateNode.containerInfo), ei(
          e,
          t,
          n
        ), hn = a;
        break;
      case 22:
        e.memoizedState === null && (a = e.alternate, a !== null && a.memoizedState !== null ? (a = Pa, Pa = 16777216, ei(
          e,
          t,
          n
        ), Pa = a) : ei(
          e,
          t,
          n
        ));
        break;
      case 30:
        if ((e.flags & Pa) !== 0 && (a = e.memoizedProps.name, a != null && a !== "auto")) {
          var l = e.stateNode;
          l.paired = null, Xt === null && (Xt = /* @__PURE__ */ new Map()), Xt.set(a, l);
        }
        ei(
          e,
          t,
          n
        );
        break;
      default:
        ei(
          e,
          t,
          n
        );
    }
  }
  function im(e) {
    var t = e.alternate;
    if (t !== null && (e = t.child, e !== null)) {
      t.child = null;
      do
        t = e.sibling, e.sibling = null, e = t;
      while (e !== null);
    }
  }
  function Hl(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var n = 0; n < t.length; n++) {
          var a = t[n];
          ft = a, sm(
            a,
            e
          );
        }
      im(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        lm(e), e = e.sibling;
  }
  function lm(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        Hl(e), e.flags & 2048 && pa(9, e, e.return);
        break;
      case 3:
        Hl(e);
        break;
      case 12:
        Hl(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, hu(e)) : Hl(e);
        break;
      default:
        Hl(e);
    }
  }
  function hu(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var n = 0; n < t.length; n++) {
          var a = t[n];
          ft = a, sm(
            a,
            e
          );
        }
      im(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          pa(8, t, t.return), hu(t);
          break;
        case 22:
          n = t.stateNode, n._visibility & 2 && (n._visibility &= -3, hu(t));
          break;
        default:
          hu(t);
      }
      e = e.sibling;
    }
  }
  function sm(e, t) {
    for (; ft !== null; ) {
      var n = ft;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          pa(8, n, t);
          break;
        case 23:
        case 22:
          if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
            var a = n.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          xl(n.memoizedState.cache);
      }
      if (a = n.child, a !== null) a.return = n, ft = a;
      else
        e: for (n = e; ft !== null; ) {
          a = ft;
          var l = a.sibling, u = a.return;
          if ($h(a), a === n) {
            ft = null;
            break e;
          }
          if (l !== null) {
            l.return = u, ft = l;
            break e;
          }
          ft = u;
        }
    }
  }
  var $y = {
    getCacheForType: function(e) {
      var t = ht(nt), n = t.data.get(e);
      return n === void 0 && (n = e(), t.data.set(e, n)), n;
    },
    cacheSignal: function() {
      return ht(nt).controller.signal;
    }
  }, Jy = typeof WeakMap == "function" ? WeakMap : Map, we = 0, Xe = null, xe = null, Ee = 0, He = 0, Lt = null, _a = !1, qi = !1, Vr = !1, Gn = 0, Pe = 0, Sa = 0, ti = 0, mu = 0, Gt = 0, Ii = 0, Bl = null, Ct = null, Xr = !1, gu = 0, um = 0, vu = 1 / 0, yu = null, xa = null, Fe = 0, gn = null, ni = null, En = 0, Lr = 0, Gr = null, cm = null, Hi = null, Bi = null, Yi = null, Yl = 0, pu = null;
  function Qt() {
    return (we & 2) !== 0 && Ee !== 0 ? Ee & -Ee : ee.T !== null ? no() : ff();
  }
  function rm() {
    if (Gt === 0)
      if ((Ee & 536870912) === 0 || _e) {
        var e = ds;
        ds <<= 1, (ds & 3932160) === 0 && (ds = 262144), Gt = e;
      } else Gt = 536870912;
    return e = mt.current, e !== null && (e.flags |= 32), Gt;
  }
  function Zi(e, t) {
    if (t != null) {
      var n = e.stateNode, a = n.ref;
      a === null && (a = n.ref = Vm(
        wn(e.memoizedProps, n)
      )), Bi === null && (Bi = []), Bi.push(t.bind(null, a));
    }
  }
  function Rt(e, t, n) {
    (e === Xe && (He === 2 || He === 9) || e.cancelPendingCommit !== null) && (Vi(e, 0), Ta(
      e,
      Ee,
      Gt,
      !1
    )), cl(e, n), ((we & 2) === 0 || e !== Xe) && (e === Xe && ((we & 2) === 0 && (ti |= n), Pe === 4 && Ta(
      e,
      Ee,
      Gt,
      !1
    )), On(e));
  }
  function om(e, t, n) {
    if ((we & 6) !== 0) throw Error(r(327));
    var a = !n && (t & 127) === 0 && (t & e.expiredLanes) === 0 || ul(e, t), l = a ? Py(e, t) : Kr(e, t, !0), u = a;
    do {
      if (l === 0) {
        qi && !a && Ta(e, t, 0, !1);
        break;
      } else {
        if (n = e.current.alternate, u && !Fy(n)) {
          l = Kr(e, t, !1), u = !1;
          continue;
        }
        if (l === 2) {
          if (u = t, e.errorRecoveryDisabledLanes & u)
            var d = 0;
          else
            d = e.pendingLanes & -536870913, d = d !== 0 ? d : d & 536870912 ? 536870912 : 0;
          if (d !== 0) {
            t = d;
            e: {
              var g = e;
              l = Bl;
              var p = g.current.memoizedState.isDehydrated;
              if (p && (Vi(g, d).flags |= 256), d = Kr(
                g,
                d,
                !1
              ), d !== 2 && d !== 6) {
                if (Vr && !p) {
                  g.errorRecoveryDisabledLanes |= u, ti |= u, l = 4;
                  break e;
                }
                u = Ct, Ct = l, u !== null && (Ct === null ? Ct = u : Ct.push.apply(
                  Ct,
                  u
                ));
              }
              l = d;
            }
            if (u = !1, l !== 2) continue;
          }
        }
        if (l === 1) {
          Vi(e, 0), Ta(e, t, 0, !0);
          break;
        }
        e: {
          switch (a = e, u = l, u) {
            case 0:
            case 1:
              throw Error(r(345));
            case 4:
              if ((t & 4194048) !== t && (t & 62914560) !== t)
                break;
            case 6:
              Ta(
                a,
                t,
                Gt,
                !_a
              );
              break e;
            case 2:
              Ct = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(r(329));
          }
          if ((t & 62914560) === t && (l = gu + 300 - It(), 10 < l)) {
            if (Ta(
              a,
              t,
              Gt,
              !_a
            ), ms(a, 0, !0) !== 0) break e;
            En = t, a.timeoutHandle = mo(
              fm.bind(
                null,
                a,
                n,
                Ct,
                yu,
                Xr,
                t,
                Gt,
                ti,
                Ii,
                _a,
                u,
                "Throttled",
                -0,
                0
              ),
              l
            );
            break e;
          }
          fm(
            a,
            n,
            Ct,
            yu,
            Xr,
            t,
            Gt,
            ti,
            Ii,
            _a,
            u,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    On(e);
  }
  function fm(e, t, n, a, l, u, d, g, p, z, D, q, A, R) {
    e.timeoutHandle = -1;
    var V = t.subtreeFlags, P = (u & 335544064) === u;
    if (q = null, (P || V & 8192 || (V & 16785408) === 16785408) && (q = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: pn
    }, Xt = null, am(
      t,
      u,
      q
    ), P && (V = q, P = e.containerInfo, P = (P.nodeType === 9 ? P : P.ownerDocument).__reactViewTransition, P != null && (V.count++, V.waitingForViewTransition = !0, V = $l.bind(V), P.finished.then(V, V))), V = (u & 62914560) === u ? gu - It() : (u & 4194048) === u ? um - It() : 0, V = tp(
      q,
      V
    ), V !== null)) {
      En = u, e.cancelPendingCommit = V(
        bm.bind(
          null,
          e,
          t,
          u,
          n,
          a,
          l,
          d,
          g,
          p,
          z,
          D,
          q,
          null,
          A,
          R
        )
      ), Ta(e, u, d, !z);
      return;
    }
    bm(
      e,
      t,
      u,
      n,
      a,
      l,
      d,
      g,
      p,
      z,
      D,
      q
    );
  }
  function Fy(e) {
    for (var t = e; ; ) {
      var n = t.tag;
      if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null)))
        for (var a = 0; a < n.length; a++) {
          var l = n[a], u = l.getSnapshot;
          l = l.value;
          try {
            if (!Zt(u(), l)) return !1;
          } catch {
            return !1;
          }
        }
      if (n = t.child, t.subtreeFlags & 16384 && n !== null)
        n.return = t, t = n;
      else {
        if (t === e) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e) return !0;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    }
    return !0;
  }
  function Ta(e, t, n, a) {
    t = sf(e, t), t &= ~mu, t &= ~ti, e.suspendedLanes |= t, e.pingedLanes &= ~t, a && (e.warmLanes |= t), a = e.expirationTimes;
    for (var l = t; 0 < l; ) {
      var u = 31 - Bt(l), d = 1 << u;
      a[u] = -1, l &= ~d;
    }
    n !== 0 && cf(e, n, t);
  }
  function bu() {
    return (we & 6) === 0 ? (Zl(0), !1) : !0;
  }
  function Qr() {
    if (xe !== null) {
      if (He === 0)
        var e = xe.return;
      else
        e = xe, Bn = Va = null, tr(e), zi = null, Ml = 0, e = xe;
      for (; e !== null; )
        jh(e.alternate, e), e = e.return;
      xe = null;
    }
  }
  function Vi(e, t) {
    var n = e.timeoutHandle;
    return n !== -1 && (e.timeoutHandle = -1, S0(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), En = 0, Qr(), Xe = e, xe = n = In(e.current, null), Ee = t, He = 0, Lt = null, _a = !1, qi = ul(e, t), Vr = !1, Ii = Gt = mu = ti = Sa = Pe = 0, Ct = Bl = null, Xr = !1, Gn = sf(e, t), Es(), n;
  }
  function dm(e, t) {
    me = null, ee.H = Ws, t === Oi || t === Is ? (t = bd(), He = 3) : t === Zc ? (t = bd(), He = 4) : He = t === vr ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, Lt = t, xe === null && (Pe = 1, Ps(
      e,
      en(t, e.current)
    ));
  }
  function hm() {
    var e = mt.current;
    return e === null ? !0 : (Ee & 4194048) === Ee ? bt === null : (Ee & 62914560) === Ee || (Ee & 536870912) !== 0 ? e === bt : !1;
  }
  function mm() {
    var e = ee.H;
    return ee.H = Ws, e === null ? Ws : e;
  }
  function gm() {
    var e = ee.A;
    return ee.A = $y, e;
  }
  function _u() {
    Pe = 4, _a || (Ee & 4194048) !== Ee && mt.current !== null || (qi = !0), (Sa & 134217727) === 0 && (ti & 134217727) === 0 || Xe === null || Ta(
      Xe,
      Ee,
      Gt,
      !1
    );
  }
  function Kr(e, t, n) {
    var a = we;
    we |= 2;
    var l = mm(), u = gm();
    (Xe !== e || Ee !== t) && (yu = null, Vi(e, t)), t = !1;
    var d = Pe;
    e: do
      try {
        if (He !== 0 && xe !== null) {
          var g = xe, p = Lt;
          switch (He) {
            case 8:
              Qr(), d = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              mt.current === null && (t = !0);
              var z = He;
              if (He = 0, Lt = null, Xi(e, g, p, z), n && qi) {
                d = 0;
                break e;
              }
              break;
            default:
              z = He, He = 0, Lt = null, Xi(e, g, p, z);
          }
        }
        Wy(), d = Pe;
        break;
      } catch (D) {
        dm(e, D);
      }
    while (!0);
    return t && e.shellSuspendCounter++, Bn = Va = null, we = a, ee.H = l, ee.A = u, xe === null && (Xe = null, Ee = 0, Es()), d;
  }
  function Wy() {
    for (; xe !== null; ) vm(xe);
  }
  function Py(e, t) {
    var n = we;
    we |= 2;
    var a = mm(), l = gm();
    Xe !== e || Ee !== t ? (yu = null, vu = It() + 500, Vi(e, t)) : qi = ul(
      e,
      t
    );
    e: do
      try {
        if (He !== 0 && xe !== null) {
          t = xe;
          var u = Lt;
          t: switch (He) {
            case 1:
              He = 0, Lt = null, Xi(e, t, u, 1);
              break;
            case 2:
            case 9:
              if (yd(u)) {
                He = 0, Lt = null, ym(t);
                break;
              }
              t = function() {
                He !== 2 && He !== 9 || Xe !== e || (He = 7), On(e);
              }, u.then(t, t);
              break e;
            case 3:
              He = 7;
              break e;
            case 4:
              He = 5;
              break e;
            case 7:
              yd(u) ? (He = 0, Lt = null, ym(t)) : (He = 0, Lt = null, Xi(e, t, u, 7));
              break;
            case 5:
              var d = null;
              switch (xe.tag) {
                case 26:
                  d = xe.memoizedState;
                case 5:
                case 27:
                  var g = xe;
                  if (d ? cg(d) : g.stateNode.complete) {
                    He = 0, Lt = null;
                    var p = g.sibling;
                    if (p !== null) xe = p;
                    else {
                      var z = g.return;
                      z !== null ? (xe = z, Su(z)) : xe = null;
                    }
                    break t;
                  }
              }
              He = 0, Lt = null, Xi(e, t, u, 5);
              break;
            case 6:
              He = 0, Lt = null, Xi(e, t, u, 6);
              break;
            case 8:
              Qr(), Pe = 6;
              break e;
            default:
              throw Error(r(462));
          }
        }
        e0();
        break;
      } catch (D) {
        dm(e, D);
      }
    while (!0);
    return Bn = Va = null, ee.H = a, ee.A = l, we = n, xe !== null ? 0 : (Xe = null, Ee = 0, Es(), Pe);
  }
  function e0() {
    for (; xe !== null && !yv(); )
      vm(xe);
  }
  function vm(e) {
    var t = Rh(e.alternate, e, Gn);
    e.memoizedProps = e.pendingProps, t === null ? Su(e) : xe = t;
  }
  function ym(e) {
    var t = e, n = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = Mh(
          n,
          t,
          t.pendingProps,
          t.type,
          void 0,
          Ee
        );
        break;
      case 11:
        t = Mh(
          n,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          Ee
        );
        break;
      case 5:
        tr(t);
        var a = t;
        a === rt && (_e ? (Ds(a), a.tag === 5 && a.stateNode != null && (Le = a.stateNode)) : (Ds(a), _e = !0));
      default:
        jh(n, t), t = xe = sd(t, Gn), t = Rh(n, t, Gn);
    }
    e.memoizedProps = e.pendingProps, t === null ? Su(e) : xe = t;
  }
  function Xi(e, t, n, a) {
    Bn = Va = null, tr(t), zi = null, Ml = 0;
    var l = t.return;
    try {
      if (Yy(
        e,
        l,
        t,
        n,
        Ee
      )) {
        Pe = 1, Ps(
          e,
          en(n, e.current)
        ), xe = null;
        return;
      }
    } catch (u) {
      if (l !== null) throw xe = l, u;
      Pe = 1, Ps(
        e,
        en(n, e.current)
      ), xe = null;
      return;
    }
    t.flags & 32768 ? (_e || a === 1 ? e = !0 : qi || (Ee & 536870912) !== 0 ? e = !1 : (_a = e = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = mt.current, a !== null && a.tag === 13 && (a.flags |= 16384))), pm(t, e)) : Su(t);
  }
  function Su(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        pm(
          t,
          _a
        );
        return;
      }
      e = t.return;
      var n = Ly(
        t.alternate,
        t,
        Gn
      );
      if (n !== null) {
        xe = n;
        return;
      }
      if (t = t.sibling, t !== null) {
        xe = t;
        return;
      }
      xe = t = e;
    } while (t !== null);
    Pe === 0 && (Pe = 5);
  }
  function pm(e, t) {
    do {
      var n = Gy(e.alternate, e);
      if (n !== null) {
        n.flags &= 32767, xe = n;
        return;
      }
      if (n = e.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling, e !== null)) {
        xe = e;
        return;
      }
      xe = e = n;
    } while (e !== null);
    Pe = 6, xe = null;
  }
  function bm(e, t, n, a, l, u, d, g, p, z, D, q) {
    e.cancelPendingCommit = null;
    do
      xu();
    while (Fe !== 0);
    if ((we & 6) !== 0) throw Error(r(327));
    if (t !== null) {
      if (t === e.current) throw Error(r(177));
      e === Xe && (xe = Xe = null, Ee = 0), ni = t, gn = e, En = n, Gr = l, cm = a, t0(
        e,
        t,
        n,
        d,
        g,
        p,
        q
      );
    }
  }
  function t0(e, t, n, a, l, u, d) {
    var g = t.lanes | t.childLanes;
    if (Lr = g, g |= zc, Ev(
      e,
      n,
      g,
      a,
      l,
      u
    ), Bi = null, (n & 335544064) === n ? (Yi = zy(e), a = 10262) : (Yi = null, a = 10256), (t.subtreeFlags & a) !== 0 || (t.flags & a) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, u0(os, function() {
      return Wr(), null;
    })) : (e.callbackNode = null, e.callbackPriority = 0), uu = !1, a = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || a) {
      a = ee.T, ee.T = null, l = ce.p, ce.p = 2, u = we, we |= 4;
      try {
        Qy(e, t, n);
      } finally {
        we = u, ce.p = l, ee.T = a;
      }
    }
    Fe = 1, uu ? Hi = E0(
      d,
      e.containerInfo,
      Yi,
      $r,
      Jr,
      a0,
      Fr,
      Wr,
      n0
    ) : ($r(), Jr(), Fr());
  }
  function n0(e) {
    if (Fe !== 0) {
      var t = gn.onRecoverableError;
      t(e, { componentStack: null });
    }
  }
  function a0() {
    Fe === 3 && (Fe = 0, tm(ni, gn), Fe = 4);
  }
  function $r() {
    if (Fe === 1) {
      Fe = 0;
      var e = gn, t = ni, n = En, a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        a = ee.T, ee.T = null;
        var l = ce.p;
        ce.p = 2;
        var u = we;
        we |= 4;
        try {
          ql = ou = !1, Ph(t, e, n), n = oo;
          var d = Jf(e.containerInfo), g = n.focusedElem, p = n.selectionRange;
          if (d !== g && g && g.ownerDocument && $f(
            g.ownerDocument.documentElement,
            g
          )) {
            if (p !== null && Ac(g)) {
              var z = p.start, D = p.end;
              if (D === void 0 && (D = z), "selectionStart" in g)
                g.selectionStart = z, g.selectionEnd = Math.min(
                  D,
                  g.value.length
                );
              else {
                var q = g.ownerDocument || document, A = q && q.defaultView || window;
                if (A.getSelection) {
                  var R = A.getSelection(), V = g.textContent.length, P = Math.min(p.start, V), ge = p.end === void 0 ? P : Math.min(p.end, V);
                  !R.extend && P > ge && (d = ge, ge = P, P = d);
                  var E = Kf(
                    g,
                    P
                  ), _ = Kf(
                    g,
                    ge
                  );
                  if (E && _ && (R.rangeCount !== 1 || R.anchorNode !== E.node || R.anchorOffset !== E.offset || R.focusNode !== _.node || R.focusOffset !== _.offset)) {
                    var C = q.createRange();
                    C.setStart(E.node, E.offset), R.removeAllRanges(), P > ge ? (R.addRange(C), R.extend(_.node, _.offset)) : (C.setEnd(_.node, _.offset), R.addRange(C));
                  }
                }
              }
            }
            for (q = [], R = g; R = R.parentNode; )
              R.nodeType === 1 && q.push({
                element: R,
                left: R.scrollLeft,
                top: R.scrollTop
              });
            for (typeof g.focus == "function" && g.focus(), g = 0; g < q.length; g++) {
              var w = q[g];
              w.element.scrollLeft = w.left, w.element.scrollTop = w.top;
            }
          }
          Wi = !!ro, oo = ro = null;
        } finally {
          we = u, ce.p = l, ee.T = a;
        }
      }
      e.current = t, Fe = 2;
    }
  }
  function Jr() {
    if (Fe === 2) {
      Fe = 0;
      var e = gn, t = ni, n = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || n) {
        n = ee.T, ee.T = null;
        var a = ce.p;
        ce.p = 2;
        var l = we;
        we |= 4;
        try {
          Qh(e, t.alternate, t);
        } finally {
          we = l, ce.p = a, ee.T = n;
        }
      }
      Fe = 3;
    }
  }
  function Fr() {
    if (Fe === 4 || Fe === 3) {
      Fe = 0;
      var e = Hi;
      Hi = null, pv();
      var t = gn, n = ni, a = En, l = cm, u = (a & 335544064) === a ? 10262 : 10256;
      if ((n.subtreeFlags & u) !== 0 || (n.flags & u) !== 0 ? Fe = 5 : (Fe = 0, ni = gn = null, _m(t, t.pendingLanes)), u = t.pendingLanes, u === 0 && (xa = null), sc(a), n = n.stateNode, Ht && typeof Ht.onCommitFiberRoot == "function")
        try {
          Ht.onCommitFiberRoot(
            sl,
            n,
            void 0,
            (n.current.flags & 128) === 128
          );
        } catch {
        }
      if (l !== null) {
        n = ee.T, u = ce.p, ce.p = 2, ee.T = null;
        try {
          for (var d = t.onRecoverableError, g = 0; g < l.length; g++) {
            var p = l[g];
            d(p.value, {
              componentStack: p.stack
            });
          }
        } finally {
          ee.T = n, ce.p = u;
        }
      }
      if (l = Bi, d = Yi, Yi = null, l !== null && (Bi = null, d === null && (d = []), e !== null))
        for (p = 0; p < l.length; p++)
          n = (0, l[p])(
            d
          ), n !== void 0 && e.finished.finally(n);
      (En & 3) !== 0 && xu(), On(t), u = t.pendingLanes, (a & 261930) !== 0 && (u & 42) !== 0 ? t === pu ? Yl++ : (Yl = 0, pu = t) : (Yl = 0, pu = null), Zl(0);
    }
  }
  function _m(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, xl(t)));
  }
  function xu() {
    return Hi !== null && (Hi.skipTransition(), Hi = null), $r(), Jr(), Fr(), Wr();
  }
  function Wr() {
    if (Fe !== 5) return !1;
    var e = gn, t = Lr;
    Lr = 0;
    var n = sc(En), a = ee.T, l = ce.p;
    try {
      ce.p = 32 > n ? 32 : n, ee.T = null, n = Gr, Gr = null;
      var u = gn, d = En;
      if (Fe = 0, ni = gn = null, En = 0, (we & 6) !== 0) throw Error(r(331));
      var g = we;
      if (we |= 4, lm(u.current), nm(
        u,
        u.current,
        d,
        n
      ), we = g, Zl(0, !1), Ht && typeof Ht.onPostCommitFiberRoot == "function")
        try {
          Ht.onPostCommitFiberRoot(sl, u);
        } catch {
        }
      return !0;
    } finally {
      ce.p = l, ee.T = a, _m(e, t);
    }
  }
  function Sm(e, t, n) {
    t = en(n, t), t = gr(e.stateNode, t, 2), e = ma(e, t, 2), e !== null && (cl(e, 2), On(e));
  }
  function Be(e, t, n) {
    if (e.tag === 3)
      Sm(e, e, n);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          Sm(
            t,
            e,
            n
          );
          break;
        } else if (t.tag === 1) {
          var a = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (xa === null || !xa.has(a))) {
            e = en(n, e), n = yh(2), a = ma(t, n, 2), a !== null && (ph(
              n,
              a,
              t,
              e
            ), cl(a, 2), On(a));
            break;
          }
        }
        t = t.return;
      }
  }
  function Pr(e, t, n) {
    var a = e.pingCache;
    if (a === null) {
      a = e.pingCache = new Jy();
      var l = /* @__PURE__ */ new Set();
      a.set(t, l);
    } else
      l = a.get(t), l === void 0 && (l = /* @__PURE__ */ new Set(), a.set(t, l));
    l.has(n) || (Vr = !0, l.add(n), e = i0.bind(null, e, t, n), t.then(e, e));
  }
  function i0(e, t, n) {
    var a = e.pingCache;
    a !== null && a.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, Xe === e && (Ee & n) === n && ((Pe === 4 || Pe === 3 && (Ee & 62914560) === Ee && 300 > It() - gu) && (we & 2) === 0 ? Vi(e, 0) : mu |= n, Ii === Ee && (Ii = 0)), On(e);
  }
  function xm(e, t) {
    t === 0 && (t = uf()), e = Ba(e, t), e !== null && (cl(e, t), On(e));
  }
  function l0(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), xm(e, n);
  }
  function s0(e, t) {
    var n = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var a = e.stateNode, l = e.memoizedState;
        l !== null && (n = l.retryLane);
        break;
      case 19:
        a = e.stateNode;
        break;
      case 22:
        a = e.stateNode._retryCache;
        break;
      default:
        throw Error(r(314));
    }
    a !== null && a.delete(t), xm(e, n);
  }
  function u0(e, t) {
    return nc(e, t);
  }
  var Li = null, Gi = null, eo = !1, Tu = !1, to = !1, Aa = 0;
  function On(e) {
    e !== Gi && e.next === null && (Gi === null ? Li = Gi = e : Gi = Gi.next = e), Tu = !0, eo || (eo = !0, r0());
  }
  function Zl(e, t) {
    if (!to && Tu) {
      to = !0;
      do
        for (var n = !1, a = Li; a !== null; ) {
          if (e !== 0) {
            var l = a.pendingLanes;
            if (l === 0) var u = 0;
            else {
              var d = a.suspendedLanes, g = a.pingedLanes;
              u = (1 << 31 - Bt(42 | e) + 1) - 1, u &= l & ~(d & ~g), u = u & 201326741 ? u & 201326741 | 1 : u ? u | 2 : 0;
            }
            u !== 0 && (n = !0, km(a, u));
          } else
            u = Ee, u = ms(
              a,
              a === Xe ? u : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (u & 3) === 0 || ul(a, u) || (n = !0, km(a, u));
          a = a.next;
        }
      while (n);
      to = !1;
    }
  }
  function c0() {
    Tm();
  }
  function Tm() {
    Tu = eo = !1;
    var e = 0;
    Aa !== 0 && _0() && (e = Aa);
    for (var t = It(), n = null, a = Li; a !== null; ) {
      var l = a.next, u = Am(a, t);
      u === 0 ? (a.next = null, n === null ? Li = l : n.next = l, l === null && (Gi = n)) : (n = a, (e !== 0 || (u & 3) !== 0) && (Tu = !0)), a = l;
    }
    Fe !== 0 && Fe !== 5 || Zl(e), Aa !== 0 && (Aa = 0);
  }
  function Am(e, t) {
    for (var n = e.suspendedLanes, a = e.pingedLanes, l = e.expirationTimes, u = e.pendingLanes & -62914561; 0 < u; ) {
      var d = 31 - Bt(u), g = 1 << d, p = l[d];
      p === -1 ? ((g & n) === 0 || (g & a) !== 0) && (l[d] = kv(g, t)) : p <= t && (e.expiredLanes |= g), u &= ~g;
    }
    if (t = Xe, n = Ee, n = ms(
      e,
      e === t ? n : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a = e.callbackNode, n === 0 || e === t && (He === 2 || He === 9) || e.cancelPendingCommit !== null)
      return a !== null && a !== null && ac(a), e.callbackNode = null, e.callbackPriority = 0;
    if ((n & 3) === 0 || ul(e, n)) {
      if (t = n & -n, t === e.callbackPriority) return t;
      switch (a !== null && ac(a), sc(n)) {
        case 2:
        case 8:
          n = af;
          break;
        case 32:
          n = os;
          break;
        case 268435456:
          n = lf;
          break;
        default:
          n = os;
      }
      return a = Mm.bind(null, e), n = nc(n, a), e.callbackPriority = t, e.callbackNode = n, t;
    }
    return a !== null && a !== null && ac(a), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function Mm(e, t) {
    if (Fe !== 0 && Fe !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var n = e.callbackNode;
    if (xu() && e.callbackNode !== n)
      return null;
    var a = Ee;
    return a = ms(
      e,
      e === Xe ? a : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a === 0 ? null : (om(e, a, t), Am(e, It()), e.callbackNode != null && e.callbackNode === n ? Mm.bind(null, e) : null);
  }
  function km(e, t) {
    if (xu()) return null;
    om(e, t, !0);
  }
  function r0() {
    x0(function() {
      (we & 6) !== 0 ? nc(
        nf,
        c0
      ) : Tm();
    });
  }
  function no() {
    if (Aa === 0) {
      var e = Ga;
      e === 0 && (e = fs, fs <<= 1, (fs & 261888) === 0 && (fs = 256)), Aa = e;
    }
    return Aa;
  }
  function Em(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : bs(e);
  }
  function o0(e, t, n, a, l) {
    if (t === "submit" && n && n.stateNode === l) {
      var u = Em(
        (l[Et] || null).action
      ), d = a.submitter;
      d && (t = (t = d[Et] || null) ? Em(t.formAction) : d.getAttribute("formAction"), t !== null && (u = t, d = null));
      var g = new Ts(
        "action",
        "action",
        null,
        a,
        l
      );
      e.push({
        event: g,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (Aa !== 0) {
                  var p = new FormData(l, d);
                  or(
                    n,
                    {
                      pending: !0,
                      data: p,
                      method: l.method,
                      action: u
                    },
                    null,
                    p
                  );
                }
              } else
                typeof u == "function" && (g.preventDefault(), p = new FormData(l, d), or(
                  n,
                  {
                    pending: !0,
                    data: p,
                    method: l.method,
                    action: u
                  },
                  u,
                  p
                ));
            },
            currentTarget: l
          }
        ]
      });
    }
  }
  for (var ao = 0; ao < Oc.length; ao++) {
    var io = Oc[ao], f0 = io.toLowerCase(), d0 = io[0].toUpperCase() + io.slice(1);
    fn(
      f0,
      "on" + d0
    );
  }
  fn(Pf, "onAnimationEnd"), fn(ed, "onAnimationIteration"), fn(td, "onAnimationStart"), fn("dblclick", "onDoubleClick"), fn("focusin", "onFocus"), fn("focusout", "onBlur"), fn(Sy, "onTransitionRun"), fn(xy, "onTransitionStart"), fn(Ty, "onTransitionCancel"), fn(nd, "onTransitionEnd"), mi("onMouseEnter", ["mouseout", "mouseover"]), mi("onMouseLeave", ["mouseout", "mouseover"]), mi("onPointerEnter", ["pointerout", "pointerover"]), mi("onPointerLeave", ["pointerout", "pointerover"]), qa(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), qa(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), qa("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), qa(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), qa(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), qa(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var Vl = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), h0 = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Vl)
  );
  function Om(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var a = e[n], l = a.event;
      a = a.listeners;
      e: {
        var u = void 0;
        if (t)
          for (var d = a.length - 1; 0 <= d; d--) {
            var g = a[d], p = g.instance, z = g.currentTarget;
            if (g = g.listener, p !== u && l.isPropagationStopped())
              break e;
            u = g, l.currentTarget = z;
            try {
              u(l);
            } catch (D) {
              ks(D);
            }
            l.currentTarget = null, u = p;
          }
        else
          for (d = 0; d < a.length; d++) {
            if (g = a[d], p = g.instance, z = g.currentTarget, g = g.listener, p !== u && l.isPropagationStopped())
              break e;
            u = g, l.currentTarget = z;
            try {
              u(l);
            } catch (D) {
              ks(D);
            }
            l.currentTarget = null, u = p;
          }
      }
    }
  }
  function Te(e, t) {
    var n = t[hf];
    n === void 0 && (n = t[hf] = /* @__PURE__ */ new Set());
    var a = e + "__bubble";
    n.has(a) || (zm(t, e, 2, !1), n.add(a));
  }
  function lo(e, t, n) {
    var a = 0;
    t && (a |= 4), zm(
      n,
      e,
      a,
      t
    );
  }
  var Au = "_reactListening" + Math.random().toString(36).slice(2);
  function so(e) {
    if (!e[Au]) {
      e[Au] = !0, vf.forEach(function(n) {
        n !== "selectionchange" && (h0.has(n) || lo(n, !1, e), lo(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Au] || (t[Au] = !0, lo("selectionchange", !1, t));
    }
  }
  function zm(e, t, n, a) {
    switch (pg(t)) {
      case 2:
        var l = lp;
        break;
      case 8:
        l = sp;
        break;
      default:
        l = Eo;
    }
    n = l.bind(
      null,
      t,
      n,
      e
    ), l = void 0, !mc || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (l = !0), a ? l !== void 0 ? e.addEventListener(t, n, {
      capture: !0,
      passive: l
    }) : e.addEventListener(t, n, !0) : l !== void 0 ? e.addEventListener(t, n, {
      passive: l
    }) : e.addEventListener(t, n, !1);
  }
  function uo(e, t, n, a, l) {
    var u = a;
    if ((t & 1) === 0 && (t & 2) === 0 && a !== null)
      e: for (; ; ) {
        if (a === null) return;
        var d = a.tag;
        if (d === 3 || d === 4) {
          var g = a.stateNode.containerInfo;
          if (g === l) break;
          if (d === 4)
            for (d = a.return; d !== null; ) {
              var p = d.tag;
              if ((p === 3 || p === 4) && d.stateNode.containerInfo === l)
                return;
              d = d.return;
            }
          for (; g !== null; ) {
            if (d = wa(g), d === null) return;
            if (p = d.tag, p === 5 || p === 6 || p === 26 || p === 27) {
              a = u = d;
              continue e;
            }
            g = g.parentNode;
          }
        }
        a = a.return;
      }
    zf(function() {
      var z = u, D = dc(n), q = [];
      e: {
        var A = ad.get(e);
        if (A !== void 0) {
          var R = Ts, V = e;
          switch (e) {
            case "keypress":
              if (Ss(n) === 0) break e;
            case "keydown":
            case "keyup":
              R = Fv;
              break;
            case "focusin":
              V = "focus", R = pc;
              break;
            case "focusout":
              V = "blur", R = pc;
              break;
            case "beforeblur":
            case "afterblur":
              R = pc;
              break;
            case "click":
              if (n.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              R = Rf;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              R = Hv;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              R = ny;
              break;
            case Pf:
            case ed:
            case td:
              R = Zv;
              break;
            case nd:
              R = iy;
              break;
            case "scroll":
            case "scrollend":
              R = qv;
              break;
            case "wheel":
              R = sy;
              break;
            case "copy":
            case "cut":
            case "paste":
              R = Xv;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              R = jf;
              break;
            case "submit":
              R = ey;
              break;
            case "toggle":
            case "beforetoggle":
              R = cy;
          }
          var P = (t & 4) !== 0, ge = !P && (e === "scroll" || e === "scrollend"), E = P ? A !== null ? A + "Capture" : null : A;
          P = [];
          for (var _ = z, C; _ !== null; ) {
            var w = _;
            if (C = w.stateNode, w = w.tag, w !== 5 && w !== 26 && w !== 27 || C === null || E === null || (w = fl(_, E), w != null && P.push(
              Xl(_, w, C)
            )), ge) break;
            _ = _.return;
          }
          0 < P.length && (A = new R(
            A,
            V,
            null,
            n,
            D
          ), q.push({ event: A, listeners: P }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (R = e === "mouseover" || e === "pointerover", A = e === "mouseout" || e === "pointerout", R && n !== fc && (V = n.relatedTarget || n.fromElement) && (wa(V) || V[fi]))
            break e;
          (A || R) && (V = D.window === D ? D : (R = D.ownerDocument) ? R.defaultView || R.parentWindow : window, A ? (R = n.relatedTarget || n.toElement, A = z, R = R ? wa(R) : null, R !== null && (ge = f(R), P = R.tag, R !== ge || P !== 5 && P !== 27 && P !== 6) && (R = null)) : (A = null, R = z), A !== R && (P = Rf, w = "onMouseLeave", E = "onMouseEnter", _ = "mouse", (e === "pointerout" || e === "pointerover") && (P = jf, w = "onPointerLeave", E = "onPointerEnter", _ = "pointer"), ge = A == null ? V : ol(A), C = R == null ? V : ol(R), V = new P(
            w,
            _ + "leave",
            A,
            n,
            D
          ), V.target = ge, V.relatedTarget = C, w = null, wa(D) === z && (P = new P(
            E,
            _ + "enter",
            R,
            n,
            D
          ), P.target = C, P.relatedTarget = ge, w = P), ge = w, P = A && R ? he(
            A,
            R,
            m0
          ) : null, A !== null && Nm(
            q,
            V,
            A,
            P,
            !1
          ), R !== null && ge !== null && Nm(
            q,
            ge,
            R,
            P,
            !0
          )));
        }
        e: {
          if (A = z ? ol(z) : window, R = A.nodeName && A.nodeName.toLowerCase(), R === "select" || R === "input" && A.type === "file")
            var $ = Zf;
          else if (Bf(A))
            if (Vf)
              $ = py;
            else {
              $ = vy;
              var Oe = gy;
            }
          else
            R = A.nodeName, !R || R.toLowerCase() !== "input" || A.type !== "checkbox" && A.type !== "radio" ? z && oc(z.elementType) && ($ = Zf) : $ = yy;
          if ($ && ($ = $(e, z))) {
            Yf(
              q,
              $,
              n,
              D
            );
            break e;
          }
          Oe && Oe(e, A, z);
        }
        switch (Oe = z ? ol(z) : window, e) {
          case "focusin":
            (Bf(Oe) || Oe.contentEditable === "true") && (_i = Oe, Mc = z, bl = null);
            break;
          case "focusout":
            bl = Mc = _i = null;
            break;
          case "mousedown":
            kc = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            kc = !1, Ff(q, n, D);
            break;
          case "selectionchange":
            if (_y) break;
          case "keydown":
          case "keyup":
            Ff(q, n, D);
        }
        var le;
        if (_c)
          e: {
            switch (e) {
              case "compositionstart":
                var se = "onCompositionStart";
                break e;
              case "compositionend":
                se = "onCompositionEnd";
                break e;
              case "compositionupdate":
                se = "onCompositionUpdate";
                break e;
            }
            se = void 0;
          }
        else
          bi ? If(e, n) && (se = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (se = "onCompositionStart");
        se && (Uf && n.locale !== "ko" && (bi || se !== "onCompositionStart" ? se === "onCompositionEnd" && bi && (le = Nf()) : (la = D, gc = "value" in la ? la.value : la.textContent, bi = !0)), Oe = Mu(z, se), 0 < Oe.length && (se = new Df(
          se,
          e,
          null,
          n,
          D
        ), q.push({ event: se, listeners: Oe }), le ? se.data = le : (le = Hf(n), le !== null && (se.data = le)))), (le = oy ? fy(e, n) : dy(e, n)) && (se = Mu(z, "onBeforeInput"), 0 < se.length && (Oe = new Df(
          "onBeforeInput",
          "beforeinput",
          null,
          n,
          D
        ), q.push({
          event: Oe,
          listeners: se
        }), Oe.data = le)), o0(
          q,
          e,
          z,
          n,
          D
        );
      }
      Om(q, t);
    });
  }
  function Xl(e, t, n) {
    return {
      instance: e,
      listener: t,
      currentTarget: n
    };
  }
  function Mu(e, t) {
    for (var n = t + "Capture", a = []; e !== null; ) {
      var l = e, u = l.stateNode;
      if (l = l.tag, l !== 5 && l !== 26 && l !== 27 || u === null || (l = fl(e, n), l != null && a.unshift(
        Xl(e, l, u)
      ), l = fl(e, t), l != null && a.push(
        Xl(e, l, u)
      )), e.tag === 3) return a;
      e = e.return;
    }
    return [];
  }
  function m0(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function Nm(e, t, n, a, l) {
    for (var u = t._reactName, d = []; n !== null && n !== a; ) {
      var g = n, p = g.alternate, z = g.stateNode;
      if (g = g.tag, p !== null && p === a) break;
      g !== 5 && g !== 26 && g !== 27 || z === null || (p = z, l ? (z = fl(n, u), z != null && d.unshift(
        Xl(n, z, p)
      )) : l || (z = fl(n, u), z != null && d.push(
        Xl(n, z, p)
      ))), n = n.return;
    }
    d.length !== 0 && e.push({ event: t, listeners: d });
  }
  var g0 = /\\r\\n?/g, v0 = /\\u0000|\\uFFFD/g;
  function Cm(e) {
    return (typeof e == "string" ? e : "" + e).replace(g0, \`
\`).replace(v0, "");
  }
  function Rm(e, t) {
    return t = Cm(t), Cm(e) === t;
  }
  function Ye(e, t, n, a, l, u) {
    switch (n) {
      case "children":
        if (typeof a == "string")
          t === "body" || t === "textarea" && a === "" || vi(e, a);
        else if (typeof a == "number" || typeof a == "bigint")
          t !== "body" && vi(e, "" + a);
        else return;
        break;
      case "className":
        ps(e, "class", a);
        break;
      case "tabIndex":
        ps(e, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        ps(e, n, a);
        break;
      case "style":
        Ef(e, a, u);
        return;
      case "data":
        if (t !== "object") {
          ps(e, "data", a);
          break;
        }
      case "src":
      case "href":
        if (a === "" && (t !== "a" || n !== "href")) {
          e.removeAttribute(n);
          break;
        }
        if (a == null || typeof a == "function" || typeof a == "symbol" || typeof a == "boolean") {
          e.removeAttribute(n);
          break;
        }
        a = bs(a), e.setAttribute(n, a);
        break;
      case "action":
      case "formAction":
        if (typeof a == "function") {
          e.setAttribute(
            n,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof u == "function" && (n === "formAction" ? (t !== "input" && Ye(e, t, "name", l.name, l, null), Ye(
            e,
            t,
            "formEncType",
            l.formEncType,
            l,
            null
          ), Ye(
            e,
            t,
            "formMethod",
            l.formMethod,
            l,
            null
          ), Ye(
            e,
            t,
            "formTarget",
            l.formTarget,
            l,
            null
          )) : (Ye(e, t, "encType", l.encType, l, null), Ye(e, t, "method", l.method, l, null), Ye(e, t, "target", l.target, l, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          e.removeAttribute(n);
          break;
        }
        a = bs(a), e.setAttribute(n, a);
        break;
      case "onClick":
        a != null && (e.onclick = pn);
        return;
      case "onScroll":
        a != null && Te("scroll", e);
        return;
      case "onScrollEnd":
        a != null && Te("scrollend", e);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(r(61));
          if (n = a.__html, n != null) {
            if (l.children != null) throw Error(r(60));
            u?.__html !== n && (e.innerHTML = n);
          }
        }
        break;
      case "multiple":
        e.multiple = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "muted":
        e.muted = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (a == null || typeof a == "function" || typeof a == "boolean" || typeof a == "symbol") {
          e.removeAttribute("xlink:href");
          break;
        }
        n = bs(a), e.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          n
        );
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        a != null && typeof a != "function" && typeof a != "symbol" ? e.setAttribute(n, a) : e.removeAttribute(n);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "credentialless":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        a && typeof a != "function" && typeof a != "symbol" ? e.setAttribute(n, "") : e.removeAttribute(n);
        break;
      case "capture":
      case "download":
        a === !0 ? e.setAttribute(n, "") : a !== !1 && a != null && typeof a != "function" && typeof a != "symbol" ? e.setAttribute(n, a) : e.removeAttribute(n);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        a != null && typeof a != "function" && typeof a != "symbol" && !isNaN(a) && 1 <= a ? e.setAttribute(n, a) : e.removeAttribute(n);
        break;
      case "rowSpan":
      case "start":
        a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a) ? e.removeAttribute(n) : e.setAttribute(n, a);
        break;
      case "popover":
        Te("beforetoggle", e), Te("toggle", e), ys(e, "popover", a);
        break;
      case "xlinkActuate":
        jn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        jn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        jn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        jn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        jn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        jn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        jn(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        jn(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        jn(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          a
        );
        break;
      case "is":
        ys(e, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N")
          n = Uv.get(n) || n, ys(e, n, a);
        else return;
    }
    Ue = !0;
  }
  function co(e, t, n, a, l, u) {
    switch (n) {
      case "style":
        Ef(e, a, u);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(r(61));
          if (n = a.__html, n != null) {
            if (l.children != null) throw Error(r(60));
            u?.__html !== n && (e.innerHTML = n);
          }
        }
        break;
      case "children":
        if (typeof a == "string") vi(e, a);
        else if (typeof a == "number" || typeof a == "bigint")
          vi(e, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && Te("scroll", e);
        return;
      case "onScrollEnd":
        a != null && Te("scrollend", e);
        return;
      case "onClick":
        a != null && (e.onclick = pn);
        return;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        return;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!yf.hasOwnProperty(n))
          e: {
            if (n[0] === "o" && n[1] === "n" && (l = n.endsWith("Capture"), u = n.slice(2, l ? n.length - 7 : void 0), t = e[Et] || null, t = t != null ? t[n] : null, typeof t == "function" && e.removeEventListener(u, t, l), typeof a == "function")) {
              typeof t != "function" && t !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(u, a, l);
              break e;
            }
            Ue = !0, n in e ? e[n] = a : a === !0 ? e.setAttribute(n, "") : ys(e, n, a);
          }
        return;
    }
    Ue = !0;
  }
  function yt(e, t, n) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        Te("error", e), Te("load", e);
        var a = !1, l = !1, u;
        for (u in n)
          if (n.hasOwnProperty(u)) {
            var d = n[u];
            if (d != null)
              switch (u) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  l = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(r(137, t));
                default:
                  Ye(e, t, u, d, n, null);
              }
          }
        l && Ye(e, t, "srcSet", n.srcSet, n, null), a && Ye(e, t, "src", n.src, n, null);
        return;
      case "input":
        Te("invalid", e);
        var g = u = d = l = null, p = null, z = null;
        for (a in n)
          if (n.hasOwnProperty(a)) {
            var D = n[a];
            if (D != null)
              switch (a) {
                case "name":
                  l = D;
                  break;
                case "type":
                  d = D;
                  break;
                case "checked":
                  p = D;
                  break;
                case "defaultChecked":
                  z = D;
                  break;
                case "value":
                  u = D;
                  break;
                case "defaultValue":
                  g = D;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (D != null)
                    throw Error(r(137, t));
                  break;
                default:
                  Ye(e, t, a, D, n, null);
              }
          }
        Tf(
          e,
          u,
          g,
          p,
          z,
          d,
          l,
          !1
        );
        return;
      case "select":
        Te("invalid", e), a = d = u = null;
        for (l in n)
          if (n.hasOwnProperty(l) && (g = n[l], g != null))
            switch (l) {
              case "value":
                u = g;
                break;
              case "defaultValue":
                d = g;
                break;
              case "multiple":
                a = g;
              default:
                Ye(e, t, l, g, n, null);
            }
        t = u, n = d, e.multiple = !!a, t != null ? gi(e, !!a, t, !1) : n != null && gi(e, !!a, n, !0);
        return;
      case "textarea":
        Te("invalid", e), u = l = a = null;
        for (d in n)
          if (n.hasOwnProperty(d) && (g = n[d], g != null))
            switch (d) {
              case "value":
                a = g;
                break;
              case "defaultValue":
                l = g;
                break;
              case "children":
                u = g;
                break;
              case "dangerouslySetInnerHTML":
                if (g != null) throw Error(r(91));
                break;
              default:
                Ye(e, t, d, g, n, null);
            }
        Mf(e, a, l, u);
        return;
      case "option":
        for (p in n)
          n.hasOwnProperty(p) && (a = n[p], a != null) && (p === "selected" ? e.selected = a && typeof a != "function" && typeof a != "symbol" : Ye(e, t, p, a, n, null));
        return;
      case "dialog":
        Te("beforetoggle", e), Te("toggle", e), Te("cancel", e), Te("close", e);
        break;
      case "iframe":
      case "object":
        Te("load", e);
        break;
      case "video":
      case "audio":
        for (a = 0; a < Vl.length; a++)
          Te(Vl[a], e);
        break;
      case "image":
        Te("error", e), Te("load", e);
        break;
      case "details":
        Te("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        Te("error", e), Te("load", e);
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (z in n)
          if (n.hasOwnProperty(z) && (a = n[z], a != null))
            switch (z) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(r(137, t));
              default:
                Ye(e, t, z, a, n, null);
            }
        return;
      default:
        if (oc(t)) {
          for (D in n)
            n.hasOwnProperty(D) && (a = n[D], a !== void 0 && co(
              e,
              t,
              D,
              a,
              n,
              void 0
            ));
          return;
        }
    }
    for (g in n)
      n.hasOwnProperty(g) && (a = n[g], a != null && Ye(e, t, g, a, n, null));
  }
  var y0 = {};
  function p0(e, t, n, a) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var l = null, u = null, d = null, g = null, p = null, z = null, D = null;
        for (R in n) {
          var q = n[R];
          if (n.hasOwnProperty(R) && q != null)
            switch (R) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                p = q;
              default:
                a.hasOwnProperty(R) || Ye(e, t, R, null, a, q);
            }
        }
        for (var A in a) {
          var R = a[A];
          if (q = n[A], a.hasOwnProperty(A) && (R != null || q != null))
            switch (A) {
              case "type":
                R !== q && (Ue = !0), u = R;
                break;
              case "name":
                R !== q && (Ue = !0), l = R;
                break;
              case "checked":
                R !== q && (Ue = !0), z = R;
                break;
              case "defaultChecked":
                R !== q && (Ue = !0), D = R;
                break;
              case "value":
                R !== q && (Ue = !0), d = R;
                break;
              case "defaultValue":
                R !== q && (Ue = !0), g = R;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (R != null)
                  throw Error(r(137, t));
                break;
              default:
                R !== q && Ye(
                  e,
                  t,
                  A,
                  R,
                  a,
                  q
                );
            }
        }
        cc(
          e,
          d,
          g,
          p,
          z,
          D,
          u,
          l
        );
        return;
      case "select":
        R = d = g = A = null;
        for (u in n)
          if (p = n[u], n.hasOwnProperty(u) && p != null)
            switch (u) {
              case "value":
                break;
              case "multiple":
                R = p;
              default:
                a.hasOwnProperty(u) || Ye(
                  e,
                  t,
                  u,
                  null,
                  a,
                  p
                );
            }
        for (l in a)
          if (u = a[l], p = n[l], a.hasOwnProperty(l) && (u != null || p != null))
            switch (l) {
              case "value":
                u !== p && (Ue = !0), A = u;
                break;
              case "defaultValue":
                u !== p && (Ue = !0), g = u;
                break;
              case "multiple":
                u !== p && (Ue = !0), d = u;
              default:
                u !== p && Ye(
                  e,
                  t,
                  l,
                  u,
                  a,
                  p
                );
            }
        t = g, n = d, a = R, A != null ? gi(e, !!n, A, !1) : !!a != !!n && (t != null ? gi(e, !!n, t, !0) : gi(e, !!n, n ? [] : "", !1));
        return;
      case "textarea":
        R = A = null;
        for (g in n)
          if (l = n[g], n.hasOwnProperty(g) && l != null && !a.hasOwnProperty(g))
            switch (g) {
              case "value":
                break;
              case "children":
                break;
              default:
                Ye(e, t, g, null, a, l);
            }
        for (d in a)
          if (l = a[d], u = n[d], a.hasOwnProperty(d) && (l != null || u != null))
            switch (d) {
              case "value":
                l !== u && (Ue = !0), A = l;
                break;
              case "defaultValue":
                l !== u && (Ue = !0), R = l;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (l != null) throw Error(r(91));
                break;
              default:
                l !== u && Ye(e, t, d, l, a, u);
            }
        Af(e, A, R);
        return;
      case "option":
        for (var V in n)
          A = n[V], n.hasOwnProperty(V) && A != null && !a.hasOwnProperty(V) && (V === "selected" ? e.selected = !1 : Ye(
            e,
            t,
            V,
            null,
            a,
            A
          ));
        for (p in a)
          A = a[p], R = n[p], a.hasOwnProperty(p) && A !== R && (A != null || R != null) && (p === "selected" ? (A !== R && (Ue = !0), e.selected = A && typeof A != "function" && typeof A != "symbol") : Ye(
            e,
            t,
            p,
            A,
            a,
            R
          ));
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var P in n)
          A = n[P], n.hasOwnProperty(P) && A != null && !a.hasOwnProperty(P) && Ye(e, t, P, null, a, A);
        for (z in a)
          if (A = a[z], R = n[z], a.hasOwnProperty(z) && A !== R && (A != null || R != null))
            switch (z) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (A != null)
                  throw Error(r(137, t));
                break;
              default:
                Ye(
                  e,
                  t,
                  z,
                  A,
                  a,
                  R
                );
            }
        return;
      default:
        if (oc(t)) {
          for (var ge in n)
            A = n[ge], n.hasOwnProperty(ge) && A !== void 0 && !a.hasOwnProperty(ge) && co(
              e,
              t,
              ge,
              void 0,
              a,
              A
            );
          for (D in a)
            A = a[D], R = n[D], !a.hasOwnProperty(D) || A === R || A === void 0 && R === void 0 || co(
              e,
              t,
              D,
              A,
              a,
              R
            );
          return;
        }
    }
    for (var E in n)
      A = n[E], n.hasOwnProperty(E) && A != null && !a.hasOwnProperty(E) && Ye(e, t, E, null, a, A);
    for (q in a)
      A = a[q], R = n[q], !a.hasOwnProperty(q) || A === R || A == null && R == null || Ye(e, t, q, A, a, R);
  }
  function Dm(e) {
    switch (e) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function b0() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), a = 0; a < n.length; a++) {
        var l = n[a], u = l.transferSize, d = l.initiatorType, g = l.duration;
        if (u && g && Dm(d)) {
          for (d = 0, g = l.responseEnd, a += 1; a < n.length; a++) {
            var p = n[a], z = p.startTime;
            if (z > g) break;
            var D = p.transferSize, q = p.initiatorType;
            D && Dm(q) && (p = p.responseEnd, d += D * (p < g ? 1 : (g - z) / (p - z)));
          }
          if (--a, t += 8 * (u + d) / (l.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var ro = null, oo = null;
  function Ll(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function jm(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Um(e, t) {
    if (e === 0)
      switch (t) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return e === 1 && t === "foreignObject" ? 0 : e;
  }
  function wm(e, t, n, a) {
    return n = Ll(
      n
    ).createElement(e), n[dt] = a, n[Et] = t, yt(n, e, t), ct(n), n;
  }
  function fo(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var ho = null;
  function _0() {
    var e = window.event;
    return e && e.type === "popstate" ? e === ho ? !1 : (ho = e, !0) : (ho = null, !1);
  }
  var mo = typeof setTimeout == "function" ? setTimeout : void 0, S0 = typeof clearTimeout == "function" ? clearTimeout : void 0, qm = typeof Promise == "function" ? Promise : void 0, Im = typeof requestAnimationFrame == "function" ? requestAnimationFrame : mo, x0 = typeof queueMicrotask == "function" ? queueMicrotask : typeof qm < "u" ? function(e) {
    return qm.resolve(null).then(e).catch(T0);
  } : mo;
  function T0(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function Ma(e) {
    return e === "head";
  }
  function Hm(e, t) {
    var n = t, a = 0;
    do {
      var l = n.nextSibling;
      if (e.removeChild(n), l && l.nodeType === 8)
        if (n = l.data, n === "/$" || n === "/&") {
          if (a === 0) {
            e.removeChild(l), Pi(t);
            return;
          }
          a--;
        } else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&")
          a++;
        else if (n === "html")
          xo(
            e.ownerDocument.documentElement
          );
        else if (n === "head") {
          n = e.ownerDocument.head, xo(n);
          for (var u = n.firstChild; u; ) {
            var d = u.nextSibling, g = u.nodeName;
            u[rl] || g === "SCRIPT" || g === "STYLE" || g === "LINK" && u.rel.toLowerCase() === "stylesheet" || n.removeChild(u), u = d;
          }
        } else
          n === "body" && xo(e.ownerDocument.body);
      n = l;
    } while (n);
    Pi(t);
  }
  function Bm(e, t) {
    var n = e;
    e = 0;
    do {
      var a = n.nextSibling;
      if (n.nodeType === 1 ? t ? (n._stashedDisplay = n.style.display, n.style.display = "none") : (n.style.display = n._stashedDisplay || "", n.getAttribute("style") === "" && n.removeAttribute("style")) : n.nodeType === 3 && (t ? (n._stashedText = n.nodeValue, n.nodeValue = "") : n.nodeValue = n._stashedText || ""), a && a.nodeType === 8)
        if (n = a.data, n === "/$") {
          if (e === 0) break;
          e--;
        } else
          n !== "$" && n !== "$?" && n !== "$~" && n !== "$!" || e++;
      n = a;
    } while (n);
  }
  function Ym(e, t, n) {
    if (t = CSS.escape(t) !== t ? "r-" + btoa(t).replace(/=/g, "") : t, e.style.viewTransitionName = t, n != null && (e.style.viewTransitionClass = n), n = getComputedStyle(e), n.display === "inline") {
      if (t = e.getClientRects(), t.length === 1) var a = 1;
      else
        for (var l = a = 0; l < t.length; l++) {
          var u = t[l];
          0 < u.width && 0 < u.height && a++;
        }
      a === 1 && (e = e.style, e.display = t.length === 1 ? "inline-block" : "block", e.marginTop = "-" + n.paddingTop, e.marginBottom = "-" + n.paddingBottom);
    }
  }
  function Zm(e, t) {
    e = e.style, t = t.style;
    var n = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    e.viewTransitionName = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), n = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, e.viewTransitionClass = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (n = t.display, e.display = n == null || typeof n == "boolean" ? "" : n, n = t.margin, n != null ? e.margin = n : (n = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = n == null || typeof n == "boolean" ? "" : n, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function A0(e, t, n) {
    return n = n.ownerDocument.defaultView, {
      rect: e,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= e.bottom && 0 <= e.right && e.top <= n.innerHeight && e.left <= n.innerWidth
    };
  }
  function go(e) {
    var t = e.getBoundingClientRect(), n = getComputedStyle(e);
    return A0(t, n, e);
  }
  function M0(e) {
    return e.documentElement.clientHeight;
  }
  function k0(e) {
    this.addEventListener("load", e), this.addEventListener("error", e);
  }
  function E0(e, t, n, a, l, u, d, g, p) {
    var z = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var D = z.startViewTransition({
        update: function() {
          var A = z.defaultView, R = A.navigation && A.navigation.transition, V = z.fonts.status;
          a();
          var P = [];
          if (V === "loaded" && (M0(z), z.fonts.status === "loading" && P.push(z.fonts.ready)), V = P.length, e !== null)
            for (var ge = e.suspenseyImages, E = 0, _ = 0; _ < ge.length; _++) {
              var C = ge[_];
              if (!C.complete) {
                var w = C.getBoundingClientRect();
                if (0 < w.bottom && 0 < w.right && w.top < A.innerHeight && w.left < A.innerWidth) {
                  if (E += rg(C), E > Ou) {
                    P.length = V;
                    break;
                  }
                  C = new Promise(
                    k0.bind(C)
                  ), P.push(C);
                }
              }
            }
          if (0 < P.length)
            return A = Promise.race([
              Promise.all(P),
              new Promise(function($) {
                return setTimeout($, 500);
              })
            ]).then(l, l), (R ? Promise.allSettled([R.finished, A]) : A).then(u, u);
          if (l(), R)
            return R.finished.then(
              u,
              u
            );
          u();
        },
        types: n
      });
      z.__reactViewTransition = D;
      var q = [];
      return D.ready.then(
        function() {
          for (var A = z.documentElement.getAnimations({
            subtree: !0
          }), R = 0; R < A.length; R++) {
            var V = A[R], P = V.effect, ge = P.pseudoElement;
            if (ge != null && ge.startsWith("::view-transition")) {
              q.push(V), V = P.getKeyframes();
              for (var E = ge = void 0, _ = !0, C = 0; C < V.length; C++) {
                var w = V[C], $ = w.width;
                if (ge === void 0) ge = $;
                else if (ge !== $) {
                  _ = !1;
                  break;
                }
                if ($ = w.height, E === void 0) E = $;
                else if (E !== $) {
                  _ = !1;
                  break;
                }
                delete w.width, delete w.height, w.transform === "none" && delete w.transform;
              }
              _ && ge !== void 0 && E !== void 0 && (P.setKeyframes(V), _ = getComputedStyle(
                P.target,
                P.pseudoElement
              ), _.width !== ge || _.height !== E) && (_ = V[0], _.width = ge, _.height = E, _ = V[V.length - 1], _.width = ge, _.height = E, P.setKeyframes(V));
            }
          }
          d();
        },
        function(A) {
          z.__reactViewTransition === D && (z.__reactViewTransition = null);
          try {
            typeof A == "object" && A !== null && A.name === "InvalidStateError" && (A.message === "View transition was skipped because document visibility state is hidden." || A.message === "Skipping view transition because document visibility state has become hidden." || A.message === "Skipping view transition because viewport size changed." || A.message === "Transition was aborted because of invalid state") && (A = null), A !== null && p(A);
          } finally {
            a(), l(), d();
          }
        }
      ), D.finished.finally(function() {
        for (var A = 0; A < q.length; A++)
          q[A].cancel();
        z.__reactViewTransition === D && (z.__reactViewTransition = null), g();
      }), D;
    } catch {
      return a(), l(), d(), null;
    }
  }
  function ai(e, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
  }
  ai.prototype.animate = function(e, t) {
    return t = typeof t == "number" ? { duration: t } : G({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
  }, ai.prototype.getAnimations = function() {
    for (var e = this._scope, t = this._selector, n = e.getAnimations({ subtree: !0 }), a = [], l = 0; l < n.length; l++) {
      var u = n[l].effect;
      u !== null && u.target === e && u.pseudoElement === t && a.push(n[l]);
    }
    return a;
  }, ai.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function Vm(e) {
    return {
      name: e,
      group: new ai("group", e),
      imagePair: new ai("image-pair", e),
      old: new ai("old", e),
      new: new ai("new", e)
    };
  }
  function Kt(e) {
    this._fragmentFiber = e, this._observers = this._eventListeners = null;
  }
  Kt.prototype.addEventListener = function(e, t, n) {
    var a = null, l = null;
    if (!(n != null && typeof n != "boolean" && (a = n.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var u = this._eventListeners;
      if (Lm(u, e, t, n) === -1) {
        var d = this, g = t;
        n != null && typeof n != "boolean" && n.once === !0 && (g = function(p) {
          d.removeEventListener(
            e,
            t,
            n
          ), typeof t == "function" ? t.call(this, p) : t.handleEvent(p);
        }), a !== null && (l = d.removeEventListener.bind(
          d,
          e,
          t,
          n
        ), a.addEventListener("abort", l, { once: !0 }), l = a.removeEventListener.bind(a, "abort", l)), a = Qi(n), u.push({
          type: e,
          listener: t,
          optionsOrUseCapture: n,
          attachedListener: g,
          cleanup: l
        }), v(
          this._fragmentFiber.child,
          !1,
          O0,
          e,
          g,
          a
        );
      }
      this._eventListeners = u;
    }
  };
  function O0(e, t, n, a) {
    return H(e).addEventListener(
      t,
      n,
      a
    ), !1;
  }
  Kt.prototype.removeEventListener = function(e, t, n) {
    var a = this._eventListeners;
    if (a !== null && (t = Lm(
      a,
      e,
      t,
      n
    ), t !== -1)) {
      var l = a[t];
      n = l.attachedListener;
      var u = l.cleanup;
      l = Qi(l.optionsOrUseCapture), v(
        this._fragmentFiber.child,
        !1,
        z0,
        e,
        n,
        l
      ), a.splice(t, 1), u !== null && u();
    }
  };
  function z0(e, t, n, a) {
    return H(e).removeEventListener(
      t,
      n,
      a
    ), !1;
  }
  function Qi(e) {
    return e != null && typeof e != "boolean" && (e.once === !0 || e.signal instanceof AbortSignal) ? { capture: e.capture, passive: e.passive } : e;
  }
  function Xm(e) {
    return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
  }
  function Lm(e, t, n, a) {
    if (e.length === 0) return -1;
    a = Xm(a);
    for (var l = 0; l < e.length; l++) {
      var u = e[l];
      if (u.type === t && u.listener === n && Xm(u.optionsOrUseCapture) === a)
        return l;
    }
    return -1;
  }
  Kt.prototype.dispatchEvent = function(e) {
    var t = S(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = H(t);
    var n = this._eventListeners;
    if (n !== null && 0 < n.length || !e.bubbles) {
      var a = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (n)
        for (var l = 0; l < n.length; l++) {
          var u = n[l];
          a.addEventListener(
            u.type,
            u.attachedListener,
            Qi(u.optionsOrUseCapture)
          );
        }
      if (t.appendChild(a), e = a.dispatchEvent(e), n)
        for (l = 0; l < n.length; l++)
          u = n[l], a.removeEventListener(
            u.type,
            u.attachedListener,
            Qi(u.optionsOrUseCapture)
          );
      return t.removeChild(a), e;
    }
    return t.dispatchEvent(e);
  }, Kt.prototype.focus = function(e) {
    v(
      this._fragmentFiber.child,
      !0,
      Gm,
      e,
      void 0,
      void 0
    );
  };
  function Gm(e, t) {
    return e.tag === 6 ? !1 : (e = H(e), Y0(e, t));
  }
  Kt.prototype.focusLast = function(e) {
    var t = [];
    v(
      this._fragmentFiber.child,
      !0,
      vo,
      t,
      void 0,
      void 0
    );
    for (var n = t.length - 1; 0 <= n && !Gm(t[n], e); n--) ;
  };
  function vo(e, t) {
    return t.push(e), !1;
  }
  Kt.prototype.blur = function() {
    var e = S(
      this._fragmentFiber
    );
    e !== null && (e = H(e), e = Ll(e).activeElement, e !== null && v(
      this._fragmentFiber.child,
      !1,
      N0,
      e,
      void 0,
      void 0
    ));
  };
  function N0(e, t) {
    return e.tag === 6 ? !1 : (e = H(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
  }
  Kt.prototype.observeUsing = function(e) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), v(
      this._fragmentFiber.child,
      !1,
      C0,
      e,
      void 0,
      void 0
    );
  };
  function C0(e, t) {
    return e.tag === 6 || (e = H(e), t.observe(e)), !1;
  }
  Kt.prototype.unobserveUsing = function(e) {
    var t = this._observers;
    if (t !== null && t.has(e)) {
      t.delete(e), v(
        this._fragmentFiber.child,
        !1,
        R0,
        e,
        void 0,
        void 0
      );
      for (var n = t = 0; n < vn.length; n++) {
        var a = vn[n];
        a.fragmentInstance === this && a.observer === e ? e.unobserve(a.instance) : vn[t++] = a;
      }
      vn.length = t;
    }
  };
  function R0(e, t) {
    return e.tag === 6 || (e = H(e), t.unobserve(e)), !1;
  }
  var vn = [], yo = !1;
  function D0(e, t, n) {
    vn.push({
      fragmentInstance: e,
      observer: t,
      instance: n
    }), yo || (yo = !0, Z0(function() {
      yo = !1;
      var a = vn;
      vn = [];
      for (var l = 0; l < a.length; l++) {
        var u = a[l];
        u.observer.unobserve(u.instance);
      }
    }));
  }
  Kt.prototype.getClientRects = function() {
    var e = [];
    return v(
      this._fragmentFiber.child,
      !1,
      j0,
      e,
      void 0,
      void 0
    ), e;
  };
  function j0(e, t) {
    if (e.tag === 6) {
      e = e.stateNode;
      var n = e.ownerDocument.createRange();
      n.selectNodeContents(e), t.push.apply(t, n.getClientRects());
    } else
      e = H(e), t.push.apply(t, e.getClientRects());
    return !1;
  }
  Kt.prototype.getRootNode = function(e) {
    var t = S(
      this._fragmentFiber
    );
    return t === null ? this : H(t).getRootNode(e);
  }, Kt.prototype.compareDocumentPosition = function(e) {
    var t = S(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var n = [];
    v(
      this._fragmentFiber.child,
      !1,
      vo,
      n,
      void 0,
      void 0
    );
    var a = H(t);
    if (n.length === 0) {
      if (n = a, O(this._fragmentFiber)) {
        e: {
          for (t = this._fragmentFiber.return; t !== null; ) {
            if (t.tag === 4) {
              t = t.stateNode.containerInfo;
              break e;
            }
            if (t.tag === 3 || t.tag === 5 || t.tag === 27)
              break;
            t = t.return;
          }
          t = null;
        }
        t != null && (n = t);
      }
      t = this._fragmentFiber;
      var l = a = n.compareDocumentPosition(e);
      return n === e ? l = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (n = M(t)[1], n === null ? l = Node.DOCUMENT_POSITION_PRECEDING : (e = H(n).compareDocumentPosition(
        e
      ), l = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), l |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = H(n[0]), l = H(n[n.length - 1]);
    var u = O(this._fragmentFiber) ? t.parentElement : a;
    if (u == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = u.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, u = u.compareDocumentPosition(l) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var d = t.compareDocumentPosition(e), g = l.compareDocumentPosition(e), p = d & Node.DOCUMENT_POSITION_CONTAINED_BY || g & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return g = a && u && d & Node.DOCUMENT_POSITION_FOLLOWING && g & Node.DOCUMENT_POSITION_PRECEDING, t = a && t === e || u && l === e || p || g ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && t === e || !u && l === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : d, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || U0(
      t,
      this._fragmentFiber,
      n[0],
      n[n.length - 1],
      e
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function U0(e, t, n, a, l) {
    var u = wa(l);
    if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (n = !!u)
        e: {
          for (; u !== null; ) {
            if (u.tag === 7 && (u === t || u.alternate === t)) {
              n = !0;
              break e;
            }
            u = u.return;
          }
          n = !1;
        }
      return n;
    }
    if (e & Node.DOCUMENT_POSITION_CONTAINS) {
      if (u === null)
        return u = l.ownerDocument, l === u || l === u.documentElement || l === u.body;
      e: {
        for (u = t, t = S(t); u !== null; ) {
          if (!(u.tag !== 5 && u.tag !== 3 && u.tag !== 27 || u !== t && u.alternate !== t)) {
            u = !0;
            break e;
          }
          u = u.return;
        }
        u = !1;
      }
      return u;
    }
    return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!u) && !(t = u === n) && (t = he(
      n,
      u,
      de
    ), t === null ? t = !1 : (v(
      t,
      !0,
      j,
      u,
      n
    ), u = Y, Y = null, t = u !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!u) && !(t = u === a) && (t = he(
      a,
      u,
      de
    ), t === null ? t = !1 : (v(
      t,
      !0,
      ne,
      u,
      a
    ), u = Y, Q = Y = null, t = u !== null)), t) : !1;
  }
  function Qm(e, t) {
    var n = e.ownerDocument.createRange();
    n.selectNodeContents(e), e = n.getBoundingClientRect(), window.scrollTo(
      window.scrollX + e.left,
      t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight
    );
  }
  Kt.prototype.scrollIntoView = function(e) {
    if (typeof e == "object") throw Error(r(566));
    var t = [];
    v(
      this._fragmentFiber.child,
      !1,
      vo,
      t,
      void 0,
      void 0
    );
    var n = e !== !1;
    if (t.length === 0) {
      var a = M(
        this._fragmentFiber
      );
      if (a = n ? a[1] || a[0] || S(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        e = H(a), Qm(e, n);
        return;
      }
      if (a = H(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          n = "host" in a ? a.host : null, n !== null && n.scrollIntoView(e);
          return;
        }
        a.scrollIntoView(e);
      }
    }
    for (a = n ? t.length - 1 : 0; a !== (n ? -1 : t.length); ) {
      var l = t[a];
      l.tag === 6 ? (l = H(l), Qm(l, n)) : H(l).scrollIntoView(e), a += n ? -1 : 1;
    }
  };
  function w0(e, t) {
    return e = H(e), Km(e, t), !1;
  }
  function Km(e, t) {
    e.reactFragments == null && (e.reactFragments = /* @__PURE__ */ new Set()), e.reactFragments.add(t);
  }
  function $m(e, t) {
    var n = t._eventListeners;
    if (n !== null)
      for (var a = 0; a < n.length; a++) {
        var l = n[a];
        e.addEventListener(
          l.type,
          l.attachedListener,
          Qi(l.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(u) {
      for (var d = 0, g = 0; g < vn.length; g++) {
        var p = vn[g];
        (p.fragmentInstance !== t || p.observer !== u || p.instance !== e) && (vn[d++] = p);
      }
      vn.length = d, u.observe(e);
    }), Km(e, t));
  }
  function q0(e, t) {
    var n = t._eventListeners;
    if (n !== null)
      for (var a = 0; a < n.length; a++) {
        var l = n[a];
        e.removeEventListener(
          l.type,
          l.attachedListener,
          Qi(l.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(u) {
      typeof u.rootMargin == "string" ? D0(
        t,
        u,
        e
      ) : u.unobserve(e);
    }), e.reactFragments != null && e.reactFragments.delete(t));
  }
  function po(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var n = t;
      switch (t = t.nextSibling, n.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          po(n), vs(n);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (n.rel.toLowerCase() === "stylesheet") continue;
      }
      e.removeChild(n);
    }
  }
  function I0(e, t, n, a) {
    for (; e.nodeType === 1; ) {
      var l = n;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!a && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (a) {
        if (!e[rl])
          switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (u = e.getAttribute("rel"), u === "stylesheet" && e.hasAttribute("data-precedence"))
                break;
              if (u !== l.rel || e.getAttribute("href") !== (l.href == null || l.href === "" ? null : l.href) || e.getAttribute("crossorigin") !== (l.crossOrigin == null ? null : l.crossOrigin) || e.getAttribute("title") !== (l.title == null ? null : l.title))
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (u = e.getAttribute("src"), (u !== (l.src == null ? null : l.src) || e.getAttribute("type") !== (l.type == null ? null : l.type) || e.getAttribute("crossorigin") !== (l.crossOrigin == null ? null : l.crossOrigin)) && u && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var u = l.name == null ? null : "" + l.name;
        if (l.type === "hidden" && e.getAttribute("name") === u)
          return e;
      } else return e;
      if (e = sn(e.nextSibling), e === null) break;
    }
    return null;
  }
  function H0(e, t, n) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = sn(e.nextSibling), e === null)) return null;
    return e;
  }
  function Jm(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = sn(e.nextSibling), e === null)) return null;
    return e;
  }
  function bo(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function _o(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function B0(e, t) {
    var n = e.ownerDocument;
    if (e.data === "$~") e._reactRetry = t;
    else if (e.data !== "$?" || n.readyState !== "loading")
      t();
    else {
      var a = function() {
        t(), n.removeEventListener("DOMContentLoaded", a);
      };
      n.addEventListener("DOMContentLoaded", a), e._reactRetry = a;
    }
  }
  function sn(e) {
    for (; e != null; e = e.nextSibling) {
      var t = e.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (t = e.data, t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F")
          break;
        if (t === "/$" || t === "/&") return null;
      }
    }
    return e;
  }
  var So = null;
  function Fm(e) {
    e = e.nextSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var n = e.data;
        if (n === "/$" || n === "/&") {
          if (t === 0)
            return sn(e.nextSibling);
          t--;
        } else
          n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function Wm(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var n = e.data;
        if (n === "$" || n === "$!" || n === "$?" || n === "$~" || n === "&") {
          if (t === 0) return e;
          t--;
        } else n !== "/$" && n !== "/&" || t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  function Y0(e, t) {
    function n() {
      a = !0;
    }
    if (e.ownerDocument.activeElement === e) return !0;
    var a = !1;
    try {
      e.ownerDocument.addEventListener("focus", n, !0), (e.focus || HTMLElement.prototype.focus).call(e, t);
    } finally {
      e.ownerDocument.removeEventListener("focus", n, !0);
    }
    return a;
  }
  function Z0(e) {
    Im(function() {
      Im(function(t) {
        return e(t);
      });
    });
  }
  function Pm(e, t, n) {
    switch (t = Ll(n), e) {
      case "html":
        if (e = t.documentElement, !e) throw Error(r(452));
        return e;
      case "head":
        if (e = t.head, !e) throw Error(r(453));
        return e;
      case "body":
        if (e = t.body, !e) throw Error(r(454));
        return e;
      default:
        throw Error(r(451));
    }
  }
  function eg(e, t, n) {
    for (var a in n) {
      var l = n[a];
      n.hasOwnProperty(a) && l != null && Ye(e, t, a, null, y0, l);
    }
    n.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === pn && (e.onclick = null), vs(e);
  }
  function xo(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    vs(e);
  }
  var un = /* @__PURE__ */ new Map(), tg = /* @__PURE__ */ new Set();
  function Gl(e) {
    if (typeof e.getRootNode == "function") {
      var t = e.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  var Qn = ce.d;
  ce.d = {
    f: V0,
    r: X0,
    D: L0,
    C: G0,
    L: Q0,
    m: K0,
    X: J0,
    S: $0,
    M: F0
  };
  function V0() {
    var e = Qn.f(), t = bu();
    return e || t;
  }
  function X0(e) {
    var t = di(e);
    t !== null && t.tag === 5 && t.type === "form" ? ah(t) : Qn.r(e);
  }
  var Ki = typeof document > "u" ? null : document;
  function ng(e, t, n) {
    var a = Ki;
    if (a && typeof t == "string" && t) {
      var l = Wt(t);
      l = 'link[rel="' + e + '"][href="' + l + '"]', typeof n == "string" && (l += '[crossorigin="' + n + '"]'), tg.has(l) || (tg.add(l), e = { rel: e, crossOrigin: n, href: t }, a.querySelector(l) === null && (t = a.createElement("link"), yt(t, "link", e), ct(t), a.head.appendChild(t)));
    }
  }
  function L0(e) {
    Qn.D(e), ng("dns-prefetch", e, null);
  }
  function G0(e, t) {
    Qn.C(e, t), ng("preconnect", e, t);
  }
  function Q0(e, t, n) {
    Qn.L(e, t, n);
    var a = Ki;
    if (a && e && t) {
      var l = 'link[rel="preload"][as="' + Wt(t) + '"]';
      t === "image" && n && n.imageSrcSet ? (l += '[imagesrcset="' + Wt(
        n.imageSrcSet
      ) + '"]', typeof n.imageSizes == "string" && (l += '[imagesizes="' + Wt(
        n.imageSizes
      ) + '"]')) : l += '[href="' + Wt(e) + '"]';
      var u = l;
      switch (t) {
        case "style":
          u = $i(e);
          break;
        case "script":
          u = Ji(e);
      }
      if (!(un.has(u) || (e = G(
        {
          rel: "preload",
          href: t === "image" && n && n.imageSrcSet ? void 0 : e,
          as: t
        },
        n
      ), un.set(u, e), a.querySelector(l) !== null || t === "style" && a.querySelector(Ql(u)) || t === "script" && a.querySelector(Kl(u))))) {
        var d = a.createElement("link");
        yt(d, "link", e), t === "style" && (d[gs] = !0, d.onload = d.onerror = function() {
          gf(d);
        }), ct(d), a.head.appendChild(d);
      }
    }
  }
  function K0(e, t) {
    Qn.m(e, t);
    var n = Ki;
    if (n && e) {
      var a = t && typeof t.as == "string" ? t.as : "script", l = 'link[rel="modulepreload"][as="' + Wt(a) + '"][href="' + Wt(e) + '"]', u = l;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          u = Ji(e);
      }
      if (!un.has(u) && (e = G({ rel: "modulepreload", href: e }, t), un.set(u, e), n.querySelector(l) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (n.querySelector(Kl(u)))
              return;
        }
        a = n.createElement("link"), yt(a, "link", e), ct(a), n.head.appendChild(a);
      }
    }
  }
  function $0(e, t, n) {
    Qn.S(e, t, n);
    var a = Ki;
    if (a && e) {
      var l = hi(a).hoistableStyles, u = $i(e);
      t = t || "default";
      var d = l.get(u);
      if (!d) {
        var g = { loading: 0, preload: null };
        if (d = a.querySelector(
          Ql(u)
        ))
          g.loading = 5;
        else {
          e = G(
            { rel: "stylesheet", href: e, "data-precedence": t },
            n
          ), (n = un.get(u)) && To(e, n);
          var p = d = a.createElement("link");
          ct(p), yt(p, "link", e), p._p = new Promise(function(z, D) {
            p.onload = z, p.onerror = D;
          }), p.addEventListener("load", function() {
            g.loading |= 1;
          }), p.addEventListener("error", function() {
            g.loading |= 2;
          }), g.loading |= 4, ku(d, t, a);
        }
        d = {
          type: "stylesheet",
          instance: d,
          count: 1,
          state: g
        }, l.set(u, d);
      }
    }
  }
  function J0(e, t) {
    Qn.X(e, t);
    var n = Ki;
    if (n && e) {
      var a = hi(n).hoistableScripts, l = Ji(e), u = a.get(l);
      u || (u = n.querySelector(Kl(l)), u || (e = G({ src: e, async: !0 }, t), (t = un.get(l)) && Ao(e, t), u = n.createElement("script"), ct(u), yt(u, "link", e), n.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, a.set(l, u));
    }
  }
  function F0(e, t) {
    Qn.M(e, t);
    var n = Ki;
    if (n && e) {
      var a = hi(n).hoistableScripts, l = Ji(e), u = a.get(l);
      u || (u = n.querySelector(Kl(l)), u || (e = G({ src: e, async: !0, type: "module" }, t), (t = un.get(l)) && Ao(e, t), u = n.createElement("script"), ct(u), yt(u, "link", e), n.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, a.set(l, u));
    }
  }
  function ag(e, t, n, a) {
    var l = (l = Rn.current) ? Gl(l) : null;
    if (!l) throw Error(r(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof n.precedence == "string" && typeof n.href == "string" ? (n = $i(n.href), t = hi(
          l
        ).hoistableStyles, a = t.get(n), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(n, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
          e = $i(n.href);
          var u = hi(
            l
          ).hoistableStyles, d = u.get(e);
          if (d || (l = l.ownerDocument || l, d = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, u.set(e, d), (u = l.querySelector(
            Ql(e)
          )) ? u._p || (d.instance = u, d.state.loading = 5) : (u = un.get(e), u || (u = {
            rel: "preload",
            as: "style",
            href: n.href,
            crossOrigin: n.crossOrigin,
            integrity: n.integrity,
            media: n.media,
            hrefLang: n.hrefLang,
            referrerPolicy: n.referrerPolicy
          }, un.set(e, u)), W0(
            l,
            e,
            u,
            d.state
          ))), t && a === null)
            throw Error(r(528, ""));
          return d;
        }
        if (t && a !== null)
          throw Error(r(529, ""));
        return null;
      case "script":
        return t = n.async, n = n.src, typeof n == "string" && t && typeof t != "function" && typeof t != "symbol" ? (n = Ji(n), t = hi(
          l
        ).hoistableScripts, a = t.get(n), a || (a = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, t.set(n, a)), a) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(r(444, e));
    }
  }
  function $i(e) {
    return 'href="' + Wt(e) + '"';
  }
  function Ql(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function ig(e) {
    return G({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function W0(e, t, n, a) {
    if (t = e.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[gs] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      t = e.createElement("link"), t[gs] = !0, t.onload = t.onerror = gf.bind(null, t), yt(t, "link", n), ct(t), e.head.appendChild(t);
    a.preload = t, t.addEventListener("load", function() {
      return a.loading |= 1;
    }), t.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function Ji(e) {
    return '[src="' + Wt(e) + '"]';
  }
  function Kl(e) {
    return "script[async]" + e;
  }
  function lg(e, t, n) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var a = e.querySelector(
            'style[data-href~="' + Wt(n.href) + '"]'
          );
          if (a)
            return t.instance = a, ct(a), a;
          var l = G({}, n, {
            "data-href": n.href,
            "data-precedence": n.precedence,
            href: null,
            precedence: null
          });
          return a = (e.ownerDocument || e).createElement(
            "style"
          ), ct(a), yt(a, "style", l), ku(a, n.precedence, e), t.instance = a;
        case "stylesheet":
          l = $i(n.href);
          var u = e.querySelector(
            Ql(l)
          );
          if (u)
            return t.state.loading |= 4, t.instance = u, ct(u), u;
          a = ig(n), (l = un.get(l)) && To(a, l), u = (e.ownerDocument || e).createElement("link"), ct(u);
          var d = u;
          return d._p = new Promise(function(g, p) {
            d.onload = g, d.onerror = p;
          }), yt(u, "link", a), t.state.loading |= 4, ku(u, n.precedence, e), t.instance = u;
        case "script":
          return u = Ji(n.src), (l = e.querySelector(
            Kl(u)
          )) ? (t.instance = l, ct(l), l) : (a = n, (l = un.get(u)) && (a = G({}, n), Ao(a, l)), e = e.ownerDocument || e, l = e.createElement("script"), ct(l), yt(l, "link", a), e.head.appendChild(l), t.instance = l);
        case "void":
          return null;
        default:
          throw Error(r(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (a = t.instance, t.state.loading |= 4, ku(a, n.precedence, e));
    return t.instance;
  }
  function ku(e, t, n) {
    for (var a = n.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), l = a.length ? a[a.length - 1] : null, u = l, d = 0; d < a.length; d++) {
      var g = a[d];
      if (g.dataset.precedence === t) u = g;
      else if (u !== l) break;
    }
    u ? u.parentNode.insertBefore(e, u.nextSibling) : (t = n.nodeType === 9 ? n.head : n, t.insertBefore(e, t.firstChild));
  }
  function To(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function Ao(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var Eu = null;
  function sg(e, t, n) {
    if (Eu === null) {
      var a = /* @__PURE__ */ new Map(), l = Eu = /* @__PURE__ */ new Map();
      l.set(n, a);
    } else
      l = Eu, a = l.get(n), a || (a = /* @__PURE__ */ new Map(), l.set(n, a));
    if (a.has(e)) return a;
    for (a.set(e, null), n = n.getElementsByTagName(e), l = 0; l < n.length; l++) {
      var u = n[l];
      if (!(u[rl] || u[dt] || e === "link" && u.getAttribute("rel") === "stylesheet") && u.namespaceURI !== "http://www.w3.org/2000/svg") {
        var d = u.getAttribute(t) || "";
        d = e + d;
        var g = a.get(d);
        g ? g.push(u) : a.set(d, [u]);
      }
    }
    return a;
  }
  function Mo(e, t, n) {
    e = e.ownerDocument || e, e.head.insertBefore(
      n,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function P0(e, t, n) {
    if (n === 1 || t.itemProp != null) return !1;
    switch (e) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "")
          break;
        return !0;
      case "link":
        if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError)
          break;
        return t.rel === "stylesheet" ? (e = t.disabled, typeof t.precedence == "string" && e == null) : !0;
      case "script":
        if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string")
          return !0;
    }
    return !1;
  }
  function ug(e, t) {
    return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function cg(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function rg(e) {
    return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function og(e, t) {
    typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += rg(t), e.suspenseyImages.push(t)), e = np.bind(e), t.decode().then(e, e));
  }
  function ep(e, t, n, a) {
    if (n.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (n.state.loading & 4) === 0) {
      if (n.instance === null) {
        var l = $i(a.href), u = t.querySelector(
          Ql(l)
        );
        if (u) {
          t = u._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = $l.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = u, ct(u);
          return;
        }
        u = t.ownerDocument || t, a = ig(a), (l = un.get(l)) && To(a, l), u = u.createElement("link"), ct(u);
        var d = u;
        d._p = new Promise(function(g, p) {
          d.onload = g, d.onerror = p;
        }), yt(u, "link", a), n.instance = u;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && (n.state.loading & 3) === 0 && (e.count++, n = $l.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
    }
  }
  var Ou = 0;
  function tp(e, t) {
    return e.stylesheets && e.count === 0 && Nu(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
      var a = setTimeout(function() {
        if (e.stylesheets && Nu(e, e.stylesheets), e.unsuspend) {
          var u = e.unsuspend;
          e.unsuspend = null, u();
        }
      }, 6e4 + t);
      0 < e.imgBytes && Ou === 0 && (Ou = 62500 * b0());
      var l = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && Nu(e, e.stylesheets), e.unsuspend)) {
            var u = e.unsuspend;
            e.unsuspend = null, u();
          }
        },
        (e.imgBytes > Ou ? 50 : 800) + t
      );
      return e.unsuspend = n, function() {
        e.unsuspend = null, clearTimeout(a), clearTimeout(l);
      };
    } : null;
  }
  function fg(e) {
    if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
      if (e.stylesheets) Nu(e, e.stylesheets);
      else if (e.unsuspend) {
        var t = e.unsuspend;
        e.unsuspend = null, t();
      }
    }
  }
  function $l() {
    this.count--, fg(this);
  }
  function np() {
    this.imgCount--, fg(this);
  }
  var zu = null;
  function Nu(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, zu = /* @__PURE__ */ new Map(), t.forEach(ap, e), zu = null, $l.call(e));
  }
  function ap(e, t) {
    if (!(t.state.loading & 4)) {
      var n = zu.get(e);
      if (n) var a = n.get(null);
      else {
        n = /* @__PURE__ */ new Map(), zu.set(e, n);
        for (var l = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), u = 0; u < l.length; u++) {
          var d = l[u];
          (d.nodeName === "LINK" || d.getAttribute("media") !== "not all") && (n.set(d.dataset.precedence, d), a = d);
        }
        a && n.set(null, a);
      }
      l = t.instance, d = l.getAttribute("data-precedence"), u = n.get(d) || a, u === a && n.set(null, l), n.set(d, l), this.count++, a = $l.bind(this), l.addEventListener("load", a), l.addEventListener("error", a), u ? u.parentNode.insertBefore(l, u.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(l, e.firstChild)), t.state.loading |= 4;
    }
  }
  var Fi = {
    $$typeof: De,
    Provider: null,
    Consumer: null,
    _currentValue: on,
    _currentValue2: on,
    _threadCount: 0
  };
  function ip(e, t, n, a, l, u, d, g, p) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = ic(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = ic(0), this.hiddenUpdates = ic(null), this.identifierPrefix = a, this.onUncaughtError = l, this.onCaughtError = u, this.onRecoverableError = d, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = p, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function dg(e, t, n, a, l, u, d, g, p, z, D, q) {
    return e = new ip(
      e,
      t,
      n,
      d,
      p,
      z,
      D,
      q,
      g
    ), t = 1, u === !0 && (t |= 24), u = Ot(3, null, null, t), e.current = u, u.stateNode = e, t = Hc(), t.refCount++, e.pooledCache = t, t.refCount++, u.memoizedState = {
      element: a,
      isDehydrated: n,
      cache: t
    }, Vc(u), e;
  }
  function hg(e) {
    return e ? (e = Ti, e) : Ti;
  }
  function mg(e, t, n, a, l, u) {
    l = hg(l), a.context === null ? a.context = l : a.pendingContext = l, a = ha(t), a.payload = { element: n }, u = u === void 0 ? null : u, u !== null && (a.callback = u), n = ma(e, a, t), n !== null && (Rt(n, e, t), kl(n, e, t));
  }
  function gg(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function ko(e, t) {
    gg(e, t), (e = e.alternate) && gg(e, t);
  }
  function vg(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Ba(e, 67108864);
      t !== null && Rt(t, e, 67108864), ko(e, 67108864);
    }
  }
  function yg(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Qt();
      t = lc(t);
      var n = Ba(e, t);
      n !== null && Rt(n, e, t), ko(e, t);
    }
  }
  var Wi = !0;
  function lp(e, t, n, a) {
    var l = ee.T;
    ee.T = null;
    var u = ce.p;
    try {
      ce.p = 2, Eo(e, t, n, a);
    } finally {
      ce.p = u, ee.T = l;
    }
  }
  function sp(e, t, n, a) {
    var l = ee.T;
    ee.T = null;
    var u = ce.p;
    try {
      ce.p = 8, Eo(e, t, n, a);
    } finally {
      ce.p = u, ee.T = l;
    }
  }
  function Eo(e, t, n, a) {
    if (Wi) {
      var l = Oo(a);
      if (l === null)
        uo(
          e,
          t,
          a,
          Cu,
          n
        ), bg(e, a);
      else if (cp(
        l,
        e,
        t,
        n,
        a
      ))
        a.stopPropagation();
      else if (bg(e, a), t & 4 && -1 < up.indexOf(e)) {
        for (; l !== null; ) {
          var u = di(l);
          if (u !== null)
            switch (u.tag) {
              case 3:
                if (u = u.stateNode, u.current.memoizedState.isDehydrated) {
                  var d = Ua(u.pendingLanes);
                  if (d !== 0) {
                    var g = u;
                    for (g.pendingLanes |= 2, g.entangledLanes |= 2; d; ) {
                      var p = 1 << 31 - Bt(d);
                      g.entanglements[1] |= p, d &= ~p;
                    }
                    On(u), (we & 6) === 0 && (vu = It() + 500, Zl(0));
                  }
                }
                break;
              case 31:
              case 13:
                g = Ba(u, 2), g !== null && Rt(g, u, 2), bu(), ko(u, 2);
            }
          if (u = Oo(a), u === null && uo(
            e,
            t,
            a,
            Cu,
            n
          ), u === l) break;
          l = u;
        }
        l !== null && a.stopPropagation();
      } else
        uo(
          e,
          t,
          a,
          null,
          n
        );
    }
  }
  function Oo(e) {
    return e = dc(e), zo(e);
  }
  var Cu = null;
  function zo(e) {
    if (Cu = null, e = wa(e), e !== null) {
      var t = f(e);
      if (t === null) e = null;
      else {
        var n = t.tag;
        if (n === 13) {
          if (e = h(t), e !== null) return e;
          e = null;
        } else if (n === 31) {
          if (e = m(t), e !== null) return e;
          e = null;
        } else if (n === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          e = null;
        } else t !== e && (e = null);
      }
    }
    return Cu = e, null;
  }
  function pg(e) {
    switch (e) {
      case "beforetoggle":
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "seeked":
      case "submit":
      case "toggle":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "fullscreenerror":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "resize":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (bv()) {
          case nf:
            return 2;
          case af:
            return 8;
          case os:
          case _v:
            return 32;
          case lf:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var No = !1, ka = null, Ea = null, Oa = null, Jl = /* @__PURE__ */ new Map(), Fl = /* @__PURE__ */ new Map(), za = [], up = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function bg(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        ka = null;
        break;
      case "dragenter":
      case "dragleave":
        Ea = null;
        break;
      case "mouseover":
      case "mouseout":
        Oa = null;
        break;
      case "pointerover":
      case "pointerout":
        Jl.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Fl.delete(t.pointerId);
    }
  }
  function Wl(e, t, n, a, l, u) {
    return e === null || e.nativeEvent !== u ? (e = {
      blockedOn: t,
      domEventName: n,
      eventSystemFlags: a,
      nativeEvent: u,
      targetContainers: [l]
    }, t !== null && (t = di(t), t !== null && vg(t)), e) : (e.eventSystemFlags |= a, t = e.targetContainers, l !== null && t.indexOf(l) === -1 && t.push(l), e);
  }
  function cp(e, t, n, a, l) {
    switch (t) {
      case "focusin":
        return ka = Wl(
          ka,
          e,
          t,
          n,
          a,
          l
        ), !0;
      case "dragenter":
        return Ea = Wl(
          Ea,
          e,
          t,
          n,
          a,
          l
        ), !0;
      case "mouseover":
        return Oa = Wl(
          Oa,
          e,
          t,
          n,
          a,
          l
        ), !0;
      case "pointerover":
        var u = l.pointerId;
        return Jl.set(
          u,
          Wl(
            Jl.get(u) || null,
            e,
            t,
            n,
            a,
            l
          )
        ), !0;
      case "gotpointercapture":
        return u = l.pointerId, Fl.set(
          u,
          Wl(
            Fl.get(u) || null,
            e,
            t,
            n,
            a,
            l
          )
        ), !0;
    }
    return !1;
  }
  function _g(e) {
    var t = wa(e.target);
    if (t !== null) {
      var n = f(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = h(n), t !== null) {
            e.blockedOn = t, df(e.priority, function() {
              yg(n);
            });
            return;
          }
        } else if (t === 31) {
          if (t = m(n), t !== null) {
            e.blockedOn = t, df(e.priority, function() {
              yg(n);
            });
            return;
          }
        } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function Ru(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = Oo(e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var a = new n.constructor(
          n.type,
          n
        );
        fc = a, n.target.dispatchEvent(a), fc = null;
      } else
        return t = di(n), t !== null && vg(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function Sg(e, t, n) {
    Ru(e) && n.delete(t);
  }
  function rp() {
    No = !1, ka !== null && Ru(ka) && (ka = null), Ea !== null && Ru(Ea) && (Ea = null), Oa !== null && Ru(Oa) && (Oa = null), Jl.forEach(Sg), Fl.forEach(Sg);
  }
  function Du(e, t) {
    e.blockedOn === t && (e.blockedOn = null, No || (No = !0, s.unstable_scheduleCallback(
      s.unstable_NormalPriority,
      rp
    )));
  }
  var ju = null;
  function xg(e) {
    ju !== e && (ju = e, s.unstable_scheduleCallback(
      s.unstable_NormalPriority,
      function() {
        ju === e && (ju = null);
        for (var t = 0; t < e.length; t += 3) {
          var n = e[t], a = e[t + 1], l = e[t + 2];
          if (typeof a != "function") {
            if (zo(a || n) === null)
              continue;
            break;
          }
          var u = di(n);
          u !== null && (e.splice(t, 3), t -= 3, or(
            u,
            {
              pending: !0,
              data: l,
              method: n.method,
              action: a
            },
            a,
            l
          ));
        }
      }
    ));
  }
  function Pi(e) {
    function t(p) {
      return Du(p, e);
    }
    ka !== null && Du(ka, e), Ea !== null && Du(Ea, e), Oa !== null && Du(Oa, e), Jl.forEach(t), Fl.forEach(t);
    for (var n = 0; n < za.length; n++) {
      var a = za[n];
      a.blockedOn === e && (a.blockedOn = null);
    }
    for (; 0 < za.length && (n = za[0], n.blockedOn === null); )
      _g(n), n.blockedOn === null && za.shift();
    if (n = (e.ownerDocument || e).$$reactFormReplay, n != null)
      for (a = 0; a < n.length; a += 3) {
        var l = n[a], u = n[a + 1], d = l[Et] || null;
        if (typeof u == "function")
          d || xg(n);
        else if (d) {
          var g = null;
          if (u && u.hasAttribute("formAction")) {
            if (l = u, d = u[Et] || null)
              g = d.formAction;
            else if (zo(l) !== null) continue;
          } else g = d.action;
          typeof g == "function" ? n[a + 1] = g : (n.splice(a, 3), a -= 3), xg(n);
        }
      }
  }
  function Tg() {
    function e(u) {
      u.canIntercept && u.info === "react-transition" && u.intercept({
        handler: function() {
          return new Promise(function(d) {
            return l = d;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function t() {
      l !== null && (l(), l = null), a || setTimeout(n, 20);
    }
    function n() {
      if (!a && !navigation.transition) {
        var u = navigation.currentEntry;
        u && u.url != null && navigation.navigate(u.url, {
          state: u.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var a = !1, l = null;
      return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(n, 100), function() {
        a = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), l !== null && (l(), l = null);
      };
    }
  }
  function Co(e) {
    this._internalRoot = e;
  }
  Uu.prototype.render = Co.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(r(409));
    var n = t.current, a = Qt();
    mg(n, a, e, t, null, null);
  }, Uu.prototype.unmount = Co.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      mg(e.current, 2, null, e, null, null), bu(), t[fi] = null;
    }
  };
  function Uu(e) {
    this._internalRoot = e;
  }
  Uu.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = ff();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < za.length && t !== 0 && t < za[n].priority; n++) ;
      za.splice(n, 0, e), n === 0 && _g(e);
    }
  };
  var Ag = i.version;
  if (Ag !== "19.3.1")
    throw Error(
      r(
        527,
        Ag,
        "19.3.1"
      )
    );
  ce.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(r(188)) : (e = Object.keys(e).join(","), Error(r(268, e)));
    return e = y(t), e = e !== null ? T(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var op = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: ee,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var wu = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!wu.isDisabled && wu.supportsFiber)
      try {
        sl = wu.inject(
          op
        ), Ht = wu;
      } catch {
      }
  }
  return es.createRoot = function(e, t) {
    if (!o(e)) throw Error(r(299));
    var n = !1, a = "", l = hh, u = mh, d = gh;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (a = t.identifierPrefix), t.onUncaughtError !== void 0 && (l = t.onUncaughtError), t.onCaughtError !== void 0 && (u = t.onCaughtError), t.onRecoverableError !== void 0 && (d = t.onRecoverableError)), t = dg(
      e,
      1,
      !1,
      null,
      null,
      n,
      a,
      null,
      l,
      u,
      d,
      Tg
    ), e[fi] = t.current, so(e), new Co(t);
  }, es.hydrateRoot = function(e, t, n) {
    if (!o(e)) throw Error(r(299));
    var a = !1, l = "", u = hh, d = mh, g = gh, p = null;
    return n != null && (n.unstable_strictMode === !0 && (a = !0), n.identifierPrefix !== void 0 && (l = n.identifierPrefix), n.onUncaughtError !== void 0 && (u = n.onUncaughtError), n.onCaughtError !== void 0 && (d = n.onCaughtError), n.onRecoverableError !== void 0 && (g = n.onRecoverableError), n.formState !== void 0 && (p = n.formState)), t = dg(
      e,
      1,
      !0,
      t,
      n ?? null,
      a,
      l,
      p,
      u,
      d,
      g,
      Tg
    ), t.context = hg(null), n = t.current, a = Qt(), a = lc(a), l = ha(a), l.callback = null, ma(n, l, a), n = a, t.current.lanes = n, cl(t, n), On(t), e[fi] = t.current, so(e), new Uu(t);
  }, es.version = "19.3.1", es;
}
var jg;
function Sp() {
  if (jg) return Do.exports;
  jg = 1;
  function s() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s);
      } catch (i) {
        console.error(i);
      }
  }
  return s(), Do.exports = _p(), Do.exports;
}
var xp = Sp();
const ns = 1;
var je;
(function(s) {
  s.assertEqual = (o) => {
  };
  function i(o) {
  }
  s.assertIs = i;
  function c(o) {
    throw new Error();
  }
  s.assertNever = c, s.arrayToEnum = (o) => {
    const f = {};
    for (const h of o)
      f[h] = h;
    return f;
  }, s.getValidEnumValues = (o) => {
    const f = s.objectKeys(o).filter((m) => typeof o[o[m]] != "number"), h = {};
    for (const m of f)
      h[m] = o[m];
    return s.objectValues(h);
  }, s.objectValues = (o) => s.objectKeys(o).map(function(f) {
    return o[f];
  }), s.objectKeys = typeof Object.keys == "function" ? (o) => Object.keys(o) : (o) => {
    const f = [];
    for (const h in o)
      Object.prototype.hasOwnProperty.call(o, h) && f.push(h);
    return f;
  }, s.find = (o, f) => {
    for (const h of o)
      if (f(h))
        return h;
  }, s.isInteger = typeof Number.isInteger == "function" ? (o) => Number.isInteger(o) : (o) => typeof o == "number" && Number.isFinite(o) && Math.floor(o) === o;
  function r(o, f = " | ") {
    return o.map((h) => typeof h == "string" ? \`'\${h}'\` : h).join(f);
  }
  s.joinValues = r, s.jsonStringifyReplacer = (o, f) => typeof f == "bigint" ? f.toString() : f;
})(je || (je = {}));
var Ug;
(function(s) {
  s.mergeShapes = (i, c) => ({
    ...i,
    ...c
    // second overwrites first
  });
})(Ug || (Ug = {}));
const J = je.arrayToEnum([
  "string",
  "nan",
  "number",
  "integer",
  "float",
  "boolean",
  "date",
  "bigint",
  "symbol",
  "function",
  "undefined",
  "null",
  "array",
  "object",
  "unknown",
  "promise",
  "void",
  "never",
  "map",
  "set"
]), Ca = (s) => {
  switch (typeof s) {
    case "undefined":
      return J.undefined;
    case "string":
      return J.string;
    case "number":
      return Number.isNaN(s) ? J.nan : J.number;
    case "boolean":
      return J.boolean;
    case "function":
      return J.function;
    case "bigint":
      return J.bigint;
    case "symbol":
      return J.symbol;
    case "object":
      return Array.isArray(s) ? J.array : s === null ? J.null : s.then && typeof s.then == "function" && s.catch && typeof s.catch == "function" ? J.promise : typeof Map < "u" && s instanceof Map ? J.map : typeof Set < "u" && s instanceof Set ? J.set : typeof Date < "u" && s instanceof Date ? J.date : J.object;
    default:
      return J.unknown;
  }
}, Z = je.arrayToEnum([
  "invalid_type",
  "invalid_literal",
  "custom",
  "invalid_union",
  "invalid_union_discriminator",
  "invalid_enum_value",
  "unrecognized_keys",
  "invalid_arguments",
  "invalid_return_type",
  "invalid_date",
  "invalid_string",
  "too_small",
  "too_big",
  "invalid_intersection_types",
  "not_multiple_of",
  "not_finite"
]);
class Pn extends Error {
  get errors() {
    return this.issues;
  }
  constructor(i) {
    super(), this.issues = [], this.addIssue = (r) => {
      this.issues = [...this.issues, r];
    }, this.addIssues = (r = []) => {
      this.issues = [...this.issues, ...r];
    };
    const c = new.target.prototype;
    Object.setPrototypeOf ? Object.setPrototypeOf(this, c) : this.__proto__ = c, this.name = "ZodError", this.issues = i;
  }
  format(i) {
    const c = i || function(f) {
      return f.message;
    }, r = { _errors: [] }, o = (f) => {
      for (const h of f.issues)
        if (h.code === "invalid_union")
          h.unionErrors.map(o);
        else if (h.code === "invalid_return_type")
          o(h.returnTypeError);
        else if (h.code === "invalid_arguments")
          o(h.argumentsError);
        else if (h.path.length === 0)
          r._errors.push(c(h));
        else {
          let m = r, b = 0;
          for (; b < h.path.length; ) {
            const y = h.path[b];
            b === h.path.length - 1 ? (m[y] = m[y] || { _errors: [] }, m[y]._errors.push(c(h))) : m[y] = m[y] || { _errors: [] }, m = m[y], b++;
          }
        }
    };
    return o(this), r;
  }
  static assert(i) {
    if (!(i instanceof Pn))
      throw new Error(\`Not a ZodError: \${i}\`);
  }
  toString() {
    return this.message;
  }
  get message() {
    return JSON.stringify(this.issues, je.jsonStringifyReplacer, 2);
  }
  get isEmpty() {
    return this.issues.length === 0;
  }
  flatten(i = (c) => c.message) {
    const c = {}, r = [];
    for (const o of this.issues)
      if (o.path.length > 0) {
        const f = o.path[0];
        c[f] = c[f] || [], c[f].push(i(o));
      } else
        r.push(i(o));
    return { formErrors: r, fieldErrors: c };
  }
  get formErrors() {
    return this.flatten();
  }
}
Pn.create = (s) => new Pn(s);
const Yo = (s, i) => {
  let c;
  switch (s.code) {
    case Z.invalid_type:
      s.received === J.undefined ? c = "Required" : c = \`Expected \${s.expected}, received \${s.received}\`;
      break;
    case Z.invalid_literal:
      c = \`Invalid literal value, expected \${JSON.stringify(s.expected, je.jsonStringifyReplacer)}\`;
      break;
    case Z.unrecognized_keys:
      c = \`Unrecognized key(s) in object: \${je.joinValues(s.keys, ", ")}\`;
      break;
    case Z.invalid_union:
      c = "Invalid input";
      break;
    case Z.invalid_union_discriminator:
      c = \`Invalid discriminator value. Expected \${je.joinValues(s.options)}\`;
      break;
    case Z.invalid_enum_value:
      c = \`Invalid enum value. Expected \${je.joinValues(s.options)}, received '\${s.received}'\`;
      break;
    case Z.invalid_arguments:
      c = "Invalid function arguments";
      break;
    case Z.invalid_return_type:
      c = "Invalid function return type";
      break;
    case Z.invalid_date:
      c = "Invalid date";
      break;
    case Z.invalid_string:
      typeof s.validation == "object" ? "includes" in s.validation ? (c = \`Invalid input: must include "\${s.validation.includes}"\`, typeof s.validation.position == "number" && (c = \`\${c} at one or more positions greater than or equal to \${s.validation.position}\`)) : "startsWith" in s.validation ? c = \`Invalid input: must start with "\${s.validation.startsWith}"\` : "endsWith" in s.validation ? c = \`Invalid input: must end with "\${s.validation.endsWith}"\` : je.assertNever(s.validation) : s.validation !== "regex" ? c = \`Invalid \${s.validation}\` : c = "Invalid";
      break;
    case Z.too_small:
      s.type === "array" ? c = \`Array must contain \${s.exact ? "exactly" : s.inclusive ? "at least" : "more than"} \${s.minimum} element(s)\` : s.type === "string" ? c = \`String must contain \${s.exact ? "exactly" : s.inclusive ? "at least" : "over"} \${s.minimum} character(s)\` : s.type === "number" ? c = \`Number must be \${s.exact ? "exactly equal to " : s.inclusive ? "greater than or equal to " : "greater than "}\${s.minimum}\` : s.type === "bigint" ? c = \`Number must be \${s.exact ? "exactly equal to " : s.inclusive ? "greater than or equal to " : "greater than "}\${s.minimum}\` : s.type === "date" ? c = \`Date must be \${s.exact ? "exactly equal to " : s.inclusive ? "greater than or equal to " : "greater than "}\${new Date(Number(s.minimum))}\` : c = "Invalid input";
      break;
    case Z.too_big:
      s.type === "array" ? c = \`Array must contain \${s.exact ? "exactly" : s.inclusive ? "at most" : "less than"} \${s.maximum} element(s)\` : s.type === "string" ? c = \`String must contain \${s.exact ? "exactly" : s.inclusive ? "at most" : "under"} \${s.maximum} character(s)\` : s.type === "number" ? c = \`Number must be \${s.exact ? "exactly" : s.inclusive ? "less than or equal to" : "less than"} \${s.maximum}\` : s.type === "bigint" ? c = \`BigInt must be \${s.exact ? "exactly" : s.inclusive ? "less than or equal to" : "less than"} \${s.maximum}\` : s.type === "date" ? c = \`Date must be \${s.exact ? "exactly" : s.inclusive ? "smaller than or equal to" : "smaller than"} \${new Date(Number(s.maximum))}\` : c = "Invalid input";
      break;
    case Z.custom:
      c = "Invalid input";
      break;
    case Z.invalid_intersection_types:
      c = "Intersection results could not be merged";
      break;
    case Z.not_multiple_of:
      c = \`Number must be a multiple of \${s.multipleOf}\`;
      break;
    case Z.not_finite:
      c = "Number must be finite";
      break;
    default:
      c = i.defaultError, je.assertNever(s);
  }
  return { message: c };
};
let Tp = Yo;
function Ap() {
  return Tp;
}
const Mp = (s) => {
  const { data: i, path: c, errorMaps: r, issueData: o } = s, f = [...c, ...o.path || []], h = {
    ...o,
    path: f
  };
  if (o.message !== void 0)
    return {
      ...o,
      path: f,
      message: o.message
    };
  let m = "";
  const b = r.filter((y) => !!y).slice().reverse();
  for (const y of b)
    m = y(h, { data: i, defaultError: m }).message;
  return {
    ...o,
    path: f,
    message: m
  };
};
function L(s, i) {
  const c = Ap(), r = Mp({
    issueData: i,
    data: s.data,
    path: s.path,
    errorMaps: [
      s.common.contextualErrorMap,
      // contextual error map is first priority
      s.schemaErrorMap,
      // then schema-bound map if available
      c,
      // then global override map
      c === Yo ? void 0 : Yo
      // then global default map
    ].filter((o) => !!o)
  });
  s.common.issues.push(r);
}
class Mt {
  constructor() {
    this.value = "valid";
  }
  dirty() {
    this.value === "valid" && (this.value = "dirty");
  }
  abort() {
    this.value !== "aborted" && (this.value = "aborted");
  }
  static mergeArray(i, c) {
    const r = [];
    for (const o of c) {
      if (o.status === "aborted")
        return re;
      o.status === "dirty" && i.dirty(), r.push(o.value);
    }
    return { status: i.value, value: r };
  }
  static async mergeObjectAsync(i, c) {
    const r = [];
    for (const o of c) {
      const f = await o.key, h = await o.value;
      r.push({
        key: f,
        value: h
      });
    }
    return Mt.mergeObjectSync(i, r);
  }
  static mergeObjectSync(i, c) {
    const r = {};
    for (const o of c) {
      const { key: f, value: h } = o;
      if (f.status === "aborted" || h.status === "aborted")
        return re;
      f.status === "dirty" && i.dirty(), h.status === "dirty" && i.dirty(), f.value !== "__proto__" && (typeof h.value < "u" || o.alwaysSet) && (r[f.value] = h.value);
    }
    return { status: i.value, value: r };
  }
}
const re = Object.freeze({
  status: "aborted"
}), ts = (s) => ({ status: "dirty", value: s }), rn = (s) => ({ status: "valid", value: s }), wg = (s) => s.status === "aborted", qg = (s) => s.status === "dirty", al = (s) => s.status === "valid", Bu = (s) => typeof Promise < "u" && s instanceof Promise;
var te;
(function(s) {
  s.errToObj = (i) => typeof i == "string" ? { message: i } : i || {}, s.toString = (i) => typeof i == "string" ? i : i?.message;
})(te || (te = {}));
class Cn {
  constructor(i, c, r, o) {
    this._cachedPath = [], this.parent = i, this.data = c, this._path = r, this._key = o;
  }
  get path() {
    return this._cachedPath.length || (Array.isArray(this._key) ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath;
  }
}
const Ig = (s, i) => {
  if (al(i))
    return { success: !0, data: i.value };
  if (!s.common.issues.length)
    throw new Error("Validation failed but no issues detected.");
  return {
    success: !1,
    get error() {
      if (this._error)
        return this._error;
      const c = new Pn(s.common.issues);
      return this._error = c, this._error;
    }
  };
};
function ye(s) {
  if (!s)
    return {};
  const { errorMap: i, invalid_type_error: c, required_error: r, description: o } = s;
  if (i && (c || r))
    throw new Error(\`Can't use "invalid_type_error" or "required_error" in conjunction with custom error map.\`);
  return i ? { errorMap: i, description: o } : { errorMap: (h, m) => {
    const { message: b } = s;
    return h.code === "invalid_enum_value" ? { message: b ?? m.defaultError } : typeof m.data > "u" ? { message: b ?? r ?? m.defaultError } : h.code !== "invalid_type" ? { message: m.defaultError } : { message: b ?? c ?? m.defaultError };
  }, description: o };
}
class ze {
  get description() {
    return this._def.description;
  }
  _getType(i) {
    return Ca(i.data);
  }
  _getOrReturnCtx(i, c) {
    return c || {
      common: i.parent.common,
      data: i.data,
      parsedType: Ca(i.data),
      schemaErrorMap: this._def.errorMap,
      path: i.path,
      parent: i.parent
    };
  }
  _processInputParams(i) {
    return {
      status: new Mt(),
      ctx: {
        common: i.parent.common,
        data: i.data,
        parsedType: Ca(i.data),
        schemaErrorMap: this._def.errorMap,
        path: i.path,
        parent: i.parent
      }
    };
  }
  _parseSync(i) {
    const c = this._parse(i);
    if (Bu(c))
      throw new Error("Synchronous parse encountered promise.");
    return c;
  }
  _parseAsync(i) {
    const c = this._parse(i);
    return Promise.resolve(c);
  }
  parse(i, c) {
    const r = this.safeParse(i, c);
    if (r.success)
      return r.data;
    throw r.error;
  }
  safeParse(i, c) {
    const r = {
      common: {
        issues: [],
        async: c?.async ?? !1,
        contextualErrorMap: c?.errorMap
      },
      path: c?.path || [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data: i,
      parsedType: Ca(i)
    }, o = this._parseSync({ data: i, path: r.path, parent: r });
    return Ig(r, o);
  }
  "~validate"(i) {
    const c = {
      common: {
        issues: [],
        async: !!this["~standard"].async
      },
      path: [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data: i,
      parsedType: Ca(i)
    };
    if (!this["~standard"].async)
      try {
        const r = this._parseSync({ data: i, path: [], parent: c });
        return al(r) ? {
          value: r.value
        } : {
          issues: c.common.issues
        };
      } catch (r) {
        r?.message?.toLowerCase()?.includes("encountered") && (this["~standard"].async = !0), c.common = {
          issues: [],
          async: !0
        };
      }
    return this._parseAsync({ data: i, path: [], parent: c }).then((r) => al(r) ? {
      value: r.value
    } : {
      issues: c.common.issues
    });
  }
  async parseAsync(i, c) {
    const r = await this.safeParseAsync(i, c);
    if (r.success)
      return r.data;
    throw r.error;
  }
  async safeParseAsync(i, c) {
    const r = {
      common: {
        issues: [],
        contextualErrorMap: c?.errorMap,
        async: !0
      },
      path: c?.path || [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data: i,
      parsedType: Ca(i)
    }, o = this._parse({ data: i, path: r.path, parent: r }), f = await (Bu(o) ? o : Promise.resolve(o));
    return Ig(r, f);
  }
  refine(i, c) {
    const r = (o) => typeof c == "string" || typeof c > "u" ? { message: c } : typeof c == "function" ? c(o) : c;
    return this._refinement((o, f) => {
      const h = i(o), m = () => f.addIssue({
        code: Z.custom,
        ...r(o)
      });
      return typeof Promise < "u" && h instanceof Promise ? h.then((b) => b ? !0 : (m(), !1)) : h ? !0 : (m(), !1);
    });
  }
  refinement(i, c) {
    return this._refinement((r, o) => i(r) ? !0 : (o.addIssue(typeof c == "function" ? c(r, o) : c), !1));
  }
  _refinement(i) {
    return new ui({
      schema: this,
      typeName: oe.ZodEffects,
      effect: { type: "refinement", refinement: i }
    });
  }
  superRefine(i) {
    return this._refinement(i);
  }
  constructor(i) {
    this.spa = this.safeParseAsync, this._def = i, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine = this.refine.bind(this), this.refinement = this.refinement.bind(this), this.superRefine = this.superRefine.bind(this), this.optional = this.optional.bind(this), this.nullable = this.nullable.bind(this), this.nullish = this.nullish.bind(this), this.array = this.array.bind(this), this.promise = this.promise.bind(this), this.or = this.or.bind(this), this.and = this.and.bind(this), this.transform = this.transform.bind(this), this.brand = this.brand.bind(this), this.default = this.default.bind(this), this.catch = this.catch.bind(this), this.describe = this.describe.bind(this), this.pipe = this.pipe.bind(this), this.readonly = this.readonly.bind(this), this.isNullable = this.isNullable.bind(this), this.isOptional = this.isOptional.bind(this), this["~standard"] = {
      version: 1,
      vendor: "zod",
      validate: (c) => this["~validate"](c)
    };
  }
  optional() {
    return Wn.create(this, this._def);
  }
  nullable() {
    return ci.create(this, this._def);
  }
  nullish() {
    return this.nullable().optional();
  }
  array() {
    return Nn.create(this);
  }
  promise() {
    return Gu.create(this, this._def);
  }
  or(i) {
    return Zu.create([this, i], this._def);
  }
  and(i) {
    return Vu.create(this, i, this._def);
  }
  transform(i) {
    return new ui({
      ...ye(this._def),
      schema: this,
      typeName: oe.ZodEffects,
      effect: { type: "transform", transform: i }
    });
  }
  default(i) {
    const c = typeof i == "function" ? i : () => i;
    return new Qu({
      ...ye(this._def),
      innerType: this,
      defaultValue: c,
      typeName: oe.ZodDefault
    });
  }
  brand() {
    return new cv({
      typeName: oe.ZodBranded,
      type: this,
      ...ye(this._def)
    });
  }
  catch(i) {
    const c = typeof i == "function" ? i : () => i;
    return new Ku({
      ...ye(this._def),
      innerType: this,
      catchValue: c,
      typeName: oe.ZodCatch
    });
  }
  describe(i) {
    const c = this.constructor;
    return new c({
      ...this._def,
      description: i
    });
  }
  pipe(i) {
    return ef.create(this, i);
  }
  readonly() {
    return $u.create(this);
  }
  isOptional() {
    return this.safeParse(void 0).success;
  }
  isNullable() {
    return this.safeParse(null).success;
  }
}
const kp = /^c[^\\s-]{8,}$/i, Ep = /^[0-9a-z]+$/, Op = /^[0-9A-HJKMNP-TV-Z]{26}$/i, zp = /^[0-9a-fA-F]{8}\\b-[0-9a-fA-F]{4}\\b-[0-9a-fA-F]{4}\\b-[0-9a-fA-F]{4}\\b-[0-9a-fA-F]{12}$/i, Np = /^[a-z0-9_-]{21}$/i, Cp = /^[A-Za-z0-9-_]+\\.[A-Za-z0-9-_]+\\.[A-Za-z0-9-_]*$/, Rp = /^[-+]?P(?!$)(?:(?:[-+]?\\d+Y)|(?:[-+]?\\d+[.,]\\d+Y$))?(?:(?:[-+]?\\d+M)|(?:[-+]?\\d+[.,]\\d+M$))?(?:(?:[-+]?\\d+W)|(?:[-+]?\\d+[.,]\\d+W$))?(?:(?:[-+]?\\d+D)|(?:[-+]?\\d+[.,]\\d+D$))?(?:T(?=[\\d+-])(?:(?:[-+]?\\d+H)|(?:[-+]?\\d+[.,]\\d+H$))?(?:(?:[-+]?\\d+M)|(?:[-+]?\\d+[.,]\\d+M$))?(?:[-+]?\\d+(?:[.,]\\d+)?S)?)??$/, Dp = /^(?!\\.)(?!.*\\.\\.)([A-Z0-9_'+\\-\\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\\-]*\\.)+[A-Z]{2,}$/i, jp = "^(\\\\p{Extended_Pictographic}|\\\\p{Emoji_Component})+$";
let Io;
const Up = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/, wp = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\/(3[0-2]|[12]?[0-9])$/, qp = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/, Ip = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/, Hp = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/, Bp = /^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/, lv = "((\\\\d\\\\d[2468][048]|\\\\d\\\\d[13579][26]|\\\\d\\\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\\\d|30)|(02)-(0[1-9]|1\\\\d|2[0-8])))", Yp = new RegExp(\`^\${lv}$\`);
function sv(s) {
  let i = "[0-5]\\\\d";
  s.precision ? i = \`\${i}\\\\.\\\\d{\${s.precision}}\` : s.precision == null && (i = \`\${i}(\\\\.\\\\d+)?\`);
  const c = s.precision ? "+" : "?";
  return \`([01]\\\\d|2[0-3]):[0-5]\\\\d(:\${i})\${c}\`;
}
function Zp(s) {
  return new RegExp(\`^\${sv(s)}$\`);
}
function Vp(s) {
  let i = \`\${lv}T\${sv(s)}\`;
  const c = [];
  return c.push(s.local ? "Z?" : "Z"), s.offset && c.push("([+-]\\\\d{2}:?\\\\d{2})"), i = \`\${i}(\${c.join("|")})\`, new RegExp(\`^\${i}$\`);
}
function Xp(s, i) {
  return !!((i === "v4" || !i) && Up.test(s) || (i === "v6" || !i) && qp.test(s));
}
function Lp(s, i) {
  if (!Cp.test(s))
    return !1;
  try {
    const [c] = s.split(".");
    if (!c)
      return !1;
    const r = c.replace(/-/g, "+").replace(/_/g, "/").padEnd(c.length + (4 - c.length % 4) % 4, "="), o = JSON.parse(atob(r));
    return !(typeof o != "object" || o === null || "typ" in o && o?.typ !== "JWT" || !o.alg || i && o.alg !== i);
  } catch {
    return !1;
  }
}
function Gp(s, i) {
  return !!((i === "v4" || !i) && wp.test(s) || (i === "v6" || !i) && Ip.test(s));
}
class Fn extends ze {
  _parse(i) {
    if (this._def.coerce && (i.data = String(i.data)), this._getType(i) !== J.string) {
      const f = this._getOrReturnCtx(i);
      return L(f, {
        code: Z.invalid_type,
        expected: J.string,
        received: f.parsedType
      }), re;
    }
    const r = new Mt();
    let o;
    for (const f of this._def.checks)
      if (f.kind === "min")
        i.data.length < f.value && (o = this._getOrReturnCtx(i, o), L(o, {
          code: Z.too_small,
          minimum: f.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: f.message
        }), r.dirty());
      else if (f.kind === "max")
        i.data.length > f.value && (o = this._getOrReturnCtx(i, o), L(o, {
          code: Z.too_big,
          maximum: f.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: f.message
        }), r.dirty());
      else if (f.kind === "length") {
        const h = i.data.length > f.value, m = i.data.length < f.value;
        (h || m) && (o = this._getOrReturnCtx(i, o), h ? L(o, {
          code: Z.too_big,
          maximum: f.value,
          type: "string",
          inclusive: !0,
          exact: !0,
          message: f.message
        }) : m && L(o, {
          code: Z.too_small,
          minimum: f.value,
          type: "string",
          inclusive: !0,
          exact: !0,
          message: f.message
        }), r.dirty());
      } else if (f.kind === "email")
        Dp.test(i.data) || (o = this._getOrReturnCtx(i, o), L(o, {
          validation: "email",
          code: Z.invalid_string,
          message: f.message
        }), r.dirty());
      else if (f.kind === "emoji")
        Io || (Io = new RegExp(jp, "u")), Io.test(i.data) || (o = this._getOrReturnCtx(i, o), L(o, {
          validation: "emoji",
          code: Z.invalid_string,
          message: f.message
        }), r.dirty());
      else if (f.kind === "uuid")
        zp.test(i.data) || (o = this._getOrReturnCtx(i, o), L(o, {
          validation: "uuid",
          code: Z.invalid_string,
          message: f.message
        }), r.dirty());
      else if (f.kind === "nanoid")
        Np.test(i.data) || (o = this._getOrReturnCtx(i, o), L(o, {
          validation: "nanoid",
          code: Z.invalid_string,
          message: f.message
        }), r.dirty());
      else if (f.kind === "cuid")
        kp.test(i.data) || (o = this._getOrReturnCtx(i, o), L(o, {
          validation: "cuid",
          code: Z.invalid_string,
          message: f.message
        }), r.dirty());
      else if (f.kind === "cuid2")
        Ep.test(i.data) || (o = this._getOrReturnCtx(i, o), L(o, {
          validation: "cuid2",
          code: Z.invalid_string,
          message: f.message
        }), r.dirty());
      else if (f.kind === "ulid")
        Op.test(i.data) || (o = this._getOrReturnCtx(i, o), L(o, {
          validation: "ulid",
          code: Z.invalid_string,
          message: f.message
        }), r.dirty());
      else if (f.kind === "url")
        try {
          new URL(i.data);
        } catch {
          o = this._getOrReturnCtx(i, o), L(o, {
            validation: "url",
            code: Z.invalid_string,
            message: f.message
          }), r.dirty();
        }
      else f.kind === "regex" ? (f.regex.lastIndex = 0, f.regex.test(i.data) || (o = this._getOrReturnCtx(i, o), L(o, {
        validation: "regex",
        code: Z.invalid_string,
        message: f.message
      }), r.dirty())) : f.kind === "trim" ? i.data = i.data.trim() : f.kind === "includes" ? i.data.includes(f.value, f.position) || (o = this._getOrReturnCtx(i, o), L(o, {
        code: Z.invalid_string,
        validation: { includes: f.value, position: f.position },
        message: f.message
      }), r.dirty()) : f.kind === "toLowerCase" ? i.data = i.data.toLowerCase() : f.kind === "toUpperCase" ? i.data = i.data.toUpperCase() : f.kind === "startsWith" ? i.data.startsWith(f.value) || (o = this._getOrReturnCtx(i, o), L(o, {
        code: Z.invalid_string,
        validation: { startsWith: f.value },
        message: f.message
      }), r.dirty()) : f.kind === "endsWith" ? i.data.endsWith(f.value) || (o = this._getOrReturnCtx(i, o), L(o, {
        code: Z.invalid_string,
        validation: { endsWith: f.value },
        message: f.message
      }), r.dirty()) : f.kind === "datetime" ? Vp(f).test(i.data) || (o = this._getOrReturnCtx(i, o), L(o, {
        code: Z.invalid_string,
        validation: "datetime",
        message: f.message
      }), r.dirty()) : f.kind === "date" ? Yp.test(i.data) || (o = this._getOrReturnCtx(i, o), L(o, {
        code: Z.invalid_string,
        validation: "date",
        message: f.message
      }), r.dirty()) : f.kind === "time" ? Zp(f).test(i.data) || (o = this._getOrReturnCtx(i, o), L(o, {
        code: Z.invalid_string,
        validation: "time",
        message: f.message
      }), r.dirty()) : f.kind === "duration" ? Rp.test(i.data) || (o = this._getOrReturnCtx(i, o), L(o, {
        validation: "duration",
        code: Z.invalid_string,
        message: f.message
      }), r.dirty()) : f.kind === "ip" ? Xp(i.data, f.version) || (o = this._getOrReturnCtx(i, o), L(o, {
        validation: "ip",
        code: Z.invalid_string,
        message: f.message
      }), r.dirty()) : f.kind === "jwt" ? Lp(i.data, f.alg) || (o = this._getOrReturnCtx(i, o), L(o, {
        validation: "jwt",
        code: Z.invalid_string,
        message: f.message
      }), r.dirty()) : f.kind === "cidr" ? Gp(i.data, f.version) || (o = this._getOrReturnCtx(i, o), L(o, {
        validation: "cidr",
        code: Z.invalid_string,
        message: f.message
      }), r.dirty()) : f.kind === "base64" ? Hp.test(i.data) || (o = this._getOrReturnCtx(i, o), L(o, {
        validation: "base64",
        code: Z.invalid_string,
        message: f.message
      }), r.dirty()) : f.kind === "base64url" ? Bp.test(i.data) || (o = this._getOrReturnCtx(i, o), L(o, {
        validation: "base64url",
        code: Z.invalid_string,
        message: f.message
      }), r.dirty()) : je.assertNever(f);
    return { status: r.value, value: i.data };
  }
  _regex(i, c, r) {
    return this.refinement((o) => i.test(o), {
      validation: c,
      code: Z.invalid_string,
      ...te.errToObj(r)
    });
  }
  _addCheck(i) {
    return new Fn({
      ...this._def,
      checks: [...this._def.checks, i]
    });
  }
  email(i) {
    return this._addCheck({ kind: "email", ...te.errToObj(i) });
  }
  url(i) {
    return this._addCheck({ kind: "url", ...te.errToObj(i) });
  }
  emoji(i) {
    return this._addCheck({ kind: "emoji", ...te.errToObj(i) });
  }
  uuid(i) {
    return this._addCheck({ kind: "uuid", ...te.errToObj(i) });
  }
  nanoid(i) {
    return this._addCheck({ kind: "nanoid", ...te.errToObj(i) });
  }
  cuid(i) {
    return this._addCheck({ kind: "cuid", ...te.errToObj(i) });
  }
  cuid2(i) {
    return this._addCheck({ kind: "cuid2", ...te.errToObj(i) });
  }
  ulid(i) {
    return this._addCheck({ kind: "ulid", ...te.errToObj(i) });
  }
  base64(i) {
    return this._addCheck({ kind: "base64", ...te.errToObj(i) });
  }
  base64url(i) {
    return this._addCheck({
      kind: "base64url",
      ...te.errToObj(i)
    });
  }
  jwt(i) {
    return this._addCheck({ kind: "jwt", ...te.errToObj(i) });
  }
  ip(i) {
    return this._addCheck({ kind: "ip", ...te.errToObj(i) });
  }
  cidr(i) {
    return this._addCheck({ kind: "cidr", ...te.errToObj(i) });
  }
  datetime(i) {
    return typeof i == "string" ? this._addCheck({
      kind: "datetime",
      precision: null,
      offset: !1,
      local: !1,
      message: i
    }) : this._addCheck({
      kind: "datetime",
      precision: typeof i?.precision > "u" ? null : i?.precision,
      offset: i?.offset ?? !1,
      local: i?.local ?? !1,
      ...te.errToObj(i?.message)
    });
  }
  date(i) {
    return this._addCheck({ kind: "date", message: i });
  }
  time(i) {
    return typeof i == "string" ? this._addCheck({
      kind: "time",
      precision: null,
      message: i
    }) : this._addCheck({
      kind: "time",
      precision: typeof i?.precision > "u" ? null : i?.precision,
      ...te.errToObj(i?.message)
    });
  }
  duration(i) {
    return this._addCheck({ kind: "duration", ...te.errToObj(i) });
  }
  regex(i, c) {
    return this._addCheck({
      kind: "regex",
      regex: i,
      ...te.errToObj(c)
    });
  }
  includes(i, c) {
    return this._addCheck({
      kind: "includes",
      value: i,
      position: c?.position,
      ...te.errToObj(c?.message)
    });
  }
  startsWith(i, c) {
    return this._addCheck({
      kind: "startsWith",
      value: i,
      ...te.errToObj(c)
    });
  }
  endsWith(i, c) {
    return this._addCheck({
      kind: "endsWith",
      value: i,
      ...te.errToObj(c)
    });
  }
  min(i, c) {
    return this._addCheck({
      kind: "min",
      value: i,
      ...te.errToObj(c)
    });
  }
  max(i, c) {
    return this._addCheck({
      kind: "max",
      value: i,
      ...te.errToObj(c)
    });
  }
  length(i, c) {
    return this._addCheck({
      kind: "length",
      value: i,
      ...te.errToObj(c)
    });
  }
  /**
   * Equivalent to \`.min(1)\`
   */
  nonempty(i) {
    return this.min(1, te.errToObj(i));
  }
  trim() {
    return new Fn({
      ...this._def,
      checks: [...this._def.checks, { kind: "trim" }]
    });
  }
  toLowerCase() {
    return new Fn({
      ...this._def,
      checks: [...this._def.checks, { kind: "toLowerCase" }]
    });
  }
  toUpperCase() {
    return new Fn({
      ...this._def,
      checks: [...this._def.checks, { kind: "toUpperCase" }]
    });
  }
  get isDatetime() {
    return !!this._def.checks.find((i) => i.kind === "datetime");
  }
  get isDate() {
    return !!this._def.checks.find((i) => i.kind === "date");
  }
  get isTime() {
    return !!this._def.checks.find((i) => i.kind === "time");
  }
  get isDuration() {
    return !!this._def.checks.find((i) => i.kind === "duration");
  }
  get isEmail() {
    return !!this._def.checks.find((i) => i.kind === "email");
  }
  get isURL() {
    return !!this._def.checks.find((i) => i.kind === "url");
  }
  get isEmoji() {
    return !!this._def.checks.find((i) => i.kind === "emoji");
  }
  get isUUID() {
    return !!this._def.checks.find((i) => i.kind === "uuid");
  }
  get isNANOID() {
    return !!this._def.checks.find((i) => i.kind === "nanoid");
  }
  get isCUID() {
    return !!this._def.checks.find((i) => i.kind === "cuid");
  }
  get isCUID2() {
    return !!this._def.checks.find((i) => i.kind === "cuid2");
  }
  get isULID() {
    return !!this._def.checks.find((i) => i.kind === "ulid");
  }
  get isIP() {
    return !!this._def.checks.find((i) => i.kind === "ip");
  }
  get isCIDR() {
    return !!this._def.checks.find((i) => i.kind === "cidr");
  }
  get isBase64() {
    return !!this._def.checks.find((i) => i.kind === "base64");
  }
  get isBase64url() {
    return !!this._def.checks.find((i) => i.kind === "base64url");
  }
  get minLength() {
    let i = null;
    for (const c of this._def.checks)
      c.kind === "min" && (i === null || c.value > i) && (i = c.value);
    return i;
  }
  get maxLength() {
    let i = null;
    for (const c of this._def.checks)
      c.kind === "max" && (i === null || c.value < i) && (i = c.value);
    return i;
  }
}
Fn.create = (s) => new Fn({
  checks: [],
  typeName: oe.ZodString,
  coerce: s?.coerce ?? !1,
  ...ye(s)
});
function Qp(s, i) {
  const c = (s.toString().split(".")[1] || "").length, r = (i.toString().split(".")[1] || "").length, o = c > r ? c : r, f = Number.parseInt(s.toFixed(o).replace(".", "")), h = Number.parseInt(i.toFixed(o).replace(".", ""));
  return f % h / 10 ** o;
}
class il extends ze {
  constructor() {
    super(...arguments), this.min = this.gte, this.max = this.lte, this.step = this.multipleOf;
  }
  _parse(i) {
    if (this._def.coerce && (i.data = Number(i.data)), this._getType(i) !== J.number) {
      const f = this._getOrReturnCtx(i);
      return L(f, {
        code: Z.invalid_type,
        expected: J.number,
        received: f.parsedType
      }), re;
    }
    let r;
    const o = new Mt();
    for (const f of this._def.checks)
      f.kind === "int" ? je.isInteger(i.data) || (r = this._getOrReturnCtx(i, r), L(r, {
        code: Z.invalid_type,
        expected: "integer",
        received: "float",
        message: f.message
      }), o.dirty()) : f.kind === "min" ? (f.inclusive ? i.data < f.value : i.data <= f.value) && (r = this._getOrReturnCtx(i, r), L(r, {
        code: Z.too_small,
        minimum: f.value,
        type: "number",
        inclusive: f.inclusive,
        exact: !1,
        message: f.message
      }), o.dirty()) : f.kind === "max" ? (f.inclusive ? i.data > f.value : i.data >= f.value) && (r = this._getOrReturnCtx(i, r), L(r, {
        code: Z.too_big,
        maximum: f.value,
        type: "number",
        inclusive: f.inclusive,
        exact: !1,
        message: f.message
      }), o.dirty()) : f.kind === "multipleOf" ? Qp(i.data, f.value) !== 0 && (r = this._getOrReturnCtx(i, r), L(r, {
        code: Z.not_multiple_of,
        multipleOf: f.value,
        message: f.message
      }), o.dirty()) : f.kind === "finite" ? Number.isFinite(i.data) || (r = this._getOrReturnCtx(i, r), L(r, {
        code: Z.not_finite,
        message: f.message
      }), o.dirty()) : je.assertNever(f);
    return { status: o.value, value: i.data };
  }
  gte(i, c) {
    return this.setLimit("min", i, !0, te.toString(c));
  }
  gt(i, c) {
    return this.setLimit("min", i, !1, te.toString(c));
  }
  lte(i, c) {
    return this.setLimit("max", i, !0, te.toString(c));
  }
  lt(i, c) {
    return this.setLimit("max", i, !1, te.toString(c));
  }
  setLimit(i, c, r, o) {
    return new il({
      ...this._def,
      checks: [
        ...this._def.checks,
        {
          kind: i,
          value: c,
          inclusive: r,
          message: te.toString(o)
        }
      ]
    });
  }
  _addCheck(i) {
    return new il({
      ...this._def,
      checks: [...this._def.checks, i]
    });
  }
  int(i) {
    return this._addCheck({
      kind: "int",
      message: te.toString(i)
    });
  }
  positive(i) {
    return this._addCheck({
      kind: "min",
      value: 0,
      inclusive: !1,
      message: te.toString(i)
    });
  }
  negative(i) {
    return this._addCheck({
      kind: "max",
      value: 0,
      inclusive: !1,
      message: te.toString(i)
    });
  }
  nonpositive(i) {
    return this._addCheck({
      kind: "max",
      value: 0,
      inclusive: !0,
      message: te.toString(i)
    });
  }
  nonnegative(i) {
    return this._addCheck({
      kind: "min",
      value: 0,
      inclusive: !0,
      message: te.toString(i)
    });
  }
  multipleOf(i, c) {
    return this._addCheck({
      kind: "multipleOf",
      value: i,
      message: te.toString(c)
    });
  }
  finite(i) {
    return this._addCheck({
      kind: "finite",
      message: te.toString(i)
    });
  }
  safe(i) {
    return this._addCheck({
      kind: "min",
      inclusive: !0,
      value: Number.MIN_SAFE_INTEGER,
      message: te.toString(i)
    })._addCheck({
      kind: "max",
      inclusive: !0,
      value: Number.MAX_SAFE_INTEGER,
      message: te.toString(i)
    });
  }
  get minValue() {
    let i = null;
    for (const c of this._def.checks)
      c.kind === "min" && (i === null || c.value > i) && (i = c.value);
    return i;
  }
  get maxValue() {
    let i = null;
    for (const c of this._def.checks)
      c.kind === "max" && (i === null || c.value < i) && (i = c.value);
    return i;
  }
  get isInt() {
    return !!this._def.checks.find((i) => i.kind === "int" || i.kind === "multipleOf" && je.isInteger(i.value));
  }
  get isFinite() {
    let i = null, c = null;
    for (const r of this._def.checks) {
      if (r.kind === "finite" || r.kind === "int" || r.kind === "multipleOf")
        return !0;
      r.kind === "min" ? (c === null || r.value > c) && (c = r.value) : r.kind === "max" && (i === null || r.value < i) && (i = r.value);
    }
    return Number.isFinite(c) && Number.isFinite(i);
  }
}
il.create = (s) => new il({
  checks: [],
  typeName: oe.ZodNumber,
  coerce: s?.coerce || !1,
  ...ye(s)
});
class is extends ze {
  constructor() {
    super(...arguments), this.min = this.gte, this.max = this.lte;
  }
  _parse(i) {
    if (this._def.coerce)
      try {
        i.data = BigInt(i.data);
      } catch {
        return this._getInvalidInput(i);
      }
    if (this._getType(i) !== J.bigint)
      return this._getInvalidInput(i);
    let r;
    const o = new Mt();
    for (const f of this._def.checks)
      f.kind === "min" ? (f.inclusive ? i.data < f.value : i.data <= f.value) && (r = this._getOrReturnCtx(i, r), L(r, {
        code: Z.too_small,
        type: "bigint",
        minimum: f.value,
        inclusive: f.inclusive,
        message: f.message
      }), o.dirty()) : f.kind === "max" ? (f.inclusive ? i.data > f.value : i.data >= f.value) && (r = this._getOrReturnCtx(i, r), L(r, {
        code: Z.too_big,
        type: "bigint",
        maximum: f.value,
        inclusive: f.inclusive,
        message: f.message
      }), o.dirty()) : f.kind === "multipleOf" ? i.data % f.value !== BigInt(0) && (r = this._getOrReturnCtx(i, r), L(r, {
        code: Z.not_multiple_of,
        multipleOf: f.value,
        message: f.message
      }), o.dirty()) : je.assertNever(f);
    return { status: o.value, value: i.data };
  }
  _getInvalidInput(i) {
    const c = this._getOrReturnCtx(i);
    return L(c, {
      code: Z.invalid_type,
      expected: J.bigint,
      received: c.parsedType
    }), re;
  }
  gte(i, c) {
    return this.setLimit("min", i, !0, te.toString(c));
  }
  gt(i, c) {
    return this.setLimit("min", i, !1, te.toString(c));
  }
  lte(i, c) {
    return this.setLimit("max", i, !0, te.toString(c));
  }
  lt(i, c) {
    return this.setLimit("max", i, !1, te.toString(c));
  }
  setLimit(i, c, r, o) {
    return new is({
      ...this._def,
      checks: [
        ...this._def.checks,
        {
          kind: i,
          value: c,
          inclusive: r,
          message: te.toString(o)
        }
      ]
    });
  }
  _addCheck(i) {
    return new is({
      ...this._def,
      checks: [...this._def.checks, i]
    });
  }
  positive(i) {
    return this._addCheck({
      kind: "min",
      value: BigInt(0),
      inclusive: !1,
      message: te.toString(i)
    });
  }
  negative(i) {
    return this._addCheck({
      kind: "max",
      value: BigInt(0),
      inclusive: !1,
      message: te.toString(i)
    });
  }
  nonpositive(i) {
    return this._addCheck({
      kind: "max",
      value: BigInt(0),
      inclusive: !0,
      message: te.toString(i)
    });
  }
  nonnegative(i) {
    return this._addCheck({
      kind: "min",
      value: BigInt(0),
      inclusive: !0,
      message: te.toString(i)
    });
  }
  multipleOf(i, c) {
    return this._addCheck({
      kind: "multipleOf",
      value: i,
      message: te.toString(c)
    });
  }
  get minValue() {
    let i = null;
    for (const c of this._def.checks)
      c.kind === "min" && (i === null || c.value > i) && (i = c.value);
    return i;
  }
  get maxValue() {
    let i = null;
    for (const c of this._def.checks)
      c.kind === "max" && (i === null || c.value < i) && (i = c.value);
    return i;
  }
}
is.create = (s) => new is({
  checks: [],
  typeName: oe.ZodBigInt,
  coerce: s?.coerce ?? !1,
  ...ye(s)
});
class Zo extends ze {
  _parse(i) {
    if (this._def.coerce && (i.data = !!i.data), this._getType(i) !== J.boolean) {
      const r = this._getOrReturnCtx(i);
      return L(r, {
        code: Z.invalid_type,
        expected: J.boolean,
        received: r.parsedType
      }), re;
    }
    return rn(i.data);
  }
}
Zo.create = (s) => new Zo({
  typeName: oe.ZodBoolean,
  coerce: s?.coerce || !1,
  ...ye(s)
});
class Yu extends ze {
  _parse(i) {
    if (this._def.coerce && (i.data = new Date(i.data)), this._getType(i) !== J.date) {
      const f = this._getOrReturnCtx(i);
      return L(f, {
        code: Z.invalid_type,
        expected: J.date,
        received: f.parsedType
      }), re;
    }
    if (Number.isNaN(i.data.getTime())) {
      const f = this._getOrReturnCtx(i);
      return L(f, {
        code: Z.invalid_date
      }), re;
    }
    const r = new Mt();
    let o;
    for (const f of this._def.checks)
      f.kind === "min" ? i.data.getTime() < f.value && (o = this._getOrReturnCtx(i, o), L(o, {
        code: Z.too_small,
        message: f.message,
        inclusive: !0,
        exact: !1,
        minimum: f.value,
        type: "date"
      }), r.dirty()) : f.kind === "max" ? i.data.getTime() > f.value && (o = this._getOrReturnCtx(i, o), L(o, {
        code: Z.too_big,
        message: f.message,
        inclusive: !0,
        exact: !1,
        maximum: f.value,
        type: "date"
      }), r.dirty()) : je.assertNever(f);
    return {
      status: r.value,
      value: new Date(i.data.getTime())
    };
  }
  _addCheck(i) {
    return new Yu({
      ...this._def,
      checks: [...this._def.checks, i]
    });
  }
  min(i, c) {
    return this._addCheck({
      kind: "min",
      value: i.getTime(),
      message: te.toString(c)
    });
  }
  max(i, c) {
    return this._addCheck({
      kind: "max",
      value: i.getTime(),
      message: te.toString(c)
    });
  }
  get minDate() {
    let i = null;
    for (const c of this._def.checks)
      c.kind === "min" && (i === null || c.value > i) && (i = c.value);
    return i != null ? new Date(i) : null;
  }
  get maxDate() {
    let i = null;
    for (const c of this._def.checks)
      c.kind === "max" && (i === null || c.value < i) && (i = c.value);
    return i != null ? new Date(i) : null;
  }
}
Yu.create = (s) => new Yu({
  checks: [],
  coerce: s?.coerce || !1,
  typeName: oe.ZodDate,
  ...ye(s)
});
class Hg extends ze {
  _parse(i) {
    if (this._getType(i) !== J.symbol) {
      const r = this._getOrReturnCtx(i);
      return L(r, {
        code: Z.invalid_type,
        expected: J.symbol,
        received: r.parsedType
      }), re;
    }
    return rn(i.data);
  }
}
Hg.create = (s) => new Hg({
  typeName: oe.ZodSymbol,
  ...ye(s)
});
class Vo extends ze {
  _parse(i) {
    if (this._getType(i) !== J.undefined) {
      const r = this._getOrReturnCtx(i);
      return L(r, {
        code: Z.invalid_type,
        expected: J.undefined,
        received: r.parsedType
      }), re;
    }
    return rn(i.data);
  }
}
Vo.create = (s) => new Vo({
  typeName: oe.ZodUndefined,
  ...ye(s)
});
class Xo extends ze {
  _parse(i) {
    if (this._getType(i) !== J.null) {
      const r = this._getOrReturnCtx(i);
      return L(r, {
        code: Z.invalid_type,
        expected: J.null,
        received: r.parsedType
      }), re;
    }
    return rn(i.data);
  }
}
Xo.create = (s) => new Xo({
  typeName: oe.ZodNull,
  ...ye(s)
});
class Bg extends ze {
  constructor() {
    super(...arguments), this._any = !0;
  }
  _parse(i) {
    return rn(i.data);
  }
}
Bg.create = (s) => new Bg({
  typeName: oe.ZodAny,
  ...ye(s)
});
class Yg extends ze {
  constructor() {
    super(...arguments), this._unknown = !0;
  }
  _parse(i) {
    return rn(i.data);
  }
}
Yg.create = (s) => new Yg({
  typeName: oe.ZodUnknown,
  ...ye(s)
});
class Ra extends ze {
  _parse(i) {
    const c = this._getOrReturnCtx(i);
    return L(c, {
      code: Z.invalid_type,
      expected: J.never,
      received: c.parsedType
    }), re;
  }
}
Ra.create = (s) => new Ra({
  typeName: oe.ZodNever,
  ...ye(s)
});
class Zg extends ze {
  _parse(i) {
    if (this._getType(i) !== J.undefined) {
      const r = this._getOrReturnCtx(i);
      return L(r, {
        code: Z.invalid_type,
        expected: J.void,
        received: r.parsedType
      }), re;
    }
    return rn(i.data);
  }
}
Zg.create = (s) => new Zg({
  typeName: oe.ZodVoid,
  ...ye(s)
});
class Nn extends ze {
  _parse(i) {
    const { ctx: c, status: r } = this._processInputParams(i), o = this._def;
    if (c.parsedType !== J.array)
      return L(c, {
        code: Z.invalid_type,
        expected: J.array,
        received: c.parsedType
      }), re;
    if (o.exactLength !== null) {
      const h = c.data.length > o.exactLength.value, m = c.data.length < o.exactLength.value;
      (h || m) && (L(c, {
        code: h ? Z.too_big : Z.too_small,
        minimum: m ? o.exactLength.value : void 0,
        maximum: h ? o.exactLength.value : void 0,
        type: "array",
        inclusive: !0,
        exact: !0,
        message: o.exactLength.message
      }), r.dirty());
    }
    if (o.minLength !== null && c.data.length < o.minLength.value && (L(c, {
      code: Z.too_small,
      minimum: o.minLength.value,
      type: "array",
      inclusive: !0,
      exact: !1,
      message: o.minLength.message
    }), r.dirty()), o.maxLength !== null && c.data.length > o.maxLength.value && (L(c, {
      code: Z.too_big,
      maximum: o.maxLength.value,
      type: "array",
      inclusive: !0,
      exact: !1,
      message: o.maxLength.message
    }), r.dirty()), c.common.async)
      return Promise.all([...c.data].map((h, m) => o.type._parseAsync(new Cn(c, h, c.path, m)))).then((h) => Mt.mergeArray(r, h));
    const f = [...c.data].map((h, m) => o.type._parseSync(new Cn(c, h, c.path, m)));
    return Mt.mergeArray(r, f);
  }
  get element() {
    return this._def.type;
  }
  min(i, c) {
    return new Nn({
      ...this._def,
      minLength: { value: i, message: te.toString(c) }
    });
  }
  max(i, c) {
    return new Nn({
      ...this._def,
      maxLength: { value: i, message: te.toString(c) }
    });
  }
  length(i, c) {
    return new Nn({
      ...this._def,
      exactLength: { value: i, message: te.toString(c) }
    });
  }
  nonempty(i) {
    return this.min(1, i);
  }
}
Nn.create = (s, i) => new Nn({
  type: s,
  minLength: null,
  maxLength: null,
  exactLength: null,
  typeName: oe.ZodArray,
  ...ye(i)
});
function tl(s) {
  if (s instanceof st) {
    const i = {};
    for (const c in s.shape) {
      const r = s.shape[c];
      i[c] = Wn.create(tl(r));
    }
    return new st({
      ...s._def,
      shape: () => i
    });
  } else return s instanceof Nn ? new Nn({
    ...s._def,
    type: tl(s.element)
  }) : s instanceof Wn ? Wn.create(tl(s.unwrap())) : s instanceof ci ? ci.create(tl(s.unwrap())) : s instanceof li ? li.create(s.items.map((i) => tl(i))) : s;
}
class st extends ze {
  constructor() {
    super(...arguments), this._cached = null, this.nonstrict = this.passthrough, this.augment = this.extend;
  }
  _getCached() {
    if (this._cached !== null)
      return this._cached;
    const i = this._def.shape(), c = je.objectKeys(i);
    return this._cached = { shape: i, keys: c }, this._cached;
  }
  _parse(i) {
    if (this._getType(i) !== J.object) {
      const y = this._getOrReturnCtx(i);
      return L(y, {
        code: Z.invalid_type,
        expected: J.object,
        received: y.parsedType
      }), re;
    }
    const { status: r, ctx: o } = this._processInputParams(i), { shape: f, keys: h } = this._getCached(), m = [];
    if (!(this._def.catchall instanceof Ra && this._def.unknownKeys === "strip"))
      for (const y in o.data)
        h.includes(y) || m.push(y);
    const b = [];
    for (const y of h) {
      const T = f[y], v = o.data[y];
      b.push({
        key: { status: "valid", value: y },
        value: T._parse(new Cn(o, v, o.path, y)),
        alwaysSet: y in o.data
      });
    }
    if (this._def.catchall instanceof Ra) {
      const y = this._def.unknownKeys;
      if (y === "passthrough")
        for (const T of m)
          b.push({
            key: { status: "valid", value: T },
            value: { status: "valid", value: o.data[T] }
          });
      else if (y === "strict")
        m.length > 0 && (L(o, {
          code: Z.unrecognized_keys,
          keys: m
        }), r.dirty());
      else if (y !== "strip") throw new Error("Internal ZodObject error: invalid unknownKeys value.");
    } else {
      const y = this._def.catchall;
      for (const T of m) {
        const v = o.data[T];
        b.push({
          key: { status: "valid", value: T },
          value: y._parse(
            new Cn(o, v, o.path, T)
            //, ctx.child(key), value, getParsedType(value)
          ),
          alwaysSet: T in o.data
        });
      }
    }
    return o.common.async ? Promise.resolve().then(async () => {
      const y = [];
      for (const T of b) {
        const v = await T.key, S = await T.value;
        y.push({
          key: v,
          value: S,
          alwaysSet: T.alwaysSet
        });
      }
      return y;
    }).then((y) => Mt.mergeObjectSync(r, y)) : Mt.mergeObjectSync(r, b);
  }
  get shape() {
    return this._def.shape();
  }
  strict(i) {
    return te.errToObj, new st({
      ...this._def,
      unknownKeys: "strict",
      ...i !== void 0 ? {
        errorMap: (c, r) => {
          const o = this._def.errorMap?.(c, r).message ?? r.defaultError;
          return c.code === "unrecognized_keys" ? {
            message: te.errToObj(i).message ?? o
          } : {
            message: o
          };
        }
      } : {}
    });
  }
  strip() {
    return new st({
      ...this._def,
      unknownKeys: "strip"
    });
  }
  passthrough() {
    return new st({
      ...this._def,
      unknownKeys: "passthrough"
    });
  }
  // const AugmentFactory =
  //   <Def extends ZodObjectDef>(def: Def) =>
  //   <Augmentation extends ZodRawShape>(
  //     augmentation: Augmentation
  //   ): ZodObject<
  //     extendShape<ReturnType<Def["shape"]>, Augmentation>,
  //     Def["unknownKeys"],
  //     Def["catchall"]
  //   > => {
  //     return new ZodObject({
  //       ...def,
  //       shape: () => ({
  //         ...def.shape(),
  //         ...augmentation,
  //       }),
  //     }) as any;
  //   };
  extend(i) {
    return new st({
      ...this._def,
      shape: () => ({
        ...this._def.shape(),
        ...i
      })
    });
  }
  /**
   * Prior to zod@1.0.12 there was a bug in the
   * inferred type of merged objects. Please
   * upgrade if you are experiencing issues.
   */
  merge(i) {
    return new st({
      unknownKeys: i._def.unknownKeys,
      catchall: i._def.catchall,
      shape: () => ({
        ...this._def.shape(),
        ...i._def.shape()
      }),
      typeName: oe.ZodObject
    });
  }
  // merge<
  //   Incoming extends AnyZodObject,
  //   Augmentation extends Incoming["shape"],
  //   NewOutput extends {
  //     [k in keyof Augmentation | keyof Output]: k extends keyof Augmentation
  //       ? Augmentation[k]["_output"]
  //       : k extends keyof Output
  //       ? Output[k]
  //       : never;
  //   },
  //   NewInput extends {
  //     [k in keyof Augmentation | keyof Input]: k extends keyof Augmentation
  //       ? Augmentation[k]["_input"]
  //       : k extends keyof Input
  //       ? Input[k]
  //       : never;
  //   }
  // >(
  //   merging: Incoming
  // ): ZodObject<
  //   extendShape<T, ReturnType<Incoming["_def"]["shape"]>>,
  //   Incoming["_def"]["unknownKeys"],
  //   Incoming["_def"]["catchall"],
  //   NewOutput,
  //   NewInput
  // > {
  //   const merged: any = new ZodObject({
  //     unknownKeys: merging._def.unknownKeys,
  //     catchall: merging._def.catchall,
  //     shape: () =>
  //       objectUtil.mergeShapes(this._def.shape(), merging._def.shape()),
  //     typeName: ZodFirstPartyTypeKind.ZodObject,
  //   }) as any;
  //   return merged;
  // }
  setKey(i, c) {
    return this.augment({ [i]: c });
  }
  // merge<Incoming extends AnyZodObject>(
  //   merging: Incoming
  // ): //ZodObject<T & Incoming["_shape"], UnknownKeys, Catchall> = (merging) => {
  // ZodObject<
  //   extendShape<T, ReturnType<Incoming["_def"]["shape"]>>,
  //   Incoming["_def"]["unknownKeys"],
  //   Incoming["_def"]["catchall"]
  // > {
  //   // const mergedShape = objectUtil.mergeShapes(
  //   //   this._def.shape(),
  //   //   merging._def.shape()
  //   // );
  //   const merged: any = new ZodObject({
  //     unknownKeys: merging._def.unknownKeys,
  //     catchall: merging._def.catchall,
  //     shape: () =>
  //       objectUtil.mergeShapes(this._def.shape(), merging._def.shape()),
  //     typeName: ZodFirstPartyTypeKind.ZodObject,
  //   }) as any;
  //   return merged;
  // }
  catchall(i) {
    return new st({
      ...this._def,
      catchall: i
    });
  }
  pick(i) {
    const c = {};
    for (const r of je.objectKeys(i))
      i[r] && this.shape[r] && (c[r] = this.shape[r]);
    return new st({
      ...this._def,
      shape: () => c
    });
  }
  omit(i) {
    const c = {};
    for (const r of je.objectKeys(this.shape))
      i[r] || (c[r] = this.shape[r]);
    return new st({
      ...this._def,
      shape: () => c
    });
  }
  /**
   * @deprecated
   */
  deepPartial() {
    return tl(this);
  }
  partial(i) {
    const c = {};
    for (const r of je.objectKeys(this.shape)) {
      const o = this.shape[r];
      i && !i[r] ? c[r] = o : c[r] = o.optional();
    }
    return new st({
      ...this._def,
      shape: () => c
    });
  }
  required(i) {
    const c = {};
    for (const r of je.objectKeys(this.shape))
      if (i && !i[r])
        c[r] = this.shape[r];
      else {
        let f = this.shape[r];
        for (; f instanceof Wn; )
          f = f._def.innerType;
        c[r] = f;
      }
    return new st({
      ...this._def,
      shape: () => c
    });
  }
  keyof() {
    return uv(je.objectKeys(this.shape));
  }
}
st.create = (s, i) => new st({
  shape: () => s,
  unknownKeys: "strip",
  catchall: Ra.create(),
  typeName: oe.ZodObject,
  ...ye(i)
});
st.strictCreate = (s, i) => new st({
  shape: () => s,
  unknownKeys: "strict",
  catchall: Ra.create(),
  typeName: oe.ZodObject,
  ...ye(i)
});
st.lazycreate = (s, i) => new st({
  shape: s,
  unknownKeys: "strip",
  catchall: Ra.create(),
  typeName: oe.ZodObject,
  ...ye(i)
});
class Zu extends ze {
  _parse(i) {
    const { ctx: c } = this._processInputParams(i), r = this._def.options;
    function o(f) {
      for (const m of f)
        if (m.result.status === "valid")
          return m.result;
      for (const m of f)
        if (m.result.status === "dirty")
          return c.common.issues.push(...m.ctx.common.issues), m.result;
      const h = f.map((m) => new Pn(m.ctx.common.issues));
      return L(c, {
        code: Z.invalid_union,
        unionErrors: h
      }), re;
    }
    if (c.common.async)
      return Promise.all(r.map(async (f) => {
        const h = {
          ...c,
          common: {
            ...c.common,
            issues: []
          },
          parent: null
        };
        return {
          result: await f._parseAsync({
            data: c.data,
            path: c.path,
            parent: h
          }),
          ctx: h
        };
      })).then(o);
    {
      let f;
      const h = [];
      for (const b of r) {
        const y = {
          ...c,
          common: {
            ...c.common,
            issues: []
          },
          parent: null
        }, T = b._parseSync({
          data: c.data,
          path: c.path,
          parent: y
        });
        if (T.status === "valid")
          return T;
        T.status === "dirty" && !f && (f = { result: T, ctx: y }), y.common.issues.length && h.push(y.common.issues);
      }
      if (f)
        return c.common.issues.push(...f.ctx.common.issues), f.result;
      const m = h.map((b) => new Pn(b));
      return L(c, {
        code: Z.invalid_union,
        unionErrors: m
      }), re;
    }
  }
  get options() {
    return this._def.options;
  }
}
Zu.create = (s, i) => new Zu({
  options: s,
  typeName: oe.ZodUnion,
  ...ye(i)
});
const $n = (s) => s instanceof Go ? $n(s.schema) : s instanceof ui ? $n(s.innerType()) : s instanceof Lu ? [s.value] : s instanceof si ? s.options : s instanceof Qo ? je.objectValues(s.enum) : s instanceof Qu ? $n(s._def.innerType) : s instanceof Vo ? [void 0] : s instanceof Xo ? [null] : s instanceof Wn ? [void 0, ...$n(s.unwrap())] : s instanceof ci ? [null, ...$n(s.unwrap())] : s instanceof cv || s instanceof $u ? $n(s.unwrap()) : s instanceof Ku ? $n(s._def.innerType) : [];
class Po extends ze {
  _parse(i) {
    const { ctx: c } = this._processInputParams(i);
    if (c.parsedType !== J.object)
      return L(c, {
        code: Z.invalid_type,
        expected: J.object,
        received: c.parsedType
      }), re;
    const r = this.discriminator, o = c.data[r], f = this.optionsMap.get(o);
    return f ? c.common.async ? f._parseAsync({
      data: c.data,
      path: c.path,
      parent: c
    }) : f._parseSync({
      data: c.data,
      path: c.path,
      parent: c
    }) : (L(c, {
      code: Z.invalid_union_discriminator,
      options: Array.from(this.optionsMap.keys()),
      path: [r]
    }), re);
  }
  get discriminator() {
    return this._def.discriminator;
  }
  get options() {
    return this._def.options;
  }
  get optionsMap() {
    return this._def.optionsMap;
  }
  /**
   * The constructor of the discriminated union schema. Its behaviour is very similar to that of the normal z.union() constructor.
   * However, it only allows a union of objects, all of which need to share a discriminator property. This property must
   * have a different value for each object in the union.
   * @param discriminator the name of the discriminator property
   * @param types an array of object schemas
   * @param params
   */
  static create(i, c, r) {
    const o = /* @__PURE__ */ new Map();
    for (const f of c) {
      const h = $n(f.shape[i]);
      if (!h.length)
        throw new Error(\`A discriminator value for key \\\`\${i}\\\` could not be extracted from all schema options\`);
      for (const m of h) {
        if (o.has(m))
          throw new Error(\`Discriminator property \${String(i)} has duplicate value \${String(m)}\`);
        o.set(m, f);
      }
    }
    return new Po({
      typeName: oe.ZodDiscriminatedUnion,
      discriminator: i,
      options: c,
      optionsMap: o,
      ...ye(r)
    });
  }
}
function Lo(s, i) {
  const c = Ca(s), r = Ca(i);
  if (s === i)
    return { valid: !0, data: s };
  if (c === J.object && r === J.object) {
    const o = je.objectKeys(i), f = je.objectKeys(s).filter((m) => o.indexOf(m) !== -1), h = { ...s, ...i };
    for (const m of f) {
      const b = Lo(s[m], i[m]);
      if (!b.valid)
        return { valid: !1 };
      h[m] = b.data;
    }
    return { valid: !0, data: h };
  } else if (c === J.array && r === J.array) {
    if (s.length !== i.length)
      return { valid: !1 };
    const o = [];
    for (let f = 0; f < s.length; f++) {
      const h = s[f], m = i[f], b = Lo(h, m);
      if (!b.valid)
        return { valid: !1 };
      o.push(b.data);
    }
    return { valid: !0, data: o };
  } else return c === J.date && r === J.date && +s == +i ? { valid: !0, data: s } : { valid: !1 };
}
class Vu extends ze {
  _parse(i) {
    const { status: c, ctx: r } = this._processInputParams(i), o = (f, h) => {
      if (wg(f) || wg(h))
        return re;
      const m = Lo(f.value, h.value);
      return m.valid ? ((qg(f) || qg(h)) && c.dirty(), { status: c.value, value: m.data }) : (L(r, {
        code: Z.invalid_intersection_types
      }), re);
    };
    return r.common.async ? Promise.all([
      this._def.left._parseAsync({
        data: r.data,
        path: r.path,
        parent: r
      }),
      this._def.right._parseAsync({
        data: r.data,
        path: r.path,
        parent: r
      })
    ]).then(([f, h]) => o(f, h)) : o(this._def.left._parseSync({
      data: r.data,
      path: r.path,
      parent: r
    }), this._def.right._parseSync({
      data: r.data,
      path: r.path,
      parent: r
    }));
  }
}
Vu.create = (s, i, c) => new Vu({
  left: s,
  right: i,
  typeName: oe.ZodIntersection,
  ...ye(c)
});
class li extends ze {
  _parse(i) {
    const { status: c, ctx: r } = this._processInputParams(i);
    if (r.parsedType !== J.array)
      return L(r, {
        code: Z.invalid_type,
        expected: J.array,
        received: r.parsedType
      }), re;
    if (r.data.length < this._def.items.length)
      return L(r, {
        code: Z.too_small,
        minimum: this._def.items.length,
        inclusive: !0,
        exact: !1,
        type: "array"
      }), re;
    !this._def.rest && r.data.length > this._def.items.length && (L(r, {
      code: Z.too_big,
      maximum: this._def.items.length,
      inclusive: !0,
      exact: !1,
      type: "array"
    }), c.dirty());
    const f = [...r.data].map((h, m) => {
      const b = this._def.items[m] || this._def.rest;
      return b ? b._parse(new Cn(r, h, r.path, m)) : null;
    }).filter((h) => !!h);
    return r.common.async ? Promise.all(f).then((h) => Mt.mergeArray(c, h)) : Mt.mergeArray(c, f);
  }
  get items() {
    return this._def.items;
  }
  rest(i) {
    return new li({
      ...this._def,
      rest: i
    });
  }
}
li.create = (s, i) => {
  if (!Array.isArray(s))
    throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
  return new li({
    items: s,
    typeName: oe.ZodTuple,
    rest: null,
    ...ye(i)
  });
};
class Xu extends ze {
  get keySchema() {
    return this._def.keyType;
  }
  get valueSchema() {
    return this._def.valueType;
  }
  _parse(i) {
    const { status: c, ctx: r } = this._processInputParams(i);
    if (r.parsedType !== J.object)
      return L(r, {
        code: Z.invalid_type,
        expected: J.object,
        received: r.parsedType
      }), re;
    const o = [], f = this._def.keyType, h = this._def.valueType;
    for (const m in r.data)
      o.push({
        key: f._parse(new Cn(r, m, r.path, m)),
        value: h._parse(new Cn(r, r.data[m], r.path, m)),
        alwaysSet: m in r.data
      });
    return r.common.async ? Mt.mergeObjectAsync(c, o) : Mt.mergeObjectSync(c, o);
  }
  get element() {
    return this._def.valueType;
  }
  static create(i, c, r) {
    return c instanceof ze ? new Xu({
      keyType: i,
      valueType: c,
      typeName: oe.ZodRecord,
      ...ye(r)
    }) : new Xu({
      keyType: Fn.create(),
      valueType: i,
      typeName: oe.ZodRecord,
      ...ye(c)
    });
  }
}
class Vg extends ze {
  get keySchema() {
    return this._def.keyType;
  }
  get valueSchema() {
    return this._def.valueType;
  }
  _parse(i) {
    const { status: c, ctx: r } = this._processInputParams(i);
    if (r.parsedType !== J.map)
      return L(r, {
        code: Z.invalid_type,
        expected: J.map,
        received: r.parsedType
      }), re;
    const o = this._def.keyType, f = this._def.valueType, h = [...r.data.entries()].map(([m, b], y) => ({
      key: o._parse(new Cn(r, m, r.path, [y, "key"])),
      value: f._parse(new Cn(r, b, r.path, [y, "value"]))
    }));
    if (r.common.async) {
      const m = /* @__PURE__ */ new Map();
      return Promise.resolve().then(async () => {
        for (const b of h) {
          const y = await b.key, T = await b.value;
          if (y.status === "aborted" || T.status === "aborted")
            return re;
          (y.status === "dirty" || T.status === "dirty") && c.dirty(), m.set(y.value, T.value);
        }
        return { status: c.value, value: m };
      });
    } else {
      const m = /* @__PURE__ */ new Map();
      for (const b of h) {
        const y = b.key, T = b.value;
        if (y.status === "aborted" || T.status === "aborted")
          return re;
        (y.status === "dirty" || T.status === "dirty") && c.dirty(), m.set(y.value, T.value);
      }
      return { status: c.value, value: m };
    }
  }
}
Vg.create = (s, i, c) => new Vg({
  valueType: i,
  keyType: s,
  typeName: oe.ZodMap,
  ...ye(c)
});
class ls extends ze {
  _parse(i) {
    const { status: c, ctx: r } = this._processInputParams(i);
    if (r.parsedType !== J.set)
      return L(r, {
        code: Z.invalid_type,
        expected: J.set,
        received: r.parsedType
      }), re;
    const o = this._def;
    o.minSize !== null && r.data.size < o.minSize.value && (L(r, {
      code: Z.too_small,
      minimum: o.minSize.value,
      type: "set",
      inclusive: !0,
      exact: !1,
      message: o.minSize.message
    }), c.dirty()), o.maxSize !== null && r.data.size > o.maxSize.value && (L(r, {
      code: Z.too_big,
      maximum: o.maxSize.value,
      type: "set",
      inclusive: !0,
      exact: !1,
      message: o.maxSize.message
    }), c.dirty());
    const f = this._def.valueType;
    function h(b) {
      const y = /* @__PURE__ */ new Set();
      for (const T of b) {
        if (T.status === "aborted")
          return re;
        T.status === "dirty" && c.dirty(), y.add(T.value);
      }
      return { status: c.value, value: y };
    }
    const m = [...r.data.values()].map((b, y) => f._parse(new Cn(r, b, r.path, y)));
    return r.common.async ? Promise.all(m).then((b) => h(b)) : h(m);
  }
  min(i, c) {
    return new ls({
      ...this._def,
      minSize: { value: i, message: te.toString(c) }
    });
  }
  max(i, c) {
    return new ls({
      ...this._def,
      maxSize: { value: i, message: te.toString(c) }
    });
  }
  size(i, c) {
    return this.min(i, c).max(i, c);
  }
  nonempty(i) {
    return this.min(1, i);
  }
}
ls.create = (s, i) => new ls({
  valueType: s,
  minSize: null,
  maxSize: null,
  typeName: oe.ZodSet,
  ...ye(i)
});
class Go extends ze {
  get schema() {
    return this._def.getter();
  }
  _parse(i) {
    const { ctx: c } = this._processInputParams(i);
    return this._def.getter()._parse({ data: c.data, path: c.path, parent: c });
  }
}
Go.create = (s, i) => new Go({
  getter: s,
  typeName: oe.ZodLazy,
  ...ye(i)
});
class Lu extends ze {
  _parse(i) {
    if (i.data !== this._def.value) {
      const c = this._getOrReturnCtx(i);
      return L(c, {
        received: c.data,
        code: Z.invalid_literal,
        expected: this._def.value
      }), re;
    }
    return { status: "valid", value: i.data };
  }
  get value() {
    return this._def.value;
  }
}
Lu.create = (s, i) => new Lu({
  value: s,
  typeName: oe.ZodLiteral,
  ...ye(i)
});
function uv(s, i) {
  return new si({
    values: s,
    typeName: oe.ZodEnum,
    ...ye(i)
  });
}
class si extends ze {
  _parse(i) {
    if (typeof i.data != "string") {
      const c = this._getOrReturnCtx(i), r = this._def.values;
      return L(c, {
        expected: je.joinValues(r),
        received: c.parsedType,
        code: Z.invalid_type
      }), re;
    }
    if (this._cache || (this._cache = new Set(this._def.values)), !this._cache.has(i.data)) {
      const c = this._getOrReturnCtx(i), r = this._def.values;
      return L(c, {
        received: c.data,
        code: Z.invalid_enum_value,
        options: r
      }), re;
    }
    return rn(i.data);
  }
  get options() {
    return this._def.values;
  }
  get enum() {
    const i = {};
    for (const c of this._def.values)
      i[c] = c;
    return i;
  }
  get Values() {
    const i = {};
    for (const c of this._def.values)
      i[c] = c;
    return i;
  }
  get Enum() {
    const i = {};
    for (const c of this._def.values)
      i[c] = c;
    return i;
  }
  extract(i, c = this._def) {
    return si.create(i, {
      ...this._def,
      ...c
    });
  }
  exclude(i, c = this._def) {
    return si.create(this.options.filter((r) => !i.includes(r)), {
      ...this._def,
      ...c
    });
  }
}
si.create = uv;
class Qo extends ze {
  _parse(i) {
    const c = je.getValidEnumValues(this._def.values), r = this._getOrReturnCtx(i);
    if (r.parsedType !== J.string && r.parsedType !== J.number) {
      const o = je.objectValues(c);
      return L(r, {
        expected: je.joinValues(o),
        received: r.parsedType,
        code: Z.invalid_type
      }), re;
    }
    if (this._cache || (this._cache = new Set(je.getValidEnumValues(this._def.values))), !this._cache.has(i.data)) {
      const o = je.objectValues(c);
      return L(r, {
        received: r.data,
        code: Z.invalid_enum_value,
        options: o
      }), re;
    }
    return rn(i.data);
  }
  get enum() {
    return this._def.values;
  }
}
Qo.create = (s, i) => new Qo({
  values: s,
  typeName: oe.ZodNativeEnum,
  ...ye(i)
});
class Gu extends ze {
  unwrap() {
    return this._def.type;
  }
  _parse(i) {
    const { ctx: c } = this._processInputParams(i);
    if (c.parsedType !== J.promise && c.common.async === !1)
      return L(c, {
        code: Z.invalid_type,
        expected: J.promise,
        received: c.parsedType
      }), re;
    const r = c.parsedType === J.promise ? c.data : Promise.resolve(c.data);
    return rn(r.then((o) => this._def.type.parseAsync(o, {
      path: c.path,
      errorMap: c.common.contextualErrorMap
    })));
  }
}
Gu.create = (s, i) => new Gu({
  type: s,
  typeName: oe.ZodPromise,
  ...ye(i)
});
class ui extends ze {
  innerType() {
    return this._def.schema;
  }
  sourceType() {
    return this._def.schema._def.typeName === oe.ZodEffects ? this._def.schema.sourceType() : this._def.schema;
  }
  _parse(i) {
    const { status: c, ctx: r } = this._processInputParams(i), o = this._def.effect || null, f = {
      addIssue: (h) => {
        L(r, h), h.fatal ? c.abort() : c.dirty();
      },
      get path() {
        return r.path;
      }
    };
    if (f.addIssue = f.addIssue.bind(f), o.type === "preprocess") {
      const h = o.transform(r.data, f);
      if (r.common.async)
        return Promise.resolve(h).then(async (m) => {
          if (c.value === "aborted")
            return re;
          const b = await this._def.schema._parseAsync({
            data: m,
            path: r.path,
            parent: r
          });
          return b.status === "aborted" ? re : b.status === "dirty" || c.value === "dirty" ? ts(b.value) : b;
        });
      {
        if (c.value === "aborted")
          return re;
        const m = this._def.schema._parseSync({
          data: h,
          path: r.path,
          parent: r
        });
        return m.status === "aborted" ? re : m.status === "dirty" || c.value === "dirty" ? ts(m.value) : m;
      }
    }
    if (o.type === "refinement") {
      const h = (m) => {
        const b = o.refinement(m, f);
        if (r.common.async)
          return Promise.resolve(b);
        if (b instanceof Promise)
          throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
        return m;
      };
      if (r.common.async === !1) {
        const m = this._def.schema._parseSync({
          data: r.data,
          path: r.path,
          parent: r
        });
        return m.status === "aborted" ? re : (m.status === "dirty" && c.dirty(), h(m.value), { status: c.value, value: m.value });
      } else
        return this._def.schema._parseAsync({ data: r.data, path: r.path, parent: r }).then((m) => m.status === "aborted" ? re : (m.status === "dirty" && c.dirty(), h(m.value).then(() => ({ status: c.value, value: m.value }))));
    }
    if (o.type === "transform")
      if (r.common.async === !1) {
        const h = this._def.schema._parseSync({
          data: r.data,
          path: r.path,
          parent: r
        });
        if (!al(h))
          return re;
        const m = o.transform(h.value, f);
        if (m instanceof Promise)
          throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");
        return { status: c.value, value: m };
      } else
        return this._def.schema._parseAsync({ data: r.data, path: r.path, parent: r }).then((h) => al(h) ? Promise.resolve(o.transform(h.value, f)).then((m) => ({
          status: c.value,
          value: m
        })) : re);
    je.assertNever(o);
  }
}
ui.create = (s, i, c) => new ui({
  schema: s,
  typeName: oe.ZodEffects,
  effect: i,
  ...ye(c)
});
ui.createWithPreprocess = (s, i, c) => new ui({
  schema: i,
  effect: { type: "preprocess", transform: s },
  typeName: oe.ZodEffects,
  ...ye(c)
});
class Wn extends ze {
  _parse(i) {
    return this._getType(i) === J.undefined ? rn(void 0) : this._def.innerType._parse(i);
  }
  unwrap() {
    return this._def.innerType;
  }
}
Wn.create = (s, i) => new Wn({
  innerType: s,
  typeName: oe.ZodOptional,
  ...ye(i)
});
class ci extends ze {
  _parse(i) {
    return this._getType(i) === J.null ? rn(null) : this._def.innerType._parse(i);
  }
  unwrap() {
    return this._def.innerType;
  }
}
ci.create = (s, i) => new ci({
  innerType: s,
  typeName: oe.ZodNullable,
  ...ye(i)
});
class Qu extends ze {
  _parse(i) {
    const { ctx: c } = this._processInputParams(i);
    let r = c.data;
    return c.parsedType === J.undefined && (r = this._def.defaultValue()), this._def.innerType._parse({
      data: r,
      path: c.path,
      parent: c
    });
  }
  removeDefault() {
    return this._def.innerType;
  }
}
Qu.create = (s, i) => new Qu({
  innerType: s,
  typeName: oe.ZodDefault,
  defaultValue: typeof i.default == "function" ? i.default : () => i.default,
  ...ye(i)
});
class Ku extends ze {
  _parse(i) {
    const { ctx: c } = this._processInputParams(i), r = {
      ...c,
      common: {
        ...c.common,
        issues: []
      }
    }, o = this._def.innerType._parse({
      data: r.data,
      path: r.path,
      parent: {
        ...r
      }
    });
    return Bu(o) ? o.then((f) => ({
      status: "valid",
      value: f.status === "valid" ? f.value : this._def.catchValue({
        get error() {
          return new Pn(r.common.issues);
        },
        input: r.data
      })
    })) : {
      status: "valid",
      value: o.status === "valid" ? o.value : this._def.catchValue({
        get error() {
          return new Pn(r.common.issues);
        },
        input: r.data
      })
    };
  }
  removeCatch() {
    return this._def.innerType;
  }
}
Ku.create = (s, i) => new Ku({
  innerType: s,
  typeName: oe.ZodCatch,
  catchValue: typeof i.catch == "function" ? i.catch : () => i.catch,
  ...ye(i)
});
class Xg extends ze {
  _parse(i) {
    if (this._getType(i) !== J.nan) {
      const r = this._getOrReturnCtx(i);
      return L(r, {
        code: Z.invalid_type,
        expected: J.nan,
        received: r.parsedType
      }), re;
    }
    return { status: "valid", value: i.data };
  }
}
Xg.create = (s) => new Xg({
  typeName: oe.ZodNaN,
  ...ye(s)
});
class cv extends ze {
  _parse(i) {
    const { ctx: c } = this._processInputParams(i), r = c.data;
    return this._def.type._parse({
      data: r,
      path: c.path,
      parent: c
    });
  }
  unwrap() {
    return this._def.type;
  }
}
class ef extends ze {
  _parse(i) {
    const { status: c, ctx: r } = this._processInputParams(i);
    if (r.common.async)
      return (async () => {
        const f = await this._def.in._parseAsync({
          data: r.data,
          path: r.path,
          parent: r
        });
        return f.status === "aborted" ? re : f.status === "dirty" ? (c.dirty(), ts(f.value)) : this._def.out._parseAsync({
          data: f.value,
          path: r.path,
          parent: r
        });
      })();
    {
      const o = this._def.in._parseSync({
        data: r.data,
        path: r.path,
        parent: r
      });
      return o.status === "aborted" ? re : o.status === "dirty" ? (c.dirty(), {
        status: "dirty",
        value: o.value
      }) : this._def.out._parseSync({
        data: o.value,
        path: r.path,
        parent: r
      });
    }
  }
  static create(i, c) {
    return new ef({
      in: i,
      out: c,
      typeName: oe.ZodPipeline
    });
  }
}
class $u extends ze {
  _parse(i) {
    const c = this._def.innerType._parse(i), r = (o) => (al(o) && (o.value = Object.freeze(o.value)), o);
    return Bu(c) ? c.then((o) => r(o)) : r(c);
  }
  unwrap() {
    return this._def.innerType;
  }
}
$u.create = (s, i) => new $u({
  innerType: s,
  typeName: oe.ZodReadonly,
  ...ye(i)
});
var oe;
(function(s) {
  s.ZodString = "ZodString", s.ZodNumber = "ZodNumber", s.ZodNaN = "ZodNaN", s.ZodBigInt = "ZodBigInt", s.ZodBoolean = "ZodBoolean", s.ZodDate = "ZodDate", s.ZodSymbol = "ZodSymbol", s.ZodUndefined = "ZodUndefined", s.ZodNull = "ZodNull", s.ZodAny = "ZodAny", s.ZodUnknown = "ZodUnknown", s.ZodNever = "ZodNever", s.ZodVoid = "ZodVoid", s.ZodArray = "ZodArray", s.ZodObject = "ZodObject", s.ZodUnion = "ZodUnion", s.ZodDiscriminatedUnion = "ZodDiscriminatedUnion", s.ZodIntersection = "ZodIntersection", s.ZodTuple = "ZodTuple", s.ZodRecord = "ZodRecord", s.ZodMap = "ZodMap", s.ZodSet = "ZodSet", s.ZodFunction = "ZodFunction", s.ZodLazy = "ZodLazy", s.ZodLiteral = "ZodLiteral", s.ZodEnum = "ZodEnum", s.ZodEffects = "ZodEffects", s.ZodNativeEnum = "ZodNativeEnum", s.ZodOptional = "ZodOptional", s.ZodNullable = "ZodNullable", s.ZodDefault = "ZodDefault", s.ZodCatch = "ZodCatch", s.ZodPromise = "ZodPromise", s.ZodBranded = "ZodBranded", s.ZodPipeline = "ZodPipeline", s.ZodReadonly = "ZodReadonly";
})(oe || (oe = {}));
const Jn = Fn.create, cn = il.create, ss = Zo.create;
Ra.create;
const as = Nn.create, wt = st.create;
Zu.create;
const Ko = Po.create;
Vu.create;
li.create;
const Dt = Xu.create, ii = Lu.create, Ju = si.create;
Gu.create;
Wn.create;
ci.create;
const us = cn().int().nonnegative().finite(), Ho = wt({
  x: cn().finite(),
  y: cn().finite()
}), rv = wt({
  width: cn().positive().finite(),
  height: cn().positive().finite()
}), qu = wt({
  startMs: us,
  endMs: us
}).refine((s) => s.endMs > s.startMs, {
  message: "TimeRange endMs must be strictly greater than startMs"
}), Kp = wt({
  position: Ho,
  size: rv,
  scale: Ho.optional(),
  rotationDeg: cn().finite(),
  flipX: ss(),
  flipY: ss(),
  anchor: Ho
}), $p = wt({
  canvas: rv,
  frameRate: wt({
    numerator: cn().int().positive(),
    denominator: cn().int().positive()
  }),
  language: Jn().min(1),
  titleSafeGuides: ss()
}), Ut = Jn().min(1), At = wt({ id: Ut }), Hu = At.extend({ name: Jn() }), Fu = as(Ut), Jp = Ju(["visual", "interactive", "audio"]), Fp = Hu.extend({
  duration: Ko("mode", [
    wt({ mode: ii("auto") }),
    wt({ mode: ii("fixed"), endMs: us.gt(0) })
  ]),
  background: Ko("kind", [
    wt({ kind: ii("solid"), color: Jn() }),
    wt({ kind: ii("asset"), assetId: Ut, fit: Ju(["fit", "fill", "stretch"]) })
  ]),
  trackOrder: Fu,
  scheduledActionOrder: Fu,
  markers: as(At)
}), Wp = Ko("kind", [
  At.extend({ kind: ii("visual"), trackId: Ut, objectId: Ut, range: qu }),
  At.extend({ kind: ii("interactive"), trackId: Ut, activityId: Ut, range: qu }),
  At.extend({
    kind: ii("audio"),
    trackId: Ut,
    assetId: Ut,
    range: qu,
    settings: wt({
      sourceRange: qu,
      playbackRate: cn().positive().finite(),
      volume: cn().finite(),
      muted: ss(),
      loop: ss(),
      fadeInMs: us,
      fadeOutMs: us
    })
  })
]), Lg = At.extend({ mode: Ju(["sequence", "parallel"]), actionIds: Fu, wait: Ju(["none", "all"]) }), Pp = wt({
  schemaVersion: cn().int().positive(),
  id: Jn().min(1),
  revision: cn().int().nonnegative(),
  name: Jn().min(1).max(120),
  createdAt: Jn().min(1),
  updatedAt: Jn().min(1),
  settings: $p,
  sceneOrder: as(Jn()),
  scenes: Dt(Fp),
  assets: Dt(At),
  artworks: Dt(At),
  poses: Dt(At),
  animations: Dt(At),
  objects: Dt(Hu.extend({ sceneId: Ut, transform: Kp, kind: Ut })),
  tracks: Dt(Hu.extend({ sceneId: Ut, kind: Jp, clipOrder: Fu })),
  clips: Dt(Wp),
  activities: Dt(At),
  actions: Dt(At),
  rules: Dt(Hu.extend({ sceneId: Ut, trigger: wt({ kind: Ut }), then: as(Lg), otherwise: as(Lg) })),
  variables: Dt(At),
  lists: Dt(At),
  timers: Dt(At)
});
function e1(s) {
  const i = [], c = Pp.safeParse(s);
  if (!c.success) {
    for (const o of c.error.issues)
      i.push({
        code: "SCHEMA_ENVELOPE_INVALID",
        severity: "error",
        message: o.message,
        fieldPath: o.path.join(".")
      });
    return i;
  }
  s.schemaVersion > ns && i.push({
    code: "UNSUPPORTED_FUTURE_SCHEMA",
    severity: "error",
    message: \`Schema version \${s.schemaVersion} is newer than supported version \${ns}\`
  });
  for (const o of s.sceneOrder) {
    const f = s.scenes[o];
    if (!f) {
      i.push({
        code: "MISSING_SCENE",
        severity: "error",
        message: \`Scene \${o} in sceneOrder does not exist in scenes map\`,
        entityId: o
      });
      continue;
    }
    f.duration.mode === "fixed" && (!Number.isInteger(f.duration.endMs) || f.duration.endMs <= 0) && i.push({
      code: "INVALID_SCENE_DURATION",
      severity: "error",
      message: \`Scene "\${f.name}" has invalid fixed duration\`,
      entityId: o
    });
    for (const h of f.trackOrder) {
      const m = s.tracks[h];
      if (!m) {
        i.push({
          code: "MISSING_TRACK",
          severity: "error",
          message: \`Track \${h} missing in scene "\${f.name}"\`,
          entityId: h
        });
        continue;
      }
      for (const b of m.clipOrder) {
        const y = s.clips[b];
        if (!y) {
          i.push({
            code: "MISSING_CLIP",
            severity: "error",
            message: \`Clip \${b} missing in track "\${m.name}"\`,
            entityId: b
          });
          continue;
        }
        y.kind !== m.kind && i.push({
          code: "TRACK_CLIP_KIND_MISMATCH",
          severity: "error",
          message: \`Clip \${b} (\${y.kind}) does not match track \${h} (\${m.kind})\`,
          entityId: b
        }), (!Number.isInteger(y.range.startMs) || !Number.isInteger(y.range.endMs) || y.range.endMs <= y.range.startMs) && i.push({
          code: "INVALID_CLIP_RANGE",
          severity: "error",
          message: \`Clip \${b} has invalid range [\${y.range.startMs}, \${y.range.endMs})\`,
          entityId: b
        });
      }
    }
  }
  const r = (o, f) => {
    for (const [h, m] of Object.entries(o))
      m && m.id !== h && i.push({
        code: "ENTITY_KEY_MISMATCH",
        severity: "error",
        message: \`\${f} key \${h} does not match record id \${m.id}\`,
        entityId: h
      });
  };
  return r(s.scenes, "Scene"), r(s.assets, "Asset"), r(s.artworks, "Artwork"), r(s.poses, "Pose"), r(s.animations, "Animation"), r(s.objects, "Object"), r(s.tracks, "Track"), r(s.clips, "Clip"), r(s.activities, "Activity"), r(s.actions, "Action"), r(s.rules, "Rule"), r(s.variables, "Variable"), r(s.lists, "List"), r(s.timers, "Timer"), i;
}
function t1(s) {
  if (!s || typeof s != "object")
    return {
      ok: !1,
      diagnostics: [
        {
          code: "INVALID_PROJECT_JSON",
          severity: "error",
          message: "Project payload is not a valid object"
        }
      ]
    };
  const i = structuredClone(s), c = typeof i.schemaVersion == "number" ? i.schemaVersion : 0;
  if (c > ns)
    return {
      ok: !1,
      diagnostics: [
        {
          code: "UNSUPPORTED_FUTURE_SCHEMA",
          severity: "error",
          message: \`Project schemaVersion \${c} is newer than supported \${ns}\`
        }
      ]
    };
  c < 1 && (i.schemaVersion = 1, i.scenes = i.scenes ?? {}, i.assets = i.assets ?? {}, i.artworks = i.artworks ?? {}, i.poses = i.poses ?? {}, i.animations = i.animations ?? {}, i.objects = i.objects ?? {}, i.tracks = i.tracks ?? {}, i.clips = i.clips ?? {}, i.activities = i.activities ?? {}, i.actions = i.actions ?? {}, i.rules = i.rules ?? {}, i.variables = i.variables ?? {}, i.lists = i.lists ?? {}, i.timers = i.timers ?? {});
  const r = e1(i);
  return r.some((f) => f.severity === "error") ? { ok: !1, diagnostics: r } : {
    ok: !0,
    document: i,
    migratedFrom: c !== ns ? c : void 0,
    diagnostics: r
  };
}
var Ne = Wo();
const n1 = /* @__PURE__ */ dp(Ne);
function a1({ states: s, width: i, height: c, included: r }) {
  const o = Ne.useId();
  let f;
  for (const U of r) {
    const H = s[U];
    H?.highlight?.style === "spotlight" && H.visible && H.inClipLifetime && H.opacity > 0 && H.highlight.priority > (f?.highlight?.priority ?? -1) && (f = H);
  }
  if (!f?.highlight) return null;
  const { transform: h, highlight: m } = f, { x: b, y } = h.position, T = h.size.width, v = h.size.height, S = b + T / 2, O = y + v / 2, M = \`translate(\${f.offsetX} \${f.offsetY}) rotate(\${h.rotationDeg + f.offsetRotationDeg} \${S} \${O}) translate(\${S} \${O}) scale(\${f.squashX} \${f.squashY}) translate(\${-S} \${-O})\`;
  return /* @__PURE__ */ N.jsxs("g", { "data-highlight": "spotlight", pointerEvents: "none", "aria-hidden": "true", children: [
    /* @__PURE__ */ N.jsx("defs", { children: /* @__PURE__ */ N.jsxs("mask", { id: o, maskUnits: "userSpaceOnUse", x: 0, y: 0, width: i, height: c, children: [
      /* @__PURE__ */ N.jsx("rect", { width: i, height: c, fill: "white" }),
      /* @__PURE__ */ N.jsx(
        "rect",
        {
          x: b - m.width,
          y: y - m.width,
          width: T + 2 * m.width,
          height: v + 2 * m.width,
          rx: m.width,
          transform: M,
          fill: "black"
        }
      )
    ] }) }),
    /* @__PURE__ */ N.jsx("rect", { width: i, height: c, fill: m.color, opacity: m.intensity, mask: "url(#" + o + ")" })
  ] });
}
function i1({ effect: s, transform: i }) {
  const c = Ne.useId();
  if (s.style === "spotlight") return null;
  const { x: r, y: o } = i.position, { width: f, height: h } = i.size, m = Math.max(3, s.width), b = { x: r - m, y: o - m, width: f + 2 * m, height: h + 2 * m }, y = /* @__PURE__ */ N.jsx("rect", { ...b, rx: Math.min(m * 2, f / 4, h / 4) });
  return /* @__PURE__ */ N.jsx("g", { "data-highlight": s.style, pointerEvents: "none", "aria-hidden": "true", opacity: s.intensity, stroke: s.color, strokeWidth: s.width, fill: "none", children: s.style === "circle" ? /* @__PURE__ */ N.jsx("ellipse", { cx: r + f / 2, cy: o + h / 2, rx: f / 2 + m, ry: h / 2 + m }) : s.style === "underline" ? /* @__PURE__ */ N.jsx("path", { d: \`M \${r} \${o + h + m} h \${f}\`, strokeLinecap: "round" }) : s.style === "fill" ? /* @__PURE__ */ N.jsx("rect", { ...b, rx: m, stroke: "none", fill: s.color, fillOpacity: 0.38 }) : s.style === "glow" ? /* @__PURE__ */ N.jsxs(N.Fragment, { children: [
    /* @__PURE__ */ N.jsx("defs", { children: /* @__PURE__ */ N.jsx("filter", { id: c, x: "-60%", y: "-60%", width: "220%", height: "220%", children: /* @__PURE__ */ N.jsx("feGaussianBlur", { stdDeviation: m }) }) }),
    /* @__PURE__ */ N.jsx("g", { strokeWidth: s.width * 2, filter: "url(#" + c + ")", children: y }),
    y
  ] }) : s.style === "box" ? /* @__PURE__ */ N.jsx("rect", { ...b }) : y });
}
function l1({
  activity: s,
  run: i,
  region: c,
  submit: r
}) {
  const o = Ne.useRef(null), [f, h] = Ne.useState([]), { position: m, size: b } = c.transform, y = (S) => {
    const O = S.currentTarget.getScreenCTM();
    if (!O || !o.current) return;
    const M = new DOMPoint(S.clientX, S.clientY).matrixTransform(
      O.inverse()
    );
    o.current.push({
      x: Math.max(0, Math.min(b.width, M.x)),
      y: Math.max(0, Math.min(b.height, M.y)),
      timeMs: Math.round(S.timeStamp),
      pressure: S.pressure
    }), h([...o.current]);
  }, { color: T, width: v } = s.config.brush;
  return /* @__PURE__ */ N.jsxs("g", { transform: \`translate(\${m.x} \${m.y})\`, children: [
    [...i.strokes.map((S) => S.points), f].map((S, O) => /* @__PURE__ */ N.jsx(
      "polyline",
      {
        points: S.map((M) => M.x + "," + M.y).join(" "),
        fill: "none",
        stroke: T,
        strokeWidth: v,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        pointerEvents: "none"
      },
      O
    )),
    /* @__PURE__ */ N.jsx(
      "rect",
      {
        width: b.width,
        height: b.height,
        fill: "transparent",
        className: "cs-player__drawing-area",
        onPointerDown: (S) => {
          S.isPrimary && (o.current = [], S.currentTarget.setPointerCapture(S.pointerId), y(S));
        },
        onPointerMove: y,
        onPointerUp: (S) => {
          y(S), o.current?.length && r({ points: o.current }), o.current = null, h([]);
        },
        onPointerCancel: () => {
          o.current = null, h([]);
        }
      }
    )
  ] });
}
const s1 = Ne.createContext(null);
function ov(s) {
  const i = Ne.useContext(s1), [c, r] = Ne.useState();
  return Ne.useEffect(() => {
    if (!s || !i) return;
    let o = !1, f;
    return i.get(s).then((h) => {
      h && !o && (f = URL.createObjectURL(h), r({ id: s, url: f }));
    }).catch(() => r(void 0)), () => {
      o = !0, f && URL.revokeObjectURL(f);
    };
  }, [s, i]), !i && s ? "./assets/" + encodeURIComponent(s) : c && c.id === s ? c.url : void 0;
}
function u1({
  item: s,
  asset: i,
  sceneTime: c,
  playing: r
}) {
  const o = ov(i.source.blobId), f = Ne.useRef(null), [h, m] = Ne.useState(""), [b, y] = Ne.useState(!1), { range: T, settings: v } = s.clip, S = c - T.startMs, O = T.endMs - c, M = v.sourceRange.endMs - v.sourceRange.startMs, U = S * v.playbackRate, H = r && S >= 0 && O > 0 && M > 0 && (v.loop || U < M) && !v.muted && !s.track.audio?.muted, Y = (v.sourceRange.startMs + (v.loop ? U % M : U)) / 1e3, Q = Math.min(
    1,
    Math.max(
      0,
      v.volume * Math.min(
        1,
        v.fadeInMs ? S / v.fadeInMs : 1,
        v.fadeOutMs ? O / v.fadeOutMs : 1
      )
    )
  );
  return Ne.useEffect(() => {
    const j = f.current;
    !j || !b || !H || (j.volume = Q, j.playbackRate = v.playbackRate, (Math.abs(j.currentTime - Y) > 0.12 || j.paused) && (j.currentTime = Math.max(0, Y)));
  }, [b, H, Y, Q, v.playbackRate]), Ne.useEffect(() => {
    const j = f.current;
    if (!j || !b || !H) return;
    let ne = !1;
    return j.play().then(() => {
      ne || m("");
    }).catch(() => {
      ne || m("Audio unavailable: " + i.name);
    }), () => {
      ne = !0, j.pause();
    };
  }, [b, H, i.name, o]), /* @__PURE__ */ N.jsxs(N.Fragment, { children: [
    /* @__PURE__ */ N.jsx(
      "audio",
      {
        ref: f,
        src: o,
        preload: "auto",
        onLoadedData: () => y(!0),
        onEmptied: () => y(!1),
        onError: () => m("Could not load " + i.name)
      }
    ),
    H && h && /* @__PURE__ */ N.jsx("span", { role: "status", children: h })
  ] });
}
const c1 = (s) => s.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), fv = (...s) => s.filter((i, c, r) => !!i && i.trim() !== "" && r.indexOf(i) === c).join(" ").trim();
var r1 = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round"
};
const o1 = Ne.forwardRef(
  ({
    color: s = "currentColor",
    size: i = 24,
    strokeWidth: c = 2,
    absoluteStrokeWidth: r,
    className: o = "",
    children: f,
    iconNode: h,
    ...m
  }, b) => Ne.createElement(
    "svg",
    {
      ref: b,
      ...r1,
      width: i,
      height: i,
      stroke: s,
      strokeWidth: r ? Number(c) * 24 / Number(i) : c,
      className: fv("lucide", o),
      ...m
    },
    [
      ...h.map(([y, T]) => Ne.createElement(y, T)),
      ...Array.isArray(f) ? f : [f]
    ]
  )
);
const rs = (s, i) => {
  const c = Ne.forwardRef(
    ({ className: r, ...o }, f) => Ne.createElement(o1, {
      ref: f,
      iconNode: i,
      className: fv(\`lucide-\${c1(s)}\`, r),
      ...o
    })
  );
  return c.displayName = \`\${s}\`, c;
};
const f1 = [
  ["path", { d: "m8 2 1.88 1.88", key: "fmnt4t" }],
  ["path", { d: "M14.12 3.88 16 2", key: "qol33r" }],
  ["path", { d: "M9 7.13v-1a3.003 3.003 0 1 1 6 0v1", key: "d7y7pr" }],
  [
    "path",
    {
      d: "M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6",
      key: "xs1cw7"
    }
  ],
  ["path", { d: "M12 20v-9", key: "1qisl0" }],
  ["path", { d: "M6.53 9C4.6 8.8 3 7.1 3 5", key: "32zzws" }],
  ["path", { d: "M6 13H2", key: "82j7cp" }],
  ["path", { d: "M3 21c0-2.1 1.7-3.9 3.8-4", key: "4p0ekp" }],
  ["path", { d: "M20.97 5c0 2.1-1.6 3.8-3.5 4", key: "18gb23" }],
  ["path", { d: "M22 13h-4", key: "1jl80f" }],
  ["path", { d: "M17.2 17c2.1.1 3.8 1.9 3.8 4", key: "k3fwyw" }]
], d1 = rs("Bug", f1);
const h1 = [
  ["path", { d: "M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z", key: "131961" }],
  ["path", { d: "M19 10v2a7 7 0 0 1-14 0v-2", key: "1vc78b" }],
  ["line", { x1: "12", x2: "12", y1: "19", y2: "22", key: "x3vr5v" }]
], m1 = rs("Mic", h1);
const g1 = [
  ["rect", { x: "14", y: "4", width: "4", height: "16", rx: "1", key: "zuxfzm" }],
  ["rect", { x: "6", y: "4", width: "4", height: "16", rx: "1", key: "1okwgv" }]
], v1 = rs("Pause", g1);
const y1 = [["polygon", { points: "6 3 20 12 6 21 6 3", key: "1oa8hb" }]], p1 = rs("Play", y1);
const b1 = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
], Gg = rs("RotateCcw", b1), _1 = 12, S1 = 1e3;
function x1(s, i) {
  if (!s)
    return { ok: !1, code: "unavailable", message: \`Activity run not initialized for built-in key \${i}\` };
  switch (i) {
    case "attempts":
      return { ok: !0, value: s.attempts };
    case "correctCount":
      return { ok: !0, value: s.correctCount };
    case "incorrectCount":
      return { ok: !0, value: s.incorrectCount };
    case "completed":
      return { ok: !0, value: s.status === "completed" };
    case "lastAnswer":
      return s.lastAnswer !== void 0 ? { ok: !0, value: s.lastAnswer } : { ok: !1, code: "unavailable", message: "No answer recorded yet" };
    case "selectedCount":
      return s.kind === "tapClick" ? { ok: !0, value: s.selectedIds.length } : s.kind === "multipleChoice" ? { ok: !0, value: s.selectedOptionIds.length } : { ok: !0, value: 0 };
    case "count":
      return s.kind === "counting" ? { ok: !0, value: s.count } : s.kind === "tapClick" ? { ok: !0, value: s.tapHistory.length } : { ok: !0, value: 0 };
    case "progress":
      return s.kind === "drawingTracing" ? { ok: !0, value: Math.round(s.coverage * 100) } : { ok: !0, value: s.status === "completed" ? 100 : 0 };
    case "accuracy":
      return s.kind === "drawingTracing" ? { ok: !0, value: Math.round(s.accuracy * 100) } : { ok: !0, value: s.attempts > 0 ? Math.round(s.correctCount / s.attempts * 100) : 0 };
    case "elapsedMs":
      return { ok: !0, value: 0 };
  }
}
function cs(s, i, c) {
  switch (s.kind) {
    case "literal":
      return { ok: !0, value: s.value };
    case "variable": {
      const r = i.variables[s.variableId];
      return r ? { ok: !0, value: c.variables[s.variableId] ?? r.initial } : { ok: !1, code: "missing-reference", message: \`Variable \${s.variableId} missing\` };
    }
    case "list": {
      const r = i.lists[s.listId];
      if (!r) return { ok: !1, code: "missing-reference", message: \`List \${s.listId} missing\` };
      const o = c.lists[s.listId] ?? r.initial;
      return { ok: !0, value: s.read === "length" ? o.length : o };
    }
    case "timer": {
      const r = i.timers[s.timerId];
      if (!r) return { ok: !1, code: "missing-reference", message: \`Timer \${s.timerId} missing\` };
      const o = c.timers[s.timerId] ?? { running: !1, elapsedMs: 0 };
      if (s.read === "running") return { ok: !0, value: o.running };
      if (s.read === "elapsed") return { ok: !0, value: o.elapsedMs };
      const f = r.endMs ?? r.initialMs;
      return { ok: !0, value: Math.max(0, f - o.elapsedMs) };
    }
    case "builtIn":
      return x1(c.activities[s.activityId], s.key);
  }
}
function nl(s, i, c, r = 0) {
  if (r > _1)
    return { ok: !1, code: "limit-exceeded", message: "Condition nesting exceeds limit" };
  switch (s.kind) {
    case "not": {
      const o = nl(s.child, i, c, r + 1);
      return o.ok ? { ok: !0, value: !o.value } : o;
    }
    case "all": {
      if (s.children.length === 0)
        return { ok: !1, code: "unsupported-operation", message: "Empty ALL condition group" };
      for (const o of s.children) {
        const f = nl(o, i, c, r + 1);
        if (!f.ok) return f;
        if (!f.value) return { ok: !0, value: !1 };
      }
      return { ok: !0, value: !0 };
    }
    case "any": {
      if (s.children.length === 0)
        return { ok: !1, code: "unsupported-operation", message: "Empty ANY condition group" };
      for (const o of s.children) {
        const f = nl(o, i, c, r + 1);
        if (!f.ok) return f;
        if (f.value) return { ok: !0, value: !0 };
      }
      return { ok: !0, value: !1 };
    }
    case "compare": {
      const o = cs(s.left, i, c);
      if (!o.ok) return o;
      const f = cs(s.right, i, c);
      if (!f.ok) return f;
      const h = o.value, m = f.value;
      if (s.op === "contains")
        return Array.isArray(h) ? { ok: !0, value: h.includes(m) } : typeof h == "string" && typeof m == "string" ? { ok: !0, value: h.includes(m) } : { ok: !1, code: "type-mismatch", message: "contains requires list or string" };
      if (typeof h != typeof m)
        return { ok: !1, code: "type-mismatch", message: \`Cannot compare \${typeof h} with \${typeof m}\` };
      switch (s.op) {
        case "eq":
          return { ok: !0, value: h === m };
        case "neq":
          return { ok: !0, value: h !== m };
        case "gt":
          return typeof h == "number" && typeof m == "number" ? { ok: !0, value: h > m } : { ok: !1, code: "type-mismatch", message: "gt requires numbers" };
        case "gte":
          return typeof h == "number" && typeof m == "number" ? { ok: !0, value: h >= m } : { ok: !1, code: "type-mismatch", message: "gte requires numbers" };
        case "lt":
          return typeof h == "number" && typeof m == "number" ? { ok: !0, value: h < m } : { ok: !1, code: "type-mismatch", message: "lt requires numbers" };
        case "lte":
          return typeof h == "number" && typeof m == "number" ? { ok: !0, value: h <= m } : { ok: !1, code: "type-mismatch", message: "lte requires numbers" };
      }
    }
  }
}
function T1(s, i, c) {
  switch (s.type) {
    case "modifyVariable": {
      const r = i.variables[s.variableId];
      if (!r) return { ok: !1, code: "missing-reference", message: \`Variable \${s.variableId} not found\` };
      const o = c.variables[s.variableId] ?? r.initial, f = cs(s.value, i, c);
      if (!f.ok) return f;
      const h = f.value;
      if (s.op === "set") {
        if (typeof h != typeof r.initial)
          return { ok: !1, code: "type-mismatch", message: "Operand type mismatch" };
        let y = h;
        if (r.valueType === "number" && typeof y == "number") {
          if (!Number.isFinite(y)) return { ok: !1, code: "invalid-number", message: "Non-finite number" };
          r.min !== void 0 && (y = Math.max(r.min, y)), r.max !== void 0 && (y = Math.min(r.max, y));
        }
        return c.variables[s.variableId] = y, {
          ok: !0,
          value: {
            changed: o !== y,
            dataId: s.variableId,
            previous: o,
            next: y,
            reason: o === y ? "same-value" : void 0
          }
        };
      }
      if (r.valueType !== "number" || typeof o != "number" || typeof h != "number")
        return { ok: !1, code: "type-mismatch", message: "Arithmetic requires number variable and operand" };
      if (!Number.isFinite(h))
        return { ok: !1, code: "invalid-number", message: "Non-finite operand" };
      let m = o;
      if (s.op === "increase") m = o + h;
      else if (s.op === "decrease") m = o - h;
      else if (s.op === "multiply") m = o * h;
      else if (s.op === "divide") {
        if (h === 0) return { ok: !1, code: "division-by-zero", message: "Cannot divide by zero" };
        m = o / h;
      }
      if (!Number.isFinite(m) || Math.abs(m) > 1e12)
        return { ok: !1, code: "invalid-number", message: "Numeric overflow" };
      let b = m;
      return r.min !== void 0 && (b = Math.max(r.min, b)), r.max !== void 0 && (b = Math.min(r.max, b)), c.variables[s.variableId] = b, {
        ok: !0,
        value: {
          changed: o !== b,
          dataId: s.variableId,
          previous: o,
          next: b,
          numericDelta: b - o,
          reason: o === b ? "same-value" : void 0
        }
      };
    }
    case "resetVariable": {
      const r = i.variables[s.variableId];
      if (!r) return { ok: !1, code: "missing-reference", message: "Variable not found" };
      const o = c.variables[s.variableId] ?? r.initial;
      return c.variables[s.variableId] = r.initial, {
        ok: !0,
        value: {
          changed: o !== r.initial,
          dataId: s.variableId,
          previous: o,
          next: r.initial,
          reason: o === r.initial ? "same-value" : void 0
        }
      };
    }
    case "toggleVariable": {
      const r = i.variables[s.variableId];
      if (!r || r.valueType !== "boolean")
        return { ok: !1, code: "type-mismatch", message: "Toggle requires boolean variable" };
      const o = !!(c.variables[s.variableId] ?? r.initial), f = !o;
      return c.variables[s.variableId] = f, { ok: !0, value: { changed: !0, dataId: s.variableId, previous: o, next: f } };
    }
    case "modifyList": {
      const r = i.lists[s.listId];
      if (!r) return { ok: !1, code: "missing-reference", message: "List not found" };
      const o = [...c.lists[s.listId] ?? r.initial], f = [...o];
      if (s.op === "removeAt")
        return s.index < 0 || s.index >= o.length ? { ok: !1, code: "invalid-index", message: "List index out of bounds" } : (o.splice(s.index, 1), c.lists[s.listId] = o, { ok: !0, value: { changed: !0, dataId: s.listId, previous: f, next: o } });
      const h = cs(s.value, i, c);
      if (!h.ok) return h;
      const m = h.value;
      if (s.op === "append") {
        if (!r.allowDuplicates && o.includes(m))
          return { ok: !0, value: { changed: !1, dataId: s.listId, previous: f, next: o, reason: "duplicate-item" } };
        if (o.length >= S1)
          return { ok: !1, code: "limit-exceeded", message: "List item limit reached" };
        o.push(m);
      } else if (s.op === "removeValue") {
        const b = o.indexOf(m);
        if (b === -1)
          return { ok: !0, value: { changed: !1, dataId: s.listId, previous: f, next: o, reason: "missing-item" } };
        o.splice(b, 1);
      } else if (s.op === "insert") {
        if (s.index < 0 || s.index > o.length)
          return { ok: !1, code: "invalid-index", message: "Insert index out of bounds" };
        if (!r.allowDuplicates && o.includes(m))
          return { ok: !0, value: { changed: !1, dataId: s.listId, previous: f, next: o, reason: "duplicate-item" } };
        o.splice(s.index, 0, m);
      } else if (s.op === "replace") {
        if (s.index < 0 || s.index >= o.length)
          return { ok: !1, code: "invalid-index", message: "Replace index out of bounds" };
        o[s.index] = m;
      }
      return c.lists[s.listId] = o, { ok: !0, value: { changed: !0, dataId: s.listId, previous: f, next: o } };
    }
    case "clearList": {
      const r = i.lists[s.listId];
      if (!r) return { ok: !1, code: "missing-reference", message: "List not found" };
      const o = c.lists[s.listId] ?? r.initial;
      return c.lists[s.listId] = [], { ok: !0, value: { changed: o.length > 0, dataId: s.listId, previous: o, next: [] } };
    }
    case "resetList": {
      const r = i.lists[s.listId];
      if (!r) return { ok: !1, code: "missing-reference", message: "List not found" };
      const o = c.lists[s.listId] ?? r.initial;
      return c.lists[s.listId] = [...r.initial], { ok: !0, value: { changed: !0, dataId: s.listId, previous: o, next: [...r.initial] } };
    }
    case "timerControl": {
      if (!i.timers[s.timerId]) return { ok: !1, code: "missing-reference", message: "Timer not found" };
      const o = c.timers[s.timerId] ?? { running: !1, elapsedMs: 0 }, f = { ...o };
      return s.op === "start" || s.op === "resume" ? o.running = !0 : s.op === "pause" || s.op === "stop" ? o.running = !1 : s.op === "reset" && (o.running = !1, o.elapsedMs = 0), c.timers[s.timerId] = o, { ok: !0, value: { changed: !0, dataId: s.timerId, previous: f, next: { ...o } } };
    }
  }
}
function A1(s, i = "", c = "") {
  return s === void 0 ? \`\${i}—\${c}\` : Array.isArray(s) ? \`\${i}\${s.join(", ")}\${c}\` : \`\${i}\${String(s)}\${c}\`;
}
function $t(s) {
  if (typeof crypto < "u" && typeof crypto.randomUUID == "function")
    return \`\${s}_\${crypto.randomUUID().replace(/-/g, "").slice(0, 12)}\`;
  const i = Math.random().toString(36).slice(2, 10), c = Date.now().toString(36);
  return \`\${s}_\${c}\${i}\`;
}
const Qg = 5e3;
function M1(s, i) {
  const c = s.scenes[i];
  if (!c) return Qg;
  if (c.duration.mode === "fixed")
    return Math.max(33, Math.round(c.duration.endMs));
  let r = 0, o = !1;
  for (const f of c.trackOrder) {
    const h = s.tracks[f];
    if (!(!h || !h.enabled))
      for (const m of h.clipOrder) {
        const b = s.clips[m];
        b && (o = !0, b.range.endMs > r && (r = b.range.endMs));
      }
  }
  for (const f of c.scheduledActionOrder) {
    const h = s.actions[f];
    if (!(!h || !h.enabled) && h.schedule.kind === "sceneTime") {
      o = !0;
      const m = h.schedule.timing.kind === "range" ? h.schedule.timing.range.endMs : h.schedule.timing.atMs;
      m > r && (r = m);
    }
  }
  return o && r > 0 ? r : Qg;
}
function dv(s, i) {
  const c = s.scenes[i];
  if (!c) return null;
  const r = M1(s, i), o = [], f = [], h = [], m = /* @__PURE__ */ new Set([0, r]), b = c.trackOrder.map((M) => s.tracks[M]).filter((M) => !!(M && M.kind === "visual" && M.enabled));
  let y = 0;
  for (let M = b.length - 1; M >= 0; M--) {
    const U = b[M];
    for (const H of U.clipOrder) {
      const Y = s.clips[H];
      !Y || Y.kind !== "visual" || (o.push({
        objectId: Y.objectId,
        clipId: Y.id,
        trackId: U.id,
        range: { ...Y.range },
        stackIndex: y++
      }), m.add(Y.range.startMs), m.add(Y.range.endMs));
    }
  }
  let T = 0;
  for (const M of c.trackOrder) {
    const U = s.tracks[M];
    if (!(!U || !U.enabled)) {
      if (U.kind === "interactive")
        for (const H of U.clipOrder) {
          const Y = s.clips[H];
          if (!Y || Y.kind !== "interactive") continue;
          const Q = s.activities[Y.activityId];
          !Q || !Q.enabled || (h.push({
            clipId: Y.id,
            trackId: U.id,
            activityId: Q.id,
            activity: Q,
            range: { ...Y.range },
            orderIndex: T++
          }), m.add(Y.range.startMs), m.add(Y.range.endMs));
        }
      else if (U.kind === "audio")
        for (const H of U.clipOrder) {
          const Y = s.clips[H];
          !Y || Y.kind !== "audio" || (f.push({ clipId: Y.id, trackId: U.id, clip: Y, track: U }), m.add(Y.range.startMs), m.add(Y.range.endMs));
        }
    }
  }
  const v = [];
  for (const M of c.scheduledActionOrder) {
    const U = s.actions[M];
    !U || !U.enabled || v.push(U);
  }
  const S = Object.values(s.rules).filter((M) => !!(M && M.sceneId === i && M.enabled)).sort((M, U) => U.priority !== M.priority ? U.priority - M.priority : M.id.localeCompare(U.id)), O = Array.from(m).filter((M) => M >= 0 && M <= r).sort((M, U) => M - U);
  return {
    id: i,
    durationMs: r,
    visualItems: o,
    audioItems: f,
    interactiveItems: h,
    scheduledActions: v,
    rules: S,
    boundaries: O
  };
}
function k1(s) {
  const i = {};
  for (const c of s.sceneOrder) {
    const r = dv(s, c);
    r && (i[c] = r);
  }
  return {
    projectId: s.id,
    revision: s.revision,
    sceneOrder: [...s.sceneOrder],
    scenes: i
  };
}
function Kg(s, i) {
  return Object.values(s.clips).find((c) => c?.kind === "visual" && c.objectId === i);
}
function zn(s, i, c) {
  return Math.max(i, Math.min(c, s));
}
function X(s, i, c) {
  return s + (i - s) * c;
}
function $o(s) {
  let i = s + 1831565813 | 0;
  return i = Math.imul(i ^ i >>> 15, i | 1), i ^= i + Math.imul(i ^ i >>> 7, i | 61), ((i ^ i >>> 14) >>> 0) / 4294967296;
}
function Ae(s, i) {
  const c = zn(i, 0, 1);
  if (s.length === 0) return 0;
  if (c <= s[0][0]) return s[0][1];
  for (let r = 1; r < s.length; r++) {
    const [o, f] = s[r - 1], [h, m] = s[r];
    if (c <= h) {
      const b = (c - o) / Math.max(1e-4, h - o), y = b * b * (3 - 2 * b);
      return X(f, m, y);
    }
  }
  return s[s.length - 1][1];
}
function E1(s, i) {
  if (!s) return [];
  const c = s.split(\`
\`), r = [];
  for (let o = 0; o < c.length; o++) {
    const f = c[o] ?? "";
    if (i === "line") {
      r.push({ text: f || " ", lineIndex: o });
      continue;
    }
    if (typeof Intl < "u" && "Segmenter" in Intl) {
      const h = new Intl.Segmenter(void 0, {
        granularity: i === "word" ? "word" : "grapheme"
      });
      for (const m of h.segment(f))
        r.push({ text: m.segment, lineIndex: o });
    } else if (i === "word")
      for (const h of f.split(/(\\s+)/))
        h && r.push({ text: h, lineIndex: o });
    else
      for (const h of Array.from(f))
        r.push({ text: h, lineIndex: o });
  }
  return r;
}
function O1(s, i, c) {
  const r = Array.from({ length: s }, (o, f) => f);
  if (i === "reverse") return r.reverse();
  if (i === "random")
    for (let o = r.length - 1; o > 0; o--) {
      const f = Math.floor($o(c + o * 31) * (o + 1)), h = r[o];
      r[o] = r[f], r[f] = h;
    }
  return r;
}
function z1(s, i, c, r, o) {
  switch (r.channel) {
    case "position": {
      const f = r.distance;
      if (r.mode === "custom")
        (r.axis === "x" || r.axis === "both") && (s.transform.position.x = X(r.startX, r.endX, o)), (r.axis === "y" || r.axis === "both") && (s.transform.position.y = X(r.startY, r.endY, o));
      else {
        const h = r.direction === "left" ? -f : r.direction === "right" ? f : 0, m = r.direction === "top" ? -f : r.direction === "bottom" ? f : 0, b = r.mode === "in" ? 1 - o : o;
        s.offsetX += h * b, s.offsetY += m * b;
      }
      break;
    }
    case "scale": {
      if (r.mode === "custom") {
        const f = X(r.startX / 100, r.endX / 100, o), h = X(r.startY / 100, r.endY / 100, o), m = i.scale?.x ?? 1, b = i.scale?.y ?? 1;
        s.transform.scale = {
          x: r.axis === "y" ? m : f,
          y: r.axis === "x" ? b : h
        };
      } else {
        const f = r.amountPct / 100, h = r.mode === "in" ? X(f, 1, o) : X(1, f, o);
        s.squashX *= h, s.squashY *= h;
      }
      break;
    }
    case "rotation": {
      if (r.mode === "custom")
        s.transform.rotationDeg = X(r.startDeg, r.endDeg, o);
      else {
        const f = r.direction === "ccw" ? -1 : 1, h = r.mode === "in" ? X(-f * r.amountDeg, 0, o) : X(0, f * r.amountDeg, o);
        s.offsetRotationDeg += h;
      }
      break;
    }
    case "size": {
      if (r.mode === "custom")
        s.transform.size = {
          width: r.axis === "y" ? i.size.width : Math.max(16, X(r.startW, r.endW, o)),
          height: r.axis === "x" ? i.size.height : Math.max(16, X(r.startH, r.endH, o))
        };
      else {
        const f = Math.max(0, r.amountPx), h = Math.max(16, i.size.width - f), m = Math.max(16, i.size.height - f);
        s.transform.size = {
          width: r.mode === "in" ? X(h, i.size.width, o) : X(i.size.width, h, o),
          height: r.mode === "in" ? X(m, i.size.height, o) : X(i.size.height, m, o)
        };
      }
      break;
    }
    case "opacity": {
      if (r.mode === "custom")
        s.opacity = zn(X(r.startPct / 100, r.endPct / 100, o), 0, 1);
      else {
        const f = zn(r.amountPct / 100, 0, 1), h = r.mode === "in" ? X(f, 1, o) : X(1, f, o);
        s.opacity = zn(c * h, 0, 1);
      }
      break;
    }
  }
}
function N1(s, i, c) {
  const r = i.distance ?? 200, o = i.amount ?? 1, f = i.presetId.split(".").pop() ?? "";
  if (i.category === "enter") {
    switch (f) {
      case "burst":
        s.squashX *= Ae([[0, 0.35], [0.65, 1.15 * o], [1, 1]], c), s.squashY *= Ae([[0, 0.35], [0.65, 1.15 * o], [1, 1]], c), s.opacity *= Ae([[0, 0], [0.4, 1], [1, 1]], c);
        break;
      case "ignite":
        s.squashX *= Ae([[0, 0.85], [0.5, 1.08 * o], [1, 1]], c), s.squashY *= Ae([[0, 0.85], [0.5, 1.08 * o], [1, 1]], c), s.offsetRotationDeg += Math.sin(c * Math.PI * 3) * (1 - c) * 6 * o, s.opacity *= Ae([[0, 0], [0.45, 0.65], [1, 1]], c);
        break;
      case "sweep":
        s.offsetX += X(-r, 0, c), s.opacity *= c;
        break;
      case "slam":
        s.offsetY += Ae([[0, -r], [0.7, 0], [1, 0]], c), s.squashY *= Ae([[0, 1], [0.7, 0.85], [1, 1]], c), s.squashX *= Ae([[0, 1], [0.7, 1.1], [1, 1]], c);
        break;
      case "descend":
        s.offsetY += X(-r, 0, c), s.opacity *= c;
        break;
      case "magnify":
        s.squashX *= X(1.5 * o, 1, c), s.squashY *= X(1.5 * o, 1, c), s.opacity *= c;
        break;
      case "glide":
        s.offsetX += X(-r, 0, c), s.opacity *= c;
        break;
      case "drop":
        s.offsetY += Ae([[0, -r], [0.6, 0], [0.8, -0.12 * r], [1, 0]], c);
        break;
      case "reveal":
        s.squashX *= X(0.95, 1, c), s.squashY *= X(0.95, 1, c), s.opacity *= c;
        break;
      case "rise":
        s.offsetY += X(r, 0, c), s.opacity *= c;
        break;
      case "tip":
        s.offsetRotationDeg += X(-25 * o, 0, c), s.opacity *= c;
        break;
      case "feather":
        s.offsetX += Ae([[0, -0.2 * r], [0.5, 0.1 * r], [1, 0]], c), s.offsetY += Ae([[0, -0.5 * r], [0.5, -0.2 * r], [1, 0]], c), s.offsetRotationDeg += Ae([[0, -8], [0.5, 4], [1, 0]], c), s.opacity *= c;
        break;
    }
    return;
  }
  if (i.category === "cycle") {
    const h = Math.max(1, Math.round(i.repeatCount ?? 1)), m = c * h % 1 === 0 && c > 0 ? c >= 1 ? 1 : 0 : c * h % 1;
    switch (f) {
      case "crank":
        s.offsetRotationDeg += Ae([[0, 0], [0.35, 20 * o], [0.7, -10 * o], [1, 0]], m);
        break;
      case "press":
        s.squashX *= Ae([[0, 1], [0.5, 0.9], [1, 1]], m), s.squashY *= Ae([[0, 1], [0.5, 0.85], [1, 1]], m);
        break;
      case "pop":
        s.squashX *= Ae([[0, 1], [0.4, 1.2 * o], [0.75, 0.96], [1, 1]], m), s.squashY *= Ae([[0, 1], [0.4, 1.2 * o], [0.75, 0.96], [1, 1]], m);
        break;
      case "scoot":
        s.offsetX += Ae([[0, 0], [0.5, 0.25 * r], [1, 0]], m);
        break;
      case "spin":
        s.offsetRotationDeg += 360 * h * c;
        break;
      case "flip":
        s.squashX *= Ae([[0, 1], [0.5, -1], [1, 1]], m);
        break;
      case "tick":
        s.offsetRotationDeg += Ae([[0, 0], [0.25, 12 * o], [0.5, 0], [0.75, -12 * o], [1, 0]], m);
        break;
      case "creep":
        s.offsetX += Ae([[0, 0], [0.4, 0.15 * r], [0.7, 0.2 * r], [1, 0]], m);
        break;
      case "float":
        s.offsetY += Ae([[0, 0], [0.5, -0.25 * r], [1, 0]], m);
        break;
      case "orbit": {
        const b = 0.25 * r, y = m * Math.PI * 2;
        s.offsetX += Math.sin(y) * b, s.offsetY += (1 - Math.cos(y)) * b;
        break;
      }
      case "breathe": {
        const b = Ae([[0, 1], [0.5, 1.06 * o], [1, 1]], m);
        s.squashX *= b, s.squashY *= b, s.opacity *= Ae([[0, 1], [0.5, 0.85], [1, 1]], m);
        break;
      }
      case "pulse": {
        const b = Ae([[0, 1], [0.5, 1.12 * o], [1, 1]], m);
        s.squashX *= b, s.squashY *= b;
        break;
      }
    }
    return;
  }
  if (i.category === "exit")
    switch (f) {
      case "launch":
        s.offsetY += X(0, -r, c), s.squashX *= X(1, 0.8, c), s.squashY *= X(1, 0.8, c), s.opacity *= 1 - c;
        break;
      case "vanish":
        s.opacity *= 1 - c;
        break;
      case "flick":
        s.offsetRotationDeg += Ae([[0, 0], [0.35, -12], [1, 35]], c), s.offsetX += X(0, 0.5 * r, c), s.offsetY += X(0, -0.2 * r, c), s.opacity *= 1 - c;
        break;
      case "swipe":
        s.offsetX += X(0, r, c), s.opacity *= 1 - c;
        break;
      case "poof":
        s.squashX *= X(1, 1.3 * o, c), s.squashY *= X(1, 1.3 * o, c), s.opacity *= 1 - c;
        break;
      case "deflate":
        s.squashX *= X(1, 0.35, c), s.squashY *= X(1, 0.15, c), s.opacity *= 1 - c;
        break;
      case "fling":
        s.offsetX += X(0, r, c), s.offsetY += X(0, -0.5 * r, c), s.offsetRotationDeg += X(0, 90, c), s.opacity *= 1 - c;
        break;
      case "splat":
        s.squashX *= X(1, 1.25, c), s.squashY *= X(1, 0.15, c), s.opacity *= 1 - c;
        break;
      case "evaporate":
        s.offsetY += X(0, -0.3 * r, c), s.squashX *= X(1, 1.12, c), s.squashY *= X(1, 1.12, c), s.opacity *= 1 - c;
        break;
      case "recede":
        s.squashX *= X(1, 0.4, c), s.squashY *= X(1, 0.4, c), s.opacity *= 1 - c;
        break;
      case "sink":
        s.offsetY += X(0, r, c), s.opacity *= 1 - c;
        break;
      case "tumble":
        s.offsetX += X(0, 0.5 * r, c), s.offsetY += X(0, 0.5 * r, c), s.offsetRotationDeg += X(0, 180, c), s.opacity *= 1 - c;
        break;
    }
}
function C1(s, i, c, r) {
  const o = c.animateBy ?? "character", f = c.order ?? (c.category === "text-exit" ? "reverse" : "forward"), h = zn(c.stagger ?? 0.55, 0, 0.85), m = c.amount ?? 1, b = c.presetId.split(".").pop() ?? "", y = c.category === "text-exit", T = E1(s, o);
  if (T.length === 0) return [];
  const v = O1(T.length, f, c.seed), S = Math.max(1, T.length - 1), O = Math.max(10, i);
  return T.map((M, U) => {
    const H = v[U], Y = T.length === 1 ? 0 : H / S * h, Q = zn((r - Y) / Math.max(0.01, 1 - h), 0, 1), j = y ? 1 - Q : Q, ne = $o(c.seed + U * 97);
    let de = 0, he = 0, G = 0, W = 1, Ce = j;
    switch (b) {
      case "typewriter":
      case "scritto":
        Ce = j >= 0.5 ? 1 : 0;
        break;
      case "magnify":
        W = X(1.6 * m, 1, j);
        break;
      case "rise":
        he = X(0.7 * O * m, 0, j);
        break;
      case "glitch-rise":
        he = X(0.7 * O * m, 0, j), de = j < 0.85 ? (ne - 0.5) * 0.4 * O * (1 - j) : 0, Ce = j < 0.3 && ne > 0.5 ? 0.2 : j;
        break;
      case "arc":
        de = Math.sin(j * Math.PI) * 0.5 * O * (1 - j), he = X(0.8 * O, 0, j), G = X(-18, 0, j);
        break;
      case "cartoon":
        W = Ae([[0, 0.4], [0.65, 1.2], [1, 1]], j), G = X(-12, 0, j), Ce = zn(j * 2, 0, 1);
        break;
      case "error":
        de = Math.sin(j * Math.PI * 4) * 0.25 * O * (1 - j), Ce = j;
        break;
      case "focus":
      case "soft-focus":
      case "random-focus":
        W = X(0.9, 1, j);
        break;
      case "slide":
        de = X(-0.8 * O * m, 0, j);
        break;
      case "twist":
        G = X(-65 * m, 0, j), W = X(0.7, 1, j);
        break;
      case "spring":
        he = Ae([[0, 0.9 * O], [0.6, -0.15 * O], [0.85, 0.05 * O], [1, 0]], j);
        break;
      case "domino":
        G = X(-80 * m, 0, j);
        break;
      case "domino-glide":
        G = X(-80 * m, 0, j), de = X(-0.4 * O, 0, j);
        break;
      case "swoop":
        de = X(-1.2 * O, 0, j), he = Math.sin(j * Math.PI) * -0.5 * O;
        break;
      case "glitch":
        de = j < 0.9 ? (ne - 0.5) * 0.5 * O * (1 - j) : 0, he = j < 0.9 ? ($o(c.seed + U * 53) - 0.5) * 0.3 * O * (1 - j) : 0;
        break;
      case "rain":
      case "random-rain":
        he = X(-1.5 * O * m, 0, j);
        break;
      case "word-spin":
      case "spin":
        G = X(b === "word-spin" ? 180 : 360, 0, j);
        break;
      case "pivot":
        G = X(-45, 0, j);
        break;
      case "popcorn":
        W = Ae([[0, 0.2], [0.65, 1.3], [1, 1]], j);
        break;
      case "vortex":
        de = Math.cos(j * Math.PI * 2) * 0.8 * O * (1 - j), he = Math.sin(j * Math.PI * 2) * 0.8 * O * (1 - j), G = X(240, 0, j);
        break;
      case "moonwalk":
        de = Ae([[0, 0.8 * O], [0.7, -0.15 * O], [1, 0]], j);
        break;
      case "evaporate":
        he = X(0.5 * O, 0, j), W = X(1.15, 1, j);
        break;
      case "snap-zoom":
        W = Ae([[0, 2], [0.7, 0.9], [1, 1]], j);
        break;
      case "typequake":
        he = Math.sin(j * Math.PI * 3) * 0.25 * O * (1 - j), G = Math.cos(j * Math.PI * 3) * 10 * (1 - j);
        break;
      case "grand-finale":
        W = Ae([[0, 0.3], [0.6, 1.25], [1, 1]], j), G = X((ne - 0.5) * 40, 0, j);
        break;
      case "spotlight":
        W = Ae([[0, 0.85], [0.5, 1.15], [1, 1]], j);
        break;
      case "pulse-train":
        W = Ae([[0, 1], [0.5, 1.25], [1, 1]], j), Ce = 1;
        break;
      case "aftershock":
        de = Math.sin(j * Math.PI * 4) * 0.3 * O * (1 - j), he = Math.cos(j * Math.PI * 3) * 0.2 * O * (1 - j);
        break;
      case "scootch":
        de = Ae([[0, -0.6 * O], [0.5, -0.2 * O], [1, 0]], j);
        break;
      case "fall":
        he = Ae([[0, -1 * O], [0.75, 0.1 * O], [1, 0]], j);
        break;
    }
    return {
      text: M.text,
      lineIndex: M.lineIndex,
      offsetX: de,
      offsetY: he,
      rotationDeg: G,
      scale: W,
      opacity: zn(Ce, 0, 1)
    };
  });
}
function R1(s, i, c, r, o, f, h, m, b = 24) {
  const y = r.kind === "preset" && r.category === "cycle" ? zn(o, 0, 1) : h(f, zn(o, 0, 1));
  if (r.kind === "basic") {
    z1(s, i, c, r, y);
    return;
  }
  if (r.category === "text-enter" || r.category === "text-exit") {
    m !== void 0 && (s.textUnits = C1(m, b, r, y));
    return;
  }
  N1(s, r, y);
}
const $g = {
  slow: 4,
  normal: 8,
  fast: 12
}, D1 = {
  slow: 1,
  normal: 2,
  fast: 3
}, j1 = {
  slow: 3,
  normal: 6,
  fast: 9
};
function Wu(s, i) {
  const c = Math.max(0, Math.min(1, i));
  if (c === 0 || c === 1 || s === "linear") return c;
  if (s === "hold") return c >= 1 ? 1 : 0;
  const [r, o, f, h] = s === "easeIn" ? [0.42, 0, 1, 1] : s === "easeOut" ? [0, 0, 0.58, 1] : [0.42, 0, 0.58, 1];
  let m = 0, b = 1;
  for (let v = 0; v < 16; v++) {
    const S = (m + b) * 0.5, O = 1 - S;
    3 * O * O * S * r + 3 * O * S * S * f + S * S * S < c ? m = S : b = S;
  }
  const y = (m + b) * 0.5, T = 1 - y;
  return 3 * T * T * y * o + 3 * T * y * y * h + y * y * y;
}
function jt(s, i, c) {
  return s + (i - s) * c;
}
function U1(s, i) {
  const c = s.filter((o) => typeof o.value == "number" && Number.isFinite(o.value)).sort((o, f) => o.timeMs - f.timeMs), r = c[0];
  if (r) {
    if (i <= r.timeMs) return Number(r.value);
    for (let o = 1; o < c.length; o++) {
      const f = c[o], h = c[o - 1];
      if (i <= f.timeMs) return jt(Number(h.value), Number(f.value), Wu(h.easingToNext, (i - h.timeMs) / Math.max(1, f.timeMs - h.timeMs)));
    }
    return Number(c[c.length - 1].value);
  }
}
function Jo(s, i, c) {
  if (typeof s == "number" && typeof i == "number")
    return Number.isFinite(s) && Number.isFinite(i) ? jt(s, i, c) : c >= 1 ? i : s;
  if (Array.isArray(s) && Array.isArray(i))
    return s.map(
      (r, o) => o < i.length ? Jo(r, i[o], c) : r
    );
  if (s && i && typeof s == "object" && typeof i == "object") {
    const r = {}, o = s, f = i;
    for (const h of Object.keys(o))
      r[h] = h in f ? Jo(o[h], f[h], c) : o[h];
    return r;
  }
  return c >= 1 ? i : s;
}
function w1(s, i) {
  const c = s.filter((o) => typeof o.value == "string" && o.value.startsWith("{")).sort((o, f) => o.timeMs - f.timeMs), r = c[0];
  if (r)
    try {
      if (i <= r.timeMs) return JSON.parse(String(r.value));
      for (let o = 1; o < c.length; o++) {
        const f = c[o - 1], h = c[o];
        if (i <= h.timeMs) {
          const m = Wu(
            f.easingToNext,
            (i - f.timeMs) / Math.max(1, h.timeMs - f.timeMs)
          ), b = JSON.parse(String(f.value)), y = JSON.parse(String(h.value));
          return Jo(b, y, m);
        }
      }
      return JSON.parse(String(c[c.length - 1].value));
    } catch {
      return;
    }
}
function q1(s, i) {
  const c = s.filter((o) => typeof o.value == "string" && o.value.length > 0).sort((o, f) => o.timeMs - f.timeMs);
  let r;
  for (const o of c)
    if (o.timeMs <= i) r = String(o.value);
    else break;
  return r;
}
function I1(s, i) {
  const c = [];
  for (const O of s)
    if (O.command.kind === "M" || O.command.kind === "L")
      c.push(O.command.to);
    else if (O.command.kind === "Q") {
      const M = c[c.length - 1] ?? { x: 0, y: 0 }, U = O.command.control, H = O.command.to;
      for (let Y = 1; Y <= 8; Y++) {
        const Q = Y / 8, j = 1 - Q;
        c.push({
          x: j * j * M.x + 2 * j * Q * U.x + Q * Q * H.x,
          y: j * j * M.y + 2 * j * Q * U.y + Q * Q * H.y
        });
      }
    } else if (O.command.kind === "C") {
      const M = c[c.length - 1] ?? { x: 0, y: 0 }, { control1: U, control2: H, to: Y } = O.command;
      for (let Q = 1; Q <= 12; Q++) {
        const j = Q / 12, ne = 1 - j;
        c.push({
          x: ne ** 3 * M.x + 3 * ne ** 2 * j * U.x + 3 * ne * j ** 2 * H.x + j ** 3 * Y.x,
          y: ne ** 3 * M.y + 3 * ne ** 2 * j * U.y + 3 * ne * j ** 2 * H.y + j ** 3 * Y.y
        });
      }
    }
  if (c.length === 0) return { point: { x: 0, y: 0 }, angleDeg: 0 };
  if (c.length === 1) return { point: c[0], angleDeg: 0 };
  const r = [0];
  let o = 0;
  for (let O = 1; O < c.length; O++)
    o += Math.hypot(c[O].x - c[O - 1].x, c[O].y - c[O - 1].y), r.push(o);
  if (o <= 0) return { point: c[0], angleDeg: 0 };
  const f = Math.max(0, Math.min(1, i)) * o;
  let h = 0;
  for (let O = 1; O < r.length; O++)
    if (r[O] >= f) {
      h = O - 1;
      break;
    }
  const m = c[h], b = c[Math.min(c.length - 1, h + 1)], y = r[h], T = Math.max(1e-4, r[Math.min(r.length - 1, h + 1)] - y), v = (f - y) / T, S = Math.atan2(b.y - m.y, b.x - m.x) * 180 / Math.PI;
  return {
    point: { x: jt(m.x, b.x, v), y: jt(m.y, b.y, v) },
    angleDeg: S
  };
}
function H1(s, i) {
  if (i >= 1) return s;
  if (i <= 0) return "";
  if (typeof Intl < "u" && "Segmenter" in Intl) {
    const r = new Intl.Segmenter(void 0, { granularity: "grapheme" }), o = Array.from(r.segment(s), (h) => h.segment), f = Math.floor(o.length * i);
    return o.slice(0, f).join("");
  }
  const c = Array.from(s);
  return c.slice(0, Math.floor(c.length * i)).join("");
}
function Iu(s, i, c, r, o, f, h, m) {
  const b = o > 0 ? Math.max(0, Math.min(1, r / o)) : 1, y = c.schedule.timing.kind === "range" ? c.schedule.timing.easing : "linear", T = Wu(y, b);
  if (!(f && c.endBehavior === "restore"))
    switch (c.category) {
      case "motion": {
        const v = c.spec;
        if (v.type === "move") {
          let S = s.transform.position.x, O = s.transform.position.y;
          if (v.destination.kind === "point")
            S = v.destination.position.x, O = v.destination.position.y;
          else if (v.destination.kind === "object") {
            const M = h.objects[v.destination.objectId];
            M && (S = M.transform.position.x + v.destination.offset.x, O = M.transform.position.y + v.destination.offset.y);
          } else if (v.destination.kind === "direction") {
            const M = v.destination.angleDeg * Math.PI / 180;
            S += Math.cos(M) * v.destination.distance, O += Math.sin(M) * v.destination.distance;
          }
          if (s.transform.position = {
            x: jt(s.transform.position.x, S, T),
            y: jt(s.transform.position.y, O, T)
          }, v.animationId && !f) {
            const M = h.animations[v.animationId];
            if (M && M.sequence.length >= 2) {
              const U = Math.floor(r * $g[M.speed] / 1e3) % M.sequence.length;
              s.appearanceBlend = void 0, s.poseId = M.sequence[U];
            }
          }
        } else if (v.type === "rotate") {
          const S = v.direction === "ccw" ? -1 : 1, O = v.mode === "by" ? s.transform.rotationDeg + S * v.angleDeg : v.angleDeg;
          s.transform.rotationDeg = jt(s.transform.rotationDeg, O, T);
        } else if (v.type === "scale") {
          const S = v.mode === "by" ? s.transform.size.width * v.scaleX : i.size.width * v.scaleX, O = v.mode === "by" ? s.transform.size.height * v.scaleY : i.size.height * v.scaleY;
          s.transform.size = {
            width: jt(s.transform.size.width, S, T),
            height: jt(s.transform.size.height, O, T)
          };
        } else if (v.type === "flip")
          T >= 0.5 && (v.axis === "horizontal" ? s.transform.flipX = !s.transform.flipX : s.transform.flipY = !s.transform.flipY);
        else if (v.type === "returnToPosition") {
          const S = v.targetKind === "point" && v.point ? v.point : i.position;
          s.transform.position = {
            x: jt(s.transform.position.x, S.x, T),
            y: jt(s.transform.position.y, S.y, T)
          };
        } else if (v.type === "bounce" && !f) {
          const S = D1[v.speed], O = r * S / 1e3;
          if (v.direction === "horizontal") {
            if (s.offsetX += Math.sin(2 * Math.PI * O) * v.distance, v.squashStretch) {
              const M = 1 - 0.12 * Math.cos(2 * Math.PI * O);
              s.squashX *= M, s.squashY *= 1 / M;
            }
          } else {
            const M = v.direction === "down" ? 1 : -1;
            if (s.offsetY += M * Math.abs(Math.sin(Math.PI * O)) * v.distance, v.squashStretch) {
              const U = 1 - 0.12 * Math.cos(2 * Math.PI * O);
              s.squashY *= U, s.squashX *= 1 / U;
            }
          }
        } else if (v.type === "shake" && !f) {
          const S = j1[v.speed], O = r * S / 1e3, M = Math.min(1, r / 50, Math.max(0, (o - r) / 100)), U = Math.sin(2 * Math.PI * O) * v.distance * M;
          (v.axis === "horizontal" || v.axis === "both") && (s.offsetX += U), (v.axis === "vertical" || v.axis === "both") && (s.offsetY += U), v.axis === "rotation" && (s.offsetRotationDeg += U * 0.5);
        } else if (v.type === "moveAlongPath") {
          const S = I1(v.segments, T);
          s.transform.position = S.point, v.orientToPath && (s.transform.rotationDeg = S.angleDeg);
        }
        break;
      }
      case "appearance": {
        const v = c.spec;
        if (v.type === "show" || v.type === "hide") {
          const S = v.type === "show", O = S ? T : 1 - T;
          if (s.visible = S || !f && v.transition.kind !== "instant", !f && v.transition.kind === "fade" && (s.opacity *= O), !f && (v.transition.kind === "scale" || v.transition.kind === "pop")) {
            const M = v.transition.kind === "pop" ? Math.max(0.01, O + Math.sin(O * Math.PI) * 0.38) : jt(0.05, 1, O);
            s.squashX *= M, s.squashY *= M;
          }
          if (!f && v.transition.kind === "slide") {
            const M = 1 - O, U = v.transition.direction;
            U === "left" || U === "right" ? s.offsetX += M * i.size.width * (U === "left" ? -1 : 1) : s.offsetY += M * i.size.height * (U === "up" ? -1 : 1);
          }
        } else if (v.type === "changeOpacity") {
          const S = c.channelTracks.find((U) => U.property === "opacity")?.keyframes, O = c.schedule.timing, M = S && U1(S, (O.kind === "range" ? O.range.startMs : O.atMs) + r);
          s.opacity = M === void 0 ? v.transition.kind === "instant" ? v.opacity : jt(s.opacity, v.opacity, T) : Math.max(0, Math.min(1, M));
        } else if (v.type === "changeColor") {
          const S = h.objects[s.objectId], O = S && (S.kind === "text" || S.kind === "shape") ? S.appearance.fills.find((U) => U.enabled)?.paint : void 0, M = s.overrideColor ?? (O?.kind === "solid" ? O.color : void 0);
          v.transition.kind === "fade" && !f && M && /^#[0-9a-f]{6}$/i.test(M) && /^#[0-9a-f]{6}$/i.test(v.color) ? s.overrideColor = "#" + [1, 3, 5].map((U) => Math.round(jt(parseInt(M.slice(U, U + 2), 16), parseInt(v.color.slice(U, U + 2), 16), T)).toString(16).padStart(2, "0")).join("") : (v.transition.kind === "instant" || T >= 0.5 || f) && (s.overrideColor = v.color);
        } else if (v.type === "changeImage") {
          const S = h.objects[s.objectId], O = s.overrideAssetId ?? (S?.kind === "image" ? S.assetId : void 0);
          v.transition.kind === "fade" && O && O !== v.assetId && !f ? (s.appearanceBlend = { kind: "image", from: O, progress: T }, s.overrideAssetId = v.assetId) : (v.transition.kind === "instant" || T >= 0.5 || f) && (s.appearanceBlend = void 0, s.overrideAssetId = v.assetId);
        } else if (v.type === "changePose") {
          const S = c.channelTracks.find((O) => O.property === "pose")?.keyframes;
          if (S && S.length > 0) {
            const O = c.schedule.timing, M = (O.kind === "range" ? O.range.startMs : O.atMs) + r, U = q1(S, M);
            if (U)
              if (s.appearanceBlend = void 0, h.poses[U])
                s.poseId = U;
              else {
                const H = h.objects[s.objectId], Y = H?.kind === "character" ? h.assets[H.assetId] : void 0;
                Y?.kind === "character" && (s.poseId = Y.defaultPoseId);
              }
          } else {
            const O = s.poseId;
            v.transition.kind === "fade" && O && O !== v.poseId && !f ? (s.appearanceBlend = { kind: "pose", from: O, progress: T }, s.poseId = v.poseId) : (v.transition.kind === "instant" || T >= 0.5 || f) && (s.appearanceBlend = void 0, s.poseId = v.poseId);
          }
        } else v.type === "changeText" ? s.overrideText = v.transition.kind === "reveal" ? H1(v.text, T) : v.text : v.type === "highlight" && !f && (s.highlight = {
          priority: m,
          style: v.style,
          color: v.color,
          intensity: v.intensity * (v.style === "pulse" ? 0.6 + 0.4 * Math.cos(2 * Math.PI * r / 800) : 1),
          width: v.width ?? 4
        });
        break;
      }
      case "character": {
        if (!f) {
          const v = h.animations[c.spec.animationId];
          if (v && v.sequence.length >= 2) {
            const S = Math.floor(r * $g[v.speed] / 1e3) % v.sequence.length;
            s.appearanceBlend = void 0, s.poseId = v.sequence[S];
          }
        }
        break;
      }
      case "style": {
        const v = h.objects[s.objectId], S = v?.kind === "text" ? v.text : void 0, O = v?.kind === "text" ? v.style.fontSize : 24;
        R1(
          s,
          i,
          v?.opacity ?? 1,
          c.spec,
          b,
          y,
          Wu,
          S,
          O
        );
        break;
      }
    }
}
function B1(s, i, c, r = 0, o = []) {
  const f = s.scenes[i];
  if (!f) return {};
  const h = {};
  for (const b of Object.values(s.objects)) {
    if (!b || b.sceneId !== i) continue;
    const y = Kg(s, b.id), T = y ? c >= y.range.startMs && c < y.range.endMs : !0;
    let v;
    if (b.kind === "character") {
      const S = s.assets[b.assetId];
      v = b.poseOverrideId ?? (S?.kind === "character" ? S.defaultPoseId : void 0);
    }
    h[b.id] = {
      objectId: b.id,
      visible: b.initiallyVisible && T,
      inClipLifetime: T,
      transform: structuredClone(b.transform),
      opacity: b.opacity,
      offsetX: 0,
      offsetY: 0,
      offsetRotationDeg: 0,
      squashX: 1,
      squashY: 1,
      poseId: v
    };
  }
  let m = 0;
  for (const b of f.scheduledActionOrder) {
    const y = s.actions[b];
    if (!y || !y.enabled || y.target.kind !== "object") continue;
    const T = y.target.objectId, v = h[T], S = s.objects[T];
    if (!v || !S || !v.inClipLifetime) continue;
    let O = c;
    if (y.schedule.kind === "objectTime") {
      const M = Kg(s, y.schedule.ownerObjectId);
      if (!M) continue;
      O = c - M.range.startMs;
    }
    if (y.schedule.timing.kind === "instant")
      O >= y.schedule.timing.atMs && Iu(v, S.transform, y, 1, 1, !0, s, ++m);
    else {
      const { startMs: M, endMs: U } = y.schedule.timing.range, H = y.category === "style" && (y.spec.kind === "basic" && y.spec.mode === "in" || y.spec.kind === "preset" && (y.spec.category === "enter" || y.spec.category === "text-enter"));
      if (O >= M) {
        const Q = Math.min(O - M, U - M), j = Math.max(1, U - M), ne = O >= U;
        Iu(v, S.transform, y, Q, j, ne, s, ++m);
      } else if (H) {
        const Q = Math.max(1, U - M);
        Iu(v, S.transform, y, 0, Q, !1, s, ++m);
      }
      const Y = Math.max(M, O);
      for (const Q of y.channelTracks) {
        if (!Q.property.startsWith("effect:") || Q.keyframes.length === 0) continue;
        const j = Q.property.slice(7);
        if (!j) continue;
        const ne = w1(Q.keyframes, Y);
        ne && (v.effectParamOverrides ??= {}, v.effectParamOverrides[j] = ne);
      }
    }
  }
  for (const b of o) {
    const y = b.targetObjectId ?? (b.action.target.kind === "object" ? b.action.target.objectId : void 0);
    if (!y) continue;
    const T = h[y], v = s.objects[y];
    if (!T || !v) continue;
    const S = Math.max(0, r - b.startedAtFeedbackMs), O = Math.max(1, b.endAtFeedbackMs - b.startedAtFeedbackMs), M = r >= b.endAtFeedbackMs;
    Iu(T, v.transform, b.action, S, O, M, s, ++m);
  }
  return h;
}
const Jg = 32, Fg = 256;
function Y1(s, i) {
  if (s.kind !== i.kind) return !1;
  switch (s.kind) {
    case "sceneStarted":
    case "sceneEnded":
      return !0;
    case "objectTapped":
      return i.kind === "objectTapped" && s.objectId === i.objectId;
    case "activityActivated":
    case "answerSubmitted":
    case "activityCompleted":
    case "hintRequested":
    case "activityReset":
    case "activityRetried":
      return "activityId" in i && s.activityId === i.activityId;
    case "validationResult":
      return i.kind === "validationResult" && s.activityId === i.activityId && s.result === i.result;
    case "activityInput":
      return i.kind === "activityInput" && s.activityId === i.activityId && s.event === i.event;
    case "timerElapsed":
      return i.kind === "timerElapsed" && s.timerId === i.timerId;
    case "variableChanged":
      return i.kind === "variableChanged" && s.variableId === i.variableId;
  }
}
function Z1(s, i) {
  switch (s.execution) {
    case "everyEvent":
      return null;
    case "oncePerAttempt":
      return \`attempt:\${s.id}:\${i.attemptId ?? i.activationId ?? i.sceneId}\`;
    case "oncePerActivation":
      return \`activation:\${s.id}:\${i.activationId ?? i.sceneId}\`;
    case "oncePerSession":
      return \`session:\${s.id}\`;
  }
}
function Kn(s, i, c, r = {}) {
  if (c.generation !== i.generation)
    return { blockingFeedbackPending: !1, admittedActions: 0 };
  if (c.depth > Jg)
    return r.onTrace?.({
      timestampMs: c.feedbackTimeMs,
      kind: "error",
      summary: \`Causal depth limit (\${Jg}) reached for \${c.payload.kind}\`
    }), { blockingFeedbackPending: !1, admittedActions: 0 };
  r.onTrace?.({
    timestampMs: c.feedbackTimeMs,
    kind: "event",
    summary: \`Event \${c.payload.kind} (depth \${c.depth})\`
  });
  const o = Object.values(s.rules).filter((m) => !!(m && m.sceneId === c.sceneId && m.enabled)).sort((m, b) => b.priority !== m.priority ? b.priority - m.priority : m.id.localeCompare(b.id));
  let f = 0, h = !1;
  for (const m of o) {
    if (f >= Fg) break;
    if (!Y1(m.trigger, c.payload)) continue;
    const b = Z1(m, c);
    if (b) {
      if (i.completedExecutionKeys.includes(b)) continue;
      i.completedExecutionKeys.push(b);
    }
    let y = !0;
    if (m.condition) {
      const v = nl(m.condition, s, i);
      if (!v.ok) {
        r.onTrace?.({
          timestampMs: c.feedbackTimeMs,
          kind: "error",
          summary: \`Rule "\${m.name}" condition error: \${v.message}\`
        });
        continue;
      }
      y = v.value;
    }
    r.onTrace?.({
      timestampMs: c.feedbackTimeMs,
      kind: "rule",
      summary: \`Rule "\${m.name}" -> \${y ? "then" : "otherwise"}\`
    });
    const T = y ? m.then : m.otherwise;
    for (const v of T) {
      let S = 0;
      for (const O of v.actionIds) {
        if (f >= Fg) break;
        const M = s.actions[O];
        if (!M || !M.enabled) continue;
        f += 1;
        const U = M.schedule.kind === "event" ? M.schedule.delayMs : 0, H = M.schedule.timing.kind === "range" ? M.schedule.timing.range.endMs - M.schedule.timing.range.startMs : 0, Y = c.feedbackTimeMs + U + (v.mode === "sequence" ? S : 0), Q = Y + H;
        if (v.wait === "all" && H > 0 && (h = !0), v.mode === "sequence" && (S += U + H), M.category === "data") {
          const j = T1(M.spec, s, i);
          j.ok && j.value.changed && M.spec.type === "modifyVariable" && r.onVariableChanged?.(M.spec.variableId, c.sceneId, c.depth + 1);
        } else if (M.category === "audio")
          r.onAudioAction?.(M);
        else if (M.category === "navigation")
          r.onNavigationAction?.(M);
        else if (M.category === "activity")
          r.onActivityAction?.(M, c.activityId);
        else {
          const j = M.target.kind === "eventObject" ? c.objectId : M.target.kind === "object" ? M.target.objectId : void 0;
          r.onSpawnVisualAction?.(
            {
              action: M,
              targetObjectId: j,
              startedAtFeedbackMs: Y,
              endAtFeedbackMs: Q
            },
            v.wait
          );
        }
        r.onTrace?.({
          timestampMs: c.feedbackTimeMs,
          kind: "action",
          summary: \`Admitted \${M.category}:\${M.name}\`
        });
      }
    }
  }
  return { blockingFeedbackPending: h, admittedActions: f };
}
function Wg(s, i) {
  const c = [...s];
  let r = i || 1;
  for (let o = c.length - 1; o > 0; o--) {
    r = r * 1664525 + 1013904223 >>> 0;
    const f = r % (o + 1), h = c[o];
    c[o] = c[f], c[f] = h;
  }
  return c;
}
function Pg(s, i) {
  let c = i.normalizeUnicode !== !1 ? s.normalize("NFC") : s;
  return i.ignoreWhitespace ? c = c.trim().replace(/\\s+/g, " ") : c = c.trim(), i.caseSensitive || (c = c.toLocaleLowerCase(i.language || void 0), i.normalizeUnicode !== !1 && (c = c.normalize("NFC"))), c;
}
function V1(s) {
  const i = s.trim();
  if (!/^-?[0-9]+(?:\\.[0-9]+)?$/u.test(i)) return null;
  const c = Number(i);
  return Number.isFinite(c) ? c : null;
}
function ev(s, i, c) {
  for (const r of i)
    if (r.kind === "number") {
      const o = V1(s);
      if (o !== null && Math.abs(o - r.value) <= r.tolerance) return !0;
    } else {
      const o = Pg(s, c), f = Pg(r.value, c);
      if (o === f) return !0;
    }
  return !1;
}
function hv(s, i) {
  const c = (s % 360 + 360) % 360, r = (i % 360 + 360) % 360, o = Math.abs(c - r);
  return Math.min(o, 360 - o);
}
function tv(s, i, c) {
  const r = {
    activityId: s.id,
    activationId: $t("actv"),
    attemptId: $t("att"),
    status: "active",
    attempts: 0,
    correctCount: 0,
    incorrectCount: 0,
    enabledObjectIds: [...s.questionObjectIds],
    startedAtFeedbackMs: c
  };
  switch (s.kind) {
    case "tapClick":
      return { ...r, kind: "tapClick", selectedIds: [], tapHistory: [], exploredIds: [] };
    case "multipleChoice": {
      const o = s.config.options.map((f) => f.id);
      return {
        ...r,
        kind: "multipleChoice",
        selectedOptionIds: [],
        optionOrder: s.config.shuffle ? Wg(o, i) : o
      };
    }
    case "dragDrop":
      return { ...r, kind: "dragDrop", placements: [] };
    case "matchPairs":
      return { ...r, kind: "matchPairs", connections: [] };
    case "arrangeOrder":
      return {
        ...r,
        kind: "arrangeOrder",
        currentOrder: s.config.shuffle ? Wg(s.config.itemIds, i) : [...s.config.itemIds]
      };
    case "fillBlanks":
      return { ...r, kind: "fillBlanks", responses: {} };
    case "counting":
      return { ...r, kind: "counting", count: 0, countedIds: [] };
    case "drawingTracing":
      return { ...r, kind: "drawingTracing", strokes: [], coverage: 0, accuracy: 0 };
    case "coloring":
      return { ...r, kind: "coloring", regionColors: {} };
    case "voiceAnswer":
      return { ...r, kind: "voiceAnswer", phase: "ready" };
    case "puzzle":
      return {
        ...r,
        kind: "puzzle",
        placements: s.config.pieces.map((o, f) => ({
          objectId: o.objectId,
          position: s.config.shuffle ? { x: 240 + f % 4 * 220, y: 740 } : { x: o.targetPosition.x - 160, y: o.targetPosition.y },
          rotationDeg: 0,
          locked: !1
        }))
      };
    case "interactiveStory":
      return { ...r, kind: "interactiveStory", selectedChoiceIds: [] };
  }
}
function X1(s, i, c) {
  const r = [];
  for (const m of i)
    for (const b of m.segments)
      b.command.to && r.push(b.command.to);
  const o = s.flatMap((m) => m.points);
  if (r.length === 0 || o.length === 0)
    return { coverage: 0, accuracy: 0 };
  let f = 0;
  for (const m of r)
    o.some((y) => Math.hypot(y.x - m.x, y.y - m.y) <= c * 2) && f++;
  let h = 0;
  for (const m of o)
    r.some((y) => Math.hypot(m.x - y.x, m.y - y.y) <= c * 2) && h++;
  return {
    coverage: f / r.length,
    accuracy: h / o.length
  };
}
function L1(s, i, c) {
  if (i.status !== "active" && i.status !== "feedback") return i;
  if (s.kind === "tapClick" && i.kind === "tapClick" && c.kind === "tapObject") {
    if (!s.config.objectIds.includes(c.objectId)) return i;
    const r = [...i.tapHistory, c.objectId], o = i.exploredIds.includes(c.objectId) ? i.exploredIds : [...i.exploredIds, c.objectId];
    let f = [...i.selectedIds];
    if (s.config.selection.mode === "single")
      f = s.config.selection.allowDeselect && f.includes(c.objectId) ? [] : [c.objectId];
    else if (s.config.selection.mode === "multiple") {
      if (f.includes(c.objectId) && s.config.selection.allowDeselect)
        f = f.filter((h) => h !== c.objectId);
      else if (!f.includes(c.objectId)) {
        const h = s.config.selection.limit;
        (!h || f.length < h) && f.push(c.objectId);
      }
    }
    return { ...i, selectedIds: f, tapHistory: r, exploredIds: o, lastAnswer: c.objectId };
  }
  if (s.kind === "multipleChoice" && i.kind === "multipleChoice" && c.kind === "selectOption") {
    if (!s.config.options.some((f) => f.id === c.optionId)) return i;
    let o = [...i.selectedOptionIds];
    if (s.config.selection.mode === "single")
      o = s.config.selection.allowDeselect && o.includes(c.optionId) ? [] : [c.optionId];
    else if (o.includes(c.optionId) && s.config.selection.allowDeselect)
      o = o.filter((f) => f !== c.optionId);
    else if (!o.includes(c.optionId)) {
      const f = s.config.selection.limit;
      (!f || o.length < f) && o.push(c.optionId);
    }
    return { ...i, selectedOptionIds: o, lastAnswer: c.optionId };
  }
  if (s.kind === "dragDrop" && i.kind === "dragDrop") {
    if (c.kind === "placeDraggable") {
      if (!s.config.draggableIds.includes(c.draggableId)) return i;
      const r = s.config.targets.find((h) => h.objectId === c.targetId);
      if (!r) return i;
      const o = i.placements.filter((h) => h.targetId === c.targetId);
      if (r.capacity !== void 0 && o.length >= r.capacity)
        return i;
      const f = i.placements.filter((h) => h.sourceId !== c.draggableId);
      return {
        ...i,
        placements: [...f, { sourceId: c.draggableId, targetId: c.targetId }],
        lastAnswer: \`\${c.draggableId}->\${c.targetId}\`
      };
    }
    if (c.kind === "removePlacement")
      return {
        ...i,
        placements: i.placements.filter((r) => r.sourceId !== c.draggableId)
      };
  }
  if (s.kind === "matchPairs" && i.kind === "matchPairs") {
    if (c.kind === "connectPair") {
      if (!s.config.sourceIds.includes(c.sourceId) || !s.config.targetIds.includes(c.targetId) || i.connections.some(
        (f) => f.sourceId === c.sourceId && f.targetId === c.targetId
      )) return i;
      let o = [...i.connections];
      return s.config.allowMultiplePerSource || (o = o.filter((f) => f.sourceId !== c.sourceId)), s.config.allowMultiplePerTarget || (o = o.filter((f) => f.targetId !== c.targetId)), o.push({ sourceId: c.sourceId, targetId: c.targetId }), { ...i, connections: o };
    }
    if (c.kind === "removePair" && s.config.allowRemove)
      return {
        ...i,
        connections: i.connections.filter(
          (r) => !(r.sourceId === c.sourceId && r.targetId === c.targetId)
        )
      };
  }
  if (s.kind === "arrangeOrder" && i.kind === "arrangeOrder" && c.kind === "reorderItem") {
    const r = [...i.currentOrder];
    if (c.fromIndex < 0 || c.fromIndex >= r.length || c.toIndex < 0 || c.toIndex >= r.length)
      return i;
    const [o] = r.splice(c.fromIndex, 1);
    return o && r.splice(c.toIndex, 0, o), { ...i, currentOrder: r };
  }
  if (s.kind === "fillBlanks" && i.kind === "fillBlanks" && c.kind === "setBlank")
    return {
      ...i,
      responses: { ...i.responses, [c.blankId]: c.value },
      lastAnswer: c.value
    };
  if (s.kind === "counting" && i.kind === "counting") {
    if (c.kind === "countTap") {
      if (!s.config.countableIds.includes(c.objectId) || s.config.preventDuplicates && i.countedIds.includes(c.objectId))
        return i;
      const r = i.count + s.config.step;
      return s.config.max !== void 0 && r > s.config.max ? i : {
        ...i,
        count: r,
        countedIds: i.countedIds.includes(c.objectId) ? i.countedIds : [...i.countedIds, c.objectId],
        lastAnswer: r
      };
    }
    if (c.kind === "countDelta") {
      const r = i.count + c.delta;
      return r < s.config.min || s.config.max !== void 0 && r > s.config.max ? i : { ...i, count: r, lastAnswer: r };
    }
  }
  if (s.kind === "drawingTracing" && i.kind === "drawingTracing") {
    if (c.kind === "addStroke") {
      const r = [...i.strokes, c.stroke], o = X1(
        r,
        s.config.referenceStrokes,
        s.config.tolerancePx
      );
      return { ...i, strokes: r, ...o };
    }
    if (c.kind === "clearStrokes")
      return { ...i, strokes: [], coverage: 0, accuracy: 0 };
  }
  if (s.kind === "coloring" && i.kind === "coloring" && c.kind === "colorRegion")
    return {
      ...i,
      regionColors: { ...i.regionColors, [c.regionId]: c.color.toUpperCase() },
      lastAnswer: c.color.toUpperCase()
    };
  if (s.kind === "voiceAnswer" && i.kind === "voiceAnswer" && c.kind === "voicePhase")
    return {
      ...i,
      phase: c.phase,
      transcript: c.transcript ?? i.transcript,
      errorReason: c.errorReason,
      lastAnswer: c.transcript ?? i.lastAnswer
    };
  if (s.kind === "puzzle" && i.kind === "puzzle" && c.kind === "placePuzzlePiece") {
    const r = s.config.pieces.find((y) => y.objectId === c.objectId);
    if (!r || i.placements.some((y) => y.objectId === c.objectId && y.locked)) return i;
    const o = Math.hypot(
      c.position.x - r.targetPosition.x,
      c.position.y - r.targetPosition.y
    ), f = hv(c.rotationDeg, r.targetRotationDeg), h = o <= s.config.snapDistance && f <= s.config.rotationToleranceDeg, m = h ? { ...r.targetPosition } : c.position, b = h ? r.targetRotationDeg : c.rotationDeg;
    return {
      ...i,
      placements: i.placements.map(
        (y) => y.objectId === c.objectId ? {
          ...y,
          position: m,
          rotationDeg: b,
          locked: s.config.lockCompleted && h
        } : y
      )
    };
  }
  return s.kind === "interactiveStory" && i.kind === "interactiveStory" && c.kind === "chooseStory" ? {
    ...i,
    selectedChoiceIds: [c.choiceId],
    lastAnswer: c.choiceId
  } : i;
}
function el(s, i) {
  switch (s.kind) {
    case "tapClick": {
      if (i.kind !== "tapClick") return { grade: "incorrect", requiredSatisfied: !1 };
      const c = s.config.validation;
      if (c.kind === "none") {
        const r = s.config.requiredObjectIds;
        return { grade: "ungraded", requiredSatisfied: r ? r.every((f) => i.exploredIds.includes(f)) : !0 };
      }
      if (c.kind === "correctObjects") {
        if (c.match === "any") {
          const m = i.selectedIds.length === 1 && c.correctObjectIds.includes(i.selectedIds[0]);
          return { grade: m ? "correct" : "incorrect", requiredSatisfied: m };
        }
        const r = new Set(c.correctObjectIds), o = new Set(i.selectedIds), f = i.selectedIds.some((m) => !r.has(m));
        return r.size === o.size && !f ? { grade: "correct", requiredSatisfied: !0 } : !f && o.size > 0 ? { grade: "partial", requiredSatisfied: !1 } : { grade: "incorrect", requiredSatisfied: !1 };
      }
      if (c.kind === "sequence") {
        const r = c.objectIds, o = i.tapHistory;
        if (o.length === 0) return { grade: "incorrect", requiredSatisfied: !1 };
        for (let f = 0; f < o.length; f++)
          if (o[f] !== r[f]) return { grade: "incorrect", requiredSatisfied: !1 };
        return o.length === r.length ? { grade: "correct", requiredSatisfied: !0 } : { grade: "partial", requiredSatisfied: !1 };
      }
      if (c.kind === "tapCount") {
        const o = (c.unique ? i.exploredIds.length : i.tapHistory.length) >= c.requiredCount;
        return { grade: o ? "correct" : "incorrect", requiredSatisfied: o };
      }
      return { grade: "ungraded", requiredSatisfied: !0 };
    }
    case "multipleChoice": {
      if (i.kind !== "multipleChoice") return { grade: "incorrect", requiredSatisfied: !1 };
      if (s.config.grading.kind === "ungraded")
        return { grade: "ungraded", requiredSatisfied: i.selectedOptionIds.length > 0 };
      const c = new Set(s.config.grading.correctOptionIds), r = new Set(i.selectedOptionIds), o = i.selectedOptionIds.some((f) => !c.has(f));
      return !o && r.size === c.size ? { grade: "correct", requiredSatisfied: !0 } : !o && r.size > 0 && r.size < c.size ? { grade: "partial", requiredSatisfied: !1 } : { grade: "incorrect", requiredSatisfied: !1 };
    }
    case "dragDrop": {
      if (i.kind !== "dragDrop") return { grade: "incorrect", requiredSatisfied: !1 };
      if (s.config.grading === "free") {
        const o = i.placements.length >= s.config.requiredPlacements;
        return { grade: o ? "ungraded" : "partial", requiredSatisfied: o };
      }
      let c = 0, r = 0;
      for (const o of i.placements) {
        const f = s.config.targets.find((h) => h.objectId === o.targetId);
        f && f.acceptedObjectIds.includes(o.sourceId) ? c++ : r++;
      }
      return r === 0 && c >= s.config.requiredPlacements ? { grade: "correct", requiredSatisfied: !0 } : r > 0 ? { grade: "incorrect", requiredSatisfied: !1 } : { grade: "partial", requiredSatisfied: !1 };
    }
    case "matchPairs": {
      if (i.kind !== "matchPairs") return { grade: "incorrect", requiredSatisfied: !1 };
      const c = (f) => s.config.correctPairs.some(
        (h) => h.sourceId === f.sourceId && h.targetId === f.targetId
      );
      if (i.connections.some((f) => !c(f))) return { grade: "incorrect", requiredSatisfied: !1 };
      const o = i.connections.length >= s.config.requiredPairs;
      return { grade: o ? "correct" : "partial", requiredSatisfied: o };
    }
    case "arrangeOrder": {
      if (i.kind !== "arrangeOrder") return { grade: "incorrect", requiredSatisfied: !1 };
      const c = s.config.correctOrder, r = i.currentOrder;
      if (c.length === r.length && c.every((h, m) => r[m] === h)) return { grade: "correct", requiredSatisfied: !0 };
      const f = r.filter((h, m) => c[m] === h).length;
      return s.config.partialCorrectness && f > 0 ? { grade: "partial", requiredSatisfied: !1 } : { grade: "incorrect", requiredSatisfied: !1 };
    }
    case "fillBlanks": {
      if (i.kind !== "fillBlanks") return { grade: "incorrect", requiredSatisfied: !1 };
      if (!s.config.graded)
        return { grade: "ungraded", requiredSatisfied: s.config.blanks.every((f) => (i.responses[f.id] ?? "").trim().length > 0) };
      let c = !0, r = !1;
      for (const o of s.config.blanks) {
        const f = i.responses[o.id] ?? "";
        ev(f, o.acceptedAnswers, {
          caseSensitive: s.config.caseSensitive,
          ignoreWhitespace: s.config.ignoreWhitespace,
          normalizeUnicode: s.config.normalizeUnicode,
          language: s.config.language
        }) ? r = !0 : c = !1;
      }
      return c ? { grade: "correct", requiredSatisfied: !0 } : r ? { grade: "partial", requiredSatisfied: !1 } : { grade: "incorrect", requiredSatisfied: !1 };
    }
    case "counting": {
      if (i.kind !== "counting") return { grade: "incorrect", requiredSatisfied: !1 };
      const c = i.count === s.config.targetCount;
      return { grade: c ? "correct" : "incorrect", requiredSatisfied: c };
    }
    case "drawingTracing": {
      if (i.kind !== "drawingTracing") return { grade: "incorrect", requiredSatisfied: !1 };
      if (s.config.mode === "free")
        return { grade: "ungraded", requiredSatisfied: i.strokes.length > 0 };
      const c = i.coverage >= s.config.requiredCoverage, r = s.config.requiredAccuracy === void 0 || i.accuracy >= s.config.requiredAccuracy, o = c && r;
      return { grade: o ? "correct" : "incorrect", requiredSatisfied: o };
    }
    case "coloring": {
      if (i.kind !== "coloring") return { grade: "incorrect", requiredSatisfied: !1 };
      if (s.config.mode === "free")
        return { grade: "ungraded", requiredSatisfied: Object.keys(i.regionColors).length > 0 };
      const c = s.config.regions.every((r) => {
        const o = i.regionColors[r.id];
        return o ? r.expectedColors.map((f) => f.toUpperCase()).includes(o.toUpperCase()) : !1;
      });
      return { grade: c ? "correct" : "incorrect", requiredSatisfied: c };
    }
    case "voiceAnswer": {
      if (i.kind !== "voiceAnswer") return { grade: "incorrect", requiredSatisfied: !1 };
      if (s.config.grading === "pronunciation") return { grade: "ungraded", requiredSatisfied: !1, reasonCode: "assessment-unavailable" };
      if (s.config.grading === "ungraded")
        return { grade: "ungraded", requiredSatisfied: !!i.transcript?.trim() };
      const c = i.transcript ?? "";
      if (!c.trim()) return { grade: "incorrect", requiredSatisfied: !1 };
      const r = ev(c, s.config.acceptedAnswers, {
        caseSensitive: !1,
        ignoreWhitespace: !0,
        normalizeUnicode: !0,
        language: s.config.language
      });
      return { grade: r ? "correct" : "incorrect", requiredSatisfied: r };
    }
    case "puzzle": {
      if (i.kind !== "puzzle") return { grade: "incorrect", requiredSatisfied: !1 };
      const c = s.config.pieces.every((r) => {
        const o = i.placements.find((m) => m.objectId === r.objectId);
        if (!o) return !1;
        const f = Math.hypot(
          o.position.x - r.targetPosition.x,
          o.position.y - r.targetPosition.y
        ), h = hv(o.rotationDeg, r.targetRotationDeg);
        return f <= s.config.snapDistance && h <= s.config.rotationToleranceDeg;
      });
      return { grade: c ? "correct" : "incorrect", requiredSatisfied: c };
    }
    case "interactiveStory":
      return i.kind !== "interactiveStory" ? { grade: "incorrect", requiredSatisfied: !1 } : { grade: "ungraded", requiredSatisfied: i.selectedChoiceIds.length > 0 };
  }
}
function mv(s, i, c, r) {
  const o = c.activities[s.id], f = o?.kind === "interactiveStory" ? o.selectedChoiceIds : [];
  return s.config.choices.filter((h) => {
    if (!i.scenes[h.destinationSceneId] || h.destinationSceneId === r && !s.config.allowPreviousChoices || !s.config.allowPreviousChoices && f.includes(h.id)) return !1;
    if (h.condition) {
      const m = nl(h.condition, i, c);
      if (!m.ok || !m.value) return !1;
    }
    return !0;
  });
}
const G1 = 500, Q1 = 32;
class K1 {
  doc;
  compiled;
  session;
  activeEventActions = [];
  debugTrace = [];
  activeBlockingActivityId = null;
  pendingBarrier = null;
  lastNavigationNotice = null;
  activatedClipIds = /* @__PURE__ */ new Set();
  onlyScene;
  sceneEndedEmitted = !1;
  autoNavCount = 0;
  firstScene;
  testActivity;
  onAudioCallback;
  constructor(i, c = {}) {
    this.onlyScene = !!(c.onlyScene || c.testActivityId), this.doc = structuredClone(i), this.compiled = k1(this.doc), this.onAudioCallback = c.onAudioAction;
    const r = c.startSceneId && this.doc.scenes[c.startSceneId] ? c.startSceneId : this.doc.sceneOrder[0] ?? "";
    this.firstScene = r, this.testActivity = c.mode === "test" ? c.testActivityId : void 0, this.session = {
      id: $t("sess"),
      projectId: this.doc.id,
      projectRevision: this.doc.revision,
      generation: 1,
      mode: c.mode ?? "preview",
      status: r ? "playing" : "ended",
      sceneId: r,
      sceneTimeMs: 0,
      feedbackTimeMs: 0,
      activities: {},
      variables: {},
      lists: {},
      timers: {},
      completedExecutionKeys: [],
      sceneHistory: r ? [r] : [],
      randomSeed: c.randomSeed ?? 42
    }, this.initScopeData("session"), r && this.enterScene(r);
  }
  initScopeData(i, c) {
    for (const r of Object.values(this.doc.variables))
      r && (i === "session" || r.reset === "sceneEntry" && r.scope.kind === "scene" && r.scope.sceneId === c) && (this.session.variables[r.id] = r.initial);
    for (const r of Object.values(this.doc.lists))
      r && (i === "session" || r.reset === "sceneEntry" && r.scope.kind === "scene" && r.scope.sceneId === c) && (this.session.lists[r.id] = [...r.initial]);
    for (const r of Object.values(this.doc.timers))
      r && (i === "session" || r.reset === "sceneEntry" && r.scope.kind === "scene" && r.scope.sceneId === c) && (this.session.timers[r.id] = { running: !1, elapsedMs: 0 });
  }
  pushTrace(i) {
    this.debugTrace.push(i), this.debugTrace.length > G1 && this.debugTrace.shift();
  }
  getEventHooks() {
    return {
      onSpawnVisualAction: (i, c) => {
        this.activeEventActions.push({ ...i, wait: c });
      },
      onAudioAction: (i) => {
        this.onAudioCallback?.(i);
      },
      onNavigationAction: (i) => {
        if (i.category === "navigation")
          if (i.spec.type === "goToScene")
            this.requestNavigation(i.spec.sceneId);
          else if (i.spec.type === "nextScene") {
            const c = this.doc.sceneOrder.indexOf(this.session.sceneId), r = this.doc.sceneOrder[c + 1];
            r ? this.requestNavigation(r) : this.finishLesson();
          } else if (i.spec.type === "previousScene") {
            const c = this.session.sceneHistory[this.session.sceneHistory.length - 2];
            c && this.requestNavigation(c);
          } else i.spec.type === "finishLesson" && this.finishLesson();
      },
      onVariableChanged: (i, c, r) => {
        Kn(
          this.doc,
          this.session,
          {
            id: $t("evt"),
            sessionId: this.session.id,
            generation: this.session.generation,
            sceneId: c,
            sceneTimeMs: this.session.sceneTimeMs,
            feedbackTimeMs: this.session.feedbackTimeMs,
            payload: { kind: "variableChanged", variableId: i },
            depth: r
          },
          this.getEventHooks()
        );
      },
      onTrace: (i) => this.pushTrace(i)
    };
  }
  enterScene(i) {
    for (const r of Object.values(this.session.activities))
      r && r.status !== "completed" && (r.status = "cancelled");
    this.session.generation += 1, this.session.sceneId = i, this.session.sceneTimeMs = 0, this.session.status = "playing", this.activatedClipIds.clear(), this.activeBlockingActivityId = null, this.pendingBarrier = null, this.activeEventActions = [], this.sceneEndedEmitted = !1, this.initScopeData("sceneEntry", i), Kn(
      this.doc,
      this.session,
      {
        id: $t("evt"),
        sessionId: this.session.id,
        generation: this.session.generation,
        sceneId: i,
        feedbackTimeMs: this.session.feedbackTimeMs,
        payload: { kind: "sceneStarted" },
        depth: 0
      },
      this.getEventHooks()
    );
    const c = this.testActivity && this.compiled.scenes[i]?.interactiveItems.find((r) => r.activityId === this.testActivity);
    this.session.sceneTimeMs = c ? c.range.startMs : 0, this.processBoundariesAt(this.session.sceneTimeMs);
  }
  finishLesson() {
    this.session.status = "ended", this.activeBlockingActivityId = null, this.pendingBarrier = null;
  }
  requestNavigation(i) {
    if (this.onlyScene) {
      this.finishLesson();
      return;
    }
    if (!this.doc.scenes[i]) {
      this.pushTrace({
        timestampMs: this.session.feedbackTimeMs,
        kind: "error",
        summary: \`Invalid navigation target \${i}\`
      });
      return;
    }
    if (this.autoNavCount += 1, this.autoNavCount > Q1) {
      this.session.status = "error", this.pushTrace({
        timestampMs: this.session.feedbackTimeMs,
        kind: "error",
        summary: "Navigation loop budget exceeded"
      });
      return;
    }
    this.session.sceneHistory.push(i), this.enterScene(i);
  }
  get activeInputActivityId() {
    return this.activeBlockingActivityId ? this.activeBlockingActivityId : this.getCompiledScene()?.interactiveItems.filter((c) => c.activity.activation === "nonBlocking" && this.session.activities[c.activityId]?.status === "active" && this.session.sceneTimeMs >= c.range.startMs && this.session.sceneTimeMs < c.range.endMs)?.[0]?.activityId ?? null;
  }
  continueAfterFeedback() {
    const i = this.pendingBarrier;
    !i || this.session.status !== "waitingForActivity" || this.session.feedbackTimeMs < i.requiredActionEndMs || this.doc.activities[i.activityId]?.feedbackBarrier === "manualContinue" && (i.pendingCompletion = !0);
  }
  getCompiledScene() {
    return this.compiled.scenes[this.session.sceneId];
  }
  pause() {
    (this.session.status === "playing" || this.session.status === "waitingForActivity") && (this.session.status = "paused");
  }
  resume() {
    this.session.status === "paused" && (this.session.status = this.activeBlockingActivityId ? "waitingForActivity" : "playing");
  }
  restart() {
    const i = this.firstScene;
    this.session.activities = {}, this.session.feedbackTimeMs = 0, this.debugTrace = [], this.autoNavCount = 0, this.session.completedExecutionKeys = [], this.session.sceneHistory = i ? [i] : [], this.initScopeData("session"), i && this.enterScene(i);
  }
  step(i) {
    if (i <= 0) return;
    const c = this.session.status;
    if (c === "paused" || c === "ended" || c === "error" || c === "disposed")
      return;
    const r = this.session.feedbackTimeMs;
    this.session.feedbackTimeMs += i;
    let o = i;
    for (const y of Object.values(this.doc.timers)) {
      if (!y || y.clock !== "feedback") continue;
      const T = this.session.timers[y.id];
      T?.running && (T.elapsedMs += i);
    }
    if (this.pendingBarrier?.pendingCompletion && this.session.feedbackTimeMs >= this.pendingBarrier.requiredActionEndMs) {
      const y = this.pendingBarrier;
      if (o = Math.max(0, this.session.feedbackTimeMs - Math.max(r, y.requiredActionEndMs)), this.pendingBarrier = null, y.pendingCompletion) {
        const T = this.session.activities[y.activityId];
        if (T && (T.status = "completed"), this.activeBlockingActivityId = null, this.session.status = "playing", y.pendingNavigationSceneId === "finish") {
          this.finishLesson();
          return;
        } else if (y.pendingNavigationSceneId) {
          this.requestNavigation(y.pendingNavigationSceneId);
          return;
        }
      }
    }
    if (this.activeEventActions = this.activeEventActions.filter(
      (y) => !(y.action.endBehavior === "restore" && this.session.feedbackTimeMs >= y.endAtFeedbackMs)
    ), this.session.status !== "playing")
      return;
    const f = this.getCompiledScene();
    if (!f) {
      this.finishLesson();
      return;
    }
    const h = (y) => {
      const T = y - this.session.sceneTimeMs;
      this.session.sceneTimeMs = y;
      for (const v of Object.values(this.doc.timers)) {
        if (!v || v.clock !== "scene") continue;
        const S = this.session.timers[v.id];
        S?.running && (S.elapsedMs += T);
      }
    }, m = Math.min(f.durationMs, this.session.sceneTimeMs + o), b = f.boundaries.filter(
      (y) => y > this.session.sceneTimeMs && y <= m
    );
    for (const y of b)
      if (h(y), this.processBoundariesAt(y), this.session.status !== "playing")
        return;
    if (h(m), this.session.sceneTimeMs >= f.durationMs && !this.sceneEndedEmitted) {
      this.sceneEndedEmitted = !0;
      const y = this.session.generation;
      if (Kn(
        this.doc,
        this.session,
        {
          id: $t("evt"),
          sessionId: this.session.id,
          generation: this.session.generation,
          sceneId: f.id,
          sceneTimeMs: this.session.sceneTimeMs,
          feedbackTimeMs: this.session.feedbackTimeMs,
          payload: { kind: "sceneEnded" },
          depth: 0
        },
        this.getEventHooks()
      ), this.session.status === "playing" && this.session.generation === y) {
        const v = this.doc.scenes[f.id]?.nextSceneId ?? this.doc.sceneOrder[this.doc.sceneOrder.indexOf(f.id) + 1];
        v && this.doc.scenes[v] ? this.requestNavigation(v) : this.finishLesson();
      }
    }
  }
  processBoundariesAt(i) {
    const c = this.getCompiledScene();
    if (c)
      for (const r of c.interactiveItems) {
        if (r.range.endMs === i && r.activity.activation === "nonBlocking") {
          const o = this.session.activities[r.activityId];
          o?.status === "active" && (o.status = "cancelled");
        }
        if (!(this.testActivity && r.activityId !== this.testActivity) && r.range.startMs === i && !this.activatedClipIds.has(r.clipId)) {
          this.activatedClipIds.add(r.clipId);
          const o = tv(
            r.activity,
            this.session.randomSeed + r.orderIndex,
            this.session.feedbackTimeMs
          );
          if (this.session.activities[r.activityId] = o, (r.activity.activation === "blocking" || this.testActivity === r.activityId) && (this.activeBlockingActivityId = r.activityId, this.session.status = "waitingForActivity"), Kn(
            this.doc,
            this.session,
            {
              id: $t("evt"),
              sessionId: this.session.id,
              generation: this.session.generation,
              sceneId: c.id,
              feedbackTimeMs: this.session.feedbackTimeMs,
              payload: { kind: "activityActivated", activityId: r.activityId },
              activityId: r.activityId,
              activationId: o.activationId,
              attemptId: o.attemptId,
              depth: 0
            },
            this.getEventHooks()
          ), this.session.status === "waitingForActivity")
            return;
        }
      }
  }
  submitActivityInput(i, c) {
    if (this.session.status === "paused" || this.session.status === "ended") return;
    const r = this.doc.activities[i], o = this.session.activities[i];
    if (!(!r || !o || r.sceneId !== this.session.sceneId || o.status !== "active") && !(this.activeBlockingActivityId && this.activeBlockingActivityId !== i) && !(r.kind === "interactiveStory" && c.kind === "chooseStory" && !mv(r, this.doc, this.session, r.sceneId).some((f) => f.id === c.choiceId)))
      if (this.autoNavCount = 0, c.kind !== "submit") {
        const f = L1(r, o, c);
        if (f === o) return;
        this.session.activities[i] = f;
        const h = c.kind === "placeDraggable" ? "drop" : c.kind === "connectPair" ? "connect" : c.kind === "addStroke" ? "stroke" : c.kind === "countTap" || c.kind === "countDelta" ? "count" : "tap";
        if (Kn(
          this.doc,
          this.session,
          {
            id: $t("evt"),
            sessionId: this.session.id,
            generation: this.session.generation,
            sceneId: this.session.sceneId,
            sceneTimeMs: this.session.sceneTimeMs,
            feedbackTimeMs: this.session.feedbackTimeMs,
            payload: { kind: "activityInput", activityId: i, event: h },
            activityId: i,
            activationId: f.activationId,
            attemptId: f.attemptId,
            objectId: "objectId" in c ? c.objectId : void 0,
            depth: 0
          },
          this.getEventHooks()
        ), r.kind === "interactiveStory" && c.kind === "chooseStory") {
          const m = r.config.choices.find((b) => b.id === c.choiceId);
          if (m) {
            this.validateAndComplete(r, f, "objectId" in c ? c.objectId : void 0, m.destinationSceneId);
            return;
          }
        }
        r.submission.mode === "instant" && this.shouldAutoValidateOnInstant(r, f, c) && this.validateAndComplete(
          r,
          f,
          "objectId" in c ? c.objectId : void 0
        );
      } else
        this.validateAndComplete(r, o);
  }
  shouldAutoValidateOnInstant(i, c, r) {
    if (i.kind === "tapClick") return !0;
    if (i.kind === "multipleChoice") return i.config.selection.mode === "single";
    if (i.kind === "counting" && c.kind === "counting")
      return c.count >= i.config.targetCount;
    if (i.kind === "puzzle" && c.kind === "puzzle")
      return el(i, c).requiredSatisfied;
    if (i.kind === "dragDrop" && r.kind === "placeDraggable")
      return el(i, c).grade !== "partial";
    if (i.kind === "matchPairs" && r.kind === "connectPair") {
      const o = el(i, c);
      return o.grade === "correct" || o.grade === "incorrect";
    }
    return i.kind === "drawingTracing" && r.kind === "addStroke" || i.kind === "coloring" && r.kind === "colorRegion" ? el(i, c).requiredSatisfied : !1;
  }
  validateAndComplete(i, c, r, o) {
    c.status = "validating", c.attempts += 1, Kn(
      this.doc,
      this.session,
      {
        id: $t("evt"),
        sessionId: this.session.id,
        generation: this.session.generation,
        sceneId: this.session.sceneId,
        sceneTimeMs: this.session.sceneTimeMs,
        feedbackTimeMs: this.session.feedbackTimeMs,
        payload: { kind: "answerSubmitted", activityId: i.id },
        activityId: i.id,
        activationId: c.activationId,
        attemptId: c.attemptId,
        objectId: r,
        depth: 0
      },
      this.getEventHooks()
    );
    const f = el(i, c);
    c.lastResult = f.grade, f.grade === "correct" ? c.correctCount += 1 : f.grade === "incorrect" && (c.incorrectCount += 1);
    const h = this.activeEventActions.length;
    Kn(
      this.doc,
      this.session,
      {
        id: $t("evt"),
        sessionId: this.session.id,
        generation: this.session.generation,
        sceneId: this.session.sceneId,
        sceneTimeMs: this.session.sceneTimeMs,
        feedbackTimeMs: this.session.feedbackTimeMs,
        payload: { kind: "validationResult", activityId: i.id, result: f.grade },
        activityId: i.id,
        activationId: c.activationId,
        attemptId: c.attemptId,
        objectId: r,
        depth: 0
      },
      this.getEventHooks()
    );
    const b = this.activeEventActions.slice(h).filter((T) => T.wait === "all").reduce((T, v) => Math.max(T, v.endAtFeedbackMs), this.session.feedbackTimeMs);
    if (i.completion.kind === "submitted" || i.completion.kind === "correct" && (f.grade === "correct" || f.grade === "ungraded" && f.requiredSatisfied) || i.completion.kind === "allRequired" && f.requiredSatisfied || i.completion.kind === "manual" && f.requiredSatisfied || i.completion.kind === "condition" && (() => {
      const T = nl(i.completion.condition, this.doc, this.session);
      return T.ok && T.value;
    })()) {
      c.status = "feedback", Kn(
        this.doc,
        this.session,
        {
          id: $t("evt"),
          sessionId: this.session.id,
          generation: this.session.generation,
          sceneId: this.session.sceneId,
          sceneTimeMs: this.session.sceneTimeMs,
          feedbackTimeMs: this.session.feedbackTimeMs,
          payload: { kind: "activityCompleted", activityId: i.id },
          activityId: i.id,
          activationId: c.activationId,
          attemptId: c.attemptId,
          depth: 0
        },
        this.getEventHooks()
      );
      const T = this.activeEventActions.slice(h).filter((v) => v.wait === "all").reduce((v, S) => Math.max(v, S.endAtFeedbackMs), b);
      this.activeBlockingActivityId === i.id && (i.feedbackBarrier === "manualContinue" || i.feedbackBarrier === "afterBlockingActions" && T > this.session.feedbackTimeMs) ? this.pendingBarrier = {
        activityId: i.id,
        requiredActionEndMs: T,
        pendingCompletion: i.feedbackBarrier !== "manualContinue",
        pendingNavigationSceneId: o
      } : (c.status = "completed", this.activeBlockingActivityId = null, this.session.status = "playing", o && this.requestNavigation(o));
    } else {
      const T = i.retries.maximumAttempts;
      if (i.retries.allowed && (T === void 0 || c.attempts < T)) {
        if (c.status = "active", c.attemptId = $t("att"), i.retries.resetSelection) {
          const v = tv(i, this.session.randomSeed, c.startedAtFeedbackMs);
          this.session.activities[i.id] = {
            ...v,
            activationId: c.activationId,
            attemptId: c.attemptId,
            attempts: c.attempts,
            correctCount: c.correctCount,
            incorrectCount: c.incorrectCount,
            lastResult: c.lastResult
          };
        }
      } else
        c.status = "completed", this.activeBlockingActivityId = null, this.session.status = "playing";
    }
  }
  tapObject(i) {
    if (this.session.status === "paused" || this.session.status === "ended") return;
    this.autoNavCount = 0, Kn(
      this.doc,
      this.session,
      {
        id: $t("evt"),
        sessionId: this.session.id,
        generation: this.session.generation,
        sceneId: this.session.sceneId,
        sceneTimeMs: this.session.sceneTimeMs,
        feedbackTimeMs: this.session.feedbackTimeMs,
        payload: { kind: "objectTapped", objectId: i },
        objectId: i,
        depth: 0
      },
      this.getEventHooks()
    );
    const c = this.activeInputActivityId;
    if (c) {
      const r = this.doc.activities[c];
      if (r?.kind === "tapClick")
        this.submitActivityInput(r.id, { kind: "tapObject", objectId: i });
      else if (r?.kind === "counting")
        this.submitActivityInput(r.id, { kind: "countTap", objectId: i });
      else if (r?.kind === "multipleChoice") {
        const o = r.config.options.find((f) => f.objectId === i);
        o && this.submitActivityInput(r.id, { kind: "selectOption", optionId: o.id });
      } else if (r?.kind === "interactiveStory") {
        const o = r.config.choices.find((f) => f.objectId === i);
        o && this.submitActivityInput(r.id, { kind: "chooseStory", choiceId: o.id });
      }
    }
  }
  evaluateVisuals() {
    return B1(
      this.doc,
      this.session.sceneId,
      this.session.sceneTimeMs,
      this.session.feedbackTimeMs,
      this.activeEventActions
    );
  }
}
function nv(s, i) {
  return s ? s.kind === "solid" ? s.color : "url(#" + i + ")" : "none";
}
function av(s, i, c, r) {
  if (!s || s.kind === "solid") return null;
  const o = [...s.stops].sort((f, h) => f.offset - h.offset).map((f) => /* @__PURE__ */ N.jsx(
    "stop",
    {
      offset: f.offset,
      stopColor: f.color,
      stopOpacity: f.opacity
    },
    f.id
  ));
  return s.kind === "linearGradient" ? /* @__PURE__ */ N.jsx(
    "linearGradient",
    {
      id: i,
      gradientUnits: "userSpaceOnUse",
      x1: c + s.start.x,
      y1: r + s.start.y,
      x2: c + s.end.x,
      y2: r + s.end.y,
      children: o
    }
  ) : /* @__PURE__ */ N.jsx(
    "radialGradient",
    {
      id: i,
      gradientUnits: "userSpaceOnUse",
      cx: c + s.start.x,
      cy: r + s.start.y,
      r: Math.max(
        1e-3,
        Math.hypot(s.end.x - s.start.x, s.end.y - s.start.y)
      ),
      children: o
    }
  );
}
const Fo = ({
  artwork: s,
  onSelectNode: i,
  selectedNodeIds: c = [],
  opacity: r = 1
}) => {
  const o = n1.useId(), f = (h) => {
    const m = s.nodes[h];
    if (!m || !m.visible) return null;
    const b = o + "-fill-" + m.id, y = o + "-stroke-" + m.id, T = m.appearance.fills.find((pe) => pe.enabled), v = T ? nv(T.paint, b) : "none", S = T ? T.paint.opacity : 1, O = m.appearance.strokes.find(
      (pe) => pe.enabled !== !1
    ), M = O ? nv(O.paint, y) : "none", U = O ? O.width : 0, { x: H, y: Y } = m.transform.position, { width: Q, height: j } = m.transform.size, ne = H + Q / 2, de = Y + j / 2, he = m.transform.rotationDeg, G = m.transform.flipX ? -1 : 1, W = m.transform.flipY ? -1 : 1, Ce = [];
    he && Ce.push(\`rotate(\${he} \${ne} \${de})\`), (G !== 1 || W !== 1) && Ce.push(
      \`translate(\${ne} \${de}) scale(\${G} \${W}) translate(\${-ne} \${-de})\`
    );
    const K = Ce.length > 0 ? Ce.join(" ") : void 0, ue = c.includes(m.id), Qe = i ? (pe) => {
      pe.stopPropagation(), i(m.id, pe);
    } : void 0;
    if (m.kind === "group")
      return /* @__PURE__ */ N.jsx(
        "g",
        {
          transform: K,
          opacity: m.appearance.opacity,
          onMouseDown: Qe,
          children: m.childIds.map((pe) => f(pe))
        },
        m.id
      );
    let qe = null;
    if (m.kind === "shape") {
      const pe = m.geometry;
      if (pe.kind === "rectangle")
        qe = /* @__PURE__ */ N.jsx(
          "rect",
          {
            x: H,
            y: Y,
            width: Q,
            height: j,
            rx: pe.radius,
            fill: v,
            fillOpacity: S,
            stroke: M,
            strokeWidth: U
          }
        );
      else if (pe.kind === "ellipse")
        qe = /* @__PURE__ */ N.jsx(
          "ellipse",
          {
            cx: ne,
            cy: de,
            rx: Q / 2,
            ry: j / 2,
            fill: v,
            fillOpacity: S,
            stroke: M,
            strokeWidth: U
          }
        );
      else if (pe.kind === "polygon") {
        const De = pe.points.map((k) => \`\${H + k.x},\${Y + k.y}\`).join(" ");
        qe = /* @__PURE__ */ N.jsx(
          "polygon",
          {
            points: De,
            fill: v,
            fillOpacity: S,
            stroke: M,
            strokeWidth: U,
            strokeLinejoin: "round"
          }
        );
      } else if (pe.kind === "star") {
        const De = [], k = Math.max(3, pe.points), I = Math.min(Q, j) / 2, F = I * pe.innerRatio;
        for (let be = 0; be < k * 2; be++) {
          const ve = be % 2 === 0 ? I : F, Ke = Math.PI / k * be - Math.PI / 2;
          De.push(\`\${ne + Math.cos(Ke) * ve},\${de + Math.sin(Ke) * ve}\`);
        }
        qe = /* @__PURE__ */ N.jsx(
          "polygon",
          {
            points: De.join(" "),
            fill: v,
            fillOpacity: S,
            stroke: M,
            strokeWidth: U,
            strokeLinejoin: "round"
          }
        );
      } else if (pe.kind === "line")
        qe = /* @__PURE__ */ N.jsx(
          "line",
          {
            x1: H + pe.from.x,
            y1: Y + pe.from.y,
            x2: H + pe.to.x,
            y2: Y + pe.to.y,
            stroke: M !== "none" ? M : v,
            strokeWidth: U || 4,
            strokeLinecap: "round"
          }
        );
      else if (pe.kind === "path") {
        const De = pe.segments.map((k) => {
          const I = k.command;
          return I.kind === "M" ? \`M \${H + I.to.x} \${Y + I.to.y}\` : I.kind === "L" ? \`L \${H + I.to.x} \${Y + I.to.y}\` : I.kind === "Q" ? \`Q \${H + I.control.x} \${Y + I.control.y} \${H + I.to.x} \${Y + I.to.y}\` : I.kind === "C" ? \`C \${H + I.control1.x} \${Y + I.control1.y} \${H + I.control2.x} \${Y + I.control2.y} \${H + I.to.x} \${Y + I.to.y}\` : "Z";
        }).join(" ");
        qe = /* @__PURE__ */ N.jsx(
          "path",
          {
            d: De,
            fill: v,
            fillOpacity: S,
            fillRule: pe.fillRule,
            stroke: M,
            strokeWidth: U,
            strokeLinecap: "round",
            strokeLinejoin: "round"
          }
        );
      }
    } else m.kind === "text" && (qe = /* @__PURE__ */ N.jsx(
      "text",
      {
        x: ne,
        y: de,
        textAnchor: "middle",
        dominantBaseline: "central",
        fontFamily: m.style.fontFamily,
        fontSize: m.style.fontSize,
        fontWeight: m.style.fontWeight,
        fill: v,
        children: m.text.split(\`
\`).map((pe, De, k) => /* @__PURE__ */ N.jsx(
          "tspan",
          {
            x: ne,
            dy: De ? m.style.fontSize * m.style.lineHeight : -(k.length - 1) * m.style.fontSize * m.style.lineHeight / 2,
            children: pe || " "
          },
          De
        ))
      }
    ));
    return /* @__PURE__ */ N.jsxs(
      "g",
      {
        transform: K,
        opacity: m.appearance.opacity * r,
        strokeOpacity: O?.paint.opacity,
        onMouseDown: Qe,
        children: [
          (T?.paint.kind && T.paint.kind !== "solid" || O?.paint.kind && O.paint.kind !== "solid") && /* @__PURE__ */ N.jsxs("defs", { children: [
            av(T?.paint, b, H, Y),
            av(O?.paint, y, H, Y)
          ] }),
          qe,
          ue && /* @__PURE__ */ N.jsx(
            "rect",
            {
              x: H - 2,
              y: Y - 2,
              width: Q + 4,
              height: j + 4,
              fill: "none",
              stroke: "#B6A5FF",
              strokeWidth: 2,
              strokeDasharray: "4 3"
            }
          )
        ]
      },
      m.id
    );
  };
  return /* @__PURE__ */ N.jsx("g", { children: s.rootNodeIds.map((h) => f(h)) });
};
function $1(s) {
  const { ev: i } = s, c = i?.appearanceBlend;
  if (!i || !c) return /* @__PURE__ */ N.jsx(Bo, { ...s });
  const r = c.kind === "pose" ? { ...i, poseId: c.from } : { ...i, overrideAssetId: c.from };
  return /* @__PURE__ */ N.jsxs("g", { "data-transition": "crossfade", children: [
    /* @__PURE__ */ N.jsx("g", { opacity: 1 - c.progress, children: /* @__PURE__ */ N.jsx(Bo, { ...s, ev: r }) }),
    /* @__PURE__ */ N.jsx("g", { opacity: c.progress, children: /* @__PURE__ */ N.jsx(Bo, { ...s }) })
  ] });
}
function Bo({ doc: s, obj: i, ev: c, transform: r, session: o }) {
  const f = i.kind === "image" ? s.assets[c?.overrideAssetId ?? i.assetId] : void 0, h = ov(
    f?.kind === "image" ? f.source.blobId : void 0
  ), { x: m, y: b } = r.position, { width: y, height: T } = r.size, v = m + y / 2, S = b + T / 2;
  let O = null;
  if (i.kind === "character") {
    const M = s.assets[i.assetId], U = c?.poseId ?? i.poseOverrideId ?? (M?.kind === "character" ? M.defaultPoseId : void 0), H = U ? s.poses[U] : void 0, Y = H ? s.artworks[H.artworkId] : M?.kind === "character" ? s.artworks[M.originalArtworkId] : void 0;
    Y && (O = /* @__PURE__ */ N.jsx(
      "svg",
      {
        "aria-label": H ? i.name + " · " + H.name : i.name,
        x: m,
        y: b,
        width: y,
        height: T,
        viewBox: \`0 0 \${Y.artboard.width} \${Y.artboard.height}\`,
        children: /* @__PURE__ */ N.jsx(Fo, { artwork: Y })
      }
    ));
  } else if (i.kind === "artwork") {
    const M = s.assets[c?.overrideAssetId ?? i.assetId], U = M?.kind === "artwork" ? s.artworks[M.artworkId] : void 0;
    U && (O = /* @__PURE__ */ N.jsx(
      "svg",
      {
        x: m,
        y: b,
        width: y,
        height: T,
        viewBox: \`0 0 \${U.artboard.width} \${U.artboard.height}\`,
        children: /* @__PURE__ */ N.jsx(Fo, { artwork: U })
      }
    ));
  } else if (i.kind === "shape") {
    const M = i.appearance.fills[0], U = c?.overrideColor ?? (M && M.enabled && M.paint.kind === "solid" ? M.paint.color : "none"), H = i.appearance.strokes[0], Y = H && H.enabled !== !1 && H.paint.kind === "solid" ? H.paint.color : "none", Q = H && H.enabled !== !1 ? H.width : 0;
    if (i.geometry.kind === "ellipse")
      O = /* @__PURE__ */ N.jsx(
        "ellipse",
        {
          cx: v,
          cy: S,
          rx: y / 2,
          ry: T / 2,
          fill: U,
          stroke: Y,
          strokeWidth: Q
        }
      );
    else if (i.geometry.kind === "rectangle")
      O = /* @__PURE__ */ N.jsx(
        "rect",
        {
          x: m,
          y: b,
          width: y,
          height: T,
          rx: i.geometry.radius,
          fill: U,
          stroke: Y,
          strokeWidth: Q
        }
      );
    else if (i.geometry.kind === "star") {
      const j = [], ne = i.geometry.points, de = Math.min(y, T) / 2, he = de * i.geometry.innerRatio;
      for (let G = 0; G < ne * 2; G++) {
        const W = G % 2 === 0 ? de : he, Ce = Math.PI / ne * G - Math.PI / 2;
        j.push(\`\${v + Math.cos(Ce) * W},\${S + Math.sin(Ce) * W}\`);
      }
      O = /* @__PURE__ */ N.jsx(
        "polygon",
        {
          points: j.join(" "),
          fill: U,
          stroke: Y,
          strokeWidth: Q
        }
      );
    } else if (i.geometry.kind === "polygon") {
      const j = i.geometry.points.map((ne) => \`\${m + ne.x},\${b + ne.y}\`).join(" ");
      O = /* @__PURE__ */ N.jsx("polygon", { points: j, fill: U, stroke: Y, strokeWidth: Q });
    }
  } else if (i.kind === "text") {
    const M = c?.overrideColor ?? (i.appearance.fills[0]?.paint.kind === "solid" ? i.appearance.fills[0].paint.color : "#1E293B"), U = c?.overrideText ?? i.text, H = i.style.align === "left" ? m : i.style.align === "right" ? m + y : v, Y = i.style.align === "left" ? "start" : i.style.align === "right" ? "end" : "middle";
    if (c?.textUnits && c.textUnits.length > 0 && !c.overrideText) {
      const Q = U.split(\`
\`), j = i.style.fontSize * i.style.lineHeight, ne = S - (Q.length - 1) * j / 2, de = i.style.fontSize * 0.56 + i.style.letterSpacing, he = /* @__PURE__ */ new Map();
      for (const G of c.textUnits) {
        const W = he.get(G.lineIndex) ?? [];
        W.push(G), he.set(G.lineIndex, W);
      }
      O = /* @__PURE__ */ N.jsx("g", { "aria-label": U, children: Q.map((G, W) => {
        const Ce = he.get(W) ?? [], K = G.length * de;
        let ue = i.style.align === "left" ? m : i.style.align === "right" ? m + y - K : v - K / 2;
        const Qe = ne + W * j;
        return /* @__PURE__ */ N.jsx("g", { children: Ce.map((qe, pe) => {
          const De = qe.text.length * de, k = ue + De / 2;
          return ue += De, /* @__PURE__ */ N.jsx(
            "text",
            {
              x: k,
              y: Qe,
              textAnchor: "middle",
              dominantBaseline: "central",
              fontFamily: i.style.fontFamily,
              fontSize: i.style.fontSize,
              fontWeight: i.style.fontWeight,
              fontStyle: i.style.italic ? "italic" : "normal",
              textDecoration: i.style.underline ? "underline" : void 0,
              letterSpacing: i.style.letterSpacing || void 0,
              fill: M,
              opacity: qe.opacity,
              transform: \`translate(\${qe.offsetX} \${qe.offsetY}) rotate(\${qe.rotationDeg} \${k} \${Qe}) translate(\${k} \${Qe}) scale(\${qe.scale}) translate(\${-k} \${-Qe})\`,
              children: qe.text
            },
            pe
          );
        }) }, W);
      }) });
    } else
      O = /* @__PURE__ */ N.jsx(
        "text",
        {
          x: H,
          y: S,
          textAnchor: Y,
          dominantBaseline: "central",
          fontFamily: i.style.fontFamily,
          fontSize: i.style.fontSize,
          fontWeight: i.style.fontWeight,
          fontStyle: i.style.italic ? "italic" : "normal",
          textDecoration: i.style.underline ? "underline" : void 0,
          letterSpacing: i.style.letterSpacing || void 0,
          fill: M,
          children: U.split(\`
\`).map((Q, j, ne) => /* @__PURE__ */ N.jsx(
            "tspan",
            {
              x: H,
              dy: j ? i.style.fontSize * i.style.lineHeight : -(ne.length - 1) * i.style.fontSize * i.style.lineHeight / 2,
              children: Q || " "
            },
            j
          ))
        }
      );
  } else if (i.kind === "dataDisplay") {
    const M = i.appearance.fills[0]?.paint.kind === "solid" ? i.appearance.fills[0].paint.color : "#312E81", U = o ? cs(i.binding, s, o) : void 0, H = i.binding.kind === "variable" ? s.variables[i.binding.variableId]?.initial : void 0, Y = A1(
      U?.ok ? U.value : H,
      i.format.prefix,
      i.format.suffix
    );
    O = /* @__PURE__ */ N.jsx(
      "text",
      {
        x: i.style.align === "right" ? m + y : i.style.align === "left" ? m : v,
        y: S,
        textAnchor: i.style.align === "right" ? "end" : i.style.align === "left" ? "start" : "middle",
        dominantBaseline: "central",
        fontFamily: i.style.fontFamily,
        fontSize: i.style.fontSize,
        fontWeight: i.style.fontWeight,
        fontStyle: i.style.italic ? "italic" : "normal",
        textDecoration: i.style.underline ? "underline" : void 0,
        letterSpacing: i.style.letterSpacing || void 0,
        fill: M,
        children: Y
      }
    );
  } else i.kind === "image" && h && (O = /* @__PURE__ */ N.jsx(
    "image",
    {
      href: h,
      x: m,
      y: b,
      width: y,
      height: T,
      preserveAspectRatio: i.fit === "stretch" ? "none" : i.fit === "fill" ? "xMidYMid slice" : "xMidYMid meet"
    }
  ));
  return O;
}
function J1(s) {
  return s.kind === "shape" || s.kind === "text" || s.kind === "dataDisplay" ? s.appearance.effects : s.appearanceOverride?.effects ?? [];
}
function iv(s) {
  const i = (c) => Math.max(0, Math.min(255, Math.round(c))).toString(16).padStart(2, "0").toUpperCase();
  return \`#\${i(s.r)}\${i(s.g)}\${i(s.b)}\`;
}
function F1(s, i) {
  const c = J1(s), r = i?.effectParamOverrides;
  return r ? c.map((o) => {
    const f = r[o.id];
    return !f || !("params" in o) ? o : { ...o, params: f };
  }) : c;
}
function W1(s, i, c) {
  if (!s || s.enabled === !1) return;
  const { rotationX: r, rotationY: o, rotationZ: f, depth: h } = s.params;
  if (r === 0 && o === 0 && f === 0 && h === 0)
    return;
  const m = (K) => K * Math.PI / 180, b = Math.cos(m(r)), y = Math.sin(m(r)), T = Math.cos(m(o)), v = Math.sin(m(o)), S = Math.cos(m(f)), O = Math.sin(m(f)), M = S * T, U = S * v * y - O * b, H = O * T, Y = O * v * y + S * b, Q = 1e3, j = Q / Math.max(100, Q - h), ne = M * j, de = H * j, he = U * j, G = Y * j, W = i - ne * i - he * c, Ce = c - de * i - G * c;
  return \`matrix(\${ne.toFixed(5)} \${de.toFixed(5)} \${he.toFixed(5)} \${G.toFixed(5)} \${W.toFixed(3)} \${Ce.toFixed(3)})\`;
}
function gv(s) {
  return s.some(
    (i) => i.enabled !== !1 && (i.kind === "innerShadow" || i.kind === "dropShadow" || i.kind === "layerBlur" || i.kind === "noise" || i.kind === "texture")
  );
}
const P1 = ({ filterId: s, effects: i }) => {
  const c = i.filter((h) => h.enabled !== !1);
  if (!gv(c)) return null;
  let r = 0, o = "SourceGraphic";
  const f = [];
  for (const h of c) {
    r += 1;
    const m = \`eff_\${r}\`;
    if (h.kind === "texture" && h.params.radius > 0) {
      const b = (0.04 / Math.max(0.1, h.params.size.x)).toFixed(4), y = (0.04 / Math.max(0.1, h.params.size.y)).toFixed(4), T = \`\${m}_tex\`, v = \`\${m}_disp\`;
      f.push(
        /* @__PURE__ */ N.jsx(
          "feTurbulence",
          {
            type: "turbulence",
            baseFrequency: \`\${b} \${y}\`,
            numOctaves: 2,
            seed: h.params.seed,
            result: T
          },
          \`\${m}_t\`
        ),
        /* @__PURE__ */ N.jsx(
          "feDisplacementMap",
          {
            in: o,
            in2: T,
            scale: h.params.radius * 2,
            xChannelSelector: "R",
            yChannelSelector: "G",
            result: h.params.clipToShape ? v : m
          },
          \`\${m}_d\`
        )
      ), h.params.clipToShape && f.push(
        /* @__PURE__ */ N.jsx(
          "feComposite",
          {
            in: v,
            in2: "SourceAlpha",
            operator: "in",
            result: m
          },
          \`\${m}_c\`
        )
      ), o = m;
    } else if (h.kind === "layerBlur") {
      const b = h.params.mode === "uniform" ? h.params.radius : (h.params.start + h.params.end) / 2;
      b > 0 && (f.push(
        /* @__PURE__ */ N.jsx(
          "feGaussianBlur",
          {
            in: o,
            stdDeviation: b / 2,
            result: m
          },
          m
        )
      ), o = m);
    } else if (h.kind === "noise" && h.params.density > 0) {
      const b = (0.35 / Math.max(0.1, h.params.size.x)).toFixed(4), y = (0.35 / Math.max(0.1, h.params.size.y)).toFixed(4), T = h.params.mode === "multi" ? h.params.opacity * h.params.density : h.params.monoColor.a * h.params.density, v = \`\${m}_n\`, S = \`\${m}_nc\`, O = \`\${m}_nm\`;
      if (f.push(
        /* @__PURE__ */ N.jsx(
          "feTurbulence",
          {
            type: "fractalNoise",
            baseFrequency: \`\${b} \${y}\`,
            numOctaves: 2,
            seed: h.params.seed,
            result: v
          },
          \`\${m}_t\`
        )
      ), h.params.mode === "multi")
        f.push(
          /* @__PURE__ */ N.jsx(
            "feColorMatrix",
            {
              in: v,
              type: "matrix",
              values: \`1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 \${T.toFixed(3)} 0\`,
              result: S
            },
            \`\${m}_m\`
          )
        );
      else {
        const M = h.params.monoColor, U = (M.r / 255).toFixed(3), H = (M.g / 255).toFixed(3), Y = (M.b / 255).toFixed(3);
        f.push(
          /* @__PURE__ */ N.jsx(
            "feColorMatrix",
            {
              in: v,
              type: "matrix",
              values: \`0 0 0 0 \${U}  0 0 0 0 \${H}  0 0 0 0 \${Y}  0 0 0 \${T.toFixed(3)} 0\`,
              result: S
            },
            \`\${m}_m\`
          )
        );
      }
      f.push(
        /* @__PURE__ */ N.jsx("feComposite", { in: S, in2: "SourceAlpha", operator: "in", result: O }, \`\${m}_clip\`),
        /* @__PURE__ */ N.jsxs("feMerge", { result: m, children: [
          /* @__PURE__ */ N.jsx("feMergeNode", { in: o }),
          /* @__PURE__ */ N.jsx("feMergeNode", { in: O })
        ] }, \`\${m}_merge\`)
      ), o = m;
    } else if (h.kind === "innerShadow") {
      const b = iv(h.params.color), y = \`\${m}_off\`, T = \`\${m}_blur\`, v = \`\${m}_inv\`, S = \`\${m}_flood\`, O = \`\${m}_col\`, M = \`\${m}_clip\`;
      f.push(
        /* @__PURE__ */ N.jsx("feOffset", { in: "SourceAlpha", dx: h.params.offset.x, dy: h.params.offset.y, result: y }, \`\${m}_o\`),
        /* @__PURE__ */ N.jsx("feGaussianBlur", { in: y, stdDeviation: h.params.blur / 2, result: T }, \`\${m}_b\`),
        /* @__PURE__ */ N.jsx("feComposite", { in: "SourceAlpha", in2: T, operator: "out", result: v }, \`\${m}_i\`),
        /* @__PURE__ */ N.jsx("feFlood", { floodColor: b, floodOpacity: h.params.color.a, result: S }, \`\${m}_f\`),
        /* @__PURE__ */ N.jsx("feComposite", { in: S, in2: v, operator: "in", result: O }, \`\${m}_ci\`),
        /* @__PURE__ */ N.jsx("feComposite", { in: O, in2: "SourceAlpha", operator: "in", result: M }, \`\${m}_ca\`),
        /* @__PURE__ */ N.jsxs("feMerge", { result: m, children: [
          /* @__PURE__ */ N.jsx("feMergeNode", { in: o }),
          /* @__PURE__ */ N.jsx("feMergeNode", { in: M })
        ] }, \`\${m}_m\`)
      ), o = m;
    } else if (h.kind === "dropShadow") {
      const b = iv(h.params.color), y = h.params.spread, T = y !== 0 ? \`\${m}_morph\` : "SourceAlpha";
      y !== 0 && f.push(
        /* @__PURE__ */ N.jsx(
          "feMorphology",
          {
            in: "SourceAlpha",
            operator: y > 0 ? "dilate" : "erode",
            radius: Math.abs(y),
            result: T
          },
          \`\${m}_sp\`
        )
      );
      const v = \`\${m}_off\`, S = \`\${m}_blur\`, O = \`\${m}_flood\`, M = \`\${m}_col\`, U = \`\${m}_mask\`;
      f.push(
        /* @__PURE__ */ N.jsx("feOffset", { in: T, dx: h.params.offset.x, dy: h.params.offset.y, result: v }, \`\${m}_o\`),
        /* @__PURE__ */ N.jsx("feGaussianBlur", { in: v, stdDeviation: h.params.blur / 2, result: S }, \`\${m}_b\`),
        /* @__PURE__ */ N.jsx("feFlood", { floodColor: b, floodOpacity: h.params.color.a, result: O }, \`\${m}_f\`),
        /* @__PURE__ */ N.jsx("feComposite", { in: O, in2: S, operator: "in", result: M }, \`\${m}_ci\`)
      );
      let H = M;
      h.params.showBehindTransparentAreas || (f.push(
        /* @__PURE__ */ N.jsx("feComposite", { in: M, in2: "SourceAlpha", operator: "out", result: U }, \`\${m}_out\`)
      ), H = U), f.push(
        /* @__PURE__ */ N.jsxs("feMerge", { result: m, children: [
          /* @__PURE__ */ N.jsx("feMergeNode", { in: H }),
          /* @__PURE__ */ N.jsx("feMergeNode", { in: o })
        ] }, \`\${m}_m\`)
      ), o = m;
    }
  }
  return f.length === 0 ? null : /* @__PURE__ */ N.jsx("defs", { children: /* @__PURE__ */ N.jsx(
    "filter",
    {
      id: s,
      x: "-50%",
      y: "-50%",
      width: "200%",
      height: "200%",
      colorInterpolationFilters: "sRGB",
      children: f
    }
  ) });
}, eb = ({ x: s, y: i, width: c, height: r, effects: o }) => {
  const f = Ne.useRef(null), h = o.find(
    (b) => b.kind === "backgroundBlur" && b.enabled !== !1
  ), m = h ? h.params.mode === "uniform" ? h.params.radius : (h.params.start + h.params.end) / 2 : 0;
  return Ne.useLayoutEffect(() => {
    const b = f.current;
    b && b.style.setProperty("--cs-bg-blur", \`\${Math.max(0, m)}px\`);
  }, [m]), !h || m <= 0 ? null : /* @__PURE__ */ N.jsx("foreignObject", { x: s, y: i, width: c, height: r, className: "cs-backdrop-blur-fo", children: /* @__PURE__ */ N.jsx("div", { ref: f, className: "cs-backdrop-blur" }) });
};
function tb({ activity: s, run: i, submit: c, paused: r }) {
  const o = Ne.useRef(null), f = Ne.useRef(null), [h, m] = Ne.useState(""), b = () => {
    f.current && clearTimeout(f.current);
    const S = o.current;
    S && (o.current = null, S.onresult = null, S.onerror = null, S.onend = null, S.abort());
  };
  if (Ne.useEffect(() => (r && b(), b), [r, i.attemptId]), s.config.grading === "pronunciation") return /* @__PURE__ */ N.jsx("div", { className: "cs-activity-hud", role: "status", children: "This lesson requires a pronunciation assessment provider." });
  const y = (S) => {
    b(), c({ kind: "voicePhase", phase: "failed", errorReason: S });
  }, T = (S) => {
    S.trim() && (b(), c({ kind: "voicePhase", phase: "finished", transcript: S }), c({ kind: "submit" }));
  }, v = () => {
    if (o.current) {
      b(), c({ kind: "voicePhase", phase: "ready" });
      return;
    }
    const S = window, O = S.SpeechRecognition ?? S.webkitSpeechRecognition;
    if (!O) {
      y("Speech recognition is unavailable in this browser.");
      return;
    }
    const M = new O();
    o.current = M, M.lang = s.config.language, M.interimResults = !1, M.onresult = (U) => {
      if (o.current !== M) return;
      const H = Array.from(U.results).find((Y) => Y.isFinal);
      H?.[0].transcript.trim() && T(H[0].transcript);
    }, M.onerror = () => y("Could not recognize speech. Try again."), M.onend = () => y("No final transcript received.");
    try {
      M.start(), c({ kind: "voicePhase", phase: "listening" }), f.current = setTimeout(() => y("Listening timed out."), Math.max(1, Math.min(s.config.recordingLimitMs, s.config.recognitionTimeoutMs)));
    } catch {
      y("Microphone access is unavailable.");
    }
  };
  return /* @__PURE__ */ N.jsxs("div", { className: "cs-activity-hud", children: [
    /* @__PURE__ */ N.jsxs("button", { className: "cs-btn cs-btn--primary", disabled: r, onClick: v, children: [
      /* @__PURE__ */ N.jsx(m1, { size: 15 }),
      o.current ? "Stop listening" : "Speak answer"
    ] }),
    i.errorReason && /* @__PURE__ */ N.jsx("span", { role: "status", children: i.errorReason }),
    s.config.textFallback && /* @__PURE__ */ N.jsxs("form", { onSubmit: (S) => {
      S.preventDefault(), T(h);
    }, children: [
      /* @__PURE__ */ N.jsx("input", { "aria-label": "Typed answer", className: "cs-activity-hud__input", value: h, onChange: (S) => m(S.target.value) }),
      /* @__PURE__ */ N.jsx("button", { className: "cs-btn", disabled: r || !h.trim(), children: "Submit" })
    ] })
  ] });
}
const nb = ({
  project: s,
  mode: i,
  startSceneId: c,
  testActivityId: r,
  onlyScene: o,
  showDiagnosticsToggle: f = !1
}) => {
  const h = Ne.useMemo(
    () => new K1(s, { mode: i, startSceneId: c, testActivityId: r, onlyScene: o }),
    [s, i, c, r, o]
  ), [, m] = Ne.useState(0), [b, y] = Ne.useState(!1), [T, v] = Ne.useState(null), [S, O] = Ne.useState(null), [M, U] = Ne.useState("#EF4444"), [H, Y] = Ne.useState(!1), Q = Ne.useRef(0);
  Ne.useEffect(() => {
    let k = performance.now();
    const I = (F) => {
      const be = Math.min(100, F - k);
      k = F, h.step(be), m((ve) => ve + 1), Q.current = requestAnimationFrame(I);
    };
    return Q.current = requestAnimationFrame(I), () => cancelAnimationFrame(Q.current);
  }, [h]);
  const j = h.session, ne = s.scenes[j.sceneId], de = Ne.useMemo(() => dv(s, j.sceneId), [s, j.sceneId]), he = h.evaluateVisuals(), G = s.settings.canvas.width, W = s.settings.canvas.height, Ce = h.activeInputActivityId, K = Ce ? s.activities[Ce] : void 0, ue = Ce ? j.activities[Ce] : void 0, Qe = ne?.background.kind === "asset" ? s.assets[ne.background.assetId] : void 0, qe = Qe?.kind === "artwork" ? s.artworks[Qe.artworkId] : void 0, pe = (de?.visualItems ?? []).map((k) => s.objects[k.objectId]).filter((k) => !!k), De = (k) => {
    const I = he[k.id];
    if (!I || !I.visible) return null;
    const F = ue?.kind === "puzzle" ? ue.placements.find((Je) => Je.objectId === k.id) : void 0, be = ue?.kind === "dragDrop" ? ue.placements.find((Je) => Je.sourceId === k.id) : void 0, ve = be && he[be.targetId]?.transform, Ke = F ? { ...I.transform, position: F.position, rotationDeg: F.rotationDeg } : ve ? { ...I.transform, position: { x: ve.position.x + (ve.size.width - I.transform.size.width) / 2, y: ve.position.y + (ve.size.height - I.transform.size.height) / 2 } } : I.transform, kt = K?.kind === "coloring" && K.config.regions.find((Je) => Je.objectId === k.id), yn = kt && ue?.kind === "coloring" ? ue.regionColors[kt.id] : void 0, x = () => {
      kt && K ? h.submitActivityInput(K.id, { kind: "colorRegion", regionId: kt.id, color: M }) : h.tapObject(k.id);
    }, { x: B, y: ae } = Ke.position, { width: ie, height: Me } = Ke.size, Se = B + ie / 2, ke = ae + Me / 2, ee = Ke.rotationDeg + I.offsetRotationDeg, ce = (Ke.flipX ? -1 : 1) * (Ke.scale?.x ?? 1) * I.squashX, on = (Ke.flipY ? -1 : 1) * (Ke.scale?.y ?? 1) * I.squashY, ea = F1(k, I), ta = ea.find(
      (Je) => Je.kind === "transform3d"
    ), qt = W1(ta, Se, ke), tt = \`cs-player-eff-\${k.id}\`, Ze = gv(ea), Jt = \`translate(\${I.offsetX} \${I.offsetY}) rotate(\${ee} \${Se} \${ke}) translate(\${Se} \${ke}) scale(\${ce} \${on}) translate(\${-Se} \${-ke})\${qt ? \` \${qt}\` : ""}\`;
    return /* @__PURE__ */ N.jsxs(
      "g",
      {
        transform: Jt,
        opacity: I.opacity,
        className: "cs-player-obj",
        role: "button",
        "aria-label": k.name,
        tabIndex: 0,
        onKeyDown: (Je) => {
          (Je.key === "Enter" || Je.key === " ") && (Je.preventDefault(), x());
        },
        onPointerDown: (Je) => {
          if (!F || F.locked || !K) return;
          const na = Je.currentTarget.ownerSVGElement?.getScreenCTM();
          if (!na) return;
          const Da = new DOMPoint(Je.clientX, Je.clientY).matrixTransform(na.inverse()), Ft = Je.currentTarget;
          Ft.setPointerCapture(Je.pointerId);
          const ri = (oi) => {
            const ll = new DOMPoint(oi.clientX, oi.clientY).matrixTransform(na.inverse());
            h.submitActivityInput(K.id, { kind: "placePuzzlePiece", objectId: k.id, position: { x: F.position.x + ll.x - Da.x, y: F.position.y + ll.y - Da.y }, rotationDeg: F.rotationDeg }), Ft.removeEventListener("pointercancel", ja);
          }, ja = () => Ft.removeEventListener("pointerup", ri);
          Ft.addEventListener("pointerup", ri, { once: !0 }), Ft.addEventListener("pointercancel", ja, { once: !0 });
        },
        onClick: x,
        children: [
          /* @__PURE__ */ N.jsx(P1, { filterId: tt, effects: ea }),
          /* @__PURE__ */ N.jsx(eb, { x: B, y: ae, width: ie, height: Me, effects: ea }),
          /* @__PURE__ */ N.jsx("g", { filter: Ze ? \`url(#\${tt})\` : void 0, children: /* @__PURE__ */ N.jsx($1, { doc: s, obj: k, ev: yn ? { ...I, overrideColor: yn } : I, transform: Ke, session: j }) }),
          I.highlight && /* @__PURE__ */ N.jsx(i1, { effect: I.highlight, transform: Ke })
        ]
      },
      k.id
    );
  };
  return /* @__PURE__ */ N.jsxs("div", { className: "cs-player", children: [
    de?.audioItems.map((k) => {
      const I = s.assets[k.clip.assetId], F = de.audioItems.some((be) => be.track.audio?.solo);
      return I?.kind === "audio" && /* @__PURE__ */ N.jsx(
        u1,
        {
          item: k,
          asset: I,
          sceneTime: j.sceneTimeMs,
          playing: j.status === "playing" && (!F || !!k.track.audio?.solo)
        },
        k.clipId
      );
    }),
    /* @__PURE__ */ N.jsxs("div", { className: "cs-player__bar", children: [
      /* @__PURE__ */ N.jsxs("div", { className: "cs-player__controls", children: [
        /* @__PURE__ */ N.jsxs(
          "button",
          {
            type: "button",
            className: "cs-btn cs-btn--sm cs-btn--primary",
            onClick: () => j.status === "paused" ? h.resume() : h.pause(),
            children: [
              j.status === "paused" ? /* @__PURE__ */ N.jsx(p1, { size: 14 }) : /* @__PURE__ */ N.jsx(v1, { size: 14 }),
              /* @__PURE__ */ N.jsx("span", { children: j.status === "paused" ? "Resume" : "Pause" })
            ]
          }
        ),
        /* @__PURE__ */ N.jsxs("button", { type: "button", className: "cs-btn cs-btn--sm", onClick: () => h.restart(), children: [
          /* @__PURE__ */ N.jsx(Gg, { size: 14 }),
          /* @__PURE__ */ N.jsx("span", { children: "Restart" })
        ] }),
        /* @__PURE__ */ N.jsxs("span", { className: "cs-player__status", children: [
          ne?.name ?? "Ended",
          " · ",
          j.status
        ] })
      ] }),
      /* @__PURE__ */ N.jsxs("div", { className: "cs-player__controls", children: [
        /* @__PURE__ */ N.jsxs("span", { className: "cs-player__time tabular-nums", children: [
          "Scene ",
          (j.sceneTimeMs / 1e3).toFixed(1),
          "s / ",
          ((de?.durationMs ?? 0) / 1e3).toFixed(1),
          "s"
        ] }),
        f && /* @__PURE__ */ N.jsxs(
          "button",
          {
            type: "button",
            className: \`cs-btn cs-btn--sm \${b ? "cs-btn--primary" : ""}\`,
            onClick: () => y((k) => !k),
            children: [
              /* @__PURE__ */ N.jsx(d1, { size: 14 }),
              /* @__PURE__ */ N.jsx("span", { children: "Trace" })
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ N.jsxs("div", { className: "cs-player__stage-wrap", children: [
      /* @__PURE__ */ N.jsxs("svg", { className: "cs-player__svg", viewBox: \`0 0 \${G} \${W}\`, children: [
        ne?.background.kind === "solid" ? /* @__PURE__ */ N.jsx("rect", { x: 0, y: 0, width: G, height: W, fill: ne.background.color }) : qe ? /* @__PURE__ */ N.jsx("svg", { x: 0, y: 0, width: G, height: W, viewBox: \`0 0 \${qe.artboard.width} \${qe.artboard.height}\`, preserveAspectRatio: "xMidYMid slice", children: /* @__PURE__ */ N.jsx(Fo, { artwork: qe }) }) : /* @__PURE__ */ N.jsx("rect", { x: 0, y: 0, width: G, height: W, fill: "#F8FAFC" }),
        pe.map((k) => De(k)),
        /* @__PURE__ */ N.jsx(a1, { states: he, width: G, height: W, included: pe.map((k) => k.id) }),
        K?.kind === "drawingTracing" && ue?.kind === "drawingTracing" && s.objects[K.config.regionObjectId] && /* @__PURE__ */ N.jsx(
          l1,
          {
            activity: K,
            run: ue,
            region: s.objects[K.config.regionObjectId],
            submit: (k) => h.submitActivityInput(K.id, { kind: "addStroke", stroke: k })
          },
          ue.attemptId
        )
      ] }),
      K && ue && ue.status !== "completed" && /* @__PURE__ */ N.jsxs("div", { className: "cs-player__activity-overlay", children: [
        K.feedbackBarrier === "manualContinue" && ue.status === "feedback" && /* @__PURE__ */ N.jsx(
          "button",
          {
            className: "cs-btn cs-btn--primary",
            disabled: j.feedbackTimeMs < (h.pendingBarrier?.requiredActionEndMs ?? 0),
            onClick: () => h.continueAfterFeedback(),
            children: "Continue"
          }
        ),
        K.kind === "multipleChoice" && ue.kind === "multipleChoice" && /* @__PURE__ */ N.jsx("div", { className: "cs-activity-hud", children: ue.optionOrder.map((k) => {
          const I = K.config.options.find((F) => F.id === k);
          return I && /* @__PURE__ */ N.jsx(
            "button",
            {
              className: "cs-btn",
              "aria-pressed": ue.selectedOptionIds.includes(k),
              onClick: () => h.submitActivityInput(K.id, { kind: "selectOption", optionId: k }),
              children: s.objects[I.objectId]?.name
            },
            k
          );
        }) }),
        ue.kind === "counting" && /* @__PURE__ */ N.jsxs("output", { className: "cs-activity-hud", children: [
          "Count ",
          ue.count
        ] }),
        K.kind === "puzzle" && ue.kind === "puzzle" && K.config.allowRotation && /* @__PURE__ */ N.jsx("div", { className: "cs-activity-hud", children: ue.placements.map((k) => /* @__PURE__ */ N.jsxs(
          "button",
          {
            className: "cs-btn",
            disabled: k.locked,
            onClick: () => h.submitActivityInput(K.id, { ...k, kind: "placePuzzlePiece", rotationDeg: (k.rotationDeg + 15) % 360 }),
            children: [
              "Rotate ",
              s.objects[k.objectId]?.name
            ]
          },
          k.objectId
        )) }),
        K.submission.mode === "manual" && !["fillBlanks", "voiceAnswer", "arrangeOrder"].includes(K.kind) && /* @__PURE__ */ N.jsx("button", { className: "cs-btn cs-btn--primary", onClick: () => h.submitActivityInput(K.id, { kind: "submit" }), children: "Check answer" }),
        K.kind === "fillBlanks" && ue.kind === "fillBlanks" && /* @__PURE__ */ N.jsxs("div", { className: "cs-activity-hud", children: [
          K.config.blanks.map((k) => /* @__PURE__ */ N.jsx(
            "input",
            {
              type: "text",
              className: "cs-activity-hud__input",
              placeholder: k.placeholder || "Type answer…",
              value: ue.responses[k.id] ?? "",
              onCompositionStart: () => Y(!0),
              onCompositionEnd: (I) => {
                Y(!1), h.submitActivityInput(K.id, {
                  kind: "setBlank",
                  blankId: k.id,
                  value: I.target.value
                });
              },
              onChange: (I) => h.submitActivityInput(K.id, {
                kind: "setBlank",
                blankId: k.id,
                value: I.target.value
              }),
              onKeyDown: (I) => {
                I.key === "Enter" && !H && h.submitActivityInput(K.id, { kind: "submit" });
              }
            },
            k.id
          )),
          /* @__PURE__ */ N.jsx(
            "button",
            {
              type: "button",
              className: "cs-btn cs-btn--primary",
              onClick: () => h.submitActivityInput(K.id, { kind: "submit" }),
              children: "Check Answer"
            }
          )
        ] }),
        K.kind === "arrangeOrder" && ue.kind === "arrangeOrder" && /* @__PURE__ */ N.jsxs("div", { className: "cs-activity-hud", children: [
          ue.currentOrder.map((k, I) => /* @__PURE__ */ N.jsxs(
            "button",
            {
              type: "button",
              className: "cs-btn",
              onClick: () => h.submitActivityInput(K.id, {
                kind: "reorderItem",
                fromIndex: I,
                toIndex: (I + 1) % ue.currentOrder.length
              }),
              children: [
                s.objects[k]?.name ?? k,
                " ↻"
              ]
            },
            k
          )),
          /* @__PURE__ */ N.jsx(
            "button",
            {
              type: "button",
              className: "cs-btn cs-btn--primary",
              onClick: () => h.submitActivityInput(K.id, { kind: "submit" }),
              children: "Submit Order"
            }
          )
        ] }),
        K.kind === "dragDrop" && ue.kind === "dragDrop" && /* @__PURE__ */ N.jsxs("div", { className: "cs-activity-hud", children: [
          K.config.draggableIds.map((k) => /* @__PURE__ */ N.jsxs(
            "button",
            {
              type: "button",
              className: \`cs-btn \${S === k ? "cs-btn--primary" : ""}\`,
              onClick: () => O(k),
              children: [
                "Pick: ",
                s.objects[k]?.name ?? k
              ]
            },
            k
          )),
          S && K.config.targets.map((k) => /* @__PURE__ */ N.jsxs(
            "button",
            {
              type: "button",
              className: "cs-btn",
              onClick: () => {
                h.submitActivityInput(K.id, {
                  kind: "placeDraggable",
                  draggableId: S,
                  targetId: k.objectId
                }), O(null);
              },
              children: [
                "Drop on ",
                s.objects[k.objectId]?.name ?? k.objectId
              ]
            },
            k.objectId
          ))
        ] }),
        K.kind === "matchPairs" && ue.kind === "matchPairs" && /* @__PURE__ */ N.jsxs("div", { className: "cs-activity-hud", children: [
          K.config.sourceIds.map((k) => /* @__PURE__ */ N.jsx(
            "button",
            {
              type: "button",
              className: \`cs-btn \${T === k ? "cs-btn--primary" : ""}\`,
              onClick: () => v(k),
              children: s.objects[k]?.name ?? k
            },
            k
          )),
          T && K.config.targetIds.map((k) => /* @__PURE__ */ N.jsxs(
            "button",
            {
              type: "button",
              className: "cs-btn",
              onClick: () => {
                h.submitActivityInput(K.id, {
                  kind: "connectPair",
                  sourceId: T,
                  targetId: k
                }), v(null);
              },
              children: [
                "→ ",
                s.objects[k]?.name ?? k
              ]
            },
            k
          ))
        ] }),
        K.kind === "coloring" && ue.kind === "coloring" && /* @__PURE__ */ N.jsxs("div", { className: "cs-activity-hud", children: [
          K.config.palette.map((k) => /* @__PURE__ */ N.jsx(
            "button",
            {
              type: "button",
              className: \`cs-btn \${M === k ? "cs-btn--primary" : ""}\`,
              onClick: () => U(k),
              children: k
            },
            k
          )),
          K.config.regions.map((k) => /* @__PURE__ */ N.jsxs(
            "button",
            {
              type: "button",
              className: "cs-btn",
              onClick: () => h.submitActivityInput(K.id, {
                kind: "colorRegion",
                regionId: k.id,
                color: M
              }),
              children: [
                "Fill ",
                k.id
              ]
            },
            k.id
          ))
        ] }),
        K.kind === "voiceAnswer" && ue.kind === "voiceAnswer" && /* @__PURE__ */ N.jsx(
          tb,
          {
            activity: K,
            run: ue,
            paused: j.status === "paused",
            submit: (k) => h.submitActivityInput(K.id, k)
          },
          ue.attemptId
        ),
        K.kind === "interactiveStory" && /* @__PURE__ */ N.jsx("div", { className: "cs-activity-hud", children: mv(K, s, j, j.sceneId).map((k) => /* @__PURE__ */ N.jsx(
          "button",
          {
            type: "button",
            className: "cs-btn cs-btn--primary",
            onClick: () => h.submitActivityInput(K.id, {
              kind: "chooseStory",
              choiceId: k.id
            }),
            children: s.objects[k.objectId]?.name ?? k.id
          },
          k.id
        )) })
      ] }),
      j.status === "ended" && /* @__PURE__ */ N.jsxs("div", { className: "cs-player__ended", children: [
        /* @__PURE__ */ N.jsx("h3", { children: "Lesson Complete" }),
        /* @__PURE__ */ N.jsxs("button", { type: "button", className: "cs-btn cs-btn--primary", onClick: () => h.restart(), children: [
          /* @__PURE__ */ N.jsx(Gg, { size: 15 }),
          /* @__PURE__ */ N.jsx("span", { children: "Play Again" })
        ] })
      ] })
    ] }),
    b && /* @__PURE__ */ N.jsx("div", { className: "cs-player__debug", children: /* @__PURE__ */ N.jsxs("div", { className: "cs-player__debug-cols", children: [
      /* @__PURE__ */ N.jsxs("div", { children: [
        /* @__PURE__ */ N.jsx("strong", { children: "Variables:" }),
        " ",
        Object.entries(j.variables).map(([k, I]) => \`\${s.variables[k]?.name ?? k}=\${String(I)}\`).join(", ") || "none"
      ] }),
      /* @__PURE__ */ N.jsxs("div", { children: [
        /* @__PURE__ */ N.jsxs("strong", { children: [
          "Events (",
          h.debugTrace.length,
          "):"
        ] }),
        " ",
        h.debugTrace.slice(-5).map((k) => k.summary).join(" → ")
      ] })
    ] }) })
  ] });
};
async function ab() {
  const s = xp.createRoot(document.getElementById("root"));
  try {
    const i = await fetch("./lesson.json");
    if (!i.ok) throw new Error("Could not load lesson.json.");
    const c = t1(await i.json());
    if (!c.ok || !c.document) throw new Error("The lesson is invalid.");
    const r = c.document;
    document.title = r.name, document.documentElement.lang = r.settings.language, s.render(/* @__PURE__ */ N.jsx(nb, { project: r, mode: "player" }));
  } catch (i) {
    s.render(/* @__PURE__ */ N.jsx("p", { role: "alert", children: i instanceof Error ? i.message : "Could not open lesson." }));
  }
}
ab();
`,e=`.cs-backdrop-blur-fo{pointer-events:none;overflow:hidden}.cs-backdrop-blur{inline-size:100%;block-size:100%;backdrop-filter:blur(var(--cs-bg-blur, 0px));-webkit-backdrop-filter:blur(var(--cs-bg-blur, 0px))}.cs-player{display:flex;flex-direction:column;inline-size:100%;block-size:100%;background:var(--cs-bg-workspace)}.cs-player__bar{display:flex;align-items:center;justify-content:space-between;padding:var(--cs-space-2) var(--cs-space-4);background:var(--cs-bg-panel);border-block-end:1px solid var(--cs-border)}.cs-player__controls{display:flex;align-items:center;gap:var(--cs-space-2)}.cs-player__status{font-size:var(--cs-text-control);color:var(--cs-text-secondary)}.cs-player__time{font-size:var(--cs-text-control);color:var(--cs-accent-strong)}.cs-player__stage-wrap{flex:1;position:relative;display:flex;align-items:center;justify-content:center;padding:var(--cs-space-4);background:var(--cs-bg-canvas);overflow:hidden}.cs-player__svg{max-inline-size:100%;max-block-size:100%;aspect-ratio:16/9;border:1px solid var(--cs-border-strong);border-radius:var(--cs-radius-md);box-shadow:0 12px 36px #00000080}.cs-player__activity-overlay{position:absolute;inset-block-end:var(--cs-space-5);inset-inline:0;display:flex;justify-content:center;pointer-events:none}.cs-player__ended{position:absolute;padding:var(--cs-space-5);background:var(--cs-bg-panel);border:1px solid var(--cs-border-strong);border-radius:var(--cs-radius-lg);box-shadow:var(--cs-shadow-dialog);display:flex;flex-direction:column;align-items:center;gap:var(--cs-space-3)}.cs-player__ended h3{margin:0}.cs-player__debug{padding:var(--cs-space-2) var(--cs-space-4);background:var(--cs-bg-elevated);border-block-start:1px solid var(--cs-border);font-size:var(--cs-text-meta);color:var(--cs-text-secondary)}.cs-player__debug-cols{display:flex;flex-direction:column;gap:4px}.cs-player-obj{cursor:pointer}.cs-activity-hud{pointer-events:auto;display:flex;flex-wrap:wrap;align-items:center;gap:var(--cs-space-2);padding:var(--cs-space-2) var(--cs-space-3);background:var(--cs-bg-panel);border:1px solid var(--cs-accent);border-radius:var(--cs-radius-lg);box-shadow:var(--cs-shadow-popover)}.cs-activity-hud__input{block-size:36px;padding-inline:var(--cs-space-3);background:var(--cs-bg-input);border:1px solid var(--cs-border);border-radius:var(--cs-radius-md);color:var(--cs-text);font-size:15px}.cs-player__drawing-area,.cs-player-obj{touch-action:none}.cs-player__drawing-area{cursor:crosshair}.cs-activity-hud button[aria-pressed=true]{outline:2px solid var(--cs-accent)}:root{--cs-bg-workspace: #14141C;--cs-bg-canvas: #101017;--cs-bg-panel: #1C1C26;--cs-bg-elevated: #242430;--cs-bg-input: #181820;--cs-bg-hover: #2C2C3A;--cs-bg-selected: #3D3459;--cs-border: #343440;--cs-border-strong: #505063;--cs-accent: #8B7CF6;--cs-accent-hover: #A192FF;--cs-accent-strong: #B6A5FF;--cs-on-accent: #14141C;--cs-text: #F2F2F5;--cs-text-secondary: #9B9BAA;--cs-text-muted: #6F6F80;--cs-focus: #B6A5FF;--cs-success: #56B89D;--cs-warning: #E5B65D;--cs-danger: #E57373;--cs-info: #91B7F8;--cs-clip-visual: #51447C;--cs-clip-interactive: #66532E;--cs-clip-audio: #305B54;--cs-clip-label: #F2F2F5;--cs-playhead: #B6A5FF;color-scheme:dark}:root{--cs-space-1: 4px;--cs-space-2: 8px;--cs-space-3: 12px;--cs-space-4: 16px;--cs-space-5: 24px;--cs-space-6: 32px;--cs-radius-sm: 4px;--cs-radius-md: 6px;--cs-radius-lg: 8px;--cs-shadow-popover: 0 8px 24px rgba(0, 0, 0, .45);--cs-shadow-dialog: 0 16px 40px rgba(0, 0, 0, .55);--cs-transition-fast: .12s cubic-bezier(.2, 0, 0, 1);--cs-transition-panel: .18s cubic-bezier(.2, 0, 0, 1)}:root{--cs-font-sans: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans Tamil", "Kohinoor Tamil", system-ui, sans-serif;--cs-font-mono: ui-monospace, "SFMono-Regular", Menlo, Monaco, Consolas, monospace;--cs-text-project-title: 15px;--cs-text-panel-heading: 14px;--cs-text-section-heading: 13px;--cs-text-label: 13px;--cs-text-control: 12px;--cs-text-meta: 11px;--cs-text-dialog-title: 18px}:root{--cs-topbar-height: 52px;--cs-rail-width: 52px;--cs-design-rail-width: 48px;--cs-toolbar-height: 40px;--cs-panel-width: 320px;--cs-panel-min-width: 280px;--cs-panel-max-width: 420px;--cs-timeline-height: 260px;--cs-track-height: 36px;--cs-control-height: 32px;--cs-control-height-sm: 28px;--cs-control-height-lg: 36px}*,*:before,*:after{box-sizing:border-box}html,body,#root{margin:0;padding:0;inline-size:100%;block-size:100%;background-color:var(--cs-bg-workspace);color:var(--cs-text);font-family:var(--cs-font-sans);font-size:var(--cs-text-label);line-height:1.4;-webkit-font-smoothing:antialiased;overflow:hidden}button,input,select,textarea{font-family:inherit;color:inherit}button{cursor:pointer}.tabular-nums{font-variant-numeric:tabular-nums}@media(prefers-reduced-motion:reduce){:root{--cs-transition-fast: 0ms;--cs-transition-panel: 0ms}}:focus-visible{outline:2px solid var(--cs-focus);outline-offset:2px}.cs-sr-only{position:absolute;inline-size:1px;block-size:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}.cs-btn{display:inline-flex;align-items:center;justify-content:center;gap:var(--cs-space-1);block-size:var(--cs-control-height);padding-inline:var(--cs-space-3);border-radius:var(--cs-radius-md);border:1px solid var(--cs-border);background:var(--cs-bg-elevated);color:var(--cs-text);font-size:var(--cs-text-control);font-weight:500;white-space:nowrap}.cs-btn:hover:not(:disabled){background:var(--cs-bg-hover)}.cs-btn:disabled{opacity:.45;cursor:not-allowed}.cs-btn--sm{block-size:var(--cs-control-height-sm);padding-inline:var(--cs-space-2)}.cs-btn--primary{background:var(--cs-accent);border-color:var(--cs-accent);color:var(--cs-on-accent);font-weight:600}.cs-btn--primary:hover:not(:disabled){background:var(--cs-accent-hover)}.cs-btn--danger{border-color:var(--cs-danger);color:var(--cs-danger)}.cs-tool-btn{display:inline-flex;align-items:center;justify-content:center;inline-size:28px;block-size:28px;border:1px solid transparent;border-radius:var(--cs-radius-sm);background:transparent;color:var(--cs-text-secondary)}.cs-tool-btn:hover{background:var(--cs-bg-hover);color:var(--cs-text)}.cs-tool-btn--active{background:var(--cs-bg-selected);border-color:var(--cs-accent);color:var(--cs-accent-strong)}.cs-tool-btn--danger:hover{color:var(--cs-danger)}.cs-route-loading{display:grid;place-items:center;min-height:48px;color:var(--cs-text-secondary)}.cs-modal-backdrop{position:fixed;inset:0;z-index:1000;display:flex;align-items:center;justify-content:center;background:#0a0a10b8;padding:var(--cs-space-4)}.cs-modal{display:flex;flex-direction:column;max-block-size:90vh;background:var(--cs-bg-panel);border:1px solid var(--cs-border-strong);border-radius:var(--cs-radius-lg);box-shadow:var(--cs-shadow-dialog);overflow:hidden}.cs-modal--sm{inline-size:min(420px,100%)}.cs-modal--md{inline-size:min(640px,100%)}.cs-modal--lg{inline-size:min(960px,100%)}.cs-modal--xl{inline-size:min(1200px,100%);block-size:min(820px,90vh)}.cs-modal__header{display:flex;align-items:center;justify-content:space-between;padding:var(--cs-space-3) var(--cs-space-4);border-block-end:1px solid var(--cs-border)}.cs-modal__title{margin:0;font-size:var(--cs-text-dialog-title);font-weight:600;color:var(--cs-text)}.cs-modal__close{display:inline-flex;align-items:center;justify-content:center;inline-size:28px;block-size:28px;border:none;border-radius:var(--cs-radius-sm);background:transparent;color:var(--cs-text-secondary)}.cs-modal__close:hover{background:var(--cs-bg-hover);color:var(--cs-text)}.cs-modal__body{flex:1;overflow:auto;padding:var(--cs-space-4)}.cs-modal__footer{display:flex;align-items:center;justify-content:flex-end;gap:var(--cs-space-2);padding:var(--cs-space-3) var(--cs-space-4);border-block-start:1px solid var(--cs-border)}
`;export{n as javascript,e as stylesheet};
