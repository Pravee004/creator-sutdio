const n=`function rp(u) {
  return u && u.__esModule && Object.prototype.hasOwnProperty.call(u, "default") ? u.default : u;
}
var No = { exports: {} }, Jl = {};
var Ag;
function op() {
  if (Ag) return Jl;
  Ag = 1;
  var u = /* @__PURE__ */ Symbol.for("react.transitional.element"), i = /* @__PURE__ */ Symbol.for("react.fragment");
  function c(r, o, d) {
    var m = null;
    if (d !== void 0 && (m = "" + d), o.key !== void 0 && (m = "" + o.key), "key" in o) {
      d = {};
      for (var g in o)
        g !== "key" && (d[g] = o[g]);
    } else d = o;
    return o = d.ref, {
      $$typeof: u,
      type: r,
      key: m,
      ref: o !== void 0 ? o : null,
      props: d
    };
  }
  return Jl.Fragment = i, Jl.jsx = c, Jl.jsxs = c, Jl;
}
var Eg;
function fp() {
  return Eg || (Eg = 1, No.exports = op()), No.exports;
}
var j = fp(), Co = { exports: {} }, $l = {}, Do = { exports: {} }, Ro = {};
var Mg;
function dp() {
  return Mg || (Mg = 1, (function(u) {
    function i(M, I) {
      var $ = M.length;
      M.push(I);
      e: for (; 0 < $; ) {
        var be = $ - 1 >>> 1, ge = M[be];
        if (0 < o(ge, I))
          M[be] = I, M[$] = ge, $ = be;
        else break e;
      }
    }
    function c(M) {
      return M.length === 0 ? null : M[0];
    }
    function r(M) {
      if (M.length === 0) return null;
      var I = M[0], $ = M.pop();
      if ($ !== I) {
        M[0] = $;
        e: for (var be = 0, ge = M.length, Ke = ge >>> 1; be < Ke; ) {
          var kt = 2 * (be + 1) - 1, yn = M[kt], S = kt + 1, B = M[S];
          if (0 > o(yn, $))
            S < ge && 0 > o(B, yn) ? (M[be] = B, M[S] = $, be = S) : (M[be] = yn, M[kt] = $, be = kt);
          else if (S < ge && 0 > o(B, $))
            M[be] = B, M[S] = $, be = S;
          else break e;
        }
      }
      return I;
    }
    function o(M, I) {
      var $ = M.sortIndex - I.sortIndex;
      return $ !== 0 ? $ : M.id - I.id;
    }
    if (u.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var d = performance;
      u.unstable_now = function() {
        return d.now();
      };
    } else {
      var m = Date, g = m.now();
      u.unstable_now = function() {
        return m.now() - g;
      };
    }
    var b = [], p = [], k = 1, v = null, T = 3, z = !1, O = !1, q = !1, H = !1, Y = typeof setTimeout == "function" ? setTimeout : null, ee = typeof clearTimeout == "function" ? clearTimeout : null, R = typeof setImmediate < "u" ? setImmediate : null;
    function le(M) {
      for (var I = c(p); I !== null; ) {
        if (I.callback === null) r(p);
        else if (I.startTime <= M)
          r(p), I.sortIndex = I.expirationTime, i(b, I);
        else break;
        I = c(p);
      }
    }
    function me(M) {
      if (q = !1, le(M), !O)
        if (c(b) !== null)
          O = !0, ye || (ye = !0, Qe());
        else {
          var I = c(p);
          I !== null && Ce(me, I.startTime - M);
        }
    }
    var ye = !1, G = -1, W = 5, je = -1;
    function Q() {
      return H ? !0 : !(u.unstable_now() - je < W);
    }
    function ue() {
      if (H = !1, ye) {
        var M = u.unstable_now();
        je = M;
        var I = !0;
        try {
          e: {
            O = !1, q && (q = !1, ee(G), G = -1), z = !0;
            var $ = T;
            try {
              t: {
                for (le(M), v = c(b); v !== null && !(v.expirationTime > M && Q()); ) {
                  var be = v.callback;
                  if (typeof be == "function") {
                    v.callback = null, T = v.priorityLevel;
                    var ge = be(
                      v.expirationTime <= M
                    );
                    if (M = u.unstable_now(), typeof ge == "function") {
                      v.callback = ge, le(M), I = !0;
                      break t;
                    }
                    v === c(b) && r(b), le(M);
                  } else r(b);
                  v = c(b);
                }
                if (v !== null) I = !0;
                else {
                  var Ke = c(p);
                  Ke !== null && Ce(
                    me,
                    Ke.startTime - M
                  ), I = !1;
                }
              }
              break e;
            } finally {
              v = null, T = $, z = !1;
            }
            I = void 0;
          }
        } finally {
          I ? Qe() : ye = !1;
        }
      }
    }
    var Qe;
    if (typeof R == "function")
      Qe = function() {
        R(ue);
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
    function Ce(M, I) {
      G = Y(function() {
        M(u.unstable_now());
      }, I);
    }
    u.unstable_IdlePriority = 5, u.unstable_ImmediatePriority = 1, u.unstable_LowPriority = 4, u.unstable_NormalPriority = 3, u.unstable_Profiling = null, u.unstable_UserBlockingPriority = 2, u.unstable_cancelCallback = function(M) {
      M.callback = null;
    }, u.unstable_forceFrameRate = function(M) {
      0 > M || 125 < M ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : W = 0 < M ? Math.floor(1e3 / M) : 5;
    }, u.unstable_getCurrentPriorityLevel = function() {
      return T;
    }, u.unstable_next = function(M) {
      switch (T) {
        case 1:
        case 2:
        case 3:
          var I = 3;
          break;
        default:
          I = T;
      }
      var $ = T;
      T = I;
      try {
        return M();
      } finally {
        T = $;
      }
    }, u.unstable_requestPaint = function() {
      H = !0;
    }, u.unstable_runWithPriority = function(M, I) {
      switch (M) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          M = 3;
      }
      var $ = T;
      T = M;
      try {
        return I();
      } finally {
        T = $;
      }
    }, u.unstable_scheduleCallback = function(M, I, $) {
      var be = u.unstable_now();
      switch (typeof $ == "object" && $ !== null ? ($ = $.delay, $ = typeof $ == "number" && 0 < $ ? be + $ : be) : $ = be, M) {
        case 1:
          var ge = -1;
          break;
        case 2:
          ge = 250;
          break;
        case 5:
          ge = 1073741823;
          break;
        case 4:
          ge = 1e4;
          break;
        default:
          ge = 5e3;
      }
      return ge = $ + ge, M = {
        id: k++,
        callback: I,
        priorityLevel: M,
        startTime: $,
        expirationTime: ge,
        sortIndex: -1
      }, $ > be ? (M.sortIndex = $, i(p, M), c(b) === null && M === c(p) && (q ? (ee(G), G = -1) : q = !0, Ce(me, $ - be))) : (M.sortIndex = ge, i(b, M), O || z || (O = !0, ye || (ye = !0, Qe()))), M;
    }, u.unstable_shouldYield = Q, u.unstable_wrapCallback = function(M) {
      var I = T;
      return function() {
        var $ = T;
        T = I;
        try {
          return M.apply(this, arguments);
        } finally {
          T = $;
        }
      };
    };
  })(Ro)), Ro;
}
var kg;
function hp() {
  return kg || (kg = 1, Do.exports = dp()), Do.exports;
}
var jo = { exports: {} }, fe = {};
var Og;
function mp() {
  if (Og) return fe;
  Og = 1;
  var u = /* @__PURE__ */ Symbol.for("react.transitional.element"), i = /* @__PURE__ */ Symbol.for("react.portal"), c = /* @__PURE__ */ Symbol.for("react.fragment"), r = /* @__PURE__ */ Symbol.for("react.strict_mode"), o = /* @__PURE__ */ Symbol.for("react.profiler"), d = /* @__PURE__ */ Symbol.for("react.consumer"), m = /* @__PURE__ */ Symbol.for("react.context"), g = /* @__PURE__ */ Symbol.for("react.forward_ref"), b = /* @__PURE__ */ Symbol.for("react.suspense"), p = /* @__PURE__ */ Symbol.for("react.memo"), k = /* @__PURE__ */ Symbol.for("react.lazy"), v = /* @__PURE__ */ Symbol.for("react.activity"), T = /* @__PURE__ */ Symbol.for("react.view_transition"), z = Symbol.iterator;
  function O(S) {
    return S === null || typeof S != "object" ? null : (S = z && S[z] || S["@@iterator"], typeof S == "function" ? S : null);
  }
  var q = {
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
  function ee(S, B, ne) {
    this.props = S, this.context = B, this.refs = Y, this.updater = ne || q;
  }
  ee.prototype.isReactComponent = {}, ee.prototype.setState = function(S, B) {
    if (typeof S != "object" && typeof S != "function" && S != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, S, B, "setState");
  }, ee.prototype.forceUpdate = function(S) {
    this.updater.enqueueForceUpdate(this, S, "forceUpdate");
  };
  function R() {
  }
  R.prototype = ee.prototype;
  function le(S, B, ne) {
    this.props = S, this.context = B, this.refs = Y, this.updater = ne || q;
  }
  var me = le.prototype = new R();
  me.constructor = le, H(me, ee.prototype), me.isPureReactComponent = !0;
  var ye = Array.isArray;
  function G() {
  }
  var W = { H: null, A: null, T: null, S: null }, je = Object.prototype.hasOwnProperty;
  function Q(S, B, ne) {
    var ae = ne.ref;
    return {
      $$typeof: u,
      type: S,
      key: B,
      ref: ae !== void 0 ? ae : null,
      props: ne
    };
  }
  function ue(S, B) {
    return Q(S.type, B, S.props);
  }
  function Qe(S) {
    return typeof S == "object" && S !== null && S.$$typeof === u;
  }
  function qe(S) {
    var B = { "=": "=0", ":": "=2" };
    return "$" + S.replace(/[=:]/g, function(ne) {
      return B[ne];
    });
  }
  var pe = /\\/+/g;
  function Ce(S, B) {
    return typeof S == "object" && S !== null && S.key != null ? qe("" + S.key) : B.toString(36);
  }
  function M(S) {
    switch (S.status) {
      case "fulfilled":
        return S.value;
      case "rejected":
        throw S.reason;
      default:
        switch (typeof S.status == "string" ? S.then(G, G) : (S.status = "pending", S.then(
          function(B) {
            S.status === "pending" && (S.status = "fulfilled", S.value = B);
          },
          function(B) {
            S.status === "pending" && (S.status = "rejected", S.reason = B);
          }
        )), S.status) {
          case "fulfilled":
            return S.value;
          case "rejected":
            throw S.reason;
        }
    }
    throw S;
  }
  function I(S, B, ne, ae, Oe) {
    var Ae = typeof S;
    (Ae === "undefined" || Ae === "boolean") && (S = null);
    var ze = !1;
    if (S === null) ze = !0;
    else
      switch (Ae) {
        case "bigint":
        case "string":
        case "number":
          ze = !0;
          break;
        case "object":
          switch (S.$$typeof) {
            case u:
            case i:
              ze = !0;
              break;
            case k:
              return ze = S._init, I(
                ze(S._payload),
                B,
                ne,
                ae,
                Oe
              );
          }
      }
    if (ze)
      return Oe = Oe(S), ze = ae === "" ? "." + Ce(S, 0) : ae, ye(Oe) ? (ne = "", ze != null && (ne = ze.replace(pe, "$&/") + "/"), I(Oe, B, ne, "", function(cn) {
        return cn;
      })) : Oe != null && (Qe(Oe) && (Oe = ue(
        Oe,
        ne + (Oe.key == null || S && S.key === Oe.key ? "" : ("" + Oe.key).replace(
          pe,
          "$&/"
        ) + "/") + ze
      )), B.push(Oe)), 1;
    ze = 0;
    var P = ae === "" ? "." : ae + ":";
    if (ye(S))
      for (var ce = 0; ce < S.length; ce++)
        ae = S[ce], Ae = P + Ce(ae, ce), ze += I(
          ae,
          B,
          ne,
          Ae,
          Oe
        );
    else if (ce = O(S), typeof ce == "function")
      for (S = ce.call(S), ce = 0; !(ae = S.next()).done; )
        ae = ae.value, Ae = P + Ce(ae, ce++), ze += I(
          ae,
          B,
          ne,
          Ae,
          Oe
        );
    else if (Ae === "object") {
      if (typeof S.then == "function")
        return I(
          M(S),
          B,
          ne,
          ae,
          Oe
        );
      throw B = String(S), Error(
        "Objects are not valid as a React child (found: " + (B === "[object Object]" ? "object with keys {" + Object.keys(S).join(", ") + "}" : B) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return ze;
  }
  function $(S, B, ne) {
    if (S == null) return S;
    var ae = [], Oe = 0;
    return I(S, ae, "", "", function(Ae) {
      return B.call(ne, Ae, Oe++);
    }), ae;
  }
  function be(S) {
    if (S._status === -1) {
      var B = S._result, ne = B();
      ne.then(
        function(ae) {
          (S._status === 0 || S._status === -1) && (S._status = 1, S._result = ae, ne.status === void 0 && (ne.status = "fulfilled", ne.value = ae));
        },
        function(ae) {
          (S._status === 0 || S._status === -1) && (S._status = 2, S._result = ae, ne.status === void 0 && (ne.status = "rejected", ne.reason = ae));
        }
      ), S._status === -1 && (S._status = 0, S._result = ne);
    }
    if (S._status === 1) return S._result.default;
    throw S._result;
  }
  var ge = typeof reportError == "function" ? reportError : function(S) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var B = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof S == "object" && S !== null && typeof S.message == "string" ? String(S.message) : String(S),
        error: S
      });
      if (!window.dispatchEvent(B)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", S);
      return;
    }
    console.error(S);
  };
  function Ke(S) {
    var B = W.T, ne = {};
    ne.types = B !== null ? B.types : null, W.T = ne;
    try {
      var ae = S(), Oe = W.S;
      Oe !== null && Oe(ne, ae), typeof ae == "object" && ae !== null && typeof ae.then == "function" && ae.then(G, ge);
    } catch (Ae) {
      ge(Ae);
    } finally {
      B !== null && ne.types !== null && (B.types = ne.types), W.T = B;
    }
  }
  function kt(S) {
    var B = W.T;
    if (B !== null) {
      var ne = B.types;
      ne === null ? B.types = [S] : ne.indexOf(S) === -1 && ne.push(S);
    } else Ke(kt.bind(null, S));
  }
  var yn = {
    map: $,
    forEach: function(S, B, ne) {
      $(
        S,
        function() {
          B.apply(this, arguments);
        },
        ne
      );
    },
    count: function(S) {
      var B = 0;
      return $(S, function() {
        B++;
      }), B;
    },
    toArray: function(S) {
      return $(S, function(B) {
        return B;
      }) || [];
    },
    only: function(S) {
      if (!Qe(S))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return S;
    }
  };
  return fe.Activity = v, fe.Children = yn, fe.Component = ee, fe.Fragment = c, fe.Profiler = o, fe.PureComponent = le, fe.StrictMode = r, fe.Suspense = b, fe.ViewTransition = T, fe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = W, fe.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(S) {
      return W.H.useMemoCache(S);
    }
  }, fe.addTransitionType = kt, fe.cache = function(S) {
    return function() {
      return S.apply(null, arguments);
    };
  }, fe.cacheSignal = function() {
    return null;
  }, fe.cloneElement = function(S, B, ne) {
    if (S == null)
      throw Error(
        "The argument must be a React element, but you passed " + S + "."
      );
    var ae = H({}, S.props), Oe = S.key;
    if (B != null)
      for (Ae in B.key !== void 0 && (Oe = "" + B.key), B)
        !je.call(B, Ae) || Ae === "key" || Ae === "__self" || Ae === "__source" || Ae === "ref" && B.ref === void 0 || (ae[Ae] = B[Ae]);
    var Ae = arguments.length - 2;
    if (Ae === 1) ae.children = ne;
    else if (1 < Ae) {
      for (var ze = Array(Ae), P = 0; P < Ae; P++)
        ze[P] = arguments[P + 2];
      ae.children = ze;
    }
    return Q(S.type, Oe, ae);
  }, fe.createContext = function(S) {
    return S = {
      $$typeof: m,
      _currentValue: S,
      _currentValue2: S,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, S.Provider = S, S.Consumer = {
      $$typeof: d,
      _context: S
    }, S;
  }, fe.createElement = function(S, B, ne) {
    var ae, Oe = {}, Ae = null;
    if (B != null)
      for (ae in B.key !== void 0 && (Ae = "" + B.key), B)
        je.call(B, ae) && ae !== "key" && ae !== "__self" && ae !== "__source" && (Oe[ae] = B[ae]);
    var ze = arguments.length - 2;
    if (ze === 1) Oe.children = ne;
    else if (1 < ze) {
      for (var P = Array(ze), ce = 0; ce < ze; ce++)
        P[ce] = arguments[ce + 2];
      Oe.children = P;
    }
    if (S && S.defaultProps)
      for (ae in ze = S.defaultProps, ze)
        Oe[ae] === void 0 && (Oe[ae] = ze[ae]);
    return Q(S, Ae, Oe);
  }, fe.createRef = function() {
    return { current: null };
  }, fe.forwardRef = function(S) {
    return { $$typeof: g, render: S };
  }, fe.isValidElement = Qe, fe.lazy = function(S) {
    return {
      $$typeof: k,
      _payload: { _status: -1, _result: S },
      _init: be
    };
  }, fe.memo = function(S, B) {
    return {
      $$typeof: p,
      type: S,
      compare: B === void 0 ? null : B
    };
  }, fe.startTransition = Ke, fe.unstable_useCacheRefresh = function() {
    return W.H.useCacheRefresh();
  }, fe.use = function(S) {
    return W.H.use(S);
  }, fe.useActionState = function(S, B, ne) {
    return W.H.useActionState(S, B, ne);
  }, fe.useCallback = function(S, B) {
    return W.H.useCallback(S, B);
  }, fe.useContext = function(S) {
    return W.H.useContext(S);
  }, fe.useDebugValue = function() {
  }, fe.useDeferredValue = function(S, B) {
    return W.H.useDeferredValue(S, B);
  }, fe.useEffect = function(S, B) {
    return W.H.useEffect(S, B);
  }, fe.useEffectEvent = function(S) {
    return W.H.useEffectEvent(S);
  }, fe.useId = function() {
    return W.H.useId();
  }, fe.useImperativeHandle = function(S, B, ne) {
    return W.H.useImperativeHandle(S, B, ne);
  }, fe.useInsertionEffect = function(S, B) {
    return W.H.useInsertionEffect(S, B);
  }, fe.useLayoutEffect = function(S, B) {
    return W.H.useLayoutEffect(S, B);
  }, fe.useMemo = function(S, B) {
    return W.H.useMemo(S, B);
  }, fe.useOptimistic = function(S, B) {
    return W.H.useOptimistic(S, B);
  }, fe.useReducer = function(S, B, ne) {
    return W.H.useReducer(S, B, ne);
  }, fe.useRef = function(S) {
    return W.H.useRef(S);
  }, fe.useState = function(S) {
    return W.H.useState(S);
  }, fe.useSyncExternalStore = function(S, B, ne) {
    return W.H.useSyncExternalStore(
      S,
      B,
      ne
    );
  }, fe.useTransition = function() {
    return W.H.useTransition();
  }, fe.version = "19.3.1", fe;
}
var zg;
function $o() {
  return zg || (zg = 1, jo.exports = mp()), jo.exports;
}
var Uo = { exports: {} }, pt = {};
var Ng;
function gp() {
  if (Ng) return pt;
  Ng = 1;
  var u = $o();
  function i(k) {
    var v = "https://react.dev/errors/" + k;
    if (1 < arguments.length) {
      v += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var T = 2; T < arguments.length; T++)
        v += "&args[]=" + encodeURIComponent(arguments[T]);
    }
    return "Minified React error #" + k + "; visit " + v + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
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
  }, o = /* @__PURE__ */ Symbol.for("react.portal"), d = /* @__PURE__ */ Symbol.for("react.recoverable"), m = /* @__PURE__ */ Symbol.for("react.optimistic_key");
  function g(k, v, T) {
    var z = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: o,
      key: z == null ? null : z === m ? m : "" + z,
      children: k,
      containerInfo: v,
      implementation: T
    };
  }
  var b = u.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function p(k, v) {
    if (k === "font") return "";
    if (typeof v == "string")
      return v === "use-credentials" ? v : "";
  }
  return pt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = r, pt.browser = function(k) {
    return { $$typeof: d, _reason: k };
  }, pt.createPortal = function(k, v) {
    var T = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!v || v.nodeType !== 1 && v.nodeType !== 9 && v.nodeType !== 11)
      throw Error(i(299));
    return g(k, v, null, T);
  }, pt.flushSync = function(k) {
    var v = b.T, T = r.p;
    try {
      if (b.T = null, r.p = 2, k) return k();
    } finally {
      b.T = v, r.p = T, r.d.f();
    }
  }, pt.preconnect = function(k, v) {
    typeof k == "string" && (v ? (v = v.crossOrigin, v = typeof v == "string" ? v === "use-credentials" ? v : "" : void 0) : v = null, r.d.C(k, v));
  }, pt.prefetchDNS = function(k) {
    typeof k == "string" && r.d.D(k);
  }, pt.preinit = function(k, v) {
    if (typeof k == "string" && v && typeof v.as == "string") {
      var T = v.as, z = p(T, v.crossOrigin), O = typeof v.integrity == "string" ? v.integrity : void 0, q = typeof v.fetchPriority == "string" ? v.fetchPriority : void 0;
      T === "style" ? r.d.S(
        k,
        typeof v.precedence == "string" ? v.precedence : void 0,
        {
          crossOrigin: z,
          integrity: O,
          fetchPriority: q
        }
      ) : T === "script" && r.d.X(k, {
        crossOrigin: z,
        integrity: O,
        fetchPriority: q,
        nonce: typeof v.nonce == "string" ? v.nonce : void 0
      });
    }
  }, pt.preinitModule = function(k, v) {
    if (typeof k == "string")
      if (typeof v == "object" && v !== null) {
        if (v.as == null || v.as === "script") {
          var T = p(
            v.as,
            v.crossOrigin
          );
          r.d.M(k, {
            crossOrigin: T,
            integrity: typeof v.integrity == "string" ? v.integrity : void 0,
            nonce: typeof v.nonce == "string" ? v.nonce : void 0,
            fetchPriority: typeof v.fetchPriority == "string" ? v.fetchPriority : void 0
          });
        }
      } else v == null && r.d.M(k);
  }, pt.preload = function(k, v) {
    if (typeof k == "string" && typeof v == "object" && v !== null && typeof v.as == "string") {
      var T = v.as, z = p(T, v.crossOrigin);
      r.d.L(k, T, {
        crossOrigin: z,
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
  }, pt.preloadModule = function(k, v) {
    if (typeof k == "string")
      if (v) {
        var T = p(v.as, v.crossOrigin);
        r.d.m(k, {
          as: typeof v.as == "string" && v.as !== "script" ? v.as : void 0,
          crossOrigin: T,
          integrity: typeof v.integrity == "string" ? v.integrity : void 0,
          nonce: typeof v.nonce == "string" ? v.nonce : void 0,
          fetchPriority: typeof v.fetchPriority == "string" ? v.fetchPriority : void 0
        });
      } else r.d.m(k);
  }, pt.requestFormReset = function(k) {
    r.d.r(k);
  }, pt.unstable_batchedUpdates = function(k, v) {
    return k(v);
  }, pt.useFormState = function(k, v, T) {
    return b.H.useFormState(k, v, T);
  }, pt.useFormStatus = function() {
    return b.H.useHostTransitionStatus();
  }, pt.version = "19.3.1", pt;
}
var Cg;
function vp() {
  if (Cg) return Uo.exports;
  Cg = 1;
  function u() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(u);
      } catch (i) {
        console.error(i);
      }
  }
  return u(), Uo.exports = gp(), Uo.exports;
}
var Dg;
function yp() {
  if (Dg) return $l;
  Dg = 1;
  var u = hp(), i = $o(), c = vp();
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
  function d(e) {
    for (var t = e, n = t; n && !n.alternate; )
      t = n, (t.flags & 4098) !== 0 && (e = t.return), n = t.return;
    for (; t.return; ) t = t.return;
    return t.tag === 3 ? e : null;
  }
  function m(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function g(e) {
    if (e.tag === 31) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function b(e) {
    if (d(e) !== e)
      throw Error(r(188));
  }
  function p(e) {
    var t = e.alternate;
    if (!t) {
      if (t = d(e), t === null) throw Error(r(188));
      return t !== e ? null : e;
    }
    for (var n = e, a = t; ; ) {
      var l = n.return;
      if (l === null) break;
      var s = l.alternate;
      if (s === null) {
        if (a = l.return, a !== null) {
          n = a;
          continue;
        }
        break;
      }
      if (l.child === s.child) {
        for (s = l.child; s; ) {
          if (s === n) return b(l), e;
          if (s === a) return b(l), t;
          s = s.sibling;
        }
        throw Error(r(188));
      }
      if (n.return !== a.return) n = l, a = s;
      else {
        for (var f = !1, h = l.child; h; ) {
          if (h === n) {
            f = !0, n = l, a = s;
            break;
          }
          if (h === a) {
            f = !0, a = l, n = s;
            break;
          }
          h = h.sibling;
        }
        if (!f) {
          for (h = s.child; h; ) {
            if (h === n) {
              f = !0, n = s, a = l;
              break;
            }
            if (h === a) {
              f = !0, a = s, n = l;
              break;
            }
            h = h.sibling;
          }
          if (!f) throw Error(r(189));
        }
      }
      if (n.alternate !== a) throw Error(r(190));
    }
    if (n.tag !== 3) throw Error(r(188));
    return n.stateNode.current === n ? e : t;
  }
  function k(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null; ) {
      if (t = k(e), t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  function v(e, t, n, a, l, s) {
    for (; e !== null; ) {
      if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && n(e, a, l, s) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && v(
        e.child,
        t,
        n,
        a,
        l,
        s
      ))
        return !0;
      e = e.sibling;
    }
    return !1;
  }
  function T(e) {
    for (e = e.return; e !== null; ) {
      if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
      e = e.return;
    }
    return null;
  }
  function z(e) {
    var t = !1;
    for (e = e.return; e !== null && (e.tag === 4 && (t = !0), !(e.tag === 3 || e.tag === 5 || e.tag === 27)); )
      e = e.return;
    return t;
  }
  function O(e) {
    var t = [null, null], n = T(e);
    return n === null || q(
      t,
      e,
      n.child,
      { foundSelf: !1 }
    ), t;
  }
  function q(e, t, n, a) {
    for (; n !== null; ) {
      if (n === t) a.foundSelf = !0;
      else if (n.tag === 5 || n.tag === 27 || n.tag === 6) {
        if (a.foundSelf) return e[1] = n, !0;
        e[0] = n;
      } else if ((n.tag !== 22 || n.memoizedState === null) && q(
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
  var Y = null, ee = null;
  function R(e, t, n) {
    return e === n ? !0 : e === t ? (Y = e, !0) : !1;
  }
  function le(e, t, n) {
    return e === n ? (ee = e, !1) : e === t ? (ee !== null && (Y = e), !0) : !1;
  }
  function me(e) {
    if (e === null) return null;
    do
      e = e === null ? null : e.return;
    while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
    return e || null;
  }
  function ye(e, t, n) {
    for (var a = 0, l = e; l; l = n(l)) a++;
    l = 0;
    for (var s = t; s; s = n(s)) l++;
    for (; 0 < a - l; ) e = n(e), a--;
    for (; 0 < l - a; ) t = n(t), l--;
    for (; a--; ) {
      if (e === t || t !== null && e === t.alternate)
        return e;
      e = n(e), t = n(t);
    }
    return null;
  }
  var G = Object.assign, W = /* @__PURE__ */ Symbol.for("react.element"), je = /* @__PURE__ */ Symbol.for("react.transitional.element"), Q = /* @__PURE__ */ Symbol.for("react.portal"), ue = /* @__PURE__ */ Symbol.for("react.fragment"), Qe = /* @__PURE__ */ Symbol.for("react.strict_mode"), qe = /* @__PURE__ */ Symbol.for("react.profiler"), pe = /* @__PURE__ */ Symbol.for("react.consumer"), Ce = /* @__PURE__ */ Symbol.for("react.context"), M = /* @__PURE__ */ Symbol.for("react.forward_ref"), I = /* @__PURE__ */ Symbol.for("react.suspense"), $ = /* @__PURE__ */ Symbol.for("react.suspense_list"), be = /* @__PURE__ */ Symbol.for("react.memo"), ge = /* @__PURE__ */ Symbol.for("react.lazy"), Ke = /* @__PURE__ */ Symbol.for("react.activity"), kt = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), yn = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), S = /* @__PURE__ */ Symbol.for("react.view_transition"), B = /* @__PURE__ */ Symbol.for("react.recoverable"), ne = Symbol.iterator;
  function ae(e) {
    return e === null || typeof e != "object" ? null : (e = ne && e[ne] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var Oe = /* @__PURE__ */ Symbol.for("react.client.reference");
  function Ae(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === Oe ? null : e.displayName || e.name || null;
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
      case $:
        return "SuspenseList";
      case Ke:
        return "Activity";
      case S:
        return "ViewTransition";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case Q:
          return "Portal";
        case Ce:
          return e.displayName || "Context";
        case pe:
          return (e._context.displayName || "Context") + ".Consumer";
        case M:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case be:
          return t = e.displayName || null, t !== null ? t : Ae(e.type) || "Memo";
        case ge:
          t = e._payload, e = e._init;
          try {
            return Ae(e(t));
          } catch {
          }
      }
    return null;
  }
  var ze = Array.isArray, P = i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ce = c.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, cn = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, tl = [], Fe = -1;
  function rn(e) {
    return { current: e };
  }
  function et(e) {
    0 > Fe || (e.current = tl[Fe], tl[Fe] = null, Fe--);
  }
  function He(e, t) {
    Fe++, tl[Fe] = e.current, e.current = t;
  }
  var bt = rn(null), Pn = rn(null), on = rn(null), Na = rn(null);
  function Ca(e, t) {
    switch (He(on, t), He(Pn, e), He(bt, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? Rm(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = Rm(t), e = jm(t, e);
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
    et(bt), He(bt, e);
  }
  function si() {
    et(bt), et(Pn), et(on);
  }
  function Ju(e) {
    var t = e.memoizedState;
    t !== null && (Qi._currentValue = t.memoizedState, He(Na, e)), t = bt.current;
    var n = jm(t, e.type);
    t !== n && (He(Pn, e), He(bt, n));
  }
  function ss(e) {
    Pn.current === e && (et(bt), et(Pn)), Na.current === e && (et(Na), Qi._currentValue = cn);
  }
  var $u, Po;
  function ea(e) {
    if ($u === void 0)
      try {
        throw Error();
      } catch (n) {
        var t = n.stack.trim().match(/\\n( *(at )?)/);
        $u = t && t[1] || "", Po = -1 < n.stack.indexOf(\`
    at\`) ? " (<anonymous>)" : -1 < n.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return \`
\` + $u + e + Po;
  }
  var Fu = !1;
  function Wu(e, t) {
    if (!e || Fu) return "";
    Fu = !0;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var w = function() {
                throw Error();
              };
              if (Object.defineProperty(w.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(w, []);
                } catch (V) {
                  var x = V;
                }
                Reflect.construct(e, [], w);
              } else {
                try {
                  w.call();
                } catch (V) {
                  x = V;
                }
                w = !1;
                try {
                  var C = Object.getOwnPropertyDescriptor(
                    e.prototype,
                    "props"
                  );
                  Object.defineProperty(e.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), w = !0, new e();
                } finally {
                  w && (C !== void 0 ? Object.defineProperty(e.prototype, "props", C) : delete e.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (V) {
                x = V;
              }
              (w = e()) && typeof w.catch == "function" && w.catch(function() {
              });
            }
          } catch (V) {
            if (V && x && typeof V.stack == "string")
              return [V.stack, x.stack];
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
      var s = a.DetermineComponentFrameRoot(), f = s[0], h = s[1];
      if (f && h) {
        var y = f.split(\`
\`), E = h.split(\`
\`);
        for (l = a = 0; a < y.length && !y[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; l < E.length && !E[l].includes(
          "DetermineComponentFrameRoot"
        ); )
          l++;
        if (a === y.length || l === E.length)
          for (a = y.length - 1, l = E.length - 1; 1 <= a && 0 <= l && y[a] !== E[l]; )
            l--;
        for (; 1 <= a && 0 <= l; a--, l--)
          if (y[a] !== E[l]) {
            if (a !== 1 || l !== 1)
              do
                if (a--, l--, 0 > l || y[a] !== E[l]) {
                  var D = \`
\` + y[a].replace(" at new ", " at ");
                  return e.displayName && D.includes("<anonymous>") && (D = D.replace("<anonymous>", e.displayName)), D;
                }
              while (1 <= a && 0 <= l);
            break;
          }
      }
    } finally {
      Fu = !1, Error.prepareStackTrace = n;
    }
    return (n = e ? e.displayName || e.name : "") ? ea(n) : "";
  }
  function hv(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return ea(e.type);
      case 16:
        return ea("Lazy");
      case 13:
        return e.child !== t && t !== null ? ea("Suspense Fallback") : ea("Suspense");
      case 19:
        return ea("SuspenseList");
      case 0:
      case 15:
        return Wu(e.type, !1);
      case 11:
        return Wu(e.type.render, !1);
      case 1:
        return Wu(e.type, !0);
      case 31:
        return ea("Activity");
      case 30:
        return ea("ViewTransition");
      default:
        return "";
    }
  }
  function ef(e) {
    try {
      var t = "", n = null;
      do
        t += hv(e, n), n = e, e = e.return;
      while (e);
      return t;
    } catch (a) {
      return \`
Error generating stack: \` + a.message + \`
\` + a.stack;
    }
  }
  var Pu = Object.prototype.hasOwnProperty, ec = u.unstable_scheduleCallback, tc = u.unstable_cancelCallback, mv = u.unstable_shouldYield, gv = u.unstable_requestPaint, qt = u.unstable_now, vv = u.unstable_getCurrentPriorityLevel, tf = u.unstable_ImmediatePriority, nf = u.unstable_UserBlockingPriority, us = u.unstable_NormalPriority, yv = u.unstable_LowPriority, af = u.unstable_IdlePriority, pv = u.log, bv = u.unstable_setDisableYieldValue, nl = null, It = null;
  function ta(e) {
    if (typeof pv == "function" && bv(e), It && typeof It.setStrictMode == "function")
      try {
        It.setStrictMode(nl, e);
      } catch {
      }
  }
  var Ht = Math.clz32 ? Math.clz32 : xv, _v = Math.log, Sv = Math.LN2;
  function xv(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (_v(e) / Sv | 0) | 0;
  }
  var cs = 256, rs = 262144, os = 4194304;
  function Da(e) {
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
  function fs(e, t, n) {
    var a = e.pendingLanes;
    if (a === 0) return 0;
    var l = 0, s = e.suspendedLanes, f = e.pingedLanes;
    e = e.warmLanes;
    var h = a & 134217727;
    return h !== 0 ? (a = h & ~s, a !== 0 ? l = Da(a) : (f &= h, f !== 0 ? l = Da(f) : n || (n = h & ~e, n !== 0 && (l = Da(n))))) : (h = a & ~s, h !== 0 ? l = Da(h) : f !== 0 ? l = Da(f) : n || (n = a & ~e, n !== 0 && (l = Da(n)))), l === 0 ? 0 : t !== 0 && t !== l && (t & s) === 0 && (s = l & -l, n = t & -t, s >= n || s === 32 && (n & 4194048) !== 0) ? t : l;
  }
  function al(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function lf(e, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var n = e.entangledLanes;
    if (n !== 0)
      for (e = e.entanglements, n &= t; 0 < n; ) {
        var a = 31 - Ht(n), l = 1 << a;
        t |= e[a], n &= ~l;
      }
    return t;
  }
  function Tv(e, t) {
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
  function sf() {
    var e = os;
    return os <<= 1, (os & 62914560) === 0 && (os = 4194304), e;
  }
  function nc(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function il(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function Av(e, t, n, a, l, s) {
    var f = e.pendingLanes;
    e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
    var h = e.entanglements, y = e.expirationTimes, E = e.hiddenUpdates;
    for (n = f & ~n; 0 < n; ) {
      var D = 31 - Ht(n), w = 1 << D;
      h[D] = 0, y[D] = -1;
      var x = E[D];
      if (x !== null)
        for (E[D] = null, D = 0; D < x.length; D++) {
          var C = x[D];
          C !== null && (C.lane &= -536870913);
        }
      n &= ~w;
    }
    a !== 0 && uf(e, a, 0), s !== 0 && l === 0 && e.tag !== 0 && (e.suspendedLanes |= s & ~(f & ~t));
  }
  function uf(e, t, n) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var a = 31 - Ht(t);
    e.entangledLanes |= t, e.entanglements[a] = e.entanglements[a] | 1073741824 | n & 261930;
  }
  function cf(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var a = 31 - Ht(n), l = 1 << a;
      l & t | e[a] & t && (e[a] |= t), n &= ~l;
    }
  }
  function rf(e, t) {
    var n = t & -t;
    return n = (n & 42) !== 0 ? 1 : ac(n), (n & (e.suspendedLanes | t)) !== 0 ? 0 : n;
  }
  function ac(e) {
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
  function ic(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function of() {
    var e = ce.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : yg(e.type));
  }
  function ff(e, t) {
    var n = ce.p;
    try {
      return ce.p = e, t();
    } finally {
      ce.p = n;
    }
  }
  var Dn = Math.random().toString(36).slice(2), dt = "__reactFiber$" + Dn, Ot = "__reactProps$" + Dn, ui = "__reactContainer$" + Dn, df = "__reactEvents$" + Dn, Ev = "__reactListeners$" + Dn, Mv = "__reactHandles$" + Dn, hf = "__reactResources$" + Dn, ll = "__reactMarker$" + Dn, ds = "__reactLoad$" + Dn;
  function hs(e) {
    delete e[dt], delete e[Ot], delete e[Ev], delete e[Mv];
  }
  function Ra(e) {
    var t;
    if (t = e[dt]) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[ui] || n[dt]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null)
          for (e = Fm(e); e !== null; ) {
            if (n = e[dt]) return n;
            e = Fm(e);
          }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function ci(e) {
    if (e = e[dt] || e[ui]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function sl(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(r(33));
  }
  function ri(e) {
    var t = e[hf];
    return t || (t = e[hf] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function ct(e) {
    e[ll] = !0;
  }
  function mf(e) {
    e[ds] = void 0;
  }
  var gf = /* @__PURE__ */ new Set(), vf = {};
  function ja(e, t) {
    oi(e, t), oi(e + "Capture", t);
  }
  function oi(e, t) {
    for (vf[e] = t, e = 0; e < t.length; e++)
      gf.add(t[e]);
  }
  var kv = RegExp(
    "^[:A-Z_a-z\\\\u00C0-\\\\u00D6\\\\u00D8-\\\\u00F6\\\\u00F8-\\\\u02FF\\\\u0370-\\\\u037D\\\\u037F-\\\\u1FFF\\\\u200C-\\\\u200D\\\\u2070-\\\\u218F\\\\u2C00-\\\\u2FEF\\\\u3001-\\\\uD7FF\\\\uF900-\\\\uFDCF\\\\uFDF0-\\\\uFFFD][:A-Z_a-z\\\\u00C0-\\\\u00D6\\\\u00D8-\\\\u00F6\\\\u00F8-\\\\u02FF\\\\u0370-\\\\u037D\\\\u037F-\\\\u1FFF\\\\u200C-\\\\u200D\\\\u2070-\\\\u218F\\\\u2C00-\\\\u2FEF\\\\u3001-\\\\uD7FF\\\\uF900-\\\\uFDCF\\\\uFDF0-\\\\uFFFD\\\\-.0-9\\\\u00B7\\\\u0300-\\\\u036F\\\\u203F-\\\\u2040]*$"
  ), yf = {}, pf = {};
  function Ov(e) {
    return Pu.call(pf, e) ? !0 : Pu.call(yf, e) ? !1 : kv.test(e) ? pf[e] = !0 : (yf[e] = !0, !1);
  }
  var Ue = !1;
  function bf() {
    var e = Ue;
    return Ue = !1, e;
  }
  function ms(e, t, n) {
    if (Ov(t))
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
  function gs(e, t, n) {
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
  function Rn(e, t, n, a) {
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
  function Bt(e) {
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
  function _f(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function zv(e, t, n) {
    var a = Object.getOwnPropertyDescriptor(
      e.constructor.prototype,
      t
    );
    if (!e.hasOwnProperty(t) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
      var l = a.get, s = a.set;
      return Object.defineProperty(e, t, {
        configurable: !0,
        get: function() {
          return l.call(this);
        },
        set: function(f) {
          n = "" + f, s.call(this, f);
        }
      }), Object.defineProperty(e, t, {
        enumerable: a.enumerable
      }), {
        getValue: function() {
          return n;
        },
        setValue: function(f) {
          n = "" + f;
        },
        stopTracking: function() {
          e._valueTracker = null, delete e[t];
        }
      };
    }
  }
  function lc(e) {
    if (!e._valueTracker) {
      var t = _f(e) ? "checked" : "value";
      e._valueTracker = zv(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function Sf(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(), a = "";
    return e && (a = _f(e) ? e.checked ? "true" : "false" : e.value), e = a, e !== n ? (t.setValue(e), !0) : !1;
  }
  var Nv = /[\\n"\\\\]/g;
  function $t(e) {
    return e.replace(
      Nv,
      function(t) {
        return "\\\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function sc(e, t, n, a, l, s, f, h) {
    e.name = "", f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" ? e.type = f : e.removeAttribute("type"), t != null ? f === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Bt(t)) : e.value !== "" + Bt(t) && (e.value = "" + Bt(t)) : f !== "submit" && f !== "reset" || e.removeAttribute("value"), t != null ? f === "number" && e.value == t ? uc(e, Bt(e.value)) : uc(e, Bt(t)) : n != null ? uc(e, Bt(n)) : a != null && e.removeAttribute("value"), l == null && s != null && (e.defaultChecked = !!s), l != null && (e.checked = l && typeof l != "function" && typeof l != "symbol"), h != null && typeof h != "function" && typeof h != "symbol" && typeof h != "boolean" ? e.name = "" + Bt(h) : e.removeAttribute("name");
  }
  function xf(e, t, n, a, l, s, f, h) {
    if (s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" && (e.type = s), t != null || n != null) {
      if (!(s !== "submit" && s !== "reset" || t != null)) {
        lc(e);
        return;
      }
      n = n != null ? "" + Bt(n) : "", t = t != null ? "" + Bt(t) : n, h || t === e.value || (e.value = t), e.defaultValue = t;
    }
    a = a ?? l, a = typeof a != "function" && typeof a != "symbol" && !!a, e.checked = h ? e.checked : !!a, e.defaultChecked = !!a, f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" && (e.name = f), lc(e);
  }
  function uc(e, t) {
    e.defaultValue !== "" + t && (e.defaultValue = "" + t);
  }
  function fi(e, t, n, a) {
    if (e = e.options, t) {
      t = {};
      for (var l = 0; l < n.length; l++)
        t["$" + n[l]] = !0;
      for (n = 0; n < e.length; n++)
        l = t.hasOwnProperty("$" + e[n].value), e[n].selected !== l && (e[n].selected = l), l && a && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + Bt(n), t = null, l = 0; l < e.length; l++) {
        if (e[l].value === n) {
          e[l].selected = !0, a && (e[l].defaultSelected = !0);
          return;
        }
        t !== null || e[l].disabled || (t = e[l]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Tf(e, t, n) {
    if (t != null && (t = "" + Bt(t), t !== e.value && (e.value = t), n == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = n != null ? "" + Bt(n) : "";
  }
  function Af(e, t, n, a) {
    if (t == null) {
      if (a != null) {
        if (n != null) throw Error(r(92));
        if (ze(a)) {
          if (1 < a.length) throw Error(r(93));
          a = a[0];
        }
        n = a;
      }
      n == null && (n = ""), t = n;
    }
    n = Bt(t), e.defaultValue = n, a = e.textContent, a === n && a !== "" && a !== null && (e.value = a), lc(e);
  }
  function di(e, t) {
    if (t) {
      var n = e.firstChild;
      if (n && n === e.lastChild && n.nodeType === 3) {
        n.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var Cv = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Ef(e, t, n) {
    var a = t.indexOf("--") === 0;
    n == null || typeof n == "boolean" || n === "" ? a ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : a ? e.setProperty(t, n) : typeof n != "number" || n === 0 || Cv.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
  }
  function Mf(e, t, n) {
    if (t != null && typeof t != "object")
      throw Error(r(62));
    if (e = e.style, n != null) {
      for (var a in n)
        !n.hasOwnProperty(a) || t != null && t.hasOwnProperty(a) || (a.indexOf("--") === 0 ? e.setProperty(a, "") : a === "float" ? e.cssFloat = "" : e[a] = "", Ue = !0);
      for (var l in t)
        a = t[l], t.hasOwnProperty(l) && n[l] !== a && (Ef(e, l, a), Ue = !0);
    } else
      for (var s in t)
        t.hasOwnProperty(s) && Ef(e, s, t[s]);
  }
  function cc(e) {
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
  var Dv = /* @__PURE__ */ new Map([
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
  ]), Rv = /^[\\u0000-\\u001F ]*j[\\r\\n\\t]*a[\\r\\n\\t]*v[\\r\\n\\t]*a[\\r\\n\\t]*s[\\r\\n\\t]*c[\\r\\n\\t]*r[\\r\\n\\t]*i[\\r\\n\\t]*p[\\r\\n\\t]*t[\\r\\n\\t]*:/i;
  function vs(e) {
    return Rv.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function pn() {
  }
  var rc = null;
  function oc(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var hi = null, mi = null;
  function kf(e) {
    var t = ci(e);
    if (t && (e = t.stateNode)) {
      var n = e[Ot] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (sc(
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
              'input[name="' + $t(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < n.length; t++) {
              var a = n[t];
              if (a !== e && a.form === e.form) {
                var l = a[Ot] || null;
                if (!l) throw Error(r(90));
                sc(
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
              a = n[t], a.form === e.form && Sf(a);
          }
          break e;
        case "textarea":
          Tf(e, n.value, n.defaultValue);
          break e;
        case "select":
          t = n.value, t != null && fi(e, !!n.multiple, t, !1);
      }
    }
  }
  var fc = !1;
  function Of(e, t, n) {
    if (fc) return e(t, n);
    fc = !0;
    try {
      var a = e(t);
      return a;
    } finally {
      if (fc = !1, (hi !== null || mi !== null) && (vu(), hi && (t = hi, e = mi, mi = hi = null, kf(t), e)))
        for (t = 0; t < e.length; t++) kf(e[t]);
    }
  }
  function ul(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var a = n[Ot] || null;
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
  var jn = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), dc = !1;
  if (jn)
    try {
      var cl = {};
      Object.defineProperty(cl, "passive", {
        get: function() {
          dc = !0;
        }
      }), window.addEventListener("test", cl, cl), window.removeEventListener("test", cl, cl);
    } catch {
      dc = !1;
    }
  var na = null, hc = null, ys = null;
  function zf() {
    if (ys) return ys;
    var e, t = hc, n = t.length, a, l = "value" in na ? na.value : na.textContent, s = l.length;
    for (e = 0; e < n && t[e] === l[e]; e++) ;
    var f = n - e;
    for (a = 1; a <= f && t[n - a] === l[s - a]; a++) ;
    return ys = l.slice(e, 1 < a ? 1 - a : void 0);
  }
  function ps(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function bs() {
    return !0;
  }
  function Nf() {
    return !1;
  }
  function St(e) {
    function t(n, a, l, s, f) {
      this._reactName = n, this._targetInst = l, this.type = a, this.nativeEvent = s, this.target = f, this.currentTarget = null;
      for (var h in e)
        e.hasOwnProperty(h) && (n = e[h], this[h] = n ? n(s) : s[h]);
      return this.isDefaultPrevented = (s.defaultPrevented != null ? s.defaultPrevented : s.returnValue === !1) ? bs : Nf, this.isPropagationStopped = Nf, this;
    }
    return G(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var n = this.nativeEvent;
        n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = bs);
      },
      stopPropagation: function() {
        var n = this.nativeEvent;
        n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = bs);
      },
      persist: function() {
      },
      isPersistent: bs
    }), t;
  }
  var aa = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, _s = St(aa), rl = G({}, aa, { view: 0, detail: 0 }), jv = St(rl), mc, gc, ol, Ss = G({}, rl, {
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
    getModifierState: yc,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== ol && (ol && e.type === "mousemove" ? (mc = e.screenX - ol.screenX, gc = e.screenY - ol.screenY) : gc = mc = 0, ol = e), mc);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : gc;
    }
  }), Cf = St(Ss), Uv = G({}, Ss, { dataTransfer: 0 }), wv = St(Uv), qv = G({}, rl, { relatedTarget: 0 }), vc = St(qv), Iv = G({}, aa, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Hv = St(Iv), Bv = G({}, aa, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), Yv = St(Bv), Zv = G({}, aa, { data: 0 }), Df = St(Zv), Vv = {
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
  }, Xv = {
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
  }, Lv = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function Gv(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = Lv[e]) ? !!t[e] : !1;
  }
  function yc() {
    return Gv;
  }
  var Qv = G({}, rl, {
    key: function(e) {
      if (e.key) {
        var t = Vv[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = ps(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Xv[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: yc,
    charCode: function(e) {
      return e.type === "keypress" ? ps(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? ps(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), Kv = St(Qv), Jv = G({}, Ss, {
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
  }), Rf = St(Jv), $v = G({}, aa, { submitter: 0 }), Fv = St($v), Wv = G({}, rl, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: yc
  }), Pv = St(Wv), ey = G({}, aa, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), ty = St(ey), ny = G({}, Ss, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), ay = St(ny), iy = G({}, aa, {
    newState: 0,
    oldState: 0,
    source: 0
  }), ly = St(iy), sy = [9, 13, 27, 32], pc = jn && "CompositionEvent" in window, fl = null;
  jn && "documentMode" in document && (fl = document.documentMode);
  var uy = jn && "TextEvent" in window && !fl, jf = jn && (!pc || fl && 8 < fl && 11 >= fl), Uf = " ", wf = !1;
  function qf(e, t) {
    switch (e) {
      case "keyup":
        return sy.indexOf(t.keyCode) !== -1;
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
  function If(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var gi = !1;
  function cy(e, t) {
    switch (e) {
      case "compositionend":
        return If(t);
      case "keypress":
        return t.which !== 32 ? null : (wf = !0, Uf);
      case "textInput":
        return e = t.data, e === Uf && wf ? null : e;
      default:
        return null;
    }
  }
  function ry(e, t) {
    if (gi)
      return e === "compositionend" || !pc && qf(e, t) ? (e = zf(), ys = hc = na = null, gi = !1, e) : null;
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
        return jf && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var oy = {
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
  function Hf(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!oy[e.type] : t === "textarea";
  }
  function Bf(e, t, n, a) {
    hi ? mi ? mi.push(a) : mi = [a] : hi = a, t = xu(t, "onChange"), 0 < t.length && (n = new _s(
      "onChange",
      "change",
      null,
      n,
      a
    ), e.push({ event: n, listeners: t }));
  }
  var dl = null, hl = null;
  function fy(e) {
    km(e, 0);
  }
  function xs(e) {
    var t = sl(e);
    if (Sf(t)) return e;
  }
  function Yf(e, t) {
    if (e === "change") return t;
  }
  var Zf = !1;
  if (jn) {
    var bc;
    if (jn) {
      var _c = "oninput" in document;
      if (!_c) {
        var Vf = document.createElement("div");
        Vf.setAttribute("oninput", "return;"), _c = typeof Vf.oninput == "function";
      }
      bc = _c;
    } else bc = !1;
    Zf = bc && (!document.documentMode || 9 < document.documentMode);
  }
  function Xf() {
    dl && (dl.detachEvent("onpropertychange", Lf), hl = dl = null);
  }
  function Lf(e) {
    if (e.propertyName === "value" && xs(hl)) {
      var t = [];
      Bf(
        t,
        hl,
        e,
        oc(e)
      ), Of(fy, t);
    }
  }
  function dy(e, t, n) {
    e === "focusin" ? (Xf(), dl = t, hl = n, dl.attachEvent("onpropertychange", Lf)) : e === "focusout" && Xf();
  }
  function hy(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return xs(hl);
  }
  function my(e, t) {
    if (e === "click") return xs(t);
  }
  function gy(e, t) {
    if (e === "input" || e === "change")
      return xs(t);
  }
  function vy(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var Yt = typeof Object.is == "function" ? Object.is : vy;
  function ml(e, t) {
    if (Yt(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var n = Object.keys(e), a = Object.keys(t);
    if (n.length !== a.length) return !1;
    for (a = 0; a < n.length; a++) {
      var l = n[a];
      if (!Pu.call(t, l) || !Yt(e[l], t[l]))
        return !1;
    }
    return !0;
  }
  function Sc(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function Gf(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Qf(e, t) {
    var n = Gf(e);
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
      n = Gf(n);
    }
  }
  function Kf(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Kf(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Jf(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var t = Sc(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = Sc(e.document);
    }
    return t;
  }
  function xc(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var yy = jn && "documentMode" in document && 11 >= document.documentMode, vi = null, Tc = null, gl = null, Ac = !1;
  function $f(e, t, n) {
    var a = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    Ac || vi == null || vi !== Sc(a) || (a = vi, "selectionStart" in a && xc(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), gl && ml(gl, a) || (gl = a, a = xu(Tc, "onSelect"), 0 < a.length && (t = new _s(
      "onSelect",
      "select",
      null,
      t,
      n
    ), e.push({ event: t, listeners: a }), t.target = vi)));
  }
  function Ua(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var yi = {
    animationend: Ua("Animation", "AnimationEnd"),
    animationiteration: Ua("Animation", "AnimationIteration"),
    animationstart: Ua("Animation", "AnimationStart"),
    transitionrun: Ua("Transition", "TransitionRun"),
    transitionstart: Ua("Transition", "TransitionStart"),
    transitioncancel: Ua("Transition", "TransitionCancel"),
    transitionend: Ua("Transition", "TransitionEnd")
  }, Ec = {}, Ff = {};
  jn && (Ff = document.createElement("div").style, "AnimationEvent" in window || (delete yi.animationend.animation, delete yi.animationiteration.animation, delete yi.animationstart.animation), "TransitionEvent" in window || delete yi.transitionend.transition);
  function wa(e) {
    if (Ec[e]) return Ec[e];
    if (!yi[e]) return e;
    var t = yi[e], n;
    for (n in t)
      if (t.hasOwnProperty(n) && n in Ff)
        return Ec[e] = t[n];
    return e;
  }
  var Wf = wa("animationend"), Pf = wa("animationiteration"), ed = wa("animationstart"), py = wa("transitionrun"), by = wa("transitionstart"), _y = wa("transitioncancel"), td = wa("transitionend"), nd = /* @__PURE__ */ new Map(), Mc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Mc.push("scrollEnd");
  function fn(e, t) {
    nd.set(e, t), ja(t, [e]);
  }
  var Sy = 0;
  function Un(e, t) {
    if (e.name != null && e.name !== "auto") return e.name;
    if (t.autoName !== null) return t.autoName;
    e = gn.identifierPrefix;
    var n = Sy++;
    return e = "_" + e + "t_" + n.toString(32) + "_", t.autoName = e;
  }
  function ad(e) {
    if (e == null || typeof e == "string")
      return e;
    var t = null, n = qi;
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
  function wn(e, t) {
    return e = ad(e), t = ad(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
  }
  var Ts = typeof reportError == "function" ? reportError : function(e) {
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
  }, Ft = [], pi = 0, kc = 0;
  function As() {
    for (var e = pi, t = kc = pi = 0; t < e; ) {
      var n = Ft[t];
      Ft[t++] = null;
      var a = Ft[t];
      Ft[t++] = null;
      var l = Ft[t];
      Ft[t++] = null;
      var s = Ft[t];
      if (Ft[t++] = null, a !== null && l !== null) {
        var f = a.pending;
        f === null ? l.next = l : (l.next = f.next, f.next = l), a.pending = l;
      }
      s !== 0 && id(n, l, s);
    }
  }
  function Es(e, t, n, a) {
    Ft[pi++] = e, Ft[pi++] = t, Ft[pi++] = n, Ft[pi++] = a, kc |= a, e.lanes |= a, e = e.alternate, e !== null && (e.lanes |= a);
  }
  function Oc(e, t, n, a) {
    return Es(e, t, n, a), Ms(e);
  }
  function qa(e, t) {
    return Es(e, null, null, t), Ms(e);
  }
  function id(e, t, n) {
    e.lanes |= n;
    var a = e.alternate;
    a !== null && (a.lanes |= n);
    for (var l = !1, s = e.return; s !== null; )
      s.childLanes |= n, a = s.alternate, a !== null && (a.childLanes |= n), s.tag === 22 && (e = s.stateNode, e === null || e._visibility & 1 || (l = !0)), e = s, s = s.return;
    return e.tag === 3 ? (s = e.stateNode, l && t !== null && (l = 31 - Ht(n), e = s.hiddenUpdates, a = e[l], a === null ? e[l] = [t] : a.push(t), t.lane = n | 536870912), s) : null;
  }
  function Ms(e) {
    if (50 < ql)
      throw ql = 0, gu = null, Error(r(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var bi = {};
  function xy(e, t, n, a) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function zt(e, t, n, a) {
    return new xy(e, t, n, a);
  }
  function zc(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function qn(e, t) {
    var n = e.alternate;
    return n === null ? (n = zt(
      e.tag,
      t,
      e.key,
      e.mode
    ), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 1206910976, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
  }
  function ld(e, t) {
    e.flags &= 1206910978;
    var n = e.alternate;
    return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function ks(e, t, n, a, l, s) {
    var f = 0;
    if (a = e, typeof a == "function") zc(a) && (f = 1);
    else if (typeof a == "string")
      f = $0(
        e,
        n,
        bt.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (a) {
        case Ke:
          return e = zt(31, n, t, l), e.elementType = Ke, e.lanes = s, e;
        case ue:
          return Ia(n.children, l, s, t);
        case Qe:
          f = 8, l |= 24;
          break;
        case qe:
          return e = zt(12, n, t, l | 2), e.elementType = qe, e.lanes = s, e;
        case I:
          return e = zt(13, n, t, l), e.elementType = I, e.lanes = s, e;
        case $:
          return e = zt(19, n, t, l), e.elementType = $, e.lanes = s, e;
        case kt:
        case S:
          return e = l | 32, e = zt(30, n, t, e), e.elementType = S, e.lanes = s, e.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, e;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case Ce:
                f = 10;
                break e;
              case pe:
                f = 9;
                break e;
              case M:
                f = 11;
                break e;
              case be:
                f = 14;
                break e;
              case ge:
                f = 16, a = null;
                break e;
            }
          f = 29, n = Error(
            r(130, e === null ? "null" : typeof e, "")
          ), a = null;
      }
    return t = zt(f, n, t, l), t.elementType = e, t.type = a, t.lanes = s, t;
  }
  function Ia(e, t, n, a) {
    return e = zt(7, e, a, t), e.lanes = n, e;
  }
  function Nc(e, t, n) {
    return e = zt(6, e, null, t), e.lanes = n, e;
  }
  function sd(e) {
    var t = zt(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function Cc(e, t, n) {
    return t = zt(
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
  var ud = /* @__PURE__ */ new WeakMap();
  function Wt(e, t) {
    if (typeof e == "object" && e !== null) {
      var n = ud.get(e);
      return n !== void 0 ? n : (t = {
        value: e,
        source: t,
        stack: ef(t)
      }, ud.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: ef(t)
    };
  }
  var _i = [], Si = 0, Os = null, vl = 0, Pt = [], en = 0, ia = null, bn = 1, _n = "";
  function In(e, t) {
    _i[Si++] = vl, _i[Si++] = Os, Os = e, vl = t;
  }
  function cd(e, t, n) {
    Pt[en++] = bn, Pt[en++] = _n, Pt[en++] = ia, ia = e;
    var a = bn;
    e = _n;
    var l = 32 - Ht(a) - 1;
    a &= ~(1 << l), n += 1;
    var s = 32 - Ht(t) + l;
    if (30 < s) {
      var f = l - l % 5;
      s = (a & (1 << f) - 1).toString(32), a >>= f, l -= f, bn = 1 << 32 - Ht(t) + l | n << l | a, _n = s + e;
    } else
      bn = 1 << s | n << l | a, _n = e;
  }
  function zs(e) {
    e.return !== null && (In(e, 1), cd(e, 1, 0));
  }
  function Dc(e) {
    for (; e === Os; )
      Os = _i[--Si], _i[Si] = null, vl = _i[--Si], _i[Si] = null;
    for (; e === ia; )
      ia = Pt[--en], Pt[en] = null, _n = Pt[--en], Pt[en] = null, bn = Pt[--en], Pt[en] = null;
  }
  function rd(e, t) {
    Pt[en++] = bn, Pt[en++] = _n, Pt[en++] = ia, bn = t.id, _n = t.overflow, ia = e;
  }
  var rt = null, Le = null, _e = !1, la = null, tn = !1, Rc = Error(r(519));
  function sa(e) {
    var t = Error(
      r(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw yl(Wt(t, e)), Rc;
  }
  function od(e) {
    var t = e.stateNode, n = e.type, a = e.memoizedProps;
    switch (t[dt] = e, t[Ot] = a, n) {
      case "dialog":
        xe("cancel", t), xe("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        xe("load", t);
        break;
      case "video":
      case "audio":
        for (n = 0; n < Hl.length; n++)
          xe(Hl[n], t);
        break;
      case "source":
        xe("error", t);
        break;
      case "img":
      case "image":
      case "link":
        xe("error", t), xe("load", t);
        break;
      case "details":
        xe("toggle", t);
        break;
      case "input":
        xe("invalid", t), xf(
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
        xe("invalid", t);
        break;
      case "textarea":
        xe("invalid", t), Af(t, a.value, a.defaultValue, a.children);
    }
    n = a.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || a.suppressHydrationWarning === !0 || Cm(t.textContent, n) ? (a.popover != null && (xe("beforetoggle", t), xe("toggle", t)), a.onScroll != null && xe("scroll", t), a.onScrollEnd != null && xe("scrollend", t), a.onClick != null && (t.onclick = pn), t = !0) : t = !1, t || sa(e, !0);
  }
  function Ns(e) {
    for (rt = e.return; rt; )
      switch (rt.tag) {
        case 5:
        case 31:
        case 13:
          tn = !1;
          return;
        case 27:
        case 3:
          tn = !0;
          return;
        default:
          rt = rt.return;
      }
  }
  function xi(e) {
    if (e !== rt) return !1;
    if (!_e) return Ns(e), _e = !0, !1;
    var t = e.tag, n;
    if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = !(n !== "form" && n !== "button") || ro(e.type, e.memoizedProps)), n = !n), n && Le && sa(e), Ns(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(317));
      Le = $m(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(317));
      Le = $m(e);
    } else
      t === 27 ? (t = Le, xa(e.type) ? (e = bo, bo = null, Le = e) : Le = t) : Le = rt ? an(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Ha() {
    Le = rt = null, _e = !1;
  }
  function jc() {
    var e = la;
    return e !== null && (Dt === null ? Dt = e : Dt.push.apply(
      Dt,
      e
    ), la = null), e;
  }
  function yl(e) {
    la === null ? la = [e] : la.push(e);
  }
  var Uc = rn(null), Ba = null, Hn = null;
  function ua(e, t, n) {
    He(Uc, t._currentValue), t._currentValue = n;
  }
  function Bn(e) {
    e._currentValue = Uc.current, et(Uc);
  }
  function Cs(e, t, n) {
    for (; e !== null; ) {
      var a = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, a !== null && (a.childLanes |= t)) : a !== null && (a.childLanes & t) !== t && (a.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function wc(e, t, n, a) {
    var l = e.child;
    for (l !== null && (l.return = e); l !== null; ) {
      var s = l.dependencies;
      if (s !== null) {
        var f = l.child;
        s = s.firstContext;
        e: for (; s !== null; ) {
          var h = s;
          s = l;
          for (var y = 0; y < t.length; y++)
            if (h.context === t[y]) {
              s.lanes |= n, h = s.alternate, h !== null && (h.lanes |= n), Cs(
                s.return,
                n,
                e
              ), a || (f = null);
              break e;
            }
          s = h.next;
        }
      } else if (l.tag === 18) {
        if (f = l.return, f === null) throw Error(r(341));
        f.lanes |= n, s = f.alternate, s !== null && (s.lanes |= n), Cs(f, n, e), f = null;
      } else
        l.tag === 13 && l.memoizedState !== null && l.memoizedState.dehydrated === null ? (l.lanes |= n, f = l.alternate, f !== null && (f.lanes |= n), Cs(
          l.return,
          n,
          e
        ), f = l.child, f = f !== null ? f.sibling : null) : f = l.child;
      if (f !== null) f.return = l;
      else
        for (f = l; f !== null; ) {
          if (f === e) {
            f = null;
            break;
          }
          if (l = f.sibling, l !== null) {
            l.return = f.return, f = l;
            break;
          }
          f = f.return;
        }
      l = f;
    }
  }
  function Ya(e, t, n, a) {
    e = null;
    for (var l = t, s = !1; l !== null; ) {
      if (!s) {
        if ((l.flags & 524288) !== 0) s = !0;
        else if ((l.flags & 262144) !== 0) break;
      }
      if (l.tag === 10) {
        var f = l.alternate;
        if (f === null) throw Error(r(387));
        if (f = f.memoizedProps, f !== null) {
          var h = l.type;
          Yt(l.pendingProps.value, f.value) || (e !== null ? e.push(h) : e = [h]);
        }
      } else if (l === Na.current) {
        if (f = l.alternate, f === null) throw Error(r(387));
        f.memoizedState.memoizedState !== l.memoizedState.memoizedState && (e !== null ? e.push(Qi) : e = [Qi]);
      }
      l = l.return;
    }
    return e !== null && wc(
      t,
      e,
      n,
      a
    ), t.flags |= 262144, e !== null;
  }
  function Ds(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!Yt(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function Za(e) {
    Ba = e, Hn = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function ht(e) {
    return fd(Ba, e);
  }
  function Rs(e, t) {
    return Ba === null && Za(e), fd(e, t);
  }
  function fd(e, t) {
    var n = t._currentValue;
    if (t = { context: t, memoizedValue: n, next: null }, Hn === null) {
      if (e === null) throw Error(r(308));
      Hn = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else Hn = Hn.next = t;
    return n;
  }
  var Ty = typeof AbortController < "u" ? AbortController : function() {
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
  }, Ay = u.unstable_scheduleCallback, Ey = u.unstable_NormalPriority, nt = {
    $$typeof: Ce,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function qc() {
    return {
      controller: new Ty(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function pl(e) {
    e.refCount--, e.refCount === 0 && Ay(Ey, function() {
      e.controller.abort();
    });
  }
  function dd(e, t) {
    if ((e.pendingLanes & 4194048) !== 0) {
      var n = e.transitionTypes;
      for (n === null && (n = e.transitionTypes = []), e = 0; e < t.length; e++) {
        var a = t[e];
        n.indexOf(a) === -1 && n.push(a);
      }
    }
  }
  var bl = null;
  function My(e) {
    var t = e.transitionTypes;
    return e.transitionTypes = null, t;
  }
  var _l = null, Ic = 0, Va = 0, Ti = null;
  function ky(e, t) {
    if (_l === null) {
      var n = _l = [];
      Ic = 0, Va = eo(), Ti = {
        status: "pending",
        value: void 0,
        then: function(a) {
          n.push(a);
        }
      };
    }
    return Ic++, t.then(hd, hd), t;
  }
  function hd() {
    if (--Ic === 0 && (bl = null, _l !== null)) {
      Ti !== null && (Ti.status = "fulfilled");
      var e = _l;
      _l = null, Va = 0, Ti = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function Oy(e, t) {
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
  var md = P.S;
  P.S = function(e, t) {
    if (sm = qt(), typeof t == "object" && t !== null && typeof t.then == "function" && ky(e, t), bl !== null)
      for (var n = Yi; n !== null; )
        dd(n, bl), n = n.next;
    if (n = e.types, n !== null) {
      for (var a = Yi; a !== null; )
        dd(a, n), a = a.next;
      if (Va !== 0) {
        a = bl, a === null && (a = bl = []);
        for (var l = 0; l < n.length; l++) {
          var s = n[l];
          a.indexOf(s) === -1 && a.push(s);
        }
      }
    }
    md !== null && md(e, t);
  };
  var Xa = rn(null);
  function Hc() {
    var e = Xa.current;
    return e !== null ? e : Xe.pooledCache;
  }
  function js(e, t) {
    t === null ? He(Xa, Xa.current) : He(Xa, t.pool);
  }
  function gd() {
    var e = Hc();
    return e === null ? null : { parent: nt._currentValue, pool: e };
  }
  var Ai = Error(r(460)), Bc = Error(r(474)), Us = Error(r(542)), ws = { then: function() {
  } };
  function vd(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function yd(e, t, n) {
    switch (n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then(pn, pn), t = n), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, bd(e), e === void 0 && !("reason" in t) ? Error(r(600)) : e;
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
            throw e = t.reason, bd(e), e;
        }
        throw Ga = t, Ai;
    }
  }
  function La(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (n) {
      throw n !== null && typeof n == "object" && typeof n.then == "function" ? (Ga = n, Ai) : n;
    }
  }
  var Ga = null;
  function pd() {
    if (Ga === null) throw Error(r(459));
    var e = Ga;
    return Ga = null, e;
  }
  function bd(e) {
    if (e === Ai || e === Us)
      throw Error(r(483));
  }
  var Ei = null, Sl = 0;
  function qs(e) {
    var t = Sl;
    return Sl += 1, Ei === null && (Ei = []), yd(Ei, e, t);
  }
  function ca(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function Is(e, t) {
    throw t.$$typeof === W ? Error(r(525)) : (e = Object.prototype.toString.call(t), Error(
      r(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function _d(e) {
    function t(A, _) {
      if (e) {
        var N = A.deletions;
        N === null ? (A.deletions = [_], A.flags |= 16) : N.push(_);
      }
    }
    function n(A, _) {
      if (!e) return null;
      for (; _ !== null; )
        t(A, _), _ = _.sibling;
      return null;
    }
    function a(A) {
      for (var _ = /* @__PURE__ */ new Map(); A !== null; )
        A.key === null ? _.set(A.index, A) : _.set(A.key, A), A = A.sibling;
      return _;
    }
    function l(A, _) {
      return A = qn(A, _), A.index = 0, A.sibling = null, A;
    }
    function s(A, _, N) {
      return A.index = N, e ? (N = A.alternate, N !== null ? (N = N.index, N < _ ? (A.flags |= 2, _) : N) : (A.flags |= 134217730, _)) : (A.flags |= 1048576, _);
    }
    function f(A) {
      return e && A.alternate === null && (A.flags |= 134217730), A;
    }
    function h(A, _, N, U) {
      return _ === null || _.tag !== 6 ? (_ = Nc(N, A.mode, U), _.return = A, _) : (_ = l(_, N), _.return = A, _);
    }
    function y(A, _, N, U) {
      var K = N.type;
      return K === ue ? (A = D(
        A,
        _,
        N.props.children,
        U,
        N.key
      ), ca(A, N), A) : _ !== null && (_.elementType === K || typeof K == "object" && K !== null && K.$$typeof === ge && La(K) === _.type) ? (_ = l(_, N.props), ca(_, N), _.return = A, _) : (_ = ks(
        N.type,
        N.key,
        N.props,
        null,
        A.mode,
        U
      ), ca(_, N), _.return = A, _);
    }
    function E(A, _, N, U) {
      return _ === null || _.tag !== 4 || _.stateNode.containerInfo !== N.containerInfo || _.stateNode.implementation !== N.implementation ? (_ = Cc(N, A.mode, U), _.return = A, _) : (_ = l(_, N.children || []), _.return = A, _);
    }
    function D(A, _, N, U, K) {
      return _ === null || _.tag !== 7 ? (_ = Ia(
        N,
        A.mode,
        U,
        K
      ), _.return = A, _) : (_ = l(_, N), _.return = A, _);
    }
    function w(A, _, N) {
      if (typeof _ == "string" && _ !== "" || typeof _ == "number" || typeof _ == "bigint")
        return _ = Nc(
          "" + _,
          A.mode,
          N
        ), _.return = A, _;
      if (typeof _ == "object" && _ !== null) {
        switch (_.$$typeof) {
          case je:
            return N = ks(
              _.type,
              _.key,
              _.props,
              null,
              A.mode,
              N
            ), ca(N, _), N.return = A, N;
          case Q:
            return _ = Cc(
              _,
              A.mode,
              N
            ), _.return = A, _;
          case ge:
            return _ = La(_), w(A, _, N);
        }
        if (ze(_) || ae(_))
          return _ = Ia(
            _,
            A.mode,
            N,
            null
          ), _.return = A, _;
        if (typeof _.then == "function")
          return w(A, qs(_), N);
        if (_.$$typeof === Ce)
          return w(
            A,
            Rs(A, _),
            N
          );
        Is(A, _);
      }
      return null;
    }
    function x(A, _, N, U) {
      var K = _ !== null ? _.key : null;
      if (typeof N == "string" && N !== "" || typeof N == "number" || typeof N == "bigint")
        return K !== null ? null : h(A, _, "" + N, U);
      if (typeof N == "object" && N !== null) {
        switch (N.$$typeof) {
          case je:
            return N.key === K ? y(A, _, N, U) : null;
          case Q:
            return N.key === K ? E(A, _, N, U) : null;
          case ge:
            return N = La(N), x(A, _, N, U);
        }
        if (ze(N) || ae(N))
          return K !== null ? null : D(A, _, N, U, null);
        if (typeof N.then == "function")
          return x(
            A,
            _,
            qs(N),
            U
          );
        if (N.$$typeof === Ce)
          return x(
            A,
            _,
            Rs(A, N),
            U
          );
        Is(A, N);
      }
      return null;
    }
    function C(A, _, N, U, K) {
      if (typeof U == "string" && U !== "" || typeof U == "number" || typeof U == "bigint")
        return A = A.get(N) || null, h(_, A, "" + U, K);
      if (typeof U == "object" && U !== null) {
        switch (U.$$typeof) {
          case je:
            return A = A.get(
              U.key === null ? N : U.key
            ) || null, y(_, A, U, K);
          case Q:
            return A = A.get(
              U.key === null ? N : U.key
            ) || null, E(_, A, U, K);
          case ge:
            return U = La(U), C(
              A,
              _,
              N,
              U,
              K
            );
        }
        if (ze(U) || ae(U))
          return A = A.get(N) || null, D(_, A, U, K, null);
        if (typeof U.then == "function")
          return C(
            A,
            _,
            N,
            qs(U),
            K
          );
        if (U.$$typeof === Ce)
          return C(
            A,
            _,
            N,
            Rs(_, U),
            K
          );
        Is(_, U);
      }
      return null;
    }
    function V(A, _, N, U) {
      for (var K = null, Me = null, ie = _, se = _ = 0, lt = null; ie !== null && se < N.length; se++) {
        ie.index > se ? (lt = ie, ie = null) : lt = ie.sibling;
        var Ne = x(
          A,
          ie,
          N[se],
          U
        );
        if (Ne === null) {
          ie === null && (ie = lt);
          break;
        }
        e && ie && Ne.alternate === null && t(A, ie), _ = s(Ne, _, se), Me === null ? K = Ne : Me.sibling = Ne, Me = Ne, ie = lt;
      }
      if (se === N.length)
        return n(A, ie), _e && In(A, se), K;
      if (ie === null) {
        for (; se < N.length; se++)
          ie = w(A, N[se], U), ie !== null && (_ = s(
            ie,
            _,
            se
          ), Me === null ? K = ie : Me.sibling = ie, Me = ie);
        return _e && In(A, se), K;
      }
      for (ie = a(ie); se < N.length; se++)
        lt = C(
          ie,
          A,
          se,
          N[se],
          U
        ), lt !== null && (e && (Ne = lt.alternate, Ne !== null && ie.delete(Ne.key === null ? se : Ne.key)), _ = s(
          lt,
          _,
          se
        ), Me === null ? K = lt : Me.sibling = lt, Me = lt);
      return e && ie.forEach(function(ka) {
        return t(A, ka);
      }), _e && In(A, se), K;
    }
    function F(A, _, N, U) {
      if (N == null) throw Error(r(151));
      for (var K = null, Me = null, ie = _, se = _ = 0, lt = null, Ne = N.next(); ie !== null && !Ne.done; se++, Ne = N.next()) {
        ie.index > se ? (lt = ie, ie = null) : lt = ie.sibling;
        var ka = x(A, ie, Ne.value, U);
        if (ka === null) {
          ie === null && (ie = lt);
          break;
        }
        e && ie && ka.alternate === null && t(A, ie), _ = s(ka, _, se), Me === null ? K = ka : Me.sibling = ka, Me = ka, ie = lt;
      }
      if (Ne.done)
        return n(A, ie), _e && In(A, se), K;
      if (ie === null) {
        for (; !Ne.done; se++, Ne = N.next())
          Ne = w(A, Ne.value, U), Ne !== null && (_ = s(Ne, _, se), Me === null ? K = Ne : Me.sibling = Ne, Me = Ne);
        return _e && In(A, se), K;
      }
      for (ie = a(ie); !Ne.done; se++, Ne = N.next())
        Ne = C(ie, A, se, Ne.value, U), Ne !== null && (e && (lt = Ne.alternate, lt !== null && ie.delete(
          lt.key === null ? se : lt.key
        )), _ = s(Ne, _, se), Me === null ? K = Ne : Me.sibling = Ne, Me = Ne);
      return e && ie.forEach(function(cp) {
        return t(A, cp);
      }), _e && In(A, se), K;
    }
    function he(A, _, N, U) {
      if (typeof N == "object" && N !== null && N.type === ue && N.key === null && N.props.ref === void 0 && (N = N.props.children), typeof N == "object" && N !== null) {
        switch (N.$$typeof) {
          case je:
            e: {
              for (var K = N.key; _ !== null; ) {
                if (_.key === K) {
                  if (K = N.type, K === ue) {
                    if (_.tag === 7) {
                      n(
                        A,
                        _.sibling
                      ), U = l(
                        _,
                        N.props.children
                      ), ca(U, N), U.return = A, A = U;
                      break e;
                    }
                  } else if (_.elementType === K || typeof K == "object" && K !== null && K.$$typeof === ge && La(K) === _.type) {
                    n(
                      A,
                      _.sibling
                    ), U = l(_, N.props), ca(U, N), U.return = A, A = U;
                    break e;
                  }
                  n(A, _);
                  break;
                } else t(A, _);
                _ = _.sibling;
              }
              N.type === ue ? (U = Ia(
                N.props.children,
                A.mode,
                U,
                N.key
              ), ca(U, N), U.return = A, A = U) : (U = ks(
                N.type,
                N.key,
                N.props,
                null,
                A.mode,
                U
              ), ca(U, N), U.return = A, A = U);
            }
            return f(A);
          case Q:
            e: {
              for (K = N.key; _ !== null; ) {
                if (_.key === K)
                  if (_.tag === 4 && _.stateNode.containerInfo === N.containerInfo && _.stateNode.implementation === N.implementation) {
                    n(
                      A,
                      _.sibling
                    ), U = l(_, N.children || []), U.return = A, A = U;
                    break e;
                  } else {
                    n(A, _);
                    break;
                  }
                else t(A, _);
                _ = _.sibling;
              }
              U = Cc(N, A.mode, U), U.return = A, A = U;
            }
            return f(A);
          case ge:
            return N = La(N), he(
              A,
              _,
              N,
              U
            );
        }
        if (ze(N))
          return V(
            A,
            _,
            N,
            U
          );
        if (ae(N)) {
          if (K = ae(N), typeof K != "function") throw Error(r(150));
          return N = K.call(N), F(
            A,
            _,
            N,
            U
          );
        }
        if (typeof N.then == "function")
          return he(
            A,
            _,
            qs(N),
            U
          );
        if (N.$$typeof === Ce)
          return he(
            A,
            _,
            Rs(A, N),
            U
          );
        Is(A, N);
      }
      return typeof N == "string" && N !== "" || typeof N == "number" || typeof N == "bigint" ? (N = "" + N, _ !== null && _.tag === 6 ? (n(A, _.sibling), U = l(_, N), U.return = A, A = U) : (n(A, _), U = Nc(N, A.mode, U), U.return = A, A = U), f(A)) : n(A, _);
    }
    return function(A, _, N, U) {
      try {
        Sl = 0;
        var K = he(
          A,
          _,
          N,
          U
        );
        return Ei = null, K;
      } catch (ie) {
        if (ie === Ai || ie === Us) throw ie;
        var Me = zt(29, ie, null, A.mode);
        return Me.lanes = U, Me.return = A, Me;
      }
    };
  }
  var Qa = _d(!0), Sd = _d(!1), ra = !1;
  function Yc(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Zc(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function oa(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function fa(e, t, n) {
    var a = e.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (we & 2) !== 0) {
      var l = a.pending;
      return l === null ? t.next = t : (t.next = l.next, l.next = t), a.pending = t, t = Ms(e), id(e, null, n), t;
    }
    return Es(e, a, t, n), Ms(e);
  }
  function xl(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194048) !== 0)) {
      var a = t.lanes;
      a &= e.pendingLanes, n |= a, t.lanes = n, cf(e, n);
    }
  }
  function Vc(e, t) {
    var n = e.updateQueue, a = e.alternate;
    if (a !== null && (a = a.updateQueue, n === a)) {
      var l = null, s = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var f = {
            lane: n.lane,
            tag: n.tag,
            payload: n.payload,
            callback: null,
            next: null
          };
          s === null ? l = s = f : s = s.next = f, n = n.next;
        } while (n !== null);
        s === null ? l = s = t : s = s.next = t;
      } else l = s = t;
      n = {
        baseState: a.baseState,
        firstBaseUpdate: l,
        lastBaseUpdate: s,
        shared: a.shared,
        callbacks: a.callbacks
      }, e.updateQueue = n;
      return;
    }
    e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
  }
  var Xc = !1;
  function Tl() {
    if (Xc) {
      var e = Ti;
      if (e !== null) throw e;
    }
  }
  function Al(e, t, n, a) {
    Xc = !1;
    var l = e.updateQueue;
    ra = !1;
    var s = l.firstBaseUpdate, f = l.lastBaseUpdate, h = l.shared.pending;
    if (h !== null) {
      l.shared.pending = null;
      var y = h, E = y.next;
      y.next = null, f === null ? s = E : f.next = E, f = y;
      var D = e.alternate;
      D !== null && (D = D.updateQueue, h = D.lastBaseUpdate, h !== f && (h === null ? D.firstBaseUpdate = E : h.next = E, D.lastBaseUpdate = y));
    }
    if (s !== null) {
      var w = l.baseState;
      f = 0, D = E = y = null, h = s;
      do {
        var x = h.lane & -536870913, C = x !== h.lane;
        if (C ? (Ee & x) === x : (a & x) === x) {
          x !== 0 && x === Va && (Xc = !0), D !== null && (D = D.next = {
            lane: 0,
            tag: h.tag,
            payload: h.payload,
            callback: null,
            next: null
          });
          e: {
            var V = e, F = h;
            x = t;
            var he = n;
            switch (F.tag) {
              case 1:
                if (V = F.payload, typeof V == "function") {
                  w = V.call(he, w, x);
                  break e;
                }
                w = V;
                break e;
              case 3:
                V.flags = V.flags & -65537 | 128;
              case 0:
                if (V = F.payload, x = typeof V == "function" ? V.call(he, w, x) : V, x == null) break e;
                w = G({}, w, x);
                break e;
              case 2:
                ra = !0;
            }
          }
          x = h.callback, x !== null && (e.flags |= 64, C && (e.flags |= 8192), C = l.callbacks, C === null ? l.callbacks = [x] : C.push(x));
        } else
          C = {
            lane: x,
            tag: h.tag,
            payload: h.payload,
            callback: h.callback,
            next: null
          }, D === null ? (E = D = C, y = w) : D = D.next = C, f |= x;
        if (h = h.next, h === null) {
          if (h = l.shared.pending, h === null)
            break;
          C = h, h = C.next, C.next = null, l.lastBaseUpdate = C, l.shared.pending = null;
        }
      } while (!0);
      D === null && (y = w), l.baseState = y, l.firstBaseUpdate = E, l.lastBaseUpdate = D, s === null && (l.shared.lanes = 0), pa |= f, e.lanes = f, e.memoizedState = w;
    }
  }
  function xd(e, t) {
    if (typeof e != "function")
      throw Error(r(191, e));
    e.call(t);
  }
  function Td(e, t) {
    var n = e.callbacks;
    if (n !== null)
      for (e.callbacks = null, e = 0; e < n.length; e++)
        xd(n[e], t);
  }
  var da = rn(null), Hs = rn(0);
  function Ad(e, t) {
    e = Ln, He(Hs, e), He(da, t), Ln = e | t.baseLanes;
  }
  function Lc() {
    He(Hs, Ln), He(da, da.current);
  }
  function Gc() {
    Ln = Hs.current, et(da), et(Hs);
  }
  var mt = rn(null), _t = null;
  function ha(e) {
    var t = e.alternate;
    He(gt, gt.current & 1), He(mt, e), _t === null && (t === null || da.current !== null || t.memoizedState !== null) && (_t = e);
  }
  function Qc(e) {
    He(gt, gt.current), He(mt, e), _t === null && (_t = e);
  }
  function Ed(e) {
    e.tag === 22 ? (He(gt, gt.current), He(mt, e), _t === null && (_t = e)) : ma();
  }
  function ma() {
    He(gt, gt.current), He(mt, mt.current);
  }
  function Zt(e) {
    et(mt), _t === e && (_t = null), et(gt);
  }
  var gt = rn(0);
  function El(e, t) {
    He(mt, mt.current), He(gt, t);
  }
  function Kc(e) {
    et(gt), et(mt), _t === e && (_t = null);
  }
  function Bs(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var n = t.memoizedState;
        if (n !== null && (n = n.dehydrated, n === null || yo(n) || po(n)))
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
  var Yn = 0, de = null, Ve = null, at = null, Ys = !1, Mi = !1, Ka = !1, Zs = 0, Ml = 0, ki = null, zy = 0;
  function We() {
    throw Error(r(321));
  }
  function Jc(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++)
      if (!Yt(e[n], t[n])) return !1;
    return !0;
  }
  function $c(e, t, n, a, l, s) {
    return Yn = s, de = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, P.H = e === null || e.memoizedState === null ? ch : rh, Ka = !1, s = n(a, l), Ka = !1, Mi && (s = kd(
      t,
      n,
      a,
      l
    )), Md(e), s;
  }
  function Md(e) {
    P.H = Js;
    var t = Ve !== null && Ve.next !== null;
    if (Yn = 0, at = Ve = de = null, Ys = !1, Ml = 0, ki = null, t) throw Error(r(300));
    e === null || it || (e = e.dependencies, e !== null && Ds(e) && (it = !0));
  }
  function kd(e, t, n, a) {
    de = e;
    var l = 0;
    do {
      if (Mi && (ki = null), Ml = 0, Mi = !1, 25 <= l) throw Error(r(301));
      if (l += 1, at = Ve = null, e.updateQueue != null) {
        var s = e.updateQueue;
        s.lastEffect = null, s.events = null, s.stores = null, s.memoCache != null && (s.memoCache.index = 0);
      }
      P.H = qy, s = t(n, a);
    } while (Mi);
    return s;
  }
  function Ny() {
    var e = P.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? kl(t) : t, e = e.useState()[0], (Ve !== null ? Ve.memoizedState : null) !== e && (de.flags |= 1024), t;
  }
  function Fc() {
    var e = Zs !== 0;
    return Zs = 0, e;
  }
  function Wc(e, t, n) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
  }
  function Pc(e) {
    if (Ys) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      Ys = !1;
    }
    Yn = 0, at = Ve = de = null, Mi = !1, Ml = Zs = 0, ki = null;
  }
  function xt() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return at === null ? de.memoizedState = at = e : at = at.next = e, at;
  }
  function tt() {
    if (Ve === null) {
      var e = de.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Ve.next;
    var t = at === null ? de.memoizedState : at.next;
    if (t !== null)
      at = t, Ve = e;
    else {
      if (e === null)
        throw de.alternate === null ? Error(r(467)) : Error(r(310));
      Ve = e, e = {
        memoizedState: Ve.memoizedState,
        baseState: Ve.baseState,
        baseQueue: Ve.baseQueue,
        queue: Ve.queue,
        next: null
      }, at === null ? de.memoizedState = at = e : at = at.next = e;
    }
    return at;
  }
  function Vs() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function kl(e) {
    var t = Ml;
    return Ml += 1, ki === null && (ki = []), e = yd(ki, e, t), t = de, (at === null ? t.memoizedState : at.next) === null && (t = t.alternate, P.H = t === null || t.memoizedState === null ? ch : rh), e;
  }
  function Xs(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return kl(e);
      if (e.$$typeof === B) return;
      if (e.$$typeof === Ce) return ht(e);
    }
    throw Error(r(438, String(e)));
  }
  function er(e) {
    var t = null, n = de.updateQueue;
    if (n !== null && (t = n.memoCache), t == null) {
      var a = de.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (t = {
        data: a.data.map(function(l) {
          return l.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), n === null && (n = Vs(), de.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0)
      for (n = t.data[t.index] = Array(e), a = 0; a < e; a++)
        n[a] = yn;
    return t.index++, n;
  }
  function Zn(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Ls(e) {
    var t = tt();
    return tr(t, Ve, e);
  }
  function tr(e, t, n) {
    var a = e.queue;
    if (a === null) throw Error(r(311));
    a.lastRenderedReducer = n;
    var l = e.baseQueue, s = a.pending;
    if (s !== null) {
      if (l !== null) {
        var f = l.next;
        l.next = s.next, s.next = f;
      }
      t.baseQueue = l = s, a.pending = null;
    }
    if (s = e.baseState, l === null) e.memoizedState = s;
    else {
      t = l.next;
      var h = f = null, y = null, E = t, D = !1;
      do {
        var w = E.lane & -536870913;
        if (w !== E.lane ? (Ee & w) === w : (Yn & w) === w) {
          var x = E.revertLane;
          if (x === 0)
            y !== null && (y = y.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: E.action,
              hasEagerState: E.hasEagerState,
              eagerState: E.eagerState,
              next: null
            }), w === Va && (D = !0);
          else if ((Yn & x) === x) {
            E = E.next, x === Va && (D = !0);
            continue;
          } else
            w = {
              lane: 0,
              revertLane: E.revertLane,
              gesture: null,
              action: E.action,
              hasEagerState: E.hasEagerState,
              eagerState: E.eagerState,
              next: null
            }, y === null ? (h = y = w, f = s) : y = y.next = w, de.lanes |= x, pa |= x;
          w = E.action, Ka && n(s, w), s = E.hasEagerState ? E.eagerState : n(s, w);
        } else
          x = {
            lane: w,
            revertLane: E.revertLane,
            gesture: E.gesture,
            action: E.action,
            hasEagerState: E.hasEagerState,
            eagerState: E.eagerState,
            next: null
          }, y === null ? (h = y = x, f = s) : y = y.next = x, de.lanes |= w, pa |= w;
        E = E.next;
      } while (E !== null && E !== t);
      if (y === null ? f = s : y.next = h, !Yt(s, e.memoizedState) && (it = !0, D && (n = Ti, n !== null)))
        throw n;
      e.memoizedState = s, e.baseState = f, e.baseQueue = y, a.lastRenderedState = s;
    }
    return l === null && (a.lanes = 0), [e.memoizedState, a.dispatch];
  }
  function nr(e) {
    var t = tt(), n = t.queue;
    if (n === null) throw Error(r(311));
    n.lastRenderedReducer = e;
    var a = n.dispatch, l = n.pending, s = t.memoizedState;
    if (l !== null) {
      n.pending = null;
      var f = l = l.next;
      do
        s = e(s, f.action), f = f.next;
      while (f !== l);
      Yt(s, t.memoizedState) || (it = !0), t.memoizedState = s, t.baseQueue === null && (t.baseState = s), n.lastRenderedState = s;
    }
    return [s, a];
  }
  function Od(e, t, n) {
    var a = de, l = tt(), s = _e;
    if (s) {
      if (n === void 0) throw Error(r(407));
      n = n();
    } else n = t();
    var f = !Yt(
      (Ve || l).memoizedState,
      n
    );
    if (f && (l.memoizedState = n, it = !0), l = l.queue, lr(Cd.bind(null, a, l, e), [
      e
    ]), e = l.getSnapshot !== t || f || at !== null && (at.memoizedState.tag & 1) !== 0, Oi(
      e ? 9 : 8,
      { destroy: void 0 },
      Nd.bind(null, a, l, n, t),
      null
    ), e) {
      if (a.flags |= 2048, Xe === null) throw Error(r(349));
      s || (Yn & 127) !== 0 || zd(a, t, n);
    }
    return n;
  }
  function zd(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = de.updateQueue, t === null ? (t = Vs(), de.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function Nd(e, t, n, a) {
    t.value = n, t.getSnapshot = a, Dd(t) && Rd(e);
  }
  function Cd(e, t, n) {
    return n(function() {
      Dd(t) && Rd(e);
    });
  }
  function Dd(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !Yt(e, n);
    } catch {
      return !0;
    }
  }
  function Rd(e) {
    var t = qa(e, 2);
    t !== null && Rt(t, e, 2);
  }
  function ar(e) {
    var t = xt();
    if (typeof e == "function") {
      var n = e;
      if (e = n(), Ka) {
        ta(!0);
        try {
          n();
        } finally {
          ta(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = e, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Zn,
      lastRenderedState: e
    }, t;
  }
  function jd(e, t, n, a) {
    return e.baseState = n, tr(
      e,
      Ve,
      typeof a == "function" ? a : Zn
    );
  }
  function Cy(e, t, n, a, l) {
    if (Ks(e)) throw Error(r(485));
    if (e = t.action, e !== null) {
      var s = {
        payload: l,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(f) {
          s.listeners.push(f);
        }
      };
      P.T !== null ? n(!0) : s.isTransition = !1, a(s), n = t.pending, n === null ? (s.next = t.pending = s, Ud(t, s)) : (s.next = n.next, t.pending = n.next = s);
    }
  }
  function Ud(e, t) {
    var n = t.action, a = t.payload, l = e.state;
    if (t.isTransition) {
      var s = P.T, f = {};
      f.types = s !== null ? s.types : null, P.T = f;
      try {
        var h = n(l, a), y = P.S;
        y !== null && y(f, h), wd(e, t, h);
      } catch (E) {
        ir(e, t, E);
      } finally {
        s !== null && f.types !== null && (s.types = f.types), P.T = s;
      }
    } else
      try {
        s = n(l, a), wd(e, t, s);
      } catch (E) {
        ir(e, t, E);
      }
  }
  function wd(e, t, n) {
    n !== null && typeof n == "object" && typeof n.then == "function" ? n.then(
      function(a) {
        qd(e, t, a);
      },
      function(a) {
        return ir(e, t, a);
      }
    ) : qd(e, t, n);
  }
  function qd(e, t, n) {
    t.status = "fulfilled", t.value = n, Id(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, Ud(e, n)));
  }
  function ir(e, t, n) {
    var a = e.pending;
    if (e.pending = null, a !== null) {
      a = a.next;
      do
        t.status = "rejected", t.reason = n, Id(t), t = t.next;
      while (t !== a);
    }
    e.action = null;
  }
  function Id(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function Hd(e, t) {
    return t;
  }
  function Bd(e, t) {
    if (_e) {
      var n = Xe.formState;
      if (n !== null) {
        e: {
          var a = de;
          if (_e) {
            if (Le) {
              t: {
                for (var l = Le, s = tn; l.nodeType !== 8; ) {
                  if (!s) {
                    l = null;
                    break t;
                  }
                  if (l = an(
                    l.nextSibling
                  ), l === null) {
                    l = null;
                    break t;
                  }
                }
                s = l.data, l = s === "F!" || s === "F" ? l : null;
              }
              if (l) {
                Le = an(
                  l.nextSibling
                ), a = l.data === "F!";
                break e;
              }
            }
            sa(a);
          }
          a = !1;
        }
        a && (t = n[0]);
      }
    }
    return n = xt(), n.memoizedState = n.baseState = t, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Hd,
      lastRenderedState: t
    }, n.queue = a, n = lh.bind(
      null,
      de,
      a
    ), a.dispatch = n, a = ar(!1), s = or.bind(
      null,
      de,
      !1,
      a.queue
    ), a = xt(), l = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, a.queue = l, n = Cy.bind(
      null,
      de,
      l,
      s,
      n
    ), l.dispatch = n, a.memoizedState = e, [t, n, !1];
  }
  function Yd(e) {
    var t = tt();
    return Zd(t, Ve, e);
  }
  function Zd(e, t, n) {
    if (t = tr(
      e,
      t,
      Hd
    )[0], e = Ls(Zn)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var a = kl(t);
      } catch (f) {
        throw f === Ai ? Us : f;
      }
    else a = t;
    t = tt();
    var l = t.queue, s = l.dispatch;
    return n !== t.memoizedState && (de.flags |= 2048, Oi(
      9,
      { destroy: void 0 },
      Dy.bind(null, l, n),
      null
    )), [a, s, e];
  }
  function Dy(e, t) {
    e.action = t;
  }
  function Vd(e) {
    var t = tt(), n = Ve;
    if (n !== null)
      return Zd(t, n, e);
    tt(), t = t.memoizedState, n = tt();
    var a = n.queue.dispatch;
    return n.memoizedState = e, [t, a, !1];
  }
  function Oi(e, t, n, a) {
    return e = { tag: e, create: n, deps: a, inst: t, next: null }, t = de.updateQueue, t === null && (t = Vs(), de.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (a = n.next, n.next = e, e.next = a, t.lastEffect = e), e;
  }
  function Xd() {
    return tt().memoizedState;
  }
  function Gs(e, t, n, a) {
    var l = xt();
    de.flags |= e, l.memoizedState = Oi(
      1 | t,
      { destroy: void 0 },
      n,
      a === void 0 ? null : a
    );
  }
  function Qs(e, t, n, a) {
    var l = tt();
    a = a === void 0 ? null : a;
    var s = l.memoizedState.inst;
    Ve !== null && a !== null && Jc(a, Ve.memoizedState.deps) ? l.memoizedState = Oi(t, s, n, a) : (de.flags |= e, l.memoizedState = Oi(
      1 | t,
      s,
      n,
      a
    ));
  }
  function Ld(e, t) {
    Gs(8390656, 8, e, t);
  }
  function lr(e, t) {
    Qs(2048, 8, e, t);
  }
  function Ry(e) {
    de.flags |= 4;
    var t = de.updateQueue;
    if (t === null)
      t = Vs(), de.updateQueue = t, t.events = [e];
    else {
      var n = t.events;
      n === null ? t.events = [e] : n.push(e);
    }
  }
  function Gd(e) {
    var t = tt().memoizedState;
    return Ry({ ref: t, nextImpl: e }), function() {
      if ((we & 2) !== 0) throw Error(r(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function Qd(e, t) {
    return Qs(4, 2, e, t);
  }
  function Kd(e, t) {
    return Qs(4, 4, e, t);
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
  function $d(e, t, n) {
    n = n != null ? n.concat([e]) : null, Qs(4, 4, Jd.bind(null, t, e), n);
  }
  function sr() {
  }
  function Fd(e, t) {
    var n = tt();
    t = t === void 0 ? null : t;
    var a = n.memoizedState;
    return t !== null && Jc(t, a[1]) ? a[0] : (n.memoizedState = [e, t], e);
  }
  function Wd(e, t) {
    var n = tt();
    t = t === void 0 ? null : t;
    var a = n.memoizedState;
    if (t !== null && Jc(t, a[1]))
      return a[0];
    if (a = e(), Ka) {
      ta(!0);
      try {
        e();
      } finally {
        ta(!1);
      }
    }
    return n.memoizedState = [a, t], a;
  }
  function ur(e, t, n) {
    return n === void 0 || (Yn & 1073741824) !== 0 && (Ee & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = n, e = cm(), de.lanes |= e, pa |= e, n);
  }
  function Pd(e, t, n, a) {
    return Yt(n, t) ? n : da.current !== null ? (e = ur(e, n, a), Yt(e, t) || (it = !0), e) : (Yn & 106) === 0 || (Yn & 1073741824) !== 0 && (Ee & 261930) === 0 ? (it = !0, e.memoizedState = n) : (e = cm(), de.lanes |= e, pa |= e, t);
  }
  function eh(e, t, n, a, l) {
    var s = ce.p;
    ce.p = s !== 0 && 8 > s ? s : 8;
    var f = P.T, h = {};
    h.types = f !== null ? f.types : null, P.T = h, or(e, !1, t, n);
    try {
      var y = l(), E = P.S;
      if (E !== null && E(h, y), y !== null && typeof y == "object" && typeof y.then == "function") {
        var D = Oy(
          y,
          a
        );
        Ol(
          e,
          t,
          D,
          Gt(e)
        );
      } else
        Ol(
          e,
          t,
          a,
          Gt(e)
        );
    } catch (w) {
      Ol(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: w },
        Gt()
      );
    } finally {
      ce.p = s, f !== null && h.types !== null && (f.types = h.types), P.T = f;
    }
  }
  function jy() {
  }
  function cr(e, t, n, a) {
    if (e.tag !== 5) throw Error(r(476));
    var l = th(e).queue;
    eh(
      e,
      l,
      t,
      cn,
      n === null ? jy : function() {
        return nh(e), n(a);
      }
    );
  }
  function th(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: cn,
      baseState: cn,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Zn,
        lastRenderedState: cn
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
        lastRenderedReducer: Zn,
        lastRenderedState: n
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function nh(e) {
    var t = th(e);
    t.next === null && (t = e.alternate.memoizedState), Ol(
      e,
      t.next.queue,
      {},
      Gt()
    );
  }
  function rr() {
    return ht(Qi);
  }
  function ah() {
    return tt().memoizedState;
  }
  function ih() {
    return tt().memoizedState;
  }
  function Uy(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var n = Gt();
          e = oa(n);
          var a = fa(t, e, n);
          a !== null && (Rt(a, t, n), xl(a, t, n)), t = { cache: qc() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function wy(e, t, n) {
    var a = Gt();
    n = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Ks(e) ? sh(t, n) : (n = Oc(e, t, n, a), n !== null && (Rt(n, e, a), uh(n, t, a)));
  }
  function lh(e, t, n) {
    var a = Gt();
    Ol(e, t, n, a);
  }
  function Ol(e, t, n, a) {
    var l = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (Ks(e)) sh(t, l);
    else {
      var s = e.alternate;
      if (e.lanes === 0 && (s === null || s.lanes === 0) && (s = t.lastRenderedReducer, s !== null))
        try {
          var f = t.lastRenderedState, h = s(f, n);
          if (l.hasEagerState = !0, l.eagerState = h, Yt(h, f))
            return Es(e, t, l, 0), Xe === null && As(), !1;
        } catch {
        }
      if (n = Oc(e, t, l, a), n !== null)
        return Rt(n, e, a), uh(n, t, a), !0;
    }
    return !1;
  }
  function or(e, t, n, a) {
    if (a = {
      lane: 2,
      revertLane: eo(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Ks(e)) {
      if (t) throw Error(r(479));
    } else
      t = Oc(
        e,
        n,
        a,
        2
      ), t !== null && Rt(t, e, 2);
  }
  function Ks(e) {
    var t = e.alternate;
    return e === de || t !== null && t === de;
  }
  function sh(e, t) {
    Mi = Ys = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function uh(e, t, n) {
    if ((n & 4194048) !== 0) {
      var a = t.lanes;
      a &= e.pendingLanes, n |= a, t.lanes = n, cf(e, n);
    }
  }
  var Js = {
    readContext: ht,
    use: Xs,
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
  }, ch = {
    readContext: ht,
    use: Xs,
    useCallback: function(e, t) {
      return xt().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: ht,
    useEffect: Ld,
    useImperativeHandle: function(e, t, n) {
      n = n != null ? n.concat([e]) : null, Gs(
        4194308,
        4,
        Jd.bind(null, t, e),
        n
      );
    },
    useLayoutEffect: function(e, t) {
      return Gs(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      Gs(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var n = xt();
      t = t === void 0 ? null : t;
      var a = e();
      if (Ka) {
        ta(!0);
        try {
          e();
        } finally {
          ta(!1);
        }
      }
      return n.memoizedState = [a, t], a;
    },
    useReducer: function(e, t, n) {
      var a = xt();
      if (n !== void 0) {
        var l = n(t);
        if (Ka) {
          ta(!0);
          try {
            n(t);
          } finally {
            ta(!1);
          }
        }
      } else l = t;
      return a.memoizedState = a.baseState = l, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: l
      }, a.queue = e, e = e.dispatch = wy.bind(
        null,
        de,
        e
      ), [a.memoizedState, e];
    },
    useRef: function(e) {
      var t = xt();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = ar(e);
      var t = e.queue, n = lh.bind(null, de, t);
      return t.dispatch = n, [e.memoizedState, n];
    },
    useDebugValue: sr,
    useDeferredValue: function(e, t) {
      var n = xt();
      return ur(n, e, t);
    },
    useTransition: function() {
      var e = ar(!1);
      return e = eh.bind(
        null,
        de,
        e.queue,
        !0,
        !1
      ), xt().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, n) {
      var a = de, l = xt();
      if (_e) {
        if (n === void 0)
          throw Error(r(407));
        n = n();
      } else {
        if (n = t(), Xe === null)
          throw Error(r(349));
        (Ee & 127) !== 0 || zd(a, t, n);
      }
      l.memoizedState = n;
      var s = { value: n, getSnapshot: t };
      return l.queue = s, Ld(Cd.bind(null, a, s, e), [
        e
      ]), a.flags |= 2048, Oi(
        9,
        { destroy: void 0 },
        Nd.bind(
          null,
          a,
          s,
          n,
          t
        ),
        null
      ), n;
    },
    useId: function() {
      var e = xt(), t = Xe.identifierPrefix;
      if (_e) {
        var n = _n, a = bn;
        n = (a & ~(1 << 32 - Ht(a) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = Zs++, 0 < n && (t += "H" + n.toString(32)), t += "_";
      } else
        n = zy++, t = "_" + t + "r_" + n.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: rr,
    useFormState: Bd,
    useActionState: Bd,
    useOptimistic: function(e) {
      var t = xt();
      t.memoizedState = t.baseState = e;
      var n = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = n, t = or.bind(
        null,
        de,
        !0,
        n
      ), n.dispatch = t, [e, t];
    },
    useMemoCache: er,
    useCacheRefresh: function() {
      return xt().memoizedState = Uy.bind(
        null,
        de
      );
    },
    useEffectEvent: function(e) {
      var t = xt(), n = { impl: e };
      return t.memoizedState = n, function() {
        if ((we & 2) !== 0)
          throw Error(r(440));
        return n.impl.apply(void 0, arguments);
      };
    }
  }, rh = {
    readContext: ht,
    use: Xs,
    useCallback: Fd,
    useContext: ht,
    useEffect: lr,
    useImperativeHandle: $d,
    useInsertionEffect: Qd,
    useLayoutEffect: Kd,
    useMemo: Wd,
    useReducer: Ls,
    useRef: Xd,
    useState: function() {
      return Ls(Zn);
    },
    useDebugValue: sr,
    useDeferredValue: function(e, t) {
      var n = tt();
      return Pd(
        n,
        Ve.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Ls(Zn)[0], t = tt().memoizedState;
      return [
        typeof e == "boolean" ? e : kl(e),
        t
      ];
    },
    useSyncExternalStore: Od,
    useId: ah,
    useHostTransitionStatus: rr,
    useFormState: Yd,
    useActionState: Yd,
    useOptimistic: function(e, t) {
      var n = tt();
      return jd(n, Ve, e, t);
    },
    useMemoCache: er,
    useCacheRefresh: ih,
    useEffectEvent: Gd
  }, qy = {
    readContext: ht,
    use: Xs,
    useCallback: Fd,
    useContext: ht,
    useEffect: lr,
    useImperativeHandle: $d,
    useInsertionEffect: Qd,
    useLayoutEffect: Kd,
    useMemo: Wd,
    useReducer: nr,
    useRef: Xd,
    useState: function() {
      return nr(Zn);
    },
    useDebugValue: sr,
    useDeferredValue: function(e, t) {
      var n = tt();
      return Ve === null ? ur(n, e, t) : Pd(
        n,
        Ve.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = nr(Zn)[0], t = tt().memoizedState;
      return [
        typeof e == "boolean" ? e : kl(e),
        t
      ];
    },
    useSyncExternalStore: Od,
    useId: ah,
    useHostTransitionStatus: rr,
    useFormState: Vd,
    useActionState: Vd,
    useOptimistic: function(e, t) {
      var n = tt();
      return Ve !== null ? jd(n, Ve, e, t) : (n.baseState = e, [e, n.queue.dispatch]);
    },
    useMemoCache: er,
    useCacheRefresh: ih,
    useEffectEvent: Gd
  };
  function fr(e, t, n, a) {
    t = e.memoizedState, n = n(a, t), n = n == null ? t : G({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var dr = {
    enqueueSetState: function(e, t, n) {
      e = e._reactInternals;
      var a = Gt(), l = oa(a);
      l.payload = t, n != null && (l.callback = n), t = fa(e, l, a), t !== null && (Rt(t, e, a), xl(t, e, a));
    },
    enqueueReplaceState: function(e, t, n) {
      e = e._reactInternals;
      var a = Gt(), l = oa(a);
      l.tag = 1, l.payload = t, n != null && (l.callback = n), t = fa(e, l, a), t !== null && (Rt(t, e, a), xl(t, e, a));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var n = Gt(), a = oa(n);
      a.tag = 2, t != null && (a.callback = t), t = fa(e, a, n), t !== null && (Rt(t, e, n), xl(t, e, n));
    }
  };
  function oh(e, t, n, a, l, s, f) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(a, s, f) : t.prototype && t.prototype.isPureReactComponent ? !ml(n, a) || !ml(l, s) : !0;
  }
  function fh(e, t, n, a) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, a), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, a), t.state !== e && dr.enqueueReplaceState(t, t.state, null);
  }
  function Ja(e, t) {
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
  function dh(e) {
    Ts(e);
  }
  function hh(e) {
    console.error(e);
  }
  function mh(e) {
    Ts(e);
  }
  function $s(e, t) {
    try {
      var n = e.onUncaughtError;
      n(t.value, { componentStack: t.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function gh(e, t, n) {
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
  function hr(e, t, n) {
    return n = oa(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
      $s(e, t);
    }, n;
  }
  function vh(e) {
    return e = oa(e), e.tag = 3, e;
  }
  function yh(e, t, n, a) {
    var l = n.type.getDerivedStateFromError;
    if (typeof l == "function") {
      var s = a.value;
      e.payload = function() {
        return l(s);
      }, e.callback = function() {
        gh(t, n, a);
      };
    }
    var f = n.stateNode;
    f !== null && typeof f.componentDidCatch == "function" && (e.callback = function() {
      gh(t, n, a), typeof l != "function" && (ba === null ? ba = /* @__PURE__ */ new Set([this]) : ba.add(this));
      var h = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: h !== null ? h : ""
      });
    });
  }
  function Iy(e, t, n, a, l) {
    if (n.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (t = n.alternate, t !== null && Ya(
        t,
        n,
        l,
        !0
      ), n = mt.current, n !== null) {
        switch (n.tag) {
          case 31:
          case 13:
          case 19:
            return _t === null ? yu() : n.alternate === null && Pe === 0 && (Pe = 3), n.flags &= -257, n.flags |= 65536, n.lanes = l, a === ws ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = /* @__PURE__ */ new Set([a]) : t.add(a), Fr(e, a, l)), !1;
          case 22:
            return n.flags |= 65536, a === ws ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = /* @__PURE__ */ new Set([a]) : n.add(a)), Fr(e, a, l)), !1;
        }
        throw Error(r(435, n.tag));
      }
      return Fr(e, a, l), yu(), !1;
    }
    if (_e)
      return t = mt.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = l, a !== Rc && (e = Error(r(422), { cause: a }), yl(Wt(e, n)))) : (a !== Rc && (t = Error(r(423), {
        cause: a
      }), yl(
        Wt(t, n)
      )), e = e.current.alternate, e.flags |= 65536, l &= -l, e.lanes |= l, a = Wt(a, n), l = hr(
        e.stateNode,
        a,
        l
      ), Vc(e, l), Pe !== 4 && (Pe = 2)), !1;
    var s = Error(r(520), { cause: a });
    if (s = Wt(s, n), wl === null ? wl = [s] : wl.push(s), Pe !== 4 && (Pe = 2), t === null) return !0;
    a = Wt(a, n), n = t;
    do {
      switch (n.tag) {
        case 3:
          return n.flags |= 65536, e = l & -l, n.lanes |= e, e = hr(n.stateNode, a, e), Vc(n, e), !1;
        case 1:
          if (t = n.type, s = n.stateNode, (n.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || s !== null && typeof s.componentDidCatch == "function" && (ba === null || !ba.has(s))))
            return n.flags |= 65536, l &= -l, n.lanes |= l, l = vh(l), yh(
              l,
              e,
              n,
              a
            ), Vc(n, l), !1;
          break;
        case 22:
          if (n.memoizedState !== null)
            return n.flags |= 65536, !1;
      }
      n = n.return;
    } while (n !== null);
    return !1;
  }
  var mr = Error(r(461)), it = !1;
  function ut(e, t, n, a) {
    t.child = e === null ? Sd(t, null, n, a) : Qa(
      t,
      e.child,
      n,
      a
    );
  }
  function ph(e, t, n, a, l) {
    n = n.render;
    var s = t.ref;
    if ("ref" in a) {
      var f = {};
      for (var h in a)
        h !== "ref" && (f[h] = a[h]);
    } else f = a;
    return Za(t), a = $c(
      e,
      t,
      n,
      f,
      s,
      l
    ), h = Fc(), e !== null && !it ? (Wc(e, t, l), Vn(e, t, l)) : (_e && h && zs(t), t.flags |= 1, ut(e, t, a, l), t.child);
  }
  function bh(e, t, n, a, l) {
    if (e === null) {
      var s = n.type;
      return typeof s == "function" && !zc(s) && s.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = s, _h(
        e,
        t,
        s,
        a,
        l
      )) : (e = ks(
        n.type,
        null,
        a,
        t,
        t.mode,
        l
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (s = e.child, !xr(e, l)) {
      var f = s.memoizedProps;
      if (n = n.compare, n = n !== null ? n : ml, n(f, a) && e.ref === t.ref)
        return Vn(e, t, l);
    }
    return t.flags |= 1, e = qn(s, a), e.ref = t.ref, e.return = t, t.child = e;
  }
  function _h(e, t, n, a, l) {
    if (e !== null) {
      var s = e.memoizedProps;
      if (ml(s, a) && e.ref === t.ref)
        if (it = !1, t.pendingProps = a = s, xr(e, l))
          (e.flags & 131072) !== 0 && (it = !0);
        else
          return t.lanes = e.lanes, Vn(e, t, l);
    }
    return gr(
      e,
      t,
      n,
      a,
      l
    );
  }
  function Sh(e, t, n, a) {
    var l = a.children, s = e !== null ? e.memoizedState : null;
    if (e === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), a.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (s = s !== null ? s.baseLanes | n : n, e !== null) {
          for (a = t.child = e.child, l = 0; a !== null; )
            l = l | a.lanes | a.childLanes, a = a.sibling;
          a = l & ~s;
        } else a = 0, t.child = null;
        return xh(
          e,
          t,
          s,
          n,
          a
        );
      }
      if ((n & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && js(
          t,
          s !== null ? s.cachePool : null
        ), s !== null ? Ad(t, s) : Lc(), Ed(t);
      else
        return a = t.lanes = 536870912, xh(
          e,
          t,
          s !== null ? s.baseLanes | n : n,
          n,
          a
        );
    } else
      s !== null ? (js(t, s.cachePool), Ad(t, s), ma(), t.memoizedState = null) : (e !== null && js(t, null), Lc(), ma());
    return ut(e, t, l, n), t.child;
  }
  function zl(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function xh(e, t, n, a, l) {
    var s = Hc();
    return s = s === null ? null : { parent: nt._currentValue, pool: s }, t.memoizedState = {
      baseLanes: n,
      cachePool: s
    }, e !== null && js(t, null), Lc(), Ed(t), e !== null && Ya(e, t, a, !0), t.childLanes = l, null;
  }
  function Fs(e, t) {
    return t = Ws(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function Th(e, t, n) {
    return Qa(t, e.child, null, n), e = Fs(t, t.pendingProps), e.flags |= 2, Zt(t), t.memoizedState = null, e;
  }
  function Hy(e, t, n) {
    var a = t.pendingProps, l = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (_e) {
        if (a.mode === "hidden")
          return e = Fs(t, a), t.lanes = 536870912, e.memoizedState = { baseLanes: 0, cachePool: null }, zl(null, e);
        if (Qc(t), (e = Le) ? (e = Jm(
          e,
          tn
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: ia !== null ? { id: bn, overflow: _n } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = sd(e), n.return = t, t.child = n, rt = t, Le = null)) : e = null, e === null) throw sa(t);
        return t.lanes = 536870912, null;
      }
      return Fs(t, a);
    }
    var s = e.memoizedState;
    if (s !== null) {
      var f = s.dehydrated;
      if (Qc(t), l)
        if (t.flags & 256)
          t.flags &= -257, t = Th(
            e,
            t,
            n
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(r(558));
      else if (it || Ya(e, t, n, !1), l = (n & e.childLanes) !== 0, it || l) {
        if (da.current === null) {
          if (a = Xe, a !== null && (f = rf(a, n), f !== 0 && f !== s.retryLane))
            throw s.retryLane = f, qa(e, f), Rt(a, e, f), mr;
          yu();
        }
        t = Th(
          e,
          t,
          n
        );
      } else
        e = s.treeContext, Le = an(f.nextSibling), rt = t, _e = !0, la = null, tn = !1, e !== null && rd(t, e), t = Fs(t, a), t.flags |= 134221824;
      return t;
    }
    return e = qn(e.child, {
      mode: a.mode,
      children: a.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function zi(e, t) {
    var n = t.ref;
    if (n === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof n != "function" && typeof n != "object")
        throw Error(r(284));
      (e === null || e.ref !== n) && (t.flags |= 4194816);
    }
  }
  function gr(e, t, n, a, l) {
    return Za(t), n = $c(
      e,
      t,
      n,
      a,
      void 0,
      l
    ), a = Fc(), e !== null && !it ? (Wc(e, t, l), Vn(e, t, l)) : (_e && a && zs(t), t.flags |= 1, ut(e, t, n, l), t.child);
  }
  function Ah(e, t, n, a, l, s) {
    return Za(t), t.updateQueue = null, n = kd(
      t,
      a,
      n,
      l
    ), Md(e), a = Fc(), e !== null && !it ? (Wc(e, t, s), Vn(e, t, s)) : (_e && a && zs(t), t.flags |= 1, ut(e, t, n, s), t.child);
  }
  function Eh(e, t, n, a, l) {
    if (Za(t), t.stateNode === null) {
      var s = bi, f = n.contextType;
      typeof f == "object" && f !== null && (s = ht(f)), s = new n(a, s), t.memoizedState = s.state !== null && s.state !== void 0 ? s.state : null, s.updater = dr, t.stateNode = s, s._reactInternals = t, s = t.stateNode, s.props = a, s.state = t.memoizedState, s.refs = {}, Yc(t), f = n.contextType, s.context = typeof f == "object" && f !== null ? ht(f) : bi, s.state = t.memoizedState, f = n.getDerivedStateFromProps, typeof f == "function" && (fr(
        t,
        n,
        f,
        a
      ), s.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof s.getSnapshotBeforeUpdate == "function" || typeof s.UNSAFE_componentWillMount != "function" && typeof s.componentWillMount != "function" || (f = s.state, typeof s.componentWillMount == "function" && s.componentWillMount(), typeof s.UNSAFE_componentWillMount == "function" && s.UNSAFE_componentWillMount(), f !== s.state && dr.enqueueReplaceState(s, s.state, null), Al(t, a, s, l), Tl(), s.state = t.memoizedState), typeof s.componentDidMount == "function" && (t.flags |= 4194308), a = !0;
    } else if (e === null) {
      s = t.stateNode;
      var h = t.memoizedProps, y = Ja(n, h);
      s.props = y;
      var E = s.context, D = n.contextType;
      f = bi, typeof D == "object" && D !== null && (f = ht(D));
      var w = n.getDerivedStateFromProps;
      D = typeof w == "function" || typeof s.getSnapshotBeforeUpdate == "function", h = t.pendingProps !== h, D || typeof s.UNSAFE_componentWillReceiveProps != "function" && typeof s.componentWillReceiveProps != "function" || (h || E !== f) && fh(
        t,
        s,
        a,
        f
      ), ra = !1;
      var x = t.memoizedState;
      s.state = x, Al(t, a, s, l), Tl(), E = t.memoizedState, h || x !== E || ra ? (typeof w == "function" && (fr(
        t,
        n,
        w,
        a
      ), E = t.memoizedState), (y = ra || oh(
        t,
        n,
        y,
        a,
        x,
        E,
        f
      )) ? (D || typeof s.UNSAFE_componentWillMount != "function" && typeof s.componentWillMount != "function" || (typeof s.componentWillMount == "function" && s.componentWillMount(), typeof s.UNSAFE_componentWillMount == "function" && s.UNSAFE_componentWillMount()), typeof s.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof s.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = a, t.memoizedState = E), s.props = a, s.state = E, s.context = f, a = y) : (typeof s.componentDidMount == "function" && (t.flags |= 4194308), a = !1);
    } else {
      s = t.stateNode, Zc(e, t), f = t.memoizedProps, D = Ja(n, f), s.props = D, w = t.pendingProps, x = s.context, E = n.contextType, y = bi, typeof E == "object" && E !== null && (y = ht(E)), h = n.getDerivedStateFromProps, (E = typeof h == "function" || typeof s.getSnapshotBeforeUpdate == "function") || typeof s.UNSAFE_componentWillReceiveProps != "function" && typeof s.componentWillReceiveProps != "function" || (f !== w || x !== y) && fh(
        t,
        s,
        a,
        y
      ), ra = !1, x = t.memoizedState, s.state = x, Al(t, a, s, l), Tl();
      var C = t.memoizedState;
      f !== w || x !== C || ra || e !== null && e.dependencies !== null && Ds(e.dependencies) ? (typeof h == "function" && (fr(
        t,
        n,
        h,
        a
      ), C = t.memoizedState), (D = ra || oh(
        t,
        n,
        D,
        a,
        x,
        C,
        y
      ) || e !== null && e.dependencies !== null && Ds(e.dependencies)) ? (E || typeof s.UNSAFE_componentWillUpdate != "function" && typeof s.componentWillUpdate != "function" || (typeof s.componentWillUpdate == "function" && s.componentWillUpdate(a, C, y), typeof s.UNSAFE_componentWillUpdate == "function" && s.UNSAFE_componentWillUpdate(
        a,
        C,
        y
      )), typeof s.componentDidUpdate == "function" && (t.flags |= 4), typeof s.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof s.componentDidUpdate != "function" || f === e.memoizedProps && x === e.memoizedState || (t.flags |= 4), typeof s.getSnapshotBeforeUpdate != "function" || f === e.memoizedProps && x === e.memoizedState || (t.flags |= 1024), t.memoizedProps = a, t.memoizedState = C), s.props = a, s.state = C, s.context = y, a = D) : (typeof s.componentDidUpdate != "function" || f === e.memoizedProps && x === e.memoizedState || (t.flags |= 4), typeof s.getSnapshotBeforeUpdate != "function" || f === e.memoizedProps && x === e.memoizedState || (t.flags |= 1024), a = !1);
    }
    return s = a, zi(e, t), a = (t.flags & 128) !== 0, s || a ? (s = t.stateNode, n = a && typeof n.getDerivedStateFromError != "function" ? null : s.render(), t.flags |= 1, e !== null && a ? (t.child = Qa(
      t,
      e.child,
      null,
      l
    ), t.child = Qa(
      t,
      null,
      n,
      l
    )) : ut(e, t, n, l), t.memoizedState = s.state, e = t.child) : e = Vn(
      e,
      t,
      l
    ), e;
  }
  function Mh(e, t, n, a) {
    return Ha(), t.flags |= 256, ut(e, t, n, a), t.child;
  }
  var vr = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function yr(e) {
    return { baseLanes: e, cachePool: gd() };
  }
  function pr(e, t, n) {
    return e = e !== null ? e.childLanes & ~n : 0, t && (e |= Lt), e;
  }
  function kh(e, t, n) {
    var a = t.pendingProps, l = !1, s = (t.flags & 128) !== 0, f;
    if ((f = s) || (f = e !== null && e.memoizedState === null ? !1 : (gt.current & 2) !== 0), f && (l = !0, t.flags &= -129), f = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (_e) {
        if (l ? ha(t) : ma(), (e = Le) ? (e = Jm(
          e,
          tn
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: ia !== null ? { id: bn, overflow: _n } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = sd(e), n.return = t, t.child = n, rt = t, Le = null)) : e = null, e === null) throw sa(t);
        return po(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return s = a.children, a = a.fallback, l ? (ma(), l = t.mode, s = Ws(
        { mode: "hidden", children: s },
        l
      ), a = Ia(
        a,
        l,
        n,
        null
      ), s.return = t, a.return = t, s.sibling = a, t.child = s, a = t.child, a.memoizedState = yr(n), a.childLanes = pr(
        e,
        f,
        n
      ), t.memoizedState = vr, zl(null, a)) : (ha(t), br(t, s));
    }
    var h = e.memoizedState;
    if (h !== null) {
      var y = h.dehydrated;
      if (y !== null)
        return By(
          e,
          t,
          s,
          f,
          a,
          y,
          h,
          n
        );
    }
    return l ? (ma(), l = a.fallback, s = t.mode, h = e.child, y = h.sibling, a = qn(h, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = h.subtreeFlags & 1206910976, y !== null ? l = qn(y, l) : (l = Ia(
      l,
      s,
      n,
      null
    ), l.flags |= 2), l.return = t, a.return = t, a.sibling = l, t.child = a, zl(null, a), a = t.child, l = e.child.memoizedState, l === null ? l = yr(n) : (s = l.cachePool, s !== null ? (h = nt._currentValue, s = s.parent !== h ? { parent: h, pool: h } : s) : s = gd(), l = {
      baseLanes: l.baseLanes | n,
      cachePool: s
    }), a.memoizedState = l, a.childLanes = pr(
      e,
      f,
      n
    ), t.memoizedState = vr, zl(e.child, a)) : (ha(t), n = e.child, e = n.sibling, n = qn(n, {
      mode: "visible",
      children: a.children
    }), n.return = t, n.sibling = null, e !== null && (f = t.deletions, f === null ? (t.deletions = [e], t.flags |= 16) : f.push(e)), t.child = n, t.memoizedState = null, n);
  }
  function br(e, t) {
    return t = Ws(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function Ws(e, t) {
    return e = zt(22, e, null, t), e.lanes = 0, e;
  }
  function Ps(e, t, n) {
    return Qa(t, e.child, null, n), e = br(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function By(e, t, n, a, l, s, f, h) {
    if (n)
      return t.flags & 256 ? (ha(t), t.flags &= -257, Ps(
        e,
        t,
        h
      )) : t.memoizedState !== null ? (ma(), t.child = e.child, t.flags |= 128, null) : (ma(), s = l.fallback, f = t.mode, l = Ws(
        { mode: "visible", children: l.children },
        f
      ), s = Ia(
        s,
        f,
        h,
        null
      ), s.flags |= 2, l.return = t, s.return = t, l.sibling = s, t.child = l, Qa(t, e.child, null, h), l = t.child, l.memoizedState = yr(h), l.childLanes = pr(
        e,
        a,
        h
      ), t.memoizedState = vr, zl(null, l));
    if (ha(t), po(s)) {
      if (a = s.nextSibling && s.nextSibling.dataset, a) var y = a.dgst;
      return a = y, a !== "" && (l = Error(r(419)), l.stack = "", l.digest = a, yl({ value: l, source: null, stack: null })), Ps(
        e,
        t,
        h
      );
    }
    if (it || Ya(e, t, h, !1), a = (h & e.childLanes) !== 0, it || a) {
      if (da.current !== null)
        return Ps(
          e,
          t,
          h
        );
      if (a = Xe, a !== null && (l = rf(
        a,
        h
      ), l !== 0 && l !== f.retryLane))
        throw f.retryLane = l, qa(e, l), Rt(a, e, l), mr;
      return yo(s) || yu(), Ps(
        e,
        t,
        h
      );
    }
    return yo(s) ? (t.flags |= 192, t.child = e.child, null) : (e = f.treeContext, Le = an(s.nextSibling), rt = t, _e = !0, la = null, tn = !1, e !== null && rd(t, e), t = br(
      t,
      l.children
    ), t.flags |= 134221824, t);
  }
  function Oh(e, t, n) {
    e.lanes |= t;
    var a = e.alternate;
    a !== null && (a.lanes |= t), Cs(e.return, t, n);
  }
  function zh(e) {
    for (var t = null; e !== null; ) {
      var n = e.alternate;
      n !== null && Bs(n) === null && (t = e), e = e.sibling;
    }
    return t;
  }
  function eu(e, t, n, a, l, s) {
    var f = e.memoizedState;
    f === null ? e.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: n,
      tailMode: l,
      treeForkCount: s
    } : (f.isBackwards = t, f.rendering = null, f.renderingStartTime = 0, f.last = a, f.tail = n, f.tailMode = l, f.treeForkCount = s);
  }
  function _r(e) {
    var t = e.child;
    for (e.child = null; t !== null; ) {
      var n = t.sibling;
      t.sibling = e.child, e.child = t, t = n;
    }
  }
  function Sr(e, t, n) {
    var a = t.pendingProps, l = a.revealOrder, s = a.tail;
    a = a.children;
    var f = gt.current;
    if (t.flags & 128)
      return El(t, f), null;
    var h = (f & 2) !== 0;
    if (h ? (f = f & 1 | 2, t.flags |= 128) : f &= 1, El(t, f), l === "backwards" && e !== null ? (_r(e), ut(e, t, a, n), _r(e)) : ut(e, t, a, n), a = _e ? vl : 0, !h && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && Oh(e, n, t);
        else if (e.tag === 19)
          Oh(e, n, t);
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
        n = zh(t.child), n === null ? (l = t.child, t.child = null) : (l = n.sibling, n.sibling = null, _r(t)), eu(
          t,
          !0,
          l,
          null,
          s,
          a
        );
        break;
      case "unstable_legacy-backwards":
        for (n = null, l = t.child, t.child = null; l !== null; ) {
          if (e = l.alternate, e !== null && Bs(e) === null) {
            t.child = l;
            break;
          }
          e = l.sibling, l.sibling = n, n = l, l = e;
        }
        eu(
          t,
          !0,
          n,
          null,
          s,
          a
        );
        break;
      case "together":
        eu(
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
        n = zh(t.child), n === null ? (l = t.child, t.child = null) : (l = n.sibling, n.sibling = null), eu(
          t,
          !1,
          l,
          n,
          s,
          a
        );
    }
    return t.child;
  }
  function Nh(e, t, n) {
    var a = t.pendingProps;
    return ua(t, t.type, a.value), ut(e, t, a.children, n), t.child;
  }
  function Vn(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), pa |= t.lanes, (n & t.childLanes) === 0)
      if (e !== null) {
        if (Ya(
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
      for (e = t.child, n = qn(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; )
        e = e.sibling, n = n.sibling = qn(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function xr(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && Ds(e)));
  }
  function Yy(e, t, n) {
    switch (t.tag) {
      case 3:
        Ca(t, t.stateNode.containerInfo), ua(t, nt, e.memoizedState.cache), Ha();
        break;
      case 27:
      case 5:
        Ju(t);
        break;
      case 4:
        Ca(t, t.stateNode.containerInfo);
        break;
      case 10:
        ua(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, Qc(t), null;
        break;
      case 13:
        var a = t.memoizedState;
        if (a !== null) {
          if (a.dehydrated !== null)
            return ha(t), t.flags |= 128, null;
          a = Ya(
            e,
            t,
            n,
            !1
          );
          var l = t.child.childLanes;
          return a || (n & l) !== 0 ? kh(e, t, n) : (ha(t), e = Vn(
            e,
            t,
            n
          ), e !== null ? e.sibling : null);
        }
        ha(t);
        break;
      case 19:
        if (t.flags & 128)
          return Sr(
            e,
            t,
            n
          );
        if (l = (e.flags & 128) !== 0, a = (n & t.childLanes) !== 0, a || (Ya(
          e,
          t,
          n,
          !1
        ), a = (n & t.childLanes) !== 0), l) {
          if (a)
            return Sr(
              e,
              t,
              n
            );
          t.flags |= 128;
        }
        if (l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), El(t, gt.current), a) break;
        return null;
      case 22:
        return t.lanes = 0, Sh(
          e,
          t,
          n,
          t.pendingProps
        );
      case 24:
        ua(t, nt, e.memoizedState.cache);
    }
    return Vn(e, t, n);
  }
  function Ch(e, t, n) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        it = !0;
      else {
        if (!xr(e, n) && (t.flags & 128) === 0)
          return it = !1, Yy(
            e,
            t,
            n
          );
        it = (e.flags & 131072) !== 0;
      }
    else
      it = !1, _e && (t.flags & 1048576) !== 0 && cd(t, vl, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var a = t.pendingProps;
          if (e = La(t.elementType), t.type = e, typeof e == "function")
            zc(e) ? (a = Ja(e, a), t.tag = 1, t = Eh(
              null,
              t,
              e,
              a,
              n
            )) : (t.tag = 0, t = gr(
              null,
              t,
              e,
              a,
              n
            ));
          else {
            if (e != null) {
              var l = e.$$typeof;
              if (l === M) {
                t.tag = 11, t = ph(
                  null,
                  t,
                  e,
                  a,
                  n
                );
                break e;
              } else if (l === be) {
                t.tag = 14, t = bh(
                  null,
                  t,
                  e,
                  a,
                  n
                );
                break e;
              } else if (l === Ce) {
                t.tag = 10, t.type = e, t = Nh(
                  null,
                  t,
                  n
                );
                break e;
              }
            }
            throw t = Ae(e) || e, Error(r(306, t, ""));
          }
        }
        return t;
      case 0:
        return gr(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 1:
        return a = t.type, l = Ja(
          a,
          t.pendingProps
        ), Eh(
          e,
          t,
          a,
          l,
          n
        );
      case 3:
        e: {
          if (Ca(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(r(387));
          a = t.pendingProps;
          var s = t.memoizedState;
          l = s.element, Zc(e, t), Al(t, a, null, n);
          var f = t.memoizedState;
          if (a = f.cache, ua(t, nt, a), a !== s.cache && wc(
            t,
            [nt],
            n,
            !0
          ), Tl(), a = f.element, s.isDehydrated)
            if (s = {
              element: a,
              isDehydrated: !1,
              cache: f.cache
            }, t.updateQueue.baseState = s, t.memoizedState = s, t.flags & 256) {
              t = Mh(
                e,
                t,
                a,
                n
              );
              break e;
            } else if (a !== l) {
              l = Wt(
                Error(r(424)),
                t
              ), yl(l), t = Mh(
                e,
                t,
                a,
                n
              );
              break e;
            } else
              for (e = t.stateNode.containerInfo, e.nodeType === 9 ? e = e.body : e = e.nodeName === "HTML" ? e.ownerDocument.body : e, Le = an(e.firstChild), rt = t, _e = !0, la = null, tn = !0, n = Sd(
                t,
                null,
                a,
                n
              ), t.child = n; n; )
                n.flags = n.flags & -3 | 134221824, n = n.sibling;
          else {
            if (Ha(), a === l) {
              t = Vn(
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
        return zi(e, t), e === null ? (n = ng(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = n : _e || (t.stateNode = Um(
          t.type,
          t.pendingProps,
          on.current,
          t
        )) : t.memoizedState = ng(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return Ju(t), e === null && _e && (a = t.stateNode = Wm(
          t.type,
          t.pendingProps,
          on.current
        ), rt = t, tn = !0, l = Le, xa(t.type) ? (bo = l, Le = an(a.firstChild)) : Le = l), ut(
          e,
          t,
          t.pendingProps.children,
          n
        ), zi(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && _e && ((l = a = Le) && (a = U0(
          a,
          t.type,
          t.pendingProps,
          tn
        ), a !== null ? (t.stateNode = a, rt = t, Le = an(a.firstChild), tn = !1, l = !0) : l = !1), l || sa(t)), Ju(t), l = t.type, s = t.pendingProps, f = e !== null ? e.memoizedProps : null, a = s.children, ro(l, s) ? a = null : f !== null && ro(l, f) && (t.flags |= 32), t.memoizedState !== null && (l = $c(
          e,
          t,
          Ny,
          null,
          null,
          n
        ), Qi._currentValue = l), zi(e, t), ut(e, t, a, n), t.child;
      case 6:
        return e === null && _e && ((e = n = Le) && (n = w0(
          n,
          t.pendingProps,
          tn
        ), n !== null ? (t.stateNode = n, rt = t, Le = null, e = !0) : e = !1), e || sa(t)), null;
      case 13:
        return kh(e, t, n);
      case 4:
        return Ca(
          t,
          t.stateNode.containerInfo
        ), a = t.pendingProps, e === null ? t.child = Qa(
          t,
          null,
          a,
          n
        ) : ut(e, t, a, n), t.child;
      case 11:
        return ph(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 7:
        return a = t.pendingProps, zi(e, t), ut(e, t, a, n), t.child;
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
        return Nh(e, t, n);
      case 9:
        return l = t.type._context, a = t.pendingProps.children, Za(t), l = ht(l), a = a(l), t.flags |= 1, ut(e, t, a, n), t.child;
      case 14:
        return bh(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 15:
        return _h(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 19:
        return Sr(e, t, n);
      case 31:
        return Hy(e, t, n);
      case 22:
        return Sh(
          e,
          t,
          n,
          t.pendingProps
        );
      case 24:
        return Za(t), a = ht(nt), e === null ? (l = Hc(), l === null && (l = Xe, s = qc(), l.pooledCache = s, s.refCount++, s !== null && (l.pooledCacheLanes |= n), l = s), t.memoizedState = { parent: a, cache: l }, Yc(t), ua(t, nt, l)) : ((e.lanes & n) !== 0 && (Zc(e, t), Al(t, null, null, n), Tl()), l = e.memoizedState, s = t.memoizedState, l.parent !== a ? (l = { parent: a, cache: a }, t.memoizedState = l, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = l), ua(t, nt, a)) : (a = s.cache, ua(t, nt, a), a !== l.cache && wc(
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
        }), a = t.pendingProps, a.name != null && a.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : _e && zs(t), e !== null && e.memoizedProps.name !== a.name ? t.flags |= 4194816 : zi(e, t), ut(e, t, a.children, n), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(r(156, t.tag));
  }
  function Xn(e) {
    e.flags |= 4;
  }
  function Tr(e, t, n, a, l) {
    var s;
    if ((s = (e.mode & 32) !== 0) && (s = n === null ? sg(t, a) : sg(t, a) && (a.src !== n.src || a.srcSet !== n.srcSet)), s) {
      if (e.flags |= 16777216, (l & 335544128) === l)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (dm()) e.flags |= 8192;
        else
          throw Ga = ws, Bc;
    } else e.flags &= -16777217;
  }
  function Dh(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !ug(t))
      if (dm()) e.flags |= 8192;
      else
        throw Ga = ws, Bc;
  }
  function tu(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? sf() : 536870912, e.lanes |= t, ji |= t);
  }
  function Nl(e, t) {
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
  function Zy(e, t, n) {
    var a = t.pendingProps;
    switch (Dc(t), t.tag) {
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
        return n = t.stateNode, a = null, e !== null && (a = e.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), Bn(nt), si(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (xi(t) ? Xn(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, jc())), Ge(t), null;
      case 26:
        var l = t.type, s = t.memoizedState;
        return e === null ? (Xn(t), s !== null ? (Ge(t), Dh(t, s)) : (Ge(t), Tr(
          t,
          l,
          null,
          a,
          n
        ))) : s ? s !== e.memoizedState ? (Xn(t), Ge(t), Dh(t, s)) : (Ge(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== a && Xn(t), Ge(t), Tr(
          t,
          l,
          e,
          a,
          n
        )), null;
      case 27:
        if (ss(t), n = on.current, l = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && Xn(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(r(166));
            return Ge(t), t.subtreeFlags &= -33554433, null;
          }
          e = bt.current, xi(t) ? od(t) : (e = Wm(l, a, n), t.stateNode = e, Xn(t));
        }
        return Ge(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (ss(t), l = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && Xn(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(r(166));
            return Ge(t), t.subtreeFlags &= -33554433, null;
          }
          if (s = bt.current, xi(t))
            od(t);
          else {
            var f = Yl(
              on.current
            );
            switch (s) {
              case 1:
                s = f.createElementNS(
                  "http://www.w3.org/2000/svg",
                  l
                );
                break;
              case 2:
                s = f.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  l
                );
                break;
              default:
                switch (l) {
                  case "svg":
                    s = f.createElementNS(
                      "http://www.w3.org/2000/svg",
                      l
                    );
                    break;
                  case "math":
                    s = f.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      l
                    );
                    break;
                  case "script":
                    s = f.createElement("div"), s.innerHTML = "<script><\\/script>", s = s.removeChild(
                      s.firstChild
                    );
                    break;
                  case "select":
                    s = typeof a.is == "string" ? f.createElement("select", {
                      is: a.is
                    }) : f.createElement("select"), a.multiple ? s.multiple = !0 : a.size && (s.size = a.size);
                    break;
                  default:
                    s = typeof a.is == "string" ? f.createElement(l, { is: a.is }) : f.createElement(l);
                }
            }
            s[dt] = t, s[Ot] = a;
            e: for (f = t.child; f !== null; ) {
              if (f.tag === 5 || f.tag === 6)
                s.appendChild(f.stateNode);
              else if (f.tag !== 4 && f.tag !== 27 && f.child !== null) {
                f.child.return = f, f = f.child;
                continue;
              }
              if (f === t) break e;
              for (; f.sibling === null; ) {
                if (f.return === null || f.return === t)
                  break e;
                f = f.return;
              }
              f.sibling.return = f.return, f = f.sibling;
            }
            t.stateNode = s;
            e: switch (yt(s, l, a), l) {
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
            a && Xn(t);
          }
        }
        return Ge(t), t.subtreeFlags &= -33554433, Tr(
          t,
          t.type,
          e === null ? null : e.memoizedProps,
          t.pendingProps,
          n
        ), null;
      case 6:
        if (e && t.stateNode != null)
          e.memoizedProps !== a && Xn(t);
        else {
          if (typeof a != "string" && t.stateNode === null)
            throw Error(r(166));
          if (e = on.current, xi(t)) {
            if (e = t.stateNode, n = t.memoizedProps, a = null, l = rt, l !== null)
              switch (l.tag) {
                case 27:
                case 5:
                  a = l.memoizedProps;
              }
            e[dt] = t, e = !!(e.nodeValue === n || a !== null && a.suppressHydrationWarning === !0 || Cm(e.nodeValue, n)), e || sa(t, !0);
          } else
            e = Yl(e).createTextNode(
              a
            ), e[dt] = t, t.stateNode = e;
        }
        return Ge(t), null;
      case 31:
        if (n = t.memoizedState, e === null || e.memoizedState !== null) {
          if (a = xi(t), n !== null) {
            if (e === null) {
              if (!a) throw Error(r(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(557));
              e[dt] = t;
            } else
              Ha(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Ge(t), e = !1;
          } else
            n = jc(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
          if (!e)
            return t.flags & 256 ? (Zt(t), t) : (Zt(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(r(558));
        }
        return Ge(t), null;
      case 13:
        if (a = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (l = xi(t), a !== null && a.dehydrated !== null) {
            if (e === null) {
              if (!l) throw Error(r(318));
              if (l = t.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(r(317));
              l[dt] = t;
            } else
              Ha(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Ge(t), l = !1;
          } else
            l = jc(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = l), l = !0;
          if (!l)
            return t.flags & 256 ? (Zt(t), t) : (Zt(t), null);
        }
        return Zt(t), (t.flags & 128) !== 0 ? (t.lanes = n, t) : (n = a !== null, e = e !== null && e.memoizedState !== null, n && (a = t.child, l = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (l = a.alternate.memoizedState.cachePool.pool), s = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (s = a.memoizedState.cachePool.pool), s !== l && (a.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), tu(t, t.updateQueue), Ge(t), null);
      case 4:
        return si(), e === null && io(t.stateNode.containerInfo), t.flags |= 67108864, Ge(t), null;
      case 10:
        return Bn(t.type), Ge(t), null;
      case 19:
        if (Kc(t), a = t.memoizedState, a === null) return Ge(t), null;
        if (l = (t.flags & 128) !== 0, s = a.rendering, s === null)
          if (l) Nl(a, !1);
          else {
            if (Pe !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (s = Bs(e), s !== null) {
                  for (t.flags |= 128, Nl(a, !1), e = s.updateQueue, t.updateQueue = e, tu(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null; )
                    ld(n, e), n = n.sibling;
                  return El(
                    t,
                    gt.current & 1 | 2
                  ), _e && In(t, a.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            a.tail !== null && qt() > hu && (t.flags |= 128, l = !0, Nl(a, !1), t.lanes = 4194304);
          }
        else {
          if (!l)
            if (e = Bs(s), e !== null) {
              if (t.flags |= 128, l = !0, e = e.updateQueue, t.updateQueue = e, tu(t, e), Nl(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !s.alternate && !_e)
                return Ge(t), null;
            } else
              2 * qt() - a.renderingStartTime > hu && n !== 536870912 && (t.flags |= 128, l = !0, Nl(a, !1), t.lanes = 4194304);
          a.isBackwards ? (s.sibling = t.child, t.child = s) : (e = a.last, e !== null ? e.sibling = s : t.child = s, a.last = s);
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
          return a.rendering = e, a.tail = e.sibling, a.renderingStartTime = qt(), e.sibling = null, s = gt.current, s = l ? s & 1 | 2 : s & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !n || _e ? El(t, s) : (n = s, He(mt, t), He(gt, n), _t === null && (_t = t)), _e && In(t, a.treeForkCount), e;
        }
        return Ge(t), null;
      case 22:
      case 23:
        return Zt(t), Gc(), a = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== a && (t.flags |= 8192) : a && (t.flags |= 8192), a ? (n & 536870912) !== 0 && (t.flags & 128) === 0 && (Ge(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Ge(t), n = t.updateQueue, n !== null && tu(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), a = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), a !== n && (t.flags |= 2048), e !== null && et(Xa), null;
      case 24:
        return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), Bn(nt), Ge(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, Ge(t), null;
    }
    throw Error(r(156, t.tag));
  }
  function Vy(e, t) {
    switch (Dc(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Bn(nt), si(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return ss(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (Zt(t), t.alternate === null)
            throw Error(r(340));
          Ha();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (Zt(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(r(340));
          Ha();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return Kc(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
      case 4:
        return si(), null;
      case 10:
        return Bn(t.type), null;
      case 22:
      case 23:
        return Zt(t), Gc(), e !== null && et(Xa), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return Bn(nt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Rh(e, t) {
    switch (Dc(t), t.tag) {
      case 3:
        Bn(nt), si();
        break;
      case 26:
      case 27:
      case 5:
        ss(t);
        break;
      case 4:
        si();
        break;
      case 31:
        t.memoizedState !== null && Zt(t);
        break;
      case 13:
        Zt(t);
        break;
      case 19:
        Kc(t);
        break;
      case 10:
        Bn(t.type);
        break;
      case 22:
      case 23:
        Zt(t), Gc(), e !== null && et(Xa);
        break;
      case 24:
        Bn(nt);
    }
  }
  function Cl(e, t) {
    try {
      var n = t.updateQueue, a = n !== null ? n.lastEffect : null;
      if (a !== null) {
        var l = a.next;
        n = l;
        do {
          if ((n.tag & e) === e) {
            a = void 0;
            var s = n.create, f = n.inst;
            a = s(), f.destroy = a;
          }
          n = n.next;
        } while (n !== l);
      }
    } catch (h) {
      Ye(t, t.return, h);
    }
  }
  function ga(e, t, n) {
    try {
      var a = t.updateQueue, l = a !== null ? a.lastEffect : null;
      if (l !== null) {
        var s = l.next;
        a = s;
        do {
          if ((a.tag & e) === e) {
            var f = a.inst, h = f.destroy;
            if (h !== void 0) {
              f.destroy = void 0, l = t;
              var y = n, E = h;
              try {
                E();
              } catch (D) {
                Ye(
                  l,
                  y,
                  D
                );
              }
            }
          }
          a = a.next;
        } while (a !== s);
      }
    } catch (D) {
      Ye(t, t.return, D);
    }
  }
  function jh(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var n = e.stateNode;
      try {
        Td(t, n);
      } catch (a) {
        Ye(e, e.return, a);
      }
    }
  }
  function Uh(e, t, n) {
    n.props = Ja(
      e.type,
      e.memoizedProps
    ), n.state = e.memoizedState;
    try {
      n.componentWillUnmount();
    } catch (a) {
      Ye(e, t, a);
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
            var l = e.stateNode, s = Un(e.memoizedProps, l);
            (l.ref === null || l.ref.name !== s) && (l.ref = Zm(s)), a = l.ref;
            break;
          case 7:
            if (e.stateNode === null) {
              var f = new Qt(e);
              v(
                e.child,
                !1,
                R0,
                f,
                void 0,
                void 0
              ), e.stateNode = f;
            }
            a = e.stateNode;
            break;
          default:
            a = e.stateNode;
        }
        typeof n == "function" ? e.refCleanup = n(a) : n.current = a;
      }
    } catch (h) {
      Ye(e, t, h);
    }
  }
  function vt(e, t) {
    var n = e.ref, a = e.refCleanup;
    if (n !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (l) {
          Ye(e, t, l);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof n == "function")
        try {
          n(null);
        } catch (l) {
          Ye(e, t, l);
        }
      else n.current = null;
  }
  function nu(e, t) {
    if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null)
      for (var n = 0; n < t.length; n++)
        Km(
          e.stateNode,
          t[n]
        );
  }
  function wh(e) {
    for (var t = e.return; t !== null && (Er(t) && Km(e.stateNode, t.stateNode), !Ar(t)); )
      t = t.return;
  }
  function Dl(e) {
    for (var t = e.return; t !== null && (Er(t) && j0(e.stateNode, t.stateNode), !Ar(t)); )
      t = t.return;
  }
  function Ar(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 27;
  }
  function Er(e) {
    return e && e.tag === 7 && e.stateNode !== null;
  }
  function Mr(e) {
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
      Ye(e, e.return, l);
    }
  }
  function kr(e, t, n) {
    try {
      var a = e.stateNode;
      g0(a, e.type, n, t), a[Ot] = t;
    } catch (l) {
      Ye(e, e.return, l);
    }
  }
  function qh(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && xa(e.type) || e.tag === 4;
  }
  function Or(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || qh(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && xa(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function zr(e, t, n, a) {
    var l = e.tag;
    if (l === 5 || l === 6)
      l = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(l, t) : (t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, t.appendChild(l), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = pn)), nu(e, a), Ue = !0;
    else if (l !== 4 && (l === 27 && (nu(e, a), a = null, xa(e.type) && (n = e.stateNode, t = null)), e = e.child, e !== null))
      for (zr(
        e,
        t,
        n,
        a
      ), e = e.sibling; e !== null; )
        zr(
          e,
          t,
          n,
          a
        ), e = e.sibling;
  }
  function au(e, t, n, a) {
    var l = e.tag;
    if (l === 5 || l === 6)
      l = e.stateNode, t ? n.insertBefore(l, t) : n.appendChild(l), nu(e, a), Ue = !0;
    else if (l !== 4 && (l === 27 && (nu(e, a), a = null, xa(e.type) && (n = e.stateNode)), e = e.child, e !== null))
      for (au(
        e,
        t,
        n,
        a
      ), e = e.sibling; e !== null; )
        au(
          e,
          t,
          n,
          a
        ), e = e.sibling;
  }
  function Ih(e) {
    var t = e.stateNode, n = e.memoizedProps;
    try {
      for (var a = e.type, l = t.attributes; l.length; )
        t.removeAttributeNode(l[0]);
      yt(t, a, n), t[dt] = e, t[Ot] = n;
    } catch (s) {
      Ye(e, e.return, s);
    }
  }
  var iu = !1, Vt = null;
  function Hh(e) {
    (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) && (iu = !0);
  }
  var xn = null;
  function Bh() {
    var e = xn;
    return xn = null, e;
  }
  var Nt = 0;
  function Ni(e, t, n, a, l) {
    return Nt = 0, Yh(
      e.child,
      t,
      n,
      a,
      l
    );
  }
  function Yh(e, t, n, a, l) {
    for (var s = !1; e !== null; ) {
      if (e.tag === 5) {
        var f = e.stateNode;
        if (a !== null) {
          var h = ho(f);
          a.push(h), h.view && (s = !0);
        } else
          s || ho(f).view && (s = !0);
        iu = !0, Bm(
          f,
          Nt === 0 ? t : t + "_" + Nt,
          n
        ), Nt++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && l || Yh(
        e.child,
        t,
        n,
        a,
        l
      ) && (s = !0));
      e = e.sibling;
    }
    return s;
  }
  function Tn(e, t) {
    for (; e !== null; )
      e.tag === 5 ? Ym(e.stateNode, e.memoizedProps) : (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && t || Tn(
        e.child,
        t
      )), e = e.sibling;
  }
  function lu(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if ((e.tag !== 22 || e.memoizedState === null) && (lu(e), e.tag === 30 && (e.flags & 18874368) !== 0 && e.stateNode.paired)) {
          var t = e.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(r(544));
          var n = t.name;
          t = wn(t.default, t.share), t !== "none" && (Ni(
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
  function Nr(e, t) {
    if (e.tag === 30) {
      var n = e.stateNode, a = e.memoizedProps, l = Un(a, n), s = wn(
        a.default,
        n.paired ? a.share : a.enter
      );
      s !== "none" ? Ni(e, l, s, null, !1) ? (lu(e), n.paired || t || Ii(e, a.onEnter)) : Tn(e.child, !1) : lu(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Nr(e, t), e = e.sibling;
    else lu(e);
  }
  function Cr(e) {
    if (Vt !== null && Vt.size !== 0) {
      var t = Vt;
      if ((e.subtreeFlags & 18874368) !== 0)
        for (e = e.child; e !== null; ) {
          if (e.tag !== 22 || e.memoizedState === null) {
            if (e.tag === 30 && (e.flags & 18874368) !== 0) {
              var n = e.memoizedProps, a = n.name;
              if (a != null && a !== "auto") {
                var l = t.get(a);
                if (l !== void 0) {
                  var s = wn(
                    n.default,
                    n.share
                  );
                  if (s !== "none" && (Ni(
                    e,
                    a,
                    s,
                    null,
                    !1
                  ) ? (s = e.stateNode, l.paired = s, s.paired = l, Ii(e, n.onShare)) : Tn(e.child, !1)), t.delete(a), t.size === 0) break;
                }
              }
            }
            Cr(e);
          }
          e = e.sibling;
        }
    }
  }
  function Dr(e) {
    if (e.tag === 30) {
      var t = e.memoizedProps, n = Un(t, e.stateNode), a = Vt !== null ? Vt.get(n) : void 0, l = wn(
        t.default,
        a !== void 0 ? t.share : t.exit
      );
      l !== "none" && (Ni(e, n, l, null, !1) ? a !== void 0 ? (l = e.stateNode, a.paired = l, l.paired = a, Vt.delete(n), Ii(e, t.onShare)) : Ii(e, t.onExit) : Tn(e.child, !1)), Vt !== null && Cr(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Dr(e), e = e.sibling;
    else
      Vt !== null && Cr(e);
  }
  function Zh(e) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var t = e.memoizedProps, n = Un(t, e.stateNode);
        t = wn(t.default, t.update), e.flags &= -5, t !== "none" && Ni(
          e,
          n,
          t,
          e.memoizedState = [],
          !1
        );
      } else
        (e.subtreeFlags & 33554432) !== 0 && Zh(e);
      e = e.sibling;
    }
  }
  function Rr(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if (e.tag !== 22 || e.memoizedState === null) {
          if (e.tag === 30 && (e.flags & 18874368) !== 0) {
            var t = e.stateNode;
            t.paired !== null && (t.paired = null, Tn(e.child, !1));
          }
          Rr(e);
        }
        e = e.sibling;
      }
  }
  function su(e) {
    if (e.tag === 30)
      e.stateNode.paired = null, Tn(e.child, !1), Rr(e);
    else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        su(e), e = e.sibling;
    else Rr(e);
  }
  function Vh(e) {
    for (e = e.child; e !== null; )
      e.tag === 30 ? Tn(e.child, !1) : (e.subtreeFlags & 33554432) !== 0 && Vh(e), e = e.sibling;
  }
  function jr(e, t, n, a, l, s, f) {
    for (var h = !1; t !== null; ) {
      if (t.tag === 5) {
        var y = t.stateNode;
        if (s !== null && Nt < s.length) {
          var E = s[Nt], D = ho(y);
          (E.view || D.view) && (h = !0);
          var w;
          if (w = (e.flags & 4) === 0)
            if (D.clip) w = !0;
            else {
              w = E.rect;
              var x = D.rect;
              w = w.y !== x.y || w.x !== x.x || w.height !== x.height || w.width !== x.width;
            }
          w && (e.flags |= 4), D.abs ? D = !E.abs : (E = E.rect, D = D.rect, D = E.height !== D.height || E.width !== D.width), D && (e.flags |= 32);
        } else e.flags |= 32;
        (e.flags & 4) !== 0 && Bm(
          y,
          Nt === 0 ? n : n + "_" + Nt,
          l
        ), h && (e.flags & 4) !== 0 || (xn === null && (xn = []), xn.push(
          y,
          Nt === 0 ? a : a + "_" + Nt,
          t.memoizedProps
        )), Nt++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && f ? e.flags |= t.flags & 32 : jr(
        e,
        t.child,
        n,
        a,
        l,
        s,
        f
      ) && (h = !0));
      t = t.sibling;
    }
    return h;
  }
  function Xh(e, t) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var n = e.memoizedProps, a = e.stateNode, l = Un(n, a), s = wn(n.default, n.update), f;
        f = e.memoizedState, e.memoizedState = null, a = e;
        var h = e.child;
        Nt = 0, l = jr(
          a,
          h,
          l,
          l,
          s,
          f,
          !1
        ), (e.flags & 4) !== 0 && l && Ii(e, n.onUpdate);
      } else
        (e.subtreeFlags & 33554432) !== 0 && Xh(e);
      e = e.sibling;
    }
  }
  var ot = !1, Ie = !1, An = !1, Ur = !1, Lh = typeof WeakSet == "function" ? WeakSet : Set, ft = null, En = !1, Rl = !1, uu = !1, wr = !1;
  function Xy(e, t, n) {
    if (e = e.containerInfo, uo = Ki, e = Jf(e), xc(e)) {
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
            var s = l.anchorOffset, f = l.focusNode;
            l = l.focusOffset;
            try {
              a.nodeType, f.nodeType;
            } catch {
              a = null;
              break e;
            }
            var h = 0, y = -1, E = -1, D = 0, w = 0, x = e, C = null;
            t: for (; ; ) {
              for (var V; x !== a || s !== 0 && x.nodeType !== 3 || (y = h + s), x !== f || l !== 0 && x.nodeType !== 3 || (E = h + l), x.nodeType === 3 && (h += x.nodeValue.length), (V = x.firstChild) !== null; )
                C = x, x = V;
              for (; ; ) {
                if (x === e) break t;
                if (C === a && ++D === s && (y = h), C === f && ++w === l && (E = h), (V = x.nextSibling) !== null) break;
                x = C, C = x.parentNode;
              }
              x = V;
            }
            a = y === -1 || E === -1 ? null : { start: y, end: E };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (co = { focusedElem: e, selectionRange: a }, Ki = !1, n = (n & 335544064) === n, ft = t, t = n ? 9270 : 1024; ft !== null; ) {
      if (e = ft, n && (a = e.deletions, a !== null))
        for (s = 0; s < a.length; s++)
          n && Dr(a[s]);
      if (e.alternate === null && (e.flags & 2) !== 0)
        n && Hh(e), cu(n);
      else {
        if (e.tag === 22) {
          if (a = e.alternate, e.memoizedState !== null) {
            a !== null && a.memoizedState === null && n && Dr(a), cu(n);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            n && Hh(e), cu(n);
            continue;
          }
        }
        a = e.child, (e.subtreeFlags & t) !== 0 && a !== null ? (a.return = e, ft = a) : (n && Zh(e), cu(n));
      }
    }
    Vt = null;
  }
  function cu(e) {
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
            var s = t.stateNode;
            try {
              var f = Ja(
                t.type,
                l
              );
              n = s.getSnapshotBeforeUpdate(
                f,
                a
              ), s.__reactInternalSnapshotBeforeUpdate = n;
            } catch (h) {
              Ye(t, t.return, h);
            }
          }
          break;
        case 3:
          if ((l & 1024) !== 0) {
            if (a = t.stateNode.containerInfo, n = a.nodeType, n === 9)
              vo(a);
            else if (n === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  vo(a);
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
          n && a !== null && (n = Un(
            a.memoizedProps,
            a.stateNode
          ), l = t.memoizedProps, l = wn(l.default, l.update), l !== "none" && Ni(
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
  function Gh(e, t, n) {
    var a = n.flags;
    switch (n.tag) {
      case 0:
      case 11:
      case 15:
        Mn(e, n), a & 4 && Cl(5, n);
        break;
      case 1:
        if (Mn(e, n), a & 4)
          if (e = n.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (f) {
              Ye(n, n.return, f);
            }
          else {
            var l = Ja(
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
            } catch (f) {
              Ye(
                n,
                n.return,
                f
              );
            }
          }
        a & 64 && jh(n), a & 512 && Sn(n, n.return);
        break;
      case 3:
        if (Mn(e, n), a & 64 && (e = n.updateQueue, e !== null)) {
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
            Td(e, t);
          } catch (f) {
            Ye(n, n.return, f);
          }
        }
        break;
      case 27:
        t === null && a & 4 && Ih(n);
      case 26:
      case 5:
        Mn(e, n), t === null && a & 4 && Mr(n), a & 512 && Sn(n, n.return);
        break;
      case 12:
        Mn(e, n);
        break;
      case 31:
        Mn(e, n), a & 4 && $h(e, n);
        break;
      case 13:
        Mn(e, n), a & 4 && Fh(e, n), a & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (n = n0.bind(
          null,
          n
        ), q0(e, n))));
        break;
      case 22:
        if (a = n.memoizedState !== null || ot, !a) {
          var s = t !== null && t.memoizedState !== null || Ie;
          t = ot, l = Ie, ot = a, (Ie = s) && !l ? (a = 2, (n.subtreeFlags & 8772) !== 0 && (a |= 1), mn(
            e,
            n,
            a
          )) : Mn(e, n), ot = t, Ie = l;
        }
        break;
      case 30:
        Mn(e, n), a & 512 && Sn(n, n.return);
        break;
      case 7:
        a & 512 && Sn(n, n.return);
      default:
        Mn(e, n);
    }
  }
  function qr(e, t) {
    for (e = e.child; e !== null; )
      Qh(e, t), e = e.sibling;
  }
  function Qh(e, t) {
    switch (e.tag) {
      case 5:
      case 26:
        try {
          var n = e.stateNode;
          if (t) {
            var a = n.style;
            typeof a.setProperty == "function" ? a.setProperty("display", "none", "important") : a.display = "none";
          } else {
            var l = e.stateNode, s = e.memoizedProps.style, f = s != null && s.hasOwnProperty("display") ? s.display : null;
            l.style.display = f == null || typeof f == "boolean" ? "" : ("" + f).trim();
          }
        } catch (y) {
          Ye(e, e.return, y);
        }
        Ir(e, t);
        break;
      case 6:
        try {
          e.stateNode.nodeValue = t ? "" : e.memoizedProps, Ue = !0;
        } catch (y) {
          Ye(e, e.return, y);
        }
        break;
      case 18:
        try {
          var h = e.stateNode;
          t ? Hm(h, !0) : Hm(e.stateNode, !1);
        } catch (y) {
          Ye(e, e.return, y);
        }
        break;
      case 22:
      case 23:
        e.memoizedState === null && qr(e, t);
        break;
      default:
        qr(e, t);
    }
  }
  function Ir(e, t) {
    if (e.subtreeFlags & 67108864)
      for (e = e.child; e !== null; ) {
        e: {
          var n = e, a = t;
          switch (n.tag) {
            case 4:
              Qh(n, a);
              break e;
            case 22:
              n.memoizedState === null && Ir(n, a);
              break e;
            default:
              Ir(n, a);
          }
        }
        e = e.sibling;
      }
  }
  function Kh(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, Kh(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && hs(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var Je = null, Ct = !1;
  function dn(e, t, n) {
    for (n = n.child; n !== null; )
      Jh(e, t, n), n = n.sibling;
  }
  function Jh(e, t, n) {
    if (It && typeof It.onCommitFiberUnmount == "function")
      try {
        It.onCommitFiberUnmount(nl, n);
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
        Ie || vt(n, t), Dl(n);
        var a = Je, l = Ct;
        xa(n.type) && (Je = n.stateNode, Ct = !1), dn(
          e,
          t,
          n
        ), Pm(
          n.stateNode,
          n.type,
          n.memoizedProps
        ), Je = a, Ct = l;
        break;
      case 5:
        Ie || vt(n, t), Dl(n);
      case 6:
        if (n.tag === 6 && Dl(n), a = Je, l = Ct, Je = null, dn(
          e,
          t,
          n
        ), Je = a, Ct = l, Je !== null)
          if (Ct)
            try {
              (Je.nodeType === 9 ? Je.body : Je.nodeName === "HTML" ? Je.ownerDocument.body : Je).removeChild(n.stateNode), Ue = !0;
            } catch (s) {
              Ye(
                n,
                t,
                s
              );
            }
          else
            try {
              Je.removeChild(n.stateNode), Ue = !0;
            } catch (s) {
              Ye(
                n,
                t,
                s
              );
            }
        break;
      case 18:
        Je !== null && (Ct ? (e = Je, Im(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          n.stateNode
        ), Ji(e)) : Im(Je, n.stateNode));
        break;
      case 4:
        a = Je, l = Ct, Je = n.stateNode.containerInfo, Ct = !0, dn(
          e,
          t,
          n
        ), Je = a, Ct = l;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        ga(2, n, t), Ie || ga(4, n, t), dn(
          e,
          t,
          n
        );
        break;
      case 1:
        Ie || (vt(n, t), a = n.stateNode, typeof a.componentWillUnmount == "function" && Uh(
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
  function $h(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        Ji(e);
      } catch (n) {
        Ye(t, t.return, n);
      }
    }
  }
  function Fh(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        Ji(e);
      } catch (n) {
        Ye(t, t.return, n);
      }
  }
  function Ly(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new Lh()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new Lh()), t;
      default:
        throw Error(r(435, e.tag));
    }
  }
  function ru(e, t) {
    var n = Ly(e);
    t.forEach(function(a) {
      if (!n.has(a)) {
        n.add(a);
        var l = a0.bind(null, e, a);
        a.then(l, l);
      }
    });
  }
  function Tt(e, t, n) {
    var a = t.deletions;
    if (a !== null)
      for (var l = 0; l < a.length; l++) {
        var s = a[l], f = e, h = t, y = h;
        e: for (; y !== null; ) {
          switch (y.tag) {
            case 27:
              if (xa(y.type)) {
                Je = y.stateNode, Ct = !1;
                break e;
              }
              break;
            case 5:
              Je = y.stateNode, Ct = !1;
              break e;
            case 3:
            case 4:
              Je = y.stateNode.containerInfo, Ct = !0;
              break e;
          }
          y = y.return;
        }
        if (Je === null) throw Error(r(160));
        Jh(f, h, s), Je = null, Ct = !1, f = s.alternate, f !== null && (f.return = null), s.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        Wh(t, e, n), t = t.sibling;
  }
  var hn = null;
  function Wh(e, t, n) {
    var a = e.alternate, l = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (l & 4 && (a = e.updateQueue, a = a !== null ? a.events : null, a !== null))
          for (var s = 0; s < a.length; s++) {
            var f = a[s];
            f.ref.impl = f.nextImpl;
          }
        Tt(t, e, n), At(e), l & 4 && (ga(3, e, e.return), Cl(3, e), ga(5, e, e.return));
        break;
      case 1:
        Tt(t, e, n), At(e), l & 512 && (Ie || a === null || vt(a, a.return)), l & 64 && ot && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? t : n.concat(t))));
        break;
      case 26:
        if (s = hn, Tt(t, e, n), At(e), l & 512 && (Ie || a === null || vt(a, a.return)), l & 4)
          if (l = a !== null ? a.memoizedState : null, n = e.memoizedState, a === null)
            if (n === null)
              if (e.stateNode === null)
                if (ot)
                  e.stateNode = Um(
                    e.type,
                    e.memoizedProps,
                    t.containerInfo,
                    e
                  );
                else {
                  e: {
                    t = e.type, n = e.memoizedProps, l = s.ownerDocument || s;
                    t: switch (t) {
                      case "title":
                        a = l.getElementsByTagName("title")[0], (!a || a[ll] || a[dt] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = l.createElement(t), l.head.insertBefore(
                          a,
                          l.querySelector("head > title")
                        )), yt(a, t, n), a[dt] = e, ct(a), t = a;
                        break e;
                      case "link":
                        if (s = lg(
                          "link",
                          "href",
                          l
                        ).get(t + (n.href || ""))) {
                          for (f = 0; f < s.length; f++)
                            if (a = s[f], a.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && a.getAttribute("rel") === (n.rel == null ? null : n.rel) && a.getAttribute("title") === (n.title == null ? null : n.title) && a.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
                              s.splice(f, 1);
                              break t;
                            }
                        }
                        a = l.createElement(t), yt(a, t, n), l.head.appendChild(a);
                        break;
                      case "meta":
                        if (s = lg(
                          "meta",
                          "content",
                          l
                        ).get(t + (n.content || ""))) {
                          for (f = 0; f < s.length; f++)
                            if (a = s[f], a.getAttribute("content") === (n.content == null ? null : "" + n.content) && a.getAttribute("name") === (n.name == null ? null : n.name) && a.getAttribute("property") === (n.property == null ? null : n.property) && a.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && a.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
                              s.splice(f, 1);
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
                ot || To(s, e.type, e.stateNode);
            else
              e.stateNode = ig(
                s,
                n,
                e.memoizedProps
              );
          else
            l !== n ? (l === null ? (t = a.stateNode, t === null || Ie || t.parentNode.removeChild(t)) : l.count--, n === null ? ot || To(s, e.type, e.stateNode) : ig(s, n, e.memoizedProps)) : n === null && e.stateNode !== null && kr(
              e,
              e.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        Tt(t, e, n), At(e), l & 512 && (Ie || a === null || vt(a, a.return)), a !== null && l & 4 && kr(
          e,
          e.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (s = An, An = !1, Tt(t, e, n), An = s, At(e), l & 512 && (Ie || a === null || vt(a, a.return)), e.flags & 32) {
          t = e.stateNode;
          try {
            di(t, ""), Ue = !0;
          } catch (D) {
            Ye(e, e.return, D);
          }
        }
        l & 4 && e.stateNode != null && (t = e.memoizedProps, kr(
          e,
          t,
          a !== null ? a.memoizedProps : t
        )), l & 1024 && (Ur = !0);
        break;
      case 6:
        if (Tt(t, e, n), At(e), l & 4) {
          if (e.stateNode === null)
            throw Error(r(162));
          t = e.memoizedProps, n = e.stateNode;
          try {
            n.nodeValue = t, Ue = !0;
          } catch (D) {
            Ye(e, e.return, D);
          }
        }
        break;
      case 3:
        if (Ue = !1, Au = null, s = hn, hn = Zl(t.containerInfo), Tt(t, e, n), hn = s, At(e), l & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            Ji(t.containerInfo);
          } catch (D) {
            Ye(e, e.return, D);
          }
        Ur && (Ur = !1, Ph(e)), Ue = !1;
        break;
      case 4:
        l = An, An = ot, a = bf(), s = hn, hn = Zl(
          e.stateNode.containerInfo
        ), Tt(t, e, n), At(e), hn = s, Ue && Rl && (uu = !0), Ue = a, An = l;
        break;
      case 12:
        Tt(t, e, n), At(e);
        break;
      case 31:
        Tt(t, e, n), At(e), l & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, ru(e, t)));
        break;
      case 13:
        Tt(t, e, n), At(e), e.child.flags & 8192 && e.memoizedState !== null != (a !== null && a.memoizedState !== null) && (du = qt()), l & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, ru(e, t)));
        break;
      case 22:
        s = e.memoizedState !== null, f = a !== null && a.memoizedState !== null;
        var h = ot, y = Ie, E = An;
        ot = h || s, An = E || s, Ie = y || f, Tt(t, e, n), Ie = y, An = E, ot = h, At(e), l & 8192 && (t = e.stateNode, t._visibility = s ? t._visibility & -2 : t._visibility | 1, !s || a === null || f || ot || Ie || (t = f || Ie, n = ot, a = Ie, ot = s || ot, Ie = t, va(e, 2), ot = n, Ie = a), !s && An || qr(e, s)), l & 4 && (t = e.updateQueue, t !== null && (n = t.retryQueue, n !== null && (t.retryQueue = null, ru(e, n))));
        break;
      case 19:
        Tt(t, e, n), At(e), l & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, ru(e, t)));
        break;
      case 30:
        l & 512 && (Ie || a === null || vt(a, a.return)), l = bf(), s = Rl, f = (n & 335544064) === n, h = e.memoizedProps, Rl = f && wn(
          h.default,
          h.update
        ) !== "none", Tt(t, e, n), At(e), f && a !== null && Ue && (e.flags |= 4), Rl = s, Ue = l;
        break;
      case 21:
        break;
      case 7:
        l & 512 && (Ie || a === null || vt(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = e);
      default:
        Tt(t, e, n), At(e);
    }
  }
  function At(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var n, a = e.return; a !== null; ) {
          if (qh(a)) {
            n = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var l = e.return; l !== null; ) {
          if (Er(l)) {
            var s = l.stateNode;
            a === null ? a = [s] : a.push(s);
          }
          if (Ar(l)) break;
          l = l.return;
        }
        var f = a;
        if (n == null) throw Error(r(160));
        switch (n.tag) {
          case 27:
            var h = n.stateNode, y = Or(e);
            au(
              e,
              y,
              h,
              f
            );
            break;
          case 5:
            var E = n.stateNode;
            n.flags & 32 && (di(E, ""), n.flags &= -33);
            var D = Or(e);
            au(
              e,
              D,
              E,
              f
            );
            break;
          case 3:
          case 4:
            var w = n.stateNode.containerInfo, x = Or(e);
            zr(
              e,
              x,
              w,
              f
            );
            break;
          default:
            throw Error(r(161));
        }
      } catch (C) {
        Ye(e, e.return, C);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function Ph(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        Ph(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, Ki = !0, t.reset(), Ki = !1), e = e.sibling;
      }
  }
  function Ci(e, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        em(t, e), t = t.sibling;
    else Xh(t);
  }
  function em(e, t) {
    var n = e.alternate;
    if (n === null) Nr(e, !1);
    else
      switch (e.tag) {
        case 3:
          if (wr = En = !1, Bh(), Ci(t, e), !En && !uu) {
            if (e = xn, e !== null)
              for (var a = 0; a < e.length; a += 3) {
                n = e[a];
                var l = e[a + 1];
                Ym(n, e[a + 2]), n = n.ownerDocument.documentElement, n !== null && n.animate(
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
            )), wr = !0;
          }
          xn = null;
          break;
        case 5:
          Ci(t, e);
          break;
        case 4:
          a = En, En = !1, Ci(t, e), En && (uu = !0), En = a;
          break;
        case 22:
          e.memoizedState === null && (n.memoizedState !== null ? Nr(e, !1) : Ci(t, e));
          break;
        case 30:
          a = En, l = Bh(), En = !1, Ci(t, e), En && (e.flags |= 4);
          var s = e.memoizedProps, f = e.stateNode;
          t = Un(s, f), f = Un(n.memoizedProps, f);
          var h = wn(s.default, s.update);
          h === "none" ? t = !1 : (s = n.memoizedState, n.memoizedState = null, n = e.child, Nt = 0, t = jr(
            e,
            n,
            t,
            f,
            h,
            s,
            !0
          ), Nt !== (s === null ? 0 : s.length) && (e.flags |= 32)), (e.flags & 4) !== 0 && t ? (Ii(
            e,
            e.memoizedProps.onUpdate
          ), xn = l) : l !== null && (l.push.apply(l, xn), xn = l), En = (e.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          Ci(t, e);
      }
  }
  function Mn(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        Gh(e, t.alternate, t), t = t.sibling;
  }
  function va(e, t) {
    for (e = e.child; e !== null; ) {
      var n = e, a = t;
      switch (n.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          ga(4, n, n.return), va(
            n,
            a
          );
          break;
        case 1:
          vt(n, n.return);
          var l = n.stateNode;
          typeof l.componentWillUnmount == "function" && Uh(
            n,
            n.return,
            l
          ), va(
            n,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && Pm(
            n.stateNode,
            n.type,
            n.memoizedProps
          );
        case 5:
          vt(n, n.return), n.tag !== 5 && n.tag !== 27 || Dl(n), va(
            n,
            a
          );
          break;
        case 6:
          Dl(n);
          break;
        case 26:
          vt(n, n.return), l = n.stateNode, n.memoizedState !== null || l === null || Ie || l.parentNode.removeChild(l), va(
            n,
            a
          );
          break;
        case 22:
          n.memoizedState === null && va(
            n,
            a
          );
          break;
        case 30:
          vt(n, n.return), va(
            n,
            a
          );
          break;
        case 7:
          vt(n, n.return);
        default:
          va(
            n,
            a
          );
      }
      e = e.sibling;
    }
  }
  function mn(e, t, n) {
    for (n = (t.subtreeFlags & 8772) !== 0 ? n : n & -2, t = t.child; t !== null; ) {
      var a = t.alternate, l = e, s = t, f = s.flags, h = (n & 1) !== 0;
      switch (s.tag) {
        case 0:
        case 11:
        case 15:
          mn(
            l,
            s,
            n
          ), Cl(4, s);
          break;
        case 1:
          if (mn(
            l,
            s,
            n
          ), a = s, l = a.stateNode, typeof l.componentDidMount == "function")
            try {
              l.componentDidMount();
            } catch (D) {
              Ye(a, a.return, D);
            }
          if (a = s, l = a.updateQueue, l !== null) {
            var y = a.stateNode;
            try {
              var E = l.shared.hiddenCallbacks;
              if (E !== null)
                for (l.shared.hiddenCallbacks = null, l = 0; l < E.length; l++)
                  xd(E[l], y);
            } catch (D) {
              Ye(a, a.return, D);
            }
          }
          h && f & 64 && jh(s), Sn(s, s.return);
          break;
        case 27:
          (n & 2) !== 0 && Ih(s);
        case 5:
          s.tag !== 5 && s.tag !== 27 || wh(s), mn(
            l,
            s,
            n
          ), h && a === null && f & 4 && Mr(s), Sn(s, s.return);
          break;
        case 6:
          wh(s);
          break;
        case 26:
          y = s.stateNode, s.memoizedState !== null || y === null || ot || To(
            Zl(y.ownerDocument),
            s.type,
            y
          ), mn(
            l,
            s,
            n
          ), h && a === null && f & 4 && Mr(s), Sn(s, s.return);
          break;
        case 12:
          mn(
            l,
            s,
            n
          );
          break;
        case 31:
          mn(
            l,
            s,
            n
          ), h && f & 4 && $h(l, s);
          break;
        case 13:
          mn(
            l,
            s,
            n
          ), h && f & 4 && Fh(l, s);
          break;
        case 22:
          s.memoizedState === null && mn(
            l,
            s,
            n
          ), Sn(s, s.return);
          break;
        case 30:
          mn(
            l,
            s,
            n
          ), Sn(s, s.return);
          break;
        case 7:
          Sn(s, s.return);
        default:
          mn(
            l,
            s,
            n
          );
      }
      t = t.sibling;
    }
  }
  function Hr(e, t) {
    var n = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && pl(n));
  }
  function Br(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && pl(e));
  }
  function nn(e, t, n, a) {
    var l = (n & 335544064) === n;
    if (t.subtreeFlags & (l ? 10262 : 10256))
      for (t = t.child; t !== null; )
        tm(
          e,
          t,
          n,
          a
        ), t = t.sibling;
    else l && Vh(t);
  }
  function tm(e, t, n, a) {
    var l = (n & 335544064) === n;
    l && t.alternate === null && t.return !== null && t.return.alternate !== null && su(t);
    var s = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        nn(
          e,
          t,
          n,
          a
        ), s & 2048 && Cl(9, t);
        break;
      case 1:
        nn(
          e,
          t,
          n,
          a
        );
        break;
      case 3:
        nn(
          e,
          t,
          n,
          a
        ), l && wr && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), s & 2048 && (s = null, t.alternate !== null && (s = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== s && (t.refCount++, s != null && pl(s)));
        break;
      case 12:
        if (s & 2048) {
          nn(
            e,
            t,
            n,
            a
          ), s = t.stateNode;
          try {
            var f = t.memoizedProps, h = f.id, y = f.onPostCommit;
            typeof y == "function" && y(
              h,
              t.alternate === null ? "mount" : "update",
              s.passiveEffectDuration,
              -0
            );
          } catch (E) {
            Ye(t, t.return, E);
          }
        } else
          nn(
            e,
            t,
            n,
            a
          );
        break;
      case 31:
        nn(
          e,
          t,
          n,
          a
        );
        break;
      case 13:
        nn(
          e,
          t,
          n,
          a
        );
        break;
      case 23:
        break;
      case 22:
        f = t.stateNode, h = t.alternate, t.memoizedState !== null ? (l && h !== null && h.memoizedState === null && su(h), f._visibility & 2 ? nn(
          e,
          t,
          n,
          a
        ) : jl(
          e,
          t
        )) : (l && h !== null && h.memoizedState !== null && su(t), f._visibility & 2 ? nn(
          e,
          t,
          n,
          a
        ) : (f._visibility |= 2, Di(
          e,
          t,
          n,
          a,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), s & 2048 && Hr(h, t);
        break;
      case 24:
        nn(
          e,
          t,
          n,
          a
        ), s & 2048 && Br(t.alternate, t);
        break;
      case 30:
        l && (s = t.alternate, s !== null && (Tn(s.child, !0), Tn(t.child, !0))), nn(
          e,
          t,
          n,
          a
        );
        break;
      default:
        nn(
          e,
          t,
          n,
          a
        );
    }
  }
  function Di(e, t, n, a, l) {
    for (l = l && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var s = e, f = t, h = n, y = a, E = f.flags;
      switch (f.tag) {
        case 0:
        case 11:
        case 15:
          Di(
            s,
            f,
            h,
            y,
            l
          ), Cl(8, f);
          break;
        case 23:
          break;
        case 22:
          var D = f.stateNode;
          f.memoizedState !== null ? D._visibility & 2 ? Di(
            s,
            f,
            h,
            y,
            l
          ) : jl(
            s,
            f
          ) : (D._visibility |= 2, Di(
            s,
            f,
            h,
            y,
            l
          )), l && E & 2048 && Hr(
            f.alternate,
            f
          );
          break;
        case 24:
          Di(
            s,
            f,
            h,
            y,
            l
          ), l && E & 2048 && Br(f.alternate, f);
          break;
        default:
          Di(
            s,
            f,
            h,
            y,
            l
          );
      }
      t = t.sibling;
    }
  }
  function jl(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var n = e, a = t, l = a.flags;
        switch (a.tag) {
          case 22:
            jl(n, a), l & 2048 && Hr(
              a.alternate,
              a
            );
            break;
          case 24:
            jl(n, a), l & 2048 && Br(a.alternate, a);
            break;
          default:
            jl(n, a);
        }
        t = t.sibling;
      }
  }
  var $a = 8192;
  function Fa(e, t, n) {
    if (e.subtreeFlags & $a)
      for (e = e.child; e !== null; )
        nm(
          e,
          t,
          n
        ), e = e.sibling;
  }
  function nm(e, t, n) {
    switch (e.tag) {
      case 26:
        Fa(
          e,
          t,
          n
        ), e.flags & $a && (e.memoizedState !== null ? F0(
          n,
          hn,
          e.memoizedState,
          e.memoizedProps
        ) : (e = e.stateNode, (t & 335544128) === t && rg(n, e)));
        break;
      case 5:
        Fa(
          e,
          t,
          n
        ), e.flags & $a && (e = e.stateNode, (t & 335544128) === t && rg(n, e));
        break;
      case 3:
      case 4:
        var a = hn;
        hn = Zl(e.stateNode.containerInfo), Fa(
          e,
          t,
          n
        ), hn = a;
        break;
      case 22:
        e.memoizedState === null && (a = e.alternate, a !== null && a.memoizedState !== null ? (a = $a, $a = 16777216, Fa(
          e,
          t,
          n
        ), $a = a) : Fa(
          e,
          t,
          n
        ));
        break;
      case 30:
        if ((e.flags & $a) !== 0 && (a = e.memoizedProps.name, a != null && a !== "auto")) {
          var l = e.stateNode;
          l.paired = null, Vt === null && (Vt = /* @__PURE__ */ new Map()), Vt.set(a, l);
        }
        Fa(
          e,
          t,
          n
        );
        break;
      default:
        Fa(
          e,
          t,
          n
        );
    }
  }
  function am(e) {
    var t = e.alternate;
    if (t !== null && (e = t.child, e !== null)) {
      t.child = null;
      do
        t = e.sibling, e.sibling = null, e = t;
      while (e !== null);
    }
  }
  function Ul(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var n = 0; n < t.length; n++) {
          var a = t[n];
          ft = a, lm(
            a,
            e
          );
        }
      am(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        im(e), e = e.sibling;
  }
  function im(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        Ul(e), e.flags & 2048 && ga(9, e, e.return);
        break;
      case 3:
        Ul(e);
        break;
      case 12:
        Ul(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, ou(e)) : Ul(e);
        break;
      default:
        Ul(e);
    }
  }
  function ou(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var n = 0; n < t.length; n++) {
          var a = t[n];
          ft = a, lm(
            a,
            e
          );
        }
      am(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          ga(8, t, t.return), ou(t);
          break;
        case 22:
          n = t.stateNode, n._visibility & 2 && (n._visibility &= -3, ou(t));
          break;
        default:
          ou(t);
      }
      e = e.sibling;
    }
  }
  function lm(e, t) {
    for (; ft !== null; ) {
      var n = ft;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          ga(8, n, t);
          break;
        case 23:
        case 22:
          if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
            var a = n.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          pl(n.memoizedState.cache);
      }
      if (a = n.child, a !== null) a.return = n, ft = a;
      else
        e: for (n = e; ft !== null; ) {
          a = ft;
          var l = a.sibling, s = a.return;
          if (Kh(a), a === n) {
            ft = null;
            break e;
          }
          if (l !== null) {
            l.return = s, ft = l;
            break e;
          }
          ft = s;
        }
    }
  }
  var Gy = {
    getCacheForType: function(e) {
      var t = ht(nt), n = t.data.get(e);
      return n === void 0 && (n = e(), t.data.set(e, n)), n;
    },
    cacheSignal: function() {
      return ht(nt).controller.signal;
    }
  }, Qy = typeof WeakMap == "function" ? WeakMap : Map, we = 0, Xe = null, Se = null, Ee = 0, Be = 0, Xt = null, ya = !1, Ri = !1, Yr = !1, Ln = 0, Pe = 0, pa = 0, Wa = 0, fu = 0, Lt = 0, ji = 0, wl = null, Dt = null, Zr = !1, du = 0, sm = 0, hu = 1 / 0, mu = null, ba = null, $e = 0, gn = null, Pa = null, kn = 0, Vr = 0, Xr = null, um = null, Ui = null, wi = null, qi = null, ql = 0, gu = null;
  function Gt() {
    return (we & 2) !== 0 && Ee !== 0 ? Ee & -Ee : P.T !== null ? eo() : of();
  }
  function cm() {
    if (Lt === 0)
      if ((Ee & 536870912) === 0 || _e) {
        var e = rs;
        rs <<= 1, (rs & 3932160) === 0 && (rs = 262144), Lt = e;
      } else Lt = 536870912;
    return e = mt.current, e !== null && (e.flags |= 32), Lt;
  }
  function Ii(e, t) {
    if (t != null) {
      var n = e.stateNode, a = n.ref;
      a === null && (a = n.ref = Zm(
        Un(e.memoizedProps, n)
      )), wi === null && (wi = []), wi.push(t.bind(null, a));
    }
  }
  function Rt(e, t, n) {
    (e === Xe && (Be === 2 || Be === 9) || e.cancelPendingCommit !== null) && (Hi(e, 0), _a(
      e,
      Ee,
      Lt,
      !1
    )), il(e, n), ((we & 2) === 0 || e !== Xe) && (e === Xe && ((we & 2) === 0 && (Wa |= n), Pe === 4 && _a(
      e,
      Ee,
      Lt,
      !1
    )), On(e));
  }
  function rm(e, t, n) {
    if ((we & 6) !== 0) throw Error(r(327));
    var a = !n && (t & 127) === 0 && (t & e.expiredLanes) === 0 || al(e, t), l = a ? $y(e, t) : Gr(e, t, !0), s = a;
    do {
      if (l === 0) {
        Ri && !a && _a(e, t, 0, !1);
        break;
      } else {
        if (n = e.current.alternate, s && !Ky(n)) {
          l = Gr(e, t, !1), s = !1;
          continue;
        }
        if (l === 2) {
          if (s = t, e.errorRecoveryDisabledLanes & s)
            var f = 0;
          else
            f = e.pendingLanes & -536870913, f = f !== 0 ? f : f & 536870912 ? 536870912 : 0;
          if (f !== 0) {
            t = f;
            e: {
              var h = e;
              l = wl;
              var y = h.current.memoizedState.isDehydrated;
              if (y && (Hi(h, f).flags |= 256), f = Gr(
                h,
                f,
                !1
              ), f !== 2 && f !== 6) {
                if (Yr && !y) {
                  h.errorRecoveryDisabledLanes |= s, Wa |= s, l = 4;
                  break e;
                }
                s = Dt, Dt = l, s !== null && (Dt === null ? Dt = s : Dt.push.apply(
                  Dt,
                  s
                ));
              }
              l = f;
            }
            if (s = !1, l !== 2) continue;
          }
        }
        if (l === 1) {
          Hi(e, 0), _a(e, t, 0, !0);
          break;
        }
        e: {
          switch (a = e, s = l, s) {
            case 0:
            case 1:
              throw Error(r(345));
            case 4:
              if ((t & 4194048) !== t && (t & 62914560) !== t)
                break;
            case 6:
              _a(
                a,
                t,
                Lt,
                !ya
              );
              break e;
            case 2:
              Dt = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(r(329));
          }
          if ((t & 62914560) === t && (l = du + 300 - qt(), 10 < l)) {
            if (_a(
              a,
              t,
              Lt,
              !ya
            ), fs(a, 0, !0) !== 0) break e;
            kn = t, a.timeoutHandle = fo(
              om.bind(
                null,
                a,
                n,
                Dt,
                mu,
                Zr,
                t,
                Lt,
                Wa,
                ji,
                ya,
                s,
                "Throttled",
                -0,
                0
              ),
              l
            );
            break e;
          }
          om(
            a,
            n,
            Dt,
            mu,
            Zr,
            t,
            Lt,
            Wa,
            ji,
            ya,
            s,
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
  function om(e, t, n, a, l, s, f, h, y, E, D, w, x, C) {
    e.timeoutHandle = -1;
    var V = t.subtreeFlags, F = (s & 335544064) === s;
    if (w = null, (F || V & 8192 || (V & 16785408) === 16785408) && (w = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: pn
    }, Vt = null, nm(
      t,
      s,
      w
    ), F && (V = w, F = e.containerInfo, F = (F.nodeType === 9 ? F : F.ownerDocument).__reactViewTransition, F != null && (V.count++, V.waitingForViewTransition = !0, V = Ll.bind(V), F.finished.then(V, V))), V = (s & 62914560) === s ? du - qt() : (s & 4194048) === s ? sm - qt() : 0, V = W0(
      w,
      V
    ), V !== null)) {
      kn = s, e.cancelPendingCommit = V(
        pm.bind(
          null,
          e,
          t,
          s,
          n,
          a,
          l,
          f,
          h,
          y,
          E,
          D,
          w,
          null,
          x,
          C
        )
      ), _a(e, s, f, !E);
      return;
    }
    pm(
      e,
      t,
      s,
      n,
      a,
      l,
      f,
      h,
      y,
      E,
      D,
      w
    );
  }
  function Ky(e) {
    for (var t = e; ; ) {
      var n = t.tag;
      if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null)))
        for (var a = 0; a < n.length; a++) {
          var l = n[a], s = l.getSnapshot;
          l = l.value;
          try {
            if (!Yt(s(), l)) return !1;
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
  function _a(e, t, n, a) {
    t = lf(e, t), t &= ~fu, t &= ~Wa, e.suspendedLanes |= t, e.pingedLanes &= ~t, a && (e.warmLanes |= t), a = e.expirationTimes;
    for (var l = t; 0 < l; ) {
      var s = 31 - Ht(l), f = 1 << s;
      a[s] = -1, l &= ~f;
    }
    n !== 0 && uf(e, n, t);
  }
  function vu() {
    return (we & 6) === 0 ? (Il(0), !1) : !0;
  }
  function Lr() {
    if (Se !== null) {
      if (Be === 0)
        var e = Se.return;
      else
        e = Se, Hn = Ba = null, Pc(e), Ei = null, Sl = 0, e = Se;
      for (; e !== null; )
        Rh(e.alternate, e), e = e.return;
      Se = null;
    }
  }
  function Hi(e, t) {
    var n = e.timeoutHandle;
    return n !== -1 && (e.timeoutHandle = -1, p0(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), kn = 0, Lr(), Xe = e, Se = n = qn(e.current, null), Ee = t, Be = 0, Xt = null, ya = !1, Ri = al(e, t), Yr = !1, ji = Lt = fu = Wa = pa = Pe = 0, Dt = wl = null, Zr = !1, Ln = lf(e, t), As(), n;
  }
  function fm(e, t) {
    de = null, P.H = Js, t === Ai || t === Us ? (t = pd(), Be = 3) : t === Bc ? (t = pd(), Be = 4) : Be = t === mr ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, Xt = t, Se === null && (Pe = 1, $s(
      e,
      Wt(t, e.current)
    ));
  }
  function dm() {
    var e = mt.current;
    return e === null ? !0 : (Ee & 4194048) === Ee ? _t === null : (Ee & 62914560) === Ee || (Ee & 536870912) !== 0 ? e === _t : !1;
  }
  function hm() {
    var e = P.H;
    return P.H = Js, e === null ? Js : e;
  }
  function mm() {
    var e = P.A;
    return P.A = Gy, e;
  }
  function yu() {
    Pe = 4, ya || (Ee & 4194048) !== Ee && mt.current !== null || (Ri = !0), (pa & 134217727) === 0 && (Wa & 134217727) === 0 || Xe === null || _a(
      Xe,
      Ee,
      Lt,
      !1
    );
  }
  function Gr(e, t, n) {
    var a = we;
    we |= 2;
    var l = hm(), s = mm();
    (Xe !== e || Ee !== t) && (mu = null, Hi(e, t)), t = !1;
    var f = Pe;
    e: do
      try {
        if (Be !== 0 && Se !== null) {
          var h = Se, y = Xt;
          switch (Be) {
            case 8:
              Lr(), f = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              mt.current === null && (t = !0);
              var E = Be;
              if (Be = 0, Xt = null, Bi(e, h, y, E), n && Ri) {
                f = 0;
                break e;
              }
              break;
            default:
              E = Be, Be = 0, Xt = null, Bi(e, h, y, E);
          }
        }
        Jy(), f = Pe;
        break;
      } catch (D) {
        fm(e, D);
      }
    while (!0);
    return t && e.shellSuspendCounter++, Hn = Ba = null, we = a, P.H = l, P.A = s, Se === null && (Xe = null, Ee = 0, As()), f;
  }
  function Jy() {
    for (; Se !== null; ) gm(Se);
  }
  function $y(e, t) {
    var n = we;
    we |= 2;
    var a = hm(), l = mm();
    Xe !== e || Ee !== t ? (mu = null, hu = qt() + 500, Hi(e, t)) : Ri = al(
      e,
      t
    );
    e: do
      try {
        if (Be !== 0 && Se !== null) {
          t = Se;
          var s = Xt;
          t: switch (Be) {
            case 1:
              Be = 0, Xt = null, Bi(e, t, s, 1);
              break;
            case 2:
            case 9:
              if (vd(s)) {
                Be = 0, Xt = null, vm(t);
                break;
              }
              t = function() {
                Be !== 2 && Be !== 9 || Xe !== e || (Be = 7), On(e);
              }, s.then(t, t);
              break e;
            case 3:
              Be = 7;
              break e;
            case 4:
              Be = 5;
              break e;
            case 7:
              vd(s) ? (Be = 0, Xt = null, vm(t)) : (Be = 0, Xt = null, Bi(e, t, s, 7));
              break;
            case 5:
              var f = null;
              switch (Se.tag) {
                case 26:
                  f = Se.memoizedState;
                case 5:
                case 27:
                  var h = Se;
                  if (f ? ug(f) : h.stateNode.complete) {
                    Be = 0, Xt = null;
                    var y = h.sibling;
                    if (y !== null) Se = y;
                    else {
                      var E = h.return;
                      E !== null ? (Se = E, pu(E)) : Se = null;
                    }
                    break t;
                  }
              }
              Be = 0, Xt = null, Bi(e, t, s, 5);
              break;
            case 6:
              Be = 0, Xt = null, Bi(e, t, s, 6);
              break;
            case 8:
              Lr(), Pe = 6;
              break e;
            default:
              throw Error(r(462));
          }
        }
        Fy();
        break;
      } catch (D) {
        fm(e, D);
      }
    while (!0);
    return Hn = Ba = null, P.H = a, P.A = l, we = n, Se !== null ? 0 : (Xe = null, Ee = 0, As(), Pe);
  }
  function Fy() {
    for (; Se !== null && !mv(); )
      gm(Se);
  }
  function gm(e) {
    var t = Ch(e.alternate, e, Ln);
    e.memoizedProps = e.pendingProps, t === null ? pu(e) : Se = t;
  }
  function vm(e) {
    var t = e, n = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = Ah(
          n,
          t,
          t.pendingProps,
          t.type,
          void 0,
          Ee
        );
        break;
      case 11:
        t = Ah(
          n,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          Ee
        );
        break;
      case 5:
        Pc(t);
        var a = t;
        a === rt && (_e ? (Ns(a), a.tag === 5 && a.stateNode != null && (Le = a.stateNode)) : (Ns(a), _e = !0));
      default:
        Rh(n, t), t = Se = ld(t, Ln), t = Ch(n, t, Ln);
    }
    e.memoizedProps = e.pendingProps, t === null ? pu(e) : Se = t;
  }
  function Bi(e, t, n, a) {
    Hn = Ba = null, Pc(t), Ei = null, Sl = 0;
    var l = t.return;
    try {
      if (Iy(
        e,
        l,
        t,
        n,
        Ee
      )) {
        Pe = 1, $s(
          e,
          Wt(n, e.current)
        ), Se = null;
        return;
      }
    } catch (s) {
      if (l !== null) throw Se = l, s;
      Pe = 1, $s(
        e,
        Wt(n, e.current)
      ), Se = null;
      return;
    }
    t.flags & 32768 ? (_e || a === 1 ? e = !0 : Ri || (Ee & 536870912) !== 0 ? e = !1 : (ya = e = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = mt.current, a !== null && a.tag === 13 && (a.flags |= 16384))), ym(t, e)) : pu(t);
  }
  function pu(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        ym(
          t,
          ya
        );
        return;
      }
      e = t.return;
      var n = Zy(
        t.alternate,
        t,
        Ln
      );
      if (n !== null) {
        Se = n;
        return;
      }
      if (t = t.sibling, t !== null) {
        Se = t;
        return;
      }
      Se = t = e;
    } while (t !== null);
    Pe === 0 && (Pe = 5);
  }
  function ym(e, t) {
    do {
      var n = Vy(e.alternate, e);
      if (n !== null) {
        n.flags &= 32767, Se = n;
        return;
      }
      if (n = e.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling, e !== null)) {
        Se = e;
        return;
      }
      Se = e = n;
    } while (e !== null);
    Pe = 6, Se = null;
  }
  function pm(e, t, n, a, l, s, f, h, y, E, D, w) {
    e.cancelPendingCommit = null;
    do
      bu();
    while ($e !== 0);
    if ((we & 6) !== 0) throw Error(r(327));
    if (t !== null) {
      if (t === e.current) throw Error(r(177));
      e === Xe && (Se = Xe = null, Ee = 0), Pa = t, gn = e, kn = n, Xr = l, um = a, Wy(
        e,
        t,
        n,
        f,
        h,
        y,
        w
      );
    }
  }
  function Wy(e, t, n, a, l, s, f) {
    var h = t.lanes | t.childLanes;
    if (Vr = h, h |= kc, Av(
      e,
      n,
      h,
      a,
      l,
      s
    ), wi = null, (n & 335544064) === n ? (qi = My(e), a = 10262) : (qi = null, a = 10256), (t.subtreeFlags & a) !== 0 || (t.flags & a) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, i0(us, function() {
      return $r(), null;
    })) : (e.callbackNode = null, e.callbackPriority = 0), iu = !1, a = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || a) {
      a = P.T, P.T = null, l = ce.p, ce.p = 2, s = we, we |= 4;
      try {
        Xy(e, t, n);
      } finally {
        we = s, ce.p = l, P.T = a;
      }
    }
    $e = 1, iu ? Ui = A0(
      f,
      e.containerInfo,
      qi,
      Qr,
      Kr,
      e0,
      Jr,
      $r,
      Py
    ) : (Qr(), Kr(), Jr());
  }
  function Py(e) {
    if ($e !== 0) {
      var t = gn.onRecoverableError;
      t(e, { componentStack: null });
    }
  }
  function e0() {
    $e === 3 && ($e = 0, em(Pa, gn), $e = 4);
  }
  function Qr() {
    if ($e === 1) {
      $e = 0;
      var e = gn, t = Pa, n = kn, a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        a = P.T, P.T = null;
        var l = ce.p;
        ce.p = 2;
        var s = we;
        we |= 4;
        try {
          Rl = uu = !1, Wh(t, e, n), n = co;
          var f = Jf(e.containerInfo), h = n.focusedElem, y = n.selectionRange;
          if (f !== h && h && h.ownerDocument && Kf(
            h.ownerDocument.documentElement,
            h
          )) {
            if (y !== null && xc(h)) {
              var E = y.start, D = y.end;
              if (D === void 0 && (D = E), "selectionStart" in h)
                h.selectionStart = E, h.selectionEnd = Math.min(
                  D,
                  h.value.length
                );
              else {
                var w = h.ownerDocument || document, x = w && w.defaultView || window;
                if (x.getSelection) {
                  var C = x.getSelection(), V = h.textContent.length, F = Math.min(y.start, V), he = y.end === void 0 ? F : Math.min(y.end, V);
                  !C.extend && F > he && (f = he, he = F, F = f);
                  var A = Qf(
                    h,
                    F
                  ), _ = Qf(
                    h,
                    he
                  );
                  if (A && _ && (C.rangeCount !== 1 || C.anchorNode !== A.node || C.anchorOffset !== A.offset || C.focusNode !== _.node || C.focusOffset !== _.offset)) {
                    var N = w.createRange();
                    N.setStart(A.node, A.offset), C.removeAllRanges(), F > he ? (C.addRange(N), C.extend(_.node, _.offset)) : (N.setEnd(_.node, _.offset), C.addRange(N));
                  }
                }
              }
            }
            for (w = [], C = h; C = C.parentNode; )
              C.nodeType === 1 && w.push({
                element: C,
                left: C.scrollLeft,
                top: C.scrollTop
              });
            for (typeof h.focus == "function" && h.focus(), h = 0; h < w.length; h++) {
              var U = w[h];
              U.element.scrollLeft = U.left, U.element.scrollTop = U.top;
            }
          }
          Ki = !!uo, co = uo = null;
        } finally {
          we = s, ce.p = l, P.T = a;
        }
      }
      e.current = t, $e = 2;
    }
  }
  function Kr() {
    if ($e === 2) {
      $e = 0;
      var e = gn, t = Pa, n = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || n) {
        n = P.T, P.T = null;
        var a = ce.p;
        ce.p = 2;
        var l = we;
        we |= 4;
        try {
          Gh(e, t.alternate, t);
        } finally {
          we = l, ce.p = a, P.T = n;
        }
      }
      $e = 3;
    }
  }
  function Jr() {
    if ($e === 4 || $e === 3) {
      $e = 0;
      var e = Ui;
      Ui = null, gv();
      var t = gn, n = Pa, a = kn, l = um, s = (a & 335544064) === a ? 10262 : 10256;
      if ((n.subtreeFlags & s) !== 0 || (n.flags & s) !== 0 ? $e = 5 : ($e = 0, Pa = gn = null, bm(t, t.pendingLanes)), s = t.pendingLanes, s === 0 && (ba = null), ic(a), n = n.stateNode, It && typeof It.onCommitFiberRoot == "function")
        try {
          It.onCommitFiberRoot(
            nl,
            n,
            void 0,
            (n.current.flags & 128) === 128
          );
        } catch {
        }
      if (l !== null) {
        n = P.T, s = ce.p, ce.p = 2, P.T = null;
        try {
          for (var f = t.onRecoverableError, h = 0; h < l.length; h++) {
            var y = l[h];
            f(y.value, {
              componentStack: y.stack
            });
          }
        } finally {
          P.T = n, ce.p = s;
        }
      }
      if (l = wi, f = qi, qi = null, l !== null && (wi = null, f === null && (f = []), e !== null))
        for (y = 0; y < l.length; y++)
          n = (0, l[y])(
            f
          ), n !== void 0 && e.finished.finally(n);
      (kn & 3) !== 0 && bu(), On(t), s = t.pendingLanes, (a & 261930) !== 0 && (s & 42) !== 0 ? t === gu ? ql++ : (ql = 0, gu = t) : (ql = 0, gu = null), Il(0);
    }
  }
  function bm(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, pl(t)));
  }
  function bu() {
    return Ui !== null && (Ui.skipTransition(), Ui = null), Qr(), Kr(), Jr(), $r();
  }
  function $r() {
    if ($e !== 5) return !1;
    var e = gn, t = Vr;
    Vr = 0;
    var n = ic(kn), a = P.T, l = ce.p;
    try {
      ce.p = 32 > n ? 32 : n, P.T = null, n = Xr, Xr = null;
      var s = gn, f = kn;
      if ($e = 0, Pa = gn = null, kn = 0, (we & 6) !== 0) throw Error(r(331));
      var h = we;
      if (we |= 4, im(s.current), tm(
        s,
        s.current,
        f,
        n
      ), we = h, Il(0, !1), It && typeof It.onPostCommitFiberRoot == "function")
        try {
          It.onPostCommitFiberRoot(nl, s);
        } catch {
        }
      return !0;
    } finally {
      ce.p = l, P.T = a, bm(e, t);
    }
  }
  function _m(e, t, n) {
    t = Wt(n, t), t = hr(e.stateNode, t, 2), e = fa(e, t, 2), e !== null && (il(e, 2), On(e));
  }
  function Ye(e, t, n) {
    if (e.tag === 3)
      _m(e, e, n);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          _m(
            t,
            e,
            n
          );
          break;
        } else if (t.tag === 1) {
          var a = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (ba === null || !ba.has(a))) {
            e = Wt(n, e), n = vh(2), a = fa(t, n, 2), a !== null && (yh(
              n,
              a,
              t,
              e
            ), il(a, 2), On(a));
            break;
          }
        }
        t = t.return;
      }
  }
  function Fr(e, t, n) {
    var a = e.pingCache;
    if (a === null) {
      a = e.pingCache = new Qy();
      var l = /* @__PURE__ */ new Set();
      a.set(t, l);
    } else
      l = a.get(t), l === void 0 && (l = /* @__PURE__ */ new Set(), a.set(t, l));
    l.has(n) || (Yr = !0, l.add(n), e = t0.bind(null, e, t, n), t.then(e, e));
  }
  function t0(e, t, n) {
    var a = e.pingCache;
    a !== null && a.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, Xe === e && (Ee & n) === n && ((Pe === 4 || Pe === 3 && (Ee & 62914560) === Ee && 300 > qt() - du) && (we & 2) === 0 ? Hi(e, 0) : fu |= n, ji === Ee && (ji = 0)), On(e);
  }
  function Sm(e, t) {
    t === 0 && (t = sf()), e = qa(e, t), e !== null && (il(e, t), On(e));
  }
  function n0(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), Sm(e, n);
  }
  function a0(e, t) {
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
    a !== null && a.delete(t), Sm(e, n);
  }
  function i0(e, t) {
    return ec(e, t);
  }
  var Yi = null, Zi = null, Wr = !1, _u = !1, Pr = !1, Sa = 0;
  function On(e) {
    e !== Zi && e.next === null && (Zi === null ? Yi = Zi = e : Zi = Zi.next = e), _u = !0, Wr || (Wr = !0, s0());
  }
  function Il(e, t) {
    if (!Pr && _u) {
      Pr = !0;
      do
        for (var n = !1, a = Yi; a !== null; ) {
          if (e !== 0) {
            var l = a.pendingLanes;
            if (l === 0) var s = 0;
            else {
              var f = a.suspendedLanes, h = a.pingedLanes;
              s = (1 << 31 - Ht(42 | e) + 1) - 1, s &= l & ~(f & ~h), s = s & 201326741 ? s & 201326741 | 1 : s ? s | 2 : 0;
            }
            s !== 0 && (n = !0, Em(a, s));
          } else
            s = Ee, s = fs(
              a,
              a === Xe ? s : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (s & 3) === 0 || al(a, s) || (n = !0, Em(a, s));
          a = a.next;
        }
      while (n);
      Pr = !1;
    }
  }
  function l0() {
    xm();
  }
  function xm() {
    _u = Wr = !1;
    var e = 0;
    Sa !== 0 && y0() && (e = Sa);
    for (var t = qt(), n = null, a = Yi; a !== null; ) {
      var l = a.next, s = Tm(a, t);
      s === 0 ? (a.next = null, n === null ? Yi = l : n.next = l, l === null && (Zi = n)) : (n = a, (e !== 0 || (s & 3) !== 0) && (_u = !0)), a = l;
    }
    $e !== 0 && $e !== 5 || Il(e), Sa !== 0 && (Sa = 0);
  }
  function Tm(e, t) {
    for (var n = e.suspendedLanes, a = e.pingedLanes, l = e.expirationTimes, s = e.pendingLanes & -62914561; 0 < s; ) {
      var f = 31 - Ht(s), h = 1 << f, y = l[f];
      y === -1 ? ((h & n) === 0 || (h & a) !== 0) && (l[f] = Tv(h, t)) : y <= t && (e.expiredLanes |= h), s &= ~h;
    }
    if (t = Xe, n = Ee, n = fs(
      e,
      e === t ? n : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a = e.callbackNode, n === 0 || e === t && (Be === 2 || Be === 9) || e.cancelPendingCommit !== null)
      return a !== null && a !== null && tc(a), e.callbackNode = null, e.callbackPriority = 0;
    if ((n & 3) === 0 || al(e, n)) {
      if (t = n & -n, t === e.callbackPriority) return t;
      switch (a !== null && tc(a), ic(n)) {
        case 2:
        case 8:
          n = nf;
          break;
        case 32:
          n = us;
          break;
        case 268435456:
          n = af;
          break;
        default:
          n = us;
      }
      return a = Am.bind(null, e), n = ec(n, a), e.callbackPriority = t, e.callbackNode = n, t;
    }
    return a !== null && a !== null && tc(a), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function Am(e, t) {
    if ($e !== 0 && $e !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var n = e.callbackNode;
    if (bu() && e.callbackNode !== n)
      return null;
    var a = Ee;
    return a = fs(
      e,
      e === Xe ? a : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a === 0 ? null : (rm(e, a, t), Tm(e, qt()), e.callbackNode != null && e.callbackNode === n ? Am.bind(null, e) : null);
  }
  function Em(e, t) {
    if (bu()) return null;
    rm(e, t, !0);
  }
  function s0() {
    b0(function() {
      (we & 6) !== 0 ? ec(
        tf,
        l0
      ) : xm();
    });
  }
  function eo() {
    if (Sa === 0) {
      var e = Va;
      e === 0 && (e = cs, cs <<= 1, (cs & 261888) === 0 && (cs = 256)), Sa = e;
    }
    return Sa;
  }
  function Mm(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : vs(e);
  }
  function u0(e, t, n, a, l) {
    if (t === "submit" && n && n.stateNode === l) {
      var s = Mm(
        (l[Ot] || null).action
      ), f = a.submitter;
      f && (t = (t = f[Ot] || null) ? Mm(t.formAction) : f.getAttribute("formAction"), t !== null && (s = t, f = null));
      var h = new _s(
        "action",
        "action",
        null,
        a,
        l
      );
      e.push({
        event: h,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (Sa !== 0) {
                  var y = new FormData(l, f);
                  cr(
                    n,
                    {
                      pending: !0,
                      data: y,
                      method: l.method,
                      action: s
                    },
                    null,
                    y
                  );
                }
              } else
                typeof s == "function" && (h.preventDefault(), y = new FormData(l, f), cr(
                  n,
                  {
                    pending: !0,
                    data: y,
                    method: l.method,
                    action: s
                  },
                  s,
                  y
                ));
            },
            currentTarget: l
          }
        ]
      });
    }
  }
  for (var to = 0; to < Mc.length; to++) {
    var no = Mc[to], c0 = no.toLowerCase(), r0 = no[0].toUpperCase() + no.slice(1);
    fn(
      c0,
      "on" + r0
    );
  }
  fn(Wf, "onAnimationEnd"), fn(Pf, "onAnimationIteration"), fn(ed, "onAnimationStart"), fn("dblclick", "onDoubleClick"), fn("focusin", "onFocus"), fn("focusout", "onBlur"), fn(py, "onTransitionRun"), fn(by, "onTransitionStart"), fn(_y, "onTransitionCancel"), fn(td, "onTransitionEnd"), oi("onMouseEnter", ["mouseout", "mouseover"]), oi("onMouseLeave", ["mouseout", "mouseover"]), oi("onPointerEnter", ["pointerout", "pointerover"]), oi("onPointerLeave", ["pointerout", "pointerover"]), ja(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), ja(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), ja("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), ja(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), ja(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), ja(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var Hl = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), o0 = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Hl)
  );
  function km(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var a = e[n], l = a.event;
      a = a.listeners;
      e: {
        var s = void 0;
        if (t)
          for (var f = a.length - 1; 0 <= f; f--) {
            var h = a[f], y = h.instance, E = h.currentTarget;
            if (h = h.listener, y !== s && l.isPropagationStopped())
              break e;
            s = h, l.currentTarget = E;
            try {
              s(l);
            } catch (D) {
              Ts(D);
            }
            l.currentTarget = null, s = y;
          }
        else
          for (f = 0; f < a.length; f++) {
            if (h = a[f], y = h.instance, E = h.currentTarget, h = h.listener, y !== s && l.isPropagationStopped())
              break e;
            s = h, l.currentTarget = E;
            try {
              s(l);
            } catch (D) {
              Ts(D);
            }
            l.currentTarget = null, s = y;
          }
      }
    }
  }
  function xe(e, t) {
    var n = t[df];
    n === void 0 && (n = t[df] = /* @__PURE__ */ new Set());
    var a = e + "__bubble";
    n.has(a) || (Om(t, e, 2, !1), n.add(a));
  }
  function ao(e, t, n) {
    var a = 0;
    t && (a |= 4), Om(
      n,
      e,
      a,
      t
    );
  }
  var Su = "_reactListening" + Math.random().toString(36).slice(2);
  function io(e) {
    if (!e[Su]) {
      e[Su] = !0, gf.forEach(function(n) {
        n !== "selectionchange" && (o0.has(n) || ao(n, !1, e), ao(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Su] || (t[Su] = !0, ao("selectionchange", !1, t));
    }
  }
  function Om(e, t, n, a) {
    switch (yg(t)) {
      case 2:
        var l = np;
        break;
      case 8:
        l = ap;
        break;
      default:
        l = Eo;
    }
    n = l.bind(
      null,
      t,
      n,
      e
    ), l = void 0, !dc || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (l = !0), a ? l !== void 0 ? e.addEventListener(t, n, {
      capture: !0,
      passive: l
    }) : e.addEventListener(t, n, !0) : l !== void 0 ? e.addEventListener(t, n, {
      passive: l
    }) : e.addEventListener(t, n, !1);
  }
  function lo(e, t, n, a, l) {
    var s = a;
    if ((t & 1) === 0 && (t & 2) === 0 && a !== null)
      e: for (; ; ) {
        if (a === null) return;
        var f = a.tag;
        if (f === 3 || f === 4) {
          var h = a.stateNode.containerInfo;
          if (h === l) break;
          if (f === 4)
            for (f = a.return; f !== null; ) {
              var y = f.tag;
              if ((y === 3 || y === 4) && f.stateNode.containerInfo === l)
                return;
              f = f.return;
            }
          for (; h !== null; ) {
            if (f = Ra(h), f === null) return;
            if (y = f.tag, y === 5 || y === 6 || y === 26 || y === 27) {
              a = s = f;
              continue e;
            }
            h = h.parentNode;
          }
        }
        a = a.return;
      }
    Of(function() {
      var E = s, D = oc(n), w = [];
      e: {
        var x = nd.get(e);
        if (x !== void 0) {
          var C = _s, V = e;
          switch (e) {
            case "keypress":
              if (ps(n) === 0) break e;
            case "keydown":
            case "keyup":
              C = Kv;
              break;
            case "focusin":
              V = "focus", C = vc;
              break;
            case "focusout":
              V = "blur", C = vc;
              break;
            case "beforeblur":
            case "afterblur":
              C = vc;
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
              C = Cf;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              C = wv;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              C = Pv;
              break;
            case Wf:
            case Pf:
            case ed:
              C = Hv;
              break;
            case td:
              C = ty;
              break;
            case "scroll":
            case "scrollend":
              C = jv;
              break;
            case "wheel":
              C = ay;
              break;
            case "copy":
            case "cut":
            case "paste":
              C = Yv;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              C = Rf;
              break;
            case "submit":
              C = Fv;
              break;
            case "toggle":
            case "beforetoggle":
              C = ly;
          }
          var F = (t & 4) !== 0, he = !F && (e === "scroll" || e === "scrollend"), A = F ? x !== null ? x + "Capture" : null : x;
          F = [];
          for (var _ = E, N; _ !== null; ) {
            var U = _;
            if (N = U.stateNode, U = U.tag, U !== 5 && U !== 26 && U !== 27 || N === null || A === null || (U = ul(_, A), U != null && F.push(
              Bl(_, U, N)
            )), he) break;
            _ = _.return;
          }
          0 < F.length && (x = new C(
            x,
            V,
            null,
            n,
            D
          ), w.push({ event: x, listeners: F }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (C = e === "mouseover" || e === "pointerover", x = e === "mouseout" || e === "pointerout", C && n !== rc && (V = n.relatedTarget || n.fromElement) && (Ra(V) || V[ui]))
            break e;
          (x || C) && (V = D.window === D ? D : (C = D.ownerDocument) ? C.defaultView || C.parentWindow : window, x ? (C = n.relatedTarget || n.toElement, x = E, C = C ? Ra(C) : null, C !== null && (he = d(C), F = C.tag, C !== he || F !== 5 && F !== 27 && F !== 6) && (C = null)) : (x = null, C = E), x !== C && (F = Cf, U = "onMouseLeave", A = "onMouseEnter", _ = "mouse", (e === "pointerout" || e === "pointerover") && (F = Rf, U = "onPointerLeave", A = "onPointerEnter", _ = "pointer"), he = x == null ? V : sl(x), N = C == null ? V : sl(C), V = new F(
            U,
            _ + "leave",
            x,
            n,
            D
          ), V.target = he, V.relatedTarget = N, U = null, Ra(D) === E && (F = new F(
            A,
            _ + "enter",
            C,
            n,
            D
          ), F.target = N, F.relatedTarget = he, U = F), he = U, F = x && C ? ye(
            x,
            C,
            f0
          ) : null, x !== null && zm(
            w,
            V,
            x,
            F,
            !1
          ), C !== null && he !== null && zm(
            w,
            he,
            C,
            F,
            !0
          )));
        }
        e: {
          if (x = E ? sl(E) : window, C = x.nodeName && x.nodeName.toLowerCase(), C === "select" || C === "input" && x.type === "file")
            var K = Yf;
          else if (Hf(x))
            if (Zf)
              K = gy;
            else {
              K = hy;
              var Me = dy;
            }
          else
            C = x.nodeName, !C || C.toLowerCase() !== "input" || x.type !== "checkbox" && x.type !== "radio" ? E && cc(E.elementType) && (K = Yf) : K = my;
          if (K && (K = K(e, E))) {
            Bf(
              w,
              K,
              n,
              D
            );
            break e;
          }
          Me && Me(e, x, E);
        }
        switch (Me = E ? sl(E) : window, e) {
          case "focusin":
            (Hf(Me) || Me.contentEditable === "true") && (vi = Me, Tc = E, gl = null);
            break;
          case "focusout":
            gl = Tc = vi = null;
            break;
          case "mousedown":
            Ac = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Ac = !1, $f(w, n, D);
            break;
          case "selectionchange":
            if (yy) break;
          case "keydown":
          case "keyup":
            $f(w, n, D);
        }
        var ie;
        if (pc)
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
          gi ? qf(e, n) && (se = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (se = "onCompositionStart");
        se && (jf && n.locale !== "ko" && (gi || se !== "onCompositionStart" ? se === "onCompositionEnd" && gi && (ie = zf()) : (na = D, hc = "value" in na ? na.value : na.textContent, gi = !0)), Me = xu(E, se), 0 < Me.length && (se = new Df(
          se,
          e,
          null,
          n,
          D
        ), w.push({ event: se, listeners: Me }), ie ? se.data = ie : (ie = If(n), ie !== null && (se.data = ie)))), (ie = uy ? cy(e, n) : ry(e, n)) && (se = xu(E, "onBeforeInput"), 0 < se.length && (Me = new Df(
          "onBeforeInput",
          "beforeinput",
          null,
          n,
          D
        ), w.push({
          event: Me,
          listeners: se
        }), Me.data = ie)), u0(
          w,
          e,
          E,
          n,
          D
        );
      }
      km(w, t);
    });
  }
  function Bl(e, t, n) {
    return {
      instance: e,
      listener: t,
      currentTarget: n
    };
  }
  function xu(e, t) {
    for (var n = t + "Capture", a = []; e !== null; ) {
      var l = e, s = l.stateNode;
      if (l = l.tag, l !== 5 && l !== 26 && l !== 27 || s === null || (l = ul(e, n), l != null && a.unshift(
        Bl(e, l, s)
      ), l = ul(e, t), l != null && a.push(
        Bl(e, l, s)
      )), e.tag === 3) return a;
      e = e.return;
    }
    return [];
  }
  function f0(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function zm(e, t, n, a, l) {
    for (var s = t._reactName, f = []; n !== null && n !== a; ) {
      var h = n, y = h.alternate, E = h.stateNode;
      if (h = h.tag, y !== null && y === a) break;
      h !== 5 && h !== 26 && h !== 27 || E === null || (y = E, l ? (E = ul(n, s), E != null && f.unshift(
        Bl(n, E, y)
      )) : l || (E = ul(n, s), E != null && f.push(
        Bl(n, E, y)
      ))), n = n.return;
    }
    f.length !== 0 && e.push({ event: t, listeners: f });
  }
  var d0 = /\\r\\n?/g, h0 = /\\u0000|\\uFFFD/g;
  function Nm(e) {
    return (typeof e == "string" ? e : "" + e).replace(d0, \`
\`).replace(h0, "");
  }
  function Cm(e, t) {
    return t = Nm(t), Nm(e) === t;
  }
  function Ze(e, t, n, a, l, s) {
    switch (n) {
      case "children":
        if (typeof a == "string")
          t === "body" || t === "textarea" && a === "" || di(e, a);
        else if (typeof a == "number" || typeof a == "bigint")
          t !== "body" && di(e, "" + a);
        else return;
        break;
      case "className":
        gs(e, "class", a);
        break;
      case "tabIndex":
        gs(e, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        gs(e, n, a);
        break;
      case "style":
        Mf(e, a, s);
        return;
      case "data":
        if (t !== "object") {
          gs(e, "data", a);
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
        a = vs(a), e.setAttribute(n, a);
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
          typeof s == "function" && (n === "formAction" ? (t !== "input" && Ze(e, t, "name", l.name, l, null), Ze(
            e,
            t,
            "formEncType",
            l.formEncType,
            l,
            null
          ), Ze(
            e,
            t,
            "formMethod",
            l.formMethod,
            l,
            null
          ), Ze(
            e,
            t,
            "formTarget",
            l.formTarget,
            l,
            null
          )) : (Ze(e, t, "encType", l.encType, l, null), Ze(e, t, "method", l.method, l, null), Ze(e, t, "target", l.target, l, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          e.removeAttribute(n);
          break;
        }
        a = vs(a), e.setAttribute(n, a);
        break;
      case "onClick":
        a != null && (e.onclick = pn);
        return;
      case "onScroll":
        a != null && xe("scroll", e);
        return;
      case "onScrollEnd":
        a != null && xe("scrollend", e);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(r(61));
          if (n = a.__html, n != null) {
            if (l.children != null) throw Error(r(60));
            s?.__html !== n && (e.innerHTML = n);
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
        n = vs(a), e.setAttributeNS(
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
        xe("beforetoggle", e), xe("toggle", e), ms(e, "popover", a);
        break;
      case "xlinkActuate":
        Rn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        Rn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        Rn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        Rn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        Rn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        Rn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        Rn(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        Rn(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        Rn(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          a
        );
        break;
      case "is":
        ms(e, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N")
          n = Dv.get(n) || n, ms(e, n, a);
        else return;
    }
    Ue = !0;
  }
  function so(e, t, n, a, l, s) {
    switch (n) {
      case "style":
        Mf(e, a, s);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(r(61));
          if (n = a.__html, n != null) {
            if (l.children != null) throw Error(r(60));
            s?.__html !== n && (e.innerHTML = n);
          }
        }
        break;
      case "children":
        if (typeof a == "string") di(e, a);
        else if (typeof a == "number" || typeof a == "bigint")
          di(e, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && xe("scroll", e);
        return;
      case "onScrollEnd":
        a != null && xe("scrollend", e);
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
        if (!vf.hasOwnProperty(n))
          e: {
            if (n[0] === "o" && n[1] === "n" && (l = n.endsWith("Capture"), s = n.slice(2, l ? n.length - 7 : void 0), t = e[Ot] || null, t = t != null ? t[n] : null, typeof t == "function" && e.removeEventListener(s, t, l), typeof a == "function")) {
              typeof t != "function" && t !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(s, a, l);
              break e;
            }
            Ue = !0, n in e ? e[n] = a : a === !0 ? e.setAttribute(n, "") : ms(e, n, a);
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
        xe("error", e), xe("load", e);
        var a = !1, l = !1, s;
        for (s in n)
          if (n.hasOwnProperty(s)) {
            var f = n[s];
            if (f != null)
              switch (s) {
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
                  Ze(e, t, s, f, n, null);
              }
          }
        l && Ze(e, t, "srcSet", n.srcSet, n, null), a && Ze(e, t, "src", n.src, n, null);
        return;
      case "input":
        xe("invalid", e);
        var h = s = f = l = null, y = null, E = null;
        for (a in n)
          if (n.hasOwnProperty(a)) {
            var D = n[a];
            if (D != null)
              switch (a) {
                case "name":
                  l = D;
                  break;
                case "type":
                  f = D;
                  break;
                case "checked":
                  y = D;
                  break;
                case "defaultChecked":
                  E = D;
                  break;
                case "value":
                  s = D;
                  break;
                case "defaultValue":
                  h = D;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (D != null)
                    throw Error(r(137, t));
                  break;
                default:
                  Ze(e, t, a, D, n, null);
              }
          }
        xf(
          e,
          s,
          h,
          y,
          E,
          f,
          l,
          !1
        );
        return;
      case "select":
        xe("invalid", e), a = f = s = null;
        for (l in n)
          if (n.hasOwnProperty(l) && (h = n[l], h != null))
            switch (l) {
              case "value":
                s = h;
                break;
              case "defaultValue":
                f = h;
                break;
              case "multiple":
                a = h;
              default:
                Ze(e, t, l, h, n, null);
            }
        t = s, n = f, e.multiple = !!a, t != null ? fi(e, !!a, t, !1) : n != null && fi(e, !!a, n, !0);
        return;
      case "textarea":
        xe("invalid", e), s = l = a = null;
        for (f in n)
          if (n.hasOwnProperty(f) && (h = n[f], h != null))
            switch (f) {
              case "value":
                a = h;
                break;
              case "defaultValue":
                l = h;
                break;
              case "children":
                s = h;
                break;
              case "dangerouslySetInnerHTML":
                if (h != null) throw Error(r(91));
                break;
              default:
                Ze(e, t, f, h, n, null);
            }
        Af(e, a, l, s);
        return;
      case "option":
        for (y in n)
          n.hasOwnProperty(y) && (a = n[y], a != null) && (y === "selected" ? e.selected = a && typeof a != "function" && typeof a != "symbol" : Ze(e, t, y, a, n, null));
        return;
      case "dialog":
        xe("beforetoggle", e), xe("toggle", e), xe("cancel", e), xe("close", e);
        break;
      case "iframe":
      case "object":
        xe("load", e);
        break;
      case "video":
      case "audio":
        for (a = 0; a < Hl.length; a++)
          xe(Hl[a], e);
        break;
      case "image":
        xe("error", e), xe("load", e);
        break;
      case "details":
        xe("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        xe("error", e), xe("load", e);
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
        for (E in n)
          if (n.hasOwnProperty(E) && (a = n[E], a != null))
            switch (E) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(r(137, t));
              default:
                Ze(e, t, E, a, n, null);
            }
        return;
      default:
        if (cc(t)) {
          for (D in n)
            n.hasOwnProperty(D) && (a = n[D], a !== void 0 && so(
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
    for (h in n)
      n.hasOwnProperty(h) && (a = n[h], a != null && Ze(e, t, h, a, n, null));
  }
  var m0 = {};
  function g0(e, t, n, a) {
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
        var l = null, s = null, f = null, h = null, y = null, E = null, D = null;
        for (C in n) {
          var w = n[C];
          if (n.hasOwnProperty(C) && w != null)
            switch (C) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                y = w;
              default:
                a.hasOwnProperty(C) || Ze(e, t, C, null, a, w);
            }
        }
        for (var x in a) {
          var C = a[x];
          if (w = n[x], a.hasOwnProperty(x) && (C != null || w != null))
            switch (x) {
              case "type":
                C !== w && (Ue = !0), s = C;
                break;
              case "name":
                C !== w && (Ue = !0), l = C;
                break;
              case "checked":
                C !== w && (Ue = !0), E = C;
                break;
              case "defaultChecked":
                C !== w && (Ue = !0), D = C;
                break;
              case "value":
                C !== w && (Ue = !0), f = C;
                break;
              case "defaultValue":
                C !== w && (Ue = !0), h = C;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (C != null)
                  throw Error(r(137, t));
                break;
              default:
                C !== w && Ze(
                  e,
                  t,
                  x,
                  C,
                  a,
                  w
                );
            }
        }
        sc(
          e,
          f,
          h,
          y,
          E,
          D,
          s,
          l
        );
        return;
      case "select":
        C = f = h = x = null;
        for (s in n)
          if (y = n[s], n.hasOwnProperty(s) && y != null)
            switch (s) {
              case "value":
                break;
              case "multiple":
                C = y;
              default:
                a.hasOwnProperty(s) || Ze(
                  e,
                  t,
                  s,
                  null,
                  a,
                  y
                );
            }
        for (l in a)
          if (s = a[l], y = n[l], a.hasOwnProperty(l) && (s != null || y != null))
            switch (l) {
              case "value":
                s !== y && (Ue = !0), x = s;
                break;
              case "defaultValue":
                s !== y && (Ue = !0), h = s;
                break;
              case "multiple":
                s !== y && (Ue = !0), f = s;
              default:
                s !== y && Ze(
                  e,
                  t,
                  l,
                  s,
                  a,
                  y
                );
            }
        t = h, n = f, a = C, x != null ? fi(e, !!n, x, !1) : !!a != !!n && (t != null ? fi(e, !!n, t, !0) : fi(e, !!n, n ? [] : "", !1));
        return;
      case "textarea":
        C = x = null;
        for (h in n)
          if (l = n[h], n.hasOwnProperty(h) && l != null && !a.hasOwnProperty(h))
            switch (h) {
              case "value":
                break;
              case "children":
                break;
              default:
                Ze(e, t, h, null, a, l);
            }
        for (f in a)
          if (l = a[f], s = n[f], a.hasOwnProperty(f) && (l != null || s != null))
            switch (f) {
              case "value":
                l !== s && (Ue = !0), x = l;
                break;
              case "defaultValue":
                l !== s && (Ue = !0), C = l;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (l != null) throw Error(r(91));
                break;
              default:
                l !== s && Ze(e, t, f, l, a, s);
            }
        Tf(e, x, C);
        return;
      case "option":
        for (var V in n)
          x = n[V], n.hasOwnProperty(V) && x != null && !a.hasOwnProperty(V) && (V === "selected" ? e.selected = !1 : Ze(
            e,
            t,
            V,
            null,
            a,
            x
          ));
        for (y in a)
          x = a[y], C = n[y], a.hasOwnProperty(y) && x !== C && (x != null || C != null) && (y === "selected" ? (x !== C && (Ue = !0), e.selected = x && typeof x != "function" && typeof x != "symbol") : Ze(
            e,
            t,
            y,
            x,
            a,
            C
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
        for (var F in n)
          x = n[F], n.hasOwnProperty(F) && x != null && !a.hasOwnProperty(F) && Ze(e, t, F, null, a, x);
        for (E in a)
          if (x = a[E], C = n[E], a.hasOwnProperty(E) && x !== C && (x != null || C != null))
            switch (E) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (x != null)
                  throw Error(r(137, t));
                break;
              default:
                Ze(
                  e,
                  t,
                  E,
                  x,
                  a,
                  C
                );
            }
        return;
      default:
        if (cc(t)) {
          for (var he in n)
            x = n[he], n.hasOwnProperty(he) && x !== void 0 && !a.hasOwnProperty(he) && so(
              e,
              t,
              he,
              void 0,
              a,
              x
            );
          for (D in a)
            x = a[D], C = n[D], !a.hasOwnProperty(D) || x === C || x === void 0 && C === void 0 || so(
              e,
              t,
              D,
              x,
              a,
              C
            );
          return;
        }
    }
    for (var A in n)
      x = n[A], n.hasOwnProperty(A) && x != null && !a.hasOwnProperty(A) && Ze(e, t, A, null, a, x);
    for (w in a)
      x = a[w], C = n[w], !a.hasOwnProperty(w) || x === C || x == null && C == null || Ze(e, t, w, x, a, C);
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
  function v0() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), a = 0; a < n.length; a++) {
        var l = n[a], s = l.transferSize, f = l.initiatorType, h = l.duration;
        if (s && h && Dm(f)) {
          for (f = 0, h = l.responseEnd, a += 1; a < n.length; a++) {
            var y = n[a], E = y.startTime;
            if (E > h) break;
            var D = y.transferSize, w = y.initiatorType;
            D && Dm(w) && (y = y.responseEnd, f += D * (y < h ? 1 : (h - E) / (y - E)));
          }
          if (--a, t += 8 * (s + f) / (l.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var uo = null, co = null;
  function Yl(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function Rm(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function jm(e, t) {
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
  function Um(e, t, n, a) {
    return n = Yl(
      n
    ).createElement(e), n[dt] = a, n[Ot] = t, yt(n, e, t), ct(n), n;
  }
  function ro(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var oo = null;
  function y0() {
    var e = window.event;
    return e && e.type === "popstate" ? e === oo ? !1 : (oo = e, !0) : (oo = null, !1);
  }
  var fo = typeof setTimeout == "function" ? setTimeout : void 0, p0 = typeof clearTimeout == "function" ? clearTimeout : void 0, wm = typeof Promise == "function" ? Promise : void 0, qm = typeof requestAnimationFrame == "function" ? requestAnimationFrame : fo, b0 = typeof queueMicrotask == "function" ? queueMicrotask : typeof wm < "u" ? function(e) {
    return wm.resolve(null).then(e).catch(_0);
  } : fo;
  function _0(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function xa(e) {
    return e === "head";
  }
  function Im(e, t) {
    var n = t, a = 0;
    do {
      var l = n.nextSibling;
      if (e.removeChild(n), l && l.nodeType === 8)
        if (n = l.data, n === "/$" || n === "/&") {
          if (a === 0) {
            e.removeChild(l), Ji(t);
            return;
          }
          a--;
        } else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&")
          a++;
        else if (n === "html")
          _o(
            e.ownerDocument.documentElement
          );
        else if (n === "head") {
          n = e.ownerDocument.head, _o(n);
          for (var s = n.firstChild; s; ) {
            var f = s.nextSibling, h = s.nodeName;
            s[ll] || h === "SCRIPT" || h === "STYLE" || h === "LINK" && s.rel.toLowerCase() === "stylesheet" || n.removeChild(s), s = f;
          }
        } else
          n === "body" && _o(e.ownerDocument.body);
      n = l;
    } while (n);
    Ji(t);
  }
  function Hm(e, t) {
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
  function Bm(e, t, n) {
    if (t = CSS.escape(t) !== t ? "r-" + btoa(t).replace(/=/g, "") : t, e.style.viewTransitionName = t, n != null && (e.style.viewTransitionClass = n), n = getComputedStyle(e), n.display === "inline") {
      if (t = e.getClientRects(), t.length === 1) var a = 1;
      else
        for (var l = a = 0; l < t.length; l++) {
          var s = t[l];
          0 < s.width && 0 < s.height && a++;
        }
      a === 1 && (e = e.style, e.display = t.length === 1 ? "inline-block" : "block", e.marginTop = "-" + n.paddingTop, e.marginBottom = "-" + n.paddingBottom);
    }
  }
  function Ym(e, t) {
    e = e.style, t = t.style;
    var n = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    e.viewTransitionName = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), n = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, e.viewTransitionClass = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (n = t.display, e.display = n == null || typeof n == "boolean" ? "" : n, n = t.margin, n != null ? e.margin = n : (n = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = n == null || typeof n == "boolean" ? "" : n, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function S0(e, t, n) {
    return n = n.ownerDocument.defaultView, {
      rect: e,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= e.bottom && 0 <= e.right && e.top <= n.innerHeight && e.left <= n.innerWidth
    };
  }
  function ho(e) {
    var t = e.getBoundingClientRect(), n = getComputedStyle(e);
    return S0(t, n, e);
  }
  function x0(e) {
    return e.documentElement.clientHeight;
  }
  function T0(e) {
    this.addEventListener("load", e), this.addEventListener("error", e);
  }
  function A0(e, t, n, a, l, s, f, h, y) {
    var E = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var D = E.startViewTransition({
        update: function() {
          var x = E.defaultView, C = x.navigation && x.navigation.transition, V = E.fonts.status;
          a();
          var F = [];
          if (V === "loaded" && (x0(E), E.fonts.status === "loading" && F.push(E.fonts.ready)), V = F.length, e !== null)
            for (var he = e.suspenseyImages, A = 0, _ = 0; _ < he.length; _++) {
              var N = he[_];
              if (!N.complete) {
                var U = N.getBoundingClientRect();
                if (0 < U.bottom && 0 < U.right && U.top < x.innerHeight && U.left < x.innerWidth) {
                  if (A += cg(N), A > Eu) {
                    F.length = V;
                    break;
                  }
                  N = new Promise(
                    T0.bind(N)
                  ), F.push(N);
                }
              }
            }
          if (0 < F.length)
            return x = Promise.race([
              Promise.all(F),
              new Promise(function(K) {
                return setTimeout(K, 500);
              })
            ]).then(l, l), (C ? Promise.allSettled([C.finished, x]) : x).then(s, s);
          if (l(), C)
            return C.finished.then(
              s,
              s
            );
          s();
        },
        types: n
      });
      E.__reactViewTransition = D;
      var w = [];
      return D.ready.then(
        function() {
          for (var x = E.documentElement.getAnimations({
            subtree: !0
          }), C = 0; C < x.length; C++) {
            var V = x[C], F = V.effect, he = F.pseudoElement;
            if (he != null && he.startsWith("::view-transition")) {
              w.push(V), V = F.getKeyframes();
              for (var A = he = void 0, _ = !0, N = 0; N < V.length; N++) {
                var U = V[N], K = U.width;
                if (he === void 0) he = K;
                else if (he !== K) {
                  _ = !1;
                  break;
                }
                if (K = U.height, A === void 0) A = K;
                else if (A !== K) {
                  _ = !1;
                  break;
                }
                delete U.width, delete U.height, U.transform === "none" && delete U.transform;
              }
              _ && he !== void 0 && A !== void 0 && (F.setKeyframes(V), _ = getComputedStyle(
                F.target,
                F.pseudoElement
              ), _.width !== he || _.height !== A) && (_ = V[0], _.width = he, _.height = A, _ = V[V.length - 1], _.width = he, _.height = A, F.setKeyframes(V));
            }
          }
          f();
        },
        function(x) {
          E.__reactViewTransition === D && (E.__reactViewTransition = null);
          try {
            typeof x == "object" && x !== null && x.name === "InvalidStateError" && (x.message === "View transition was skipped because document visibility state is hidden." || x.message === "Skipping view transition because document visibility state has become hidden." || x.message === "Skipping view transition because viewport size changed." || x.message === "Transition was aborted because of invalid state") && (x = null), x !== null && y(x);
          } finally {
            a(), l(), f();
          }
        }
      ), D.finished.finally(function() {
        for (var x = 0; x < w.length; x++)
          w[x].cancel();
        E.__reactViewTransition === D && (E.__reactViewTransition = null), h();
      }), D;
    } catch {
      return a(), l(), f(), null;
    }
  }
  function ei(e, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
  }
  ei.prototype.animate = function(e, t) {
    return t = typeof t == "number" ? { duration: t } : G({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
  }, ei.prototype.getAnimations = function() {
    for (var e = this._scope, t = this._selector, n = e.getAnimations({ subtree: !0 }), a = [], l = 0; l < n.length; l++) {
      var s = n[l].effect;
      s !== null && s.target === e && s.pseudoElement === t && a.push(n[l]);
    }
    return a;
  }, ei.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function Zm(e) {
    return {
      name: e,
      group: new ei("group", e),
      imagePair: new ei("image-pair", e),
      old: new ei("old", e),
      new: new ei("new", e)
    };
  }
  function Qt(e) {
    this._fragmentFiber = e, this._observers = this._eventListeners = null;
  }
  Qt.prototype.addEventListener = function(e, t, n) {
    var a = null, l = null;
    if (!(n != null && typeof n != "boolean" && (a = n.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var s = this._eventListeners;
      if (Xm(s, e, t, n) === -1) {
        var f = this, h = t;
        n != null && typeof n != "boolean" && n.once === !0 && (h = function(y) {
          f.removeEventListener(
            e,
            t,
            n
          ), typeof t == "function" ? t.call(this, y) : t.handleEvent(y);
        }), a !== null && (l = f.removeEventListener.bind(
          f,
          e,
          t,
          n
        ), a.addEventListener("abort", l, { once: !0 }), l = a.removeEventListener.bind(a, "abort", l)), a = Vi(n), s.push({
          type: e,
          listener: t,
          optionsOrUseCapture: n,
          attachedListener: h,
          cleanup: l
        }), v(
          this._fragmentFiber.child,
          !1,
          E0,
          e,
          h,
          a
        );
      }
      this._eventListeners = s;
    }
  };
  function E0(e, t, n, a) {
    return H(e).addEventListener(
      t,
      n,
      a
    ), !1;
  }
  Qt.prototype.removeEventListener = function(e, t, n) {
    var a = this._eventListeners;
    if (a !== null && (t = Xm(
      a,
      e,
      t,
      n
    ), t !== -1)) {
      var l = a[t];
      n = l.attachedListener;
      var s = l.cleanup;
      l = Vi(l.optionsOrUseCapture), v(
        this._fragmentFiber.child,
        !1,
        M0,
        e,
        n,
        l
      ), a.splice(t, 1), s !== null && s();
    }
  };
  function M0(e, t, n, a) {
    return H(e).removeEventListener(
      t,
      n,
      a
    ), !1;
  }
  function Vi(e) {
    return e != null && typeof e != "boolean" && (e.once === !0 || e.signal instanceof AbortSignal) ? { capture: e.capture, passive: e.passive } : e;
  }
  function Vm(e) {
    return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
  }
  function Xm(e, t, n, a) {
    if (e.length === 0) return -1;
    a = Vm(a);
    for (var l = 0; l < e.length; l++) {
      var s = e[l];
      if (s.type === t && s.listener === n && Vm(s.optionsOrUseCapture) === a)
        return l;
    }
    return -1;
  }
  Qt.prototype.dispatchEvent = function(e) {
    var t = T(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = H(t);
    var n = this._eventListeners;
    if (n !== null && 0 < n.length || !e.bubbles) {
      var a = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (n)
        for (var l = 0; l < n.length; l++) {
          var s = n[l];
          a.addEventListener(
            s.type,
            s.attachedListener,
            Vi(s.optionsOrUseCapture)
          );
        }
      if (t.appendChild(a), e = a.dispatchEvent(e), n)
        for (l = 0; l < n.length; l++)
          s = n[l], a.removeEventListener(
            s.type,
            s.attachedListener,
            Vi(s.optionsOrUseCapture)
          );
      return t.removeChild(a), e;
    }
    return t.dispatchEvent(e);
  }, Qt.prototype.focus = function(e) {
    v(
      this._fragmentFiber.child,
      !0,
      Lm,
      e,
      void 0,
      void 0
    );
  };
  function Lm(e, t) {
    return e.tag === 6 ? !1 : (e = H(e), I0(e, t));
  }
  Qt.prototype.focusLast = function(e) {
    var t = [];
    v(
      this._fragmentFiber.child,
      !0,
      mo,
      t,
      void 0,
      void 0
    );
    for (var n = t.length - 1; 0 <= n && !Lm(t[n], e); n--) ;
  };
  function mo(e, t) {
    return t.push(e), !1;
  }
  Qt.prototype.blur = function() {
    var e = T(
      this._fragmentFiber
    );
    e !== null && (e = H(e), e = Yl(e).activeElement, e !== null && v(
      this._fragmentFiber.child,
      !1,
      k0,
      e,
      void 0,
      void 0
    ));
  };
  function k0(e, t) {
    return e.tag === 6 ? !1 : (e = H(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
  }
  Qt.prototype.observeUsing = function(e) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), v(
      this._fragmentFiber.child,
      !1,
      O0,
      e,
      void 0,
      void 0
    );
  };
  function O0(e, t) {
    return e.tag === 6 || (e = H(e), t.observe(e)), !1;
  }
  Qt.prototype.unobserveUsing = function(e) {
    var t = this._observers;
    if (t !== null && t.has(e)) {
      t.delete(e), v(
        this._fragmentFiber.child,
        !1,
        z0,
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
  function z0(e, t) {
    return e.tag === 6 || (e = H(e), t.unobserve(e)), !1;
  }
  var vn = [], go = !1;
  function N0(e, t, n) {
    vn.push({
      fragmentInstance: e,
      observer: t,
      instance: n
    }), go || (go = !0, H0(function() {
      go = !1;
      var a = vn;
      vn = [];
      for (var l = 0; l < a.length; l++) {
        var s = a[l];
        s.observer.unobserve(s.instance);
      }
    }));
  }
  Qt.prototype.getClientRects = function() {
    var e = [];
    return v(
      this._fragmentFiber.child,
      !1,
      C0,
      e,
      void 0,
      void 0
    ), e;
  };
  function C0(e, t) {
    if (e.tag === 6) {
      e = e.stateNode;
      var n = e.ownerDocument.createRange();
      n.selectNodeContents(e), t.push.apply(t, n.getClientRects());
    } else
      e = H(e), t.push.apply(t, e.getClientRects());
    return !1;
  }
  Qt.prototype.getRootNode = function(e) {
    var t = T(
      this._fragmentFiber
    );
    return t === null ? this : H(t).getRootNode(e);
  }, Qt.prototype.compareDocumentPosition = function(e) {
    var t = T(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var n = [];
    v(
      this._fragmentFiber.child,
      !1,
      mo,
      n,
      void 0,
      void 0
    );
    var a = H(t);
    if (n.length === 0) {
      if (n = a, z(this._fragmentFiber)) {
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
      return n === e ? l = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (n = O(t)[1], n === null ? l = Node.DOCUMENT_POSITION_PRECEDING : (e = H(n).compareDocumentPosition(
        e
      ), l = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), l |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = H(n[0]), l = H(n[n.length - 1]);
    var s = z(this._fragmentFiber) ? t.parentElement : a;
    if (s == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = s.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, s = s.compareDocumentPosition(l) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var f = t.compareDocumentPosition(e), h = l.compareDocumentPosition(e), y = f & Node.DOCUMENT_POSITION_CONTAINED_BY || h & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return h = a && s && f & Node.DOCUMENT_POSITION_FOLLOWING && h & Node.DOCUMENT_POSITION_PRECEDING, t = a && t === e || s && l === e || y || h ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && t === e || !s && l === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : f, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || D0(
      t,
      this._fragmentFiber,
      n[0],
      n[n.length - 1],
      e
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function D0(e, t, n, a, l) {
    var s = Ra(l);
    if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (n = !!s)
        e: {
          for (; s !== null; ) {
            if (s.tag === 7 && (s === t || s.alternate === t)) {
              n = !0;
              break e;
            }
            s = s.return;
          }
          n = !1;
        }
      return n;
    }
    if (e & Node.DOCUMENT_POSITION_CONTAINS) {
      if (s === null)
        return s = l.ownerDocument, l === s || l === s.documentElement || l === s.body;
      e: {
        for (s = t, t = T(t); s !== null; ) {
          if (!(s.tag !== 5 && s.tag !== 3 && s.tag !== 27 || s !== t && s.alternate !== t)) {
            s = !0;
            break e;
          }
          s = s.return;
        }
        s = !1;
      }
      return s;
    }
    return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!s) && !(t = s === n) && (t = ye(
      n,
      s,
      me
    ), t === null ? t = !1 : (v(
      t,
      !0,
      R,
      s,
      n
    ), s = Y, Y = null, t = s !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!s) && !(t = s === a) && (t = ye(
      a,
      s,
      me
    ), t === null ? t = !1 : (v(
      t,
      !0,
      le,
      s,
      a
    ), s = Y, ee = Y = null, t = s !== null)), t) : !1;
  }
  function Gm(e, t) {
    var n = e.ownerDocument.createRange();
    n.selectNodeContents(e), e = n.getBoundingClientRect(), window.scrollTo(
      window.scrollX + e.left,
      t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight
    );
  }
  Qt.prototype.scrollIntoView = function(e) {
    if (typeof e == "object") throw Error(r(566));
    var t = [];
    v(
      this._fragmentFiber.child,
      !1,
      mo,
      t,
      void 0,
      void 0
    );
    var n = e !== !1;
    if (t.length === 0) {
      var a = O(
        this._fragmentFiber
      );
      if (a = n ? a[1] || a[0] || T(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        e = H(a), Gm(e, n);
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
      l.tag === 6 ? (l = H(l), Gm(l, n)) : H(l).scrollIntoView(e), a += n ? -1 : 1;
    }
  };
  function R0(e, t) {
    return e = H(e), Qm(e, t), !1;
  }
  function Qm(e, t) {
    e.reactFragments == null && (e.reactFragments = /* @__PURE__ */ new Set()), e.reactFragments.add(t);
  }
  function Km(e, t) {
    var n = t._eventListeners;
    if (n !== null)
      for (var a = 0; a < n.length; a++) {
        var l = n[a];
        e.addEventListener(
          l.type,
          l.attachedListener,
          Vi(l.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(s) {
      for (var f = 0, h = 0; h < vn.length; h++) {
        var y = vn[h];
        (y.fragmentInstance !== t || y.observer !== s || y.instance !== e) && (vn[f++] = y);
      }
      vn.length = f, s.observe(e);
    }), Qm(e, t));
  }
  function j0(e, t) {
    var n = t._eventListeners;
    if (n !== null)
      for (var a = 0; a < n.length; a++) {
        var l = n[a];
        e.removeEventListener(
          l.type,
          l.attachedListener,
          Vi(l.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(s) {
      typeof s.rootMargin == "string" ? N0(
        t,
        s,
        e
      ) : s.unobserve(e);
    }), e.reactFragments != null && e.reactFragments.delete(t));
  }
  function vo(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var n = t;
      switch (t = t.nextSibling, n.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          vo(n), hs(n);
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
  function U0(e, t, n, a) {
    for (; e.nodeType === 1; ) {
      var l = n;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!a && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (a) {
        if (!e[ll])
          switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (s = e.getAttribute("rel"), s === "stylesheet" && e.hasAttribute("data-precedence"))
                break;
              if (s !== l.rel || e.getAttribute("href") !== (l.href == null || l.href === "" ? null : l.href) || e.getAttribute("crossorigin") !== (l.crossOrigin == null ? null : l.crossOrigin) || e.getAttribute("title") !== (l.title == null ? null : l.title))
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (s = e.getAttribute("src"), (s !== (l.src == null ? null : l.src) || e.getAttribute("type") !== (l.type == null ? null : l.type) || e.getAttribute("crossorigin") !== (l.crossOrigin == null ? null : l.crossOrigin)) && s && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var s = l.name == null ? null : "" + l.name;
        if (l.type === "hidden" && e.getAttribute("name") === s)
          return e;
      } else return e;
      if (e = an(e.nextSibling), e === null) break;
    }
    return null;
  }
  function w0(e, t, n) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = an(e.nextSibling), e === null)) return null;
    return e;
  }
  function Jm(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = an(e.nextSibling), e === null)) return null;
    return e;
  }
  function yo(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function po(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function q0(e, t) {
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
  function an(e) {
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
  var bo = null;
  function $m(e) {
    e = e.nextSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var n = e.data;
        if (n === "/$" || n === "/&") {
          if (t === 0)
            return an(e.nextSibling);
          t--;
        } else
          n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function Fm(e) {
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
  function I0(e, t) {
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
  function H0(e) {
    qm(function() {
      qm(function(t) {
        return e(t);
      });
    });
  }
  function Wm(e, t, n) {
    switch (t = Yl(n), e) {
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
  function Pm(e, t, n) {
    for (var a in n) {
      var l = n[a];
      n.hasOwnProperty(a) && l != null && Ze(e, t, a, null, m0, l);
    }
    n.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === pn && (e.onclick = null), hs(e);
  }
  function _o(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    hs(e);
  }
  var ln = /* @__PURE__ */ new Map(), eg = /* @__PURE__ */ new Set();
  function Zl(e) {
    if (typeof e.getRootNode == "function") {
      var t = e.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  var Gn = ce.d;
  ce.d = {
    f: B0,
    r: Y0,
    D: Z0,
    C: V0,
    L: X0,
    m: L0,
    X: Q0,
    S: G0,
    M: K0
  };
  function B0() {
    var e = Gn.f(), t = vu();
    return e || t;
  }
  function Y0(e) {
    var t = ci(e);
    t !== null && t.tag === 5 && t.type === "form" ? nh(t) : Gn.r(e);
  }
  var Xi = typeof document > "u" ? null : document;
  function tg(e, t, n) {
    var a = Xi;
    if (a && typeof t == "string" && t) {
      var l = $t(t);
      l = 'link[rel="' + e + '"][href="' + l + '"]', typeof n == "string" && (l += '[crossorigin="' + n + '"]'), eg.has(l) || (eg.add(l), e = { rel: e, crossOrigin: n, href: t }, a.querySelector(l) === null && (t = a.createElement("link"), yt(t, "link", e), ct(t), a.head.appendChild(t)));
    }
  }
  function Z0(e) {
    Gn.D(e), tg("dns-prefetch", e, null);
  }
  function V0(e, t) {
    Gn.C(e, t), tg("preconnect", e, t);
  }
  function X0(e, t, n) {
    Gn.L(e, t, n);
    var a = Xi;
    if (a && e && t) {
      var l = 'link[rel="preload"][as="' + $t(t) + '"]';
      t === "image" && n && n.imageSrcSet ? (l += '[imagesrcset="' + $t(
        n.imageSrcSet
      ) + '"]', typeof n.imageSizes == "string" && (l += '[imagesizes="' + $t(
        n.imageSizes
      ) + '"]')) : l += '[href="' + $t(e) + '"]';
      var s = l;
      switch (t) {
        case "style":
          s = Li(e);
          break;
        case "script":
          s = Gi(e);
      }
      if (!(ln.has(s) || (e = G(
        {
          rel: "preload",
          href: t === "image" && n && n.imageSrcSet ? void 0 : e,
          as: t
        },
        n
      ), ln.set(s, e), a.querySelector(l) !== null || t === "style" && a.querySelector(Vl(s)) || t === "script" && a.querySelector(Xl(s))))) {
        var f = a.createElement("link");
        yt(f, "link", e), t === "style" && (f[ds] = !0, f.onload = f.onerror = function() {
          mf(f);
        }), ct(f), a.head.appendChild(f);
      }
    }
  }
  function L0(e, t) {
    Gn.m(e, t);
    var n = Xi;
    if (n && e) {
      var a = t && typeof t.as == "string" ? t.as : "script", l = 'link[rel="modulepreload"][as="' + $t(a) + '"][href="' + $t(e) + '"]', s = l;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          s = Gi(e);
      }
      if (!ln.has(s) && (e = G({ rel: "modulepreload", href: e }, t), ln.set(s, e), n.querySelector(l) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (n.querySelector(Xl(s)))
              return;
        }
        a = n.createElement("link"), yt(a, "link", e), ct(a), n.head.appendChild(a);
      }
    }
  }
  function G0(e, t, n) {
    Gn.S(e, t, n);
    var a = Xi;
    if (a && e) {
      var l = ri(a).hoistableStyles, s = Li(e);
      t = t || "default";
      var f = l.get(s);
      if (!f) {
        var h = { loading: 0, preload: null };
        if (f = a.querySelector(
          Vl(s)
        ))
          h.loading = 5;
        else {
          e = G(
            { rel: "stylesheet", href: e, "data-precedence": t },
            n
          ), (n = ln.get(s)) && So(e, n);
          var y = f = a.createElement("link");
          ct(y), yt(y, "link", e), y._p = new Promise(function(E, D) {
            y.onload = E, y.onerror = D;
          }), y.addEventListener("load", function() {
            h.loading |= 1;
          }), y.addEventListener("error", function() {
            h.loading |= 2;
          }), h.loading |= 4, Tu(f, t, a);
        }
        f = {
          type: "stylesheet",
          instance: f,
          count: 1,
          state: h
        }, l.set(s, f);
      }
    }
  }
  function Q0(e, t) {
    Gn.X(e, t);
    var n = Xi;
    if (n && e) {
      var a = ri(n).hoistableScripts, l = Gi(e), s = a.get(l);
      s || (s = n.querySelector(Xl(l)), s || (e = G({ src: e, async: !0 }, t), (t = ln.get(l)) && xo(e, t), s = n.createElement("script"), ct(s), yt(s, "link", e), n.head.appendChild(s)), s = {
        type: "script",
        instance: s,
        count: 1,
        state: null
      }, a.set(l, s));
    }
  }
  function K0(e, t) {
    Gn.M(e, t);
    var n = Xi;
    if (n && e) {
      var a = ri(n).hoistableScripts, l = Gi(e), s = a.get(l);
      s || (s = n.querySelector(Xl(l)), s || (e = G({ src: e, async: !0, type: "module" }, t), (t = ln.get(l)) && xo(e, t), s = n.createElement("script"), ct(s), yt(s, "link", e), n.head.appendChild(s)), s = {
        type: "script",
        instance: s,
        count: 1,
        state: null
      }, a.set(l, s));
    }
  }
  function ng(e, t, n, a) {
    var l = (l = on.current) ? Zl(l) : null;
    if (!l) throw Error(r(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof n.precedence == "string" && typeof n.href == "string" ? (n = Li(n.href), t = ri(
          l
        ).hoistableStyles, a = t.get(n), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(n, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
          e = Li(n.href);
          var s = ri(
            l
          ).hoistableStyles, f = s.get(e);
          if (f || (l = l.ownerDocument || l, f = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, s.set(e, f), (s = l.querySelector(
            Vl(e)
          )) ? s._p || (f.instance = s, f.state.loading = 5) : (s = ln.get(e), s || (s = {
            rel: "preload",
            as: "style",
            href: n.href,
            crossOrigin: n.crossOrigin,
            integrity: n.integrity,
            media: n.media,
            hrefLang: n.hrefLang,
            referrerPolicy: n.referrerPolicy
          }, ln.set(e, s)), J0(
            l,
            e,
            s,
            f.state
          ))), t && a === null)
            throw Error(r(528, ""));
          return f;
        }
        if (t && a !== null)
          throw Error(r(529, ""));
        return null;
      case "script":
        return t = n.async, n = n.src, typeof n == "string" && t && typeof t != "function" && typeof t != "symbol" ? (n = Gi(n), t = ri(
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
  function Li(e) {
    return 'href="' + $t(e) + '"';
  }
  function Vl(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function ag(e) {
    return G({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function J0(e, t, n, a) {
    if (t = e.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[ds] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      t = e.createElement("link"), t[ds] = !0, t.onload = t.onerror = mf.bind(null, t), yt(t, "link", n), ct(t), e.head.appendChild(t);
    a.preload = t, t.addEventListener("load", function() {
      return a.loading |= 1;
    }), t.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function Gi(e) {
    return '[src="' + $t(e) + '"]';
  }
  function Xl(e) {
    return "script[async]" + e;
  }
  function ig(e, t, n) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var a = e.querySelector(
            'style[data-href~="' + $t(n.href) + '"]'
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
          ), ct(a), yt(a, "style", l), Tu(a, n.precedence, e), t.instance = a;
        case "stylesheet":
          l = Li(n.href);
          var s = e.querySelector(
            Vl(l)
          );
          if (s)
            return t.state.loading |= 4, t.instance = s, ct(s), s;
          a = ag(n), (l = ln.get(l)) && So(a, l), s = (e.ownerDocument || e).createElement("link"), ct(s);
          var f = s;
          return f._p = new Promise(function(h, y) {
            f.onload = h, f.onerror = y;
          }), yt(s, "link", a), t.state.loading |= 4, Tu(s, n.precedence, e), t.instance = s;
        case "script":
          return s = Gi(n.src), (l = e.querySelector(
            Xl(s)
          )) ? (t.instance = l, ct(l), l) : (a = n, (l = ln.get(s)) && (a = G({}, n), xo(a, l)), e = e.ownerDocument || e, l = e.createElement("script"), ct(l), yt(l, "link", a), e.head.appendChild(l), t.instance = l);
        case "void":
          return null;
        default:
          throw Error(r(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (a = t.instance, t.state.loading |= 4, Tu(a, n.precedence, e));
    return t.instance;
  }
  function Tu(e, t, n) {
    for (var a = n.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), l = a.length ? a[a.length - 1] : null, s = l, f = 0; f < a.length; f++) {
      var h = a[f];
      if (h.dataset.precedence === t) s = h;
      else if (s !== l) break;
    }
    s ? s.parentNode.insertBefore(e, s.nextSibling) : (t = n.nodeType === 9 ? n.head : n, t.insertBefore(e, t.firstChild));
  }
  function So(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function xo(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var Au = null;
  function lg(e, t, n) {
    if (Au === null) {
      var a = /* @__PURE__ */ new Map(), l = Au = /* @__PURE__ */ new Map();
      l.set(n, a);
    } else
      l = Au, a = l.get(n), a || (a = /* @__PURE__ */ new Map(), l.set(n, a));
    if (a.has(e)) return a;
    for (a.set(e, null), n = n.getElementsByTagName(e), l = 0; l < n.length; l++) {
      var s = n[l];
      if (!(s[ll] || s[dt] || e === "link" && s.getAttribute("rel") === "stylesheet") && s.namespaceURI !== "http://www.w3.org/2000/svg") {
        var f = s.getAttribute(t) || "";
        f = e + f;
        var h = a.get(f);
        h ? h.push(s) : a.set(f, [s]);
      }
    }
    return a;
  }
  function To(e, t, n) {
    e = e.ownerDocument || e, e.head.insertBefore(
      n,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function $0(e, t, n) {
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
  function sg(e, t) {
    return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function ug(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function cg(e) {
    return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function rg(e, t) {
    typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += cg(t), e.suspenseyImages.push(t)), e = P0.bind(e), t.decode().then(e, e));
  }
  function F0(e, t, n, a) {
    if (n.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (n.state.loading & 4) === 0) {
      if (n.instance === null) {
        var l = Li(a.href), s = t.querySelector(
          Vl(l)
        );
        if (s) {
          t = s._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = Ll.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = s, ct(s);
          return;
        }
        s = t.ownerDocument || t, a = ag(a), (l = ln.get(l)) && So(a, l), s = s.createElement("link"), ct(s);
        var f = s;
        f._p = new Promise(function(h, y) {
          f.onload = h, f.onerror = y;
        }), yt(s, "link", a), n.instance = s;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && (n.state.loading & 3) === 0 && (e.count++, n = Ll.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
    }
  }
  var Eu = 0;
  function W0(e, t) {
    return e.stylesheets && e.count === 0 && ku(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
      var a = setTimeout(function() {
        if (e.stylesheets && ku(e, e.stylesheets), e.unsuspend) {
          var s = e.unsuspend;
          e.unsuspend = null, s();
        }
      }, 6e4 + t);
      0 < e.imgBytes && Eu === 0 && (Eu = 62500 * v0());
      var l = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && ku(e, e.stylesheets), e.unsuspend)) {
            var s = e.unsuspend;
            e.unsuspend = null, s();
          }
        },
        (e.imgBytes > Eu ? 50 : 800) + t
      );
      return e.unsuspend = n, function() {
        e.unsuspend = null, clearTimeout(a), clearTimeout(l);
      };
    } : null;
  }
  function og(e) {
    if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
      if (e.stylesheets) ku(e, e.stylesheets);
      else if (e.unsuspend) {
        var t = e.unsuspend;
        e.unsuspend = null, t();
      }
    }
  }
  function Ll() {
    this.count--, og(this);
  }
  function P0() {
    this.imgCount--, og(this);
  }
  var Mu = null;
  function ku(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, Mu = /* @__PURE__ */ new Map(), t.forEach(ep, e), Mu = null, Ll.call(e));
  }
  function ep(e, t) {
    if (!(t.state.loading & 4)) {
      var n = Mu.get(e);
      if (n) var a = n.get(null);
      else {
        n = /* @__PURE__ */ new Map(), Mu.set(e, n);
        for (var l = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), s = 0; s < l.length; s++) {
          var f = l[s];
          (f.nodeName === "LINK" || f.getAttribute("media") !== "not all") && (n.set(f.dataset.precedence, f), a = f);
        }
        a && n.set(null, a);
      }
      l = t.instance, f = l.getAttribute("data-precedence"), s = n.get(f) || a, s === a && n.set(null, l), n.set(f, l), this.count++, a = Ll.bind(this), l.addEventListener("load", a), l.addEventListener("error", a), s ? s.parentNode.insertBefore(l, s.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(l, e.firstChild)), t.state.loading |= 4;
    }
  }
  var Qi = {
    $$typeof: Ce,
    Provider: null,
    Consumer: null,
    _currentValue: cn,
    _currentValue2: cn,
    _threadCount: 0
  };
  function tp(e, t, n, a, l, s, f, h, y) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = nc(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = nc(0), this.hiddenUpdates = nc(null), this.identifierPrefix = a, this.onUncaughtError = l, this.onCaughtError = s, this.onRecoverableError = f, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = y, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function fg(e, t, n, a, l, s, f, h, y, E, D, w) {
    return e = new tp(
      e,
      t,
      n,
      f,
      y,
      E,
      D,
      w,
      h
    ), t = 1, s === !0 && (t |= 24), s = zt(3, null, null, t), e.current = s, s.stateNode = e, t = qc(), t.refCount++, e.pooledCache = t, t.refCount++, s.memoizedState = {
      element: a,
      isDehydrated: n,
      cache: t
    }, Yc(s), e;
  }
  function dg(e) {
    return e ? (e = bi, e) : bi;
  }
  function hg(e, t, n, a, l, s) {
    l = dg(l), a.context === null ? a.context = l : a.pendingContext = l, a = oa(t), a.payload = { element: n }, s = s === void 0 ? null : s, s !== null && (a.callback = s), n = fa(e, a, t), n !== null && (Rt(n, e, t), xl(n, e, t));
  }
  function mg(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function Ao(e, t) {
    mg(e, t), (e = e.alternate) && mg(e, t);
  }
  function gg(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = qa(e, 67108864);
      t !== null && Rt(t, e, 67108864), Ao(e, 67108864);
    }
  }
  function vg(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Gt();
      t = ac(t);
      var n = qa(e, t);
      n !== null && Rt(n, e, t), Ao(e, t);
    }
  }
  var Ki = !0;
  function np(e, t, n, a) {
    var l = P.T;
    P.T = null;
    var s = ce.p;
    try {
      ce.p = 2, Eo(e, t, n, a);
    } finally {
      ce.p = s, P.T = l;
    }
  }
  function ap(e, t, n, a) {
    var l = P.T;
    P.T = null;
    var s = ce.p;
    try {
      ce.p = 8, Eo(e, t, n, a);
    } finally {
      ce.p = s, P.T = l;
    }
  }
  function Eo(e, t, n, a) {
    if (Ki) {
      var l = Mo(a);
      if (l === null)
        lo(
          e,
          t,
          a,
          Ou,
          n
        ), pg(e, a);
      else if (lp(
        l,
        e,
        t,
        n,
        a
      ))
        a.stopPropagation();
      else if (pg(e, a), t & 4 && -1 < ip.indexOf(e)) {
        for (; l !== null; ) {
          var s = ci(l);
          if (s !== null)
            switch (s.tag) {
              case 3:
                if (s = s.stateNode, s.current.memoizedState.isDehydrated) {
                  var f = Da(s.pendingLanes);
                  if (f !== 0) {
                    var h = s;
                    for (h.pendingLanes |= 2, h.entangledLanes |= 2; f; ) {
                      var y = 1 << 31 - Ht(f);
                      h.entanglements[1] |= y, f &= ~y;
                    }
                    On(s), (we & 6) === 0 && (hu = qt() + 500, Il(0));
                  }
                }
                break;
              case 31:
              case 13:
                h = qa(s, 2), h !== null && Rt(h, s, 2), vu(), Ao(s, 2);
            }
          if (s = Mo(a), s === null && lo(
            e,
            t,
            a,
            Ou,
            n
          ), s === l) break;
          l = s;
        }
        l !== null && a.stopPropagation();
      } else
        lo(
          e,
          t,
          a,
          null,
          n
        );
    }
  }
  function Mo(e) {
    return e = oc(e), ko(e);
  }
  var Ou = null;
  function ko(e) {
    if (Ou = null, e = Ra(e), e !== null) {
      var t = d(e);
      if (t === null) e = null;
      else {
        var n = t.tag;
        if (n === 13) {
          if (e = m(t), e !== null) return e;
          e = null;
        } else if (n === 31) {
          if (e = g(t), e !== null) return e;
          e = null;
        } else if (n === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          e = null;
        } else t !== e && (e = null);
      }
    }
    return Ou = e, null;
  }
  function yg(e) {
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
        switch (vv()) {
          case tf:
            return 2;
          case nf:
            return 8;
          case us:
          case yv:
            return 32;
          case af:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Oo = !1, Ta = null, Aa = null, Ea = null, Gl = /* @__PURE__ */ new Map(), Ql = /* @__PURE__ */ new Map(), Ma = [], ip = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function pg(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        Ta = null;
        break;
      case "dragenter":
      case "dragleave":
        Aa = null;
        break;
      case "mouseover":
      case "mouseout":
        Ea = null;
        break;
      case "pointerover":
      case "pointerout":
        Gl.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Ql.delete(t.pointerId);
    }
  }
  function Kl(e, t, n, a, l, s) {
    return e === null || e.nativeEvent !== s ? (e = {
      blockedOn: t,
      domEventName: n,
      eventSystemFlags: a,
      nativeEvent: s,
      targetContainers: [l]
    }, t !== null && (t = ci(t), t !== null && gg(t)), e) : (e.eventSystemFlags |= a, t = e.targetContainers, l !== null && t.indexOf(l) === -1 && t.push(l), e);
  }
  function lp(e, t, n, a, l) {
    switch (t) {
      case "focusin":
        return Ta = Kl(
          Ta,
          e,
          t,
          n,
          a,
          l
        ), !0;
      case "dragenter":
        return Aa = Kl(
          Aa,
          e,
          t,
          n,
          a,
          l
        ), !0;
      case "mouseover":
        return Ea = Kl(
          Ea,
          e,
          t,
          n,
          a,
          l
        ), !0;
      case "pointerover":
        var s = l.pointerId;
        return Gl.set(
          s,
          Kl(
            Gl.get(s) || null,
            e,
            t,
            n,
            a,
            l
          )
        ), !0;
      case "gotpointercapture":
        return s = l.pointerId, Ql.set(
          s,
          Kl(
            Ql.get(s) || null,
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
  function bg(e) {
    var t = Ra(e.target);
    if (t !== null) {
      var n = d(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = m(n), t !== null) {
            e.blockedOn = t, ff(e.priority, function() {
              vg(n);
            });
            return;
          }
        } else if (t === 31) {
          if (t = g(n), t !== null) {
            e.blockedOn = t, ff(e.priority, function() {
              vg(n);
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
  function zu(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = Mo(e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var a = new n.constructor(
          n.type,
          n
        );
        rc = a, n.target.dispatchEvent(a), rc = null;
      } else
        return t = ci(n), t !== null && gg(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function _g(e, t, n) {
    zu(e) && n.delete(t);
  }
  function sp() {
    Oo = !1, Ta !== null && zu(Ta) && (Ta = null), Aa !== null && zu(Aa) && (Aa = null), Ea !== null && zu(Ea) && (Ea = null), Gl.forEach(_g), Ql.forEach(_g);
  }
  function Nu(e, t) {
    e.blockedOn === t && (e.blockedOn = null, Oo || (Oo = !0, u.unstable_scheduleCallback(
      u.unstable_NormalPriority,
      sp
    )));
  }
  var Cu = null;
  function Sg(e) {
    Cu !== e && (Cu = e, u.unstable_scheduleCallback(
      u.unstable_NormalPriority,
      function() {
        Cu === e && (Cu = null);
        for (var t = 0; t < e.length; t += 3) {
          var n = e[t], a = e[t + 1], l = e[t + 2];
          if (typeof a != "function") {
            if (ko(a || n) === null)
              continue;
            break;
          }
          var s = ci(n);
          s !== null && (e.splice(t, 3), t -= 3, cr(
            s,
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
  function Ji(e) {
    function t(y) {
      return Nu(y, e);
    }
    Ta !== null && Nu(Ta, e), Aa !== null && Nu(Aa, e), Ea !== null && Nu(Ea, e), Gl.forEach(t), Ql.forEach(t);
    for (var n = 0; n < Ma.length; n++) {
      var a = Ma[n];
      a.blockedOn === e && (a.blockedOn = null);
    }
    for (; 0 < Ma.length && (n = Ma[0], n.blockedOn === null); )
      bg(n), n.blockedOn === null && Ma.shift();
    if (n = (e.ownerDocument || e).$$reactFormReplay, n != null)
      for (a = 0; a < n.length; a += 3) {
        var l = n[a], s = n[a + 1], f = l[Ot] || null;
        if (typeof s == "function")
          f || Sg(n);
        else if (f) {
          var h = null;
          if (s && s.hasAttribute("formAction")) {
            if (l = s, f = s[Ot] || null)
              h = f.formAction;
            else if (ko(l) !== null) continue;
          } else h = f.action;
          typeof h == "function" ? n[a + 1] = h : (n.splice(a, 3), a -= 3), Sg(n);
        }
      }
  }
  function xg() {
    function e(s) {
      s.canIntercept && s.info === "react-transition" && s.intercept({
        handler: function() {
          return new Promise(function(f) {
            return l = f;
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
        var s = navigation.currentEntry;
        s && s.url != null && navigation.navigate(s.url, {
          state: s.getState(),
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
  function zo(e) {
    this._internalRoot = e;
  }
  Du.prototype.render = zo.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(r(409));
    var n = t.current, a = Gt();
    hg(n, a, e, t, null, null);
  }, Du.prototype.unmount = zo.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      hg(e.current, 2, null, e, null, null), vu(), t[ui] = null;
    }
  };
  function Du(e) {
    this._internalRoot = e;
  }
  Du.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = of();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < Ma.length && t !== 0 && t < Ma[n].priority; n++) ;
      Ma.splice(n, 0, e), n === 0 && bg(e);
    }
  };
  var Tg = i.version;
  if (Tg !== "19.3.1")
    throw Error(
      r(
        527,
        Tg,
        "19.3.1"
      )
    );
  ce.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(r(188)) : (e = Object.keys(e).join(","), Error(r(268, e)));
    return e = p(t), e = e !== null ? k(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var up = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: P,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Ru = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Ru.isDisabled && Ru.supportsFiber)
      try {
        nl = Ru.inject(
          up
        ), It = Ru;
      } catch {
      }
  }
  return $l.createRoot = function(e, t) {
    if (!o(e)) throw Error(r(299));
    var n = !1, a = "", l = dh, s = hh, f = mh;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (a = t.identifierPrefix), t.onUncaughtError !== void 0 && (l = t.onUncaughtError), t.onCaughtError !== void 0 && (s = t.onCaughtError), t.onRecoverableError !== void 0 && (f = t.onRecoverableError)), t = fg(
      e,
      1,
      !1,
      null,
      null,
      n,
      a,
      null,
      l,
      s,
      f,
      xg
    ), e[ui] = t.current, io(e), new zo(t);
  }, $l.hydrateRoot = function(e, t, n) {
    if (!o(e)) throw Error(r(299));
    var a = !1, l = "", s = dh, f = hh, h = mh, y = null;
    return n != null && (n.unstable_strictMode === !0 && (a = !0), n.identifierPrefix !== void 0 && (l = n.identifierPrefix), n.onUncaughtError !== void 0 && (s = n.onUncaughtError), n.onCaughtError !== void 0 && (f = n.onCaughtError), n.onRecoverableError !== void 0 && (h = n.onRecoverableError), n.formState !== void 0 && (y = n.formState)), t = fg(
      e,
      1,
      !0,
      t,
      n ?? null,
      a,
      l,
      y,
      s,
      f,
      h,
      xg
    ), t.context = dg(null), n = t.current, a = Gt(), a = ac(a), l = oa(a), l.callback = null, fa(n, l, a), n = a, t.current.lanes = n, il(t, n), On(t), e[ui] = t.current, io(e), new Du(t);
  }, $l.version = "19.3.1", $l;
}
var Rg;
function pp() {
  if (Rg) return Co.exports;
  Rg = 1;
  function u() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(u);
      } catch (i) {
        console.error(i);
      }
  }
  return u(), Co.exports = yp(), Co.exports;
}
var bp = pp();
const Wl = 1;
var Re;
(function(u) {
  u.assertEqual = (o) => {
  };
  function i(o) {
  }
  u.assertIs = i;
  function c(o) {
    throw new Error();
  }
  u.assertNever = c, u.arrayToEnum = (o) => {
    const d = {};
    for (const m of o)
      d[m] = m;
    return d;
  }, u.getValidEnumValues = (o) => {
    const d = u.objectKeys(o).filter((g) => typeof o[o[g]] != "number"), m = {};
    for (const g of d)
      m[g] = o[g];
    return u.objectValues(m);
  }, u.objectValues = (o) => u.objectKeys(o).map(function(d) {
    return o[d];
  }), u.objectKeys = typeof Object.keys == "function" ? (o) => Object.keys(o) : (o) => {
    const d = [];
    for (const m in o)
      Object.prototype.hasOwnProperty.call(o, m) && d.push(m);
    return d;
  }, u.find = (o, d) => {
    for (const m of o)
      if (d(m))
        return m;
  }, u.isInteger = typeof Number.isInteger == "function" ? (o) => Number.isInteger(o) : (o) => typeof o == "number" && Number.isFinite(o) && Math.floor(o) === o;
  function r(o, d = " | ") {
    return o.map((m) => typeof m == "string" ? \`'\${m}'\` : m).join(d);
  }
  u.joinValues = r, u.jsonStringifyReplacer = (o, d) => typeof d == "bigint" ? d.toString() : d;
})(Re || (Re = {}));
var jg;
(function(u) {
  u.mergeShapes = (i, c) => ({
    ...i,
    ...c
    // second overwrites first
  });
})(jg || (jg = {}));
const J = Re.arrayToEnum([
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
]), Oa = (u) => {
  switch (typeof u) {
    case "undefined":
      return J.undefined;
    case "string":
      return J.string;
    case "number":
      return Number.isNaN(u) ? J.nan : J.number;
    case "boolean":
      return J.boolean;
    case "function":
      return J.function;
    case "bigint":
      return J.bigint;
    case "symbol":
      return J.symbol;
    case "object":
      return Array.isArray(u) ? J.array : u === null ? J.null : u.then && typeof u.then == "function" && u.catch && typeof u.catch == "function" ? J.promise : typeof Map < "u" && u instanceof Map ? J.map : typeof Set < "u" && u instanceof Set ? J.set : typeof Date < "u" && u instanceof Date ? J.date : J.object;
    default:
      return J.unknown;
  }
}, Z = Re.arrayToEnum([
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
class Wn extends Error {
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
    const c = i || function(d) {
      return d.message;
    }, r = { _errors: [] }, o = (d) => {
      for (const m of d.issues)
        if (m.code === "invalid_union")
          m.unionErrors.map(o);
        else if (m.code === "invalid_return_type")
          o(m.returnTypeError);
        else if (m.code === "invalid_arguments")
          o(m.argumentsError);
        else if (m.path.length === 0)
          r._errors.push(c(m));
        else {
          let g = r, b = 0;
          for (; b < m.path.length; ) {
            const p = m.path[b];
            b === m.path.length - 1 ? (g[p] = g[p] || { _errors: [] }, g[p]._errors.push(c(m))) : g[p] = g[p] || { _errors: [] }, g = g[p], b++;
          }
        }
    };
    return o(this), r;
  }
  static assert(i) {
    if (!(i instanceof Wn))
      throw new Error(\`Not a ZodError: \${i}\`);
  }
  toString() {
    return this.message;
  }
  get message() {
    return JSON.stringify(this.issues, Re.jsonStringifyReplacer, 2);
  }
  get isEmpty() {
    return this.issues.length === 0;
  }
  flatten(i = (c) => c.message) {
    const c = {}, r = [];
    for (const o of this.issues)
      if (o.path.length > 0) {
        const d = o.path[0];
        c[d] = c[d] || [], c[d].push(i(o));
      } else
        r.push(i(o));
    return { formErrors: r, fieldErrors: c };
  }
  get formErrors() {
    return this.flatten();
  }
}
Wn.create = (u) => new Wn(u);
const Ho = (u, i) => {
  let c;
  switch (u.code) {
    case Z.invalid_type:
      u.received === J.undefined ? c = "Required" : c = \`Expected \${u.expected}, received \${u.received}\`;
      break;
    case Z.invalid_literal:
      c = \`Invalid literal value, expected \${JSON.stringify(u.expected, Re.jsonStringifyReplacer)}\`;
      break;
    case Z.unrecognized_keys:
      c = \`Unrecognized key(s) in object: \${Re.joinValues(u.keys, ", ")}\`;
      break;
    case Z.invalid_union:
      c = "Invalid input";
      break;
    case Z.invalid_union_discriminator:
      c = \`Invalid discriminator value. Expected \${Re.joinValues(u.options)}\`;
      break;
    case Z.invalid_enum_value:
      c = \`Invalid enum value. Expected \${Re.joinValues(u.options)}, received '\${u.received}'\`;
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
      typeof u.validation == "object" ? "includes" in u.validation ? (c = \`Invalid input: must include "\${u.validation.includes}"\`, typeof u.validation.position == "number" && (c = \`\${c} at one or more positions greater than or equal to \${u.validation.position}\`)) : "startsWith" in u.validation ? c = \`Invalid input: must start with "\${u.validation.startsWith}"\` : "endsWith" in u.validation ? c = \`Invalid input: must end with "\${u.validation.endsWith}"\` : Re.assertNever(u.validation) : u.validation !== "regex" ? c = \`Invalid \${u.validation}\` : c = "Invalid";
      break;
    case Z.too_small:
      u.type === "array" ? c = \`Array must contain \${u.exact ? "exactly" : u.inclusive ? "at least" : "more than"} \${u.minimum} element(s)\` : u.type === "string" ? c = \`String must contain \${u.exact ? "exactly" : u.inclusive ? "at least" : "over"} \${u.minimum} character(s)\` : u.type === "number" ? c = \`Number must be \${u.exact ? "exactly equal to " : u.inclusive ? "greater than or equal to " : "greater than "}\${u.minimum}\` : u.type === "bigint" ? c = \`Number must be \${u.exact ? "exactly equal to " : u.inclusive ? "greater than or equal to " : "greater than "}\${u.minimum}\` : u.type === "date" ? c = \`Date must be \${u.exact ? "exactly equal to " : u.inclusive ? "greater than or equal to " : "greater than "}\${new Date(Number(u.minimum))}\` : c = "Invalid input";
      break;
    case Z.too_big:
      u.type === "array" ? c = \`Array must contain \${u.exact ? "exactly" : u.inclusive ? "at most" : "less than"} \${u.maximum} element(s)\` : u.type === "string" ? c = \`String must contain \${u.exact ? "exactly" : u.inclusive ? "at most" : "under"} \${u.maximum} character(s)\` : u.type === "number" ? c = \`Number must be \${u.exact ? "exactly" : u.inclusive ? "less than or equal to" : "less than"} \${u.maximum}\` : u.type === "bigint" ? c = \`BigInt must be \${u.exact ? "exactly" : u.inclusive ? "less than or equal to" : "less than"} \${u.maximum}\` : u.type === "date" ? c = \`Date must be \${u.exact ? "exactly" : u.inclusive ? "smaller than or equal to" : "smaller than"} \${new Date(Number(u.maximum))}\` : c = "Invalid input";
      break;
    case Z.custom:
      c = "Invalid input";
      break;
    case Z.invalid_intersection_types:
      c = "Intersection results could not be merged";
      break;
    case Z.not_multiple_of:
      c = \`Number must be a multiple of \${u.multipleOf}\`;
      break;
    case Z.not_finite:
      c = "Number must be finite";
      break;
    default:
      c = i.defaultError, Re.assertNever(u);
  }
  return { message: c };
};
let _p = Ho;
function Sp() {
  return _p;
}
const xp = (u) => {
  const { data: i, path: c, errorMaps: r, issueData: o } = u, d = [...c, ...o.path || []], m = {
    ...o,
    path: d
  };
  if (o.message !== void 0)
    return {
      ...o,
      path: d,
      message: o.message
    };
  let g = "";
  const b = r.filter((p) => !!p).slice().reverse();
  for (const p of b)
    g = p(m, { data: i, defaultError: g }).message;
  return {
    ...o,
    path: d,
    message: g
  };
};
function L(u, i) {
  const c = Sp(), r = xp({
    issueData: i,
    data: u.data,
    path: u.path,
    errorMaps: [
      u.common.contextualErrorMap,
      // contextual error map is first priority
      u.schemaErrorMap,
      // then schema-bound map if available
      c,
      // then global override map
      c === Ho ? void 0 : Ho
      // then global default map
    ].filter((o) => !!o)
  });
  u.common.issues.push(r);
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
      const d = await o.key, m = await o.value;
      r.push({
        key: d,
        value: m
      });
    }
    return Mt.mergeObjectSync(i, r);
  }
  static mergeObjectSync(i, c) {
    const r = {};
    for (const o of c) {
      const { key: d, value: m } = o;
      if (d.status === "aborted" || m.status === "aborted")
        return re;
      d.status === "dirty" && i.dirty(), m.status === "dirty" && i.dirty(), d.value !== "__proto__" && (typeof m.value < "u" || o.alwaysSet) && (r[d.value] = m.value);
    }
    return { status: i.value, value: r };
  }
}
const re = Object.freeze({
  status: "aborted"
}), Fl = (u) => ({ status: "dirty", value: u }), un = (u) => ({ status: "valid", value: u }), Ug = (u) => u.status === "aborted", wg = (u) => u.status === "dirty", Pi = (u) => u.status === "valid", qu = (u) => typeof Promise < "u" && u instanceof Promise;
var te;
(function(u) {
  u.errToObj = (i) => typeof i == "string" ? { message: i } : i || {}, u.toString = (i) => typeof i == "string" ? i : i?.message;
})(te || (te = {}));
class Cn {
  constructor(i, c, r, o) {
    this._cachedPath = [], this.parent = i, this.data = c, this._path = r, this._key = o;
  }
  get path() {
    return this._cachedPath.length || (Array.isArray(this._key) ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath;
  }
}
const qg = (u, i) => {
  if (Pi(i))
    return { success: !0, data: i.value };
  if (!u.common.issues.length)
    throw new Error("Validation failed but no issues detected.");
  return {
    success: !1,
    get error() {
      if (this._error)
        return this._error;
      const c = new Wn(u.common.issues);
      return this._error = c, this._error;
    }
  };
};
function ve(u) {
  if (!u)
    return {};
  const { errorMap: i, invalid_type_error: c, required_error: r, description: o } = u;
  if (i && (c || r))
    throw new Error(\`Can't use "invalid_type_error" or "required_error" in conjunction with custom error map.\`);
  return i ? { errorMap: i, description: o } : { errorMap: (m, g) => {
    const { message: b } = u;
    return m.code === "invalid_enum_value" ? { message: b ?? g.defaultError } : typeof g.data > "u" ? { message: b ?? r ?? g.defaultError } : m.code !== "invalid_type" ? { message: g.defaultError } : { message: b ?? c ?? g.defaultError };
  }, description: o };
}
class ke {
  get description() {
    return this._def.description;
  }
  _getType(i) {
    return Oa(i.data);
  }
  _getOrReturnCtx(i, c) {
    return c || {
      common: i.parent.common,
      data: i.data,
      parsedType: Oa(i.data),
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
        parsedType: Oa(i.data),
        schemaErrorMap: this._def.errorMap,
        path: i.path,
        parent: i.parent
      }
    };
  }
  _parseSync(i) {
    const c = this._parse(i);
    if (qu(c))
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
      parsedType: Oa(i)
    }, o = this._parseSync({ data: i, path: r.path, parent: r });
    return qg(r, o);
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
      parsedType: Oa(i)
    };
    if (!this["~standard"].async)
      try {
        const r = this._parseSync({ data: i, path: [], parent: c });
        return Pi(r) ? {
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
    return this._parseAsync({ data: i, path: [], parent: c }).then((r) => Pi(r) ? {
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
      parsedType: Oa(i)
    }, o = this._parse({ data: i, path: r.path, parent: r }), d = await (qu(o) ? o : Promise.resolve(o));
    return qg(r, d);
  }
  refine(i, c) {
    const r = (o) => typeof c == "string" || typeof c > "u" ? { message: c } : typeof c == "function" ? c(o) : c;
    return this._refinement((o, d) => {
      const m = i(o), g = () => d.addIssue({
        code: Z.custom,
        ...r(o)
      });
      return typeof Promise < "u" && m instanceof Promise ? m.then((b) => b ? !0 : (g(), !1)) : m ? !0 : (g(), !1);
    });
  }
  refinement(i, c) {
    return this._refinement((r, o) => i(r) ? !0 : (o.addIssue(typeof c == "function" ? c(r, o) : c), !1));
  }
  _refinement(i) {
    return new ii({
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
    return Fn.create(this, this._def);
  }
  nullable() {
    return li.create(this, this._def);
  }
  nullish() {
    return this.nullable().optional();
  }
  array() {
    return Nn.create(this);
  }
  promise() {
    return Vu.create(this, this._def);
  }
  or(i) {
    return Hu.create([this, i], this._def);
  }
  and(i) {
    return Bu.create(this, i, this._def);
  }
  transform(i) {
    return new ii({
      ...ve(this._def),
      schema: this,
      typeName: oe.ZodEffects,
      effect: { type: "transform", transform: i }
    });
  }
  default(i) {
    const c = typeof i == "function" ? i : () => i;
    return new Xu({
      ...ve(this._def),
      innerType: this,
      defaultValue: c,
      typeName: oe.ZodDefault
    });
  }
  brand() {
    return new sv({
      typeName: oe.ZodBranded,
      type: this,
      ...ve(this._def)
    });
  }
  catch(i) {
    const c = typeof i == "function" ? i : () => i;
    return new Lu({
      ...ve(this._def),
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
    return Wo.create(this, i);
  }
  readonly() {
    return Gu.create(this);
  }
  isOptional() {
    return this.safeParse(void 0).success;
  }
  isNullable() {
    return this.safeParse(null).success;
  }
}
const Tp = /^c[^\\s-]{8,}$/i, Ap = /^[0-9a-z]+$/, Ep = /^[0-9A-HJKMNP-TV-Z]{26}$/i, Mp = /^[0-9a-fA-F]{8}\\b-[0-9a-fA-F]{4}\\b-[0-9a-fA-F]{4}\\b-[0-9a-fA-F]{4}\\b-[0-9a-fA-F]{12}$/i, kp = /^[a-z0-9_-]{21}$/i, Op = /^[A-Za-z0-9-_]+\\.[A-Za-z0-9-_]+\\.[A-Za-z0-9-_]*$/, zp = /^[-+]?P(?!$)(?:(?:[-+]?\\d+Y)|(?:[-+]?\\d+[.,]\\d+Y$))?(?:(?:[-+]?\\d+M)|(?:[-+]?\\d+[.,]\\d+M$))?(?:(?:[-+]?\\d+W)|(?:[-+]?\\d+[.,]\\d+W$))?(?:(?:[-+]?\\d+D)|(?:[-+]?\\d+[.,]\\d+D$))?(?:T(?=[\\d+-])(?:(?:[-+]?\\d+H)|(?:[-+]?\\d+[.,]\\d+H$))?(?:(?:[-+]?\\d+M)|(?:[-+]?\\d+[.,]\\d+M$))?(?:[-+]?\\d+(?:[.,]\\d+)?S)?)??$/, Np = /^(?!\\.)(?!.*\\.\\.)([A-Z0-9_'+\\-\\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\\-]*\\.)+[A-Z]{2,}$/i, Cp = "^(\\\\p{Extended_Pictographic}|\\\\p{Emoji_Component})+$";
let wo;
const Dp = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/, Rp = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\/(3[0-2]|[12]?[0-9])$/, jp = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/, Up = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/, wp = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/, qp = /^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/, av = "((\\\\d\\\\d[2468][048]|\\\\d\\\\d[13579][26]|\\\\d\\\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\\\d|30)|(02)-(0[1-9]|1\\\\d|2[0-8])))", Ip = new RegExp(\`^\${av}$\`);
function iv(u) {
  let i = "[0-5]\\\\d";
  u.precision ? i = \`\${i}\\\\.\\\\d{\${u.precision}}\` : u.precision == null && (i = \`\${i}(\\\\.\\\\d+)?\`);
  const c = u.precision ? "+" : "?";
  return \`([01]\\\\d|2[0-3]):[0-5]\\\\d(:\${i})\${c}\`;
}
function Hp(u) {
  return new RegExp(\`^\${iv(u)}$\`);
}
function Bp(u) {
  let i = \`\${av}T\${iv(u)}\`;
  const c = [];
  return c.push(u.local ? "Z?" : "Z"), u.offset && c.push("([+-]\\\\d{2}:?\\\\d{2})"), i = \`\${i}(\${c.join("|")})\`, new RegExp(\`^\${i}$\`);
}
function Yp(u, i) {
  return !!((i === "v4" || !i) && Dp.test(u) || (i === "v6" || !i) && jp.test(u));
}
function Zp(u, i) {
  if (!Op.test(u))
    return !1;
  try {
    const [c] = u.split(".");
    if (!c)
      return !1;
    const r = c.replace(/-/g, "+").replace(/_/g, "/").padEnd(c.length + (4 - c.length % 4) % 4, "="), o = JSON.parse(atob(r));
    return !(typeof o != "object" || o === null || "typ" in o && o?.typ !== "JWT" || !o.alg || i && o.alg !== i);
  } catch {
    return !1;
  }
}
function Vp(u, i) {
  return !!((i === "v4" || !i) && Rp.test(u) || (i === "v6" || !i) && Up.test(u));
}
class $n extends ke {
  _parse(i) {
    if (this._def.coerce && (i.data = String(i.data)), this._getType(i) !== J.string) {
      const d = this._getOrReturnCtx(i);
      return L(d, {
        code: Z.invalid_type,
        expected: J.string,
        received: d.parsedType
      }), re;
    }
    const r = new Mt();
    let o;
    for (const d of this._def.checks)
      if (d.kind === "min")
        i.data.length < d.value && (o = this._getOrReturnCtx(i, o), L(o, {
          code: Z.too_small,
          minimum: d.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: d.message
        }), r.dirty());
      else if (d.kind === "max")
        i.data.length > d.value && (o = this._getOrReturnCtx(i, o), L(o, {
          code: Z.too_big,
          maximum: d.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: d.message
        }), r.dirty());
      else if (d.kind === "length") {
        const m = i.data.length > d.value, g = i.data.length < d.value;
        (m || g) && (o = this._getOrReturnCtx(i, o), m ? L(o, {
          code: Z.too_big,
          maximum: d.value,
          type: "string",
          inclusive: !0,
          exact: !0,
          message: d.message
        }) : g && L(o, {
          code: Z.too_small,
          minimum: d.value,
          type: "string",
          inclusive: !0,
          exact: !0,
          message: d.message
        }), r.dirty());
      } else if (d.kind === "email")
        Np.test(i.data) || (o = this._getOrReturnCtx(i, o), L(o, {
          validation: "email",
          code: Z.invalid_string,
          message: d.message
        }), r.dirty());
      else if (d.kind === "emoji")
        wo || (wo = new RegExp(Cp, "u")), wo.test(i.data) || (o = this._getOrReturnCtx(i, o), L(o, {
          validation: "emoji",
          code: Z.invalid_string,
          message: d.message
        }), r.dirty());
      else if (d.kind === "uuid")
        Mp.test(i.data) || (o = this._getOrReturnCtx(i, o), L(o, {
          validation: "uuid",
          code: Z.invalid_string,
          message: d.message
        }), r.dirty());
      else if (d.kind === "nanoid")
        kp.test(i.data) || (o = this._getOrReturnCtx(i, o), L(o, {
          validation: "nanoid",
          code: Z.invalid_string,
          message: d.message
        }), r.dirty());
      else if (d.kind === "cuid")
        Tp.test(i.data) || (o = this._getOrReturnCtx(i, o), L(o, {
          validation: "cuid",
          code: Z.invalid_string,
          message: d.message
        }), r.dirty());
      else if (d.kind === "cuid2")
        Ap.test(i.data) || (o = this._getOrReturnCtx(i, o), L(o, {
          validation: "cuid2",
          code: Z.invalid_string,
          message: d.message
        }), r.dirty());
      else if (d.kind === "ulid")
        Ep.test(i.data) || (o = this._getOrReturnCtx(i, o), L(o, {
          validation: "ulid",
          code: Z.invalid_string,
          message: d.message
        }), r.dirty());
      else if (d.kind === "url")
        try {
          new URL(i.data);
        } catch {
          o = this._getOrReturnCtx(i, o), L(o, {
            validation: "url",
            code: Z.invalid_string,
            message: d.message
          }), r.dirty();
        }
      else d.kind === "regex" ? (d.regex.lastIndex = 0, d.regex.test(i.data) || (o = this._getOrReturnCtx(i, o), L(o, {
        validation: "regex",
        code: Z.invalid_string,
        message: d.message
      }), r.dirty())) : d.kind === "trim" ? i.data = i.data.trim() : d.kind === "includes" ? i.data.includes(d.value, d.position) || (o = this._getOrReturnCtx(i, o), L(o, {
        code: Z.invalid_string,
        validation: { includes: d.value, position: d.position },
        message: d.message
      }), r.dirty()) : d.kind === "toLowerCase" ? i.data = i.data.toLowerCase() : d.kind === "toUpperCase" ? i.data = i.data.toUpperCase() : d.kind === "startsWith" ? i.data.startsWith(d.value) || (o = this._getOrReturnCtx(i, o), L(o, {
        code: Z.invalid_string,
        validation: { startsWith: d.value },
        message: d.message
      }), r.dirty()) : d.kind === "endsWith" ? i.data.endsWith(d.value) || (o = this._getOrReturnCtx(i, o), L(o, {
        code: Z.invalid_string,
        validation: { endsWith: d.value },
        message: d.message
      }), r.dirty()) : d.kind === "datetime" ? Bp(d).test(i.data) || (o = this._getOrReturnCtx(i, o), L(o, {
        code: Z.invalid_string,
        validation: "datetime",
        message: d.message
      }), r.dirty()) : d.kind === "date" ? Ip.test(i.data) || (o = this._getOrReturnCtx(i, o), L(o, {
        code: Z.invalid_string,
        validation: "date",
        message: d.message
      }), r.dirty()) : d.kind === "time" ? Hp(d).test(i.data) || (o = this._getOrReturnCtx(i, o), L(o, {
        code: Z.invalid_string,
        validation: "time",
        message: d.message
      }), r.dirty()) : d.kind === "duration" ? zp.test(i.data) || (o = this._getOrReturnCtx(i, o), L(o, {
        validation: "duration",
        code: Z.invalid_string,
        message: d.message
      }), r.dirty()) : d.kind === "ip" ? Yp(i.data, d.version) || (o = this._getOrReturnCtx(i, o), L(o, {
        validation: "ip",
        code: Z.invalid_string,
        message: d.message
      }), r.dirty()) : d.kind === "jwt" ? Zp(i.data, d.alg) || (o = this._getOrReturnCtx(i, o), L(o, {
        validation: "jwt",
        code: Z.invalid_string,
        message: d.message
      }), r.dirty()) : d.kind === "cidr" ? Vp(i.data, d.version) || (o = this._getOrReturnCtx(i, o), L(o, {
        validation: "cidr",
        code: Z.invalid_string,
        message: d.message
      }), r.dirty()) : d.kind === "base64" ? wp.test(i.data) || (o = this._getOrReturnCtx(i, o), L(o, {
        validation: "base64",
        code: Z.invalid_string,
        message: d.message
      }), r.dirty()) : d.kind === "base64url" ? qp.test(i.data) || (o = this._getOrReturnCtx(i, o), L(o, {
        validation: "base64url",
        code: Z.invalid_string,
        message: d.message
      }), r.dirty()) : Re.assertNever(d);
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
    return new $n({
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
    return new $n({
      ...this._def,
      checks: [...this._def.checks, { kind: "trim" }]
    });
  }
  toLowerCase() {
    return new $n({
      ...this._def,
      checks: [...this._def.checks, { kind: "toLowerCase" }]
    });
  }
  toUpperCase() {
    return new $n({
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
$n.create = (u) => new $n({
  checks: [],
  typeName: oe.ZodString,
  coerce: u?.coerce ?? !1,
  ...ve(u)
});
function Xp(u, i) {
  const c = (u.toString().split(".")[1] || "").length, r = (i.toString().split(".")[1] || "").length, o = c > r ? c : r, d = Number.parseInt(u.toFixed(o).replace(".", "")), m = Number.parseInt(i.toFixed(o).replace(".", ""));
  return d % m / 10 ** o;
}
class el extends ke {
  constructor() {
    super(...arguments), this.min = this.gte, this.max = this.lte, this.step = this.multipleOf;
  }
  _parse(i) {
    if (this._def.coerce && (i.data = Number(i.data)), this._getType(i) !== J.number) {
      const d = this._getOrReturnCtx(i);
      return L(d, {
        code: Z.invalid_type,
        expected: J.number,
        received: d.parsedType
      }), re;
    }
    let r;
    const o = new Mt();
    for (const d of this._def.checks)
      d.kind === "int" ? Re.isInteger(i.data) || (r = this._getOrReturnCtx(i, r), L(r, {
        code: Z.invalid_type,
        expected: "integer",
        received: "float",
        message: d.message
      }), o.dirty()) : d.kind === "min" ? (d.inclusive ? i.data < d.value : i.data <= d.value) && (r = this._getOrReturnCtx(i, r), L(r, {
        code: Z.too_small,
        minimum: d.value,
        type: "number",
        inclusive: d.inclusive,
        exact: !1,
        message: d.message
      }), o.dirty()) : d.kind === "max" ? (d.inclusive ? i.data > d.value : i.data >= d.value) && (r = this._getOrReturnCtx(i, r), L(r, {
        code: Z.too_big,
        maximum: d.value,
        type: "number",
        inclusive: d.inclusive,
        exact: !1,
        message: d.message
      }), o.dirty()) : d.kind === "multipleOf" ? Xp(i.data, d.value) !== 0 && (r = this._getOrReturnCtx(i, r), L(r, {
        code: Z.not_multiple_of,
        multipleOf: d.value,
        message: d.message
      }), o.dirty()) : d.kind === "finite" ? Number.isFinite(i.data) || (r = this._getOrReturnCtx(i, r), L(r, {
        code: Z.not_finite,
        message: d.message
      }), o.dirty()) : Re.assertNever(d);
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
    return new el({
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
    return new el({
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
    return !!this._def.checks.find((i) => i.kind === "int" || i.kind === "multipleOf" && Re.isInteger(i.value));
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
el.create = (u) => new el({
  checks: [],
  typeName: oe.ZodNumber,
  coerce: u?.coerce || !1,
  ...ve(u)
});
class es extends ke {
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
    for (const d of this._def.checks)
      d.kind === "min" ? (d.inclusive ? i.data < d.value : i.data <= d.value) && (r = this._getOrReturnCtx(i, r), L(r, {
        code: Z.too_small,
        type: "bigint",
        minimum: d.value,
        inclusive: d.inclusive,
        message: d.message
      }), o.dirty()) : d.kind === "max" ? (d.inclusive ? i.data > d.value : i.data >= d.value) && (r = this._getOrReturnCtx(i, r), L(r, {
        code: Z.too_big,
        type: "bigint",
        maximum: d.value,
        inclusive: d.inclusive,
        message: d.message
      }), o.dirty()) : d.kind === "multipleOf" ? i.data % d.value !== BigInt(0) && (r = this._getOrReturnCtx(i, r), L(r, {
        code: Z.not_multiple_of,
        multipleOf: d.value,
        message: d.message
      }), o.dirty()) : Re.assertNever(d);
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
    return new es({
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
    return new es({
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
es.create = (u) => new es({
  checks: [],
  typeName: oe.ZodBigInt,
  coerce: u?.coerce ?? !1,
  ...ve(u)
});
class Bo extends ke {
  _parse(i) {
    if (this._def.coerce && (i.data = !!i.data), this._getType(i) !== J.boolean) {
      const r = this._getOrReturnCtx(i);
      return L(r, {
        code: Z.invalid_type,
        expected: J.boolean,
        received: r.parsedType
      }), re;
    }
    return un(i.data);
  }
}
Bo.create = (u) => new Bo({
  typeName: oe.ZodBoolean,
  coerce: u?.coerce || !1,
  ...ve(u)
});
class Iu extends ke {
  _parse(i) {
    if (this._def.coerce && (i.data = new Date(i.data)), this._getType(i) !== J.date) {
      const d = this._getOrReturnCtx(i);
      return L(d, {
        code: Z.invalid_type,
        expected: J.date,
        received: d.parsedType
      }), re;
    }
    if (Number.isNaN(i.data.getTime())) {
      const d = this._getOrReturnCtx(i);
      return L(d, {
        code: Z.invalid_date
      }), re;
    }
    const r = new Mt();
    let o;
    for (const d of this._def.checks)
      d.kind === "min" ? i.data.getTime() < d.value && (o = this._getOrReturnCtx(i, o), L(o, {
        code: Z.too_small,
        message: d.message,
        inclusive: !0,
        exact: !1,
        minimum: d.value,
        type: "date"
      }), r.dirty()) : d.kind === "max" ? i.data.getTime() > d.value && (o = this._getOrReturnCtx(i, o), L(o, {
        code: Z.too_big,
        message: d.message,
        inclusive: !0,
        exact: !1,
        maximum: d.value,
        type: "date"
      }), r.dirty()) : Re.assertNever(d);
    return {
      status: r.value,
      value: new Date(i.data.getTime())
    };
  }
  _addCheck(i) {
    return new Iu({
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
Iu.create = (u) => new Iu({
  checks: [],
  coerce: u?.coerce || !1,
  typeName: oe.ZodDate,
  ...ve(u)
});
class Ig extends ke {
  _parse(i) {
    if (this._getType(i) !== J.symbol) {
      const r = this._getOrReturnCtx(i);
      return L(r, {
        code: Z.invalid_type,
        expected: J.symbol,
        received: r.parsedType
      }), re;
    }
    return un(i.data);
  }
}
Ig.create = (u) => new Ig({
  typeName: oe.ZodSymbol,
  ...ve(u)
});
class Yo extends ke {
  _parse(i) {
    if (this._getType(i) !== J.undefined) {
      const r = this._getOrReturnCtx(i);
      return L(r, {
        code: Z.invalid_type,
        expected: J.undefined,
        received: r.parsedType
      }), re;
    }
    return un(i.data);
  }
}
Yo.create = (u) => new Yo({
  typeName: oe.ZodUndefined,
  ...ve(u)
});
class Zo extends ke {
  _parse(i) {
    if (this._getType(i) !== J.null) {
      const r = this._getOrReturnCtx(i);
      return L(r, {
        code: Z.invalid_type,
        expected: J.null,
        received: r.parsedType
      }), re;
    }
    return un(i.data);
  }
}
Zo.create = (u) => new Zo({
  typeName: oe.ZodNull,
  ...ve(u)
});
class Hg extends ke {
  constructor() {
    super(...arguments), this._any = !0;
  }
  _parse(i) {
    return un(i.data);
  }
}
Hg.create = (u) => new Hg({
  typeName: oe.ZodAny,
  ...ve(u)
});
class Bg extends ke {
  constructor() {
    super(...arguments), this._unknown = !0;
  }
  _parse(i) {
    return un(i.data);
  }
}
Bg.create = (u) => new Bg({
  typeName: oe.ZodUnknown,
  ...ve(u)
});
class za extends ke {
  _parse(i) {
    const c = this._getOrReturnCtx(i);
    return L(c, {
      code: Z.invalid_type,
      expected: J.never,
      received: c.parsedType
    }), re;
  }
}
za.create = (u) => new za({
  typeName: oe.ZodNever,
  ...ve(u)
});
class Yg extends ke {
  _parse(i) {
    if (this._getType(i) !== J.undefined) {
      const r = this._getOrReturnCtx(i);
      return L(r, {
        code: Z.invalid_type,
        expected: J.void,
        received: r.parsedType
      }), re;
    }
    return un(i.data);
  }
}
Yg.create = (u) => new Yg({
  typeName: oe.ZodVoid,
  ...ve(u)
});
class Nn extends ke {
  _parse(i) {
    const { ctx: c, status: r } = this._processInputParams(i), o = this._def;
    if (c.parsedType !== J.array)
      return L(c, {
        code: Z.invalid_type,
        expected: J.array,
        received: c.parsedType
      }), re;
    if (o.exactLength !== null) {
      const m = c.data.length > o.exactLength.value, g = c.data.length < o.exactLength.value;
      (m || g) && (L(c, {
        code: m ? Z.too_big : Z.too_small,
        minimum: g ? o.exactLength.value : void 0,
        maximum: m ? o.exactLength.value : void 0,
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
      return Promise.all([...c.data].map((m, g) => o.type._parseAsync(new Cn(c, m, c.path, g)))).then((m) => Mt.mergeArray(r, m));
    const d = [...c.data].map((m, g) => o.type._parseSync(new Cn(c, m, c.path, g)));
    return Mt.mergeArray(r, d);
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
Nn.create = (u, i) => new Nn({
  type: u,
  minLength: null,
  maxLength: null,
  exactLength: null,
  typeName: oe.ZodArray,
  ...ve(i)
});
function Fi(u) {
  if (u instanceof st) {
    const i = {};
    for (const c in u.shape) {
      const r = u.shape[c];
      i[c] = Fn.create(Fi(r));
    }
    return new st({
      ...u._def,
      shape: () => i
    });
  } else return u instanceof Nn ? new Nn({
    ...u._def,
    type: Fi(u.element)
  }) : u instanceof Fn ? Fn.create(Fi(u.unwrap())) : u instanceof li ? li.create(Fi(u.unwrap())) : u instanceof ni ? ni.create(u.items.map((i) => Fi(i))) : u;
}
class st extends ke {
  constructor() {
    super(...arguments), this._cached = null, this.nonstrict = this.passthrough, this.augment = this.extend;
  }
  _getCached() {
    if (this._cached !== null)
      return this._cached;
    const i = this._def.shape(), c = Re.objectKeys(i);
    return this._cached = { shape: i, keys: c }, this._cached;
  }
  _parse(i) {
    if (this._getType(i) !== J.object) {
      const p = this._getOrReturnCtx(i);
      return L(p, {
        code: Z.invalid_type,
        expected: J.object,
        received: p.parsedType
      }), re;
    }
    const { status: r, ctx: o } = this._processInputParams(i), { shape: d, keys: m } = this._getCached(), g = [];
    if (!(this._def.catchall instanceof za && this._def.unknownKeys === "strip"))
      for (const p in o.data)
        m.includes(p) || g.push(p);
    const b = [];
    for (const p of m) {
      const k = d[p], v = o.data[p];
      b.push({
        key: { status: "valid", value: p },
        value: k._parse(new Cn(o, v, o.path, p)),
        alwaysSet: p in o.data
      });
    }
    if (this._def.catchall instanceof za) {
      const p = this._def.unknownKeys;
      if (p === "passthrough")
        for (const k of g)
          b.push({
            key: { status: "valid", value: k },
            value: { status: "valid", value: o.data[k] }
          });
      else if (p === "strict")
        g.length > 0 && (L(o, {
          code: Z.unrecognized_keys,
          keys: g
        }), r.dirty());
      else if (p !== "strip") throw new Error("Internal ZodObject error: invalid unknownKeys value.");
    } else {
      const p = this._def.catchall;
      for (const k of g) {
        const v = o.data[k];
        b.push({
          key: { status: "valid", value: k },
          value: p._parse(
            new Cn(o, v, o.path, k)
            //, ctx.child(key), value, getParsedType(value)
          ),
          alwaysSet: k in o.data
        });
      }
    }
    return o.common.async ? Promise.resolve().then(async () => {
      const p = [];
      for (const k of b) {
        const v = await k.key, T = await k.value;
        p.push({
          key: v,
          value: T,
          alwaysSet: k.alwaysSet
        });
      }
      return p;
    }).then((p) => Mt.mergeObjectSync(r, p)) : Mt.mergeObjectSync(r, b);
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
    for (const r of Re.objectKeys(i))
      i[r] && this.shape[r] && (c[r] = this.shape[r]);
    return new st({
      ...this._def,
      shape: () => c
    });
  }
  omit(i) {
    const c = {};
    for (const r of Re.objectKeys(this.shape))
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
    return Fi(this);
  }
  partial(i) {
    const c = {};
    for (const r of Re.objectKeys(this.shape)) {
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
    for (const r of Re.objectKeys(this.shape))
      if (i && !i[r])
        c[r] = this.shape[r];
      else {
        let d = this.shape[r];
        for (; d instanceof Fn; )
          d = d._def.innerType;
        c[r] = d;
      }
    return new st({
      ...this._def,
      shape: () => c
    });
  }
  keyof() {
    return lv(Re.objectKeys(this.shape));
  }
}
st.create = (u, i) => new st({
  shape: () => u,
  unknownKeys: "strip",
  catchall: za.create(),
  typeName: oe.ZodObject,
  ...ve(i)
});
st.strictCreate = (u, i) => new st({
  shape: () => u,
  unknownKeys: "strict",
  catchall: za.create(),
  typeName: oe.ZodObject,
  ...ve(i)
});
st.lazycreate = (u, i) => new st({
  shape: u,
  unknownKeys: "strip",
  catchall: za.create(),
  typeName: oe.ZodObject,
  ...ve(i)
});
class Hu extends ke {
  _parse(i) {
    const { ctx: c } = this._processInputParams(i), r = this._def.options;
    function o(d) {
      for (const g of d)
        if (g.result.status === "valid")
          return g.result;
      for (const g of d)
        if (g.result.status === "dirty")
          return c.common.issues.push(...g.ctx.common.issues), g.result;
      const m = d.map((g) => new Wn(g.ctx.common.issues));
      return L(c, {
        code: Z.invalid_union,
        unionErrors: m
      }), re;
    }
    if (c.common.async)
      return Promise.all(r.map(async (d) => {
        const m = {
          ...c,
          common: {
            ...c.common,
            issues: []
          },
          parent: null
        };
        return {
          result: await d._parseAsync({
            data: c.data,
            path: c.path,
            parent: m
          }),
          ctx: m
        };
      })).then(o);
    {
      let d;
      const m = [];
      for (const b of r) {
        const p = {
          ...c,
          common: {
            ...c.common,
            issues: []
          },
          parent: null
        }, k = b._parseSync({
          data: c.data,
          path: c.path,
          parent: p
        });
        if (k.status === "valid")
          return k;
        k.status === "dirty" && !d && (d = { result: k, ctx: p }), p.common.issues.length && m.push(p.common.issues);
      }
      if (d)
        return c.common.issues.push(...d.ctx.common.issues), d.result;
      const g = m.map((b) => new Wn(b));
      return L(c, {
        code: Z.invalid_union,
        unionErrors: g
      }), re;
    }
  }
  get options() {
    return this._def.options;
  }
}
Hu.create = (u, i) => new Hu({
  options: u,
  typeName: oe.ZodUnion,
  ...ve(i)
});
const Kn = (u) => u instanceof Xo ? Kn(u.schema) : u instanceof ii ? Kn(u.innerType()) : u instanceof Zu ? [u.value] : u instanceof ai ? u.options : u instanceof Lo ? Re.objectValues(u.enum) : u instanceof Xu ? Kn(u._def.innerType) : u instanceof Yo ? [void 0] : u instanceof Zo ? [null] : u instanceof Fn ? [void 0, ...Kn(u.unwrap())] : u instanceof li ? [null, ...Kn(u.unwrap())] : u instanceof sv || u instanceof Gu ? Kn(u.unwrap()) : u instanceof Lu ? Kn(u._def.innerType) : [];
class Fo extends ke {
  _parse(i) {
    const { ctx: c } = this._processInputParams(i);
    if (c.parsedType !== J.object)
      return L(c, {
        code: Z.invalid_type,
        expected: J.object,
        received: c.parsedType
      }), re;
    const r = this.discriminator, o = c.data[r], d = this.optionsMap.get(o);
    return d ? c.common.async ? d._parseAsync({
      data: c.data,
      path: c.path,
      parent: c
    }) : d._parseSync({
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
    for (const d of c) {
      const m = Kn(d.shape[i]);
      if (!m.length)
        throw new Error(\`A discriminator value for key \\\`\${i}\\\` could not be extracted from all schema options\`);
      for (const g of m) {
        if (o.has(g))
          throw new Error(\`Discriminator property \${String(i)} has duplicate value \${String(g)}\`);
        o.set(g, d);
      }
    }
    return new Fo({
      typeName: oe.ZodDiscriminatedUnion,
      discriminator: i,
      options: c,
      optionsMap: o,
      ...ve(r)
    });
  }
}
function Vo(u, i) {
  const c = Oa(u), r = Oa(i);
  if (u === i)
    return { valid: !0, data: u };
  if (c === J.object && r === J.object) {
    const o = Re.objectKeys(i), d = Re.objectKeys(u).filter((g) => o.indexOf(g) !== -1), m = { ...u, ...i };
    for (const g of d) {
      const b = Vo(u[g], i[g]);
      if (!b.valid)
        return { valid: !1 };
      m[g] = b.data;
    }
    return { valid: !0, data: m };
  } else if (c === J.array && r === J.array) {
    if (u.length !== i.length)
      return { valid: !1 };
    const o = [];
    for (let d = 0; d < u.length; d++) {
      const m = u[d], g = i[d], b = Vo(m, g);
      if (!b.valid)
        return { valid: !1 };
      o.push(b.data);
    }
    return { valid: !0, data: o };
  } else return c === J.date && r === J.date && +u == +i ? { valid: !0, data: u } : { valid: !1 };
}
class Bu extends ke {
  _parse(i) {
    const { status: c, ctx: r } = this._processInputParams(i), o = (d, m) => {
      if (Ug(d) || Ug(m))
        return re;
      const g = Vo(d.value, m.value);
      return g.valid ? ((wg(d) || wg(m)) && c.dirty(), { status: c.value, value: g.data }) : (L(r, {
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
    ]).then(([d, m]) => o(d, m)) : o(this._def.left._parseSync({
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
Bu.create = (u, i, c) => new Bu({
  left: u,
  right: i,
  typeName: oe.ZodIntersection,
  ...ve(c)
});
class ni extends ke {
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
    const d = [...r.data].map((m, g) => {
      const b = this._def.items[g] || this._def.rest;
      return b ? b._parse(new Cn(r, m, r.path, g)) : null;
    }).filter((m) => !!m);
    return r.common.async ? Promise.all(d).then((m) => Mt.mergeArray(c, m)) : Mt.mergeArray(c, d);
  }
  get items() {
    return this._def.items;
  }
  rest(i) {
    return new ni({
      ...this._def,
      rest: i
    });
  }
}
ni.create = (u, i) => {
  if (!Array.isArray(u))
    throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
  return new ni({
    items: u,
    typeName: oe.ZodTuple,
    rest: null,
    ...ve(i)
  });
};
class Yu extends ke {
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
    const o = [], d = this._def.keyType, m = this._def.valueType;
    for (const g in r.data)
      o.push({
        key: d._parse(new Cn(r, g, r.path, g)),
        value: m._parse(new Cn(r, r.data[g], r.path, g)),
        alwaysSet: g in r.data
      });
    return r.common.async ? Mt.mergeObjectAsync(c, o) : Mt.mergeObjectSync(c, o);
  }
  get element() {
    return this._def.valueType;
  }
  static create(i, c, r) {
    return c instanceof ke ? new Yu({
      keyType: i,
      valueType: c,
      typeName: oe.ZodRecord,
      ...ve(r)
    }) : new Yu({
      keyType: $n.create(),
      valueType: i,
      typeName: oe.ZodRecord,
      ...ve(c)
    });
  }
}
class Zg extends ke {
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
    const o = this._def.keyType, d = this._def.valueType, m = [...r.data.entries()].map(([g, b], p) => ({
      key: o._parse(new Cn(r, g, r.path, [p, "key"])),
      value: d._parse(new Cn(r, b, r.path, [p, "value"]))
    }));
    if (r.common.async) {
      const g = /* @__PURE__ */ new Map();
      return Promise.resolve().then(async () => {
        for (const b of m) {
          const p = await b.key, k = await b.value;
          if (p.status === "aborted" || k.status === "aborted")
            return re;
          (p.status === "dirty" || k.status === "dirty") && c.dirty(), g.set(p.value, k.value);
        }
        return { status: c.value, value: g };
      });
    } else {
      const g = /* @__PURE__ */ new Map();
      for (const b of m) {
        const p = b.key, k = b.value;
        if (p.status === "aborted" || k.status === "aborted")
          return re;
        (p.status === "dirty" || k.status === "dirty") && c.dirty(), g.set(p.value, k.value);
      }
      return { status: c.value, value: g };
    }
  }
}
Zg.create = (u, i, c) => new Zg({
  valueType: i,
  keyType: u,
  typeName: oe.ZodMap,
  ...ve(c)
});
class ts extends ke {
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
    const d = this._def.valueType;
    function m(b) {
      const p = /* @__PURE__ */ new Set();
      for (const k of b) {
        if (k.status === "aborted")
          return re;
        k.status === "dirty" && c.dirty(), p.add(k.value);
      }
      return { status: c.value, value: p };
    }
    const g = [...r.data.values()].map((b, p) => d._parse(new Cn(r, b, r.path, p)));
    return r.common.async ? Promise.all(g).then((b) => m(b)) : m(g);
  }
  min(i, c) {
    return new ts({
      ...this._def,
      minSize: { value: i, message: te.toString(c) }
    });
  }
  max(i, c) {
    return new ts({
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
ts.create = (u, i) => new ts({
  valueType: u,
  minSize: null,
  maxSize: null,
  typeName: oe.ZodSet,
  ...ve(i)
});
class Xo extends ke {
  get schema() {
    return this._def.getter();
  }
  _parse(i) {
    const { ctx: c } = this._processInputParams(i);
    return this._def.getter()._parse({ data: c.data, path: c.path, parent: c });
  }
}
Xo.create = (u, i) => new Xo({
  getter: u,
  typeName: oe.ZodLazy,
  ...ve(i)
});
class Zu extends ke {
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
Zu.create = (u, i) => new Zu({
  value: u,
  typeName: oe.ZodLiteral,
  ...ve(i)
});
function lv(u, i) {
  return new ai({
    values: u,
    typeName: oe.ZodEnum,
    ...ve(i)
  });
}
class ai extends ke {
  _parse(i) {
    if (typeof i.data != "string") {
      const c = this._getOrReturnCtx(i), r = this._def.values;
      return L(c, {
        expected: Re.joinValues(r),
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
    return un(i.data);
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
    return ai.create(i, {
      ...this._def,
      ...c
    });
  }
  exclude(i, c = this._def) {
    return ai.create(this.options.filter((r) => !i.includes(r)), {
      ...this._def,
      ...c
    });
  }
}
ai.create = lv;
class Lo extends ke {
  _parse(i) {
    const c = Re.getValidEnumValues(this._def.values), r = this._getOrReturnCtx(i);
    if (r.parsedType !== J.string && r.parsedType !== J.number) {
      const o = Re.objectValues(c);
      return L(r, {
        expected: Re.joinValues(o),
        received: r.parsedType,
        code: Z.invalid_type
      }), re;
    }
    if (this._cache || (this._cache = new Set(Re.getValidEnumValues(this._def.values))), !this._cache.has(i.data)) {
      const o = Re.objectValues(c);
      return L(r, {
        received: r.data,
        code: Z.invalid_enum_value,
        options: o
      }), re;
    }
    return un(i.data);
  }
  get enum() {
    return this._def.values;
  }
}
Lo.create = (u, i) => new Lo({
  values: u,
  typeName: oe.ZodNativeEnum,
  ...ve(i)
});
class Vu extends ke {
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
    return un(r.then((o) => this._def.type.parseAsync(o, {
      path: c.path,
      errorMap: c.common.contextualErrorMap
    })));
  }
}
Vu.create = (u, i) => new Vu({
  type: u,
  typeName: oe.ZodPromise,
  ...ve(i)
});
class ii extends ke {
  innerType() {
    return this._def.schema;
  }
  sourceType() {
    return this._def.schema._def.typeName === oe.ZodEffects ? this._def.schema.sourceType() : this._def.schema;
  }
  _parse(i) {
    const { status: c, ctx: r } = this._processInputParams(i), o = this._def.effect || null, d = {
      addIssue: (m) => {
        L(r, m), m.fatal ? c.abort() : c.dirty();
      },
      get path() {
        return r.path;
      }
    };
    if (d.addIssue = d.addIssue.bind(d), o.type === "preprocess") {
      const m = o.transform(r.data, d);
      if (r.common.async)
        return Promise.resolve(m).then(async (g) => {
          if (c.value === "aborted")
            return re;
          const b = await this._def.schema._parseAsync({
            data: g,
            path: r.path,
            parent: r
          });
          return b.status === "aborted" ? re : b.status === "dirty" || c.value === "dirty" ? Fl(b.value) : b;
        });
      {
        if (c.value === "aborted")
          return re;
        const g = this._def.schema._parseSync({
          data: m,
          path: r.path,
          parent: r
        });
        return g.status === "aborted" ? re : g.status === "dirty" || c.value === "dirty" ? Fl(g.value) : g;
      }
    }
    if (o.type === "refinement") {
      const m = (g) => {
        const b = o.refinement(g, d);
        if (r.common.async)
          return Promise.resolve(b);
        if (b instanceof Promise)
          throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
        return g;
      };
      if (r.common.async === !1) {
        const g = this._def.schema._parseSync({
          data: r.data,
          path: r.path,
          parent: r
        });
        return g.status === "aborted" ? re : (g.status === "dirty" && c.dirty(), m(g.value), { status: c.value, value: g.value });
      } else
        return this._def.schema._parseAsync({ data: r.data, path: r.path, parent: r }).then((g) => g.status === "aborted" ? re : (g.status === "dirty" && c.dirty(), m(g.value).then(() => ({ status: c.value, value: g.value }))));
    }
    if (o.type === "transform")
      if (r.common.async === !1) {
        const m = this._def.schema._parseSync({
          data: r.data,
          path: r.path,
          parent: r
        });
        if (!Pi(m))
          return re;
        const g = o.transform(m.value, d);
        if (g instanceof Promise)
          throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");
        return { status: c.value, value: g };
      } else
        return this._def.schema._parseAsync({ data: r.data, path: r.path, parent: r }).then((m) => Pi(m) ? Promise.resolve(o.transform(m.value, d)).then((g) => ({
          status: c.value,
          value: g
        })) : re);
    Re.assertNever(o);
  }
}
ii.create = (u, i, c) => new ii({
  schema: u,
  typeName: oe.ZodEffects,
  effect: i,
  ...ve(c)
});
ii.createWithPreprocess = (u, i, c) => new ii({
  schema: i,
  effect: { type: "preprocess", transform: u },
  typeName: oe.ZodEffects,
  ...ve(c)
});
class Fn extends ke {
  _parse(i) {
    return this._getType(i) === J.undefined ? un(void 0) : this._def.innerType._parse(i);
  }
  unwrap() {
    return this._def.innerType;
  }
}
Fn.create = (u, i) => new Fn({
  innerType: u,
  typeName: oe.ZodOptional,
  ...ve(i)
});
class li extends ke {
  _parse(i) {
    return this._getType(i) === J.null ? un(null) : this._def.innerType._parse(i);
  }
  unwrap() {
    return this._def.innerType;
  }
}
li.create = (u, i) => new li({
  innerType: u,
  typeName: oe.ZodNullable,
  ...ve(i)
});
class Xu extends ke {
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
Xu.create = (u, i) => new Xu({
  innerType: u,
  typeName: oe.ZodDefault,
  defaultValue: typeof i.default == "function" ? i.default : () => i.default,
  ...ve(i)
});
class Lu extends ke {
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
    return qu(o) ? o.then((d) => ({
      status: "valid",
      value: d.status === "valid" ? d.value : this._def.catchValue({
        get error() {
          return new Wn(r.common.issues);
        },
        input: r.data
      })
    })) : {
      status: "valid",
      value: o.status === "valid" ? o.value : this._def.catchValue({
        get error() {
          return new Wn(r.common.issues);
        },
        input: r.data
      })
    };
  }
  removeCatch() {
    return this._def.innerType;
  }
}
Lu.create = (u, i) => new Lu({
  innerType: u,
  typeName: oe.ZodCatch,
  catchValue: typeof i.catch == "function" ? i.catch : () => i.catch,
  ...ve(i)
});
class Vg extends ke {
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
Vg.create = (u) => new Vg({
  typeName: oe.ZodNaN,
  ...ve(u)
});
class sv extends ke {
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
class Wo extends ke {
  _parse(i) {
    const { status: c, ctx: r } = this._processInputParams(i);
    if (r.common.async)
      return (async () => {
        const d = await this._def.in._parseAsync({
          data: r.data,
          path: r.path,
          parent: r
        });
        return d.status === "aborted" ? re : d.status === "dirty" ? (c.dirty(), Fl(d.value)) : this._def.out._parseAsync({
          data: d.value,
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
    return new Wo({
      in: i,
      out: c,
      typeName: oe.ZodPipeline
    });
  }
}
class Gu extends ke {
  _parse(i) {
    const c = this._def.innerType._parse(i), r = (o) => (Pi(o) && (o.value = Object.freeze(o.value)), o);
    return qu(c) ? c.then((o) => r(o)) : r(c);
  }
  unwrap() {
    return this._def.innerType;
  }
}
Gu.create = (u, i) => new Gu({
  innerType: u,
  typeName: oe.ZodReadonly,
  ...ve(i)
});
var oe;
(function(u) {
  u.ZodString = "ZodString", u.ZodNumber = "ZodNumber", u.ZodNaN = "ZodNaN", u.ZodBigInt = "ZodBigInt", u.ZodBoolean = "ZodBoolean", u.ZodDate = "ZodDate", u.ZodSymbol = "ZodSymbol", u.ZodUndefined = "ZodUndefined", u.ZodNull = "ZodNull", u.ZodAny = "ZodAny", u.ZodUnknown = "ZodUnknown", u.ZodNever = "ZodNever", u.ZodVoid = "ZodVoid", u.ZodArray = "ZodArray", u.ZodObject = "ZodObject", u.ZodUnion = "ZodUnion", u.ZodDiscriminatedUnion = "ZodDiscriminatedUnion", u.ZodIntersection = "ZodIntersection", u.ZodTuple = "ZodTuple", u.ZodRecord = "ZodRecord", u.ZodMap = "ZodMap", u.ZodSet = "ZodSet", u.ZodFunction = "ZodFunction", u.ZodLazy = "ZodLazy", u.ZodLiteral = "ZodLiteral", u.ZodEnum = "ZodEnum", u.ZodEffects = "ZodEffects", u.ZodNativeEnum = "ZodNativeEnum", u.ZodOptional = "ZodOptional", u.ZodNullable = "ZodNullable", u.ZodDefault = "ZodDefault", u.ZodCatch = "ZodCatch", u.ZodPromise = "ZodPromise", u.ZodBranded = "ZodBranded", u.ZodPipeline = "ZodPipeline", u.ZodReadonly = "ZodReadonly";
})(oe || (oe = {}));
const Jn = $n.create, sn = el.create, ns = Bo.create;
za.create;
const Pl = Nn.create, wt = st.create;
Hu.create;
const Go = Fo.create;
Bu.create;
ni.create;
const jt = Yu.create, ti = Zu.create, Qu = ai.create;
Vu.create;
Fn.create;
li.create;
const as = sn().int().nonnegative().finite(), qo = wt({
  x: sn().finite(),
  y: sn().finite()
}), uv = wt({
  width: sn().positive().finite(),
  height: sn().positive().finite()
}), ju = wt({
  startMs: as,
  endMs: as
}).refine((u) => u.endMs > u.startMs, {
  message: "TimeRange endMs must be strictly greater than startMs"
}), Lp = wt({
  position: qo,
  size: uv,
  scale: qo.optional(),
  rotationDeg: sn().finite(),
  flipX: ns(),
  flipY: ns(),
  anchor: qo
}), Gp = wt({
  canvas: uv,
  frameRate: wt({
    numerator: sn().int().positive(),
    denominator: sn().int().positive()
  }),
  language: Jn().min(1),
  titleSafeGuides: ns()
}), Ut = Jn().min(1), Et = wt({ id: Ut }), wu = Et.extend({ name: Jn() }), Ku = Pl(Ut), Qp = Qu(["visual", "interactive", "audio"]), Kp = wu.extend({
  duration: Go("mode", [
    wt({ mode: ti("auto") }),
    wt({ mode: ti("fixed"), endMs: as.gt(0) })
  ]),
  background: Go("kind", [
    wt({ kind: ti("solid"), color: Jn() }),
    wt({ kind: ti("asset"), assetId: Ut, fit: Qu(["fit", "fill", "stretch"]) })
  ]),
  trackOrder: Ku,
  scheduledActionOrder: Ku,
  markers: Pl(Et)
}), Jp = Go("kind", [
  Et.extend({ kind: ti("visual"), trackId: Ut, objectId: Ut, range: ju }),
  Et.extend({ kind: ti("interactive"), trackId: Ut, activityId: Ut, range: ju }),
  Et.extend({
    kind: ti("audio"),
    trackId: Ut,
    assetId: Ut,
    range: ju,
    settings: wt({
      sourceRange: ju,
      playbackRate: sn().positive().finite(),
      volume: sn().finite(),
      muted: ns(),
      loop: ns(),
      fadeInMs: as,
      fadeOutMs: as
    })
  })
]), Xg = Et.extend({ mode: Qu(["sequence", "parallel"]), actionIds: Ku, wait: Qu(["none", "all"]) }), $p = wt({
  schemaVersion: sn().int().positive(),
  id: Jn().min(1),
  revision: sn().int().nonnegative(),
  name: Jn().min(1).max(120),
  createdAt: Jn().min(1),
  updatedAt: Jn().min(1),
  settings: Gp,
  sceneOrder: Pl(Jn()),
  scenes: jt(Kp),
  assets: jt(Et),
  artworks: jt(Et),
  poses: jt(Et),
  animations: jt(Et),
  objects: jt(wu.extend({ sceneId: Ut, transform: Lp, kind: Ut })),
  tracks: jt(wu.extend({ sceneId: Ut, kind: Qp, clipOrder: Ku })),
  clips: jt(Jp),
  activities: jt(Et),
  actions: jt(Et),
  rules: jt(wu.extend({ sceneId: Ut, trigger: wt({ kind: Ut }), then: Pl(Xg), otherwise: Pl(Xg) })),
  variables: jt(Et),
  lists: jt(Et),
  timers: jt(Et)
});
function Fp(u) {
  const i = [], c = $p.safeParse(u);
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
  u.schemaVersion > Wl && i.push({
    code: "UNSUPPORTED_FUTURE_SCHEMA",
    severity: "error",
    message: \`Schema version \${u.schemaVersion} is newer than supported version \${Wl}\`
  });
  for (const o of u.sceneOrder) {
    const d = u.scenes[o];
    if (!d) {
      i.push({
        code: "MISSING_SCENE",
        severity: "error",
        message: \`Scene \${o} in sceneOrder does not exist in scenes map\`,
        entityId: o
      });
      continue;
    }
    d.duration.mode === "fixed" && (!Number.isInteger(d.duration.endMs) || d.duration.endMs <= 0) && i.push({
      code: "INVALID_SCENE_DURATION",
      severity: "error",
      message: \`Scene "\${d.name}" has invalid fixed duration\`,
      entityId: o
    });
    for (const m of d.trackOrder) {
      const g = u.tracks[m];
      if (!g) {
        i.push({
          code: "MISSING_TRACK",
          severity: "error",
          message: \`Track \${m} missing in scene "\${d.name}"\`,
          entityId: m
        });
        continue;
      }
      for (const b of g.clipOrder) {
        const p = u.clips[b];
        if (!p) {
          i.push({
            code: "MISSING_CLIP",
            severity: "error",
            message: \`Clip \${b} missing in track "\${g.name}"\`,
            entityId: b
          });
          continue;
        }
        p.kind !== g.kind && i.push({
          code: "TRACK_CLIP_KIND_MISMATCH",
          severity: "error",
          message: \`Clip \${b} (\${p.kind}) does not match track \${m} (\${g.kind})\`,
          entityId: b
        }), (!Number.isInteger(p.range.startMs) || !Number.isInteger(p.range.endMs) || p.range.endMs <= p.range.startMs) && i.push({
          code: "INVALID_CLIP_RANGE",
          severity: "error",
          message: \`Clip \${b} has invalid range [\${p.range.startMs}, \${p.range.endMs})\`,
          entityId: b
        });
      }
    }
  }
  const r = (o, d) => {
    for (const [m, g] of Object.entries(o))
      g && g.id !== m && i.push({
        code: "ENTITY_KEY_MISMATCH",
        severity: "error",
        message: \`\${d} key \${m} does not match record id \${g.id}\`,
        entityId: m
      });
  };
  return r(u.scenes, "Scene"), r(u.assets, "Asset"), r(u.artworks, "Artwork"), r(u.poses, "Pose"), r(u.animations, "Animation"), r(u.objects, "Object"), r(u.tracks, "Track"), r(u.clips, "Clip"), r(u.activities, "Activity"), r(u.actions, "Action"), r(u.rules, "Rule"), r(u.variables, "Variable"), r(u.lists, "List"), r(u.timers, "Timer"), i;
}
function Wp(u) {
  if (!u || typeof u != "object")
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
  const i = structuredClone(u), c = typeof i.schemaVersion == "number" ? i.schemaVersion : 0;
  if (c > Wl)
    return {
      ok: !1,
      diagnostics: [
        {
          code: "UNSUPPORTED_FUTURE_SCHEMA",
          severity: "error",
          message: \`Project schemaVersion \${c} is newer than supported \${Wl}\`
        }
      ]
    };
  c < 1 && (i.schemaVersion = 1, i.scenes = i.scenes ?? {}, i.assets = i.assets ?? {}, i.artworks = i.artworks ?? {}, i.poses = i.poses ?? {}, i.animations = i.animations ?? {}, i.objects = i.objects ?? {}, i.tracks = i.tracks ?? {}, i.clips = i.clips ?? {}, i.activities = i.activities ?? {}, i.actions = i.actions ?? {}, i.rules = i.rules ?? {}, i.variables = i.variables ?? {}, i.lists = i.lists ?? {}, i.timers = i.timers ?? {});
  const r = Fp(i);
  return r.some((d) => d.severity === "error") ? { ok: !1, diagnostics: r } : {
    ok: !0,
    document: i,
    migratedFrom: c !== Wl ? c : void 0,
    diagnostics: r
  };
}
var De = $o();
const Pp = /* @__PURE__ */ rp(De);
function e1({ states: u, width: i, height: c, included: r }) {
  const o = De.useId();
  let d;
  for (const q of r) {
    const H = u[q];
    H?.highlight?.style === "spotlight" && H.visible && H.inClipLifetime && H.opacity > 0 && H.highlight.priority > (d?.highlight?.priority ?? -1) && (d = H);
  }
  if (!d?.highlight) return null;
  const { transform: m, highlight: g } = d, { x: b, y: p } = m.position, k = m.size.width, v = m.size.height, T = b + k / 2, z = p + v / 2, O = \`translate(\${d.offsetX} \${d.offsetY}) rotate(\${m.rotationDeg + d.offsetRotationDeg} \${T} \${z}) translate(\${T} \${z}) scale(\${d.squashX} \${d.squashY}) translate(\${-T} \${-z})\`;
  return /* @__PURE__ */ j.jsxs("g", { "data-highlight": "spotlight", pointerEvents: "none", "aria-hidden": "true", children: [
    /* @__PURE__ */ j.jsx("defs", { children: /* @__PURE__ */ j.jsxs("mask", { id: o, maskUnits: "userSpaceOnUse", x: 0, y: 0, width: i, height: c, children: [
      /* @__PURE__ */ j.jsx("rect", { width: i, height: c, fill: "white" }),
      /* @__PURE__ */ j.jsx(
        "rect",
        {
          x: b - g.width,
          y: p - g.width,
          width: k + 2 * g.width,
          height: v + 2 * g.width,
          rx: g.width,
          transform: O,
          fill: "black"
        }
      )
    ] }) }),
    /* @__PURE__ */ j.jsx("rect", { width: i, height: c, fill: g.color, opacity: g.intensity, mask: "url(#" + o + ")" })
  ] });
}
function t1({ effect: u, transform: i }) {
  const c = De.useId();
  if (u.style === "spotlight") return null;
  const { x: r, y: o } = i.position, { width: d, height: m } = i.size, g = Math.max(3, u.width), b = { x: r - g, y: o - g, width: d + 2 * g, height: m + 2 * g }, p = /* @__PURE__ */ j.jsx("rect", { ...b, rx: Math.min(g * 2, d / 4, m / 4) });
  return /* @__PURE__ */ j.jsx("g", { "data-highlight": u.style, pointerEvents: "none", "aria-hidden": "true", opacity: u.intensity, stroke: u.color, strokeWidth: u.width, fill: "none", children: u.style === "circle" ? /* @__PURE__ */ j.jsx("ellipse", { cx: r + d / 2, cy: o + m / 2, rx: d / 2 + g, ry: m / 2 + g }) : u.style === "underline" ? /* @__PURE__ */ j.jsx("path", { d: \`M \${r} \${o + m + g} h \${d}\`, strokeLinecap: "round" }) : u.style === "fill" ? /* @__PURE__ */ j.jsx("rect", { ...b, rx: g, stroke: "none", fill: u.color, fillOpacity: 0.38 }) : u.style === "glow" ? /* @__PURE__ */ j.jsxs(j.Fragment, { children: [
    /* @__PURE__ */ j.jsx("defs", { children: /* @__PURE__ */ j.jsx("filter", { id: c, x: "-60%", y: "-60%", width: "220%", height: "220%", children: /* @__PURE__ */ j.jsx("feGaussianBlur", { stdDeviation: g }) }) }),
    /* @__PURE__ */ j.jsx("g", { strokeWidth: u.width * 2, filter: "url(#" + c + ")", children: p }),
    p
  ] }) : u.style === "box" ? /* @__PURE__ */ j.jsx("rect", { ...b }) : p });
}
function n1({
  activity: u,
  run: i,
  region: c,
  submit: r
}) {
  const o = De.useRef(null), [d, m] = De.useState([]), { position: g, size: b } = c.transform, p = (T) => {
    const z = T.currentTarget.getScreenCTM();
    if (!z || !o.current) return;
    const O = new DOMPoint(T.clientX, T.clientY).matrixTransform(
      z.inverse()
    );
    o.current.push({
      x: Math.max(0, Math.min(b.width, O.x)),
      y: Math.max(0, Math.min(b.height, O.y)),
      timeMs: Math.round(T.timeStamp),
      pressure: T.pressure
    }), m([...o.current]);
  }, { color: k, width: v } = u.config.brush;
  return /* @__PURE__ */ j.jsxs("g", { transform: \`translate(\${g.x} \${g.y})\`, children: [
    [...i.strokes.map((T) => T.points), d].map((T, z) => /* @__PURE__ */ j.jsx(
      "polyline",
      {
        points: T.map((O) => O.x + "," + O.y).join(" "),
        fill: "none",
        stroke: k,
        strokeWidth: v,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        pointerEvents: "none"
      },
      z
    )),
    /* @__PURE__ */ j.jsx(
      "rect",
      {
        width: b.width,
        height: b.height,
        fill: "transparent",
        className: "cs-player__drawing-area",
        onPointerDown: (T) => {
          T.isPrimary && (o.current = [], T.currentTarget.setPointerCapture(T.pointerId), p(T));
        },
        onPointerMove: p,
        onPointerUp: (T) => {
          p(T), o.current?.length && r({ points: o.current }), o.current = null, m([]);
        },
        onPointerCancel: () => {
          o.current = null, m([]);
        }
      }
    )
  ] });
}
const a1 = De.createContext(null);
function cv(u) {
  const i = De.useContext(a1), [c, r] = De.useState();
  return De.useEffect(() => {
    if (!u || !i) return;
    let o = !1, d;
    return i.get(u).then((m) => {
      m && !o && (d = URL.createObjectURL(m), r({ id: u, url: d }));
    }).catch(() => r(void 0)), () => {
      o = !0, d && URL.revokeObjectURL(d);
    };
  }, [u, i]), !i && u ? "./assets/" + encodeURIComponent(u) : c && c.id === u ? c.url : void 0;
}
function i1({
  item: u,
  asset: i,
  sceneTime: c,
  playing: r
}) {
  const o = cv(i.source.blobId), d = De.useRef(null), [m, g] = De.useState(""), [b, p] = De.useState(!1), { range: k, settings: v } = u.clip, T = c - k.startMs, z = k.endMs - c, O = v.sourceRange.endMs - v.sourceRange.startMs, q = T * v.playbackRate, H = r && T >= 0 && z > 0 && O > 0 && (v.loop || q < O) && !v.muted && !u.track.audio?.muted, Y = (v.sourceRange.startMs + (v.loop ? q % O : q)) / 1e3, ee = Math.min(
    1,
    Math.max(
      0,
      v.volume * Math.min(
        1,
        v.fadeInMs ? T / v.fadeInMs : 1,
        v.fadeOutMs ? z / v.fadeOutMs : 1
      )
    )
  );
  return De.useEffect(() => {
    const R = d.current;
    !R || !b || !H || (R.volume = ee, R.playbackRate = v.playbackRate, (Math.abs(R.currentTime - Y) > 0.12 || R.paused) && (R.currentTime = Math.max(0, Y)));
  }, [b, H, Y, ee, v.playbackRate]), De.useEffect(() => {
    const R = d.current;
    if (!R || !b || !H) return;
    let le = !1;
    return R.play().then(() => {
      le || g("");
    }).catch(() => {
      le || g("Audio unavailable: " + i.name);
    }), () => {
      le = !0, R.pause();
    };
  }, [b, H, i.name, o]), /* @__PURE__ */ j.jsxs(j.Fragment, { children: [
    /* @__PURE__ */ j.jsx(
      "audio",
      {
        ref: d,
        src: o,
        preload: "auto",
        onLoadedData: () => p(!0),
        onEmptied: () => p(!1),
        onError: () => g("Could not load " + i.name)
      }
    ),
    H && m && /* @__PURE__ */ j.jsx("span", { role: "status", children: m })
  ] });
}
const l1 = (u) => u.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), rv = (...u) => u.filter((i, c, r) => !!i && i.trim() !== "" && r.indexOf(i) === c).join(" ").trim();
var s1 = {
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
const u1 = De.forwardRef(
  ({
    color: u = "currentColor",
    size: i = 24,
    strokeWidth: c = 2,
    absoluteStrokeWidth: r,
    className: o = "",
    children: d,
    iconNode: m,
    ...g
  }, b) => De.createElement(
    "svg",
    {
      ref: b,
      ...s1,
      width: i,
      height: i,
      stroke: u,
      strokeWidth: r ? Number(c) * 24 / Number(i) : c,
      className: rv("lucide", o),
      ...g
    },
    [
      ...m.map(([p, k]) => De.createElement(p, k)),
      ...Array.isArray(d) ? d : [d]
    ]
  )
);
const ls = (u, i) => {
  const c = De.forwardRef(
    ({ className: r, ...o }, d) => De.createElement(u1, {
      ref: d,
      iconNode: i,
      className: rv(\`lucide-\${l1(u)}\`, r),
      ...o
    })
  );
  return c.displayName = \`\${u}\`, c;
};
const c1 = [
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
], r1 = ls("Bug", c1);
const o1 = [
  ["path", { d: "M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z", key: "131961" }],
  ["path", { d: "M19 10v2a7 7 0 0 1-14 0v-2", key: "1vc78b" }],
  ["line", { x1: "12", x2: "12", y1: "19", y2: "22", key: "x3vr5v" }]
], f1 = ls("Mic", o1);
const d1 = [
  ["rect", { x: "14", y: "4", width: "4", height: "16", rx: "1", key: "zuxfzm" }],
  ["rect", { x: "6", y: "4", width: "4", height: "16", rx: "1", key: "1okwgv" }]
], h1 = ls("Pause", d1);
const m1 = [["polygon", { points: "6 3 20 12 6 21 6 3", key: "1oa8hb" }]], g1 = ls("Play", m1);
const v1 = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
], Lg = ls("RotateCcw", v1), y1 = 12, p1 = 1e3;
function b1(u, i) {
  if (!u)
    return { ok: !1, code: "unavailable", message: \`Activity run not initialized for built-in key \${i}\` };
  switch (i) {
    case "attempts":
      return { ok: !0, value: u.attempts };
    case "correctCount":
      return { ok: !0, value: u.correctCount };
    case "incorrectCount":
      return { ok: !0, value: u.incorrectCount };
    case "completed":
      return { ok: !0, value: u.status === "completed" };
    case "lastAnswer":
      return u.lastAnswer !== void 0 ? { ok: !0, value: u.lastAnswer } : { ok: !1, code: "unavailable", message: "No answer recorded yet" };
    case "selectedCount":
      return u.kind === "tapClick" ? { ok: !0, value: u.selectedIds.length } : u.kind === "multipleChoice" ? { ok: !0, value: u.selectedOptionIds.length } : { ok: !0, value: 0 };
    case "count":
      return u.kind === "counting" ? { ok: !0, value: u.count } : u.kind === "tapClick" ? { ok: !0, value: u.tapHistory.length } : { ok: !0, value: 0 };
    case "progress":
      return u.kind === "drawingTracing" ? { ok: !0, value: Math.round(u.coverage * 100) } : { ok: !0, value: u.status === "completed" ? 100 : 0 };
    case "accuracy":
      return u.kind === "drawingTracing" ? { ok: !0, value: Math.round(u.accuracy * 100) } : { ok: !0, value: u.attempts > 0 ? Math.round(u.correctCount / u.attempts * 100) : 0 };
    case "elapsedMs":
      return { ok: !0, value: 0 };
  }
}
function is(u, i, c) {
  switch (u.kind) {
    case "literal":
      return { ok: !0, value: u.value };
    case "variable": {
      const r = i.variables[u.variableId];
      return r ? { ok: !0, value: c.variables[u.variableId] ?? r.initial } : { ok: !1, code: "missing-reference", message: \`Variable \${u.variableId} missing\` };
    }
    case "list": {
      const r = i.lists[u.listId];
      if (!r) return { ok: !1, code: "missing-reference", message: \`List \${u.listId} missing\` };
      const o = c.lists[u.listId] ?? r.initial;
      return { ok: !0, value: u.read === "length" ? o.length : o };
    }
    case "timer": {
      const r = i.timers[u.timerId];
      if (!r) return { ok: !1, code: "missing-reference", message: \`Timer \${u.timerId} missing\` };
      const o = c.timers[u.timerId] ?? { running: !1, elapsedMs: 0 };
      if (u.read === "running") return { ok: !0, value: o.running };
      if (u.read === "elapsed") return { ok: !0, value: o.elapsedMs };
      const d = r.endMs ?? r.initialMs;
      return { ok: !0, value: Math.max(0, d - o.elapsedMs) };
    }
    case "builtIn":
      return b1(c.activities[u.activityId], u.key);
  }
}
function Wi(u, i, c, r = 0) {
  if (r > y1)
    return { ok: !1, code: "limit-exceeded", message: "Condition nesting exceeds limit" };
  switch (u.kind) {
    case "not": {
      const o = Wi(u.child, i, c, r + 1);
      return o.ok ? { ok: !0, value: !o.value } : o;
    }
    case "all": {
      if (u.children.length === 0)
        return { ok: !1, code: "unsupported-operation", message: "Empty ALL condition group" };
      for (const o of u.children) {
        const d = Wi(o, i, c, r + 1);
        if (!d.ok) return d;
        if (!d.value) return { ok: !0, value: !1 };
      }
      return { ok: !0, value: !0 };
    }
    case "any": {
      if (u.children.length === 0)
        return { ok: !1, code: "unsupported-operation", message: "Empty ANY condition group" };
      for (const o of u.children) {
        const d = Wi(o, i, c, r + 1);
        if (!d.ok) return d;
        if (d.value) return { ok: !0, value: !0 };
      }
      return { ok: !0, value: !1 };
    }
    case "compare": {
      const o = is(u.left, i, c);
      if (!o.ok) return o;
      const d = is(u.right, i, c);
      if (!d.ok) return d;
      const m = o.value, g = d.value;
      if (u.op === "contains")
        return Array.isArray(m) ? { ok: !0, value: m.includes(g) } : typeof m == "string" && typeof g == "string" ? { ok: !0, value: m.includes(g) } : { ok: !1, code: "type-mismatch", message: "contains requires list or string" };
      if (typeof m != typeof g)
        return { ok: !1, code: "type-mismatch", message: \`Cannot compare \${typeof m} with \${typeof g}\` };
      switch (u.op) {
        case "eq":
          return { ok: !0, value: m === g };
        case "neq":
          return { ok: !0, value: m !== g };
        case "gt":
          return typeof m == "number" && typeof g == "number" ? { ok: !0, value: m > g } : { ok: !1, code: "type-mismatch", message: "gt requires numbers" };
        case "gte":
          return typeof m == "number" && typeof g == "number" ? { ok: !0, value: m >= g } : { ok: !1, code: "type-mismatch", message: "gte requires numbers" };
        case "lt":
          return typeof m == "number" && typeof g == "number" ? { ok: !0, value: m < g } : { ok: !1, code: "type-mismatch", message: "lt requires numbers" };
        case "lte":
          return typeof m == "number" && typeof g == "number" ? { ok: !0, value: m <= g } : { ok: !1, code: "type-mismatch", message: "lte requires numbers" };
      }
    }
  }
}
function _1(u, i, c) {
  switch (u.type) {
    case "modifyVariable": {
      const r = i.variables[u.variableId];
      if (!r) return { ok: !1, code: "missing-reference", message: \`Variable \${u.variableId} not found\` };
      const o = c.variables[u.variableId] ?? r.initial, d = is(u.value, i, c);
      if (!d.ok) return d;
      const m = d.value;
      if (u.op === "set") {
        if (typeof m != typeof r.initial)
          return { ok: !1, code: "type-mismatch", message: "Operand type mismatch" };
        let p = m;
        if (r.valueType === "number" && typeof p == "number") {
          if (!Number.isFinite(p)) return { ok: !1, code: "invalid-number", message: "Non-finite number" };
          r.min !== void 0 && (p = Math.max(r.min, p)), r.max !== void 0 && (p = Math.min(r.max, p));
        }
        return c.variables[u.variableId] = p, {
          ok: !0,
          value: {
            changed: o !== p,
            dataId: u.variableId,
            previous: o,
            next: p,
            reason: o === p ? "same-value" : void 0
          }
        };
      }
      if (r.valueType !== "number" || typeof o != "number" || typeof m != "number")
        return { ok: !1, code: "type-mismatch", message: "Arithmetic requires number variable and operand" };
      if (!Number.isFinite(m))
        return { ok: !1, code: "invalid-number", message: "Non-finite operand" };
      let g = o;
      if (u.op === "increase") g = o + m;
      else if (u.op === "decrease") g = o - m;
      else if (u.op === "multiply") g = o * m;
      else if (u.op === "divide") {
        if (m === 0) return { ok: !1, code: "division-by-zero", message: "Cannot divide by zero" };
        g = o / m;
      }
      if (!Number.isFinite(g) || Math.abs(g) > 1e12)
        return { ok: !1, code: "invalid-number", message: "Numeric overflow" };
      let b = g;
      return r.min !== void 0 && (b = Math.max(r.min, b)), r.max !== void 0 && (b = Math.min(r.max, b)), c.variables[u.variableId] = b, {
        ok: !0,
        value: {
          changed: o !== b,
          dataId: u.variableId,
          previous: o,
          next: b,
          numericDelta: b - o,
          reason: o === b ? "same-value" : void 0
        }
      };
    }
    case "resetVariable": {
      const r = i.variables[u.variableId];
      if (!r) return { ok: !1, code: "missing-reference", message: "Variable not found" };
      const o = c.variables[u.variableId] ?? r.initial;
      return c.variables[u.variableId] = r.initial, {
        ok: !0,
        value: {
          changed: o !== r.initial,
          dataId: u.variableId,
          previous: o,
          next: r.initial,
          reason: o === r.initial ? "same-value" : void 0
        }
      };
    }
    case "toggleVariable": {
      const r = i.variables[u.variableId];
      if (!r || r.valueType !== "boolean")
        return { ok: !1, code: "type-mismatch", message: "Toggle requires boolean variable" };
      const o = !!(c.variables[u.variableId] ?? r.initial), d = !o;
      return c.variables[u.variableId] = d, { ok: !0, value: { changed: !0, dataId: u.variableId, previous: o, next: d } };
    }
    case "modifyList": {
      const r = i.lists[u.listId];
      if (!r) return { ok: !1, code: "missing-reference", message: "List not found" };
      const o = [...c.lists[u.listId] ?? r.initial], d = [...o];
      if (u.op === "removeAt")
        return u.index < 0 || u.index >= o.length ? { ok: !1, code: "invalid-index", message: "List index out of bounds" } : (o.splice(u.index, 1), c.lists[u.listId] = o, { ok: !0, value: { changed: !0, dataId: u.listId, previous: d, next: o } });
      const m = is(u.value, i, c);
      if (!m.ok) return m;
      const g = m.value;
      if (u.op === "append") {
        if (!r.allowDuplicates && o.includes(g))
          return { ok: !0, value: { changed: !1, dataId: u.listId, previous: d, next: o, reason: "duplicate-item" } };
        if (o.length >= p1)
          return { ok: !1, code: "limit-exceeded", message: "List item limit reached" };
        o.push(g);
      } else if (u.op === "removeValue") {
        const b = o.indexOf(g);
        if (b === -1)
          return { ok: !0, value: { changed: !1, dataId: u.listId, previous: d, next: o, reason: "missing-item" } };
        o.splice(b, 1);
      } else if (u.op === "insert") {
        if (u.index < 0 || u.index > o.length)
          return { ok: !1, code: "invalid-index", message: "Insert index out of bounds" };
        if (!r.allowDuplicates && o.includes(g))
          return { ok: !0, value: { changed: !1, dataId: u.listId, previous: d, next: o, reason: "duplicate-item" } };
        o.splice(u.index, 0, g);
      } else if (u.op === "replace") {
        if (u.index < 0 || u.index >= o.length)
          return { ok: !1, code: "invalid-index", message: "Replace index out of bounds" };
        o[u.index] = g;
      }
      return c.lists[u.listId] = o, { ok: !0, value: { changed: !0, dataId: u.listId, previous: d, next: o } };
    }
    case "clearList": {
      const r = i.lists[u.listId];
      if (!r) return { ok: !1, code: "missing-reference", message: "List not found" };
      const o = c.lists[u.listId] ?? r.initial;
      return c.lists[u.listId] = [], { ok: !0, value: { changed: o.length > 0, dataId: u.listId, previous: o, next: [] } };
    }
    case "resetList": {
      const r = i.lists[u.listId];
      if (!r) return { ok: !1, code: "missing-reference", message: "List not found" };
      const o = c.lists[u.listId] ?? r.initial;
      return c.lists[u.listId] = [...r.initial], { ok: !0, value: { changed: !0, dataId: u.listId, previous: o, next: [...r.initial] } };
    }
    case "timerControl": {
      if (!i.timers[u.timerId]) return { ok: !1, code: "missing-reference", message: "Timer not found" };
      const o = c.timers[u.timerId] ?? { running: !1, elapsedMs: 0 }, d = { ...o };
      return u.op === "start" || u.op === "resume" ? o.running = !0 : u.op === "pause" || u.op === "stop" ? o.running = !1 : u.op === "reset" && (o.running = !1, o.elapsedMs = 0), c.timers[u.timerId] = o, { ok: !0, value: { changed: !0, dataId: u.timerId, previous: d, next: { ...o } } };
    }
  }
}
function S1(u, i = "", c = "") {
  return u === void 0 ? \`\${i}—\${c}\` : Array.isArray(u) ? \`\${i}\${u.join(", ")}\${c}\` : \`\${i}\${String(u)}\${c}\`;
}
function Kt(u) {
  if (typeof crypto < "u" && typeof crypto.randomUUID == "function")
    return \`\${u}_\${crypto.randomUUID().replace(/-/g, "").slice(0, 12)}\`;
  const i = Math.random().toString(36).slice(2, 10), c = Date.now().toString(36);
  return \`\${u}_\${c}\${i}\`;
}
const Gg = 5e3;
function x1(u, i) {
  const c = u.scenes[i];
  if (!c) return Gg;
  if (c.duration.mode === "fixed")
    return Math.max(33, Math.round(c.duration.endMs));
  let r = 0, o = !1;
  for (const d of c.trackOrder) {
    const m = u.tracks[d];
    if (!(!m || !m.enabled))
      for (const g of m.clipOrder) {
        const b = u.clips[g];
        b && (o = !0, b.range.endMs > r && (r = b.range.endMs));
      }
  }
  for (const d of c.scheduledActionOrder) {
    const m = u.actions[d];
    if (!(!m || !m.enabled) && m.schedule.kind === "sceneTime") {
      o = !0;
      const g = m.schedule.timing.kind === "range" ? m.schedule.timing.range.endMs : m.schedule.timing.atMs;
      g > r && (r = g);
    }
  }
  return o && r > 0 ? r : Gg;
}
function ov(u, i) {
  const c = u.scenes[i];
  if (!c) return null;
  const r = x1(u, i), o = [], d = [], m = [], g = /* @__PURE__ */ new Set([0, r]), b = c.trackOrder.map((O) => u.tracks[O]).filter((O) => !!(O && O.kind === "visual" && O.enabled));
  let p = 0;
  for (let O = b.length - 1; O >= 0; O--) {
    const q = b[O];
    for (const H of q.clipOrder) {
      const Y = u.clips[H];
      !Y || Y.kind !== "visual" || (o.push({
        objectId: Y.objectId,
        clipId: Y.id,
        trackId: q.id,
        range: { ...Y.range },
        stackIndex: p++
      }), g.add(Y.range.startMs), g.add(Y.range.endMs));
    }
  }
  let k = 0;
  for (const O of c.trackOrder) {
    const q = u.tracks[O];
    if (!(!q || !q.enabled)) {
      if (q.kind === "interactive")
        for (const H of q.clipOrder) {
          const Y = u.clips[H];
          if (!Y || Y.kind !== "interactive") continue;
          const ee = u.activities[Y.activityId];
          !ee || !ee.enabled || (m.push({
            clipId: Y.id,
            trackId: q.id,
            activityId: ee.id,
            activity: ee,
            range: { ...Y.range },
            orderIndex: k++
          }), g.add(Y.range.startMs), g.add(Y.range.endMs));
        }
      else if (q.kind === "audio")
        for (const H of q.clipOrder) {
          const Y = u.clips[H];
          !Y || Y.kind !== "audio" || (d.push({ clipId: Y.id, trackId: q.id, clip: Y, track: q }), g.add(Y.range.startMs), g.add(Y.range.endMs));
        }
    }
  }
  const v = [];
  for (const O of c.scheduledActionOrder) {
    const q = u.actions[O];
    !q || !q.enabled || v.push(q);
  }
  const T = Object.values(u.rules).filter((O) => !!(O && O.sceneId === i && O.enabled)).sort((O, q) => q.priority !== O.priority ? q.priority - O.priority : O.id.localeCompare(q.id)), z = Array.from(g).filter((O) => O >= 0 && O <= r).sort((O, q) => O - q);
  return {
    id: i,
    durationMs: r,
    visualItems: o,
    audioItems: d,
    interactiveItems: m,
    scheduledActions: v,
    rules: T,
    boundaries: z
  };
}
function T1(u) {
  const i = {};
  for (const c of u.sceneOrder) {
    const r = ov(u, c);
    r && (i[c] = r);
  }
  return {
    projectId: u.id,
    revision: u.revision,
    sceneOrder: [...u.sceneOrder],
    scenes: i
  };
}
function Qg(u, i) {
  return Object.values(u.clips).find((c) => c?.kind === "visual" && c.objectId === i);
}
function zn(u, i, c) {
  return Math.max(i, Math.min(c, u));
}
function X(u, i, c) {
  return u + (i - u) * c;
}
function Qo(u) {
  let i = u + 1831565813 | 0;
  return i = Math.imul(i ^ i >>> 15, i | 1), i ^= i + Math.imul(i ^ i >>> 7, i | 61), ((i ^ i >>> 14) >>> 0) / 4294967296;
}
function Te(u, i) {
  const c = zn(i, 0, 1);
  if (u.length === 0) return 0;
  if (c <= u[0][0]) return u[0][1];
  for (let r = 1; r < u.length; r++) {
    const [o, d] = u[r - 1], [m, g] = u[r];
    if (c <= m) {
      const b = (c - o) / Math.max(1e-4, m - o), p = b * b * (3 - 2 * b);
      return X(d, g, p);
    }
  }
  return u[u.length - 1][1];
}
function A1(u, i) {
  if (!u) return [];
  const c = u.split(\`
\`), r = [];
  for (let o = 0; o < c.length; o++) {
    const d = c[o] ?? "";
    if (i === "line") {
      r.push({ text: d || " ", lineIndex: o });
      continue;
    }
    if (typeof Intl < "u" && "Segmenter" in Intl) {
      const m = new Intl.Segmenter(void 0, {
        granularity: i === "word" ? "word" : "grapheme"
      });
      for (const g of m.segment(d))
        r.push({ text: g.segment, lineIndex: o });
    } else if (i === "word")
      for (const m of d.split(/(\\s+)/))
        m && r.push({ text: m, lineIndex: o });
    else
      for (const m of Array.from(d))
        r.push({ text: m, lineIndex: o });
  }
  return r;
}
function E1(u, i, c) {
  const r = Array.from({ length: u }, (o, d) => d);
  if (i === "reverse") return r.reverse();
  if (i === "random")
    for (let o = r.length - 1; o > 0; o--) {
      const d = Math.floor(Qo(c + o * 31) * (o + 1)), m = r[o];
      r[o] = r[d], r[d] = m;
    }
  return r;
}
function M1(u, i, c, r, o) {
  switch (r.channel) {
    case "position": {
      const d = r.distance;
      if (r.mode === "custom")
        (r.axis === "x" || r.axis === "both") && (u.transform.position.x = X(r.startX, r.endX, o)), (r.axis === "y" || r.axis === "both") && (u.transform.position.y = X(r.startY, r.endY, o));
      else {
        const m = r.direction === "left" ? -d : r.direction === "right" ? d : 0, g = r.direction === "top" ? -d : r.direction === "bottom" ? d : 0, b = r.mode === "in" ? 1 - o : o;
        u.offsetX += m * b, u.offsetY += g * b;
      }
      break;
    }
    case "scale": {
      if (r.mode === "custom") {
        const d = X(r.startX / 100, r.endX / 100, o), m = X(r.startY / 100, r.endY / 100, o), g = i.scale?.x ?? 1, b = i.scale?.y ?? 1;
        u.transform.scale = {
          x: r.axis === "y" ? g : d,
          y: r.axis === "x" ? b : m
        };
      } else {
        const d = r.amountPct / 100, m = r.mode === "in" ? X(d, 1, o) : X(1, d, o);
        u.squashX *= m, u.squashY *= m;
      }
      break;
    }
    case "rotation": {
      if (r.mode === "custom")
        u.transform.rotationDeg = X(r.startDeg, r.endDeg, o);
      else {
        const d = r.direction === "ccw" ? -1 : 1, m = r.mode === "in" ? X(-d * r.amountDeg, 0, o) : X(0, d * r.amountDeg, o);
        u.offsetRotationDeg += m;
      }
      break;
    }
    case "size": {
      if (r.mode === "custom")
        u.transform.size = {
          width: r.axis === "y" ? i.size.width : Math.max(16, X(r.startW, r.endW, o)),
          height: r.axis === "x" ? i.size.height : Math.max(16, X(r.startH, r.endH, o))
        };
      else {
        const d = Math.max(0, r.amountPx), m = Math.max(16, i.size.width - d), g = Math.max(16, i.size.height - d);
        u.transform.size = {
          width: r.mode === "in" ? X(m, i.size.width, o) : X(i.size.width, m, o),
          height: r.mode === "in" ? X(g, i.size.height, o) : X(i.size.height, g, o)
        };
      }
      break;
    }
    case "opacity": {
      if (r.mode === "custom")
        u.opacity = zn(X(r.startPct / 100, r.endPct / 100, o), 0, 1);
      else {
        const d = zn(r.amountPct / 100, 0, 1), m = r.mode === "in" ? X(d, 1, o) : X(1, d, o);
        u.opacity = zn(c * m, 0, 1);
      }
      break;
    }
  }
}
function k1(u, i, c) {
  const r = i.distance ?? 200, o = i.amount ?? 1, d = i.presetId.split(".").pop() ?? "";
  if (i.category === "enter") {
    switch (d) {
      case "burst":
        u.squashX *= Te([[0, 0.35], [0.65, 1.15 * o], [1, 1]], c), u.squashY *= Te([[0, 0.35], [0.65, 1.15 * o], [1, 1]], c), u.opacity *= Te([[0, 0], [0.4, 1], [1, 1]], c);
        break;
      case "ignite":
        u.squashX *= Te([[0, 0.85], [0.5, 1.08 * o], [1, 1]], c), u.squashY *= Te([[0, 0.85], [0.5, 1.08 * o], [1, 1]], c), u.offsetRotationDeg += Math.sin(c * Math.PI * 3) * (1 - c) * 6 * o, u.opacity *= Te([[0, 0], [0.45, 0.65], [1, 1]], c);
        break;
      case "sweep":
        u.offsetX += X(-r, 0, c), u.opacity *= c;
        break;
      case "slam":
        u.offsetY += Te([[0, -r], [0.7, 0], [1, 0]], c), u.squashY *= Te([[0, 1], [0.7, 0.85], [1, 1]], c), u.squashX *= Te([[0, 1], [0.7, 1.1], [1, 1]], c);
        break;
      case "descend":
        u.offsetY += X(-r, 0, c), u.opacity *= c;
        break;
      case "magnify":
        u.squashX *= X(1.5 * o, 1, c), u.squashY *= X(1.5 * o, 1, c), u.opacity *= c;
        break;
      case "glide":
        u.offsetX += X(-r, 0, c), u.opacity *= c;
        break;
      case "drop":
        u.offsetY += Te([[0, -r], [0.6, 0], [0.8, -0.12 * r], [1, 0]], c);
        break;
      case "reveal":
        u.squashX *= X(0.95, 1, c), u.squashY *= X(0.95, 1, c), u.opacity *= c;
        break;
      case "rise":
        u.offsetY += X(r, 0, c), u.opacity *= c;
        break;
      case "tip":
        u.offsetRotationDeg += X(-25 * o, 0, c), u.opacity *= c;
        break;
      case "feather":
        u.offsetX += Te([[0, -0.2 * r], [0.5, 0.1 * r], [1, 0]], c), u.offsetY += Te([[0, -0.5 * r], [0.5, -0.2 * r], [1, 0]], c), u.offsetRotationDeg += Te([[0, -8], [0.5, 4], [1, 0]], c), u.opacity *= c;
        break;
    }
    return;
  }
  if (i.category === "cycle") {
    const m = Math.max(1, Math.round(i.repeatCount ?? 1)), g = c * m % 1 === 0 && c > 0 ? c >= 1 ? 1 : 0 : c * m % 1;
    switch (d) {
      case "crank":
        u.offsetRotationDeg += Te([[0, 0], [0.35, 20 * o], [0.7, -10 * o], [1, 0]], g);
        break;
      case "press":
        u.squashX *= Te([[0, 1], [0.5, 0.9], [1, 1]], g), u.squashY *= Te([[0, 1], [0.5, 0.85], [1, 1]], g);
        break;
      case "pop":
        u.squashX *= Te([[0, 1], [0.4, 1.2 * o], [0.75, 0.96], [1, 1]], g), u.squashY *= Te([[0, 1], [0.4, 1.2 * o], [0.75, 0.96], [1, 1]], g);
        break;
      case "scoot":
        u.offsetX += Te([[0, 0], [0.5, 0.25 * r], [1, 0]], g);
        break;
      case "spin":
        u.offsetRotationDeg += 360 * m * c;
        break;
      case "flip":
        u.squashX *= Te([[0, 1], [0.5, -1], [1, 1]], g);
        break;
      case "tick":
        u.offsetRotationDeg += Te([[0, 0], [0.25, 12 * o], [0.5, 0], [0.75, -12 * o], [1, 0]], g);
        break;
      case "creep":
        u.offsetX += Te([[0, 0], [0.4, 0.15 * r], [0.7, 0.2 * r], [1, 0]], g);
        break;
      case "float":
        u.offsetY += Te([[0, 0], [0.5, -0.25 * r], [1, 0]], g);
        break;
      case "orbit": {
        const b = 0.25 * r, p = g * Math.PI * 2;
        u.offsetX += Math.sin(p) * b, u.offsetY += (1 - Math.cos(p)) * b;
        break;
      }
      case "breathe": {
        const b = Te([[0, 1], [0.5, 1.06 * o], [1, 1]], g);
        u.squashX *= b, u.squashY *= b, u.opacity *= Te([[0, 1], [0.5, 0.85], [1, 1]], g);
        break;
      }
      case "pulse": {
        const b = Te([[0, 1], [0.5, 1.12 * o], [1, 1]], g);
        u.squashX *= b, u.squashY *= b;
        break;
      }
    }
    return;
  }
  if (i.category === "exit")
    switch (d) {
      case "launch":
        u.offsetY += X(0, -r, c), u.squashX *= X(1, 0.8, c), u.squashY *= X(1, 0.8, c), u.opacity *= 1 - c;
        break;
      case "vanish":
        u.opacity *= 1 - c;
        break;
      case "flick":
        u.offsetRotationDeg += Te([[0, 0], [0.35, -12], [1, 35]], c), u.offsetX += X(0, 0.5 * r, c), u.offsetY += X(0, -0.2 * r, c), u.opacity *= 1 - c;
        break;
      case "swipe":
        u.offsetX += X(0, r, c), u.opacity *= 1 - c;
        break;
      case "poof":
        u.squashX *= X(1, 1.3 * o, c), u.squashY *= X(1, 1.3 * o, c), u.opacity *= 1 - c;
        break;
      case "deflate":
        u.squashX *= X(1, 0.35, c), u.squashY *= X(1, 0.15, c), u.opacity *= 1 - c;
        break;
      case "fling":
        u.offsetX += X(0, r, c), u.offsetY += X(0, -0.5 * r, c), u.offsetRotationDeg += X(0, 90, c), u.opacity *= 1 - c;
        break;
      case "splat":
        u.squashX *= X(1, 1.25, c), u.squashY *= X(1, 0.15, c), u.opacity *= 1 - c;
        break;
      case "evaporate":
        u.offsetY += X(0, -0.3 * r, c), u.squashX *= X(1, 1.12, c), u.squashY *= X(1, 1.12, c), u.opacity *= 1 - c;
        break;
      case "recede":
        u.squashX *= X(1, 0.4, c), u.squashY *= X(1, 0.4, c), u.opacity *= 1 - c;
        break;
      case "sink":
        u.offsetY += X(0, r, c), u.opacity *= 1 - c;
        break;
      case "tumble":
        u.offsetX += X(0, 0.5 * r, c), u.offsetY += X(0, 0.5 * r, c), u.offsetRotationDeg += X(0, 180, c), u.opacity *= 1 - c;
        break;
    }
}
function O1(u, i, c, r) {
  const o = c.animateBy ?? "character", d = c.order ?? (c.category === "text-exit" ? "reverse" : "forward"), m = zn(c.stagger ?? 0.55, 0, 0.85), g = c.amount ?? 1, b = c.presetId.split(".").pop() ?? "", p = c.category === "text-exit", k = A1(u, o);
  if (k.length === 0) return [];
  const v = E1(k.length, d, c.seed), T = Math.max(1, k.length - 1), z = Math.max(10, i);
  return k.map((O, q) => {
    const H = v[q], Y = k.length === 1 ? 0 : H / T * m, ee = zn((r - Y) / Math.max(0.01, 1 - m), 0, 1), R = p ? 1 - ee : ee, le = Qo(c.seed + q * 97);
    let me = 0, ye = 0, G = 0, W = 1, je = R;
    switch (b) {
      case "typewriter":
      case "scritto":
        je = R >= 0.5 ? 1 : 0;
        break;
      case "magnify":
        W = X(1.6 * g, 1, R);
        break;
      case "rise":
        ye = X(0.7 * z * g, 0, R);
        break;
      case "glitch-rise":
        ye = X(0.7 * z * g, 0, R), me = R < 0.85 ? (le - 0.5) * 0.4 * z * (1 - R) : 0, je = R < 0.3 && le > 0.5 ? 0.2 : R;
        break;
      case "arc":
        me = Math.sin(R * Math.PI) * 0.5 * z * (1 - R), ye = X(0.8 * z, 0, R), G = X(-18, 0, R);
        break;
      case "cartoon":
        W = Te([[0, 0.4], [0.65, 1.2], [1, 1]], R), G = X(-12, 0, R), je = zn(R * 2, 0, 1);
        break;
      case "error":
        me = Math.sin(R * Math.PI * 4) * 0.25 * z * (1 - R), je = R;
        break;
      case "focus":
      case "soft-focus":
      case "random-focus":
        W = X(0.9, 1, R);
        break;
      case "slide":
        me = X(-0.8 * z * g, 0, R);
        break;
      case "twist":
        G = X(-65 * g, 0, R), W = X(0.7, 1, R);
        break;
      case "spring":
        ye = Te([[0, 0.9 * z], [0.6, -0.15 * z], [0.85, 0.05 * z], [1, 0]], R);
        break;
      case "domino":
        G = X(-80 * g, 0, R);
        break;
      case "domino-glide":
        G = X(-80 * g, 0, R), me = X(-0.4 * z, 0, R);
        break;
      case "swoop":
        me = X(-1.2 * z, 0, R), ye = Math.sin(R * Math.PI) * -0.5 * z;
        break;
      case "glitch":
        me = R < 0.9 ? (le - 0.5) * 0.5 * z * (1 - R) : 0, ye = R < 0.9 ? (Qo(c.seed + q * 53) - 0.5) * 0.3 * z * (1 - R) : 0;
        break;
      case "rain":
      case "random-rain":
        ye = X(-1.5 * z * g, 0, R);
        break;
      case "word-spin":
      case "spin":
        G = X(b === "word-spin" ? 180 : 360, 0, R);
        break;
      case "pivot":
        G = X(-45, 0, R);
        break;
      case "popcorn":
        W = Te([[0, 0.2], [0.65, 1.3], [1, 1]], R);
        break;
      case "vortex":
        me = Math.cos(R * Math.PI * 2) * 0.8 * z * (1 - R), ye = Math.sin(R * Math.PI * 2) * 0.8 * z * (1 - R), G = X(240, 0, R);
        break;
      case "moonwalk":
        me = Te([[0, 0.8 * z], [0.7, -0.15 * z], [1, 0]], R);
        break;
      case "evaporate":
        ye = X(0.5 * z, 0, R), W = X(1.15, 1, R);
        break;
      case "snap-zoom":
        W = Te([[0, 2], [0.7, 0.9], [1, 1]], R);
        break;
      case "typequake":
        ye = Math.sin(R * Math.PI * 3) * 0.25 * z * (1 - R), G = Math.cos(R * Math.PI * 3) * 10 * (1 - R);
        break;
      case "grand-finale":
        W = Te([[0, 0.3], [0.6, 1.25], [1, 1]], R), G = X((le - 0.5) * 40, 0, R);
        break;
      case "spotlight":
        W = Te([[0, 0.85], [0.5, 1.15], [1, 1]], R);
        break;
      case "pulse-train":
        W = Te([[0, 1], [0.5, 1.25], [1, 1]], R), je = 1;
        break;
      case "aftershock":
        me = Math.sin(R * Math.PI * 4) * 0.3 * z * (1 - R), ye = Math.cos(R * Math.PI * 3) * 0.2 * z * (1 - R);
        break;
      case "scootch":
        me = Te([[0, -0.6 * z], [0.5, -0.2 * z], [1, 0]], R);
        break;
      case "fall":
        ye = Te([[0, -1 * z], [0.75, 0.1 * z], [1, 0]], R);
        break;
    }
    return {
      text: O.text,
      lineIndex: O.lineIndex,
      offsetX: me,
      offsetY: ye,
      rotationDeg: G,
      scale: W,
      opacity: zn(je, 0, 1)
    };
  });
}
function z1(u, i, c, r, o, d, m, g, b = 24) {
  const p = r.kind === "preset" && r.category === "cycle" ? zn(o, 0, 1) : m(d, zn(o, 0, 1));
  if (r.kind === "basic") {
    M1(u, i, c, r, p);
    return;
  }
  if (r.category === "text-enter" || r.category === "text-exit") {
    g !== void 0 && (u.textUnits = O1(g, b, r, p));
    return;
  }
  k1(u, r, p);
}
const Kg = {
  slow: 4,
  normal: 8,
  fast: 12
}, N1 = {
  slow: 1,
  normal: 2,
  fast: 3
}, C1 = {
  slow: 3,
  normal: 6,
  fast: 9
};
function Ko(u, i) {
  const c = Math.max(0, Math.min(1, i));
  if (c === 0 || c === 1 || u === "linear") return c;
  if (u === "hold") return c >= 1 ? 1 : 0;
  const [r, o, d, m] = u === "easeIn" ? [0.42, 0, 1, 1] : u === "easeOut" ? [0, 0, 0.58, 1] : [0.42, 0, 0.58, 1];
  let g = 0, b = 1;
  for (let v = 0; v < 16; v++) {
    const T = (g + b) * 0.5, z = 1 - T;
    3 * z * z * T * r + 3 * z * T * T * d + T * T * T < c ? g = T : b = T;
  }
  const p = (g + b) * 0.5, k = 1 - p;
  return 3 * k * k * p * o + 3 * k * p * p * m + p * p * p;
}
function Jt(u, i, c) {
  return u + (i - u) * c;
}
function D1(u, i) {
  const c = u.filter((o) => typeof o.value == "number" && Number.isFinite(o.value)).sort((o, d) => o.timeMs - d.timeMs), r = c[0];
  if (r) {
    if (i <= r.timeMs) return Number(r.value);
    for (let o = 1; o < c.length; o++) {
      const d = c[o], m = c[o - 1];
      if (i <= d.timeMs) return Jt(Number(m.value), Number(d.value), Ko(m.easingToNext, (i - m.timeMs) / Math.max(1, d.timeMs - m.timeMs)));
    }
    return Number(c[c.length - 1].value);
  }
}
function R1(u, i) {
  const c = u.filter((o) => typeof o.value == "string" && o.value.length > 0).sort((o, d) => o.timeMs - d.timeMs);
  let r;
  for (const o of c)
    if (o.timeMs <= i) r = String(o.value);
    else break;
  return r;
}
function j1(u, i) {
  const c = [];
  for (const z of u)
    if (z.command.kind === "M" || z.command.kind === "L")
      c.push(z.command.to);
    else if (z.command.kind === "Q") {
      const O = c[c.length - 1] ?? { x: 0, y: 0 }, q = z.command.control, H = z.command.to;
      for (let Y = 1; Y <= 8; Y++) {
        const ee = Y / 8, R = 1 - ee;
        c.push({
          x: R * R * O.x + 2 * R * ee * q.x + ee * ee * H.x,
          y: R * R * O.y + 2 * R * ee * q.y + ee * ee * H.y
        });
      }
    } else if (z.command.kind === "C") {
      const O = c[c.length - 1] ?? { x: 0, y: 0 }, { control1: q, control2: H, to: Y } = z.command;
      for (let ee = 1; ee <= 12; ee++) {
        const R = ee / 12, le = 1 - R;
        c.push({
          x: le ** 3 * O.x + 3 * le ** 2 * R * q.x + 3 * le * R ** 2 * H.x + R ** 3 * Y.x,
          y: le ** 3 * O.y + 3 * le ** 2 * R * q.y + 3 * le * R ** 2 * H.y + R ** 3 * Y.y
        });
      }
    }
  if (c.length === 0) return { point: { x: 0, y: 0 }, angleDeg: 0 };
  if (c.length === 1) return { point: c[0], angleDeg: 0 };
  const r = [0];
  let o = 0;
  for (let z = 1; z < c.length; z++)
    o += Math.hypot(c[z].x - c[z - 1].x, c[z].y - c[z - 1].y), r.push(o);
  if (o <= 0) return { point: c[0], angleDeg: 0 };
  const d = Math.max(0, Math.min(1, i)) * o;
  let m = 0;
  for (let z = 1; z < r.length; z++)
    if (r[z] >= d) {
      m = z - 1;
      break;
    }
  const g = c[m], b = c[Math.min(c.length - 1, m + 1)], p = r[m], k = Math.max(1e-4, r[Math.min(r.length - 1, m + 1)] - p), v = (d - p) / k, T = Math.atan2(b.y - g.y, b.x - g.x) * 180 / Math.PI;
  return {
    point: { x: Jt(g.x, b.x, v), y: Jt(g.y, b.y, v) },
    angleDeg: T
  };
}
function U1(u, i) {
  if (i >= 1) return u;
  if (i <= 0) return "";
  if (typeof Intl < "u" && "Segmenter" in Intl) {
    const r = new Intl.Segmenter(void 0, { granularity: "grapheme" }), o = Array.from(r.segment(u), (m) => m.segment), d = Math.floor(o.length * i);
    return o.slice(0, d).join("");
  }
  const c = Array.from(u);
  return c.slice(0, Math.floor(c.length * i)).join("");
}
function Uu(u, i, c, r, o, d, m, g) {
  const b = o > 0 ? Math.max(0, Math.min(1, r / o)) : 1, p = c.schedule.timing.kind === "range" ? c.schedule.timing.easing : "linear", k = Ko(p, b);
  if (!(d && c.endBehavior === "restore"))
    switch (c.category) {
      case "motion": {
        const v = c.spec;
        if (v.type === "move") {
          let T = u.transform.position.x, z = u.transform.position.y;
          if (v.destination.kind === "point")
            T = v.destination.position.x, z = v.destination.position.y;
          else if (v.destination.kind === "object") {
            const O = m.objects[v.destination.objectId];
            O && (T = O.transform.position.x + v.destination.offset.x, z = O.transform.position.y + v.destination.offset.y);
          } else if (v.destination.kind === "direction") {
            const O = v.destination.angleDeg * Math.PI / 180;
            T += Math.cos(O) * v.destination.distance, z += Math.sin(O) * v.destination.distance;
          }
          if (u.transform.position = {
            x: Jt(u.transform.position.x, T, k),
            y: Jt(u.transform.position.y, z, k)
          }, v.animationId && !d) {
            const O = m.animations[v.animationId];
            if (O && O.sequence.length >= 2) {
              const q = Math.floor(r * Kg[O.speed] / 1e3) % O.sequence.length;
              u.appearanceBlend = void 0, u.poseId = O.sequence[q];
            }
          }
        } else if (v.type === "rotate") {
          const T = v.direction === "ccw" ? -1 : 1, z = v.mode === "by" ? u.transform.rotationDeg + T * v.angleDeg : v.angleDeg;
          u.transform.rotationDeg = Jt(u.transform.rotationDeg, z, k);
        } else if (v.type === "scale") {
          const T = v.mode === "by" ? u.transform.size.width * v.scaleX : i.size.width * v.scaleX, z = v.mode === "by" ? u.transform.size.height * v.scaleY : i.size.height * v.scaleY;
          u.transform.size = {
            width: Jt(u.transform.size.width, T, k),
            height: Jt(u.transform.size.height, z, k)
          };
        } else if (v.type === "flip")
          k >= 0.5 && (v.axis === "horizontal" ? u.transform.flipX = !u.transform.flipX : u.transform.flipY = !u.transform.flipY);
        else if (v.type === "returnToPosition") {
          const T = v.targetKind === "point" && v.point ? v.point : i.position;
          u.transform.position = {
            x: Jt(u.transform.position.x, T.x, k),
            y: Jt(u.transform.position.y, T.y, k)
          };
        } else if (v.type === "bounce" && !d) {
          const T = N1[v.speed], z = r * T / 1e3;
          if (v.direction === "horizontal") {
            if (u.offsetX += Math.sin(2 * Math.PI * z) * v.distance, v.squashStretch) {
              const O = 1 - 0.12 * Math.cos(2 * Math.PI * z);
              u.squashX *= O, u.squashY *= 1 / O;
            }
          } else {
            const O = v.direction === "down" ? 1 : -1;
            if (u.offsetY += O * Math.abs(Math.sin(Math.PI * z)) * v.distance, v.squashStretch) {
              const q = 1 - 0.12 * Math.cos(2 * Math.PI * z);
              u.squashY *= q, u.squashX *= 1 / q;
            }
          }
        } else if (v.type === "shake" && !d) {
          const T = C1[v.speed], z = r * T / 1e3, O = Math.min(1, r / 50, Math.max(0, (o - r) / 100)), q = Math.sin(2 * Math.PI * z) * v.distance * O;
          (v.axis === "horizontal" || v.axis === "both") && (u.offsetX += q), (v.axis === "vertical" || v.axis === "both") && (u.offsetY += q), v.axis === "rotation" && (u.offsetRotationDeg += q * 0.5);
        } else if (v.type === "moveAlongPath") {
          const T = j1(v.segments, k);
          u.transform.position = T.point, v.orientToPath && (u.transform.rotationDeg = T.angleDeg);
        }
        break;
      }
      case "appearance": {
        const v = c.spec;
        if (v.type === "show" || v.type === "hide") {
          const T = v.type === "show", z = T ? k : 1 - k;
          if (u.visible = T || !d && v.transition.kind !== "instant", !d && v.transition.kind === "fade" && (u.opacity *= z), !d && (v.transition.kind === "scale" || v.transition.kind === "pop")) {
            const O = v.transition.kind === "pop" ? Math.max(0.01, z + Math.sin(z * Math.PI) * 0.38) : Jt(0.05, 1, z);
            u.squashX *= O, u.squashY *= O;
          }
          if (!d && v.transition.kind === "slide") {
            const O = 1 - z, q = v.transition.direction;
            q === "left" || q === "right" ? u.offsetX += O * i.size.width * (q === "left" ? -1 : 1) : u.offsetY += O * i.size.height * (q === "up" ? -1 : 1);
          }
        } else if (v.type === "changeOpacity") {
          const T = c.channelTracks.find((q) => q.property === "opacity")?.keyframes, z = c.schedule.timing, O = T && D1(T, (z.kind === "range" ? z.range.startMs : z.atMs) + r);
          u.opacity = O === void 0 ? v.transition.kind === "instant" ? v.opacity : Jt(u.opacity, v.opacity, k) : Math.max(0, Math.min(1, O));
        } else if (v.type === "changeColor") {
          const T = m.objects[u.objectId], z = T && (T.kind === "text" || T.kind === "shape") ? T.appearance.fills.find((q) => q.enabled)?.paint : void 0, O = u.overrideColor ?? (z?.kind === "solid" ? z.color : void 0);
          v.transition.kind === "fade" && !d && O && /^#[0-9a-f]{6}$/i.test(O) && /^#[0-9a-f]{6}$/i.test(v.color) ? u.overrideColor = "#" + [1, 3, 5].map((q) => Math.round(Jt(parseInt(O.slice(q, q + 2), 16), parseInt(v.color.slice(q, q + 2), 16), k)).toString(16).padStart(2, "0")).join("") : (v.transition.kind === "instant" || k >= 0.5 || d) && (u.overrideColor = v.color);
        } else if (v.type === "changeImage") {
          const T = m.objects[u.objectId], z = u.overrideAssetId ?? (T?.kind === "image" ? T.assetId : void 0);
          v.transition.kind === "fade" && z && z !== v.assetId && !d ? (u.appearanceBlend = { kind: "image", from: z, progress: k }, u.overrideAssetId = v.assetId) : (v.transition.kind === "instant" || k >= 0.5 || d) && (u.appearanceBlend = void 0, u.overrideAssetId = v.assetId);
        } else if (v.type === "changePose") {
          const T = c.channelTracks.find((z) => z.property === "pose")?.keyframes;
          if (T && T.length > 0) {
            const z = c.schedule.timing, O = (z.kind === "range" ? z.range.startMs : z.atMs) + r, q = R1(T, O);
            if (q)
              if (u.appearanceBlend = void 0, m.poses[q])
                u.poseId = q;
              else {
                const H = m.objects[u.objectId], Y = H?.kind === "character" ? m.assets[H.assetId] : void 0;
                Y?.kind === "character" && (u.poseId = Y.defaultPoseId);
              }
          } else {
            const z = u.poseId;
            v.transition.kind === "fade" && z && z !== v.poseId && !d ? (u.appearanceBlend = { kind: "pose", from: z, progress: k }, u.poseId = v.poseId) : (v.transition.kind === "instant" || k >= 0.5 || d) && (u.appearanceBlend = void 0, u.poseId = v.poseId);
          }
        } else v.type === "changeText" ? u.overrideText = v.transition.kind === "reveal" ? U1(v.text, k) : v.text : v.type === "highlight" && !d && (u.highlight = {
          priority: g,
          style: v.style,
          color: v.color,
          intensity: v.intensity * (v.style === "pulse" ? 0.6 + 0.4 * Math.cos(2 * Math.PI * r / 800) : 1),
          width: v.width ?? 4
        });
        break;
      }
      case "character": {
        if (!d) {
          const v = m.animations[c.spec.animationId];
          if (v && v.sequence.length >= 2) {
            const T = Math.floor(r * Kg[v.speed] / 1e3) % v.sequence.length;
            u.appearanceBlend = void 0, u.poseId = v.sequence[T];
          }
        }
        break;
      }
      case "style": {
        const v = m.objects[u.objectId], T = v?.kind === "text" ? v.text : void 0, z = v?.kind === "text" ? v.style.fontSize : 24;
        z1(
          u,
          i,
          v?.opacity ?? 1,
          c.spec,
          b,
          p,
          Ko,
          T,
          z
        );
        break;
      }
    }
}
function w1(u, i, c, r = 0, o = []) {
  const d = u.scenes[i];
  if (!d) return {};
  const m = {};
  for (const b of Object.values(u.objects)) {
    if (!b || b.sceneId !== i) continue;
    const p = Qg(u, b.id), k = p ? c >= p.range.startMs && c < p.range.endMs : !0;
    let v;
    if (b.kind === "character") {
      const T = u.assets[b.assetId];
      v = b.poseOverrideId ?? (T?.kind === "character" ? T.defaultPoseId : void 0);
    }
    m[b.id] = {
      objectId: b.id,
      visible: b.initiallyVisible && k,
      inClipLifetime: k,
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
  let g = 0;
  for (const b of d.scheduledActionOrder) {
    const p = u.actions[b];
    if (!p || !p.enabled || p.target.kind !== "object") continue;
    const k = p.target.objectId, v = m[k], T = u.objects[k];
    if (!v || !T || !v.inClipLifetime) continue;
    let z = c;
    if (p.schedule.kind === "objectTime") {
      const O = Qg(u, p.schedule.ownerObjectId);
      if (!O) continue;
      z = c - O.range.startMs;
    }
    if (p.schedule.timing.kind === "instant")
      z >= p.schedule.timing.atMs && Uu(v, T.transform, p, 1, 1, !0, u, ++g);
    else {
      const { startMs: O, endMs: q } = p.schedule.timing.range, H = p.category === "style" && (p.spec.kind === "basic" && p.spec.mode === "in" || p.spec.kind === "preset" && (p.spec.category === "enter" || p.spec.category === "text-enter"));
      if (z >= O) {
        const Y = Math.min(z - O, q - O), ee = Math.max(1, q - O), R = z >= q;
        Uu(v, T.transform, p, Y, ee, R, u, ++g);
      } else if (H) {
        const Y = Math.max(1, q - O);
        Uu(v, T.transform, p, 0, Y, !1, u, ++g);
      }
    }
  }
  for (const b of o) {
    const p = b.targetObjectId ?? (b.action.target.kind === "object" ? b.action.target.objectId : void 0);
    if (!p) continue;
    const k = m[p], v = u.objects[p];
    if (!k || !v) continue;
    const T = Math.max(0, r - b.startedAtFeedbackMs), z = Math.max(1, b.endAtFeedbackMs - b.startedAtFeedbackMs), O = r >= b.endAtFeedbackMs;
    Uu(k, v.transform, b.action, T, z, O, u, ++g);
  }
  return m;
}
const Jg = 32, $g = 256;
function q1(u, i) {
  if (u.kind !== i.kind) return !1;
  switch (u.kind) {
    case "sceneStarted":
    case "sceneEnded":
      return !0;
    case "objectTapped":
      return i.kind === "objectTapped" && u.objectId === i.objectId;
    case "activityActivated":
    case "answerSubmitted":
    case "activityCompleted":
    case "hintRequested":
    case "activityReset":
    case "activityRetried":
      return "activityId" in i && u.activityId === i.activityId;
    case "validationResult":
      return i.kind === "validationResult" && u.activityId === i.activityId && u.result === i.result;
    case "activityInput":
      return i.kind === "activityInput" && u.activityId === i.activityId && u.event === i.event;
    case "timerElapsed":
      return i.kind === "timerElapsed" && u.timerId === i.timerId;
    case "variableChanged":
      return i.kind === "variableChanged" && u.variableId === i.variableId;
  }
}
function I1(u, i) {
  switch (u.execution) {
    case "everyEvent":
      return null;
    case "oncePerAttempt":
      return \`attempt:\${u.id}:\${i.attemptId ?? i.activationId ?? i.sceneId}\`;
    case "oncePerActivation":
      return \`activation:\${u.id}:\${i.activationId ?? i.sceneId}\`;
    case "oncePerSession":
      return \`session:\${u.id}\`;
  }
}
function Qn(u, i, c, r = {}) {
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
  const o = Object.values(u.rules).filter((g) => !!(g && g.sceneId === c.sceneId && g.enabled)).sort((g, b) => b.priority !== g.priority ? b.priority - g.priority : g.id.localeCompare(b.id));
  let d = 0, m = !1;
  for (const g of o) {
    if (d >= $g) break;
    if (!q1(g.trigger, c.payload)) continue;
    const b = I1(g, c);
    if (b) {
      if (i.completedExecutionKeys.includes(b)) continue;
      i.completedExecutionKeys.push(b);
    }
    let p = !0;
    if (g.condition) {
      const v = Wi(g.condition, u, i);
      if (!v.ok) {
        r.onTrace?.({
          timestampMs: c.feedbackTimeMs,
          kind: "error",
          summary: \`Rule "\${g.name}" condition error: \${v.message}\`
        });
        continue;
      }
      p = v.value;
    }
    r.onTrace?.({
      timestampMs: c.feedbackTimeMs,
      kind: "rule",
      summary: \`Rule "\${g.name}" -> \${p ? "then" : "otherwise"}\`
    });
    const k = p ? g.then : g.otherwise;
    for (const v of k) {
      let T = 0;
      for (const z of v.actionIds) {
        if (d >= $g) break;
        const O = u.actions[z];
        if (!O || !O.enabled) continue;
        d += 1;
        const q = O.schedule.kind === "event" ? O.schedule.delayMs : 0, H = O.schedule.timing.kind === "range" ? O.schedule.timing.range.endMs - O.schedule.timing.range.startMs : 0, Y = c.feedbackTimeMs + q + (v.mode === "sequence" ? T : 0), ee = Y + H;
        if (v.wait === "all" && H > 0 && (m = !0), v.mode === "sequence" && (T += q + H), O.category === "data") {
          const R = _1(O.spec, u, i);
          R.ok && R.value.changed && O.spec.type === "modifyVariable" && r.onVariableChanged?.(O.spec.variableId, c.sceneId, c.depth + 1);
        } else if (O.category === "audio")
          r.onAudioAction?.(O);
        else if (O.category === "navigation")
          r.onNavigationAction?.(O);
        else if (O.category === "activity")
          r.onActivityAction?.(O, c.activityId);
        else {
          const R = O.target.kind === "eventObject" ? c.objectId : O.target.kind === "object" ? O.target.objectId : void 0;
          r.onSpawnVisualAction?.(
            {
              action: O,
              targetObjectId: R,
              startedAtFeedbackMs: Y,
              endAtFeedbackMs: ee
            },
            v.wait
          );
        }
        r.onTrace?.({
          timestampMs: c.feedbackTimeMs,
          kind: "action",
          summary: \`Admitted \${O.category}:\${O.name}\`
        });
      }
    }
  }
  return { blockingFeedbackPending: m, admittedActions: d };
}
function Fg(u, i) {
  const c = [...u];
  let r = i || 1;
  for (let o = c.length - 1; o > 0; o--) {
    r = r * 1664525 + 1013904223 >>> 0;
    const d = r % (o + 1), m = c[o];
    c[o] = c[d], c[d] = m;
  }
  return c;
}
function Wg(u, i) {
  let c = i.normalizeUnicode !== !1 ? u.normalize("NFC") : u;
  return i.ignoreWhitespace ? c = c.trim().replace(/\\s+/g, " ") : c = c.trim(), i.caseSensitive || (c = c.toLocaleLowerCase(i.language || void 0), i.normalizeUnicode !== !1 && (c = c.normalize("NFC"))), c;
}
function H1(u) {
  const i = u.trim();
  if (!/^-?[0-9]+(?:\\.[0-9]+)?$/u.test(i)) return null;
  const c = Number(i);
  return Number.isFinite(c) ? c : null;
}
function Pg(u, i, c) {
  for (const r of i)
    if (r.kind === "number") {
      const o = H1(u);
      if (o !== null && Math.abs(o - r.value) <= r.tolerance) return !0;
    } else {
      const o = Wg(u, c), d = Wg(r.value, c);
      if (o === d) return !0;
    }
  return !1;
}
function fv(u, i) {
  const c = (u % 360 + 360) % 360, r = (i % 360 + 360) % 360, o = Math.abs(c - r);
  return Math.min(o, 360 - o);
}
function ev(u, i, c) {
  const r = {
    activityId: u.id,
    activationId: Kt("actv"),
    attemptId: Kt("att"),
    status: "active",
    attempts: 0,
    correctCount: 0,
    incorrectCount: 0,
    enabledObjectIds: [...u.questionObjectIds],
    startedAtFeedbackMs: c
  };
  switch (u.kind) {
    case "tapClick":
      return { ...r, kind: "tapClick", selectedIds: [], tapHistory: [], exploredIds: [] };
    case "multipleChoice": {
      const o = u.config.options.map((d) => d.id);
      return {
        ...r,
        kind: "multipleChoice",
        selectedOptionIds: [],
        optionOrder: u.config.shuffle ? Fg(o, i) : o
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
        currentOrder: u.config.shuffle ? Fg(u.config.itemIds, i) : [...u.config.itemIds]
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
        placements: u.config.pieces.map((o, d) => ({
          objectId: o.objectId,
          position: u.config.shuffle ? { x: 240 + d % 4 * 220, y: 740 } : { x: o.targetPosition.x - 160, y: o.targetPosition.y },
          rotationDeg: 0,
          locked: !1
        }))
      };
    case "interactiveStory":
      return { ...r, kind: "interactiveStory", selectedChoiceIds: [] };
  }
}
function B1(u, i, c) {
  const r = [];
  for (const g of i)
    for (const b of g.segments)
      b.command.to && r.push(b.command.to);
  const o = u.flatMap((g) => g.points);
  if (r.length === 0 || o.length === 0)
    return { coverage: 0, accuracy: 0 };
  let d = 0;
  for (const g of r)
    o.some((p) => Math.hypot(p.x - g.x, p.y - g.y) <= c * 2) && d++;
  let m = 0;
  for (const g of o)
    r.some((p) => Math.hypot(g.x - p.x, g.y - p.y) <= c * 2) && m++;
  return {
    coverage: d / r.length,
    accuracy: m / o.length
  };
}
function Y1(u, i, c) {
  if (i.status !== "active" && i.status !== "feedback") return i;
  if (u.kind === "tapClick" && i.kind === "tapClick" && c.kind === "tapObject") {
    if (!u.config.objectIds.includes(c.objectId)) return i;
    const r = [...i.tapHistory, c.objectId], o = i.exploredIds.includes(c.objectId) ? i.exploredIds : [...i.exploredIds, c.objectId];
    let d = [...i.selectedIds];
    if (u.config.selection.mode === "single")
      d = u.config.selection.allowDeselect && d.includes(c.objectId) ? [] : [c.objectId];
    else if (u.config.selection.mode === "multiple") {
      if (d.includes(c.objectId) && u.config.selection.allowDeselect)
        d = d.filter((m) => m !== c.objectId);
      else if (!d.includes(c.objectId)) {
        const m = u.config.selection.limit;
        (!m || d.length < m) && d.push(c.objectId);
      }
    }
    return { ...i, selectedIds: d, tapHistory: r, exploredIds: o, lastAnswer: c.objectId };
  }
  if (u.kind === "multipleChoice" && i.kind === "multipleChoice" && c.kind === "selectOption") {
    if (!u.config.options.some((d) => d.id === c.optionId)) return i;
    let o = [...i.selectedOptionIds];
    if (u.config.selection.mode === "single")
      o = u.config.selection.allowDeselect && o.includes(c.optionId) ? [] : [c.optionId];
    else if (o.includes(c.optionId) && u.config.selection.allowDeselect)
      o = o.filter((d) => d !== c.optionId);
    else if (!o.includes(c.optionId)) {
      const d = u.config.selection.limit;
      (!d || o.length < d) && o.push(c.optionId);
    }
    return { ...i, selectedOptionIds: o, lastAnswer: c.optionId };
  }
  if (u.kind === "dragDrop" && i.kind === "dragDrop") {
    if (c.kind === "placeDraggable") {
      if (!u.config.draggableIds.includes(c.draggableId)) return i;
      const r = u.config.targets.find((m) => m.objectId === c.targetId);
      if (!r) return i;
      const o = i.placements.filter((m) => m.targetId === c.targetId);
      if (r.capacity !== void 0 && o.length >= r.capacity)
        return i;
      const d = i.placements.filter((m) => m.sourceId !== c.draggableId);
      return {
        ...i,
        placements: [...d, { sourceId: c.draggableId, targetId: c.targetId }],
        lastAnswer: \`\${c.draggableId}->\${c.targetId}\`
      };
    }
    if (c.kind === "removePlacement")
      return {
        ...i,
        placements: i.placements.filter((r) => r.sourceId !== c.draggableId)
      };
  }
  if (u.kind === "matchPairs" && i.kind === "matchPairs") {
    if (c.kind === "connectPair") {
      if (!u.config.sourceIds.includes(c.sourceId) || !u.config.targetIds.includes(c.targetId) || i.connections.some(
        (d) => d.sourceId === c.sourceId && d.targetId === c.targetId
      )) return i;
      let o = [...i.connections];
      return u.config.allowMultiplePerSource || (o = o.filter((d) => d.sourceId !== c.sourceId)), u.config.allowMultiplePerTarget || (o = o.filter((d) => d.targetId !== c.targetId)), o.push({ sourceId: c.sourceId, targetId: c.targetId }), { ...i, connections: o };
    }
    if (c.kind === "removePair" && u.config.allowRemove)
      return {
        ...i,
        connections: i.connections.filter(
          (r) => !(r.sourceId === c.sourceId && r.targetId === c.targetId)
        )
      };
  }
  if (u.kind === "arrangeOrder" && i.kind === "arrangeOrder" && c.kind === "reorderItem") {
    const r = [...i.currentOrder];
    if (c.fromIndex < 0 || c.fromIndex >= r.length || c.toIndex < 0 || c.toIndex >= r.length)
      return i;
    const [o] = r.splice(c.fromIndex, 1);
    return o && r.splice(c.toIndex, 0, o), { ...i, currentOrder: r };
  }
  if (u.kind === "fillBlanks" && i.kind === "fillBlanks" && c.kind === "setBlank")
    return {
      ...i,
      responses: { ...i.responses, [c.blankId]: c.value },
      lastAnswer: c.value
    };
  if (u.kind === "counting" && i.kind === "counting") {
    if (c.kind === "countTap") {
      if (!u.config.countableIds.includes(c.objectId) || u.config.preventDuplicates && i.countedIds.includes(c.objectId))
        return i;
      const r = i.count + u.config.step;
      return u.config.max !== void 0 && r > u.config.max ? i : {
        ...i,
        count: r,
        countedIds: i.countedIds.includes(c.objectId) ? i.countedIds : [...i.countedIds, c.objectId],
        lastAnswer: r
      };
    }
    if (c.kind === "countDelta") {
      const r = i.count + c.delta;
      return r < u.config.min || u.config.max !== void 0 && r > u.config.max ? i : { ...i, count: r, lastAnswer: r };
    }
  }
  if (u.kind === "drawingTracing" && i.kind === "drawingTracing") {
    if (c.kind === "addStroke") {
      const r = [...i.strokes, c.stroke], o = B1(
        r,
        u.config.referenceStrokes,
        u.config.tolerancePx
      );
      return { ...i, strokes: r, ...o };
    }
    if (c.kind === "clearStrokes")
      return { ...i, strokes: [], coverage: 0, accuracy: 0 };
  }
  if (u.kind === "coloring" && i.kind === "coloring" && c.kind === "colorRegion")
    return {
      ...i,
      regionColors: { ...i.regionColors, [c.regionId]: c.color.toUpperCase() },
      lastAnswer: c.color.toUpperCase()
    };
  if (u.kind === "voiceAnswer" && i.kind === "voiceAnswer" && c.kind === "voicePhase")
    return {
      ...i,
      phase: c.phase,
      transcript: c.transcript ?? i.transcript,
      errorReason: c.errorReason,
      lastAnswer: c.transcript ?? i.lastAnswer
    };
  if (u.kind === "puzzle" && i.kind === "puzzle" && c.kind === "placePuzzlePiece") {
    const r = u.config.pieces.find((p) => p.objectId === c.objectId);
    if (!r || i.placements.some((p) => p.objectId === c.objectId && p.locked)) return i;
    const o = Math.hypot(
      c.position.x - r.targetPosition.x,
      c.position.y - r.targetPosition.y
    ), d = fv(c.rotationDeg, r.targetRotationDeg), m = o <= u.config.snapDistance && d <= u.config.rotationToleranceDeg, g = m ? { ...r.targetPosition } : c.position, b = m ? r.targetRotationDeg : c.rotationDeg;
    return {
      ...i,
      placements: i.placements.map(
        (p) => p.objectId === c.objectId ? {
          ...p,
          position: g,
          rotationDeg: b,
          locked: u.config.lockCompleted && m
        } : p
      )
    };
  }
  return u.kind === "interactiveStory" && i.kind === "interactiveStory" && c.kind === "chooseStory" ? {
    ...i,
    selectedChoiceIds: [c.choiceId],
    lastAnswer: c.choiceId
  } : i;
}
function $i(u, i) {
  switch (u.kind) {
    case "tapClick": {
      if (i.kind !== "tapClick") return { grade: "incorrect", requiredSatisfied: !1 };
      const c = u.config.validation;
      if (c.kind === "none") {
        const r = u.config.requiredObjectIds;
        return { grade: "ungraded", requiredSatisfied: r ? r.every((d) => i.exploredIds.includes(d)) : !0 };
      }
      if (c.kind === "correctObjects") {
        if (c.match === "any") {
          const g = i.selectedIds.length === 1 && c.correctObjectIds.includes(i.selectedIds[0]);
          return { grade: g ? "correct" : "incorrect", requiredSatisfied: g };
        }
        const r = new Set(c.correctObjectIds), o = new Set(i.selectedIds), d = i.selectedIds.some((g) => !r.has(g));
        return r.size === o.size && !d ? { grade: "correct", requiredSatisfied: !0 } : !d && o.size > 0 ? { grade: "partial", requiredSatisfied: !1 } : { grade: "incorrect", requiredSatisfied: !1 };
      }
      if (c.kind === "sequence") {
        const r = c.objectIds, o = i.tapHistory;
        if (o.length === 0) return { grade: "incorrect", requiredSatisfied: !1 };
        for (let d = 0; d < o.length; d++)
          if (o[d] !== r[d]) return { grade: "incorrect", requiredSatisfied: !1 };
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
      if (u.config.grading.kind === "ungraded")
        return { grade: "ungraded", requiredSatisfied: i.selectedOptionIds.length > 0 };
      const c = new Set(u.config.grading.correctOptionIds), r = new Set(i.selectedOptionIds), o = i.selectedOptionIds.some((d) => !c.has(d));
      return !o && r.size === c.size ? { grade: "correct", requiredSatisfied: !0 } : !o && r.size > 0 && r.size < c.size ? { grade: "partial", requiredSatisfied: !1 } : { grade: "incorrect", requiredSatisfied: !1 };
    }
    case "dragDrop": {
      if (i.kind !== "dragDrop") return { grade: "incorrect", requiredSatisfied: !1 };
      if (u.config.grading === "free") {
        const o = i.placements.length >= u.config.requiredPlacements;
        return { grade: o ? "ungraded" : "partial", requiredSatisfied: o };
      }
      let c = 0, r = 0;
      for (const o of i.placements) {
        const d = u.config.targets.find((m) => m.objectId === o.targetId);
        d && d.acceptedObjectIds.includes(o.sourceId) ? c++ : r++;
      }
      return r === 0 && c >= u.config.requiredPlacements ? { grade: "correct", requiredSatisfied: !0 } : r > 0 ? { grade: "incorrect", requiredSatisfied: !1 } : { grade: "partial", requiredSatisfied: !1 };
    }
    case "matchPairs": {
      if (i.kind !== "matchPairs") return { grade: "incorrect", requiredSatisfied: !1 };
      const c = (d) => u.config.correctPairs.some(
        (m) => m.sourceId === d.sourceId && m.targetId === d.targetId
      );
      if (i.connections.some((d) => !c(d))) return { grade: "incorrect", requiredSatisfied: !1 };
      const o = i.connections.length >= u.config.requiredPairs;
      return { grade: o ? "correct" : "partial", requiredSatisfied: o };
    }
    case "arrangeOrder": {
      if (i.kind !== "arrangeOrder") return { grade: "incorrect", requiredSatisfied: !1 };
      const c = u.config.correctOrder, r = i.currentOrder;
      if (c.length === r.length && c.every((m, g) => r[g] === m)) return { grade: "correct", requiredSatisfied: !0 };
      const d = r.filter((m, g) => c[g] === m).length;
      return u.config.partialCorrectness && d > 0 ? { grade: "partial", requiredSatisfied: !1 } : { grade: "incorrect", requiredSatisfied: !1 };
    }
    case "fillBlanks": {
      if (i.kind !== "fillBlanks") return { grade: "incorrect", requiredSatisfied: !1 };
      if (!u.config.graded)
        return { grade: "ungraded", requiredSatisfied: u.config.blanks.every((d) => (i.responses[d.id] ?? "").trim().length > 0) };
      let c = !0, r = !1;
      for (const o of u.config.blanks) {
        const d = i.responses[o.id] ?? "";
        Pg(d, o.acceptedAnswers, {
          caseSensitive: u.config.caseSensitive,
          ignoreWhitespace: u.config.ignoreWhitespace,
          normalizeUnicode: u.config.normalizeUnicode,
          language: u.config.language
        }) ? r = !0 : c = !1;
      }
      return c ? { grade: "correct", requiredSatisfied: !0 } : r ? { grade: "partial", requiredSatisfied: !1 } : { grade: "incorrect", requiredSatisfied: !1 };
    }
    case "counting": {
      if (i.kind !== "counting") return { grade: "incorrect", requiredSatisfied: !1 };
      const c = i.count === u.config.targetCount;
      return { grade: c ? "correct" : "incorrect", requiredSatisfied: c };
    }
    case "drawingTracing": {
      if (i.kind !== "drawingTracing") return { grade: "incorrect", requiredSatisfied: !1 };
      if (u.config.mode === "free")
        return { grade: "ungraded", requiredSatisfied: i.strokes.length > 0 };
      const c = i.coverage >= u.config.requiredCoverage, r = u.config.requiredAccuracy === void 0 || i.accuracy >= u.config.requiredAccuracy, o = c && r;
      return { grade: o ? "correct" : "incorrect", requiredSatisfied: o };
    }
    case "coloring": {
      if (i.kind !== "coloring") return { grade: "incorrect", requiredSatisfied: !1 };
      if (u.config.mode === "free")
        return { grade: "ungraded", requiredSatisfied: Object.keys(i.regionColors).length > 0 };
      const c = u.config.regions.every((r) => {
        const o = i.regionColors[r.id];
        return o ? r.expectedColors.map((d) => d.toUpperCase()).includes(o.toUpperCase()) : !1;
      });
      return { grade: c ? "correct" : "incorrect", requiredSatisfied: c };
    }
    case "voiceAnswer": {
      if (i.kind !== "voiceAnswer") return { grade: "incorrect", requiredSatisfied: !1 };
      if (u.config.grading === "pronunciation") return { grade: "ungraded", requiredSatisfied: !1, reasonCode: "assessment-unavailable" };
      if (u.config.grading === "ungraded")
        return { grade: "ungraded", requiredSatisfied: !!i.transcript?.trim() };
      const c = i.transcript ?? "";
      if (!c.trim()) return { grade: "incorrect", requiredSatisfied: !1 };
      const r = Pg(c, u.config.acceptedAnswers, {
        caseSensitive: !1,
        ignoreWhitespace: !0,
        normalizeUnicode: !0,
        language: u.config.language
      });
      return { grade: r ? "correct" : "incorrect", requiredSatisfied: r };
    }
    case "puzzle": {
      if (i.kind !== "puzzle") return { grade: "incorrect", requiredSatisfied: !1 };
      const c = u.config.pieces.every((r) => {
        const o = i.placements.find((g) => g.objectId === r.objectId);
        if (!o) return !1;
        const d = Math.hypot(
          o.position.x - r.targetPosition.x,
          o.position.y - r.targetPosition.y
        ), m = fv(o.rotationDeg, r.targetRotationDeg);
        return d <= u.config.snapDistance && m <= u.config.rotationToleranceDeg;
      });
      return { grade: c ? "correct" : "incorrect", requiredSatisfied: c };
    }
    case "interactiveStory":
      return i.kind !== "interactiveStory" ? { grade: "incorrect", requiredSatisfied: !1 } : { grade: "ungraded", requiredSatisfied: i.selectedChoiceIds.length > 0 };
  }
}
function dv(u, i, c, r) {
  const o = c.activities[u.id], d = o?.kind === "interactiveStory" ? o.selectedChoiceIds : [];
  return u.config.choices.filter((m) => {
    if (!i.scenes[m.destinationSceneId] || m.destinationSceneId === r && !u.config.allowPreviousChoices || !u.config.allowPreviousChoices && d.includes(m.id)) return !1;
    if (m.condition) {
      const g = Wi(m.condition, i, c);
      if (!g.ok || !g.value) return !1;
    }
    return !0;
  });
}
const Z1 = 500, V1 = 32;
class X1 {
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
    this.onlyScene = !!(c.onlyScene || c.testActivityId), this.doc = structuredClone(i), this.compiled = T1(this.doc), this.onAudioCallback = c.onAudioAction;
    const r = c.startSceneId && this.doc.scenes[c.startSceneId] ? c.startSceneId : this.doc.sceneOrder[0] ?? "";
    this.firstScene = r, this.testActivity = c.mode === "test" ? c.testActivityId : void 0, this.session = {
      id: Kt("sess"),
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
    this.debugTrace.push(i), this.debugTrace.length > Z1 && this.debugTrace.shift();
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
        Qn(
          this.doc,
          this.session,
          {
            id: Kt("evt"),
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
    this.session.generation += 1, this.session.sceneId = i, this.session.sceneTimeMs = 0, this.session.status = "playing", this.activatedClipIds.clear(), this.activeBlockingActivityId = null, this.pendingBarrier = null, this.activeEventActions = [], this.sceneEndedEmitted = !1, this.initScopeData("sceneEntry", i), Qn(
      this.doc,
      this.session,
      {
        id: Kt("evt"),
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
    if (this.autoNavCount += 1, this.autoNavCount > V1) {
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
    for (const p of Object.values(this.doc.timers)) {
      if (!p || p.clock !== "feedback") continue;
      const k = this.session.timers[p.id];
      k?.running && (k.elapsedMs += i);
    }
    if (this.pendingBarrier?.pendingCompletion && this.session.feedbackTimeMs >= this.pendingBarrier.requiredActionEndMs) {
      const p = this.pendingBarrier;
      if (o = Math.max(0, this.session.feedbackTimeMs - Math.max(r, p.requiredActionEndMs)), this.pendingBarrier = null, p.pendingCompletion) {
        const k = this.session.activities[p.activityId];
        if (k && (k.status = "completed"), this.activeBlockingActivityId = null, this.session.status = "playing", p.pendingNavigationSceneId === "finish") {
          this.finishLesson();
          return;
        } else if (p.pendingNavigationSceneId) {
          this.requestNavigation(p.pendingNavigationSceneId);
          return;
        }
      }
    }
    if (this.activeEventActions = this.activeEventActions.filter(
      (p) => !(p.action.endBehavior === "restore" && this.session.feedbackTimeMs >= p.endAtFeedbackMs)
    ), this.session.status !== "playing")
      return;
    const d = this.getCompiledScene();
    if (!d) {
      this.finishLesson();
      return;
    }
    const m = (p) => {
      const k = p - this.session.sceneTimeMs;
      this.session.sceneTimeMs = p;
      for (const v of Object.values(this.doc.timers)) {
        if (!v || v.clock !== "scene") continue;
        const T = this.session.timers[v.id];
        T?.running && (T.elapsedMs += k);
      }
    }, g = Math.min(d.durationMs, this.session.sceneTimeMs + o), b = d.boundaries.filter(
      (p) => p > this.session.sceneTimeMs && p <= g
    );
    for (const p of b)
      if (m(p), this.processBoundariesAt(p), this.session.status !== "playing")
        return;
    if (m(g), this.session.sceneTimeMs >= d.durationMs && !this.sceneEndedEmitted) {
      this.sceneEndedEmitted = !0;
      const p = this.session.generation;
      if (Qn(
        this.doc,
        this.session,
        {
          id: Kt("evt"),
          sessionId: this.session.id,
          generation: this.session.generation,
          sceneId: d.id,
          sceneTimeMs: this.session.sceneTimeMs,
          feedbackTimeMs: this.session.feedbackTimeMs,
          payload: { kind: "sceneEnded" },
          depth: 0
        },
        this.getEventHooks()
      ), this.session.status === "playing" && this.session.generation === p) {
        const v = this.doc.scenes[d.id]?.nextSceneId ?? this.doc.sceneOrder[this.doc.sceneOrder.indexOf(d.id) + 1];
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
          const o = ev(
            r.activity,
            this.session.randomSeed + r.orderIndex,
            this.session.feedbackTimeMs
          );
          if (this.session.activities[r.activityId] = o, (r.activity.activation === "blocking" || this.testActivity === r.activityId) && (this.activeBlockingActivityId = r.activityId, this.session.status = "waitingForActivity"), Qn(
            this.doc,
            this.session,
            {
              id: Kt("evt"),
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
    if (!(!r || !o || r.sceneId !== this.session.sceneId || o.status !== "active") && !(this.activeBlockingActivityId && this.activeBlockingActivityId !== i) && !(r.kind === "interactiveStory" && c.kind === "chooseStory" && !dv(r, this.doc, this.session, r.sceneId).some((d) => d.id === c.choiceId)))
      if (this.autoNavCount = 0, c.kind !== "submit") {
        const d = Y1(r, o, c);
        if (d === o) return;
        this.session.activities[i] = d;
        const m = c.kind === "placeDraggable" ? "drop" : c.kind === "connectPair" ? "connect" : c.kind === "addStroke" ? "stroke" : c.kind === "countTap" || c.kind === "countDelta" ? "count" : "tap";
        if (Qn(
          this.doc,
          this.session,
          {
            id: Kt("evt"),
            sessionId: this.session.id,
            generation: this.session.generation,
            sceneId: this.session.sceneId,
            sceneTimeMs: this.session.sceneTimeMs,
            feedbackTimeMs: this.session.feedbackTimeMs,
            payload: { kind: "activityInput", activityId: i, event: m },
            activityId: i,
            activationId: d.activationId,
            attemptId: d.attemptId,
            objectId: "objectId" in c ? c.objectId : void 0,
            depth: 0
          },
          this.getEventHooks()
        ), r.kind === "interactiveStory" && c.kind === "chooseStory") {
          const g = r.config.choices.find((b) => b.id === c.choiceId);
          if (g) {
            this.validateAndComplete(r, d, "objectId" in c ? c.objectId : void 0, g.destinationSceneId);
            return;
          }
        }
        r.submission.mode === "instant" && this.shouldAutoValidateOnInstant(r, d, c) && this.validateAndComplete(
          r,
          d,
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
      return $i(i, c).requiredSatisfied;
    if (i.kind === "dragDrop" && r.kind === "placeDraggable")
      return $i(i, c).grade !== "partial";
    if (i.kind === "matchPairs" && r.kind === "connectPair") {
      const o = $i(i, c);
      return o.grade === "correct" || o.grade === "incorrect";
    }
    return i.kind === "drawingTracing" && r.kind === "addStroke" || i.kind === "coloring" && r.kind === "colorRegion" ? $i(i, c).requiredSatisfied : !1;
  }
  validateAndComplete(i, c, r, o) {
    c.status = "validating", c.attempts += 1, Qn(
      this.doc,
      this.session,
      {
        id: Kt("evt"),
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
    const d = $i(i, c);
    c.lastResult = d.grade, d.grade === "correct" ? c.correctCount += 1 : d.grade === "incorrect" && (c.incorrectCount += 1);
    const m = this.activeEventActions.length;
    Qn(
      this.doc,
      this.session,
      {
        id: Kt("evt"),
        sessionId: this.session.id,
        generation: this.session.generation,
        sceneId: this.session.sceneId,
        sceneTimeMs: this.session.sceneTimeMs,
        feedbackTimeMs: this.session.feedbackTimeMs,
        payload: { kind: "validationResult", activityId: i.id, result: d.grade },
        activityId: i.id,
        activationId: c.activationId,
        attemptId: c.attemptId,
        objectId: r,
        depth: 0
      },
      this.getEventHooks()
    );
    const b = this.activeEventActions.slice(m).filter((k) => k.wait === "all").reduce((k, v) => Math.max(k, v.endAtFeedbackMs), this.session.feedbackTimeMs);
    if (i.completion.kind === "submitted" || i.completion.kind === "correct" && (d.grade === "correct" || d.grade === "ungraded" && d.requiredSatisfied) || i.completion.kind === "allRequired" && d.requiredSatisfied || i.completion.kind === "manual" && d.requiredSatisfied || i.completion.kind === "condition" && (() => {
      const k = Wi(i.completion.condition, this.doc, this.session);
      return k.ok && k.value;
    })()) {
      c.status = "feedback", Qn(
        this.doc,
        this.session,
        {
          id: Kt("evt"),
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
      const k = this.activeEventActions.slice(m).filter((v) => v.wait === "all").reduce((v, T) => Math.max(v, T.endAtFeedbackMs), b);
      this.activeBlockingActivityId === i.id && (i.feedbackBarrier === "manualContinue" || i.feedbackBarrier === "afterBlockingActions" && k > this.session.feedbackTimeMs) ? this.pendingBarrier = {
        activityId: i.id,
        requiredActionEndMs: k,
        pendingCompletion: i.feedbackBarrier !== "manualContinue",
        pendingNavigationSceneId: o
      } : (c.status = "completed", this.activeBlockingActivityId = null, this.session.status = "playing", o && this.requestNavigation(o));
    } else {
      const k = i.retries.maximumAttempts;
      if (i.retries.allowed && (k === void 0 || c.attempts < k)) {
        if (c.status = "active", c.attemptId = Kt("att"), i.retries.resetSelection) {
          const v = ev(i, this.session.randomSeed, c.startedAtFeedbackMs);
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
    this.autoNavCount = 0, Qn(
      this.doc,
      this.session,
      {
        id: Kt("evt"),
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
        const o = r.config.options.find((d) => d.objectId === i);
        o && this.submitActivityInput(r.id, { kind: "selectOption", optionId: o.id });
      } else if (r?.kind === "interactiveStory") {
        const o = r.config.choices.find((d) => d.objectId === i);
        o && this.submitActivityInput(r.id, { kind: "chooseStory", choiceId: o.id });
      }
    }
  }
  evaluateVisuals() {
    return w1(
      this.doc,
      this.session.sceneId,
      this.session.sceneTimeMs,
      this.session.feedbackTimeMs,
      this.activeEventActions
    );
  }
}
function tv(u, i) {
  return u ? u.kind === "solid" ? u.color : "url(#" + i + ")" : "none";
}
function nv(u, i, c, r) {
  if (!u || u.kind === "solid") return null;
  const o = [...u.stops].sort((d, m) => d.offset - m.offset).map((d) => /* @__PURE__ */ j.jsx(
    "stop",
    {
      offset: d.offset,
      stopColor: d.color,
      stopOpacity: d.opacity
    },
    d.id
  ));
  return u.kind === "linearGradient" ? /* @__PURE__ */ j.jsx(
    "linearGradient",
    {
      id: i,
      gradientUnits: "userSpaceOnUse",
      x1: c + u.start.x,
      y1: r + u.start.y,
      x2: c + u.end.x,
      y2: r + u.end.y,
      children: o
    }
  ) : /* @__PURE__ */ j.jsx(
    "radialGradient",
    {
      id: i,
      gradientUnits: "userSpaceOnUse",
      cx: c + u.start.x,
      cy: r + u.start.y,
      r: Math.max(
        1e-3,
        Math.hypot(u.end.x - u.start.x, u.end.y - u.start.y)
      ),
      children: o
    }
  );
}
const Jo = ({
  artwork: u,
  onSelectNode: i,
  selectedNodeIds: c = [],
  opacity: r = 1
}) => {
  const o = Pp.useId(), d = (m) => {
    const g = u.nodes[m];
    if (!g || !g.visible) return null;
    const b = o + "-fill-" + g.id, p = o + "-stroke-" + g.id, k = g.appearance.fills.find((pe) => pe.enabled), v = k ? tv(k.paint, b) : "none", T = k ? k.paint.opacity : 1, z = g.appearance.strokes.find(
      (pe) => pe.enabled !== !1
    ), O = z ? tv(z.paint, p) : "none", q = z ? z.width : 0, { x: H, y: Y } = g.transform.position, { width: ee, height: R } = g.transform.size, le = H + ee / 2, me = Y + R / 2, ye = g.transform.rotationDeg, G = g.transform.flipX ? -1 : 1, W = g.transform.flipY ? -1 : 1, je = [];
    ye && je.push(\`rotate(\${ye} \${le} \${me})\`), (G !== 1 || W !== 1) && je.push(
      \`translate(\${le} \${me}) scale(\${G} \${W}) translate(\${-le} \${-me})\`
    );
    const Q = je.length > 0 ? je.join(" ") : void 0, ue = c.includes(g.id), Qe = i ? (pe) => {
      pe.stopPropagation(), i(g.id, pe);
    } : void 0;
    if (g.kind === "group")
      return /* @__PURE__ */ j.jsx(
        "g",
        {
          transform: Q,
          opacity: g.appearance.opacity,
          onMouseDown: Qe,
          children: g.childIds.map((pe) => d(pe))
        },
        g.id
      );
    let qe = null;
    if (g.kind === "shape") {
      const pe = g.geometry;
      if (pe.kind === "rectangle")
        qe = /* @__PURE__ */ j.jsx(
          "rect",
          {
            x: H,
            y: Y,
            width: ee,
            height: R,
            rx: pe.radius,
            fill: v,
            fillOpacity: T,
            stroke: O,
            strokeWidth: q
          }
        );
      else if (pe.kind === "ellipse")
        qe = /* @__PURE__ */ j.jsx(
          "ellipse",
          {
            cx: le,
            cy: me,
            rx: ee / 2,
            ry: R / 2,
            fill: v,
            fillOpacity: T,
            stroke: O,
            strokeWidth: q
          }
        );
      else if (pe.kind === "polygon") {
        const Ce = pe.points.map((M) => \`\${H + M.x},\${Y + M.y}\`).join(" ");
        qe = /* @__PURE__ */ j.jsx(
          "polygon",
          {
            points: Ce,
            fill: v,
            fillOpacity: T,
            stroke: O,
            strokeWidth: q,
            strokeLinejoin: "round"
          }
        );
      } else if (pe.kind === "star") {
        const Ce = [], M = Math.max(3, pe.points), I = Math.min(ee, R) / 2, $ = I * pe.innerRatio;
        for (let be = 0; be < M * 2; be++) {
          const ge = be % 2 === 0 ? I : $, Ke = Math.PI / M * be - Math.PI / 2;
          Ce.push(\`\${le + Math.cos(Ke) * ge},\${me + Math.sin(Ke) * ge}\`);
        }
        qe = /* @__PURE__ */ j.jsx(
          "polygon",
          {
            points: Ce.join(" "),
            fill: v,
            fillOpacity: T,
            stroke: O,
            strokeWidth: q,
            strokeLinejoin: "round"
          }
        );
      } else if (pe.kind === "line")
        qe = /* @__PURE__ */ j.jsx(
          "line",
          {
            x1: H + pe.from.x,
            y1: Y + pe.from.y,
            x2: H + pe.to.x,
            y2: Y + pe.to.y,
            stroke: O !== "none" ? O : v,
            strokeWidth: q || 4,
            strokeLinecap: "round"
          }
        );
      else if (pe.kind === "path") {
        const Ce = pe.segments.map((M) => {
          const I = M.command;
          return I.kind === "M" ? \`M \${H + I.to.x} \${Y + I.to.y}\` : I.kind === "L" ? \`L \${H + I.to.x} \${Y + I.to.y}\` : I.kind === "Q" ? \`Q \${H + I.control.x} \${Y + I.control.y} \${H + I.to.x} \${Y + I.to.y}\` : I.kind === "C" ? \`C \${H + I.control1.x} \${Y + I.control1.y} \${H + I.control2.x} \${Y + I.control2.y} \${H + I.to.x} \${Y + I.to.y}\` : "Z";
        }).join(" ");
        qe = /* @__PURE__ */ j.jsx(
          "path",
          {
            d: Ce,
            fill: v,
            fillOpacity: T,
            fillRule: pe.fillRule,
            stroke: O,
            strokeWidth: q,
            strokeLinecap: "round",
            strokeLinejoin: "round"
          }
        );
      }
    } else g.kind === "text" && (qe = /* @__PURE__ */ j.jsx(
      "text",
      {
        x: le,
        y: me,
        textAnchor: "middle",
        dominantBaseline: "central",
        fontFamily: g.style.fontFamily,
        fontSize: g.style.fontSize,
        fontWeight: g.style.fontWeight,
        fill: v,
        children: g.text.split(\`
\`).map((pe, Ce, M) => /* @__PURE__ */ j.jsx(
          "tspan",
          {
            x: le,
            dy: Ce ? g.style.fontSize * g.style.lineHeight : -(M.length - 1) * g.style.fontSize * g.style.lineHeight / 2,
            children: pe || " "
          },
          Ce
        ))
      }
    ));
    return /* @__PURE__ */ j.jsxs(
      "g",
      {
        transform: Q,
        opacity: g.appearance.opacity * r,
        strokeOpacity: z?.paint.opacity,
        onMouseDown: Qe,
        children: [
          (k?.paint.kind && k.paint.kind !== "solid" || z?.paint.kind && z.paint.kind !== "solid") && /* @__PURE__ */ j.jsxs("defs", { children: [
            nv(k?.paint, b, H, Y),
            nv(z?.paint, p, H, Y)
          ] }),
          qe,
          ue && /* @__PURE__ */ j.jsx(
            "rect",
            {
              x: H - 2,
              y: Y - 2,
              width: ee + 4,
              height: R + 4,
              fill: "none",
              stroke: "#B6A5FF",
              strokeWidth: 2,
              strokeDasharray: "4 3"
            }
          )
        ]
      },
      g.id
    );
  };
  return /* @__PURE__ */ j.jsx("g", { children: u.rootNodeIds.map((m) => d(m)) });
};
function L1(u) {
  const { ev: i } = u, c = i?.appearanceBlend;
  if (!i || !c) return /* @__PURE__ */ j.jsx(Io, { ...u });
  const r = c.kind === "pose" ? { ...i, poseId: c.from } : { ...i, overrideAssetId: c.from };
  return /* @__PURE__ */ j.jsxs("g", { "data-transition": "crossfade", children: [
    /* @__PURE__ */ j.jsx("g", { opacity: 1 - c.progress, children: /* @__PURE__ */ j.jsx(Io, { ...u, ev: r }) }),
    /* @__PURE__ */ j.jsx("g", { opacity: c.progress, children: /* @__PURE__ */ j.jsx(Io, { ...u }) })
  ] });
}
function Io({ doc: u, obj: i, ev: c, transform: r, session: o }) {
  const d = i.kind === "image" ? u.assets[c?.overrideAssetId ?? i.assetId] : void 0, m = cv(
    d?.kind === "image" ? d.source.blobId : void 0
  ), { x: g, y: b } = r.position, { width: p, height: k } = r.size, v = g + p / 2, T = b + k / 2;
  let z = null;
  if (i.kind === "character") {
    const O = u.assets[i.assetId], q = c?.poseId ?? i.poseOverrideId ?? (O?.kind === "character" ? O.defaultPoseId : void 0), H = q ? u.poses[q] : void 0, Y = H ? u.artworks[H.artworkId] : O?.kind === "character" ? u.artworks[O.originalArtworkId] : void 0;
    Y && (z = /* @__PURE__ */ j.jsx(
      "svg",
      {
        "aria-label": H ? i.name + " · " + H.name : i.name,
        x: g,
        y: b,
        width: p,
        height: k,
        viewBox: \`0 0 \${Y.artboard.width} \${Y.artboard.height}\`,
        children: /* @__PURE__ */ j.jsx(Jo, { artwork: Y })
      }
    ));
  } else if (i.kind === "artwork") {
    const O = u.assets[c?.overrideAssetId ?? i.assetId], q = O?.kind === "artwork" ? u.artworks[O.artworkId] : void 0;
    q && (z = /* @__PURE__ */ j.jsx(
      "svg",
      {
        x: g,
        y: b,
        width: p,
        height: k,
        viewBox: \`0 0 \${q.artboard.width} \${q.artboard.height}\`,
        children: /* @__PURE__ */ j.jsx(Jo, { artwork: q })
      }
    ));
  } else if (i.kind === "shape") {
    const O = i.appearance.fills[0], q = c?.overrideColor ?? (O && O.enabled && O.paint.kind === "solid" ? O.paint.color : "none"), H = i.appearance.strokes[0], Y = H && H.enabled !== !1 && H.paint.kind === "solid" ? H.paint.color : "none", ee = H && H.enabled !== !1 ? H.width : 0;
    if (i.geometry.kind === "ellipse")
      z = /* @__PURE__ */ j.jsx(
        "ellipse",
        {
          cx: v,
          cy: T,
          rx: p / 2,
          ry: k / 2,
          fill: q,
          stroke: Y,
          strokeWidth: ee
        }
      );
    else if (i.geometry.kind === "rectangle")
      z = /* @__PURE__ */ j.jsx(
        "rect",
        {
          x: g,
          y: b,
          width: p,
          height: k,
          rx: i.geometry.radius,
          fill: q,
          stroke: Y,
          strokeWidth: ee
        }
      );
    else if (i.geometry.kind === "star") {
      const R = [], le = i.geometry.points, me = Math.min(p, k) / 2, ye = me * i.geometry.innerRatio;
      for (let G = 0; G < le * 2; G++) {
        const W = G % 2 === 0 ? me : ye, je = Math.PI / le * G - Math.PI / 2;
        R.push(\`\${v + Math.cos(je) * W},\${T + Math.sin(je) * W}\`);
      }
      z = /* @__PURE__ */ j.jsx(
        "polygon",
        {
          points: R.join(" "),
          fill: q,
          stroke: Y,
          strokeWidth: ee
        }
      );
    } else if (i.geometry.kind === "polygon") {
      const R = i.geometry.points.map((le) => \`\${g + le.x},\${b + le.y}\`).join(" ");
      z = /* @__PURE__ */ j.jsx("polygon", { points: R, fill: q, stroke: Y, strokeWidth: ee });
    }
  } else if (i.kind === "text") {
    const O = c?.overrideColor ?? (i.appearance.fills[0]?.paint.kind === "solid" ? i.appearance.fills[0].paint.color : "#1E293B"), q = c?.overrideText ?? i.text, H = i.style.align === "left" ? g : i.style.align === "right" ? g + p : v, Y = i.style.align === "left" ? "start" : i.style.align === "right" ? "end" : "middle";
    if (c?.textUnits && c.textUnits.length > 0 && !c.overrideText) {
      const ee = q.split(\`
\`), R = i.style.fontSize * i.style.lineHeight, le = T - (ee.length - 1) * R / 2, me = i.style.fontSize * 0.56 + i.style.letterSpacing, ye = /* @__PURE__ */ new Map();
      for (const G of c.textUnits) {
        const W = ye.get(G.lineIndex) ?? [];
        W.push(G), ye.set(G.lineIndex, W);
      }
      z = /* @__PURE__ */ j.jsx("g", { "aria-label": q, children: ee.map((G, W) => {
        const je = ye.get(W) ?? [], Q = G.length * me;
        let ue = i.style.align === "left" ? g : i.style.align === "right" ? g + p - Q : v - Q / 2;
        const Qe = le + W * R;
        return /* @__PURE__ */ j.jsx("g", { children: je.map((qe, pe) => {
          const Ce = qe.text.length * me, M = ue + Ce / 2;
          return ue += Ce, /* @__PURE__ */ j.jsx(
            "text",
            {
              x: M,
              y: Qe,
              textAnchor: "middle",
              dominantBaseline: "central",
              fontFamily: i.style.fontFamily,
              fontSize: i.style.fontSize,
              fontWeight: i.style.fontWeight,
              fontStyle: i.style.italic ? "italic" : "normal",
              textDecoration: i.style.underline ? "underline" : void 0,
              letterSpacing: i.style.letterSpacing || void 0,
              fill: O,
              opacity: qe.opacity,
              transform: \`translate(\${qe.offsetX} \${qe.offsetY}) rotate(\${qe.rotationDeg} \${M} \${Qe}) translate(\${M} \${Qe}) scale(\${qe.scale}) translate(\${-M} \${-Qe})\`,
              children: qe.text
            },
            pe
          );
        }) }, W);
      }) });
    } else
      z = /* @__PURE__ */ j.jsx(
        "text",
        {
          x: H,
          y: T,
          textAnchor: Y,
          dominantBaseline: "central",
          fontFamily: i.style.fontFamily,
          fontSize: i.style.fontSize,
          fontWeight: i.style.fontWeight,
          fontStyle: i.style.italic ? "italic" : "normal",
          textDecoration: i.style.underline ? "underline" : void 0,
          letterSpacing: i.style.letterSpacing || void 0,
          fill: O,
          children: q.split(\`
\`).map((ee, R, le) => /* @__PURE__ */ j.jsx(
            "tspan",
            {
              x: H,
              dy: R ? i.style.fontSize * i.style.lineHeight : -(le.length - 1) * i.style.fontSize * i.style.lineHeight / 2,
              children: ee || " "
            },
            R
          ))
        }
      );
  } else if (i.kind === "dataDisplay") {
    const O = i.appearance.fills[0]?.paint.kind === "solid" ? i.appearance.fills[0].paint.color : "#312E81", q = o ? is(i.binding, u, o) : void 0, H = i.binding.kind === "variable" ? u.variables[i.binding.variableId]?.initial : void 0, Y = S1(
      q?.ok ? q.value : H,
      i.format.prefix,
      i.format.suffix
    );
    z = /* @__PURE__ */ j.jsx(
      "text",
      {
        x: i.style.align === "right" ? g + p : i.style.align === "left" ? g : v,
        y: T,
        textAnchor: i.style.align === "right" ? "end" : i.style.align === "left" ? "start" : "middle",
        dominantBaseline: "central",
        fontFamily: i.style.fontFamily,
        fontSize: i.style.fontSize,
        fontWeight: i.style.fontWeight,
        fontStyle: i.style.italic ? "italic" : "normal",
        textDecoration: i.style.underline ? "underline" : void 0,
        letterSpacing: i.style.letterSpacing || void 0,
        fill: O,
        children: Y
      }
    );
  } else i.kind === "image" && m && (z = /* @__PURE__ */ j.jsx(
    "image",
    {
      href: m,
      x: g,
      y: b,
      width: p,
      height: k,
      preserveAspectRatio: i.fit === "stretch" ? "none" : i.fit === "fill" ? "xMidYMid slice" : "xMidYMid meet"
    }
  ));
  return z;
}
function G1({ activity: u, run: i, submit: c, paused: r }) {
  const o = De.useRef(null), d = De.useRef(null), [m, g] = De.useState(""), b = () => {
    d.current && clearTimeout(d.current);
    const T = o.current;
    T && (o.current = null, T.onresult = null, T.onerror = null, T.onend = null, T.abort());
  };
  if (De.useEffect(() => (r && b(), b), [r, i.attemptId]), u.config.grading === "pronunciation") return /* @__PURE__ */ j.jsx("div", { className: "cs-activity-hud", role: "status", children: "This lesson requires a pronunciation assessment provider." });
  const p = (T) => {
    b(), c({ kind: "voicePhase", phase: "failed", errorReason: T });
  }, k = (T) => {
    T.trim() && (b(), c({ kind: "voicePhase", phase: "finished", transcript: T }), c({ kind: "submit" }));
  }, v = () => {
    if (o.current) {
      b(), c({ kind: "voicePhase", phase: "ready" });
      return;
    }
    const T = window, z = T.SpeechRecognition ?? T.webkitSpeechRecognition;
    if (!z) {
      p("Speech recognition is unavailable in this browser.");
      return;
    }
    const O = new z();
    o.current = O, O.lang = u.config.language, O.interimResults = !1, O.onresult = (q) => {
      if (o.current !== O) return;
      const H = Array.from(q.results).find((Y) => Y.isFinal);
      H?.[0].transcript.trim() && k(H[0].transcript);
    }, O.onerror = () => p("Could not recognize speech. Try again."), O.onend = () => p("No final transcript received.");
    try {
      O.start(), c({ kind: "voicePhase", phase: "listening" }), d.current = setTimeout(() => p("Listening timed out."), Math.max(1, Math.min(u.config.recordingLimitMs, u.config.recognitionTimeoutMs)));
    } catch {
      p("Microphone access is unavailable.");
    }
  };
  return /* @__PURE__ */ j.jsxs("div", { className: "cs-activity-hud", children: [
    /* @__PURE__ */ j.jsxs("button", { className: "cs-btn cs-btn--primary", disabled: r, onClick: v, children: [
      /* @__PURE__ */ j.jsx(f1, { size: 15 }),
      o.current ? "Stop listening" : "Speak answer"
    ] }),
    i.errorReason && /* @__PURE__ */ j.jsx("span", { role: "status", children: i.errorReason }),
    u.config.textFallback && /* @__PURE__ */ j.jsxs("form", { onSubmit: (T) => {
      T.preventDefault(), k(m);
    }, children: [
      /* @__PURE__ */ j.jsx("input", { "aria-label": "Typed answer", className: "cs-activity-hud__input", value: m, onChange: (T) => g(T.target.value) }),
      /* @__PURE__ */ j.jsx("button", { className: "cs-btn", disabled: r || !m.trim(), children: "Submit" })
    ] })
  ] });
}
const Q1 = ({
  project: u,
  mode: i,
  startSceneId: c,
  testActivityId: r,
  onlyScene: o,
  showDiagnosticsToggle: d = !1
}) => {
  const m = De.useMemo(
    () => new X1(u, { mode: i, startSceneId: c, testActivityId: r, onlyScene: o }),
    [u, i, c, r, o]
  ), [, g] = De.useState(0), [b, p] = De.useState(!1), [k, v] = De.useState(null), [T, z] = De.useState(null), [O, q] = De.useState("#EF4444"), [H, Y] = De.useState(!1), ee = De.useRef(0);
  De.useEffect(() => {
    let M = performance.now();
    const I = ($) => {
      const be = Math.min(100, $ - M);
      M = $, m.step(be), g((ge) => ge + 1), ee.current = requestAnimationFrame(I);
    };
    return ee.current = requestAnimationFrame(I), () => cancelAnimationFrame(ee.current);
  }, [m]);
  const R = m.session, le = u.scenes[R.sceneId], me = De.useMemo(() => ov(u, R.sceneId), [u, R.sceneId]), ye = m.evaluateVisuals(), G = u.settings.canvas.width, W = u.settings.canvas.height, je = m.activeInputActivityId, Q = je ? u.activities[je] : void 0, ue = je ? R.activities[je] : void 0, Qe = le?.background.kind === "asset" ? u.assets[le.background.assetId] : void 0, qe = Qe?.kind === "artwork" ? u.artworks[Qe.artworkId] : void 0, pe = (me?.visualItems ?? []).map((M) => u.objects[M.objectId]).filter((M) => !!M), Ce = (M) => {
    const I = ye[M.id];
    if (!I || !I.visible) return null;
    const $ = ue?.kind === "puzzle" ? ue.placements.find((Fe) => Fe.objectId === M.id) : void 0, be = ue?.kind === "dragDrop" ? ue.placements.find((Fe) => Fe.sourceId === M.id) : void 0, ge = be && ye[be.targetId]?.transform, Ke = $ ? { ...I.transform, position: $.position, rotationDeg: $.rotationDeg } : ge ? { ...I.transform, position: { x: ge.position.x + (ge.size.width - I.transform.size.width) / 2, y: ge.position.y + (ge.size.height - I.transform.size.height) / 2 } } : I.transform, kt = Q?.kind === "coloring" && Q.config.regions.find((Fe) => Fe.objectId === M.id), yn = kt && ue?.kind === "coloring" ? ue.regionColors[kt.id] : void 0, S = () => {
      kt && Q ? m.submitActivityInput(Q.id, { kind: "colorRegion", regionId: kt.id, color: O }) : m.tapObject(M.id);
    }, { x: B, y: ne } = Ke.position, { width: ae, height: Oe } = Ke.size, Ae = B + ae / 2, ze = ne + Oe / 2, P = Ke.rotationDeg + I.offsetRotationDeg, ce = (Ke.flipX ? -1 : 1) * (Ke.scale?.x ?? 1) * I.squashX, cn = (Ke.flipY ? -1 : 1) * (Ke.scale?.y ?? 1) * I.squashY, tl = \`translate(\${I.offsetX} \${I.offsetY}) rotate(\${P} \${Ae} \${ze}) translate(\${Ae} \${ze}) scale(\${ce} \${cn}) translate(\${-Ae} \${-ze})\`;
    return /* @__PURE__ */ j.jsxs(
      "g",
      {
        transform: tl,
        opacity: I.opacity,
        className: "cs-player-obj",
        role: "button",
        "aria-label": M.name,
        tabIndex: 0,
        onKeyDown: (Fe) => {
          (Fe.key === "Enter" || Fe.key === " ") && (Fe.preventDefault(), S());
        },
        onPointerDown: (Fe) => {
          if (!$ || $.locked || !Q) return;
          const et = Fe.currentTarget.ownerSVGElement?.getScreenCTM();
          if (!et) return;
          const He = new DOMPoint(Fe.clientX, Fe.clientY).matrixTransform(et.inverse()), bt = Fe.currentTarget;
          bt.setPointerCapture(Fe.pointerId);
          const Pn = (Na) => {
            const Ca = new DOMPoint(Na.clientX, Na.clientY).matrixTransform(et.inverse());
            m.submitActivityInput(Q.id, { kind: "placePuzzlePiece", objectId: M.id, position: { x: $.position.x + Ca.x - He.x, y: $.position.y + Ca.y - He.y }, rotationDeg: $.rotationDeg }), bt.removeEventListener("pointercancel", on);
          }, on = () => bt.removeEventListener("pointerup", Pn);
          bt.addEventListener("pointerup", Pn, { once: !0 }), bt.addEventListener("pointercancel", on, { once: !0 });
        },
        onClick: S,
        children: [
          /* @__PURE__ */ j.jsx(L1, { doc: u, obj: M, ev: yn ? { ...I, overrideColor: yn } : I, transform: Ke, session: R }),
          I.highlight && /* @__PURE__ */ j.jsx(t1, { effect: I.highlight, transform: Ke })
        ]
      },
      M.id
    );
  };
  return /* @__PURE__ */ j.jsxs("div", { className: "cs-player", children: [
    me?.audioItems.map((M) => {
      const I = u.assets[M.clip.assetId], $ = me.audioItems.some((be) => be.track.audio?.solo);
      return I?.kind === "audio" && /* @__PURE__ */ j.jsx(
        i1,
        {
          item: M,
          asset: I,
          sceneTime: R.sceneTimeMs,
          playing: R.status === "playing" && (!$ || !!M.track.audio?.solo)
        },
        M.clipId
      );
    }),
    /* @__PURE__ */ j.jsxs("div", { className: "cs-player__bar", children: [
      /* @__PURE__ */ j.jsxs("div", { className: "cs-player__controls", children: [
        /* @__PURE__ */ j.jsxs(
          "button",
          {
            type: "button",
            className: "cs-btn cs-btn--sm cs-btn--primary",
            onClick: () => R.status === "paused" ? m.resume() : m.pause(),
            children: [
              R.status === "paused" ? /* @__PURE__ */ j.jsx(g1, { size: 14 }) : /* @__PURE__ */ j.jsx(h1, { size: 14 }),
              /* @__PURE__ */ j.jsx("span", { children: R.status === "paused" ? "Resume" : "Pause" })
            ]
          }
        ),
        /* @__PURE__ */ j.jsxs("button", { type: "button", className: "cs-btn cs-btn--sm", onClick: () => m.restart(), children: [
          /* @__PURE__ */ j.jsx(Lg, { size: 14 }),
          /* @__PURE__ */ j.jsx("span", { children: "Restart" })
        ] }),
        /* @__PURE__ */ j.jsxs("span", { className: "cs-player__status", children: [
          le?.name ?? "Ended",
          " · ",
          R.status
        ] })
      ] }),
      /* @__PURE__ */ j.jsxs("div", { className: "cs-player__controls", children: [
        /* @__PURE__ */ j.jsxs("span", { className: "cs-player__time tabular-nums", children: [
          "Scene ",
          (R.sceneTimeMs / 1e3).toFixed(1),
          "s / ",
          ((me?.durationMs ?? 0) / 1e3).toFixed(1),
          "s"
        ] }),
        d && /* @__PURE__ */ j.jsxs(
          "button",
          {
            type: "button",
            className: \`cs-btn cs-btn--sm \${b ? "cs-btn--primary" : ""}\`,
            onClick: () => p((M) => !M),
            children: [
              /* @__PURE__ */ j.jsx(r1, { size: 14 }),
              /* @__PURE__ */ j.jsx("span", { children: "Trace" })
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ j.jsxs("div", { className: "cs-player__stage-wrap", children: [
      /* @__PURE__ */ j.jsxs("svg", { className: "cs-player__svg", viewBox: \`0 0 \${G} \${W}\`, children: [
        le?.background.kind === "solid" ? /* @__PURE__ */ j.jsx("rect", { x: 0, y: 0, width: G, height: W, fill: le.background.color }) : qe ? /* @__PURE__ */ j.jsx("svg", { x: 0, y: 0, width: G, height: W, viewBox: \`0 0 \${qe.artboard.width} \${qe.artboard.height}\`, preserveAspectRatio: "xMidYMid slice", children: /* @__PURE__ */ j.jsx(Jo, { artwork: qe }) }) : /* @__PURE__ */ j.jsx("rect", { x: 0, y: 0, width: G, height: W, fill: "#F8FAFC" }),
        pe.map((M) => Ce(M)),
        /* @__PURE__ */ j.jsx(e1, { states: ye, width: G, height: W, included: pe.map((M) => M.id) }),
        Q?.kind === "drawingTracing" && ue?.kind === "drawingTracing" && u.objects[Q.config.regionObjectId] && /* @__PURE__ */ j.jsx(
          n1,
          {
            activity: Q,
            run: ue,
            region: u.objects[Q.config.regionObjectId],
            submit: (M) => m.submitActivityInput(Q.id, { kind: "addStroke", stroke: M })
          },
          ue.attemptId
        )
      ] }),
      Q && ue && ue.status !== "completed" && /* @__PURE__ */ j.jsxs("div", { className: "cs-player__activity-overlay", children: [
        Q.feedbackBarrier === "manualContinue" && ue.status === "feedback" && /* @__PURE__ */ j.jsx(
          "button",
          {
            className: "cs-btn cs-btn--primary",
            disabled: R.feedbackTimeMs < (m.pendingBarrier?.requiredActionEndMs ?? 0),
            onClick: () => m.continueAfterFeedback(),
            children: "Continue"
          }
        ),
        Q.kind === "multipleChoice" && ue.kind === "multipleChoice" && /* @__PURE__ */ j.jsx("div", { className: "cs-activity-hud", children: ue.optionOrder.map((M) => {
          const I = Q.config.options.find(($) => $.id === M);
          return I && /* @__PURE__ */ j.jsx(
            "button",
            {
              className: "cs-btn",
              "aria-pressed": ue.selectedOptionIds.includes(M),
              onClick: () => m.submitActivityInput(Q.id, { kind: "selectOption", optionId: M }),
              children: u.objects[I.objectId]?.name
            },
            M
          );
        }) }),
        ue.kind === "counting" && /* @__PURE__ */ j.jsxs("output", { className: "cs-activity-hud", children: [
          "Count ",
          ue.count
        ] }),
        Q.kind === "puzzle" && ue.kind === "puzzle" && Q.config.allowRotation && /* @__PURE__ */ j.jsx("div", { className: "cs-activity-hud", children: ue.placements.map((M) => /* @__PURE__ */ j.jsxs(
          "button",
          {
            className: "cs-btn",
            disabled: M.locked,
            onClick: () => m.submitActivityInput(Q.id, { ...M, kind: "placePuzzlePiece", rotationDeg: (M.rotationDeg + 15) % 360 }),
            children: [
              "Rotate ",
              u.objects[M.objectId]?.name
            ]
          },
          M.objectId
        )) }),
        Q.submission.mode === "manual" && !["fillBlanks", "voiceAnswer", "arrangeOrder"].includes(Q.kind) && /* @__PURE__ */ j.jsx("button", { className: "cs-btn cs-btn--primary", onClick: () => m.submitActivityInput(Q.id, { kind: "submit" }), children: "Check answer" }),
        Q.kind === "fillBlanks" && ue.kind === "fillBlanks" && /* @__PURE__ */ j.jsxs("div", { className: "cs-activity-hud", children: [
          Q.config.blanks.map((M) => /* @__PURE__ */ j.jsx(
            "input",
            {
              type: "text",
              className: "cs-activity-hud__input",
              placeholder: M.placeholder || "Type answer…",
              value: ue.responses[M.id] ?? "",
              onCompositionStart: () => Y(!0),
              onCompositionEnd: (I) => {
                Y(!1), m.submitActivityInput(Q.id, {
                  kind: "setBlank",
                  blankId: M.id,
                  value: I.target.value
                });
              },
              onChange: (I) => m.submitActivityInput(Q.id, {
                kind: "setBlank",
                blankId: M.id,
                value: I.target.value
              }),
              onKeyDown: (I) => {
                I.key === "Enter" && !H && m.submitActivityInput(Q.id, { kind: "submit" });
              }
            },
            M.id
          )),
          /* @__PURE__ */ j.jsx(
            "button",
            {
              type: "button",
              className: "cs-btn cs-btn--primary",
              onClick: () => m.submitActivityInput(Q.id, { kind: "submit" }),
              children: "Check Answer"
            }
          )
        ] }),
        Q.kind === "arrangeOrder" && ue.kind === "arrangeOrder" && /* @__PURE__ */ j.jsxs("div", { className: "cs-activity-hud", children: [
          ue.currentOrder.map((M, I) => /* @__PURE__ */ j.jsxs(
            "button",
            {
              type: "button",
              className: "cs-btn",
              onClick: () => m.submitActivityInput(Q.id, {
                kind: "reorderItem",
                fromIndex: I,
                toIndex: (I + 1) % ue.currentOrder.length
              }),
              children: [
                u.objects[M]?.name ?? M,
                " ↻"
              ]
            },
            M
          )),
          /* @__PURE__ */ j.jsx(
            "button",
            {
              type: "button",
              className: "cs-btn cs-btn--primary",
              onClick: () => m.submitActivityInput(Q.id, { kind: "submit" }),
              children: "Submit Order"
            }
          )
        ] }),
        Q.kind === "dragDrop" && ue.kind === "dragDrop" && /* @__PURE__ */ j.jsxs("div", { className: "cs-activity-hud", children: [
          Q.config.draggableIds.map((M) => /* @__PURE__ */ j.jsxs(
            "button",
            {
              type: "button",
              className: \`cs-btn \${T === M ? "cs-btn--primary" : ""}\`,
              onClick: () => z(M),
              children: [
                "Pick: ",
                u.objects[M]?.name ?? M
              ]
            },
            M
          )),
          T && Q.config.targets.map((M) => /* @__PURE__ */ j.jsxs(
            "button",
            {
              type: "button",
              className: "cs-btn",
              onClick: () => {
                m.submitActivityInput(Q.id, {
                  kind: "placeDraggable",
                  draggableId: T,
                  targetId: M.objectId
                }), z(null);
              },
              children: [
                "Drop on ",
                u.objects[M.objectId]?.name ?? M.objectId
              ]
            },
            M.objectId
          ))
        ] }),
        Q.kind === "matchPairs" && ue.kind === "matchPairs" && /* @__PURE__ */ j.jsxs("div", { className: "cs-activity-hud", children: [
          Q.config.sourceIds.map((M) => /* @__PURE__ */ j.jsx(
            "button",
            {
              type: "button",
              className: \`cs-btn \${k === M ? "cs-btn--primary" : ""}\`,
              onClick: () => v(M),
              children: u.objects[M]?.name ?? M
            },
            M
          )),
          k && Q.config.targetIds.map((M) => /* @__PURE__ */ j.jsxs(
            "button",
            {
              type: "button",
              className: "cs-btn",
              onClick: () => {
                m.submitActivityInput(Q.id, {
                  kind: "connectPair",
                  sourceId: k,
                  targetId: M
                }), v(null);
              },
              children: [
                "→ ",
                u.objects[M]?.name ?? M
              ]
            },
            M
          ))
        ] }),
        Q.kind === "coloring" && ue.kind === "coloring" && /* @__PURE__ */ j.jsxs("div", { className: "cs-activity-hud", children: [
          Q.config.palette.map((M) => /* @__PURE__ */ j.jsx(
            "button",
            {
              type: "button",
              className: \`cs-btn \${O === M ? "cs-btn--primary" : ""}\`,
              onClick: () => q(M),
              children: M
            },
            M
          )),
          Q.config.regions.map((M) => /* @__PURE__ */ j.jsxs(
            "button",
            {
              type: "button",
              className: "cs-btn",
              onClick: () => m.submitActivityInput(Q.id, {
                kind: "colorRegion",
                regionId: M.id,
                color: O
              }),
              children: [
                "Fill ",
                M.id
              ]
            },
            M.id
          ))
        ] }),
        Q.kind === "voiceAnswer" && ue.kind === "voiceAnswer" && /* @__PURE__ */ j.jsx(
          G1,
          {
            activity: Q,
            run: ue,
            paused: R.status === "paused",
            submit: (M) => m.submitActivityInput(Q.id, M)
          },
          ue.attemptId
        ),
        Q.kind === "interactiveStory" && /* @__PURE__ */ j.jsx("div", { className: "cs-activity-hud", children: dv(Q, u, R, R.sceneId).map((M) => /* @__PURE__ */ j.jsx(
          "button",
          {
            type: "button",
            className: "cs-btn cs-btn--primary",
            onClick: () => m.submitActivityInput(Q.id, {
              kind: "chooseStory",
              choiceId: M.id
            }),
            children: u.objects[M.objectId]?.name ?? M.id
          },
          M.id
        )) })
      ] }),
      R.status === "ended" && /* @__PURE__ */ j.jsxs("div", { className: "cs-player__ended", children: [
        /* @__PURE__ */ j.jsx("h3", { children: "Lesson Complete" }),
        /* @__PURE__ */ j.jsxs("button", { type: "button", className: "cs-btn cs-btn--primary", onClick: () => m.restart(), children: [
          /* @__PURE__ */ j.jsx(Lg, { size: 15 }),
          /* @__PURE__ */ j.jsx("span", { children: "Play Again" })
        ] })
      ] })
    ] }),
    b && /* @__PURE__ */ j.jsx("div", { className: "cs-player__debug", children: /* @__PURE__ */ j.jsxs("div", { className: "cs-player__debug-cols", children: [
      /* @__PURE__ */ j.jsxs("div", { children: [
        /* @__PURE__ */ j.jsx("strong", { children: "Variables:" }),
        " ",
        Object.entries(R.variables).map(([M, I]) => \`\${u.variables[M]?.name ?? M}=\${String(I)}\`).join(", ") || "none"
      ] }),
      /* @__PURE__ */ j.jsxs("div", { children: [
        /* @__PURE__ */ j.jsxs("strong", { children: [
          "Events (",
          m.debugTrace.length,
          "):"
        ] }),
        " ",
        m.debugTrace.slice(-5).map((M) => M.summary).join(" → ")
      ] })
    ] }) })
  ] });
};
async function K1() {
  const u = bp.createRoot(document.getElementById("root"));
  try {
    const i = await fetch("./lesson.json");
    if (!i.ok) throw new Error("Could not load lesson.json.");
    const c = Wp(await i.json());
    if (!c.ok || !c.document) throw new Error("The lesson is invalid.");
    const r = c.document;
    document.title = r.name, document.documentElement.lang = r.settings.language, u.render(/* @__PURE__ */ j.jsx(Q1, { project: r, mode: "player" }));
  } catch (i) {
    u.render(/* @__PURE__ */ j.jsx("p", { role: "alert", children: i instanceof Error ? i.message : "Could not open lesson." }));
  }
}
K1();
`,e=`.cs-player{display:flex;flex-direction:column;inline-size:100%;block-size:100%;background:var(--cs-bg-workspace)}.cs-player__bar{display:flex;align-items:center;justify-content:space-between;padding:var(--cs-space-2) var(--cs-space-4);background:var(--cs-bg-panel);border-block-end:1px solid var(--cs-border)}.cs-player__controls{display:flex;align-items:center;gap:var(--cs-space-2)}.cs-player__status{font-size:var(--cs-text-control);color:var(--cs-text-secondary)}.cs-player__time{font-size:var(--cs-text-control);color:var(--cs-accent-strong)}.cs-player__stage-wrap{flex:1;position:relative;display:flex;align-items:center;justify-content:center;padding:var(--cs-space-4);background:var(--cs-bg-canvas);overflow:hidden}.cs-player__svg{max-inline-size:100%;max-block-size:100%;aspect-ratio:16/9;border:1px solid var(--cs-border-strong);border-radius:var(--cs-radius-md);box-shadow:0 12px 36px #00000080}.cs-player__activity-overlay{position:absolute;inset-block-end:var(--cs-space-5);inset-inline:0;display:flex;justify-content:center;pointer-events:none}.cs-player__ended{position:absolute;padding:var(--cs-space-5);background:var(--cs-bg-panel);border:1px solid var(--cs-border-strong);border-radius:var(--cs-radius-lg);box-shadow:var(--cs-shadow-dialog);display:flex;flex-direction:column;align-items:center;gap:var(--cs-space-3)}.cs-player__ended h3{margin:0}.cs-player__debug{padding:var(--cs-space-2) var(--cs-space-4);background:var(--cs-bg-elevated);border-block-start:1px solid var(--cs-border);font-size:var(--cs-text-meta);color:var(--cs-text-secondary)}.cs-player__debug-cols{display:flex;flex-direction:column;gap:4px}.cs-player-obj{cursor:pointer}.cs-activity-hud{pointer-events:auto;display:flex;flex-wrap:wrap;align-items:center;gap:var(--cs-space-2);padding:var(--cs-space-2) var(--cs-space-3);background:var(--cs-bg-panel);border:1px solid var(--cs-accent);border-radius:var(--cs-radius-lg);box-shadow:var(--cs-shadow-popover)}.cs-activity-hud__input{block-size:36px;padding-inline:var(--cs-space-3);background:var(--cs-bg-input);border:1px solid var(--cs-border);border-radius:var(--cs-radius-md);color:var(--cs-text);font-size:15px}.cs-player__drawing-area,.cs-player-obj{touch-action:none}.cs-player__drawing-area{cursor:crosshair}.cs-activity-hud button[aria-pressed=true]{outline:2px solid var(--cs-accent)}:root{--cs-bg-workspace: #14141C;--cs-bg-canvas: #101017;--cs-bg-panel: #1C1C26;--cs-bg-elevated: #242430;--cs-bg-input: #181820;--cs-bg-hover: #2C2C3A;--cs-bg-selected: #3D3459;--cs-border: #343440;--cs-border-strong: #505063;--cs-accent: #8B7CF6;--cs-accent-hover: #A192FF;--cs-accent-strong: #B6A5FF;--cs-on-accent: #14141C;--cs-text: #F2F2F5;--cs-text-secondary: #9B9BAA;--cs-text-muted: #6F6F80;--cs-focus: #B6A5FF;--cs-success: #56B89D;--cs-warning: #E5B65D;--cs-danger: #E57373;--cs-info: #91B7F8;--cs-clip-visual: #51447C;--cs-clip-interactive: #66532E;--cs-clip-audio: #305B54;--cs-clip-label: #F2F2F5;--cs-playhead: #B6A5FF;color-scheme:dark}:root{--cs-space-1: 4px;--cs-space-2: 8px;--cs-space-3: 12px;--cs-space-4: 16px;--cs-space-5: 24px;--cs-space-6: 32px;--cs-radius-sm: 4px;--cs-radius-md: 6px;--cs-radius-lg: 8px;--cs-shadow-popover: 0 8px 24px rgba(0, 0, 0, .45);--cs-shadow-dialog: 0 16px 40px rgba(0, 0, 0, .55);--cs-transition-fast: .12s cubic-bezier(.2, 0, 0, 1);--cs-transition-panel: .18s cubic-bezier(.2, 0, 0, 1)}:root{--cs-font-sans: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans Tamil", "Kohinoor Tamil", system-ui, sans-serif;--cs-font-mono: ui-monospace, "SFMono-Regular", Menlo, Monaco, Consolas, monospace;--cs-text-project-title: 15px;--cs-text-panel-heading: 14px;--cs-text-section-heading: 13px;--cs-text-label: 13px;--cs-text-control: 12px;--cs-text-meta: 11px;--cs-text-dialog-title: 18px}:root{--cs-topbar-height: 52px;--cs-rail-width: 52px;--cs-design-rail-width: 48px;--cs-toolbar-height: 40px;--cs-panel-width: 320px;--cs-panel-min-width: 280px;--cs-panel-max-width: 420px;--cs-timeline-height: 260px;--cs-track-height: 36px;--cs-control-height: 32px;--cs-control-height-sm: 28px;--cs-control-height-lg: 36px}*,*:before,*:after{box-sizing:border-box}html,body,#root{margin:0;padding:0;inline-size:100%;block-size:100%;background-color:var(--cs-bg-workspace);color:var(--cs-text);font-family:var(--cs-font-sans);font-size:var(--cs-text-label);line-height:1.4;-webkit-font-smoothing:antialiased;overflow:hidden}button,input,select,textarea{font-family:inherit;color:inherit}button{cursor:pointer}.tabular-nums{font-variant-numeric:tabular-nums}@media(prefers-reduced-motion:reduce){:root{--cs-transition-fast: 0ms;--cs-transition-panel: 0ms}}:focus-visible{outline:2px solid var(--cs-focus);outline-offset:2px}.cs-sr-only{position:absolute;inline-size:1px;block-size:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}.cs-btn{display:inline-flex;align-items:center;justify-content:center;gap:var(--cs-space-1);block-size:var(--cs-control-height);padding-inline:var(--cs-space-3);border-radius:var(--cs-radius-md);border:1px solid var(--cs-border);background:var(--cs-bg-elevated);color:var(--cs-text);font-size:var(--cs-text-control);font-weight:500;white-space:nowrap}.cs-btn:hover:not(:disabled){background:var(--cs-bg-hover)}.cs-btn:disabled{opacity:.45;cursor:not-allowed}.cs-btn--sm{block-size:var(--cs-control-height-sm);padding-inline:var(--cs-space-2)}.cs-btn--primary{background:var(--cs-accent);border-color:var(--cs-accent);color:var(--cs-on-accent);font-weight:600}.cs-btn--primary:hover:not(:disabled){background:var(--cs-accent-hover)}.cs-btn--danger{border-color:var(--cs-danger);color:var(--cs-danger)}.cs-tool-btn{display:inline-flex;align-items:center;justify-content:center;inline-size:28px;block-size:28px;border:1px solid transparent;border-radius:var(--cs-radius-sm);background:transparent;color:var(--cs-text-secondary)}.cs-tool-btn:hover{background:var(--cs-bg-hover);color:var(--cs-text)}.cs-tool-btn--active{background:var(--cs-bg-selected);border-color:var(--cs-accent);color:var(--cs-accent-strong)}.cs-tool-btn--danger:hover{color:var(--cs-danger)}.cs-route-loading{display:grid;place-items:center;min-height:48px;color:var(--cs-text-secondary)}.cs-modal-backdrop{position:fixed;inset:0;z-index:1000;display:flex;align-items:center;justify-content:center;background:#0a0a10b8;padding:var(--cs-space-4)}.cs-modal{display:flex;flex-direction:column;max-block-size:90vh;background:var(--cs-bg-panel);border:1px solid var(--cs-border-strong);border-radius:var(--cs-radius-lg);box-shadow:var(--cs-shadow-dialog);overflow:hidden}.cs-modal--sm{inline-size:min(420px,100%)}.cs-modal--md{inline-size:min(640px,100%)}.cs-modal--lg{inline-size:min(960px,100%)}.cs-modal--xl{inline-size:min(1200px,100%);block-size:min(820px,90vh)}.cs-modal__header{display:flex;align-items:center;justify-content:space-between;padding:var(--cs-space-3) var(--cs-space-4);border-block-end:1px solid var(--cs-border)}.cs-modal__title{margin:0;font-size:var(--cs-text-dialog-title);font-weight:600;color:var(--cs-text)}.cs-modal__close{display:inline-flex;align-items:center;justify-content:center;inline-size:28px;block-size:28px;border:none;border-radius:var(--cs-radius-sm);background:transparent;color:var(--cs-text-secondary)}.cs-modal__close:hover{background:var(--cs-bg-hover);color:var(--cs-text)}.cs-modal__body{flex:1;overflow:auto;padding:var(--cs-space-4)}.cs-modal__footer{display:flex;align-items:center;justify-content:flex-end;gap:var(--cs-space-2);padding:var(--cs-space-3) var(--cs-space-4);border-block-start:1px solid var(--cs-border)}
`;export{n as javascript,e as stylesheet};
