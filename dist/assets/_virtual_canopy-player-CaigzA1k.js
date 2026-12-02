const n=`function ap(c) {
  return c && c.__esModule && Object.prototype.hasOwnProperty.call(c, "default") ? c.default : c;
}
var Oo = { exports: {} }, Xi = {};
var yg;
function lp() {
  if (yg) return Xi;
  yg = 1;
  var c = /* @__PURE__ */ Symbol.for("react.transitional.element"), i = /* @__PURE__ */ Symbol.for("react.fragment");
  function s(r, o, d) {
    var g = null;
    if (d !== void 0 && (g = "" + d), o.key !== void 0 && (g = "" + o.key), "key" in o) {
      d = {};
      for (var m in o)
        m !== "key" && (d[m] = o[m]);
    } else d = o;
    return o = d.ref, {
      $$typeof: c,
      type: r,
      key: g,
      ref: o !== void 0 ? o : null,
      props: d
    };
  }
  return Xi.Fragment = i, Xi.jsx = s, Xi.jsxs = s, Xi;
}
var pg;
function ip() {
  return pg || (pg = 1, Oo.exports = lp()), Oo.exports;
}
var q = ip(), Mo = { exports: {} }, Qi = {}, zo = { exports: {} }, No = {};
var bg;
function up() {
  return bg || (bg = 1, (function(c) {
    function i(O, U) {
      var K = O.length;
      O.push(U);
      e: for (; 0 < K; ) {
        var me = K - 1 >>> 1, fe = O[me];
        if (0 < o(fe, U))
          O[me] = U, O[K] = fe, K = me;
        else break e;
      }
    }
    function s(O) {
      return O.length === 0 ? null : O[0];
    }
    function r(O) {
      if (O.length === 0) return null;
      var U = O[0], K = O.pop();
      if (K !== U) {
        O[0] = K;
        e: for (var me = 0, fe = O.length, Je = fe >>> 1; me < Je; ) {
          var Et = 2 * (me + 1) - 1, gn = O[Et], S = Et + 1, w = O[S];
          if (0 > o(gn, K))
            S < fe && 0 > o(w, gn) ? (O[me] = w, O[S] = K, me = S) : (O[me] = gn, O[Et] = K, me = Et);
          else if (S < fe && 0 > o(w, K))
            O[me] = w, O[S] = K, me = S;
          else break e;
        }
      }
      return U;
    }
    function o(O, U) {
      var K = O.sortIndex - U.sortIndex;
      return K !== 0 ? K : O.id - U.id;
    }
    if (c.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var d = performance;
      c.unstable_now = function() {
        return d.now();
      };
    } else {
      var g = Date, m = g.now();
      c.unstable_now = function() {
        return g.now() - m;
      };
    }
    var x = [], b = [], y = 1, p = null, C = 3, j = !1, k = !1, Z = !1, I = !1, B = typeof setTimeout == "function" ? setTimeout : null, te = typeof clearTimeout == "function" ? clearTimeout : null, G = typeof setImmediate < "u" ? setImmediate : null;
    function ve(O) {
      for (var U = s(b); U !== null; ) {
        if (U.callback === null) r(b);
        else if (U.startTime <= O)
          r(b), U.sortIndex = U.expirationTime, i(x, U);
        else break;
        U = s(b);
      }
    }
    function He(O) {
      if (Z = !1, ve(O), !k)
        if (s(x) !== null)
          k = !0, Le || (Le = !0, lt());
        else {
          var U = s(b);
          U !== null && ke(He, U.startTime - O);
        }
    }
    var Le = !1, ae = -1, he = 5, We = -1;
    function Q() {
      return I ? !0 : !(c.unstable_now() - We < he);
    }
    function ce() {
      if (I = !1, Le) {
        var O = c.unstable_now();
        We = O;
        var U = !0;
        try {
          e: {
            k = !1, Z && (Z = !1, te(ae), ae = -1), j = !0;
            var K = C;
            try {
              t: {
                for (ve(O), p = s(x); p !== null && !(p.expirationTime > O && Q()); ) {
                  var me = p.callback;
                  if (typeof me == "function") {
                    p.callback = null, C = p.priorityLevel;
                    var fe = me(
                      p.expirationTime <= O
                    );
                    if (O = c.unstable_now(), typeof fe == "function") {
                      p.callback = fe, ve(O), U = !0;
                      break t;
                    }
                    p === s(x) && r(x), ve(O);
                  } else r(x);
                  p = s(x);
                }
                if (p !== null) U = !0;
                else {
                  var Je = s(b);
                  Je !== null && ke(
                    He,
                    Je.startTime - O
                  ), U = !1;
                }
              }
              break e;
            } finally {
              p = null, C = K, j = !1;
            }
            U = void 0;
          }
        } finally {
          U ? lt() : Le = !1;
        }
      }
    }
    var lt;
    if (typeof G == "function")
      lt = function() {
        G(ce);
      };
    else if (typeof MessageChannel < "u") {
      var Ge = new MessageChannel(), ye = Ge.port2;
      Ge.port1.onmessage = ce, lt = function() {
        ye.postMessage(null);
      };
    } else
      lt = function() {
        B(ce, 0);
      };
    function ke(O, U) {
      ae = B(function() {
        O(c.unstable_now());
      }, U);
    }
    c.unstable_IdlePriority = 5, c.unstable_ImmediatePriority = 1, c.unstable_LowPriority = 4, c.unstable_NormalPriority = 3, c.unstable_Profiling = null, c.unstable_UserBlockingPriority = 2, c.unstable_cancelCallback = function(O) {
      O.callback = null;
    }, c.unstable_forceFrameRate = function(O) {
      0 > O || 125 < O ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : he = 0 < O ? Math.floor(1e3 / O) : 5;
    }, c.unstable_getCurrentPriorityLevel = function() {
      return C;
    }, c.unstable_next = function(O) {
      switch (C) {
        case 1:
        case 2:
        case 3:
          var U = 3;
          break;
        default:
          U = C;
      }
      var K = C;
      C = U;
      try {
        return O();
      } finally {
        C = K;
      }
    }, c.unstable_requestPaint = function() {
      I = !0;
    }, c.unstable_runWithPriority = function(O, U) {
      switch (O) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          O = 3;
      }
      var K = C;
      C = O;
      try {
        return U();
      } finally {
        C = K;
      }
    }, c.unstable_scheduleCallback = function(O, U, K) {
      var me = c.unstable_now();
      switch (typeof K == "object" && K !== null ? (K = K.delay, K = typeof K == "number" && 0 < K ? me + K : me) : K = me, O) {
        case 1:
          var fe = -1;
          break;
        case 2:
          fe = 250;
          break;
        case 5:
          fe = 1073741823;
          break;
        case 4:
          fe = 1e4;
          break;
        default:
          fe = 5e3;
      }
      return fe = K + fe, O = {
        id: y++,
        callback: U,
        priorityLevel: O,
        startTime: K,
        expirationTime: fe,
        sortIndex: -1
      }, K > me ? (O.sortIndex = K, i(b, O), s(x) === null && O === s(b) && (Z ? (te(ae), ae = -1) : Z = !0, ke(He, K - me))) : (O.sortIndex = fe, i(x, O), k || j || (k = !0, Le || (Le = !0, lt()))), O;
    }, c.unstable_shouldYield = Q, c.unstable_wrapCallback = function(O) {
      var U = C;
      return function() {
        var K = C;
        C = U;
        try {
          return O.apply(this, arguments);
        } finally {
          C = K;
        }
      };
    };
  })(No)), No;
}
var _g;
function sp() {
  return _g || (_g = 1, zo.exports = up()), zo.exports;
}
var Co = { exports: {} }, se = {};
var Sg;
function cp() {
  if (Sg) return se;
  Sg = 1;
  var c = /* @__PURE__ */ Symbol.for("react.transitional.element"), i = /* @__PURE__ */ Symbol.for("react.portal"), s = /* @__PURE__ */ Symbol.for("react.fragment"), r = /* @__PURE__ */ Symbol.for("react.strict_mode"), o = /* @__PURE__ */ Symbol.for("react.profiler"), d = /* @__PURE__ */ Symbol.for("react.consumer"), g = /* @__PURE__ */ Symbol.for("react.context"), m = /* @__PURE__ */ Symbol.for("react.forward_ref"), x = /* @__PURE__ */ Symbol.for("react.suspense"), b = /* @__PURE__ */ Symbol.for("react.memo"), y = /* @__PURE__ */ Symbol.for("react.lazy"), p = /* @__PURE__ */ Symbol.for("react.activity"), C = /* @__PURE__ */ Symbol.for("react.view_transition"), j = Symbol.iterator;
  function k(S) {
    return S === null || typeof S != "object" ? null : (S = j && S[j] || S["@@iterator"], typeof S == "function" ? S : null);
  }
  var Z = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, I = Object.assign, B = {};
  function te(S, w, W) {
    this.props = S, this.context = w, this.refs = B, this.updater = W || Z;
  }
  te.prototype.isReactComponent = {}, te.prototype.setState = function(S, w) {
    if (typeof S != "object" && typeof S != "function" && S != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, S, w, "setState");
  }, te.prototype.forceUpdate = function(S) {
    this.updater.enqueueForceUpdate(this, S, "forceUpdate");
  };
  function G() {
  }
  G.prototype = te.prototype;
  function ve(S, w, W) {
    this.props = S, this.context = w, this.refs = B, this.updater = W || Z;
  }
  var He = ve.prototype = new G();
  He.constructor = ve, I(He, te.prototype), He.isPureReactComponent = !0;
  var Le = Array.isArray;
  function ae() {
  }
  var he = { H: null, A: null, T: null, S: null }, We = Object.prototype.hasOwnProperty;
  function Q(S, w, W) {
    var P = W.ref;
    return {
      $$typeof: c,
      type: S,
      key: w,
      ref: P !== void 0 ? P : null,
      props: W
    };
  }
  function ce(S, w) {
    return Q(S.type, w, S.props);
  }
  function lt(S) {
    return typeof S == "object" && S !== null && S.$$typeof === c;
  }
  function Ge(S) {
    var w = { "=": "=0", ":": "=2" };
    return "$" + S.replace(/[=:]/g, function(W) {
      return w[W];
    });
  }
  var ye = /\\/+/g;
  function ke(S, w) {
    return typeof S == "object" && S !== null && S.key != null ? Ge("" + S.key) : w.toString(36);
  }
  function O(S) {
    switch (S.status) {
      case "fulfilled":
        return S.value;
      case "rejected":
        throw S.reason;
      default:
        switch (typeof S.status == "string" ? S.then(ae, ae) : (S.status = "pending", S.then(
          function(w) {
            S.status === "pending" && (S.status = "fulfilled", S.value = w);
          },
          function(w) {
            S.status === "pending" && (S.status = "rejected", S.reason = w);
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
  function U(S, w, W, P, _e) {
    var Se = typeof S;
    (Se === "undefined" || Se === "boolean") && (S = null);
    var Ee = !1;
    if (S === null) Ee = !0;
    else
      switch (Se) {
        case "bigint":
        case "string":
        case "number":
          Ee = !0;
          break;
        case "object":
          switch (S.$$typeof) {
            case c:
            case i:
              Ee = !0;
              break;
            case y:
              return Ee = S._init, U(
                Ee(S._payload),
                w,
                W,
                P,
                _e
              );
          }
      }
    if (Ee)
      return _e = _e(S), Ee = P === "" ? "." + ke(S, 0) : P, Le(_e) ? (W = "", Ee != null && (W = Ee.replace(ye, "$&/") + "/"), U(_e, w, W, "", function(ln) {
        return ln;
      })) : _e != null && (lt(_e) && (_e = ce(
        _e,
        W + (_e.key == null || S && S.key === _e.key ? "" : ("" + _e.key).replace(
          ye,
          "$&/"
        ) + "/") + Ee
      )), w.push(_e)), 1;
    Ee = 0;
    var $ = P === "" ? "." : P + ":";
    if (Le(S))
      for (var le = 0; le < S.length; le++)
        P = S[le], Se = $ + ke(P, le), Ee += U(
          P,
          w,
          W,
          Se,
          _e
        );
    else if (le = k(S), typeof le == "function")
      for (S = le.call(S), le = 0; !(P = S.next()).done; )
        P = P.value, Se = $ + ke(P, le++), Ee += U(
          P,
          w,
          W,
          Se,
          _e
        );
    else if (Se === "object") {
      if (typeof S.then == "function")
        return U(
          O(S),
          w,
          W,
          P,
          _e
        );
      throw w = String(S), Error(
        "Objects are not valid as a React child (found: " + (w === "[object Object]" ? "object with keys {" + Object.keys(S).join(", ") + "}" : w) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return Ee;
  }
  function K(S, w, W) {
    if (S == null) return S;
    var P = [], _e = 0;
    return U(S, P, "", "", function(Se) {
      return w.call(W, Se, _e++);
    }), P;
  }
  function me(S) {
    if (S._status === -1) {
      var w = S._result, W = w();
      W.then(
        function(P) {
          (S._status === 0 || S._status === -1) && (S._status = 1, S._result = P, W.status === void 0 && (W.status = "fulfilled", W.value = P));
        },
        function(P) {
          (S._status === 0 || S._status === -1) && (S._status = 2, S._result = P, W.status === void 0 && (W.status = "rejected", W.reason = P));
        }
      ), S._status === -1 && (S._status = 0, S._result = W);
    }
    if (S._status === 1) return S._result.default;
    throw S._result;
  }
  var fe = typeof reportError == "function" ? reportError : function(S) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var w = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof S == "object" && S !== null && typeof S.message == "string" ? String(S.message) : String(S),
        error: S
      });
      if (!window.dispatchEvent(w)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", S);
      return;
    }
    console.error(S);
  };
  function Je(S) {
    var w = he.T, W = {};
    W.types = w !== null ? w.types : null, he.T = W;
    try {
      var P = S(), _e = he.S;
      _e !== null && _e(W, P), typeof P == "object" && P !== null && typeof P.then == "function" && P.then(ae, fe);
    } catch (Se) {
      fe(Se);
    } finally {
      w !== null && W.types !== null && (w.types = W.types), he.T = w;
    }
  }
  function Et(S) {
    var w = he.T;
    if (w !== null) {
      var W = w.types;
      W === null ? w.types = [S] : W.indexOf(S) === -1 && W.push(S);
    } else Je(Et.bind(null, S));
  }
  var gn = {
    map: K,
    forEach: function(S, w, W) {
      K(
        S,
        function() {
          w.apply(this, arguments);
        },
        W
      );
    },
    count: function(S) {
      var w = 0;
      return K(S, function() {
        w++;
      }), w;
    },
    toArray: function(S) {
      return K(S, function(w) {
        return w;
      }) || [];
    },
    only: function(S) {
      if (!lt(S))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return S;
    }
  };
  return se.Activity = p, se.Children = gn, se.Component = te, se.Fragment = s, se.Profiler = o, se.PureComponent = ve, se.StrictMode = r, se.Suspense = x, se.ViewTransition = C, se.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = he, se.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(S) {
      return he.H.useMemoCache(S);
    }
  }, se.addTransitionType = Et, se.cache = function(S) {
    return function() {
      return S.apply(null, arguments);
    };
  }, se.cacheSignal = function() {
    return null;
  }, se.cloneElement = function(S, w, W) {
    if (S == null)
      throw Error(
        "The argument must be a React element, but you passed " + S + "."
      );
    var P = I({}, S.props), _e = S.key;
    if (w != null)
      for (Se in w.key !== void 0 && (_e = "" + w.key), w)
        !We.call(w, Se) || Se === "key" || Se === "__self" || Se === "__source" || Se === "ref" && w.ref === void 0 || (P[Se] = w[Se]);
    var Se = arguments.length - 2;
    if (Se === 1) P.children = W;
    else if (1 < Se) {
      for (var Ee = Array(Se), $ = 0; $ < Se; $++)
        Ee[$] = arguments[$ + 2];
      P.children = Ee;
    }
    return Q(S.type, _e, P);
  }, se.createContext = function(S) {
    return S = {
      $$typeof: g,
      _currentValue: S,
      _currentValue2: S,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, S.Provider = S, S.Consumer = {
      $$typeof: d,
      _context: S
    }, S;
  }, se.createElement = function(S, w, W) {
    var P, _e = {}, Se = null;
    if (w != null)
      for (P in w.key !== void 0 && (Se = "" + w.key), w)
        We.call(w, P) && P !== "key" && P !== "__self" && P !== "__source" && (_e[P] = w[P]);
    var Ee = arguments.length - 2;
    if (Ee === 1) _e.children = W;
    else if (1 < Ee) {
      for (var $ = Array(Ee), le = 0; le < Ee; le++)
        $[le] = arguments[le + 2];
      _e.children = $;
    }
    if (S && S.defaultProps)
      for (P in Ee = S.defaultProps, Ee)
        _e[P] === void 0 && (_e[P] = Ee[P]);
    return Q(S, Se, _e);
  }, se.createRef = function() {
    return { current: null };
  }, se.forwardRef = function(S) {
    return { $$typeof: m, render: S };
  }, se.isValidElement = lt, se.lazy = function(S) {
    return {
      $$typeof: y,
      _payload: { _status: -1, _result: S },
      _init: me
    };
  }, se.memo = function(S, w) {
    return {
      $$typeof: b,
      type: S,
      compare: w === void 0 ? null : w
    };
  }, se.startTransition = Je, se.unstable_useCacheRefresh = function() {
    return he.H.useCacheRefresh();
  }, se.use = function(S) {
    return he.H.use(S);
  }, se.useActionState = function(S, w, W) {
    return he.H.useActionState(S, w, W);
  }, se.useCallback = function(S, w) {
    return he.H.useCallback(S, w);
  }, se.useContext = function(S) {
    return he.H.useContext(S);
  }, se.useDebugValue = function() {
  }, se.useDeferredValue = function(S, w) {
    return he.H.useDeferredValue(S, w);
  }, se.useEffect = function(S, w) {
    return he.H.useEffect(S, w);
  }, se.useEffectEvent = function(S) {
    return he.H.useEffectEvent(S);
  }, se.useId = function() {
    return he.H.useId();
  }, se.useImperativeHandle = function(S, w, W) {
    return he.H.useImperativeHandle(S, w, W);
  }, se.useInsertionEffect = function(S, w) {
    return he.H.useInsertionEffect(S, w);
  }, se.useLayoutEffect = function(S, w) {
    return he.H.useLayoutEffect(S, w);
  }, se.useMemo = function(S, w) {
    return he.H.useMemo(S, w);
  }, se.useOptimistic = function(S, w) {
    return he.H.useOptimistic(S, w);
  }, se.useReducer = function(S, w, W) {
    return he.H.useReducer(S, w, W);
  }, se.useRef = function(S) {
    return he.H.useRef(S);
  }, se.useState = function(S) {
    return he.H.useState(S);
  }, se.useSyncExternalStore = function(S, w, W) {
    return he.H.useSyncExternalStore(
      S,
      w,
      W
    );
  }, se.useTransition = function() {
    return he.H.useTransition();
  }, se.version = "19.3.1", se;
}
var Tg;
function Vo() {
  return Tg || (Tg = 1, Co.exports = cp()), Co.exports;
}
var ko = { exports: {} }, vt = {};
var xg;
function rp() {
  if (xg) return vt;
  xg = 1;
  var c = Vo();
  function i(y) {
    var p = "https://react.dev/errors/" + y;
    if (1 < arguments.length) {
      p += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var C = 2; C < arguments.length; C++)
        p += "&args[]=" + encodeURIComponent(arguments[C]);
    }
    return "Minified React error #" + y + "; visit " + p + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function s() {
  }
  var r = {
    d: {
      f: s,
      r: function() {
        throw Error(i(522));
      },
      D: s,
      C: s,
      L: s,
      m: s,
      X: s,
      S: s,
      M: s
    },
    p: 0,
    findDOMNode: null
  }, o = /* @__PURE__ */ Symbol.for("react.portal"), d = /* @__PURE__ */ Symbol.for("react.recoverable"), g = /* @__PURE__ */ Symbol.for("react.optimistic_key");
  function m(y, p, C) {
    var j = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: o,
      key: j == null ? null : j === g ? g : "" + j,
      children: y,
      containerInfo: p,
      implementation: C
    };
  }
  var x = c.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function b(y, p) {
    if (y === "font") return "";
    if (typeof p == "string")
      return p === "use-credentials" ? p : "";
  }
  return vt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = r, vt.browser = function(y) {
    return { $$typeof: d, _reason: y };
  }, vt.createPortal = function(y, p) {
    var C = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!p || p.nodeType !== 1 && p.nodeType !== 9 && p.nodeType !== 11)
      throw Error(i(299));
    return m(y, p, null, C);
  }, vt.flushSync = function(y) {
    var p = x.T, C = r.p;
    try {
      if (x.T = null, r.p = 2, y) return y();
    } finally {
      x.T = p, r.p = C, r.d.f();
    }
  }, vt.preconnect = function(y, p) {
    typeof y == "string" && (p ? (p = p.crossOrigin, p = typeof p == "string" ? p === "use-credentials" ? p : "" : void 0) : p = null, r.d.C(y, p));
  }, vt.prefetchDNS = function(y) {
    typeof y == "string" && r.d.D(y);
  }, vt.preinit = function(y, p) {
    if (typeof y == "string" && p && typeof p.as == "string") {
      var C = p.as, j = b(C, p.crossOrigin), k = typeof p.integrity == "string" ? p.integrity : void 0, Z = typeof p.fetchPriority == "string" ? p.fetchPriority : void 0;
      C === "style" ? r.d.S(
        y,
        typeof p.precedence == "string" ? p.precedence : void 0,
        {
          crossOrigin: j,
          integrity: k,
          fetchPriority: Z
        }
      ) : C === "script" && r.d.X(y, {
        crossOrigin: j,
        integrity: k,
        fetchPriority: Z,
        nonce: typeof p.nonce == "string" ? p.nonce : void 0
      });
    }
  }, vt.preinitModule = function(y, p) {
    if (typeof y == "string")
      if (typeof p == "object" && p !== null) {
        if (p.as == null || p.as === "script") {
          var C = b(
            p.as,
            p.crossOrigin
          );
          r.d.M(y, {
            crossOrigin: C,
            integrity: typeof p.integrity == "string" ? p.integrity : void 0,
            nonce: typeof p.nonce == "string" ? p.nonce : void 0,
            fetchPriority: typeof p.fetchPriority == "string" ? p.fetchPriority : void 0
          });
        }
      } else p == null && r.d.M(y);
  }, vt.preload = function(y, p) {
    if (typeof y == "string" && typeof p == "object" && p !== null && typeof p.as == "string") {
      var C = p.as, j = b(C, p.crossOrigin);
      r.d.L(y, C, {
        crossOrigin: j,
        integrity: typeof p.integrity == "string" ? p.integrity : void 0,
        nonce: typeof p.nonce == "string" ? p.nonce : void 0,
        type: typeof p.type == "string" ? p.type : void 0,
        fetchPriority: typeof p.fetchPriority == "string" ? p.fetchPriority : void 0,
        referrerPolicy: typeof p.referrerPolicy == "string" ? p.referrerPolicy : void 0,
        imageSrcSet: typeof p.imageSrcSet == "string" ? p.imageSrcSet : void 0,
        imageSizes: typeof p.imageSizes == "string" ? p.imageSizes : void 0,
        media: typeof p.media == "string" ? p.media : void 0
      });
    }
  }, vt.preloadModule = function(y, p) {
    if (typeof y == "string")
      if (p) {
        var C = b(p.as, p.crossOrigin);
        r.d.m(y, {
          as: typeof p.as == "string" && p.as !== "script" ? p.as : void 0,
          crossOrigin: C,
          integrity: typeof p.integrity == "string" ? p.integrity : void 0,
          nonce: typeof p.nonce == "string" ? p.nonce : void 0,
          fetchPriority: typeof p.fetchPriority == "string" ? p.fetchPriority : void 0
        });
      } else r.d.m(y);
  }, vt.requestFormReset = function(y) {
    r.d.r(y);
  }, vt.unstable_batchedUpdates = function(y, p) {
    return y(p);
  }, vt.useFormState = function(y, p, C) {
    return x.H.useFormState(y, p, C);
  }, vt.useFormStatus = function() {
    return x.H.useHostTransitionStatus();
  }, vt.version = "19.3.1", vt;
}
var Ag;
function op() {
  if (Ag) return ko.exports;
  Ag = 1;
  function c() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c);
      } catch (i) {
        console.error(i);
      }
  }
  return c(), ko.exports = rp(), ko.exports;
}
var Eg;
function fp() {
  if (Eg) return Qi;
  Eg = 1;
  var c = sp(), i = Vo(), s = op();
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
  function g(e) {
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
  function x(e) {
    if (d(e) !== e)
      throw Error(r(188));
  }
  function b(e) {
    var t = e.alternate;
    if (!t) {
      if (t = d(e), t === null) throw Error(r(188));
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
          if (u === n) return x(l), e;
          if (u === a) return x(l), t;
          u = u.sibling;
        }
        throw Error(r(188));
      }
      if (n.return !== a.return) n = l, a = u;
      else {
        for (var f = !1, h = l.child; h; ) {
          if (h === n) {
            f = !0, n = l, a = u;
            break;
          }
          if (h === a) {
            f = !0, a = l, n = u;
            break;
          }
          h = h.sibling;
        }
        if (!f) {
          for (h = u.child; h; ) {
            if (h === n) {
              f = !0, n = u, a = l;
              break;
            }
            if (h === a) {
              f = !0, a = u, n = l;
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
  function y(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null; ) {
      if (t = y(e), t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  function p(e, t, n, a, l, u) {
    for (; e !== null; ) {
      if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && n(e, a, l, u) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && p(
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
  function C(e) {
    for (e = e.return; e !== null; ) {
      if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
      e = e.return;
    }
    return null;
  }
  function j(e) {
    var t = !1;
    for (e = e.return; e !== null && (e.tag === 4 && (t = !0), !(e.tag === 3 || e.tag === 5 || e.tag === 27)); )
      e = e.return;
    return t;
  }
  function k(e) {
    var t = [null, null], n = C(e);
    return n === null || Z(
      t,
      e,
      n.child,
      { foundSelf: !1 }
    ), t;
  }
  function Z(e, t, n, a) {
    for (; n !== null; ) {
      if (n === t) a.foundSelf = !0;
      else if (n.tag === 5 || n.tag === 27 || n.tag === 6) {
        if (a.foundSelf) return e[1] = n, !0;
        e[0] = n;
      } else if ((n.tag !== 22 || n.memoizedState === null) && Z(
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
  function I(e) {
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
  var B = null, te = null;
  function G(e, t, n) {
    return e === n ? !0 : e === t ? (B = e, !0) : !1;
  }
  function ve(e, t, n) {
    return e === n ? (te = e, !1) : e === t ? (te !== null && (B = e), !0) : !1;
  }
  function He(e) {
    if (e === null) return null;
    do
      e = e === null ? null : e.return;
    while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
    return e || null;
  }
  function Le(e, t, n) {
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
  var ae = Object.assign, he = /* @__PURE__ */ Symbol.for("react.element"), We = /* @__PURE__ */ Symbol.for("react.transitional.element"), Q = /* @__PURE__ */ Symbol.for("react.portal"), ce = /* @__PURE__ */ Symbol.for("react.fragment"), lt = /* @__PURE__ */ Symbol.for("react.strict_mode"), Ge = /* @__PURE__ */ Symbol.for("react.profiler"), ye = /* @__PURE__ */ Symbol.for("react.consumer"), ke = /* @__PURE__ */ Symbol.for("react.context"), O = /* @__PURE__ */ Symbol.for("react.forward_ref"), U = /* @__PURE__ */ Symbol.for("react.suspense"), K = /* @__PURE__ */ Symbol.for("react.suspense_list"), me = /* @__PURE__ */ Symbol.for("react.memo"), fe = /* @__PURE__ */ Symbol.for("react.lazy"), Je = /* @__PURE__ */ Symbol.for("react.activity"), Et = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), gn = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), S = /* @__PURE__ */ Symbol.for("react.view_transition"), w = /* @__PURE__ */ Symbol.for("react.recoverable"), W = Symbol.iterator;
  function P(e) {
    return e === null || typeof e != "object" ? null : (e = W && e[W] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var _e = /* @__PURE__ */ Symbol.for("react.client.reference");
  function Se(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === _e ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case ce:
        return "Fragment";
      case Ge:
        return "Profiler";
      case lt:
        return "StrictMode";
      case U:
        return "Suspense";
      case K:
        return "SuspenseList";
      case Je:
        return "Activity";
      case S:
        return "ViewTransition";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case Q:
          return "Portal";
        case ke:
          return e.displayName || "Context";
        case ye:
          return (e._context.displayName || "Context") + ".Consumer";
        case O:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case me:
          return t = e.displayName || null, t !== null ? t : Se(e.type) || "Memo";
        case fe:
          t = e._payload, e = e._init;
          try {
            return Se(e(t));
          } catch {
          }
      }
    return null;
  }
  var Ee = Array.isArray, $ = i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, le = s.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ln = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Wl = [], Xe = -1;
  function un(e) {
    return { current: e };
  }
  function $e(e) {
    0 > Xe || (e.current = Wl[Xe], Wl[Xe] = null, Xe--);
  }
  function De(e, t) {
    Xe++, Wl[Xe] = e.current, e.current = t;
  }
  var yt = un(null), $n = un(null), sn = un(null), Ma = un(null);
  function za(e, t) {
    switch (De(sn, t), De($n, e), De(yt, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? Om(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = Om(t), e = Mm(t, e);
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
    $e(yt), De(yt, e);
  }
  function al() {
    $e(yt), $e($n), $e(sn);
  }
  function Gs(e) {
    var t = e.memoizedState;
    t !== null && (Ll._currentValue = t.memoizedState, De(Ma, e)), t = yt.current;
    var n = Mm(t, e.type);
    t !== n && (De($n, e), De(yt, n));
  }
  function au(e) {
    $n.current === e && ($e(yt), $e($n)), Ma.current === e && ($e(Ma), Ll._currentValue = ln);
  }
  var Xs, Xo;
  function Fn(e) {
    if (Xs === void 0)
      try {
        throw Error();
      } catch (n) {
        var t = n.stack.trim().match(/\\n( *(at )?)/);
        Xs = t && t[1] || "", Xo = -1 < n.stack.indexOf(\`
    at\`) ? " (<anonymous>)" : -1 < n.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return \`
\` + Xs + e + Xo;
  }
  var Qs = !1;
  function Ks(e, t) {
    if (!e || Qs) return "";
    Qs = !0;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var D = function() {
                throw Error();
              };
              if (Object.defineProperty(D.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(D, []);
                } catch (Y) {
                  var T = Y;
                }
                Reflect.construct(e, [], D);
              } else {
                try {
                  D.call();
                } catch (Y) {
                  T = Y;
                }
                D = !1;
                try {
                  var z = Object.getOwnPropertyDescriptor(
                    e.prototype,
                    "props"
                  );
                  Object.defineProperty(e.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), D = !0, new e();
                } finally {
                  D && (z !== void 0 ? Object.defineProperty(e.prototype, "props", z) : delete e.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (Y) {
                T = Y;
              }
              (D = e()) && typeof D.catch == "function" && D.catch(function() {
              });
            }
          } catch (Y) {
            if (Y && T && typeof Y.stack == "string")
              return [Y.stack, T.stack];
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
      var u = a.DetermineComponentFrameRoot(), f = u[0], h = u[1];
      if (f && h) {
        var v = f.split(\`
\`), E = h.split(\`
\`);
        for (l = a = 0; a < v.length && !v[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; l < E.length && !E[l].includes(
          "DetermineComponentFrameRoot"
        ); )
          l++;
        if (a === v.length || l === E.length)
          for (a = v.length - 1, l = E.length - 1; 1 <= a && 0 <= l && v[a] !== E[l]; )
            l--;
        for (; 1 <= a && 0 <= l; a--, l--)
          if (v[a] !== E[l]) {
            if (a !== 1 || l !== 1)
              do
                if (a--, l--, 0 > l || v[a] !== E[l]) {
                  var N = \`
\` + v[a].replace(" at new ", " at ");
                  return e.displayName && N.includes("<anonymous>") && (N = N.replace("<anonymous>", e.displayName)), N;
                }
              while (1 <= a && 0 <= l);
            break;
          }
      }
    } finally {
      Qs = !1, Error.prepareStackTrace = n;
    }
    return (n = e ? e.displayName || e.name : "") ? Fn(n) : "";
  }
  function sv(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return Fn(e.type);
      case 16:
        return Fn("Lazy");
      case 13:
        return e.child !== t && t !== null ? Fn("Suspense Fallback") : Fn("Suspense");
      case 19:
        return Fn("SuspenseList");
      case 0:
      case 15:
        return Ks(e.type, !1);
      case 11:
        return Ks(e.type.render, !1);
      case 1:
        return Ks(e.type, !0);
      case 31:
        return Fn("Activity");
      case 30:
        return Fn("ViewTransition");
      default:
        return "";
    }
  }
  function Qo(e) {
    try {
      var t = "", n = null;
      do
        t += sv(e, n), n = e, e = e.return;
      while (e);
      return t;
    } catch (a) {
      return \`
Error generating stack: \` + a.message + \`
\` + a.stack;
    }
  }
  var Js = Object.prototype.hasOwnProperty, $s = c.unstable_scheduleCallback, Fs = c.unstable_cancelCallback, cv = c.unstable_shouldYield, rv = c.unstable_requestPaint, Ut = c.unstable_now, ov = c.unstable_getCurrentPriorityLevel, Ko = c.unstable_ImmediatePriority, Jo = c.unstable_UserBlockingPriority, lu = c.unstable_NormalPriority, fv = c.unstable_LowPriority, $o = c.unstable_IdlePriority, dv = c.log, hv = c.unstable_setDisableYieldValue, Pl = null, qt = null;
  function Wn(e) {
    if (typeof dv == "function" && hv(e), qt && typeof qt.setStrictMode == "function")
      try {
        qt.setStrictMode(Pl, e);
      } catch {
      }
  }
  var wt = Math.clz32 ? Math.clz32 : vv, mv = Math.log, gv = Math.LN2;
  function vv(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (mv(e) / gv | 0) | 0;
  }
  var iu = 256, uu = 262144, su = 4194304;
  function Na(e) {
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
  function cu(e, t, n) {
    var a = e.pendingLanes;
    if (a === 0) return 0;
    var l = 0, u = e.suspendedLanes, f = e.pingedLanes;
    e = e.warmLanes;
    var h = a & 134217727;
    return h !== 0 ? (a = h & ~u, a !== 0 ? l = Na(a) : (f &= h, f !== 0 ? l = Na(f) : n || (n = h & ~e, n !== 0 && (l = Na(n))))) : (h = a & ~u, h !== 0 ? l = Na(h) : f !== 0 ? l = Na(f) : n || (n = a & ~e, n !== 0 && (l = Na(n)))), l === 0 ? 0 : t !== 0 && t !== l && (t & u) === 0 && (u = l & -l, n = t & -t, u >= n || u === 32 && (n & 4194048) !== 0) ? t : l;
  }
  function ei(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function Fo(e, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var n = e.entangledLanes;
    if (n !== 0)
      for (e = e.entanglements, n &= t; 0 < n; ) {
        var a = 31 - wt(n), l = 1 << a;
        t |= e[a], n &= ~l;
      }
    return t;
  }
  function yv(e, t) {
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
  function Wo() {
    var e = su;
    return su <<= 1, (su & 62914560) === 0 && (su = 4194304), e;
  }
  function Ws(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function ti(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function pv(e, t, n, a, l, u) {
    var f = e.pendingLanes;
    e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
    var h = e.entanglements, v = e.expirationTimes, E = e.hiddenUpdates;
    for (n = f & ~n; 0 < n; ) {
      var N = 31 - wt(n), D = 1 << N;
      h[N] = 0, v[N] = -1;
      var T = E[N];
      if (T !== null)
        for (E[N] = null, N = 0; N < T.length; N++) {
          var z = T[N];
          z !== null && (z.lane &= -536870913);
        }
      n &= ~D;
    }
    a !== 0 && Po(e, a, 0), u !== 0 && l === 0 && e.tag !== 0 && (e.suspendedLanes |= u & ~(f & ~t));
  }
  function Po(e, t, n) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var a = 31 - wt(t);
    e.entangledLanes |= t, e.entanglements[a] = e.entanglements[a] | 1073741824 | n & 261930;
  }
  function ef(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var a = 31 - wt(n), l = 1 << a;
      l & t | e[a] & t && (e[a] |= t), n &= ~l;
    }
  }
  function tf(e, t) {
    var n = t & -t;
    return n = (n & 42) !== 0 ? 1 : Ps(n), (n & (e.suspendedLanes | t)) !== 0 ? 0 : n;
  }
  function Ps(e) {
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
  function ec(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function nf() {
    var e = le.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : og(e.type));
  }
  function af(e, t) {
    var n = le.p;
    try {
      return le.p = e, t();
    } finally {
      le.p = n;
    }
  }
  var Nn = Math.random().toString(36).slice(2), ot = "__reactFiber$" + Nn, Ot = "__reactProps$" + Nn, ll = "__reactContainer$" + Nn, lf = "__reactEvents$" + Nn, bv = "__reactListeners$" + Nn, _v = "__reactHandles$" + Nn, uf = "__reactResources$" + Nn, ni = "__reactMarker$" + Nn, ru = "__reactLoad$" + Nn;
  function ou(e) {
    delete e[ot], delete e[Ot], delete e[bv], delete e[_v];
  }
  function Ca(e) {
    var t;
    if (t = e[ot]) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[ll] || n[ot]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null)
          for (e = Lm(e); e !== null; ) {
            if (n = e[ot]) return n;
            e = Lm(e);
          }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function il(e) {
    if (e = e[ot] || e[ll]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function ai(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(r(33));
  }
  function ul(e) {
    var t = e[uf];
    return t || (t = e[uf] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function ut(e) {
    e[ni] = !0;
  }
  function sf(e) {
    e[ru] = void 0;
  }
  var cf = /* @__PURE__ */ new Set(), rf = {};
  function ka(e, t) {
    sl(e, t), sl(e + "Capture", t);
  }
  function sl(e, t) {
    for (rf[e] = t, e = 0; e < t.length; e++)
      cf.add(t[e]);
  }
  var Sv = RegExp(
    "^[:A-Z_a-z\\\\u00C0-\\\\u00D6\\\\u00D8-\\\\u00F6\\\\u00F8-\\\\u02FF\\\\u0370-\\\\u037D\\\\u037F-\\\\u1FFF\\\\u200C-\\\\u200D\\\\u2070-\\\\u218F\\\\u2C00-\\\\u2FEF\\\\u3001-\\\\uD7FF\\\\uF900-\\\\uFDCF\\\\uFDF0-\\\\uFFFD][:A-Z_a-z\\\\u00C0-\\\\u00D6\\\\u00D8-\\\\u00F6\\\\u00F8-\\\\u02FF\\\\u0370-\\\\u037D\\\\u037F-\\\\u1FFF\\\\u200C-\\\\u200D\\\\u2070-\\\\u218F\\\\u2C00-\\\\u2FEF\\\\u3001-\\\\uD7FF\\\\uF900-\\\\uFDCF\\\\uFDF0-\\\\uFFFD\\\\-.0-9\\\\u00B7\\\\u0300-\\\\u036F\\\\u203F-\\\\u2040]*$"
  ), of = {}, ff = {};
  function Tv(e) {
    return Js.call(ff, e) ? !0 : Js.call(of, e) ? !1 : Sv.test(e) ? ff[e] = !0 : (of[e] = !0, !1);
  }
  var ze = !1;
  function df() {
    var e = ze;
    return ze = !1, e;
  }
  function fu(e, t, n) {
    if (Tv(t))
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
  function du(e, t, n) {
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
  function Cn(e, t, n, a) {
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
  function Ht(e) {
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
  function hf(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function xv(e, t, n) {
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
        set: function(f) {
          n = "" + f, u.call(this, f);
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
  function tc(e) {
    if (!e._valueTracker) {
      var t = hf(e) ? "checked" : "value";
      e._valueTracker = xv(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function mf(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(), a = "";
    return e && (a = hf(e) ? e.checked ? "true" : "false" : e.value), e = a, e !== n ? (t.setValue(e), !0) : !1;
  }
  var Av = /[\\n"\\\\]/g;
  function Qt(e) {
    return e.replace(
      Av,
      function(t) {
        return "\\\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function nc(e, t, n, a, l, u, f, h) {
    e.name = "", f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" ? e.type = f : e.removeAttribute("type"), t != null ? f === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Ht(t)) : e.value !== "" + Ht(t) && (e.value = "" + Ht(t)) : f !== "submit" && f !== "reset" || e.removeAttribute("value"), t != null ? f === "number" && e.value == t ? ac(e, Ht(e.value)) : ac(e, Ht(t)) : n != null ? ac(e, Ht(n)) : a != null && e.removeAttribute("value"), l == null && u != null && (e.defaultChecked = !!u), l != null && (e.checked = l && typeof l != "function" && typeof l != "symbol"), h != null && typeof h != "function" && typeof h != "symbol" && typeof h != "boolean" ? e.name = "" + Ht(h) : e.removeAttribute("name");
  }
  function gf(e, t, n, a, l, u, f, h) {
    if (u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (e.type = u), t != null || n != null) {
      if (!(u !== "submit" && u !== "reset" || t != null)) {
        tc(e);
        return;
      }
      n = n != null ? "" + Ht(n) : "", t = t != null ? "" + Ht(t) : n, h || t === e.value || (e.value = t), e.defaultValue = t;
    }
    a = a ?? l, a = typeof a != "function" && typeof a != "symbol" && !!a, e.checked = h ? e.checked : !!a, e.defaultChecked = !!a, f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" && (e.name = f), tc(e);
  }
  function ac(e, t) {
    e.defaultValue !== "" + t && (e.defaultValue = "" + t);
  }
  function cl(e, t, n, a) {
    if (e = e.options, t) {
      t = {};
      for (var l = 0; l < n.length; l++)
        t["$" + n[l]] = !0;
      for (n = 0; n < e.length; n++)
        l = t.hasOwnProperty("$" + e[n].value), e[n].selected !== l && (e[n].selected = l), l && a && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + Ht(n), t = null, l = 0; l < e.length; l++) {
        if (e[l].value === n) {
          e[l].selected = !0, a && (e[l].defaultSelected = !0);
          return;
        }
        t !== null || e[l].disabled || (t = e[l]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function vf(e, t, n) {
    if (t != null && (t = "" + Ht(t), t !== e.value && (e.value = t), n == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = n != null ? "" + Ht(n) : "";
  }
  function yf(e, t, n, a) {
    if (t == null) {
      if (a != null) {
        if (n != null) throw Error(r(92));
        if (Ee(a)) {
          if (1 < a.length) throw Error(r(93));
          a = a[0];
        }
        n = a;
      }
      n == null && (n = ""), t = n;
    }
    n = Ht(t), e.defaultValue = n, a = e.textContent, a === n && a !== "" && a !== null && (e.value = a), tc(e);
  }
  function rl(e, t) {
    if (t) {
      var n = e.firstChild;
      if (n && n === e.lastChild && n.nodeType === 3) {
        n.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var Ev = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function pf(e, t, n) {
    var a = t.indexOf("--") === 0;
    n == null || typeof n == "boolean" || n === "" ? a ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : a ? e.setProperty(t, n) : typeof n != "number" || n === 0 || Ev.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
  }
  function bf(e, t, n) {
    if (t != null && typeof t != "object")
      throw Error(r(62));
    if (e = e.style, n != null) {
      for (var a in n)
        !n.hasOwnProperty(a) || t != null && t.hasOwnProperty(a) || (a.indexOf("--") === 0 ? e.setProperty(a, "") : a === "float" ? e.cssFloat = "" : e[a] = "", ze = !0);
      for (var l in t)
        a = t[l], t.hasOwnProperty(l) && n[l] !== a && (pf(e, l, a), ze = !0);
    } else
      for (var u in t)
        t.hasOwnProperty(u) && pf(e, u, t[u]);
  }
  function lc(e) {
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
  var Ov = /* @__PURE__ */ new Map([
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
  ]), Mv = /^[\\u0000-\\u001F ]*j[\\r\\n\\t]*a[\\r\\n\\t]*v[\\r\\n\\t]*a[\\r\\n\\t]*s[\\r\\n\\t]*c[\\r\\n\\t]*r[\\r\\n\\t]*i[\\r\\n\\t]*p[\\r\\n\\t]*t[\\r\\n\\t]*:/i;
  function hu(e) {
    return Mv.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function vn() {
  }
  var ic = null;
  function uc(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var ol = null, fl = null;
  function _f(e) {
    var t = il(e);
    if (t && (e = t.stateNode)) {
      var n = e[Ot] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (nc(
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
              'input[name="' + Qt(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < n.length; t++) {
              var a = n[t];
              if (a !== e && a.form === e.form) {
                var l = a[Ot] || null;
                if (!l) throw Error(r(90));
                nc(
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
              a = n[t], a.form === e.form && mf(a);
          }
          break e;
        case "textarea":
          vf(e, n.value, n.defaultValue);
          break e;
        case "select":
          t = n.value, t != null && cl(e, !!n.multiple, t, !1);
      }
    }
  }
  var sc = !1;
  function Sf(e, t, n) {
    if (sc) return e(t, n);
    sc = !0;
    try {
      var a = e(t);
      return a;
    } finally {
      if (sc = !1, (ol !== null || fl !== null) && (hs(), ol && (t = ol, e = fl, fl = ol = null, _f(t), e)))
        for (t = 0; t < e.length; t++) _f(e[t]);
    }
  }
  function li(e, t) {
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
  var kn = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), cc = !1;
  if (kn)
    try {
      var ii = {};
      Object.defineProperty(ii, "passive", {
        get: function() {
          cc = !0;
        }
      }), window.addEventListener("test", ii, ii), window.removeEventListener("test", ii, ii);
    } catch {
      cc = !1;
    }
  var Pn = null, rc = null, mu = null;
  function Tf() {
    if (mu) return mu;
    var e, t = rc, n = t.length, a, l = "value" in Pn ? Pn.value : Pn.textContent, u = l.length;
    for (e = 0; e < n && t[e] === l[e]; e++) ;
    var f = n - e;
    for (a = 1; a <= f && t[n - a] === l[u - a]; a++) ;
    return mu = l.slice(e, 1 < a ? 1 - a : void 0);
  }
  function gu(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function vu() {
    return !0;
  }
  function xf() {
    return !1;
  }
  function bt(e) {
    function t(n, a, l, u, f) {
      this._reactName = n, this._targetInst = l, this.type = a, this.nativeEvent = u, this.target = f, this.currentTarget = null;
      for (var h in e)
        e.hasOwnProperty(h) && (n = e[h], this[h] = n ? n(u) : u[h]);
      return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? vu : xf, this.isPropagationStopped = xf, this;
    }
    return ae(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var n = this.nativeEvent;
        n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = vu);
      },
      stopPropagation: function() {
        var n = this.nativeEvent;
        n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = vu);
      },
      persist: function() {
      },
      isPersistent: vu
    }), t;
  }
  var ea = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, yu = bt(ea), ui = ae({}, ea, { view: 0, detail: 0 }), zv = bt(ui), oc, fc, si, pu = ae({}, ui, {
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
    getModifierState: hc,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== si && (si && e.type === "mousemove" ? (oc = e.screenX - si.screenX, fc = e.screenY - si.screenY) : fc = oc = 0, si = e), oc);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : fc;
    }
  }), Af = bt(pu), Nv = ae({}, pu, { dataTransfer: 0 }), Cv = bt(Nv), kv = ae({}, ui, { relatedTarget: 0 }), dc = bt(kv), Rv = ae({}, ea, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Dv = bt(Rv), jv = ae({}, ea, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), Uv = bt(jv), qv = ae({}, ea, { data: 0 }), Ef = bt(qv), wv = {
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
  }, Hv = {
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
  }, Bv = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function Iv(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = Bv[e]) ? !!t[e] : !1;
  }
  function hc() {
    return Iv;
  }
  var Zv = ae({}, ui, {
    key: function(e) {
      if (e.key) {
        var t = wv[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = gu(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Hv[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: hc,
    charCode: function(e) {
      return e.type === "keypress" ? gu(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? gu(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), Yv = bt(Zv), Vv = ae({}, pu, {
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
  }), Of = bt(Vv), Lv = ae({}, ea, { submitter: 0 }), Gv = bt(Lv), Xv = ae({}, ui, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: hc
  }), Qv = bt(Xv), Kv = ae({}, ea, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Jv = bt(Kv), $v = ae({}, pu, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Fv = bt($v), Wv = ae({}, ea, {
    newState: 0,
    oldState: 0,
    source: 0
  }), Pv = bt(Wv), ey = [9, 13, 27, 32], mc = kn && "CompositionEvent" in window, ci = null;
  kn && "documentMode" in document && (ci = document.documentMode);
  var ty = kn && "TextEvent" in window && !ci, Mf = kn && (!mc || ci && 8 < ci && 11 >= ci), zf = " ", Nf = !1;
  function Cf(e, t) {
    switch (e) {
      case "keyup":
        return ey.indexOf(t.keyCode) !== -1;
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
  function kf(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var dl = !1;
  function ny(e, t) {
    switch (e) {
      case "compositionend":
        return kf(t);
      case "keypress":
        return t.which !== 32 ? null : (Nf = !0, zf);
      case "textInput":
        return e = t.data, e === zf && Nf ? null : e;
      default:
        return null;
    }
  }
  function ay(e, t) {
    if (dl)
      return e === "compositionend" || !mc && Cf(e, t) ? (e = Tf(), mu = rc = Pn = null, dl = !1, e) : null;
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
        return Mf && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var ly = {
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
  function Rf(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!ly[e.type] : t === "textarea";
  }
  function Df(e, t, n, a) {
    ol ? fl ? fl.push(a) : fl = [a] : ol = a, t = bs(t, "onChange"), 0 < t.length && (n = new yu(
      "onChange",
      "change",
      null,
      n,
      a
    ), e.push({ event: n, listeners: t }));
  }
  var ri = null, oi = null;
  function iy(e) {
    _m(e, 0);
  }
  function bu(e) {
    var t = ai(e);
    if (mf(t)) return e;
  }
  function jf(e, t) {
    if (e === "change") return t;
  }
  var Uf = !1;
  if (kn) {
    var gc;
    if (kn) {
      var vc = "oninput" in document;
      if (!vc) {
        var qf = document.createElement("div");
        qf.setAttribute("oninput", "return;"), vc = typeof qf.oninput == "function";
      }
      gc = vc;
    } else gc = !1;
    Uf = gc && (!document.documentMode || 9 < document.documentMode);
  }
  function wf() {
    ri && (ri.detachEvent("onpropertychange", Hf), oi = ri = null);
  }
  function Hf(e) {
    if (e.propertyName === "value" && bu(oi)) {
      var t = [];
      Df(
        t,
        oi,
        e,
        uc(e)
      ), Sf(iy, t);
    }
  }
  function uy(e, t, n) {
    e === "focusin" ? (wf(), ri = t, oi = n, ri.attachEvent("onpropertychange", Hf)) : e === "focusout" && wf();
  }
  function sy(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return bu(oi);
  }
  function cy(e, t) {
    if (e === "click") return bu(t);
  }
  function ry(e, t) {
    if (e === "input" || e === "change")
      return bu(t);
  }
  function oy(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var Bt = typeof Object.is == "function" ? Object.is : oy;
  function fi(e, t) {
    if (Bt(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var n = Object.keys(e), a = Object.keys(t);
    if (n.length !== a.length) return !1;
    for (a = 0; a < n.length; a++) {
      var l = n[a];
      if (!Js.call(t, l) || !Bt(e[l], t[l]))
        return !1;
    }
    return !0;
  }
  function yc(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function Bf(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function If(e, t) {
    var n = Bf(e);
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
      n = Bf(n);
    }
  }
  function Zf(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Zf(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Yf(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var t = yc(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = yc(e.document);
    }
    return t;
  }
  function pc(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var fy = kn && "documentMode" in document && 11 >= document.documentMode, hl = null, bc = null, di = null, _c = !1;
  function Vf(e, t, n) {
    var a = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    _c || hl == null || hl !== yc(a) || (a = hl, "selectionStart" in a && pc(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), di && fi(di, a) || (di = a, a = bs(bc, "onSelect"), 0 < a.length && (t = new yu(
      "onSelect",
      "select",
      null,
      t,
      n
    ), e.push({ event: t, listeners: a }), t.target = hl)));
  }
  function Ra(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var ml = {
    animationend: Ra("Animation", "AnimationEnd"),
    animationiteration: Ra("Animation", "AnimationIteration"),
    animationstart: Ra("Animation", "AnimationStart"),
    transitionrun: Ra("Transition", "TransitionRun"),
    transitionstart: Ra("Transition", "TransitionStart"),
    transitioncancel: Ra("Transition", "TransitionCancel"),
    transitionend: Ra("Transition", "TransitionEnd")
  }, Sc = {}, Lf = {};
  kn && (Lf = document.createElement("div").style, "AnimationEvent" in window || (delete ml.animationend.animation, delete ml.animationiteration.animation, delete ml.animationstart.animation), "TransitionEvent" in window || delete ml.transitionend.transition);
  function Da(e) {
    if (Sc[e]) return Sc[e];
    if (!ml[e]) return e;
    var t = ml[e], n;
    for (n in t)
      if (t.hasOwnProperty(n) && n in Lf)
        return Sc[e] = t[n];
    return e;
  }
  var Gf = Da("animationend"), Xf = Da("animationiteration"), Qf = Da("animationstart"), dy = Da("transitionrun"), hy = Da("transitionstart"), my = Da("transitioncancel"), Kf = Da("transitionend"), Jf = /* @__PURE__ */ new Map(), Tc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Tc.push("scrollEnd");
  function cn(e, t) {
    Jf.set(e, t), ka(t, [e]);
  }
  var gy = 0;
  function Rn(e, t) {
    if (e.name != null && e.name !== "auto") return e.name;
    if (t.autoName !== null) return t.autoName;
    e = dn.identifierPrefix;
    var n = gy++;
    return e = "_" + e + "t_" + n.toString(32) + "_", t.autoName = e;
  }
  function $f(e) {
    if (e == null || typeof e == "string")
      return e;
    var t = null, n = jl;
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
  function Dn(e, t) {
    return e = $f(e), t = $f(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
  }
  var _u = typeof reportError == "function" ? reportError : function(e) {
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
  }, Kt = [], gl = 0, xc = 0;
  function Su() {
    for (var e = gl, t = xc = gl = 0; t < e; ) {
      var n = Kt[t];
      Kt[t++] = null;
      var a = Kt[t];
      Kt[t++] = null;
      var l = Kt[t];
      Kt[t++] = null;
      var u = Kt[t];
      if (Kt[t++] = null, a !== null && l !== null) {
        var f = a.pending;
        f === null ? l.next = l : (l.next = f.next, f.next = l), a.pending = l;
      }
      u !== 0 && Ff(n, l, u);
    }
  }
  function Tu(e, t, n, a) {
    Kt[gl++] = e, Kt[gl++] = t, Kt[gl++] = n, Kt[gl++] = a, xc |= a, e.lanes |= a, e = e.alternate, e !== null && (e.lanes |= a);
  }
  function Ac(e, t, n, a) {
    return Tu(e, t, n, a), xu(e);
  }
  function ja(e, t) {
    return Tu(e, null, null, t), xu(e);
  }
  function Ff(e, t, n) {
    e.lanes |= n;
    var a = e.alternate;
    a !== null && (a.lanes |= n);
    for (var l = !1, u = e.return; u !== null; )
      u.childLanes |= n, a = u.alternate, a !== null && (a.childLanes |= n), u.tag === 22 && (e = u.stateNode, e === null || e._visibility & 1 || (l = !0)), e = u, u = u.return;
    return e.tag === 3 ? (u = e.stateNode, l && t !== null && (l = 31 - wt(n), e = u.hiddenUpdates, a = e[l], a === null ? e[l] = [t] : a.push(t), t.lane = n | 536870912), u) : null;
  }
  function xu(e) {
    if (50 < ji)
      throw ji = 0, ds = null, Error(r(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var vl = {};
  function vy(e, t, n, a) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Mt(e, t, n, a) {
    return new vy(e, t, n, a);
  }
  function Ec(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function jn(e, t) {
    var n = e.alternate;
    return n === null ? (n = Mt(
      e.tag,
      t,
      e.key,
      e.mode
    ), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 1206910976, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
  }
  function Wf(e, t) {
    e.flags &= 1206910978;
    var n = e.alternate;
    return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function Au(e, t, n, a, l, u) {
    var f = 0;
    if (a = e, typeof a == "function") Ec(a) && (f = 1);
    else if (typeof a == "string")
      f = L0(
        e,
        n,
        yt.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (a) {
        case Je:
          return e = Mt(31, n, t, l), e.elementType = Je, e.lanes = u, e;
        case ce:
          return Ua(n.children, l, u, t);
        case lt:
          f = 8, l |= 24;
          break;
        case Ge:
          return e = Mt(12, n, t, l | 2), e.elementType = Ge, e.lanes = u, e;
        case U:
          return e = Mt(13, n, t, l), e.elementType = U, e.lanes = u, e;
        case K:
          return e = Mt(19, n, t, l), e.elementType = K, e.lanes = u, e;
        case Et:
        case S:
          return e = l | 32, e = Mt(30, n, t, e), e.elementType = S, e.lanes = u, e.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, e;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case ke:
                f = 10;
                break e;
              case ye:
                f = 9;
                break e;
              case O:
                f = 11;
                break e;
              case me:
                f = 14;
                break e;
              case fe:
                f = 16, a = null;
                break e;
            }
          f = 29, n = Error(
            r(130, e === null ? "null" : typeof e, "")
          ), a = null;
      }
    return t = Mt(f, n, t, l), t.elementType = e, t.type = a, t.lanes = u, t;
  }
  function Ua(e, t, n, a) {
    return e = Mt(7, e, a, t), e.lanes = n, e;
  }
  function Oc(e, t, n) {
    return e = Mt(6, e, null, t), e.lanes = n, e;
  }
  function Pf(e) {
    var t = Mt(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function Mc(e, t, n) {
    return t = Mt(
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
  var ed = /* @__PURE__ */ new WeakMap();
  function Jt(e, t) {
    if (typeof e == "object" && e !== null) {
      var n = ed.get(e);
      return n !== void 0 ? n : (t = {
        value: e,
        source: t,
        stack: Qo(t)
      }, ed.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: Qo(t)
    };
  }
  var yl = [], pl = 0, Eu = null, hi = 0, $t = [], Ft = 0, ta = null, yn = 1, pn = "";
  function Un(e, t) {
    yl[pl++] = hi, yl[pl++] = Eu, Eu = e, hi = t;
  }
  function td(e, t, n) {
    $t[Ft++] = yn, $t[Ft++] = pn, $t[Ft++] = ta, ta = e;
    var a = yn;
    e = pn;
    var l = 32 - wt(a) - 1;
    a &= ~(1 << l), n += 1;
    var u = 32 - wt(t) + l;
    if (30 < u) {
      var f = l - l % 5;
      u = (a & (1 << f) - 1).toString(32), a >>= f, l -= f, yn = 1 << 32 - wt(t) + l | n << l | a, pn = u + e;
    } else
      yn = 1 << u | n << l | a, pn = e;
  }
  function Ou(e) {
    e.return !== null && (Un(e, 1), td(e, 1, 0));
  }
  function zc(e) {
    for (; e === Eu; )
      Eu = yl[--pl], yl[pl] = null, hi = yl[--pl], yl[pl] = null;
    for (; e === ta; )
      ta = $t[--Ft], $t[Ft] = null, pn = $t[--Ft], $t[Ft] = null, yn = $t[--Ft], $t[Ft] = null;
  }
  function nd(e, t) {
    $t[Ft++] = yn, $t[Ft++] = pn, $t[Ft++] = ta, yn = t.id, pn = t.overflow, ta = e;
  }
  var st = null, Ie = null, ge = !1, na = null, Wt = !1, Nc = Error(r(519));
  function aa(e) {
    var t = Error(
      r(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw mi(Jt(t, e)), Nc;
  }
  function ad(e) {
    var t = e.stateNode, n = e.type, a = e.memoizedProps;
    switch (t[ot] = e, t[Ot] = a, n) {
      case "dialog":
        be("cancel", t), be("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        be("load", t);
        break;
      case "video":
      case "audio":
        for (n = 0; n < qi.length; n++)
          be(qi[n], t);
        break;
      case "source":
        be("error", t);
        break;
      case "img":
      case "image":
      case "link":
        be("error", t), be("load", t);
        break;
      case "details":
        be("toggle", t);
        break;
      case "input":
        be("invalid", t), gf(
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
        be("invalid", t);
        break;
      case "textarea":
        be("invalid", t), yf(t, a.value, a.defaultValue, a.children);
    }
    n = a.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || a.suppressHydrationWarning === !0 || Am(t.textContent, n) ? (a.popover != null && (be("beforetoggle", t), be("toggle", t)), a.onScroll != null && be("scroll", t), a.onScrollEnd != null && be("scrollend", t), a.onClick != null && (t.onclick = vn), t = !0) : t = !1, t || aa(e, !0);
  }
  function Mu(e) {
    for (st = e.return; st; )
      switch (st.tag) {
        case 5:
        case 31:
        case 13:
          Wt = !1;
          return;
        case 27:
        case 3:
          Wt = !0;
          return;
        default:
          st = st.return;
      }
  }
  function bl(e) {
    if (e !== st) return !1;
    if (!ge) return Mu(e), ge = !0, !1;
    var t = e.tag, n;
    if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = !(n !== "form" && n !== "button") || io(e.type, e.memoizedProps)), n = !n), n && Ie && aa(e), Mu(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(317));
      Ie = Vm(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(317));
      Ie = Vm(e);
    } else
      t === 27 ? (t = Ie, ba(e.type) ? (e = go, go = null, Ie = e) : Ie = t) : Ie = st ? en(e.stateNode.nextSibling) : null;
    return !0;
  }
  function qa() {
    Ie = st = null, ge = !1;
  }
  function Cc() {
    var e = na;
    return e !== null && (Ct === null ? Ct = e : Ct.push.apply(
      Ct,
      e
    ), na = null), e;
  }
  function mi(e) {
    na === null ? na = [e] : na.push(e);
  }
  var kc = un(null), wa = null, qn = null;
  function la(e, t, n) {
    De(kc, t._currentValue), t._currentValue = n;
  }
  function wn(e) {
    e._currentValue = kc.current, $e(kc);
  }
  function zu(e, t, n) {
    for (; e !== null; ) {
      var a = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, a !== null && (a.childLanes |= t)) : a !== null && (a.childLanes & t) !== t && (a.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function Rc(e, t, n, a) {
    var l = e.child;
    for (l !== null && (l.return = e); l !== null; ) {
      var u = l.dependencies;
      if (u !== null) {
        var f = l.child;
        u = u.firstContext;
        e: for (; u !== null; ) {
          var h = u;
          u = l;
          for (var v = 0; v < t.length; v++)
            if (h.context === t[v]) {
              u.lanes |= n, h = u.alternate, h !== null && (h.lanes |= n), zu(
                u.return,
                n,
                e
              ), a || (f = null);
              break e;
            }
          u = h.next;
        }
      } else if (l.tag === 18) {
        if (f = l.return, f === null) throw Error(r(341));
        f.lanes |= n, u = f.alternate, u !== null && (u.lanes |= n), zu(f, n, e), f = null;
      } else
        l.tag === 13 && l.memoizedState !== null && l.memoizedState.dehydrated === null ? (l.lanes |= n, f = l.alternate, f !== null && (f.lanes |= n), zu(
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
  function Ha(e, t, n, a) {
    e = null;
    for (var l = t, u = !1; l !== null; ) {
      if (!u) {
        if ((l.flags & 524288) !== 0) u = !0;
        else if ((l.flags & 262144) !== 0) break;
      }
      if (l.tag === 10) {
        var f = l.alternate;
        if (f === null) throw Error(r(387));
        if (f = f.memoizedProps, f !== null) {
          var h = l.type;
          Bt(l.pendingProps.value, f.value) || (e !== null ? e.push(h) : e = [h]);
        }
      } else if (l === Ma.current) {
        if (f = l.alternate, f === null) throw Error(r(387));
        f.memoizedState.memoizedState !== l.memoizedState.memoizedState && (e !== null ? e.push(Ll) : e = [Ll]);
      }
      l = l.return;
    }
    return e !== null && Rc(
      t,
      e,
      n,
      a
    ), t.flags |= 262144, e !== null;
  }
  function Nu(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!Bt(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function Ba(e) {
    wa = e, qn = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function ft(e) {
    return ld(wa, e);
  }
  function Cu(e, t) {
    return wa === null && Ba(e), ld(e, t);
  }
  function ld(e, t) {
    var n = t._currentValue;
    if (t = { context: t, memoizedValue: n, next: null }, qn === null) {
      if (e === null) throw Error(r(308));
      qn = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else qn = qn.next = t;
    return n;
  }
  var yy = typeof AbortController < "u" ? AbortController : function() {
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
  }, py = c.unstable_scheduleCallback, by = c.unstable_NormalPriority, Pe = {
    $$typeof: ke,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Dc() {
    return {
      controller: new yy(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function gi(e) {
    e.refCount--, e.refCount === 0 && py(by, function() {
      e.controller.abort();
    });
  }
  function id(e, t) {
    if ((e.pendingLanes & 4194048) !== 0) {
      var n = e.transitionTypes;
      for (n === null && (n = e.transitionTypes = []), e = 0; e < t.length; e++) {
        var a = t[e];
        n.indexOf(a) === -1 && n.push(a);
      }
    }
  }
  var vi = null;
  function _y(e) {
    var t = e.transitionTypes;
    return e.transitionTypes = null, t;
  }
  var yi = null, jc = 0, Ia = 0, _l = null;
  function Sy(e, t) {
    if (yi === null) {
      var n = yi = [];
      jc = 0, Ia = $r(), _l = {
        status: "pending",
        value: void 0,
        then: function(a) {
          n.push(a);
        }
      };
    }
    return jc++, t.then(ud, ud), t;
  }
  function ud() {
    if (--jc === 0 && (vi = null, yi !== null)) {
      _l !== null && (_l.status = "fulfilled");
      var e = yi;
      yi = null, Ia = 0, _l = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function Ty(e, t) {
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
  var sd = $.S;
  $.S = function(e, t) {
    if (Ph = Ut(), typeof t == "object" && t !== null && typeof t.then == "function" && Sy(e, t), vi !== null)
      for (var n = Hl; n !== null; )
        id(n, vi), n = n.next;
    if (n = e.types, n !== null) {
      for (var a = Hl; a !== null; )
        id(a, n), a = a.next;
      if (Ia !== 0) {
        a = vi, a === null && (a = vi = []);
        for (var l = 0; l < n.length; l++) {
          var u = n[l];
          a.indexOf(u) === -1 && a.push(u);
        }
      }
    }
    sd !== null && sd(e, t);
  };
  var Za = un(null);
  function Uc() {
    var e = Za.current;
    return e !== null ? e : Be.pooledCache;
  }
  function ku(e, t) {
    t === null ? De(Za, Za.current) : De(Za, t.pool);
  }
  function cd() {
    var e = Uc();
    return e === null ? null : { parent: Pe._currentValue, pool: e };
  }
  var Sl = Error(r(460)), qc = Error(r(474)), Ru = Error(r(542)), Du = { then: function() {
  } };
  function rd(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function od(e, t, n) {
    switch (n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then(vn, vn), t = n), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, dd(e), e === void 0 && !("reason" in t) ? Error(r(600)) : e;
      default:
        if (typeof t.status == "string") t.then(vn, vn);
        else {
          if (e = Be, e !== null && 100 < e.shellSuspendCounter)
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
            throw e = t.reason, dd(e), e;
        }
        throw Va = t, Sl;
    }
  }
  function Ya(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (n) {
      throw n !== null && typeof n == "object" && typeof n.then == "function" ? (Va = n, Sl) : n;
    }
  }
  var Va = null;
  function fd() {
    if (Va === null) throw Error(r(459));
    var e = Va;
    return Va = null, e;
  }
  function dd(e) {
    if (e === Sl || e === Ru)
      throw Error(r(483));
  }
  var Tl = null, pi = 0;
  function ju(e) {
    var t = pi;
    return pi += 1, Tl === null && (Tl = []), od(Tl, e, t);
  }
  function ia(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function Uu(e, t) {
    throw t.$$typeof === he ? Error(r(525)) : (e = Object.prototype.toString.call(t), Error(
      r(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function hd(e) {
    function t(A, _) {
      if (e) {
        var M = A.deletions;
        M === null ? (A.deletions = [_], A.flags |= 16) : M.push(_);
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
      return A = jn(A, _), A.index = 0, A.sibling = null, A;
    }
    function u(A, _, M) {
      return A.index = M, e ? (M = A.alternate, M !== null ? (M = M.index, M < _ ? (A.flags |= 2, _) : M) : (A.flags |= 134217730, _)) : (A.flags |= 1048576, _);
    }
    function f(A) {
      return e && A.alternate === null && (A.flags |= 134217730), A;
    }
    function h(A, _, M, R) {
      return _ === null || _.tag !== 6 ? (_ = Oc(M, A.mode, R), _.return = A, _) : (_ = l(_, M), _.return = A, _);
    }
    function v(A, _, M, R) {
      var L = M.type;
      return L === ce ? (A = N(
        A,
        _,
        M.props.children,
        R,
        M.key
      ), ia(A, M), A) : _ !== null && (_.elementType === L || typeof L == "object" && L !== null && L.$$typeof === fe && Ya(L) === _.type) ? (_ = l(_, M.props), ia(_, M), _.return = A, _) : (_ = Au(
        M.type,
        M.key,
        M.props,
        null,
        A.mode,
        R
      ), ia(_, M), _.return = A, _);
    }
    function E(A, _, M, R) {
      return _ === null || _.tag !== 4 || _.stateNode.containerInfo !== M.containerInfo || _.stateNode.implementation !== M.implementation ? (_ = Mc(M, A.mode, R), _.return = A, _) : (_ = l(_, M.children || []), _.return = A, _);
    }
    function N(A, _, M, R, L) {
      return _ === null || _.tag !== 7 ? (_ = Ua(
        M,
        A.mode,
        R,
        L
      ), _.return = A, _) : (_ = l(_, M), _.return = A, _);
    }
    function D(A, _, M) {
      if (typeof _ == "string" && _ !== "" || typeof _ == "number" || typeof _ == "bigint")
        return _ = Oc(
          "" + _,
          A.mode,
          M
        ), _.return = A, _;
      if (typeof _ == "object" && _ !== null) {
        switch (_.$$typeof) {
          case We:
            return M = Au(
              _.type,
              _.key,
              _.props,
              null,
              A.mode,
              M
            ), ia(M, _), M.return = A, M;
          case Q:
            return _ = Mc(
              _,
              A.mode,
              M
            ), _.return = A, _;
          case fe:
            return _ = Ya(_), D(A, _, M);
        }
        if (Ee(_) || P(_))
          return _ = Ua(
            _,
            A.mode,
            M,
            null
          ), _.return = A, _;
        if (typeof _.then == "function")
          return D(A, ju(_), M);
        if (_.$$typeof === ke)
          return D(
            A,
            Cu(A, _),
            M
          );
        Uu(A, _);
      }
      return null;
    }
    function T(A, _, M, R) {
      var L = _ !== null ? _.key : null;
      if (typeof M == "string" && M !== "" || typeof M == "number" || typeof M == "bigint")
        return L !== null ? null : h(A, _, "" + M, R);
      if (typeof M == "object" && M !== null) {
        switch (M.$$typeof) {
          case We:
            return M.key === L ? v(A, _, M, R) : null;
          case Q:
            return M.key === L ? E(A, _, M, R) : null;
          case fe:
            return M = Ya(M), T(A, _, M, R);
        }
        if (Ee(M) || P(M))
          return L !== null ? null : N(A, _, M, R, null);
        if (typeof M.then == "function")
          return T(
            A,
            _,
            ju(M),
            R
          );
        if (M.$$typeof === ke)
          return T(
            A,
            _,
            Cu(A, M),
            R
          );
        Uu(A, M);
      }
      return null;
    }
    function z(A, _, M, R, L) {
      if (typeof R == "string" && R !== "" || typeof R == "number" || typeof R == "bigint")
        return A = A.get(M) || null, h(_, A, "" + R, L);
      if (typeof R == "object" && R !== null) {
        switch (R.$$typeof) {
          case We:
            return A = A.get(
              R.key === null ? M : R.key
            ) || null, v(_, A, R, L);
          case Q:
            return A = A.get(
              R.key === null ? M : R.key
            ) || null, E(_, A, R, L);
          case fe:
            return R = Ya(R), z(
              A,
              _,
              M,
              R,
              L
            );
        }
        if (Ee(R) || P(R))
          return A = A.get(M) || null, N(_, A, R, L, null);
        if (typeof R.then == "function")
          return z(
            A,
            _,
            M,
            ju(R),
            L
          );
        if (R.$$typeof === ke)
          return z(
            A,
            _,
            M,
            Cu(_, R),
            L
          );
        Uu(_, R);
      }
      return null;
    }
    function Y(A, _, M, R) {
      for (var L = null, xe = null, ee = _, ne = _ = 0, nt = null; ee !== null && ne < M.length; ne++) {
        ee.index > ne ? (nt = ee, ee = null) : nt = ee.sibling;
        var Oe = T(
          A,
          ee,
          M[ne],
          R
        );
        if (Oe === null) {
          ee === null && (ee = nt);
          break;
        }
        e && ee && Oe.alternate === null && t(A, ee), _ = u(Oe, _, ne), xe === null ? L = Oe : xe.sibling = Oe, xe = Oe, ee = nt;
      }
      if (ne === M.length)
        return n(A, ee), ge && Un(A, ne), L;
      if (ee === null) {
        for (; ne < M.length; ne++)
          ee = D(A, M[ne], R), ee !== null && (_ = u(
            ee,
            _,
            ne
          ), xe === null ? L = ee : xe.sibling = ee, xe = ee);
        return ge && Un(A, ne), L;
      }
      for (ee = a(ee); ne < M.length; ne++)
        nt = z(
          ee,
          A,
          ne,
          M[ne],
          R
        ), nt !== null && (e && (Oe = nt.alternate, Oe !== null && ee.delete(Oe.key === null ? ne : Oe.key)), _ = u(
          nt,
          _,
          ne
        ), xe === null ? L = nt : xe.sibling = nt, xe = nt);
      return e && ee.forEach(function(Aa) {
        return t(A, Aa);
      }), ge && Un(A, ne), L;
    }
    function J(A, _, M, R) {
      if (M == null) throw Error(r(151));
      for (var L = null, xe = null, ee = _, ne = _ = 0, nt = null, Oe = M.next(); ee !== null && !Oe.done; ne++, Oe = M.next()) {
        ee.index > ne ? (nt = ee, ee = null) : nt = ee.sibling;
        var Aa = T(A, ee, Oe.value, R);
        if (Aa === null) {
          ee === null && (ee = nt);
          break;
        }
        e && ee && Aa.alternate === null && t(A, ee), _ = u(Aa, _, ne), xe === null ? L = Aa : xe.sibling = Aa, xe = Aa, ee = nt;
      }
      if (Oe.done)
        return n(A, ee), ge && Un(A, ne), L;
      if (ee === null) {
        for (; !Oe.done; ne++, Oe = M.next())
          Oe = D(A, Oe.value, R), Oe !== null && (_ = u(Oe, _, ne), xe === null ? L = Oe : xe.sibling = Oe, xe = Oe);
        return ge && Un(A, ne), L;
      }
      for (ee = a(ee); !Oe.done; ne++, Oe = M.next())
        Oe = z(ee, A, ne, Oe.value, R), Oe !== null && (e && (nt = Oe.alternate, nt !== null && ee.delete(
          nt.key === null ? ne : nt.key
        )), _ = u(Oe, _, ne), xe === null ? L = Oe : xe.sibling = Oe, xe = Oe);
      return e && ee.forEach(function(np) {
        return t(A, np);
      }), ge && Un(A, ne), L;
    }
    function oe(A, _, M, R) {
      if (typeof M == "object" && M !== null && M.type === ce && M.key === null && M.props.ref === void 0 && (M = M.props.children), typeof M == "object" && M !== null) {
        switch (M.$$typeof) {
          case We:
            e: {
              for (var L = M.key; _ !== null; ) {
                if (_.key === L) {
                  if (L = M.type, L === ce) {
                    if (_.tag === 7) {
                      n(
                        A,
                        _.sibling
                      ), R = l(
                        _,
                        M.props.children
                      ), ia(R, M), R.return = A, A = R;
                      break e;
                    }
                  } else if (_.elementType === L || typeof L == "object" && L !== null && L.$$typeof === fe && Ya(L) === _.type) {
                    n(
                      A,
                      _.sibling
                    ), R = l(_, M.props), ia(R, M), R.return = A, A = R;
                    break e;
                  }
                  n(A, _);
                  break;
                } else t(A, _);
                _ = _.sibling;
              }
              M.type === ce ? (R = Ua(
                M.props.children,
                A.mode,
                R,
                M.key
              ), ia(R, M), R.return = A, A = R) : (R = Au(
                M.type,
                M.key,
                M.props,
                null,
                A.mode,
                R
              ), ia(R, M), R.return = A, A = R);
            }
            return f(A);
          case Q:
            e: {
              for (L = M.key; _ !== null; ) {
                if (_.key === L)
                  if (_.tag === 4 && _.stateNode.containerInfo === M.containerInfo && _.stateNode.implementation === M.implementation) {
                    n(
                      A,
                      _.sibling
                    ), R = l(_, M.children || []), R.return = A, A = R;
                    break e;
                  } else {
                    n(A, _);
                    break;
                  }
                else t(A, _);
                _ = _.sibling;
              }
              R = Mc(M, A.mode, R), R.return = A, A = R;
            }
            return f(A);
          case fe:
            return M = Ya(M), oe(
              A,
              _,
              M,
              R
            );
        }
        if (Ee(M))
          return Y(
            A,
            _,
            M,
            R
          );
        if (P(M)) {
          if (L = P(M), typeof L != "function") throw Error(r(150));
          return M = L.call(M), J(
            A,
            _,
            M,
            R
          );
        }
        if (typeof M.then == "function")
          return oe(
            A,
            _,
            ju(M),
            R
          );
        if (M.$$typeof === ke)
          return oe(
            A,
            _,
            Cu(A, M),
            R
          );
        Uu(A, M);
      }
      return typeof M == "string" && M !== "" || typeof M == "number" || typeof M == "bigint" ? (M = "" + M, _ !== null && _.tag === 6 ? (n(A, _.sibling), R = l(_, M), R.return = A, A = R) : (n(A, _), R = Oc(M, A.mode, R), R.return = A, A = R), f(A)) : n(A, _);
    }
    return function(A, _, M, R) {
      try {
        pi = 0;
        var L = oe(
          A,
          _,
          M,
          R
        );
        return Tl = null, L;
      } catch (ee) {
        if (ee === Sl || ee === Ru) throw ee;
        var xe = Mt(29, ee, null, A.mode);
        return xe.lanes = R, xe.return = A, xe;
      }
    };
  }
  var La = hd(!0), md = hd(!1), ua = !1;
  function wc(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Hc(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function sa(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function ca(e, t, n) {
    var a = e.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (Ne & 2) !== 0) {
      var l = a.pending;
      return l === null ? t.next = t : (t.next = l.next, l.next = t), a.pending = t, t = xu(e), Ff(e, null, n), t;
    }
    return Tu(e, a, t, n), xu(e);
  }
  function bi(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194048) !== 0)) {
      var a = t.lanes;
      a &= e.pendingLanes, n |= a, t.lanes = n, ef(e, n);
    }
  }
  function Bc(e, t) {
    var n = e.updateQueue, a = e.alternate;
    if (a !== null && (a = a.updateQueue, n === a)) {
      var l = null, u = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var f = {
            lane: n.lane,
            tag: n.tag,
            payload: n.payload,
            callback: null,
            next: null
          };
          u === null ? l = u = f : u = u.next = f, n = n.next;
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
  var Ic = !1;
  function _i() {
    if (Ic) {
      var e = _l;
      if (e !== null) throw e;
    }
  }
  function Si(e, t, n, a) {
    Ic = !1;
    var l = e.updateQueue;
    ua = !1;
    var u = l.firstBaseUpdate, f = l.lastBaseUpdate, h = l.shared.pending;
    if (h !== null) {
      l.shared.pending = null;
      var v = h, E = v.next;
      v.next = null, f === null ? u = E : f.next = E, f = v;
      var N = e.alternate;
      N !== null && (N = N.updateQueue, h = N.lastBaseUpdate, h !== f && (h === null ? N.firstBaseUpdate = E : h.next = E, N.lastBaseUpdate = v));
    }
    if (u !== null) {
      var D = l.baseState;
      f = 0, N = E = v = null, h = u;
      do {
        var T = h.lane & -536870913, z = T !== h.lane;
        if (z ? (Te & T) === T : (a & T) === T) {
          T !== 0 && T === Ia && (Ic = !0), N !== null && (N = N.next = {
            lane: 0,
            tag: h.tag,
            payload: h.payload,
            callback: null,
            next: null
          });
          e: {
            var Y = e, J = h;
            T = t;
            var oe = n;
            switch (J.tag) {
              case 1:
                if (Y = J.payload, typeof Y == "function") {
                  D = Y.call(oe, D, T);
                  break e;
                }
                D = Y;
                break e;
              case 3:
                Y.flags = Y.flags & -65537 | 128;
              case 0:
                if (Y = J.payload, T = typeof Y == "function" ? Y.call(oe, D, T) : Y, T == null) break e;
                D = ae({}, D, T);
                break e;
              case 2:
                ua = !0;
            }
          }
          T = h.callback, T !== null && (e.flags |= 64, z && (e.flags |= 8192), z = l.callbacks, z === null ? l.callbacks = [T] : z.push(T));
        } else
          z = {
            lane: T,
            tag: h.tag,
            payload: h.payload,
            callback: h.callback,
            next: null
          }, N === null ? (E = N = z, v = D) : N = N.next = z, f |= T;
        if (h = h.next, h === null) {
          if (h = l.shared.pending, h === null)
            break;
          z = h, h = z.next, z.next = null, l.lastBaseUpdate = z, l.shared.pending = null;
        }
      } while (!0);
      N === null && (v = D), l.baseState = v, l.firstBaseUpdate = E, l.lastBaseUpdate = N, u === null && (l.shared.lanes = 0), ga |= f, e.lanes = f, e.memoizedState = D;
    }
  }
  function gd(e, t) {
    if (typeof e != "function")
      throw Error(r(191, e));
    e.call(t);
  }
  function vd(e, t) {
    var n = e.callbacks;
    if (n !== null)
      for (e.callbacks = null, e = 0; e < n.length; e++)
        gd(n[e], t);
  }
  var ra = un(null), qu = un(0);
  function yd(e, t) {
    e = Yn, De(qu, e), De(ra, t), Yn = e | t.baseLanes;
  }
  function Zc() {
    De(qu, Yn), De(ra, ra.current);
  }
  function Yc() {
    Yn = qu.current, $e(ra), $e(qu);
  }
  var dt = un(null), pt = null;
  function oa(e) {
    var t = e.alternate;
    De(ht, ht.current & 1), De(dt, e), pt === null && (t === null || ra.current !== null || t.memoizedState !== null) && (pt = e);
  }
  function Vc(e) {
    De(ht, ht.current), De(dt, e), pt === null && (pt = e);
  }
  function pd(e) {
    e.tag === 22 ? (De(ht, ht.current), De(dt, e), pt === null && (pt = e)) : fa();
  }
  function fa() {
    De(ht, ht.current), De(dt, dt.current);
  }
  function It(e) {
    $e(dt), pt === e && (pt = null), $e(ht);
  }
  var ht = un(0);
  function Ti(e, t) {
    De(dt, dt.current), De(ht, t);
  }
  function Lc(e) {
    $e(ht), $e(dt), pt === e && (pt = null);
  }
  function wu(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var n = t.memoizedState;
        if (n !== null && (n = n.dehydrated, n === null || ho(n) || mo(n)))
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
  var Hn = 0, re = null, we = null, et = null, Hu = !1, xl = !1, Ga = !1, Bu = 0, xi = 0, Al = null, xy = 0;
  function Qe() {
    throw Error(r(321));
  }
  function Gc(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++)
      if (!Bt(e[n], t[n])) return !1;
    return !0;
  }
  function Xc(e, t, n, a, l, u) {
    return Hn = u, re = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, $.H = e === null || e.memoizedState === null ? th : nh, Ga = !1, u = n(a, l), Ga = !1, xl && (u = _d(
      t,
      n,
      a,
      l
    )), bd(e), u;
  }
  function bd(e) {
    $.H = Xu;
    var t = we !== null && we.next !== null;
    if (Hn = 0, et = we = re = null, Hu = !1, xi = 0, Al = null, t) throw Error(r(300));
    e === null || tt || (e = e.dependencies, e !== null && Nu(e) && (tt = !0));
  }
  function _d(e, t, n, a) {
    re = e;
    var l = 0;
    do {
      if (xl && (Al = null), xi = 0, xl = !1, 25 <= l) throw Error(r(301));
      if (l += 1, et = we = null, e.updateQueue != null) {
        var u = e.updateQueue;
        u.lastEffect = null, u.events = null, u.stores = null, u.memoCache != null && (u.memoCache.index = 0);
      }
      $.H = ky, u = t(n, a);
    } while (xl);
    return u;
  }
  function Ay() {
    var e = $.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? Ai(t) : t, e = e.useState()[0], (we !== null ? we.memoizedState : null) !== e && (re.flags |= 1024), t;
  }
  function Qc() {
    var e = Bu !== 0;
    return Bu = 0, e;
  }
  function Kc(e, t, n) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
  }
  function Jc(e) {
    if (Hu) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      Hu = !1;
    }
    Hn = 0, et = we = re = null, xl = !1, xi = Bu = 0, Al = null;
  }
  function _t() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return et === null ? re.memoizedState = et = e : et = et.next = e, et;
  }
  function Fe() {
    if (we === null) {
      var e = re.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = we.next;
    var t = et === null ? re.memoizedState : et.next;
    if (t !== null)
      et = t, we = e;
    else {
      if (e === null)
        throw re.alternate === null ? Error(r(467)) : Error(r(310));
      we = e, e = {
        memoizedState: we.memoizedState,
        baseState: we.baseState,
        baseQueue: we.baseQueue,
        queue: we.queue,
        next: null
      }, et === null ? re.memoizedState = et = e : et = et.next = e;
    }
    return et;
  }
  function Iu() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Ai(e) {
    var t = xi;
    return xi += 1, Al === null && (Al = []), e = od(Al, e, t), t = re, (et === null ? t.memoizedState : et.next) === null && (t = t.alternate, $.H = t === null || t.memoizedState === null ? th : nh), e;
  }
  function Zu(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return Ai(e);
      if (e.$$typeof === w) return;
      if (e.$$typeof === ke) return ft(e);
    }
    throw Error(r(438, String(e)));
  }
  function $c(e) {
    var t = null, n = re.updateQueue;
    if (n !== null && (t = n.memoCache), t == null) {
      var a = re.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (t = {
        data: a.data.map(function(l) {
          return l.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), n === null && (n = Iu(), re.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0)
      for (n = t.data[t.index] = Array(e), a = 0; a < e; a++)
        n[a] = gn;
    return t.index++, n;
  }
  function Bn(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Yu(e) {
    var t = Fe();
    return Fc(t, we, e);
  }
  function Fc(e, t, n) {
    var a = e.queue;
    if (a === null) throw Error(r(311));
    a.lastRenderedReducer = n;
    var l = e.baseQueue, u = a.pending;
    if (u !== null) {
      if (l !== null) {
        var f = l.next;
        l.next = u.next, u.next = f;
      }
      t.baseQueue = l = u, a.pending = null;
    }
    if (u = e.baseState, l === null) e.memoizedState = u;
    else {
      t = l.next;
      var h = f = null, v = null, E = t, N = !1;
      do {
        var D = E.lane & -536870913;
        if (D !== E.lane ? (Te & D) === D : (Hn & D) === D) {
          var T = E.revertLane;
          if (T === 0)
            v !== null && (v = v.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: E.action,
              hasEagerState: E.hasEagerState,
              eagerState: E.eagerState,
              next: null
            }), D === Ia && (N = !0);
          else if ((Hn & T) === T) {
            E = E.next, T === Ia && (N = !0);
            continue;
          } else
            D = {
              lane: 0,
              revertLane: E.revertLane,
              gesture: null,
              action: E.action,
              hasEagerState: E.hasEagerState,
              eagerState: E.eagerState,
              next: null
            }, v === null ? (h = v = D, f = u) : v = v.next = D, re.lanes |= T, ga |= T;
          D = E.action, Ga && n(u, D), u = E.hasEagerState ? E.eagerState : n(u, D);
        } else
          T = {
            lane: D,
            revertLane: E.revertLane,
            gesture: E.gesture,
            action: E.action,
            hasEagerState: E.hasEagerState,
            eagerState: E.eagerState,
            next: null
          }, v === null ? (h = v = T, f = u) : v = v.next = T, re.lanes |= D, ga |= D;
        E = E.next;
      } while (E !== null && E !== t);
      if (v === null ? f = u : v.next = h, !Bt(u, e.memoizedState) && (tt = !0, N && (n = _l, n !== null)))
        throw n;
      e.memoizedState = u, e.baseState = f, e.baseQueue = v, a.lastRenderedState = u;
    }
    return l === null && (a.lanes = 0), [e.memoizedState, a.dispatch];
  }
  function Wc(e) {
    var t = Fe(), n = t.queue;
    if (n === null) throw Error(r(311));
    n.lastRenderedReducer = e;
    var a = n.dispatch, l = n.pending, u = t.memoizedState;
    if (l !== null) {
      n.pending = null;
      var f = l = l.next;
      do
        u = e(u, f.action), f = f.next;
      while (f !== l);
      Bt(u, t.memoizedState) || (tt = !0), t.memoizedState = u, t.baseQueue === null && (t.baseState = u), n.lastRenderedState = u;
    }
    return [u, a];
  }
  function Sd(e, t, n) {
    var a = re, l = Fe(), u = ge;
    if (u) {
      if (n === void 0) throw Error(r(407));
      n = n();
    } else n = t();
    var f = !Bt(
      (we || l).memoizedState,
      n
    );
    if (f && (l.memoizedState = n, tt = !0), l = l.queue, tr(Ad.bind(null, a, l, e), [
      e
    ]), e = l.getSnapshot !== t || f || et !== null && (et.memoizedState.tag & 1) !== 0, El(
      e ? 9 : 8,
      { destroy: void 0 },
      xd.bind(null, a, l, n, t),
      null
    ), e) {
      if (a.flags |= 2048, Be === null) throw Error(r(349));
      u || (Hn & 127) !== 0 || Td(a, t, n);
    }
    return n;
  }
  function Td(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = re.updateQueue, t === null ? (t = Iu(), re.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function xd(e, t, n, a) {
    t.value = n, t.getSnapshot = a, Ed(t) && Od(e);
  }
  function Ad(e, t, n) {
    return n(function() {
      Ed(t) && Od(e);
    });
  }
  function Ed(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !Bt(e, n);
    } catch {
      return !0;
    }
  }
  function Od(e) {
    var t = ja(e, 2);
    t !== null && kt(t, e, 2);
  }
  function Pc(e) {
    var t = _t();
    if (typeof e == "function") {
      var n = e;
      if (e = n(), Ga) {
        Wn(!0);
        try {
          n();
        } finally {
          Wn(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = e, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Bn,
      lastRenderedState: e
    }, t;
  }
  function Md(e, t, n, a) {
    return e.baseState = n, Fc(
      e,
      we,
      typeof a == "function" ? a : Bn
    );
  }
  function Ey(e, t, n, a, l) {
    if (Gu(e)) throw Error(r(485));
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
        then: function(f) {
          u.listeners.push(f);
        }
      };
      $.T !== null ? n(!0) : u.isTransition = !1, a(u), n = t.pending, n === null ? (u.next = t.pending = u, zd(t, u)) : (u.next = n.next, t.pending = n.next = u);
    }
  }
  function zd(e, t) {
    var n = t.action, a = t.payload, l = e.state;
    if (t.isTransition) {
      var u = $.T, f = {};
      f.types = u !== null ? u.types : null, $.T = f;
      try {
        var h = n(l, a), v = $.S;
        v !== null && v(f, h), Nd(e, t, h);
      } catch (E) {
        er(e, t, E);
      } finally {
        u !== null && f.types !== null && (u.types = f.types), $.T = u;
      }
    } else
      try {
        u = n(l, a), Nd(e, t, u);
      } catch (E) {
        er(e, t, E);
      }
  }
  function Nd(e, t, n) {
    n !== null && typeof n == "object" && typeof n.then == "function" ? n.then(
      function(a) {
        Cd(e, t, a);
      },
      function(a) {
        return er(e, t, a);
      }
    ) : Cd(e, t, n);
  }
  function Cd(e, t, n) {
    t.status = "fulfilled", t.value = n, kd(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, zd(e, n)));
  }
  function er(e, t, n) {
    var a = e.pending;
    if (e.pending = null, a !== null) {
      a = a.next;
      do
        t.status = "rejected", t.reason = n, kd(t), t = t.next;
      while (t !== a);
    }
    e.action = null;
  }
  function kd(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function Rd(e, t) {
    return t;
  }
  function Dd(e, t) {
    if (ge) {
      var n = Be.formState;
      if (n !== null) {
        e: {
          var a = re;
          if (ge) {
            if (Ie) {
              t: {
                for (var l = Ie, u = Wt; l.nodeType !== 8; ) {
                  if (!u) {
                    l = null;
                    break t;
                  }
                  if (l = en(
                    l.nextSibling
                  ), l === null) {
                    l = null;
                    break t;
                  }
                }
                u = l.data, l = u === "F!" || u === "F" ? l : null;
              }
              if (l) {
                Ie = en(
                  l.nextSibling
                ), a = l.data === "F!";
                break e;
              }
            }
            aa(a);
          }
          a = !1;
        }
        a && (t = n[0]);
      }
    }
    return n = _t(), n.memoizedState = n.baseState = t, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Rd,
      lastRenderedState: t
    }, n.queue = a, n = Wd.bind(
      null,
      re,
      a
    ), a.dispatch = n, a = Pc(!1), u = ur.bind(
      null,
      re,
      !1,
      a.queue
    ), a = _t(), l = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, a.queue = l, n = Ey.bind(
      null,
      re,
      l,
      u,
      n
    ), l.dispatch = n, a.memoizedState = e, [t, n, !1];
  }
  function jd(e) {
    var t = Fe();
    return Ud(t, we, e);
  }
  function Ud(e, t, n) {
    if (t = Fc(
      e,
      t,
      Rd
    )[0], e = Yu(Bn)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var a = Ai(t);
      } catch (f) {
        throw f === Sl ? Ru : f;
      }
    else a = t;
    t = Fe();
    var l = t.queue, u = l.dispatch;
    return n !== t.memoizedState && (re.flags |= 2048, El(
      9,
      { destroy: void 0 },
      Oy.bind(null, l, n),
      null
    )), [a, u, e];
  }
  function Oy(e, t) {
    e.action = t;
  }
  function qd(e) {
    var t = Fe(), n = we;
    if (n !== null)
      return Ud(t, n, e);
    Fe(), t = t.memoizedState, n = Fe();
    var a = n.queue.dispatch;
    return n.memoizedState = e, [t, a, !1];
  }
  function El(e, t, n, a) {
    return e = { tag: e, create: n, deps: a, inst: t, next: null }, t = re.updateQueue, t === null && (t = Iu(), re.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (a = n.next, n.next = e, e.next = a, t.lastEffect = e), e;
  }
  function wd() {
    return Fe().memoizedState;
  }
  function Vu(e, t, n, a) {
    var l = _t();
    re.flags |= e, l.memoizedState = El(
      1 | t,
      { destroy: void 0 },
      n,
      a === void 0 ? null : a
    );
  }
  function Lu(e, t, n, a) {
    var l = Fe();
    a = a === void 0 ? null : a;
    var u = l.memoizedState.inst;
    we !== null && a !== null && Gc(a, we.memoizedState.deps) ? l.memoizedState = El(t, u, n, a) : (re.flags |= e, l.memoizedState = El(
      1 | t,
      u,
      n,
      a
    ));
  }
  function Hd(e, t) {
    Vu(8390656, 8, e, t);
  }
  function tr(e, t) {
    Lu(2048, 8, e, t);
  }
  function My(e) {
    re.flags |= 4;
    var t = re.updateQueue;
    if (t === null)
      t = Iu(), re.updateQueue = t, t.events = [e];
    else {
      var n = t.events;
      n === null ? t.events = [e] : n.push(e);
    }
  }
  function Bd(e) {
    var t = Fe().memoizedState;
    return My({ ref: t, nextImpl: e }), function() {
      if ((Ne & 2) !== 0) throw Error(r(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function Id(e, t) {
    return Lu(4, 2, e, t);
  }
  function Zd(e, t) {
    return Lu(4, 4, e, t);
  }
  function Yd(e, t) {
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
  function Vd(e, t, n) {
    n = n != null ? n.concat([e]) : null, Lu(4, 4, Yd.bind(null, t, e), n);
  }
  function nr() {
  }
  function Ld(e, t) {
    var n = Fe();
    t = t === void 0 ? null : t;
    var a = n.memoizedState;
    return t !== null && Gc(t, a[1]) ? a[0] : (n.memoizedState = [e, t], e);
  }
  function Gd(e, t) {
    var n = Fe();
    t = t === void 0 ? null : t;
    var a = n.memoizedState;
    if (t !== null && Gc(t, a[1]))
      return a[0];
    if (a = e(), Ga) {
      Wn(!0);
      try {
        e();
      } finally {
        Wn(!1);
      }
    }
    return n.memoizedState = [a, t], a;
  }
  function ar(e, t, n) {
    return n === void 0 || (Hn & 1073741824) !== 0 && (Te & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = n, e = tm(), re.lanes |= e, ga |= e, n);
  }
  function Xd(e, t, n, a) {
    return Bt(n, t) ? n : ra.current !== null ? (e = ar(e, n, a), Bt(e, t) || (tt = !0), e) : (Hn & 106) === 0 || (Hn & 1073741824) !== 0 && (Te & 261930) === 0 ? (tt = !0, e.memoizedState = n) : (e = tm(), re.lanes |= e, ga |= e, t);
  }
  function Qd(e, t, n, a, l) {
    var u = le.p;
    le.p = u !== 0 && 8 > u ? u : 8;
    var f = $.T, h = {};
    h.types = f !== null ? f.types : null, $.T = h, ur(e, !1, t, n);
    try {
      var v = l(), E = $.S;
      if (E !== null && E(h, v), v !== null && typeof v == "object" && typeof v.then == "function") {
        var N = Ty(
          v,
          a
        );
        Ei(
          e,
          t,
          N,
          Lt(e)
        );
      } else
        Ei(
          e,
          t,
          a,
          Lt(e)
        );
    } catch (D) {
      Ei(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: D },
        Lt()
      );
    } finally {
      le.p = u, f !== null && h.types !== null && (f.types = h.types), $.T = f;
    }
  }
  function zy() {
  }
  function lr(e, t, n, a) {
    if (e.tag !== 5) throw Error(r(476));
    var l = Kd(e).queue;
    Qd(
      e,
      l,
      t,
      ln,
      n === null ? zy : function() {
        return Jd(e), n(a);
      }
    );
  }
  function Kd(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: ln,
      baseState: ln,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Bn,
        lastRenderedState: ln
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
        lastRenderedReducer: Bn,
        lastRenderedState: n
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function Jd(e) {
    var t = Kd(e);
    t.next === null && (t = e.alternate.memoizedState), Ei(
      e,
      t.next.queue,
      {},
      Lt()
    );
  }
  function ir() {
    return ft(Ll);
  }
  function $d() {
    return Fe().memoizedState;
  }
  function Fd() {
    return Fe().memoizedState;
  }
  function Ny(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var n = Lt();
          e = sa(n);
          var a = ca(t, e, n);
          a !== null && (kt(a, t, n), bi(a, t, n)), t = { cache: Dc() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function Cy(e, t, n) {
    var a = Lt();
    n = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Gu(e) ? Pd(t, n) : (n = Ac(e, t, n, a), n !== null && (kt(n, e, a), eh(n, t, a)));
  }
  function Wd(e, t, n) {
    var a = Lt();
    Ei(e, t, n, a);
  }
  function Ei(e, t, n, a) {
    var l = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (Gu(e)) Pd(t, l);
    else {
      var u = e.alternate;
      if (e.lanes === 0 && (u === null || u.lanes === 0) && (u = t.lastRenderedReducer, u !== null))
        try {
          var f = t.lastRenderedState, h = u(f, n);
          if (l.hasEagerState = !0, l.eagerState = h, Bt(h, f))
            return Tu(e, t, l, 0), Be === null && Su(), !1;
        } catch {
        }
      if (n = Ac(e, t, l, a), n !== null)
        return kt(n, e, a), eh(n, t, a), !0;
    }
    return !1;
  }
  function ur(e, t, n, a) {
    if (a = {
      lane: 2,
      revertLane: $r(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Gu(e)) {
      if (t) throw Error(r(479));
    } else
      t = Ac(
        e,
        n,
        a,
        2
      ), t !== null && kt(t, e, 2);
  }
  function Gu(e) {
    var t = e.alternate;
    return e === re || t !== null && t === re;
  }
  function Pd(e, t) {
    xl = Hu = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function eh(e, t, n) {
    if ((n & 4194048) !== 0) {
      var a = t.lanes;
      a &= e.pendingLanes, n |= a, t.lanes = n, ef(e, n);
    }
  }
  var Xu = {
    readContext: ft,
    use: Zu,
    useCallback: Qe,
    useContext: Qe,
    useEffect: Qe,
    useImperativeHandle: Qe,
    useLayoutEffect: Qe,
    useInsertionEffect: Qe,
    useMemo: Qe,
    useReducer: Qe,
    useRef: Qe,
    useState: Qe,
    useDebugValue: Qe,
    useDeferredValue: Qe,
    useTransition: Qe,
    useSyncExternalStore: Qe,
    useId: Qe,
    useHostTransitionStatus: Qe,
    useFormState: Qe,
    useActionState: Qe,
    useOptimistic: Qe,
    useMemoCache: Qe,
    useCacheRefresh: Qe,
    useEffectEvent: Qe
  }, th = {
    readContext: ft,
    use: Zu,
    useCallback: function(e, t) {
      return _t().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: ft,
    useEffect: Hd,
    useImperativeHandle: function(e, t, n) {
      n = n != null ? n.concat([e]) : null, Vu(
        4194308,
        4,
        Yd.bind(null, t, e),
        n
      );
    },
    useLayoutEffect: function(e, t) {
      return Vu(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      Vu(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var n = _t();
      t = t === void 0 ? null : t;
      var a = e();
      if (Ga) {
        Wn(!0);
        try {
          e();
        } finally {
          Wn(!1);
        }
      }
      return n.memoizedState = [a, t], a;
    },
    useReducer: function(e, t, n) {
      var a = _t();
      if (n !== void 0) {
        var l = n(t);
        if (Ga) {
          Wn(!0);
          try {
            n(t);
          } finally {
            Wn(!1);
          }
        }
      } else l = t;
      return a.memoizedState = a.baseState = l, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: l
      }, a.queue = e, e = e.dispatch = Cy.bind(
        null,
        re,
        e
      ), [a.memoizedState, e];
    },
    useRef: function(e) {
      var t = _t();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = Pc(e);
      var t = e.queue, n = Wd.bind(null, re, t);
      return t.dispatch = n, [e.memoizedState, n];
    },
    useDebugValue: nr,
    useDeferredValue: function(e, t) {
      var n = _t();
      return ar(n, e, t);
    },
    useTransition: function() {
      var e = Pc(!1);
      return e = Qd.bind(
        null,
        re,
        e.queue,
        !0,
        !1
      ), _t().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, n) {
      var a = re, l = _t();
      if (ge) {
        if (n === void 0)
          throw Error(r(407));
        n = n();
      } else {
        if (n = t(), Be === null)
          throw Error(r(349));
        (Te & 127) !== 0 || Td(a, t, n);
      }
      l.memoizedState = n;
      var u = { value: n, getSnapshot: t };
      return l.queue = u, Hd(Ad.bind(null, a, u, e), [
        e
      ]), a.flags |= 2048, El(
        9,
        { destroy: void 0 },
        xd.bind(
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
      var e = _t(), t = Be.identifierPrefix;
      if (ge) {
        var n = pn, a = yn;
        n = (a & ~(1 << 32 - wt(a) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = Bu++, 0 < n && (t += "H" + n.toString(32)), t += "_";
      } else
        n = xy++, t = "_" + t + "r_" + n.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: ir,
    useFormState: Dd,
    useActionState: Dd,
    useOptimistic: function(e) {
      var t = _t();
      t.memoizedState = t.baseState = e;
      var n = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = n, t = ur.bind(
        null,
        re,
        !0,
        n
      ), n.dispatch = t, [e, t];
    },
    useMemoCache: $c,
    useCacheRefresh: function() {
      return _t().memoizedState = Ny.bind(
        null,
        re
      );
    },
    useEffectEvent: function(e) {
      var t = _t(), n = { impl: e };
      return t.memoizedState = n, function() {
        if ((Ne & 2) !== 0)
          throw Error(r(440));
        return n.impl.apply(void 0, arguments);
      };
    }
  }, nh = {
    readContext: ft,
    use: Zu,
    useCallback: Ld,
    useContext: ft,
    useEffect: tr,
    useImperativeHandle: Vd,
    useInsertionEffect: Id,
    useLayoutEffect: Zd,
    useMemo: Gd,
    useReducer: Yu,
    useRef: wd,
    useState: function() {
      return Yu(Bn);
    },
    useDebugValue: nr,
    useDeferredValue: function(e, t) {
      var n = Fe();
      return Xd(
        n,
        we.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Yu(Bn)[0], t = Fe().memoizedState;
      return [
        typeof e == "boolean" ? e : Ai(e),
        t
      ];
    },
    useSyncExternalStore: Sd,
    useId: $d,
    useHostTransitionStatus: ir,
    useFormState: jd,
    useActionState: jd,
    useOptimistic: function(e, t) {
      var n = Fe();
      return Md(n, we, e, t);
    },
    useMemoCache: $c,
    useCacheRefresh: Fd,
    useEffectEvent: Bd
  }, ky = {
    readContext: ft,
    use: Zu,
    useCallback: Ld,
    useContext: ft,
    useEffect: tr,
    useImperativeHandle: Vd,
    useInsertionEffect: Id,
    useLayoutEffect: Zd,
    useMemo: Gd,
    useReducer: Wc,
    useRef: wd,
    useState: function() {
      return Wc(Bn);
    },
    useDebugValue: nr,
    useDeferredValue: function(e, t) {
      var n = Fe();
      return we === null ? ar(n, e, t) : Xd(
        n,
        we.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Wc(Bn)[0], t = Fe().memoizedState;
      return [
        typeof e == "boolean" ? e : Ai(e),
        t
      ];
    },
    useSyncExternalStore: Sd,
    useId: $d,
    useHostTransitionStatus: ir,
    useFormState: qd,
    useActionState: qd,
    useOptimistic: function(e, t) {
      var n = Fe();
      return we !== null ? Md(n, we, e, t) : (n.baseState = e, [e, n.queue.dispatch]);
    },
    useMemoCache: $c,
    useCacheRefresh: Fd,
    useEffectEvent: Bd
  };
  function sr(e, t, n, a) {
    t = e.memoizedState, n = n(a, t), n = n == null ? t : ae({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var cr = {
    enqueueSetState: function(e, t, n) {
      e = e._reactInternals;
      var a = Lt(), l = sa(a);
      l.payload = t, n != null && (l.callback = n), t = ca(e, l, a), t !== null && (kt(t, e, a), bi(t, e, a));
    },
    enqueueReplaceState: function(e, t, n) {
      e = e._reactInternals;
      var a = Lt(), l = sa(a);
      l.tag = 1, l.payload = t, n != null && (l.callback = n), t = ca(e, l, a), t !== null && (kt(t, e, a), bi(t, e, a));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var n = Lt(), a = sa(n);
      a.tag = 2, t != null && (a.callback = t), t = ca(e, a, n), t !== null && (kt(t, e, n), bi(t, e, n));
    }
  };
  function ah(e, t, n, a, l, u, f) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(a, u, f) : t.prototype && t.prototype.isPureReactComponent ? !fi(n, a) || !fi(l, u) : !0;
  }
  function lh(e, t, n, a) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, a), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, a), t.state !== e && cr.enqueueReplaceState(t, t.state, null);
  }
  function Xa(e, t) {
    var n = t;
    if ("ref" in t) {
      n = {};
      for (var a in t)
        a !== "ref" && (n[a] = t[a]);
    }
    if (e = e.defaultProps) {
      n === t && (n = ae({}, n));
      for (var l in e)
        n[l] === void 0 && (n[l] = e[l]);
    }
    return n;
  }
  function ih(e) {
    _u(e);
  }
  function uh(e) {
    console.error(e);
  }
  function sh(e) {
    _u(e);
  }
  function Qu(e, t) {
    try {
      var n = e.onUncaughtError;
      n(t.value, { componentStack: t.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function ch(e, t, n) {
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
  function rr(e, t, n) {
    return n = sa(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
      Qu(e, t);
    }, n;
  }
  function rh(e) {
    return e = sa(e), e.tag = 3, e;
  }
  function oh(e, t, n, a) {
    var l = n.type.getDerivedStateFromError;
    if (typeof l == "function") {
      var u = a.value;
      e.payload = function() {
        return l(u);
      }, e.callback = function() {
        ch(t, n, a);
      };
    }
    var f = n.stateNode;
    f !== null && typeof f.componentDidCatch == "function" && (e.callback = function() {
      ch(t, n, a), typeof l != "function" && (va === null ? va = /* @__PURE__ */ new Set([this]) : va.add(this));
      var h = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: h !== null ? h : ""
      });
    });
  }
  function Ry(e, t, n, a, l) {
    if (n.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (t = n.alternate, t !== null && Ha(
        t,
        n,
        l,
        !0
      ), n = dt.current, n !== null) {
        switch (n.tag) {
          case 31:
          case 13:
          case 19:
            return pt === null ? ms() : n.alternate === null && Ke === 0 && (Ke = 3), n.flags &= -257, n.flags |= 65536, n.lanes = l, a === Du ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = /* @__PURE__ */ new Set([a]) : t.add(a), Qr(e, a, l)), !1;
          case 22:
            return n.flags |= 65536, a === Du ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = /* @__PURE__ */ new Set([a]) : n.add(a)), Qr(e, a, l)), !1;
        }
        throw Error(r(435, n.tag));
      }
      return Qr(e, a, l), ms(), !1;
    }
    if (ge)
      return t = dt.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = l, a !== Nc && (e = Error(r(422), { cause: a }), mi(Jt(e, n)))) : (a !== Nc && (t = Error(r(423), {
        cause: a
      }), mi(
        Jt(t, n)
      )), e = e.current.alternate, e.flags |= 65536, l &= -l, e.lanes |= l, a = Jt(a, n), l = rr(
        e.stateNode,
        a,
        l
      ), Bc(e, l), Ke !== 4 && (Ke = 2)), !1;
    var u = Error(r(520), { cause: a });
    if (u = Jt(u, n), Di === null ? Di = [u] : Di.push(u), Ke !== 4 && (Ke = 2), t === null) return !0;
    a = Jt(a, n), n = t;
    do {
      switch (n.tag) {
        case 3:
          return n.flags |= 65536, e = l & -l, n.lanes |= e, e = rr(n.stateNode, a, e), Bc(n, e), !1;
        case 1:
          if (t = n.type, u = n.stateNode, (n.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || u !== null && typeof u.componentDidCatch == "function" && (va === null || !va.has(u))))
            return n.flags |= 65536, l &= -l, n.lanes |= l, l = rh(l), oh(
              l,
              e,
              n,
              a
            ), Bc(n, l), !1;
          break;
        case 22:
          if (n.memoizedState !== null)
            return n.flags |= 65536, !1;
      }
      n = n.return;
    } while (n !== null);
    return !1;
  }
  var or = Error(r(461)), tt = !1;
  function it(e, t, n, a) {
    t.child = e === null ? md(t, null, n, a) : La(
      t,
      e.child,
      n,
      a
    );
  }
  function fh(e, t, n, a, l) {
    n = n.render;
    var u = t.ref;
    if ("ref" in a) {
      var f = {};
      for (var h in a)
        h !== "ref" && (f[h] = a[h]);
    } else f = a;
    return Ba(t), a = Xc(
      e,
      t,
      n,
      f,
      u,
      l
    ), h = Qc(), e !== null && !tt ? (Kc(e, t, l), In(e, t, l)) : (ge && h && Ou(t), t.flags |= 1, it(e, t, a, l), t.child);
  }
  function dh(e, t, n, a, l) {
    if (e === null) {
      var u = n.type;
      return typeof u == "function" && !Ec(u) && u.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = u, hh(
        e,
        t,
        u,
        a,
        l
      )) : (e = Au(
        n.type,
        null,
        a,
        t,
        t.mode,
        l
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (u = e.child, !pr(e, l)) {
      var f = u.memoizedProps;
      if (n = n.compare, n = n !== null ? n : fi, n(f, a) && e.ref === t.ref)
        return In(e, t, l);
    }
    return t.flags |= 1, e = jn(u, a), e.ref = t.ref, e.return = t, t.child = e;
  }
  function hh(e, t, n, a, l) {
    if (e !== null) {
      var u = e.memoizedProps;
      if (fi(u, a) && e.ref === t.ref)
        if (tt = !1, t.pendingProps = a = u, pr(e, l))
          (e.flags & 131072) !== 0 && (tt = !0);
        else
          return t.lanes = e.lanes, In(e, t, l);
    }
    return fr(
      e,
      t,
      n,
      a,
      l
    );
  }
  function mh(e, t, n, a) {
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
        return gh(
          e,
          t,
          u,
          n,
          a
        );
      }
      if ((n & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && ku(
          t,
          u !== null ? u.cachePool : null
        ), u !== null ? yd(t, u) : Zc(), pd(t);
      else
        return a = t.lanes = 536870912, gh(
          e,
          t,
          u !== null ? u.baseLanes | n : n,
          n,
          a
        );
    } else
      u !== null ? (ku(t, u.cachePool), yd(t, u), fa(), t.memoizedState = null) : (e !== null && ku(t, null), Zc(), fa());
    return it(e, t, l, n), t.child;
  }
  function Oi(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function gh(e, t, n, a, l) {
    var u = Uc();
    return u = u === null ? null : { parent: Pe._currentValue, pool: u }, t.memoizedState = {
      baseLanes: n,
      cachePool: u
    }, e !== null && ku(t, null), Zc(), pd(t), e !== null && Ha(e, t, a, !0), t.childLanes = l, null;
  }
  function Ku(e, t) {
    return t = Ju(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function vh(e, t, n) {
    return La(t, e.child, null, n), e = Ku(t, t.pendingProps), e.flags |= 2, It(t), t.memoizedState = null, e;
  }
  function Dy(e, t, n) {
    var a = t.pendingProps, l = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (ge) {
        if (a.mode === "hidden")
          return e = Ku(t, a), t.lanes = 536870912, e.memoizedState = { baseLanes: 0, cachePool: null }, Oi(null, e);
        if (Vc(t), (e = Ie) ? (e = Ym(
          e,
          Wt
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: ta !== null ? { id: yn, overflow: pn } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = Pf(e), n.return = t, t.child = n, st = t, Ie = null)) : e = null, e === null) throw aa(t);
        return t.lanes = 536870912, null;
      }
      return Ku(t, a);
    }
    var u = e.memoizedState;
    if (u !== null) {
      var f = u.dehydrated;
      if (Vc(t), l)
        if (t.flags & 256)
          t.flags &= -257, t = vh(
            e,
            t,
            n
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(r(558));
      else if (tt || Ha(e, t, n, !1), l = (n & e.childLanes) !== 0, tt || l) {
        if (ra.current === null) {
          if (a = Be, a !== null && (f = tf(a, n), f !== 0 && f !== u.retryLane))
            throw u.retryLane = f, ja(e, f), kt(a, e, f), or;
          ms();
        }
        t = vh(
          e,
          t,
          n
        );
      } else
        e = u.treeContext, Ie = en(f.nextSibling), st = t, ge = !0, na = null, Wt = !1, e !== null && nd(t, e), t = Ku(t, a), t.flags |= 134221824;
      return t;
    }
    return e = jn(e.child, {
      mode: a.mode,
      children: a.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function Ol(e, t) {
    var n = t.ref;
    if (n === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof n != "function" && typeof n != "object")
        throw Error(r(284));
      (e === null || e.ref !== n) && (t.flags |= 4194816);
    }
  }
  function fr(e, t, n, a, l) {
    return Ba(t), n = Xc(
      e,
      t,
      n,
      a,
      void 0,
      l
    ), a = Qc(), e !== null && !tt ? (Kc(e, t, l), In(e, t, l)) : (ge && a && Ou(t), t.flags |= 1, it(e, t, n, l), t.child);
  }
  function yh(e, t, n, a, l, u) {
    return Ba(t), t.updateQueue = null, n = _d(
      t,
      a,
      n,
      l
    ), bd(e), a = Qc(), e !== null && !tt ? (Kc(e, t, u), In(e, t, u)) : (ge && a && Ou(t), t.flags |= 1, it(e, t, n, u), t.child);
  }
  function ph(e, t, n, a, l) {
    if (Ba(t), t.stateNode === null) {
      var u = vl, f = n.contextType;
      typeof f == "object" && f !== null && (u = ft(f)), u = new n(a, u), t.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, u.updater = cr, t.stateNode = u, u._reactInternals = t, u = t.stateNode, u.props = a, u.state = t.memoizedState, u.refs = {}, wc(t), f = n.contextType, u.context = typeof f == "object" && f !== null ? ft(f) : vl, u.state = t.memoizedState, f = n.getDerivedStateFromProps, typeof f == "function" && (sr(
        t,
        n,
        f,
        a
      ), u.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (f = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), f !== u.state && cr.enqueueReplaceState(u, u.state, null), Si(t, a, u, l), _i(), u.state = t.memoizedState), typeof u.componentDidMount == "function" && (t.flags |= 4194308), a = !0;
    } else if (e === null) {
      u = t.stateNode;
      var h = t.memoizedProps, v = Xa(n, h);
      u.props = v;
      var E = u.context, N = n.contextType;
      f = vl, typeof N == "object" && N !== null && (f = ft(N));
      var D = n.getDerivedStateFromProps;
      N = typeof D == "function" || typeof u.getSnapshotBeforeUpdate == "function", h = t.pendingProps !== h, N || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (h || E !== f) && lh(
        t,
        u,
        a,
        f
      ), ua = !1;
      var T = t.memoizedState;
      u.state = T, Si(t, a, u, l), _i(), E = t.memoizedState, h || T !== E || ua ? (typeof D == "function" && (sr(
        t,
        n,
        D,
        a
      ), E = t.memoizedState), (v = ua || ah(
        t,
        n,
        v,
        a,
        T,
        E,
        f
      )) ? (N || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = a, t.memoizedState = E), u.props = a, u.state = E, u.context = f, a = v) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), a = !1);
    } else {
      u = t.stateNode, Hc(e, t), f = t.memoizedProps, N = Xa(n, f), u.props = N, D = t.pendingProps, T = u.context, E = n.contextType, v = vl, typeof E == "object" && E !== null && (v = ft(E)), h = n.getDerivedStateFromProps, (E = typeof h == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (f !== D || T !== v) && lh(
        t,
        u,
        a,
        v
      ), ua = !1, T = t.memoizedState, u.state = T, Si(t, a, u, l), _i();
      var z = t.memoizedState;
      f !== D || T !== z || ua || e !== null && e.dependencies !== null && Nu(e.dependencies) ? (typeof h == "function" && (sr(
        t,
        n,
        h,
        a
      ), z = t.memoizedState), (N = ua || ah(
        t,
        n,
        N,
        a,
        T,
        z,
        v
      ) || e !== null && e.dependencies !== null && Nu(e.dependencies)) ? (E || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(a, z, v), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(
        a,
        z,
        v
      )), typeof u.componentDidUpdate == "function" && (t.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || f === e.memoizedProps && T === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || f === e.memoizedProps && T === e.memoizedState || (t.flags |= 1024), t.memoizedProps = a, t.memoizedState = z), u.props = a, u.state = z, u.context = v, a = N) : (typeof u.componentDidUpdate != "function" || f === e.memoizedProps && T === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || f === e.memoizedProps && T === e.memoizedState || (t.flags |= 1024), a = !1);
    }
    return u = a, Ol(e, t), a = (t.flags & 128) !== 0, u || a ? (u = t.stateNode, n = a && typeof n.getDerivedStateFromError != "function" ? null : u.render(), t.flags |= 1, e !== null && a ? (t.child = La(
      t,
      e.child,
      null,
      l
    ), t.child = La(
      t,
      null,
      n,
      l
    )) : it(e, t, n, l), t.memoizedState = u.state, e = t.child) : e = In(
      e,
      t,
      l
    ), e;
  }
  function bh(e, t, n, a) {
    return qa(), t.flags |= 256, it(e, t, n, a), t.child;
  }
  var dr = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function hr(e) {
    return { baseLanes: e, cachePool: cd() };
  }
  function mr(e, t, n) {
    return e = e !== null ? e.childLanes & ~n : 0, t && (e |= Vt), e;
  }
  function _h(e, t, n) {
    var a = t.pendingProps, l = !1, u = (t.flags & 128) !== 0, f;
    if ((f = u) || (f = e !== null && e.memoizedState === null ? !1 : (ht.current & 2) !== 0), f && (l = !0, t.flags &= -129), f = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (ge) {
        if (l ? oa(t) : fa(), (e = Ie) ? (e = Ym(
          e,
          Wt
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: ta !== null ? { id: yn, overflow: pn } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = Pf(e), n.return = t, t.child = n, st = t, Ie = null)) : e = null, e === null) throw aa(t);
        return mo(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return u = a.children, a = a.fallback, l ? (fa(), l = t.mode, u = Ju(
        { mode: "hidden", children: u },
        l
      ), a = Ua(
        a,
        l,
        n,
        null
      ), u.return = t, a.return = t, u.sibling = a, t.child = u, a = t.child, a.memoizedState = hr(n), a.childLanes = mr(
        e,
        f,
        n
      ), t.memoizedState = dr, Oi(null, a)) : (oa(t), gr(t, u));
    }
    var h = e.memoizedState;
    if (h !== null) {
      var v = h.dehydrated;
      if (v !== null)
        return jy(
          e,
          t,
          u,
          f,
          a,
          v,
          h,
          n
        );
    }
    return l ? (fa(), l = a.fallback, u = t.mode, h = e.child, v = h.sibling, a = jn(h, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = h.subtreeFlags & 1206910976, v !== null ? l = jn(v, l) : (l = Ua(
      l,
      u,
      n,
      null
    ), l.flags |= 2), l.return = t, a.return = t, a.sibling = l, t.child = a, Oi(null, a), a = t.child, l = e.child.memoizedState, l === null ? l = hr(n) : (u = l.cachePool, u !== null ? (h = Pe._currentValue, u = u.parent !== h ? { parent: h, pool: h } : u) : u = cd(), l = {
      baseLanes: l.baseLanes | n,
      cachePool: u
    }), a.memoizedState = l, a.childLanes = mr(
      e,
      f,
      n
    ), t.memoizedState = dr, Oi(e.child, a)) : (oa(t), n = e.child, e = n.sibling, n = jn(n, {
      mode: "visible",
      children: a.children
    }), n.return = t, n.sibling = null, e !== null && (f = t.deletions, f === null ? (t.deletions = [e], t.flags |= 16) : f.push(e)), t.child = n, t.memoizedState = null, n);
  }
  function gr(e, t) {
    return t = Ju(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function Ju(e, t) {
    return e = Mt(22, e, null, t), e.lanes = 0, e;
  }
  function $u(e, t, n) {
    return La(t, e.child, null, n), e = gr(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function jy(e, t, n, a, l, u, f, h) {
    if (n)
      return t.flags & 256 ? (oa(t), t.flags &= -257, $u(
        e,
        t,
        h
      )) : t.memoizedState !== null ? (fa(), t.child = e.child, t.flags |= 128, null) : (fa(), u = l.fallback, f = t.mode, l = Ju(
        { mode: "visible", children: l.children },
        f
      ), u = Ua(
        u,
        f,
        h,
        null
      ), u.flags |= 2, l.return = t, u.return = t, l.sibling = u, t.child = l, La(t, e.child, null, h), l = t.child, l.memoizedState = hr(h), l.childLanes = mr(
        e,
        a,
        h
      ), t.memoizedState = dr, Oi(null, l));
    if (oa(t), mo(u)) {
      if (a = u.nextSibling && u.nextSibling.dataset, a) var v = a.dgst;
      return a = v, a !== "" && (l = Error(r(419)), l.stack = "", l.digest = a, mi({ value: l, source: null, stack: null })), $u(
        e,
        t,
        h
      );
    }
    if (tt || Ha(e, t, h, !1), a = (h & e.childLanes) !== 0, tt || a) {
      if (ra.current !== null)
        return $u(
          e,
          t,
          h
        );
      if (a = Be, a !== null && (l = tf(
        a,
        h
      ), l !== 0 && l !== f.retryLane))
        throw f.retryLane = l, ja(e, l), kt(a, e, l), or;
      return ho(u) || ms(), $u(
        e,
        t,
        h
      );
    }
    return ho(u) ? (t.flags |= 192, t.child = e.child, null) : (e = f.treeContext, Ie = en(u.nextSibling), st = t, ge = !0, na = null, Wt = !1, e !== null && nd(t, e), t = gr(
      t,
      l.children
    ), t.flags |= 134221824, t);
  }
  function Sh(e, t, n) {
    e.lanes |= t;
    var a = e.alternate;
    a !== null && (a.lanes |= t), zu(e.return, t, n);
  }
  function Th(e) {
    for (var t = null; e !== null; ) {
      var n = e.alternate;
      n !== null && wu(n) === null && (t = e), e = e.sibling;
    }
    return t;
  }
  function Fu(e, t, n, a, l, u) {
    var f = e.memoizedState;
    f === null ? e.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: n,
      tailMode: l,
      treeForkCount: u
    } : (f.isBackwards = t, f.rendering = null, f.renderingStartTime = 0, f.last = a, f.tail = n, f.tailMode = l, f.treeForkCount = u);
  }
  function vr(e) {
    var t = e.child;
    for (e.child = null; t !== null; ) {
      var n = t.sibling;
      t.sibling = e.child, e.child = t, t = n;
    }
  }
  function yr(e, t, n) {
    var a = t.pendingProps, l = a.revealOrder, u = a.tail;
    a = a.children;
    var f = ht.current;
    if (t.flags & 128)
      return Ti(t, f), null;
    var h = (f & 2) !== 0;
    if (h ? (f = f & 1 | 2, t.flags |= 128) : f &= 1, Ti(t, f), l === "backwards" && e !== null ? (vr(e), it(e, t, a, n), vr(e)) : it(e, t, a, n), a = ge ? hi : 0, !h && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && Sh(e, n, t);
        else if (e.tag === 19)
          Sh(e, n, t);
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
        n = Th(t.child), n === null ? (l = t.child, t.child = null) : (l = n.sibling, n.sibling = null, vr(t)), Fu(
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
          if (e = l.alternate, e !== null && wu(e) === null) {
            t.child = l;
            break;
          }
          e = l.sibling, l.sibling = n, n = l, l = e;
        }
        Fu(
          t,
          !0,
          n,
          null,
          u,
          a
        );
        break;
      case "together":
        Fu(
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
        n = Th(t.child), n === null ? (l = t.child, t.child = null) : (l = n.sibling, n.sibling = null), Fu(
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
  function xh(e, t, n) {
    var a = t.pendingProps;
    return la(t, t.type, a.value), it(e, t, a.children, n), t.child;
  }
  function In(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), ga |= t.lanes, (n & t.childLanes) === 0)
      if (e !== null) {
        if (Ha(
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
      for (e = t.child, n = jn(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; )
        e = e.sibling, n = n.sibling = jn(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function pr(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && Nu(e)));
  }
  function Uy(e, t, n) {
    switch (t.tag) {
      case 3:
        za(t, t.stateNode.containerInfo), la(t, Pe, e.memoizedState.cache), qa();
        break;
      case 27:
      case 5:
        Gs(t);
        break;
      case 4:
        za(t, t.stateNode.containerInfo);
        break;
      case 10:
        la(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, Vc(t), null;
        break;
      case 13:
        var a = t.memoizedState;
        if (a !== null) {
          if (a.dehydrated !== null)
            return oa(t), t.flags |= 128, null;
          a = Ha(
            e,
            t,
            n,
            !1
          );
          var l = t.child.childLanes;
          return a || (n & l) !== 0 ? _h(e, t, n) : (oa(t), e = In(
            e,
            t,
            n
          ), e !== null ? e.sibling : null);
        }
        oa(t);
        break;
      case 19:
        if (t.flags & 128)
          return yr(
            e,
            t,
            n
          );
        if (l = (e.flags & 128) !== 0, a = (n & t.childLanes) !== 0, a || (Ha(
          e,
          t,
          n,
          !1
        ), a = (n & t.childLanes) !== 0), l) {
          if (a)
            return yr(
              e,
              t,
              n
            );
          t.flags |= 128;
        }
        if (l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), Ti(t, ht.current), a) break;
        return null;
      case 22:
        return t.lanes = 0, mh(
          e,
          t,
          n,
          t.pendingProps
        );
      case 24:
        la(t, Pe, e.memoizedState.cache);
    }
    return In(e, t, n);
  }
  function Ah(e, t, n) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        tt = !0;
      else {
        if (!pr(e, n) && (t.flags & 128) === 0)
          return tt = !1, Uy(
            e,
            t,
            n
          );
        tt = (e.flags & 131072) !== 0;
      }
    else
      tt = !1, ge && (t.flags & 1048576) !== 0 && td(t, hi, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var a = t.pendingProps;
          if (e = Ya(t.elementType), t.type = e, typeof e == "function")
            Ec(e) ? (a = Xa(e, a), t.tag = 1, t = ph(
              null,
              t,
              e,
              a,
              n
            )) : (t.tag = 0, t = fr(
              null,
              t,
              e,
              a,
              n
            ));
          else {
            if (e != null) {
              var l = e.$$typeof;
              if (l === O) {
                t.tag = 11, t = fh(
                  null,
                  t,
                  e,
                  a,
                  n
                );
                break e;
              } else if (l === me) {
                t.tag = 14, t = dh(
                  null,
                  t,
                  e,
                  a,
                  n
                );
                break e;
              } else if (l === ke) {
                t.tag = 10, t.type = e, t = xh(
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
        return fr(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 1:
        return a = t.type, l = Xa(
          a,
          t.pendingProps
        ), ph(
          e,
          t,
          a,
          l,
          n
        );
      case 3:
        e: {
          if (za(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(r(387));
          a = t.pendingProps;
          var u = t.memoizedState;
          l = u.element, Hc(e, t), Si(t, a, null, n);
          var f = t.memoizedState;
          if (a = f.cache, la(t, Pe, a), a !== u.cache && Rc(
            t,
            [Pe],
            n,
            !0
          ), _i(), a = f.element, u.isDehydrated)
            if (u = {
              element: a,
              isDehydrated: !1,
              cache: f.cache
            }, t.updateQueue.baseState = u, t.memoizedState = u, t.flags & 256) {
              t = bh(
                e,
                t,
                a,
                n
              );
              break e;
            } else if (a !== l) {
              l = Jt(
                Error(r(424)),
                t
              ), mi(l), t = bh(
                e,
                t,
                a,
                n
              );
              break e;
            } else
              for (e = t.stateNode.containerInfo, e.nodeType === 9 ? e = e.body : e = e.nodeName === "HTML" ? e.ownerDocument.body : e, Ie = en(e.firstChild), st = t, ge = !0, na = null, Wt = !0, n = md(
                t,
                null,
                a,
                n
              ), t.child = n; n; )
                n.flags = n.flags & -3 | 134221824, n = n.sibling;
          else {
            if (qa(), a === l) {
              t = In(
                e,
                t,
                n
              );
              break e;
            }
            it(e, t, a, n);
          }
          t = t.child;
        }
        return t;
      case 26:
        return Ol(e, t), e === null ? (n = Jm(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = n : ge || (t.stateNode = zm(
          t.type,
          t.pendingProps,
          sn.current,
          t
        )) : t.memoizedState = Jm(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return Gs(t), e === null && ge && (a = t.stateNode = Gm(
          t.type,
          t.pendingProps,
          sn.current
        ), st = t, Wt = !0, l = Ie, ba(t.type) ? (go = l, Ie = en(a.firstChild)) : Ie = l), it(
          e,
          t,
          t.pendingProps.children,
          n
        ), Ol(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && ge && ((l = a = Ie) && (a = N0(
          a,
          t.type,
          t.pendingProps,
          Wt
        ), a !== null ? (t.stateNode = a, st = t, Ie = en(a.firstChild), Wt = !1, l = !0) : l = !1), l || aa(t)), Gs(t), l = t.type, u = t.pendingProps, f = e !== null ? e.memoizedProps : null, a = u.children, io(l, u) ? a = null : f !== null && io(l, f) && (t.flags |= 32), t.memoizedState !== null && (l = Xc(
          e,
          t,
          Ay,
          null,
          null,
          n
        ), Ll._currentValue = l), Ol(e, t), it(e, t, a, n), t.child;
      case 6:
        return e === null && ge && ((e = n = Ie) && (n = C0(
          n,
          t.pendingProps,
          Wt
        ), n !== null ? (t.stateNode = n, st = t, Ie = null, e = !0) : e = !1), e || aa(t)), null;
      case 13:
        return _h(e, t, n);
      case 4:
        return za(
          t,
          t.stateNode.containerInfo
        ), a = t.pendingProps, e === null ? t.child = La(
          t,
          null,
          a,
          n
        ) : it(e, t, a, n), t.child;
      case 11:
        return fh(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 7:
        return a = t.pendingProps, Ol(e, t), it(e, t, a, n), t.child;
      case 8:
        return it(
          e,
          t,
          t.pendingProps.children,
          n
        ), t.child;
      case 12:
        return it(
          e,
          t,
          t.pendingProps.children,
          n
        ), t.child;
      case 10:
        return xh(e, t, n);
      case 9:
        return l = t.type._context, a = t.pendingProps.children, Ba(t), l = ft(l), a = a(l), t.flags |= 1, it(e, t, a, n), t.child;
      case 14:
        return dh(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 15:
        return hh(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 19:
        return yr(e, t, n);
      case 31:
        return Dy(e, t, n);
      case 22:
        return mh(
          e,
          t,
          n,
          t.pendingProps
        );
      case 24:
        return Ba(t), a = ft(Pe), e === null ? (l = Uc(), l === null && (l = Be, u = Dc(), l.pooledCache = u, u.refCount++, u !== null && (l.pooledCacheLanes |= n), l = u), t.memoizedState = { parent: a, cache: l }, wc(t), la(t, Pe, l)) : ((e.lanes & n) !== 0 && (Hc(e, t), Si(t, null, null, n), _i()), l = e.memoizedState, u = t.memoizedState, l.parent !== a ? (l = { parent: a, cache: a }, t.memoizedState = l, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = l), la(t, Pe, a)) : (a = u.cache, la(t, Pe, a), a !== l.cache && Rc(
          t,
          [Pe],
          n,
          !0
        ))), it(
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
        }), a = t.pendingProps, a.name != null && a.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : ge && Ou(t), e !== null && e.memoizedProps.name !== a.name ? t.flags |= 4194816 : Ol(e, t), it(e, t, a.children, n), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(r(156, t.tag));
  }
  function Zn(e) {
    e.flags |= 4;
  }
  function br(e, t, n, a, l) {
    var u;
    if ((u = (e.mode & 32) !== 0) && (u = n === null ? Pm(t, a) : Pm(t, a) && (a.src !== n.src || a.srcSet !== n.srcSet)), u) {
      if (e.flags |= 16777216, (l & 335544128) === l)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (im()) e.flags |= 8192;
        else
          throw Va = Du, qc;
    } else e.flags &= -16777217;
  }
  function Eh(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !eg(t))
      if (im()) e.flags |= 8192;
      else
        throw Va = Du, qc;
  }
  function Wu(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? Wo() : 536870912, e.lanes |= t, kl |= t);
  }
  function Mi(e, t) {
    if (!ge)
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
  function Ze(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, n = 0, a = 0;
    if (t)
      for (var l = e.child; l !== null; )
        n |= l.lanes | l.childLanes, a |= l.subtreeFlags & 1206910976, a |= l.flags & 1206910976, l.return = e, l = l.sibling;
    else
      for (l = e.child; l !== null; )
        n |= l.lanes | l.childLanes, a |= l.subtreeFlags, a |= l.flags, l.return = e, l = l.sibling;
    return e.subtreeFlags |= a, e.childLanes = n, t;
  }
  function qy(e, t, n) {
    var a = t.pendingProps;
    switch (zc(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Ze(t), null;
      case 1:
        return Ze(t), null;
      case 3:
        return n = t.stateNode, a = null, e !== null && (a = e.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), wn(Pe), al(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (bl(t) ? Zn(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Cc())), Ze(t), null;
      case 26:
        var l = t.type, u = t.memoizedState;
        return e === null ? (Zn(t), u !== null ? (Ze(t), Eh(t, u)) : (Ze(t), br(
          t,
          l,
          null,
          a,
          n
        ))) : u ? u !== e.memoizedState ? (Zn(t), Ze(t), Eh(t, u)) : (Ze(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== a && Zn(t), Ze(t), br(
          t,
          l,
          e,
          a,
          n
        )), null;
      case 27:
        if (au(t), n = sn.current, l = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && Zn(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(r(166));
            return Ze(t), t.subtreeFlags &= -33554433, null;
          }
          e = yt.current, bl(t) ? ad(t) : (e = Gm(l, a, n), t.stateNode = e, Zn(t));
        }
        return Ze(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (au(t), l = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && Zn(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(r(166));
            return Ze(t), t.subtreeFlags &= -33554433, null;
          }
          if (u = yt.current, bl(t))
            ad(t);
          else {
            var f = Hi(
              sn.current
            );
            switch (u) {
              case 1:
                u = f.createElementNS(
                  "http://www.w3.org/2000/svg",
                  l
                );
                break;
              case 2:
                u = f.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  l
                );
                break;
              default:
                switch (l) {
                  case "svg":
                    u = f.createElementNS(
                      "http://www.w3.org/2000/svg",
                      l
                    );
                    break;
                  case "math":
                    u = f.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      l
                    );
                    break;
                  case "script":
                    u = f.createElement("div"), u.innerHTML = "<script><\\/script>", u = u.removeChild(
                      u.firstChild
                    );
                    break;
                  case "select":
                    u = typeof a.is == "string" ? f.createElement("select", {
                      is: a.is
                    }) : f.createElement("select"), a.multiple ? u.multiple = !0 : a.size && (u.size = a.size);
                    break;
                  default:
                    u = typeof a.is == "string" ? f.createElement(l, { is: a.is }) : f.createElement(l);
                }
            }
            u[ot] = t, u[Ot] = a;
            e: for (f = t.child; f !== null; ) {
              if (f.tag === 5 || f.tag === 6)
                u.appendChild(f.stateNode);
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
            t.stateNode = u;
            e: switch (gt(u, l, a), l) {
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
            a && Zn(t);
          }
        }
        return Ze(t), t.subtreeFlags &= -33554433, br(
          t,
          t.type,
          e === null ? null : e.memoizedProps,
          t.pendingProps,
          n
        ), null;
      case 6:
        if (e && t.stateNode != null)
          e.memoizedProps !== a && Zn(t);
        else {
          if (typeof a != "string" && t.stateNode === null)
            throw Error(r(166));
          if (e = sn.current, bl(t)) {
            if (e = t.stateNode, n = t.memoizedProps, a = null, l = st, l !== null)
              switch (l.tag) {
                case 27:
                case 5:
                  a = l.memoizedProps;
              }
            e[ot] = t, e = !!(e.nodeValue === n || a !== null && a.suppressHydrationWarning === !0 || Am(e.nodeValue, n)), e || aa(t, !0);
          } else
            e = Hi(e).createTextNode(
              a
            ), e[ot] = t, t.stateNode = e;
        }
        return Ze(t), null;
      case 31:
        if (n = t.memoizedState, e === null || e.memoizedState !== null) {
          if (a = bl(t), n !== null) {
            if (e === null) {
              if (!a) throw Error(r(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(557));
              e[ot] = t;
            } else
              qa(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Ze(t), e = !1;
          } else
            n = Cc(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
          if (!e)
            return t.flags & 256 ? (It(t), t) : (It(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(r(558));
        }
        return Ze(t), null;
      case 13:
        if (a = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (l = bl(t), a !== null && a.dehydrated !== null) {
            if (e === null) {
              if (!l) throw Error(r(318));
              if (l = t.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(r(317));
              l[ot] = t;
            } else
              qa(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Ze(t), l = !1;
          } else
            l = Cc(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = l), l = !0;
          if (!l)
            return t.flags & 256 ? (It(t), t) : (It(t), null);
        }
        return It(t), (t.flags & 128) !== 0 ? (t.lanes = n, t) : (n = a !== null, e = e !== null && e.memoizedState !== null, n && (a = t.child, l = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (l = a.alternate.memoizedState.cachePool.pool), u = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (u = a.memoizedState.cachePool.pool), u !== l && (a.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), Wu(t, t.updateQueue), Ze(t), null);
      case 4:
        return al(), e === null && eo(t.stateNode.containerInfo), t.flags |= 67108864, Ze(t), null;
      case 10:
        return wn(t.type), Ze(t), null;
      case 19:
        if (Lc(t), a = t.memoizedState, a === null) return Ze(t), null;
        if (l = (t.flags & 128) !== 0, u = a.rendering, u === null)
          if (l) Mi(a, !1);
          else {
            if (Ke !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (u = wu(e), u !== null) {
                  for (t.flags |= 128, Mi(a, !1), e = u.updateQueue, t.updateQueue = e, Wu(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null; )
                    Wf(n, e), n = n.sibling;
                  return Ti(
                    t,
                    ht.current & 1 | 2
                  ), ge && Un(t, a.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            a.tail !== null && Ut() > os && (t.flags |= 128, l = !0, Mi(a, !1), t.lanes = 4194304);
          }
        else {
          if (!l)
            if (e = wu(u), e !== null) {
              if (t.flags |= 128, l = !0, e = e.updateQueue, t.updateQueue = e, Wu(t, e), Mi(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !u.alternate && !ge)
                return Ze(t), null;
            } else
              2 * Ut() - a.renderingStartTime > os && n !== 536870912 && (t.flags |= 128, l = !0, Mi(a, !1), t.lanes = 4194304);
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
          return a.rendering = e, a.tail = e.sibling, a.renderingStartTime = Ut(), e.sibling = null, u = ht.current, u = l ? u & 1 | 2 : u & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !n || ge ? Ti(t, u) : (n = u, De(dt, t), De(ht, n), pt === null && (pt = t)), ge && Un(t, a.treeForkCount), e;
        }
        return Ze(t), null;
      case 22:
      case 23:
        return It(t), Yc(), a = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== a && (t.flags |= 8192) : a && (t.flags |= 8192), a ? (n & 536870912) !== 0 && (t.flags & 128) === 0 && (Ze(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Ze(t), n = t.updateQueue, n !== null && Wu(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), a = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), a !== n && (t.flags |= 2048), e !== null && $e(Za), null;
      case 24:
        return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), wn(Pe), Ze(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, Ze(t), null;
    }
    throw Error(r(156, t.tag));
  }
  function wy(e, t) {
    switch (zc(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return wn(Pe), al(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return au(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (It(t), t.alternate === null)
            throw Error(r(340));
          qa();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (It(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(r(340));
          qa();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return Lc(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
      case 4:
        return al(), null;
      case 10:
        return wn(t.type), null;
      case 22:
      case 23:
        return It(t), Yc(), e !== null && $e(Za), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return wn(Pe), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Oh(e, t) {
    switch (zc(t), t.tag) {
      case 3:
        wn(Pe), al();
        break;
      case 26:
      case 27:
      case 5:
        au(t);
        break;
      case 4:
        al();
        break;
      case 31:
        t.memoizedState !== null && It(t);
        break;
      case 13:
        It(t);
        break;
      case 19:
        Lc(t);
        break;
      case 10:
        wn(t.type);
        break;
      case 22:
      case 23:
        It(t), Yc(), e !== null && $e(Za);
        break;
      case 24:
        wn(Pe);
    }
  }
  function zi(e, t) {
    try {
      var n = t.updateQueue, a = n !== null ? n.lastEffect : null;
      if (a !== null) {
        var l = a.next;
        n = l;
        do {
          if ((n.tag & e) === e) {
            a = void 0;
            var u = n.create, f = n.inst;
            a = u(), f.destroy = a;
          }
          n = n.next;
        } while (n !== l);
      }
    } catch (h) {
      Ue(t, t.return, h);
    }
  }
  function da(e, t, n) {
    try {
      var a = t.updateQueue, l = a !== null ? a.lastEffect : null;
      if (l !== null) {
        var u = l.next;
        a = u;
        do {
          if ((a.tag & e) === e) {
            var f = a.inst, h = f.destroy;
            if (h !== void 0) {
              f.destroy = void 0, l = t;
              var v = n, E = h;
              try {
                E();
              } catch (N) {
                Ue(
                  l,
                  v,
                  N
                );
              }
            }
          }
          a = a.next;
        } while (a !== u);
      }
    } catch (N) {
      Ue(t, t.return, N);
    }
  }
  function Mh(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var n = e.stateNode;
      try {
        vd(t, n);
      } catch (a) {
        Ue(e, e.return, a);
      }
    }
  }
  function zh(e, t, n) {
    n.props = Xa(
      e.type,
      e.memoizedProps
    ), n.state = e.memoizedState;
    try {
      n.componentWillUnmount();
    } catch (a) {
      Ue(e, t, a);
    }
  }
  function bn(e, t) {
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
            var l = e.stateNode, u = Rn(e.memoizedProps, l);
            (l.ref === null || l.ref.name !== u) && (l.ref = Um(u)), a = l.ref;
            break;
          case 7:
            if (e.stateNode === null) {
              var f = new Gt(e);
              p(
                e.child,
                !1,
                M0,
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
      Ue(e, t, h);
    }
  }
  function mt(e, t) {
    var n = e.ref, a = e.refCleanup;
    if (n !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (l) {
          Ue(e, t, l);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof n == "function")
        try {
          n(null);
        } catch (l) {
          Ue(e, t, l);
        }
      else n.current = null;
  }
  function Pu(e, t) {
    if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null)
      for (var n = 0; n < t.length; n++)
        Zm(
          e.stateNode,
          t[n]
        );
  }
  function Nh(e) {
    for (var t = e.return; t !== null && (Sr(t) && Zm(e.stateNode, t.stateNode), !_r(t)); )
      t = t.return;
  }
  function Ni(e) {
    for (var t = e.return; t !== null && (Sr(t) && z0(e.stateNode, t.stateNode), !_r(t)); )
      t = t.return;
  }
  function _r(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 27;
  }
  function Sr(e) {
    return e && e.tag === 7 && e.stateNode !== null;
  }
  function Tr(e) {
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
      Ue(e, e.return, l);
    }
  }
  function xr(e, t, n) {
    try {
      var a = e.stateNode;
      r0(a, e.type, n, t), a[Ot] = t;
    } catch (l) {
      Ue(e, e.return, l);
    }
  }
  function Ch(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && ba(e.type) || e.tag === 4;
  }
  function Ar(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || Ch(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && ba(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function Er(e, t, n, a) {
    var l = e.tag;
    if (l === 5 || l === 6)
      l = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(l, t) : (t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, t.appendChild(l), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = vn)), Pu(e, a), ze = !0;
    else if (l !== 4 && (l === 27 && (Pu(e, a), a = null, ba(e.type) && (n = e.stateNode, t = null)), e = e.child, e !== null))
      for (Er(
        e,
        t,
        n,
        a
      ), e = e.sibling; e !== null; )
        Er(
          e,
          t,
          n,
          a
        ), e = e.sibling;
  }
  function es(e, t, n, a) {
    var l = e.tag;
    if (l === 5 || l === 6)
      l = e.stateNode, t ? n.insertBefore(l, t) : n.appendChild(l), Pu(e, a), ze = !0;
    else if (l !== 4 && (l === 27 && (Pu(e, a), a = null, ba(e.type) && (n = e.stateNode)), e = e.child, e !== null))
      for (es(
        e,
        t,
        n,
        a
      ), e = e.sibling; e !== null; )
        es(
          e,
          t,
          n,
          a
        ), e = e.sibling;
  }
  function kh(e) {
    var t = e.stateNode, n = e.memoizedProps;
    try {
      for (var a = e.type, l = t.attributes; l.length; )
        t.removeAttributeNode(l[0]);
      gt(t, a, n), t[ot] = e, t[Ot] = n;
    } catch (u) {
      Ue(e, e.return, u);
    }
  }
  var ts = !1, Zt = null;
  function Rh(e) {
    (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) && (ts = !0);
  }
  var _n = null;
  function Dh() {
    var e = _n;
    return _n = null, e;
  }
  var zt = 0;
  function Ml(e, t, n, a, l) {
    return zt = 0, jh(
      e.child,
      t,
      n,
      a,
      l
    );
  }
  function jh(e, t, n, a, l) {
    for (var u = !1; e !== null; ) {
      if (e.tag === 5) {
        var f = e.stateNode;
        if (a !== null) {
          var h = co(f);
          a.push(h), h.view && (u = !0);
        } else
          u || co(f).view && (u = !0);
        ts = !0, Dm(
          f,
          zt === 0 ? t : t + "_" + zt,
          n
        ), zt++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && l || jh(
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
  function Sn(e, t) {
    for (; e !== null; )
      e.tag === 5 ? jm(e.stateNode, e.memoizedProps) : (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && t || Sn(
        e.child,
        t
      )), e = e.sibling;
  }
  function ns(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if ((e.tag !== 22 || e.memoizedState === null) && (ns(e), e.tag === 30 && (e.flags & 18874368) !== 0 && e.stateNode.paired)) {
          var t = e.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(r(544));
          var n = t.name;
          t = Dn(t.default, t.share), t !== "none" && (Ml(
            e,
            n,
            t,
            null,
            !1
          ) || Sn(e.child, !1));
        }
        e = e.sibling;
      }
  }
  function Or(e, t) {
    if (e.tag === 30) {
      var n = e.stateNode, a = e.memoizedProps, l = Rn(a, n), u = Dn(
        a.default,
        n.paired ? a.share : a.enter
      );
      u !== "none" ? Ml(e, l, u, null, !1) ? (ns(e), n.paired || t || Ul(e, a.onEnter)) : Sn(e.child, !1) : ns(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Or(e, t), e = e.sibling;
    else ns(e);
  }
  function Mr(e) {
    if (Zt !== null && Zt.size !== 0) {
      var t = Zt;
      if ((e.subtreeFlags & 18874368) !== 0)
        for (e = e.child; e !== null; ) {
          if (e.tag !== 22 || e.memoizedState === null) {
            if (e.tag === 30 && (e.flags & 18874368) !== 0) {
              var n = e.memoizedProps, a = n.name;
              if (a != null && a !== "auto") {
                var l = t.get(a);
                if (l !== void 0) {
                  var u = Dn(
                    n.default,
                    n.share
                  );
                  if (u !== "none" && (Ml(
                    e,
                    a,
                    u,
                    null,
                    !1
                  ) ? (u = e.stateNode, l.paired = u, u.paired = l, Ul(e, n.onShare)) : Sn(e.child, !1)), t.delete(a), t.size === 0) break;
                }
              }
            }
            Mr(e);
          }
          e = e.sibling;
        }
    }
  }
  function zr(e) {
    if (e.tag === 30) {
      var t = e.memoizedProps, n = Rn(t, e.stateNode), a = Zt !== null ? Zt.get(n) : void 0, l = Dn(
        t.default,
        a !== void 0 ? t.share : t.exit
      );
      l !== "none" && (Ml(e, n, l, null, !1) ? a !== void 0 ? (l = e.stateNode, a.paired = l, l.paired = a, Zt.delete(n), Ul(e, t.onShare)) : Ul(e, t.onExit) : Sn(e.child, !1)), Zt !== null && Mr(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        zr(e), e = e.sibling;
    else
      Zt !== null && Mr(e);
  }
  function Uh(e) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var t = e.memoizedProps, n = Rn(t, e.stateNode);
        t = Dn(t.default, t.update), e.flags &= -5, t !== "none" && Ml(
          e,
          n,
          t,
          e.memoizedState = [],
          !1
        );
      } else
        (e.subtreeFlags & 33554432) !== 0 && Uh(e);
      e = e.sibling;
    }
  }
  function Nr(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if (e.tag !== 22 || e.memoizedState === null) {
          if (e.tag === 30 && (e.flags & 18874368) !== 0) {
            var t = e.stateNode;
            t.paired !== null && (t.paired = null, Sn(e.child, !1));
          }
          Nr(e);
        }
        e = e.sibling;
      }
  }
  function as(e) {
    if (e.tag === 30)
      e.stateNode.paired = null, Sn(e.child, !1), Nr(e);
    else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        as(e), e = e.sibling;
    else Nr(e);
  }
  function qh(e) {
    for (e = e.child; e !== null; )
      e.tag === 30 ? Sn(e.child, !1) : (e.subtreeFlags & 33554432) !== 0 && qh(e), e = e.sibling;
  }
  function Cr(e, t, n, a, l, u, f) {
    for (var h = !1; t !== null; ) {
      if (t.tag === 5) {
        var v = t.stateNode;
        if (u !== null && zt < u.length) {
          var E = u[zt], N = co(v);
          (E.view || N.view) && (h = !0);
          var D;
          if (D = (e.flags & 4) === 0)
            if (N.clip) D = !0;
            else {
              D = E.rect;
              var T = N.rect;
              D = D.y !== T.y || D.x !== T.x || D.height !== T.height || D.width !== T.width;
            }
          D && (e.flags |= 4), N.abs ? N = !E.abs : (E = E.rect, N = N.rect, N = E.height !== N.height || E.width !== N.width), N && (e.flags |= 32);
        } else e.flags |= 32;
        (e.flags & 4) !== 0 && Dm(
          v,
          zt === 0 ? n : n + "_" + zt,
          l
        ), h && (e.flags & 4) !== 0 || (_n === null && (_n = []), _n.push(
          v,
          zt === 0 ? a : a + "_" + zt,
          t.memoizedProps
        )), zt++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && f ? e.flags |= t.flags & 32 : Cr(
        e,
        t.child,
        n,
        a,
        l,
        u,
        f
      ) && (h = !0));
      t = t.sibling;
    }
    return h;
  }
  function wh(e, t) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var n = e.memoizedProps, a = e.stateNode, l = Rn(n, a), u = Dn(n.default, n.update), f;
        f = e.memoizedState, e.memoizedState = null, a = e;
        var h = e.child;
        zt = 0, l = Cr(
          a,
          h,
          l,
          l,
          u,
          f,
          !1
        ), (e.flags & 4) !== 0 && l && Ul(e, n.onUpdate);
      } else
        (e.subtreeFlags & 33554432) !== 0 && wh(e);
      e = e.sibling;
    }
  }
  var ct = !1, Re = !1, Tn = !1, kr = !1, Hh = typeof WeakSet == "function" ? WeakSet : Set, rt = null, xn = !1, Ci = !1, ls = !1, Rr = !1;
  function Hy(e, t, n) {
    if (e = e.containerInfo, ao = Gl, e = Yf(e), pc(e)) {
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
            var u = l.anchorOffset, f = l.focusNode;
            l = l.focusOffset;
            try {
              a.nodeType, f.nodeType;
            } catch {
              a = null;
              break e;
            }
            var h = 0, v = -1, E = -1, N = 0, D = 0, T = e, z = null;
            t: for (; ; ) {
              for (var Y; T !== a || u !== 0 && T.nodeType !== 3 || (v = h + u), T !== f || l !== 0 && T.nodeType !== 3 || (E = h + l), T.nodeType === 3 && (h += T.nodeValue.length), (Y = T.firstChild) !== null; )
                z = T, T = Y;
              for (; ; ) {
                if (T === e) break t;
                if (z === a && ++N === u && (v = h), z === f && ++D === l && (E = h), (Y = T.nextSibling) !== null) break;
                T = z, z = T.parentNode;
              }
              T = Y;
            }
            a = v === -1 || E === -1 ? null : { start: v, end: E };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (lo = { focusedElem: e, selectionRange: a }, Gl = !1, n = (n & 335544064) === n, rt = t, t = n ? 9270 : 1024; rt !== null; ) {
      if (e = rt, n && (a = e.deletions, a !== null))
        for (u = 0; u < a.length; u++)
          n && zr(a[u]);
      if (e.alternate === null && (e.flags & 2) !== 0)
        n && Rh(e), is(n);
      else {
        if (e.tag === 22) {
          if (a = e.alternate, e.memoizedState !== null) {
            a !== null && a.memoizedState === null && n && zr(a), is(n);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            n && Rh(e), is(n);
            continue;
          }
        }
        a = e.child, (e.subtreeFlags & t) !== 0 && a !== null ? (a.return = e, rt = a) : (n && Uh(e), is(n));
      }
    }
    Zt = null;
  }
  function is(e) {
    for (; rt !== null; ) {
      var t = rt, n = e, a = t.alternate, l = t.flags;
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
              var f = Xa(
                t.type,
                l
              );
              n = u.getSnapshotBeforeUpdate(
                f,
                a
              ), u.__reactInternalSnapshotBeforeUpdate = n;
            } catch (h) {
              Ue(t, t.return, h);
            }
          }
          break;
        case 3:
          if ((l & 1024) !== 0) {
            if (a = t.stateNode.containerInfo, n = a.nodeType, n === 9)
              fo(a);
            else if (n === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  fo(a);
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
          n && a !== null && (n = Rn(
            a.memoizedProps,
            a.stateNode
          ), l = t.memoizedProps, l = Dn(l.default, l.update), l !== "none" && Ml(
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
        a.return = t.return, rt = a;
        break;
      }
      rt = t.return;
    }
  }
  function Bh(e, t, n) {
    var a = n.flags;
    switch (n.tag) {
      case 0:
      case 11:
      case 15:
        An(e, n), a & 4 && zi(5, n);
        break;
      case 1:
        if (An(e, n), a & 4)
          if (e = n.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (f) {
              Ue(n, n.return, f);
            }
          else {
            var l = Xa(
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
              Ue(
                n,
                n.return,
                f
              );
            }
          }
        a & 64 && Mh(n), a & 512 && bn(n, n.return);
        break;
      case 3:
        if (An(e, n), a & 64 && (e = n.updateQueue, e !== null)) {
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
            vd(e, t);
          } catch (f) {
            Ue(n, n.return, f);
          }
        }
        break;
      case 27:
        t === null && a & 4 && kh(n);
      case 26:
      case 5:
        An(e, n), t === null && a & 4 && Tr(n), a & 512 && bn(n, n.return);
        break;
      case 12:
        An(e, n);
        break;
      case 31:
        An(e, n), a & 4 && Vh(e, n);
        break;
      case 13:
        An(e, n), a & 4 && Lh(e, n), a & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (n = $y.bind(
          null,
          n
        ), k0(e, n))));
        break;
      case 22:
        if (a = n.memoizedState !== null || ct, !a) {
          var u = t !== null && t.memoizedState !== null || Re;
          t = ct, l = Re, ct = a, (Re = u) && !l ? (a = 2, (n.subtreeFlags & 8772) !== 0 && (a |= 1), fn(
            e,
            n,
            a
          )) : An(e, n), ct = t, Re = l;
        }
        break;
      case 30:
        An(e, n), a & 512 && bn(n, n.return);
        break;
      case 7:
        a & 512 && bn(n, n.return);
      default:
        An(e, n);
    }
  }
  function Dr(e, t) {
    for (e = e.child; e !== null; )
      Ih(e, t), e = e.sibling;
  }
  function Ih(e, t) {
    switch (e.tag) {
      case 5:
      case 26:
        try {
          var n = e.stateNode;
          if (t) {
            var a = n.style;
            typeof a.setProperty == "function" ? a.setProperty("display", "none", "important") : a.display = "none";
          } else {
            var l = e.stateNode, u = e.memoizedProps.style, f = u != null && u.hasOwnProperty("display") ? u.display : null;
            l.style.display = f == null || typeof f == "boolean" ? "" : ("" + f).trim();
          }
        } catch (v) {
          Ue(e, e.return, v);
        }
        jr(e, t);
        break;
      case 6:
        try {
          e.stateNode.nodeValue = t ? "" : e.memoizedProps, ze = !0;
        } catch (v) {
          Ue(e, e.return, v);
        }
        break;
      case 18:
        try {
          var h = e.stateNode;
          t ? Rm(h, !0) : Rm(e.stateNode, !1);
        } catch (v) {
          Ue(e, e.return, v);
        }
        break;
      case 22:
      case 23:
        e.memoizedState === null && Dr(e, t);
        break;
      default:
        Dr(e, t);
    }
  }
  function jr(e, t) {
    if (e.subtreeFlags & 67108864)
      for (e = e.child; e !== null; ) {
        e: {
          var n = e, a = t;
          switch (n.tag) {
            case 4:
              Ih(n, a);
              break e;
            case 22:
              n.memoizedState === null && jr(n, a);
              break e;
            default:
              jr(n, a);
          }
        }
        e = e.sibling;
      }
  }
  function Zh(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, Zh(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && ou(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var Ye = null, Nt = !1;
  function rn(e, t, n) {
    for (n = n.child; n !== null; )
      Yh(e, t, n), n = n.sibling;
  }
  function Yh(e, t, n) {
    if (qt && typeof qt.onCommitFiberUnmount == "function")
      try {
        qt.onCommitFiberUnmount(Pl, n);
      } catch {
      }
    switch (n.tag) {
      case 26:
        Re || mt(n, t), rn(
          e,
          t,
          n
        ), n.memoizedState ? n.memoizedState.count-- : n.stateNode && !Re && (n = n.stateNode, n.parentNode.removeChild(n));
        break;
      case 27:
        Re || mt(n, t), Ni(n);
        var a = Ye, l = Nt;
        ba(n.type) && (Ye = n.stateNode, Nt = !1), rn(
          e,
          t,
          n
        ), Xm(
          n.stateNode,
          n.type,
          n.memoizedProps
        ), Ye = a, Nt = l;
        break;
      case 5:
        Re || mt(n, t), Ni(n);
      case 6:
        if (n.tag === 6 && Ni(n), a = Ye, l = Nt, Ye = null, rn(
          e,
          t,
          n
        ), Ye = a, Nt = l, Ye !== null)
          if (Nt)
            try {
              (Ye.nodeType === 9 ? Ye.body : Ye.nodeName === "HTML" ? Ye.ownerDocument.body : Ye).removeChild(n.stateNode), ze = !0;
            } catch (u) {
              Ue(
                n,
                t,
                u
              );
            }
          else
            try {
              Ye.removeChild(n.stateNode), ze = !0;
            } catch (u) {
              Ue(
                n,
                t,
                u
              );
            }
        break;
      case 18:
        Ye !== null && (Nt ? (e = Ye, km(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          n.stateNode
        ), Xl(e)) : km(Ye, n.stateNode));
        break;
      case 4:
        a = Ye, l = Nt, Ye = n.stateNode.containerInfo, Nt = !0, rn(
          e,
          t,
          n
        ), Ye = a, Nt = l;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        da(2, n, t), Re || da(4, n, t), rn(
          e,
          t,
          n
        );
        break;
      case 1:
        Re || (mt(n, t), a = n.stateNode, typeof a.componentWillUnmount == "function" && zh(
          n,
          t,
          a
        )), rn(
          e,
          t,
          n
        );
        break;
      case 21:
        rn(
          e,
          t,
          n
        );
        break;
      case 22:
        Re = (a = Re) || n.memoizedState !== null, rn(
          e,
          t,
          n
        ), Re = a;
        break;
      case 30:
        mt(n, t), rn(
          e,
          t,
          n
        );
        break;
      case 7:
        Re || mt(n, t), rn(
          e,
          t,
          n
        );
        break;
      default:
        rn(
          e,
          t,
          n
        );
    }
  }
  function Vh(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        Xl(e);
      } catch (n) {
        Ue(t, t.return, n);
      }
    }
  }
  function Lh(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        Xl(e);
      } catch (n) {
        Ue(t, t.return, n);
      }
  }
  function By(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new Hh()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new Hh()), t;
      default:
        throw Error(r(435, e.tag));
    }
  }
  function us(e, t) {
    var n = By(e);
    t.forEach(function(a) {
      if (!n.has(a)) {
        n.add(a);
        var l = Fy.bind(null, e, a);
        a.then(l, l);
      }
    });
  }
  function St(e, t, n) {
    var a = t.deletions;
    if (a !== null)
      for (var l = 0; l < a.length; l++) {
        var u = a[l], f = e, h = t, v = h;
        e: for (; v !== null; ) {
          switch (v.tag) {
            case 27:
              if (ba(v.type)) {
                Ye = v.stateNode, Nt = !1;
                break e;
              }
              break;
            case 5:
              Ye = v.stateNode, Nt = !1;
              break e;
            case 3:
            case 4:
              Ye = v.stateNode.containerInfo, Nt = !0;
              break e;
          }
          v = v.return;
        }
        if (Ye === null) throw Error(r(160));
        Yh(f, h, u), Ye = null, Nt = !1, f = u.alternate, f !== null && (f.return = null), u.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        Gh(t, e, n), t = t.sibling;
  }
  var on = null;
  function Gh(e, t, n) {
    var a = e.alternate, l = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (l & 4 && (a = e.updateQueue, a = a !== null ? a.events : null, a !== null))
          for (var u = 0; u < a.length; u++) {
            var f = a[u];
            f.ref.impl = f.nextImpl;
          }
        St(t, e, n), Tt(e), l & 4 && (da(3, e, e.return), zi(3, e), da(5, e, e.return));
        break;
      case 1:
        St(t, e, n), Tt(e), l & 512 && (Re || a === null || mt(a, a.return)), l & 64 && ct && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? t : n.concat(t))));
        break;
      case 26:
        if (u = on, St(t, e, n), Tt(e), l & 512 && (Re || a === null || mt(a, a.return)), l & 4)
          if (l = a !== null ? a.memoizedState : null, n = e.memoizedState, a === null)
            if (n === null)
              if (e.stateNode === null)
                if (ct)
                  e.stateNode = zm(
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
                        a = l.getElementsByTagName("title")[0], (!a || a[ni] || a[ot] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = l.createElement(t), l.head.insertBefore(
                          a,
                          l.querySelector("head > title")
                        )), gt(a, t, n), a[ot] = e, ut(a), t = a;
                        break e;
                      case "link":
                        if (u = Wm(
                          "link",
                          "href",
                          l
                        ).get(t + (n.href || ""))) {
                          for (f = 0; f < u.length; f++)
                            if (a = u[f], a.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && a.getAttribute("rel") === (n.rel == null ? null : n.rel) && a.getAttribute("title") === (n.title == null ? null : n.title) && a.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
                              u.splice(f, 1);
                              break t;
                            }
                        }
                        a = l.createElement(t), gt(a, t, n), l.head.appendChild(a);
                        break;
                      case "meta":
                        if (u = Wm(
                          "meta",
                          "content",
                          l
                        ).get(t + (n.content || ""))) {
                          for (f = 0; f < u.length; f++)
                            if (a = u[f], a.getAttribute("content") === (n.content == null ? null : "" + n.content) && a.getAttribute("name") === (n.name == null ? null : n.name) && a.getAttribute("property") === (n.property == null ? null : n.property) && a.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && a.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
                              u.splice(f, 1);
                              break t;
                            }
                        }
                        a = l.createElement(t), gt(a, t, n), l.head.appendChild(a);
                        break;
                      default:
                        throw Error(r(468, t));
                    }
                    a[ot] = e, ut(a), t = a;
                  }
                  e.stateNode = t;
                }
              else
                ct || bo(u, e.type, e.stateNode);
            else
              e.stateNode = Fm(
                u,
                n,
                e.memoizedProps
              );
          else
            l !== n ? (l === null ? (t = a.stateNode, t === null || Re || t.parentNode.removeChild(t)) : l.count--, n === null ? ct || bo(u, e.type, e.stateNode) : Fm(u, n, e.memoizedProps)) : n === null && e.stateNode !== null && xr(
              e,
              e.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        St(t, e, n), Tt(e), l & 512 && (Re || a === null || mt(a, a.return)), a !== null && l & 4 && xr(
          e,
          e.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (u = Tn, Tn = !1, St(t, e, n), Tn = u, Tt(e), l & 512 && (Re || a === null || mt(a, a.return)), e.flags & 32) {
          t = e.stateNode;
          try {
            rl(t, ""), ze = !0;
          } catch (N) {
            Ue(e, e.return, N);
          }
        }
        l & 4 && e.stateNode != null && (t = e.memoizedProps, xr(
          e,
          t,
          a !== null ? a.memoizedProps : t
        )), l & 1024 && (kr = !0);
        break;
      case 6:
        if (St(t, e, n), Tt(e), l & 4) {
          if (e.stateNode === null)
            throw Error(r(162));
          t = e.memoizedProps, n = e.stateNode;
          try {
            n.nodeValue = t, ze = !0;
          } catch (N) {
            Ue(e, e.return, N);
          }
        }
        break;
      case 3:
        if (ze = !1, Ss = null, u = on, on = Bi(t.containerInfo), St(t, e, n), on = u, Tt(e), l & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            Xl(t.containerInfo);
          } catch (N) {
            Ue(e, e.return, N);
          }
        kr && (kr = !1, Xh(e)), ze = !1;
        break;
      case 4:
        l = Tn, Tn = ct, a = df(), u = on, on = Bi(
          e.stateNode.containerInfo
        ), St(t, e, n), Tt(e), on = u, ze && Ci && (ls = !0), ze = a, Tn = l;
        break;
      case 12:
        St(t, e, n), Tt(e);
        break;
      case 31:
        St(t, e, n), Tt(e), l & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, us(e, t)));
        break;
      case 13:
        St(t, e, n), Tt(e), e.child.flags & 8192 && e.memoizedState !== null != (a !== null && a.memoizedState !== null) && (rs = Ut()), l & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, us(e, t)));
        break;
      case 22:
        u = e.memoizedState !== null, f = a !== null && a.memoizedState !== null;
        var h = ct, v = Re, E = Tn;
        ct = h || u, Tn = E || u, Re = v || f, St(t, e, n), Re = v, Tn = E, ct = h, Tt(e), l & 8192 && (t = e.stateNode, t._visibility = u ? t._visibility & -2 : t._visibility | 1, !u || a === null || f || ct || Re || (t = f || Re, n = ct, a = Re, ct = u || ct, Re = t, ha(e, 2), ct = n, Re = a), !u && Tn || Dr(e, u)), l & 4 && (t = e.updateQueue, t !== null && (n = t.retryQueue, n !== null && (t.retryQueue = null, us(e, n))));
        break;
      case 19:
        St(t, e, n), Tt(e), l & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, us(e, t)));
        break;
      case 30:
        l & 512 && (Re || a === null || mt(a, a.return)), l = df(), u = Ci, f = (n & 335544064) === n, h = e.memoizedProps, Ci = f && Dn(
          h.default,
          h.update
        ) !== "none", St(t, e, n), Tt(e), f && a !== null && ze && (e.flags |= 4), Ci = u, ze = l;
        break;
      case 21:
        break;
      case 7:
        l & 512 && (Re || a === null || mt(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = e);
      default:
        St(t, e, n), Tt(e);
    }
  }
  function Tt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var n, a = e.return; a !== null; ) {
          if (Ch(a)) {
            n = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var l = e.return; l !== null; ) {
          if (Sr(l)) {
            var u = l.stateNode;
            a === null ? a = [u] : a.push(u);
          }
          if (_r(l)) break;
          l = l.return;
        }
        var f = a;
        if (n == null) throw Error(r(160));
        switch (n.tag) {
          case 27:
            var h = n.stateNode, v = Ar(e);
            es(
              e,
              v,
              h,
              f
            );
            break;
          case 5:
            var E = n.stateNode;
            n.flags & 32 && (rl(E, ""), n.flags &= -33);
            var N = Ar(e);
            es(
              e,
              N,
              E,
              f
            );
            break;
          case 3:
          case 4:
            var D = n.stateNode.containerInfo, T = Ar(e);
            Er(
              e,
              T,
              D,
              f
            );
            break;
          default:
            throw Error(r(161));
        }
      } catch (z) {
        Ue(e, e.return, z);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function Xh(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        Xh(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, Gl = !0, t.reset(), Gl = !1), e = e.sibling;
      }
  }
  function zl(e, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        Qh(t, e), t = t.sibling;
    else wh(t);
  }
  function Qh(e, t) {
    var n = e.alternate;
    if (n === null) Or(e, !1);
    else
      switch (e.tag) {
        case 3:
          if (Rr = xn = !1, Dh(), zl(t, e), !xn && !ls) {
            if (e = _n, e !== null)
              for (var a = 0; a < e.length; a += 3) {
                n = e[a];
                var l = e[a + 1];
                jm(n, e[a + 2]), n = n.ownerDocument.documentElement, n !== null && n.animate(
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
            )), Rr = !0;
          }
          _n = null;
          break;
        case 5:
          zl(t, e);
          break;
        case 4:
          a = xn, xn = !1, zl(t, e), xn && (ls = !0), xn = a;
          break;
        case 22:
          e.memoizedState === null && (n.memoizedState !== null ? Or(e, !1) : zl(t, e));
          break;
        case 30:
          a = xn, l = Dh(), xn = !1, zl(t, e), xn && (e.flags |= 4);
          var u = e.memoizedProps, f = e.stateNode;
          t = Rn(u, f), f = Rn(n.memoizedProps, f);
          var h = Dn(u.default, u.update);
          h === "none" ? t = !1 : (u = n.memoizedState, n.memoizedState = null, n = e.child, zt = 0, t = Cr(
            e,
            n,
            t,
            f,
            h,
            u,
            !0
          ), zt !== (u === null ? 0 : u.length) && (e.flags |= 32)), (e.flags & 4) !== 0 && t ? (Ul(
            e,
            e.memoizedProps.onUpdate
          ), _n = l) : l !== null && (l.push.apply(l, _n), _n = l), xn = (e.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          zl(t, e);
      }
  }
  function An(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        Bh(e, t.alternate, t), t = t.sibling;
  }
  function ha(e, t) {
    for (e = e.child; e !== null; ) {
      var n = e, a = t;
      switch (n.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          da(4, n, n.return), ha(
            n,
            a
          );
          break;
        case 1:
          mt(n, n.return);
          var l = n.stateNode;
          typeof l.componentWillUnmount == "function" && zh(
            n,
            n.return,
            l
          ), ha(
            n,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && Xm(
            n.stateNode,
            n.type,
            n.memoizedProps
          );
        case 5:
          mt(n, n.return), n.tag !== 5 && n.tag !== 27 || Ni(n), ha(
            n,
            a
          );
          break;
        case 6:
          Ni(n);
          break;
        case 26:
          mt(n, n.return), l = n.stateNode, n.memoizedState !== null || l === null || Re || l.parentNode.removeChild(l), ha(
            n,
            a
          );
          break;
        case 22:
          n.memoizedState === null && ha(
            n,
            a
          );
          break;
        case 30:
          mt(n, n.return), ha(
            n,
            a
          );
          break;
        case 7:
          mt(n, n.return);
        default:
          ha(
            n,
            a
          );
      }
      e = e.sibling;
    }
  }
  function fn(e, t, n) {
    for (n = (t.subtreeFlags & 8772) !== 0 ? n : n & -2, t = t.child; t !== null; ) {
      var a = t.alternate, l = e, u = t, f = u.flags, h = (n & 1) !== 0;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          fn(
            l,
            u,
            n
          ), zi(4, u);
          break;
        case 1:
          if (fn(
            l,
            u,
            n
          ), a = u, l = a.stateNode, typeof l.componentDidMount == "function")
            try {
              l.componentDidMount();
            } catch (N) {
              Ue(a, a.return, N);
            }
          if (a = u, l = a.updateQueue, l !== null) {
            var v = a.stateNode;
            try {
              var E = l.shared.hiddenCallbacks;
              if (E !== null)
                for (l.shared.hiddenCallbacks = null, l = 0; l < E.length; l++)
                  gd(E[l], v);
            } catch (N) {
              Ue(a, a.return, N);
            }
          }
          h && f & 64 && Mh(u), bn(u, u.return);
          break;
        case 27:
          (n & 2) !== 0 && kh(u);
        case 5:
          u.tag !== 5 && u.tag !== 27 || Nh(u), fn(
            l,
            u,
            n
          ), h && a === null && f & 4 && Tr(u), bn(u, u.return);
          break;
        case 6:
          Nh(u);
          break;
        case 26:
          v = u.stateNode, u.memoizedState !== null || v === null || ct || bo(
            Bi(v.ownerDocument),
            u.type,
            v
          ), fn(
            l,
            u,
            n
          ), h && a === null && f & 4 && Tr(u), bn(u, u.return);
          break;
        case 12:
          fn(
            l,
            u,
            n
          );
          break;
        case 31:
          fn(
            l,
            u,
            n
          ), h && f & 4 && Vh(l, u);
          break;
        case 13:
          fn(
            l,
            u,
            n
          ), h && f & 4 && Lh(l, u);
          break;
        case 22:
          u.memoizedState === null && fn(
            l,
            u,
            n
          ), bn(u, u.return);
          break;
        case 30:
          fn(
            l,
            u,
            n
          ), bn(u, u.return);
          break;
        case 7:
          bn(u, u.return);
        default:
          fn(
            l,
            u,
            n
          );
      }
      t = t.sibling;
    }
  }
  function Ur(e, t) {
    var n = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && gi(n));
  }
  function qr(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && gi(e));
  }
  function Pt(e, t, n, a) {
    var l = (n & 335544064) === n;
    if (t.subtreeFlags & (l ? 10262 : 10256))
      for (t = t.child; t !== null; )
        Kh(
          e,
          t,
          n,
          a
        ), t = t.sibling;
    else l && qh(t);
  }
  function Kh(e, t, n, a) {
    var l = (n & 335544064) === n;
    l && t.alternate === null && t.return !== null && t.return.alternate !== null && as(t);
    var u = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        Pt(
          e,
          t,
          n,
          a
        ), u & 2048 && zi(9, t);
        break;
      case 1:
        Pt(
          e,
          t,
          n,
          a
        );
        break;
      case 3:
        Pt(
          e,
          t,
          n,
          a
        ), l && Rr && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), u & 2048 && (u = null, t.alternate !== null && (u = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== u && (t.refCount++, u != null && gi(u)));
        break;
      case 12:
        if (u & 2048) {
          Pt(
            e,
            t,
            n,
            a
          ), u = t.stateNode;
          try {
            var f = t.memoizedProps, h = f.id, v = f.onPostCommit;
            typeof v == "function" && v(
              h,
              t.alternate === null ? "mount" : "update",
              u.passiveEffectDuration,
              -0
            );
          } catch (E) {
            Ue(t, t.return, E);
          }
        } else
          Pt(
            e,
            t,
            n,
            a
          );
        break;
      case 31:
        Pt(
          e,
          t,
          n,
          a
        );
        break;
      case 13:
        Pt(
          e,
          t,
          n,
          a
        );
        break;
      case 23:
        break;
      case 22:
        f = t.stateNode, h = t.alternate, t.memoizedState !== null ? (l && h !== null && h.memoizedState === null && as(h), f._visibility & 2 ? Pt(
          e,
          t,
          n,
          a
        ) : ki(
          e,
          t
        )) : (l && h !== null && h.memoizedState !== null && as(t), f._visibility & 2 ? Pt(
          e,
          t,
          n,
          a
        ) : (f._visibility |= 2, Nl(
          e,
          t,
          n,
          a,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), u & 2048 && Ur(h, t);
        break;
      case 24:
        Pt(
          e,
          t,
          n,
          a
        ), u & 2048 && qr(t.alternate, t);
        break;
      case 30:
        l && (u = t.alternate, u !== null && (Sn(u.child, !0), Sn(t.child, !0))), Pt(
          e,
          t,
          n,
          a
        );
        break;
      default:
        Pt(
          e,
          t,
          n,
          a
        );
    }
  }
  function Nl(e, t, n, a, l) {
    for (l = l && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var u = e, f = t, h = n, v = a, E = f.flags;
      switch (f.tag) {
        case 0:
        case 11:
        case 15:
          Nl(
            u,
            f,
            h,
            v,
            l
          ), zi(8, f);
          break;
        case 23:
          break;
        case 22:
          var N = f.stateNode;
          f.memoizedState !== null ? N._visibility & 2 ? Nl(
            u,
            f,
            h,
            v,
            l
          ) : ki(
            u,
            f
          ) : (N._visibility |= 2, Nl(
            u,
            f,
            h,
            v,
            l
          )), l && E & 2048 && Ur(
            f.alternate,
            f
          );
          break;
        case 24:
          Nl(
            u,
            f,
            h,
            v,
            l
          ), l && E & 2048 && qr(f.alternate, f);
          break;
        default:
          Nl(
            u,
            f,
            h,
            v,
            l
          );
      }
      t = t.sibling;
    }
  }
  function ki(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var n = e, a = t, l = a.flags;
        switch (a.tag) {
          case 22:
            ki(n, a), l & 2048 && Ur(
              a.alternate,
              a
            );
            break;
          case 24:
            ki(n, a), l & 2048 && qr(a.alternate, a);
            break;
          default:
            ki(n, a);
        }
        t = t.sibling;
      }
  }
  var Qa = 8192;
  function Ka(e, t, n) {
    if (e.subtreeFlags & Qa)
      for (e = e.child; e !== null; )
        Jh(
          e,
          t,
          n
        ), e = e.sibling;
  }
  function Jh(e, t, n) {
    switch (e.tag) {
      case 26:
        Ka(
          e,
          t,
          n
        ), e.flags & Qa && (e.memoizedState !== null ? G0(
          n,
          on,
          e.memoizedState,
          e.memoizedProps
        ) : (e = e.stateNode, (t & 335544128) === t && ng(n, e)));
        break;
      case 5:
        Ka(
          e,
          t,
          n
        ), e.flags & Qa && (e = e.stateNode, (t & 335544128) === t && ng(n, e));
        break;
      case 3:
      case 4:
        var a = on;
        on = Bi(e.stateNode.containerInfo), Ka(
          e,
          t,
          n
        ), on = a;
        break;
      case 22:
        e.memoizedState === null && (a = e.alternate, a !== null && a.memoizedState !== null ? (a = Qa, Qa = 16777216, Ka(
          e,
          t,
          n
        ), Qa = a) : Ka(
          e,
          t,
          n
        ));
        break;
      case 30:
        if ((e.flags & Qa) !== 0 && (a = e.memoizedProps.name, a != null && a !== "auto")) {
          var l = e.stateNode;
          l.paired = null, Zt === null && (Zt = /* @__PURE__ */ new Map()), Zt.set(a, l);
        }
        Ka(
          e,
          t,
          n
        );
        break;
      default:
        Ka(
          e,
          t,
          n
        );
    }
  }
  function $h(e) {
    var t = e.alternate;
    if (t !== null && (e = t.child, e !== null)) {
      t.child = null;
      do
        t = e.sibling, e.sibling = null, e = t;
      while (e !== null);
    }
  }
  function Ri(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var n = 0; n < t.length; n++) {
          var a = t[n];
          rt = a, Wh(
            a,
            e
          );
        }
      $h(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        Fh(e), e = e.sibling;
  }
  function Fh(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        Ri(e), e.flags & 2048 && da(9, e, e.return);
        break;
      case 3:
        Ri(e);
        break;
      case 12:
        Ri(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, ss(e)) : Ri(e);
        break;
      default:
        Ri(e);
    }
  }
  function ss(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var n = 0; n < t.length; n++) {
          var a = t[n];
          rt = a, Wh(
            a,
            e
          );
        }
      $h(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          da(8, t, t.return), ss(t);
          break;
        case 22:
          n = t.stateNode, n._visibility & 2 && (n._visibility &= -3, ss(t));
          break;
        default:
          ss(t);
      }
      e = e.sibling;
    }
  }
  function Wh(e, t) {
    for (; rt !== null; ) {
      var n = rt;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          da(8, n, t);
          break;
        case 23:
        case 22:
          if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
            var a = n.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          gi(n.memoizedState.cache);
      }
      if (a = n.child, a !== null) a.return = n, rt = a;
      else
        e: for (n = e; rt !== null; ) {
          a = rt;
          var l = a.sibling, u = a.return;
          if (Zh(a), a === n) {
            rt = null;
            break e;
          }
          if (l !== null) {
            l.return = u, rt = l;
            break e;
          }
          rt = u;
        }
    }
  }
  var Iy = {
    getCacheForType: function(e) {
      var t = ft(Pe), n = t.data.get(e);
      return n === void 0 && (n = e(), t.data.set(e, n)), n;
    },
    cacheSignal: function() {
      return ft(Pe).controller.signal;
    }
  }, Zy = typeof WeakMap == "function" ? WeakMap : Map, Ne = 0, Be = null, pe = null, Te = 0, je = 0, Yt = null, ma = !1, Cl = !1, wr = !1, Yn = 0, Ke = 0, ga = 0, Ja = 0, cs = 0, Vt = 0, kl = 0, Di = null, Ct = null, Hr = !1, rs = 0, Ph = 0, os = 1 / 0, fs = null, va = null, Ve = 0, dn = null, $a = null, En = 0, Br = 0, Ir = null, em = null, Rl = null, Dl = null, jl = null, ji = 0, ds = null;
  function Lt() {
    return (Ne & 2) !== 0 && Te !== 0 ? Te & -Te : $.T !== null ? $r() : nf();
  }
  function tm() {
    if (Vt === 0)
      if ((Te & 536870912) === 0 || ge) {
        var e = uu;
        uu <<= 1, (uu & 3932160) === 0 && (uu = 262144), Vt = e;
      } else Vt = 536870912;
    return e = dt.current, e !== null && (e.flags |= 32), Vt;
  }
  function Ul(e, t) {
    if (t != null) {
      var n = e.stateNode, a = n.ref;
      a === null && (a = n.ref = Um(
        Rn(e.memoizedProps, n)
      )), Dl === null && (Dl = []), Dl.push(t.bind(null, a));
    }
  }
  function kt(e, t, n) {
    (e === Be && (je === 2 || je === 9) || e.cancelPendingCommit !== null) && (ql(e, 0), ya(
      e,
      Te,
      Vt,
      !1
    )), ti(e, n), ((Ne & 2) === 0 || e !== Be) && (e === Be && ((Ne & 2) === 0 && (Ja |= n), Ke === 4 && ya(
      e,
      Te,
      Vt,
      !1
    )), On(e));
  }
  function nm(e, t, n) {
    if ((Ne & 6) !== 0) throw Error(r(327));
    var a = !n && (t & 127) === 0 && (t & e.expiredLanes) === 0 || ei(e, t), l = a ? Ly(e, t) : Yr(e, t, !0), u = a;
    do {
      if (l === 0) {
        Cl && !a && ya(e, t, 0, !1);
        break;
      } else {
        if (n = e.current.alternate, u && !Yy(n)) {
          l = Yr(e, t, !1), u = !1;
          continue;
        }
        if (l === 2) {
          if (u = t, e.errorRecoveryDisabledLanes & u)
            var f = 0;
          else
            f = e.pendingLanes & -536870913, f = f !== 0 ? f : f & 536870912 ? 536870912 : 0;
          if (f !== 0) {
            t = f;
            e: {
              var h = e;
              l = Di;
              var v = h.current.memoizedState.isDehydrated;
              if (v && (ql(h, f).flags |= 256), f = Yr(
                h,
                f,
                !1
              ), f !== 2 && f !== 6) {
                if (wr && !v) {
                  h.errorRecoveryDisabledLanes |= u, Ja |= u, l = 4;
                  break e;
                }
                u = Ct, Ct = l, u !== null && (Ct === null ? Ct = u : Ct.push.apply(
                  Ct,
                  u
                ));
              }
              l = f;
            }
            if (u = !1, l !== 2) continue;
          }
        }
        if (l === 1) {
          ql(e, 0), ya(e, t, 0, !0);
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
              ya(
                a,
                t,
                Vt,
                !ma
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
          if ((t & 62914560) === t && (l = rs + 300 - Ut(), 10 < l)) {
            if (ya(
              a,
              t,
              Vt,
              !ma
            ), cu(a, 0, !0) !== 0) break e;
            En = t, a.timeoutHandle = so(
              am.bind(
                null,
                a,
                n,
                Ct,
                fs,
                Hr,
                t,
                Vt,
                Ja,
                kl,
                ma,
                u,
                "Throttled",
                -0,
                0
              ),
              l
            );
            break e;
          }
          am(
            a,
            n,
            Ct,
            fs,
            Hr,
            t,
            Vt,
            Ja,
            kl,
            ma,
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
  function am(e, t, n, a, l, u, f, h, v, E, N, D, T, z) {
    e.timeoutHandle = -1;
    var Y = t.subtreeFlags, J = (u & 335544064) === u;
    if (D = null, (J || Y & 8192 || (Y & 16785408) === 16785408) && (D = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: vn
    }, Zt = null, Jh(
      t,
      u,
      D
    ), J && (Y = D, J = e.containerInfo, J = (J.nodeType === 9 ? J : J.ownerDocument).__reactViewTransition, J != null && (Y.count++, Y.waitingForViewTransition = !0, Y = Yi.bind(Y), J.finished.then(Y, Y))), Y = (u & 62914560) === u ? rs - Ut() : (u & 4194048) === u ? Ph - Ut() : 0, Y = X0(
      D,
      Y
    ), Y !== null)) {
      En = u, e.cancelPendingCommit = Y(
        fm.bind(
          null,
          e,
          t,
          u,
          n,
          a,
          l,
          f,
          h,
          v,
          E,
          N,
          D,
          null,
          T,
          z
        )
      ), ya(e, u, f, !E);
      return;
    }
    fm(
      e,
      t,
      u,
      n,
      a,
      l,
      f,
      h,
      v,
      E,
      N,
      D
    );
  }
  function Yy(e) {
    for (var t = e; ; ) {
      var n = t.tag;
      if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null)))
        for (var a = 0; a < n.length; a++) {
          var l = n[a], u = l.getSnapshot;
          l = l.value;
          try {
            if (!Bt(u(), l)) return !1;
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
  function ya(e, t, n, a) {
    t = Fo(e, t), t &= ~cs, t &= ~Ja, e.suspendedLanes |= t, e.pingedLanes &= ~t, a && (e.warmLanes |= t), a = e.expirationTimes;
    for (var l = t; 0 < l; ) {
      var u = 31 - wt(l), f = 1 << u;
      a[u] = -1, l &= ~f;
    }
    n !== 0 && Po(e, n, t);
  }
  function hs() {
    return (Ne & 6) === 0 ? (Ui(0), !1) : !0;
  }
  function Zr() {
    if (pe !== null) {
      if (je === 0)
        var e = pe.return;
      else
        e = pe, qn = wa = null, Jc(e), Tl = null, pi = 0, e = pe;
      for (; e !== null; )
        Oh(e.alternate, e), e = e.return;
      pe = null;
    }
  }
  function ql(e, t) {
    var n = e.timeoutHandle;
    return n !== -1 && (e.timeoutHandle = -1, d0(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), En = 0, Zr(), Be = e, pe = n = jn(e.current, null), Te = t, je = 0, Yt = null, ma = !1, Cl = ei(e, t), wr = !1, kl = Vt = cs = Ja = ga = Ke = 0, Ct = Di = null, Hr = !1, Yn = Fo(e, t), Su(), n;
  }
  function lm(e, t) {
    re = null, $.H = Xu, t === Sl || t === Ru ? (t = fd(), je = 3) : t === qc ? (t = fd(), je = 4) : je = t === or ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, Yt = t, pe === null && (Ke = 1, Qu(
      e,
      Jt(t, e.current)
    ));
  }
  function im() {
    var e = dt.current;
    return e === null ? !0 : (Te & 4194048) === Te ? pt === null : (Te & 62914560) === Te || (Te & 536870912) !== 0 ? e === pt : !1;
  }
  function um() {
    var e = $.H;
    return $.H = Xu, e === null ? Xu : e;
  }
  function sm() {
    var e = $.A;
    return $.A = Iy, e;
  }
  function ms() {
    Ke = 4, ma || (Te & 4194048) !== Te && dt.current !== null || (Cl = !0), (ga & 134217727) === 0 && (Ja & 134217727) === 0 || Be === null || ya(
      Be,
      Te,
      Vt,
      !1
    );
  }
  function Yr(e, t, n) {
    var a = Ne;
    Ne |= 2;
    var l = um(), u = sm();
    (Be !== e || Te !== t) && (fs = null, ql(e, t)), t = !1;
    var f = Ke;
    e: do
      try {
        if (je !== 0 && pe !== null) {
          var h = pe, v = Yt;
          switch (je) {
            case 8:
              Zr(), f = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              dt.current === null && (t = !0);
              var E = je;
              if (je = 0, Yt = null, wl(e, h, v, E), n && Cl) {
                f = 0;
                break e;
              }
              break;
            default:
              E = je, je = 0, Yt = null, wl(e, h, v, E);
          }
        }
        Vy(), f = Ke;
        break;
      } catch (N) {
        lm(e, N);
      }
    while (!0);
    return t && e.shellSuspendCounter++, qn = wa = null, Ne = a, $.H = l, $.A = u, pe === null && (Be = null, Te = 0, Su()), f;
  }
  function Vy() {
    for (; pe !== null; ) cm(pe);
  }
  function Ly(e, t) {
    var n = Ne;
    Ne |= 2;
    var a = um(), l = sm();
    Be !== e || Te !== t ? (fs = null, os = Ut() + 500, ql(e, t)) : Cl = ei(
      e,
      t
    );
    e: do
      try {
        if (je !== 0 && pe !== null) {
          t = pe;
          var u = Yt;
          t: switch (je) {
            case 1:
              je = 0, Yt = null, wl(e, t, u, 1);
              break;
            case 2:
            case 9:
              if (rd(u)) {
                je = 0, Yt = null, rm(t);
                break;
              }
              t = function() {
                je !== 2 && je !== 9 || Be !== e || (je = 7), On(e);
              }, u.then(t, t);
              break e;
            case 3:
              je = 7;
              break e;
            case 4:
              je = 5;
              break e;
            case 7:
              rd(u) ? (je = 0, Yt = null, rm(t)) : (je = 0, Yt = null, wl(e, t, u, 7));
              break;
            case 5:
              var f = null;
              switch (pe.tag) {
                case 26:
                  f = pe.memoizedState;
                case 5:
                case 27:
                  var h = pe;
                  if (f ? eg(f) : h.stateNode.complete) {
                    je = 0, Yt = null;
                    var v = h.sibling;
                    if (v !== null) pe = v;
                    else {
                      var E = h.return;
                      E !== null ? (pe = E, gs(E)) : pe = null;
                    }
                    break t;
                  }
              }
              je = 0, Yt = null, wl(e, t, u, 5);
              break;
            case 6:
              je = 0, Yt = null, wl(e, t, u, 6);
              break;
            case 8:
              Zr(), Ke = 6;
              break e;
            default:
              throw Error(r(462));
          }
        }
        Gy();
        break;
      } catch (N) {
        lm(e, N);
      }
    while (!0);
    return qn = wa = null, $.H = a, $.A = l, Ne = n, pe !== null ? 0 : (Be = null, Te = 0, Su(), Ke);
  }
  function Gy() {
    for (; pe !== null && !cv(); )
      cm(pe);
  }
  function cm(e) {
    var t = Ah(e.alternate, e, Yn);
    e.memoizedProps = e.pendingProps, t === null ? gs(e) : pe = t;
  }
  function rm(e) {
    var t = e, n = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = yh(
          n,
          t,
          t.pendingProps,
          t.type,
          void 0,
          Te
        );
        break;
      case 11:
        t = yh(
          n,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          Te
        );
        break;
      case 5:
        Jc(t);
        var a = t;
        a === st && (ge ? (Mu(a), a.tag === 5 && a.stateNode != null && (Ie = a.stateNode)) : (Mu(a), ge = !0));
      default:
        Oh(n, t), t = pe = Wf(t, Yn), t = Ah(n, t, Yn);
    }
    e.memoizedProps = e.pendingProps, t === null ? gs(e) : pe = t;
  }
  function wl(e, t, n, a) {
    qn = wa = null, Jc(t), Tl = null, pi = 0;
    var l = t.return;
    try {
      if (Ry(
        e,
        l,
        t,
        n,
        Te
      )) {
        Ke = 1, Qu(
          e,
          Jt(n, e.current)
        ), pe = null;
        return;
      }
    } catch (u) {
      if (l !== null) throw pe = l, u;
      Ke = 1, Qu(
        e,
        Jt(n, e.current)
      ), pe = null;
      return;
    }
    t.flags & 32768 ? (ge || a === 1 ? e = !0 : Cl || (Te & 536870912) !== 0 ? e = !1 : (ma = e = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = dt.current, a !== null && a.tag === 13 && (a.flags |= 16384))), om(t, e)) : gs(t);
  }
  function gs(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        om(
          t,
          ma
        );
        return;
      }
      e = t.return;
      var n = qy(
        t.alternate,
        t,
        Yn
      );
      if (n !== null) {
        pe = n;
        return;
      }
      if (t = t.sibling, t !== null) {
        pe = t;
        return;
      }
      pe = t = e;
    } while (t !== null);
    Ke === 0 && (Ke = 5);
  }
  function om(e, t) {
    do {
      var n = wy(e.alternate, e);
      if (n !== null) {
        n.flags &= 32767, pe = n;
        return;
      }
      if (n = e.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling, e !== null)) {
        pe = e;
        return;
      }
      pe = e = n;
    } while (e !== null);
    Ke = 6, pe = null;
  }
  function fm(e, t, n, a, l, u, f, h, v, E, N, D) {
    e.cancelPendingCommit = null;
    do
      vs();
    while (Ve !== 0);
    if ((Ne & 6) !== 0) throw Error(r(327));
    if (t !== null) {
      if (t === e.current) throw Error(r(177));
      e === Be && (pe = Be = null, Te = 0), $a = t, dn = e, En = n, Ir = l, em = a, Xy(
        e,
        t,
        n,
        f,
        h,
        v,
        D
      );
    }
  }
  function Xy(e, t, n, a, l, u, f) {
    var h = t.lanes | t.childLanes;
    if (Br = h, h |= xc, pv(
      e,
      n,
      h,
      a,
      l,
      u
    ), Dl = null, (n & 335544064) === n ? (jl = _y(e), a = 10262) : (jl = null, a = 10256), (t.subtreeFlags & a) !== 0 || (t.flags & a) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, Wy(lu, function() {
      return Xr(), null;
    })) : (e.callbackNode = null, e.callbackPriority = 0), ts = !1, a = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || a) {
      a = $.T, $.T = null, l = le.p, le.p = 2, u = Ne, Ne |= 4;
      try {
        Hy(e, t, n);
      } finally {
        Ne = u, le.p = l, $.T = a;
      }
    }
    Ve = 1, ts ? Rl = p0(
      f,
      e.containerInfo,
      jl,
      Vr,
      Lr,
      Ky,
      Gr,
      Xr,
      Qy
    ) : (Vr(), Lr(), Gr());
  }
  function Qy(e) {
    if (Ve !== 0) {
      var t = dn.onRecoverableError;
      t(e, { componentStack: null });
    }
  }
  function Ky() {
    Ve === 3 && (Ve = 0, Qh($a, dn), Ve = 4);
  }
  function Vr() {
    if (Ve === 1) {
      Ve = 0;
      var e = dn, t = $a, n = En, a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        a = $.T, $.T = null;
        var l = le.p;
        le.p = 2;
        var u = Ne;
        Ne |= 4;
        try {
          Ci = ls = !1, Gh(t, e, n), n = lo;
          var f = Yf(e.containerInfo), h = n.focusedElem, v = n.selectionRange;
          if (f !== h && h && h.ownerDocument && Zf(
            h.ownerDocument.documentElement,
            h
          )) {
            if (v !== null && pc(h)) {
              var E = v.start, N = v.end;
              if (N === void 0 && (N = E), "selectionStart" in h)
                h.selectionStart = E, h.selectionEnd = Math.min(
                  N,
                  h.value.length
                );
              else {
                var D = h.ownerDocument || document, T = D && D.defaultView || window;
                if (T.getSelection) {
                  var z = T.getSelection(), Y = h.textContent.length, J = Math.min(v.start, Y), oe = v.end === void 0 ? J : Math.min(v.end, Y);
                  !z.extend && J > oe && (f = oe, oe = J, J = f);
                  var A = If(
                    h,
                    J
                  ), _ = If(
                    h,
                    oe
                  );
                  if (A && _ && (z.rangeCount !== 1 || z.anchorNode !== A.node || z.anchorOffset !== A.offset || z.focusNode !== _.node || z.focusOffset !== _.offset)) {
                    var M = D.createRange();
                    M.setStart(A.node, A.offset), z.removeAllRanges(), J > oe ? (z.addRange(M), z.extend(_.node, _.offset)) : (M.setEnd(_.node, _.offset), z.addRange(M));
                  }
                }
              }
            }
            for (D = [], z = h; z = z.parentNode; )
              z.nodeType === 1 && D.push({
                element: z,
                left: z.scrollLeft,
                top: z.scrollTop
              });
            for (typeof h.focus == "function" && h.focus(), h = 0; h < D.length; h++) {
              var R = D[h];
              R.element.scrollLeft = R.left, R.element.scrollTop = R.top;
            }
          }
          Gl = !!ao, lo = ao = null;
        } finally {
          Ne = u, le.p = l, $.T = a;
        }
      }
      e.current = t, Ve = 2;
    }
  }
  function Lr() {
    if (Ve === 2) {
      Ve = 0;
      var e = dn, t = $a, n = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || n) {
        n = $.T, $.T = null;
        var a = le.p;
        le.p = 2;
        var l = Ne;
        Ne |= 4;
        try {
          Bh(e, t.alternate, t);
        } finally {
          Ne = l, le.p = a, $.T = n;
        }
      }
      Ve = 3;
    }
  }
  function Gr() {
    if (Ve === 4 || Ve === 3) {
      Ve = 0;
      var e = Rl;
      Rl = null, rv();
      var t = dn, n = $a, a = En, l = em, u = (a & 335544064) === a ? 10262 : 10256;
      if ((n.subtreeFlags & u) !== 0 || (n.flags & u) !== 0 ? Ve = 5 : (Ve = 0, $a = dn = null, dm(t, t.pendingLanes)), u = t.pendingLanes, u === 0 && (va = null), ec(a), n = n.stateNode, qt && typeof qt.onCommitFiberRoot == "function")
        try {
          qt.onCommitFiberRoot(
            Pl,
            n,
            void 0,
            (n.current.flags & 128) === 128
          );
        } catch {
        }
      if (l !== null) {
        n = $.T, u = le.p, le.p = 2, $.T = null;
        try {
          for (var f = t.onRecoverableError, h = 0; h < l.length; h++) {
            var v = l[h];
            f(v.value, {
              componentStack: v.stack
            });
          }
        } finally {
          $.T = n, le.p = u;
        }
      }
      if (l = Dl, f = jl, jl = null, l !== null && (Dl = null, f === null && (f = []), e !== null))
        for (v = 0; v < l.length; v++)
          n = (0, l[v])(
            f
          ), n !== void 0 && e.finished.finally(n);
      (En & 3) !== 0 && vs(), On(t), u = t.pendingLanes, (a & 261930) !== 0 && (u & 42) !== 0 ? t === ds ? ji++ : (ji = 0, ds = t) : (ji = 0, ds = null), Ui(0);
    }
  }
  function dm(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, gi(t)));
  }
  function vs() {
    return Rl !== null && (Rl.skipTransition(), Rl = null), Vr(), Lr(), Gr(), Xr();
  }
  function Xr() {
    if (Ve !== 5) return !1;
    var e = dn, t = Br;
    Br = 0;
    var n = ec(En), a = $.T, l = le.p;
    try {
      le.p = 32 > n ? 32 : n, $.T = null, n = Ir, Ir = null;
      var u = dn, f = En;
      if (Ve = 0, $a = dn = null, En = 0, (Ne & 6) !== 0) throw Error(r(331));
      var h = Ne;
      if (Ne |= 4, Fh(u.current), Kh(
        u,
        u.current,
        f,
        n
      ), Ne = h, Ui(0, !1), qt && typeof qt.onPostCommitFiberRoot == "function")
        try {
          qt.onPostCommitFiberRoot(Pl, u);
        } catch {
        }
      return !0;
    } finally {
      le.p = l, $.T = a, dm(e, t);
    }
  }
  function hm(e, t, n) {
    t = Jt(n, t), t = rr(e.stateNode, t, 2), e = ca(e, t, 2), e !== null && (ti(e, 2), On(e));
  }
  function Ue(e, t, n) {
    if (e.tag === 3)
      hm(e, e, n);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          hm(
            t,
            e,
            n
          );
          break;
        } else if (t.tag === 1) {
          var a = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (va === null || !va.has(a))) {
            e = Jt(n, e), n = rh(2), a = ca(t, n, 2), a !== null && (oh(
              n,
              a,
              t,
              e
            ), ti(a, 2), On(a));
            break;
          }
        }
        t = t.return;
      }
  }
  function Qr(e, t, n) {
    var a = e.pingCache;
    if (a === null) {
      a = e.pingCache = new Zy();
      var l = /* @__PURE__ */ new Set();
      a.set(t, l);
    } else
      l = a.get(t), l === void 0 && (l = /* @__PURE__ */ new Set(), a.set(t, l));
    l.has(n) || (wr = !0, l.add(n), e = Jy.bind(null, e, t, n), t.then(e, e));
  }
  function Jy(e, t, n) {
    var a = e.pingCache;
    a !== null && a.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, Be === e && (Te & n) === n && ((Ke === 4 || Ke === 3 && (Te & 62914560) === Te && 300 > Ut() - rs) && (Ne & 2) === 0 ? ql(e, 0) : cs |= n, kl === Te && (kl = 0)), On(e);
  }
  function mm(e, t) {
    t === 0 && (t = Wo()), e = ja(e, t), e !== null && (ti(e, t), On(e));
  }
  function $y(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), mm(e, n);
  }
  function Fy(e, t) {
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
    a !== null && a.delete(t), mm(e, n);
  }
  function Wy(e, t) {
    return $s(e, t);
  }
  var Hl = null, Bl = null, Kr = !1, ys = !1, Jr = !1, pa = 0;
  function On(e) {
    e !== Bl && e.next === null && (Bl === null ? Hl = Bl = e : Bl = Bl.next = e), ys = !0, Kr || (Kr = !0, e0());
  }
  function Ui(e, t) {
    if (!Jr && ys) {
      Jr = !0;
      do
        for (var n = !1, a = Hl; a !== null; ) {
          if (e !== 0) {
            var l = a.pendingLanes;
            if (l === 0) var u = 0;
            else {
              var f = a.suspendedLanes, h = a.pingedLanes;
              u = (1 << 31 - wt(42 | e) + 1) - 1, u &= l & ~(f & ~h), u = u & 201326741 ? u & 201326741 | 1 : u ? u | 2 : 0;
            }
            u !== 0 && (n = !0, pm(a, u));
          } else
            u = Te, u = cu(
              a,
              a === Be ? u : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (u & 3) === 0 || ei(a, u) || (n = !0, pm(a, u));
          a = a.next;
        }
      while (n);
      Jr = !1;
    }
  }
  function Py() {
    gm();
  }
  function gm() {
    ys = Kr = !1;
    var e = 0;
    pa !== 0 && f0() && (e = pa);
    for (var t = Ut(), n = null, a = Hl; a !== null; ) {
      var l = a.next, u = vm(a, t);
      u === 0 ? (a.next = null, n === null ? Hl = l : n.next = l, l === null && (Bl = n)) : (n = a, (e !== 0 || (u & 3) !== 0) && (ys = !0)), a = l;
    }
    Ve !== 0 && Ve !== 5 || Ui(e), pa !== 0 && (pa = 0);
  }
  function vm(e, t) {
    for (var n = e.suspendedLanes, a = e.pingedLanes, l = e.expirationTimes, u = e.pendingLanes & -62914561; 0 < u; ) {
      var f = 31 - wt(u), h = 1 << f, v = l[f];
      v === -1 ? ((h & n) === 0 || (h & a) !== 0) && (l[f] = yv(h, t)) : v <= t && (e.expiredLanes |= h), u &= ~h;
    }
    if (t = Be, n = Te, n = cu(
      e,
      e === t ? n : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a = e.callbackNode, n === 0 || e === t && (je === 2 || je === 9) || e.cancelPendingCommit !== null)
      return a !== null && a !== null && Fs(a), e.callbackNode = null, e.callbackPriority = 0;
    if ((n & 3) === 0 || ei(e, n)) {
      if (t = n & -n, t === e.callbackPriority) return t;
      switch (a !== null && Fs(a), ec(n)) {
        case 2:
        case 8:
          n = Jo;
          break;
        case 32:
          n = lu;
          break;
        case 268435456:
          n = $o;
          break;
        default:
          n = lu;
      }
      return a = ym.bind(null, e), n = $s(n, a), e.callbackPriority = t, e.callbackNode = n, t;
    }
    return a !== null && a !== null && Fs(a), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function ym(e, t) {
    if (Ve !== 0 && Ve !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var n = e.callbackNode;
    if (vs() && e.callbackNode !== n)
      return null;
    var a = Te;
    return a = cu(
      e,
      e === Be ? a : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a === 0 ? null : (nm(e, a, t), vm(e, Ut()), e.callbackNode != null && e.callbackNode === n ? ym.bind(null, e) : null);
  }
  function pm(e, t) {
    if (vs()) return null;
    nm(e, t, !0);
  }
  function e0() {
    h0(function() {
      (Ne & 6) !== 0 ? $s(
        Ko,
        Py
      ) : gm();
    });
  }
  function $r() {
    if (pa === 0) {
      var e = Ia;
      e === 0 && (e = iu, iu <<= 1, (iu & 261888) === 0 && (iu = 256)), pa = e;
    }
    return pa;
  }
  function bm(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : hu(e);
  }
  function t0(e, t, n, a, l) {
    if (t === "submit" && n && n.stateNode === l) {
      var u = bm(
        (l[Ot] || null).action
      ), f = a.submitter;
      f && (t = (t = f[Ot] || null) ? bm(t.formAction) : f.getAttribute("formAction"), t !== null && (u = t, f = null));
      var h = new yu(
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
                if (pa !== 0) {
                  var v = new FormData(l, f);
                  lr(
                    n,
                    {
                      pending: !0,
                      data: v,
                      method: l.method,
                      action: u
                    },
                    null,
                    v
                  );
                }
              } else
                typeof u == "function" && (h.preventDefault(), v = new FormData(l, f), lr(
                  n,
                  {
                    pending: !0,
                    data: v,
                    method: l.method,
                    action: u
                  },
                  u,
                  v
                ));
            },
            currentTarget: l
          }
        ]
      });
    }
  }
  for (var Fr = 0; Fr < Tc.length; Fr++) {
    var Wr = Tc[Fr], n0 = Wr.toLowerCase(), a0 = Wr[0].toUpperCase() + Wr.slice(1);
    cn(
      n0,
      "on" + a0
    );
  }
  cn(Gf, "onAnimationEnd"), cn(Xf, "onAnimationIteration"), cn(Qf, "onAnimationStart"), cn("dblclick", "onDoubleClick"), cn("focusin", "onFocus"), cn("focusout", "onBlur"), cn(dy, "onTransitionRun"), cn(hy, "onTransitionStart"), cn(my, "onTransitionCancel"), cn(Kf, "onTransitionEnd"), sl("onMouseEnter", ["mouseout", "mouseover"]), sl("onMouseLeave", ["mouseout", "mouseover"]), sl("onPointerEnter", ["pointerout", "pointerover"]), sl("onPointerLeave", ["pointerout", "pointerover"]), ka(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), ka(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), ka("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), ka(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), ka(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), ka(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var qi = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), l0 = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(qi)
  );
  function _m(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var a = e[n], l = a.event;
      a = a.listeners;
      e: {
        var u = void 0;
        if (t)
          for (var f = a.length - 1; 0 <= f; f--) {
            var h = a[f], v = h.instance, E = h.currentTarget;
            if (h = h.listener, v !== u && l.isPropagationStopped())
              break e;
            u = h, l.currentTarget = E;
            try {
              u(l);
            } catch (N) {
              _u(N);
            }
            l.currentTarget = null, u = v;
          }
        else
          for (f = 0; f < a.length; f++) {
            if (h = a[f], v = h.instance, E = h.currentTarget, h = h.listener, v !== u && l.isPropagationStopped())
              break e;
            u = h, l.currentTarget = E;
            try {
              u(l);
            } catch (N) {
              _u(N);
            }
            l.currentTarget = null, u = v;
          }
      }
    }
  }
  function be(e, t) {
    var n = t[lf];
    n === void 0 && (n = t[lf] = /* @__PURE__ */ new Set());
    var a = e + "__bubble";
    n.has(a) || (Sm(t, e, 2, !1), n.add(a));
  }
  function Pr(e, t, n) {
    var a = 0;
    t && (a |= 4), Sm(
      n,
      e,
      a,
      t
    );
  }
  var ps = "_reactListening" + Math.random().toString(36).slice(2);
  function eo(e) {
    if (!e[ps]) {
      e[ps] = !0, cf.forEach(function(n) {
        n !== "selectionchange" && (l0.has(n) || Pr(n, !1, e), Pr(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[ps] || (t[ps] = !0, Pr("selectionchange", !1, t));
    }
  }
  function Sm(e, t, n, a) {
    switch (og(t)) {
      case 2:
        var l = $0;
        break;
      case 8:
        l = F0;
        break;
      default:
        l = So;
    }
    n = l.bind(
      null,
      t,
      n,
      e
    ), l = void 0, !cc || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (l = !0), a ? l !== void 0 ? e.addEventListener(t, n, {
      capture: !0,
      passive: l
    }) : e.addEventListener(t, n, !0) : l !== void 0 ? e.addEventListener(t, n, {
      passive: l
    }) : e.addEventListener(t, n, !1);
  }
  function to(e, t, n, a, l) {
    var u = a;
    if ((t & 1) === 0 && (t & 2) === 0 && a !== null)
      e: for (; ; ) {
        if (a === null) return;
        var f = a.tag;
        if (f === 3 || f === 4) {
          var h = a.stateNode.containerInfo;
          if (h === l) break;
          if (f === 4)
            for (f = a.return; f !== null; ) {
              var v = f.tag;
              if ((v === 3 || v === 4) && f.stateNode.containerInfo === l)
                return;
              f = f.return;
            }
          for (; h !== null; ) {
            if (f = Ca(h), f === null) return;
            if (v = f.tag, v === 5 || v === 6 || v === 26 || v === 27) {
              a = u = f;
              continue e;
            }
            h = h.parentNode;
          }
        }
        a = a.return;
      }
    Sf(function() {
      var E = u, N = uc(n), D = [];
      e: {
        var T = Jf.get(e);
        if (T !== void 0) {
          var z = yu, Y = e;
          switch (e) {
            case "keypress":
              if (gu(n) === 0) break e;
            case "keydown":
            case "keyup":
              z = Yv;
              break;
            case "focusin":
              Y = "focus", z = dc;
              break;
            case "focusout":
              Y = "blur", z = dc;
              break;
            case "beforeblur":
            case "afterblur":
              z = dc;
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
              z = Af;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              z = Cv;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              z = Qv;
              break;
            case Gf:
            case Xf:
            case Qf:
              z = Dv;
              break;
            case Kf:
              z = Jv;
              break;
            case "scroll":
            case "scrollend":
              z = zv;
              break;
            case "wheel":
              z = Fv;
              break;
            case "copy":
            case "cut":
            case "paste":
              z = Uv;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              z = Of;
              break;
            case "submit":
              z = Gv;
              break;
            case "toggle":
            case "beforetoggle":
              z = Pv;
          }
          var J = (t & 4) !== 0, oe = !J && (e === "scroll" || e === "scrollend"), A = J ? T !== null ? T + "Capture" : null : T;
          J = [];
          for (var _ = E, M; _ !== null; ) {
            var R = _;
            if (M = R.stateNode, R = R.tag, R !== 5 && R !== 26 && R !== 27 || M === null || A === null || (R = li(_, A), R != null && J.push(
              wi(_, R, M)
            )), oe) break;
            _ = _.return;
          }
          0 < J.length && (T = new z(
            T,
            Y,
            null,
            n,
            N
          ), D.push({ event: T, listeners: J }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (z = e === "mouseover" || e === "pointerover", T = e === "mouseout" || e === "pointerout", z && n !== ic && (Y = n.relatedTarget || n.fromElement) && (Ca(Y) || Y[ll]))
            break e;
          (T || z) && (Y = N.window === N ? N : (z = N.ownerDocument) ? z.defaultView || z.parentWindow : window, T ? (z = n.relatedTarget || n.toElement, T = E, z = z ? Ca(z) : null, z !== null && (oe = d(z), J = z.tag, z !== oe || J !== 5 && J !== 27 && J !== 6) && (z = null)) : (T = null, z = E), T !== z && (J = Af, R = "onMouseLeave", A = "onMouseEnter", _ = "mouse", (e === "pointerout" || e === "pointerover") && (J = Of, R = "onPointerLeave", A = "onPointerEnter", _ = "pointer"), oe = T == null ? Y : ai(T), M = z == null ? Y : ai(z), Y = new J(
            R,
            _ + "leave",
            T,
            n,
            N
          ), Y.target = oe, Y.relatedTarget = M, R = null, Ca(N) === E && (J = new J(
            A,
            _ + "enter",
            z,
            n,
            N
          ), J.target = M, J.relatedTarget = oe, R = J), oe = R, J = T && z ? Le(
            T,
            z,
            i0
          ) : null, T !== null && Tm(
            D,
            Y,
            T,
            J,
            !1
          ), z !== null && oe !== null && Tm(
            D,
            oe,
            z,
            J,
            !0
          )));
        }
        e: {
          if (T = E ? ai(E) : window, z = T.nodeName && T.nodeName.toLowerCase(), z === "select" || z === "input" && T.type === "file")
            var L = jf;
          else if (Rf(T))
            if (Uf)
              L = ry;
            else {
              L = sy;
              var xe = uy;
            }
          else
            z = T.nodeName, !z || z.toLowerCase() !== "input" || T.type !== "checkbox" && T.type !== "radio" ? E && lc(E.elementType) && (L = jf) : L = cy;
          if (L && (L = L(e, E))) {
            Df(
              D,
              L,
              n,
              N
            );
            break e;
          }
          xe && xe(e, T, E);
        }
        switch (xe = E ? ai(E) : window, e) {
          case "focusin":
            (Rf(xe) || xe.contentEditable === "true") && (hl = xe, bc = E, di = null);
            break;
          case "focusout":
            di = bc = hl = null;
            break;
          case "mousedown":
            _c = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            _c = !1, Vf(D, n, N);
            break;
          case "selectionchange":
            if (fy) break;
          case "keydown":
          case "keyup":
            Vf(D, n, N);
        }
        var ee;
        if (mc)
          e: {
            switch (e) {
              case "compositionstart":
                var ne = "onCompositionStart";
                break e;
              case "compositionend":
                ne = "onCompositionEnd";
                break e;
              case "compositionupdate":
                ne = "onCompositionUpdate";
                break e;
            }
            ne = void 0;
          }
        else
          dl ? Cf(e, n) && (ne = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (ne = "onCompositionStart");
        ne && (Mf && n.locale !== "ko" && (dl || ne !== "onCompositionStart" ? ne === "onCompositionEnd" && dl && (ee = Tf()) : (Pn = N, rc = "value" in Pn ? Pn.value : Pn.textContent, dl = !0)), xe = bs(E, ne), 0 < xe.length && (ne = new Ef(
          ne,
          e,
          null,
          n,
          N
        ), D.push({ event: ne, listeners: xe }), ee ? ne.data = ee : (ee = kf(n), ee !== null && (ne.data = ee)))), (ee = ty ? ny(e, n) : ay(e, n)) && (ne = bs(E, "onBeforeInput"), 0 < ne.length && (xe = new Ef(
          "onBeforeInput",
          "beforeinput",
          null,
          n,
          N
        ), D.push({
          event: xe,
          listeners: ne
        }), xe.data = ee)), t0(
          D,
          e,
          E,
          n,
          N
        );
      }
      _m(D, t);
    });
  }
  function wi(e, t, n) {
    return {
      instance: e,
      listener: t,
      currentTarget: n
    };
  }
  function bs(e, t) {
    for (var n = t + "Capture", a = []; e !== null; ) {
      var l = e, u = l.stateNode;
      if (l = l.tag, l !== 5 && l !== 26 && l !== 27 || u === null || (l = li(e, n), l != null && a.unshift(
        wi(e, l, u)
      ), l = li(e, t), l != null && a.push(
        wi(e, l, u)
      )), e.tag === 3) return a;
      e = e.return;
    }
    return [];
  }
  function i0(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function Tm(e, t, n, a, l) {
    for (var u = t._reactName, f = []; n !== null && n !== a; ) {
      var h = n, v = h.alternate, E = h.stateNode;
      if (h = h.tag, v !== null && v === a) break;
      h !== 5 && h !== 26 && h !== 27 || E === null || (v = E, l ? (E = li(n, u), E != null && f.unshift(
        wi(n, E, v)
      )) : l || (E = li(n, u), E != null && f.push(
        wi(n, E, v)
      ))), n = n.return;
    }
    f.length !== 0 && e.push({ event: t, listeners: f });
  }
  var u0 = /\\r\\n?/g, s0 = /\\u0000|\\uFFFD/g;
  function xm(e) {
    return (typeof e == "string" ? e : "" + e).replace(u0, \`
\`).replace(s0, "");
  }
  function Am(e, t) {
    return t = xm(t), xm(e) === t;
  }
  function qe(e, t, n, a, l, u) {
    switch (n) {
      case "children":
        if (typeof a == "string")
          t === "body" || t === "textarea" && a === "" || rl(e, a);
        else if (typeof a == "number" || typeof a == "bigint")
          t !== "body" && rl(e, "" + a);
        else return;
        break;
      case "className":
        du(e, "class", a);
        break;
      case "tabIndex":
        du(e, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        du(e, n, a);
        break;
      case "style":
        bf(e, a, u);
        return;
      case "data":
        if (t !== "object") {
          du(e, "data", a);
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
        a = hu(a), e.setAttribute(n, a);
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
          typeof u == "function" && (n === "formAction" ? (t !== "input" && qe(e, t, "name", l.name, l, null), qe(
            e,
            t,
            "formEncType",
            l.formEncType,
            l,
            null
          ), qe(
            e,
            t,
            "formMethod",
            l.formMethod,
            l,
            null
          ), qe(
            e,
            t,
            "formTarget",
            l.formTarget,
            l,
            null
          )) : (qe(e, t, "encType", l.encType, l, null), qe(e, t, "method", l.method, l, null), qe(e, t, "target", l.target, l, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          e.removeAttribute(n);
          break;
        }
        a = hu(a), e.setAttribute(n, a);
        break;
      case "onClick":
        a != null && (e.onclick = vn);
        return;
      case "onScroll":
        a != null && be("scroll", e);
        return;
      case "onScrollEnd":
        a != null && be("scrollend", e);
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
        n = hu(a), e.setAttributeNS(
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
        be("beforetoggle", e), be("toggle", e), fu(e, "popover", a);
        break;
      case "xlinkActuate":
        Cn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        Cn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        Cn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        Cn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        Cn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        Cn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        Cn(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        Cn(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        Cn(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          a
        );
        break;
      case "is":
        fu(e, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N")
          n = Ov.get(n) || n, fu(e, n, a);
        else return;
    }
    ze = !0;
  }
  function no(e, t, n, a, l, u) {
    switch (n) {
      case "style":
        bf(e, a, u);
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
        if (typeof a == "string") rl(e, a);
        else if (typeof a == "number" || typeof a == "bigint")
          rl(e, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && be("scroll", e);
        return;
      case "onScrollEnd":
        a != null && be("scrollend", e);
        return;
      case "onClick":
        a != null && (e.onclick = vn);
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
        if (!rf.hasOwnProperty(n))
          e: {
            if (n[0] === "o" && n[1] === "n" && (l = n.endsWith("Capture"), u = n.slice(2, l ? n.length - 7 : void 0), t = e[Ot] || null, t = t != null ? t[n] : null, typeof t == "function" && e.removeEventListener(u, t, l), typeof a == "function")) {
              typeof t != "function" && t !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(u, a, l);
              break e;
            }
            ze = !0, n in e ? e[n] = a : a === !0 ? e.setAttribute(n, "") : fu(e, n, a);
          }
        return;
    }
    ze = !0;
  }
  function gt(e, t, n) {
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
        be("error", e), be("load", e);
        var a = !1, l = !1, u;
        for (u in n)
          if (n.hasOwnProperty(u)) {
            var f = n[u];
            if (f != null)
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
                  qe(e, t, u, f, n, null);
              }
          }
        l && qe(e, t, "srcSet", n.srcSet, n, null), a && qe(e, t, "src", n.src, n, null);
        return;
      case "input":
        be("invalid", e);
        var h = u = f = l = null, v = null, E = null;
        for (a in n)
          if (n.hasOwnProperty(a)) {
            var N = n[a];
            if (N != null)
              switch (a) {
                case "name":
                  l = N;
                  break;
                case "type":
                  f = N;
                  break;
                case "checked":
                  v = N;
                  break;
                case "defaultChecked":
                  E = N;
                  break;
                case "value":
                  u = N;
                  break;
                case "defaultValue":
                  h = N;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (N != null)
                    throw Error(r(137, t));
                  break;
                default:
                  qe(e, t, a, N, n, null);
              }
          }
        gf(
          e,
          u,
          h,
          v,
          E,
          f,
          l,
          !1
        );
        return;
      case "select":
        be("invalid", e), a = f = u = null;
        for (l in n)
          if (n.hasOwnProperty(l) && (h = n[l], h != null))
            switch (l) {
              case "value":
                u = h;
                break;
              case "defaultValue":
                f = h;
                break;
              case "multiple":
                a = h;
              default:
                qe(e, t, l, h, n, null);
            }
        t = u, n = f, e.multiple = !!a, t != null ? cl(e, !!a, t, !1) : n != null && cl(e, !!a, n, !0);
        return;
      case "textarea":
        be("invalid", e), u = l = a = null;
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
                u = h;
                break;
              case "dangerouslySetInnerHTML":
                if (h != null) throw Error(r(91));
                break;
              default:
                qe(e, t, f, h, n, null);
            }
        yf(e, a, l, u);
        return;
      case "option":
        for (v in n)
          n.hasOwnProperty(v) && (a = n[v], a != null) && (v === "selected" ? e.selected = a && typeof a != "function" && typeof a != "symbol" : qe(e, t, v, a, n, null));
        return;
      case "dialog":
        be("beforetoggle", e), be("toggle", e), be("cancel", e), be("close", e);
        break;
      case "iframe":
      case "object":
        be("load", e);
        break;
      case "video":
      case "audio":
        for (a = 0; a < qi.length; a++)
          be(qi[a], e);
        break;
      case "image":
        be("error", e), be("load", e);
        break;
      case "details":
        be("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        be("error", e), be("load", e);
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
                qe(e, t, E, a, n, null);
            }
        return;
      default:
        if (lc(t)) {
          for (N in n)
            n.hasOwnProperty(N) && (a = n[N], a !== void 0 && no(
              e,
              t,
              N,
              a,
              n,
              void 0
            ));
          return;
        }
    }
    for (h in n)
      n.hasOwnProperty(h) && (a = n[h], a != null && qe(e, t, h, a, n, null));
  }
  var c0 = {};
  function r0(e, t, n, a) {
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
        var l = null, u = null, f = null, h = null, v = null, E = null, N = null;
        for (z in n) {
          var D = n[z];
          if (n.hasOwnProperty(z) && D != null)
            switch (z) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                v = D;
              default:
                a.hasOwnProperty(z) || qe(e, t, z, null, a, D);
            }
        }
        for (var T in a) {
          var z = a[T];
          if (D = n[T], a.hasOwnProperty(T) && (z != null || D != null))
            switch (T) {
              case "type":
                z !== D && (ze = !0), u = z;
                break;
              case "name":
                z !== D && (ze = !0), l = z;
                break;
              case "checked":
                z !== D && (ze = !0), E = z;
                break;
              case "defaultChecked":
                z !== D && (ze = !0), N = z;
                break;
              case "value":
                z !== D && (ze = !0), f = z;
                break;
              case "defaultValue":
                z !== D && (ze = !0), h = z;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (z != null)
                  throw Error(r(137, t));
                break;
              default:
                z !== D && qe(
                  e,
                  t,
                  T,
                  z,
                  a,
                  D
                );
            }
        }
        nc(
          e,
          f,
          h,
          v,
          E,
          N,
          u,
          l
        );
        return;
      case "select":
        z = f = h = T = null;
        for (u in n)
          if (v = n[u], n.hasOwnProperty(u) && v != null)
            switch (u) {
              case "value":
                break;
              case "multiple":
                z = v;
              default:
                a.hasOwnProperty(u) || qe(
                  e,
                  t,
                  u,
                  null,
                  a,
                  v
                );
            }
        for (l in a)
          if (u = a[l], v = n[l], a.hasOwnProperty(l) && (u != null || v != null))
            switch (l) {
              case "value":
                u !== v && (ze = !0), T = u;
                break;
              case "defaultValue":
                u !== v && (ze = !0), h = u;
                break;
              case "multiple":
                u !== v && (ze = !0), f = u;
              default:
                u !== v && qe(
                  e,
                  t,
                  l,
                  u,
                  a,
                  v
                );
            }
        t = h, n = f, a = z, T != null ? cl(e, !!n, T, !1) : !!a != !!n && (t != null ? cl(e, !!n, t, !0) : cl(e, !!n, n ? [] : "", !1));
        return;
      case "textarea":
        z = T = null;
        for (h in n)
          if (l = n[h], n.hasOwnProperty(h) && l != null && !a.hasOwnProperty(h))
            switch (h) {
              case "value":
                break;
              case "children":
                break;
              default:
                qe(e, t, h, null, a, l);
            }
        for (f in a)
          if (l = a[f], u = n[f], a.hasOwnProperty(f) && (l != null || u != null))
            switch (f) {
              case "value":
                l !== u && (ze = !0), T = l;
                break;
              case "defaultValue":
                l !== u && (ze = !0), z = l;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (l != null) throw Error(r(91));
                break;
              default:
                l !== u && qe(e, t, f, l, a, u);
            }
        vf(e, T, z);
        return;
      case "option":
        for (var Y in n)
          T = n[Y], n.hasOwnProperty(Y) && T != null && !a.hasOwnProperty(Y) && (Y === "selected" ? e.selected = !1 : qe(
            e,
            t,
            Y,
            null,
            a,
            T
          ));
        for (v in a)
          T = a[v], z = n[v], a.hasOwnProperty(v) && T !== z && (T != null || z != null) && (v === "selected" ? (T !== z && (ze = !0), e.selected = T && typeof T != "function" && typeof T != "symbol") : qe(
            e,
            t,
            v,
            T,
            a,
            z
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
        for (var J in n)
          T = n[J], n.hasOwnProperty(J) && T != null && !a.hasOwnProperty(J) && qe(e, t, J, null, a, T);
        for (E in a)
          if (T = a[E], z = n[E], a.hasOwnProperty(E) && T !== z && (T != null || z != null))
            switch (E) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (T != null)
                  throw Error(r(137, t));
                break;
              default:
                qe(
                  e,
                  t,
                  E,
                  T,
                  a,
                  z
                );
            }
        return;
      default:
        if (lc(t)) {
          for (var oe in n)
            T = n[oe], n.hasOwnProperty(oe) && T !== void 0 && !a.hasOwnProperty(oe) && no(
              e,
              t,
              oe,
              void 0,
              a,
              T
            );
          for (N in a)
            T = a[N], z = n[N], !a.hasOwnProperty(N) || T === z || T === void 0 && z === void 0 || no(
              e,
              t,
              N,
              T,
              a,
              z
            );
          return;
        }
    }
    for (var A in n)
      T = n[A], n.hasOwnProperty(A) && T != null && !a.hasOwnProperty(A) && qe(e, t, A, null, a, T);
    for (D in a)
      T = a[D], z = n[D], !a.hasOwnProperty(D) || T === z || T == null && z == null || qe(e, t, D, T, a, z);
  }
  function Em(e) {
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
  function o0() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), a = 0; a < n.length; a++) {
        var l = n[a], u = l.transferSize, f = l.initiatorType, h = l.duration;
        if (u && h && Em(f)) {
          for (f = 0, h = l.responseEnd, a += 1; a < n.length; a++) {
            var v = n[a], E = v.startTime;
            if (E > h) break;
            var N = v.transferSize, D = v.initiatorType;
            N && Em(D) && (v = v.responseEnd, f += N * (v < h ? 1 : (h - E) / (v - E)));
          }
          if (--a, t += 8 * (u + f) / (l.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var ao = null, lo = null;
  function Hi(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function Om(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Mm(e, t) {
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
  function zm(e, t, n, a) {
    return n = Hi(
      n
    ).createElement(e), n[ot] = a, n[Ot] = t, gt(n, e, t), ut(n), n;
  }
  function io(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var uo = null;
  function f0() {
    var e = window.event;
    return e && e.type === "popstate" ? e === uo ? !1 : (uo = e, !0) : (uo = null, !1);
  }
  var so = typeof setTimeout == "function" ? setTimeout : void 0, d0 = typeof clearTimeout == "function" ? clearTimeout : void 0, Nm = typeof Promise == "function" ? Promise : void 0, Cm = typeof requestAnimationFrame == "function" ? requestAnimationFrame : so, h0 = typeof queueMicrotask == "function" ? queueMicrotask : typeof Nm < "u" ? function(e) {
    return Nm.resolve(null).then(e).catch(m0);
  } : so;
  function m0(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function ba(e) {
    return e === "head";
  }
  function km(e, t) {
    var n = t, a = 0;
    do {
      var l = n.nextSibling;
      if (e.removeChild(n), l && l.nodeType === 8)
        if (n = l.data, n === "/$" || n === "/&") {
          if (a === 0) {
            e.removeChild(l), Xl(t);
            return;
          }
          a--;
        } else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&")
          a++;
        else if (n === "html")
          vo(
            e.ownerDocument.documentElement
          );
        else if (n === "head") {
          n = e.ownerDocument.head, vo(n);
          for (var u = n.firstChild; u; ) {
            var f = u.nextSibling, h = u.nodeName;
            u[ni] || h === "SCRIPT" || h === "STYLE" || h === "LINK" && u.rel.toLowerCase() === "stylesheet" || n.removeChild(u), u = f;
          }
        } else
          n === "body" && vo(e.ownerDocument.body);
      n = l;
    } while (n);
    Xl(t);
  }
  function Rm(e, t) {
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
  function Dm(e, t, n) {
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
  function jm(e, t) {
    e = e.style, t = t.style;
    var n = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    e.viewTransitionName = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), n = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, e.viewTransitionClass = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (n = t.display, e.display = n == null || typeof n == "boolean" ? "" : n, n = t.margin, n != null ? e.margin = n : (n = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = n == null || typeof n == "boolean" ? "" : n, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function g0(e, t, n) {
    return n = n.ownerDocument.defaultView, {
      rect: e,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= e.bottom && 0 <= e.right && e.top <= n.innerHeight && e.left <= n.innerWidth
    };
  }
  function co(e) {
    var t = e.getBoundingClientRect(), n = getComputedStyle(e);
    return g0(t, n, e);
  }
  function v0(e) {
    return e.documentElement.clientHeight;
  }
  function y0(e) {
    this.addEventListener("load", e), this.addEventListener("error", e);
  }
  function p0(e, t, n, a, l, u, f, h, v) {
    var E = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var N = E.startViewTransition({
        update: function() {
          var T = E.defaultView, z = T.navigation && T.navigation.transition, Y = E.fonts.status;
          a();
          var J = [];
          if (Y === "loaded" && (v0(E), E.fonts.status === "loading" && J.push(E.fonts.ready)), Y = J.length, e !== null)
            for (var oe = e.suspenseyImages, A = 0, _ = 0; _ < oe.length; _++) {
              var M = oe[_];
              if (!M.complete) {
                var R = M.getBoundingClientRect();
                if (0 < R.bottom && 0 < R.right && R.top < T.innerHeight && R.left < T.innerWidth) {
                  if (A += tg(M), A > Ts) {
                    J.length = Y;
                    break;
                  }
                  M = new Promise(
                    y0.bind(M)
                  ), J.push(M);
                }
              }
            }
          if (0 < J.length)
            return T = Promise.race([
              Promise.all(J),
              new Promise(function(L) {
                return setTimeout(L, 500);
              })
            ]).then(l, l), (z ? Promise.allSettled([z.finished, T]) : T).then(u, u);
          if (l(), z)
            return z.finished.then(
              u,
              u
            );
          u();
        },
        types: n
      });
      E.__reactViewTransition = N;
      var D = [];
      return N.ready.then(
        function() {
          for (var T = E.documentElement.getAnimations({
            subtree: !0
          }), z = 0; z < T.length; z++) {
            var Y = T[z], J = Y.effect, oe = J.pseudoElement;
            if (oe != null && oe.startsWith("::view-transition")) {
              D.push(Y), Y = J.getKeyframes();
              for (var A = oe = void 0, _ = !0, M = 0; M < Y.length; M++) {
                var R = Y[M], L = R.width;
                if (oe === void 0) oe = L;
                else if (oe !== L) {
                  _ = !1;
                  break;
                }
                if (L = R.height, A === void 0) A = L;
                else if (A !== L) {
                  _ = !1;
                  break;
                }
                delete R.width, delete R.height, R.transform === "none" && delete R.transform;
              }
              _ && oe !== void 0 && A !== void 0 && (J.setKeyframes(Y), _ = getComputedStyle(
                J.target,
                J.pseudoElement
              ), _.width !== oe || _.height !== A) && (_ = Y[0], _.width = oe, _.height = A, _ = Y[Y.length - 1], _.width = oe, _.height = A, J.setKeyframes(Y));
            }
          }
          f();
        },
        function(T) {
          E.__reactViewTransition === N && (E.__reactViewTransition = null);
          try {
            typeof T == "object" && T !== null && T.name === "InvalidStateError" && (T.message === "View transition was skipped because document visibility state is hidden." || T.message === "Skipping view transition because document visibility state has become hidden." || T.message === "Skipping view transition because viewport size changed." || T.message === "Transition was aborted because of invalid state") && (T = null), T !== null && v(T);
          } finally {
            a(), l(), f();
          }
        }
      ), N.finished.finally(function() {
        for (var T = 0; T < D.length; T++)
          D[T].cancel();
        E.__reactViewTransition === N && (E.__reactViewTransition = null), h();
      }), N;
    } catch {
      return a(), l(), f(), null;
    }
  }
  function Fa(e, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
  }
  Fa.prototype.animate = function(e, t) {
    return t = typeof t == "number" ? { duration: t } : ae({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
  }, Fa.prototype.getAnimations = function() {
    for (var e = this._scope, t = this._selector, n = e.getAnimations({ subtree: !0 }), a = [], l = 0; l < n.length; l++) {
      var u = n[l].effect;
      u !== null && u.target === e && u.pseudoElement === t && a.push(n[l]);
    }
    return a;
  }, Fa.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function Um(e) {
    return {
      name: e,
      group: new Fa("group", e),
      imagePair: new Fa("image-pair", e),
      old: new Fa("old", e),
      new: new Fa("new", e)
    };
  }
  function Gt(e) {
    this._fragmentFiber = e, this._observers = this._eventListeners = null;
  }
  Gt.prototype.addEventListener = function(e, t, n) {
    var a = null, l = null;
    if (!(n != null && typeof n != "boolean" && (a = n.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var u = this._eventListeners;
      if (wm(u, e, t, n) === -1) {
        var f = this, h = t;
        n != null && typeof n != "boolean" && n.once === !0 && (h = function(v) {
          f.removeEventListener(
            e,
            t,
            n
          ), typeof t == "function" ? t.call(this, v) : t.handleEvent(v);
        }), a !== null && (l = f.removeEventListener.bind(
          f,
          e,
          t,
          n
        ), a.addEventListener("abort", l, { once: !0 }), l = a.removeEventListener.bind(a, "abort", l)), a = Il(n), u.push({
          type: e,
          listener: t,
          optionsOrUseCapture: n,
          attachedListener: h,
          cleanup: l
        }), p(
          this._fragmentFiber.child,
          !1,
          b0,
          e,
          h,
          a
        );
      }
      this._eventListeners = u;
    }
  };
  function b0(e, t, n, a) {
    return I(e).addEventListener(
      t,
      n,
      a
    ), !1;
  }
  Gt.prototype.removeEventListener = function(e, t, n) {
    var a = this._eventListeners;
    if (a !== null && (t = wm(
      a,
      e,
      t,
      n
    ), t !== -1)) {
      var l = a[t];
      n = l.attachedListener;
      var u = l.cleanup;
      l = Il(l.optionsOrUseCapture), p(
        this._fragmentFiber.child,
        !1,
        _0,
        e,
        n,
        l
      ), a.splice(t, 1), u !== null && u();
    }
  };
  function _0(e, t, n, a) {
    return I(e).removeEventListener(
      t,
      n,
      a
    ), !1;
  }
  function Il(e) {
    return e != null && typeof e != "boolean" && (e.once === !0 || e.signal instanceof AbortSignal) ? { capture: e.capture, passive: e.passive } : e;
  }
  function qm(e) {
    return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
  }
  function wm(e, t, n, a) {
    if (e.length === 0) return -1;
    a = qm(a);
    for (var l = 0; l < e.length; l++) {
      var u = e[l];
      if (u.type === t && u.listener === n && qm(u.optionsOrUseCapture) === a)
        return l;
    }
    return -1;
  }
  Gt.prototype.dispatchEvent = function(e) {
    var t = C(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = I(t);
    var n = this._eventListeners;
    if (n !== null && 0 < n.length || !e.bubbles) {
      var a = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (n)
        for (var l = 0; l < n.length; l++) {
          var u = n[l];
          a.addEventListener(
            u.type,
            u.attachedListener,
            Il(u.optionsOrUseCapture)
          );
        }
      if (t.appendChild(a), e = a.dispatchEvent(e), n)
        for (l = 0; l < n.length; l++)
          u = n[l], a.removeEventListener(
            u.type,
            u.attachedListener,
            Il(u.optionsOrUseCapture)
          );
      return t.removeChild(a), e;
    }
    return t.dispatchEvent(e);
  }, Gt.prototype.focus = function(e) {
    p(
      this._fragmentFiber.child,
      !0,
      Hm,
      e,
      void 0,
      void 0
    );
  };
  function Hm(e, t) {
    return e.tag === 6 ? !1 : (e = I(e), R0(e, t));
  }
  Gt.prototype.focusLast = function(e) {
    var t = [];
    p(
      this._fragmentFiber.child,
      !0,
      ro,
      t,
      void 0,
      void 0
    );
    for (var n = t.length - 1; 0 <= n && !Hm(t[n], e); n--) ;
  };
  function ro(e, t) {
    return t.push(e), !1;
  }
  Gt.prototype.blur = function() {
    var e = C(
      this._fragmentFiber
    );
    e !== null && (e = I(e), e = Hi(e).activeElement, e !== null && p(
      this._fragmentFiber.child,
      !1,
      S0,
      e,
      void 0,
      void 0
    ));
  };
  function S0(e, t) {
    return e.tag === 6 ? !1 : (e = I(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
  }
  Gt.prototype.observeUsing = function(e) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), p(
      this._fragmentFiber.child,
      !1,
      T0,
      e,
      void 0,
      void 0
    );
  };
  function T0(e, t) {
    return e.tag === 6 || (e = I(e), t.observe(e)), !1;
  }
  Gt.prototype.unobserveUsing = function(e) {
    var t = this._observers;
    if (t !== null && t.has(e)) {
      t.delete(e), p(
        this._fragmentFiber.child,
        !1,
        x0,
        e,
        void 0,
        void 0
      );
      for (var n = t = 0; n < hn.length; n++) {
        var a = hn[n];
        a.fragmentInstance === this && a.observer === e ? e.unobserve(a.instance) : hn[t++] = a;
      }
      hn.length = t;
    }
  };
  function x0(e, t) {
    return e.tag === 6 || (e = I(e), t.unobserve(e)), !1;
  }
  var hn = [], oo = !1;
  function A0(e, t, n) {
    hn.push({
      fragmentInstance: e,
      observer: t,
      instance: n
    }), oo || (oo = !0, D0(function() {
      oo = !1;
      var a = hn;
      hn = [];
      for (var l = 0; l < a.length; l++) {
        var u = a[l];
        u.observer.unobserve(u.instance);
      }
    }));
  }
  Gt.prototype.getClientRects = function() {
    var e = [];
    return p(
      this._fragmentFiber.child,
      !1,
      E0,
      e,
      void 0,
      void 0
    ), e;
  };
  function E0(e, t) {
    if (e.tag === 6) {
      e = e.stateNode;
      var n = e.ownerDocument.createRange();
      n.selectNodeContents(e), t.push.apply(t, n.getClientRects());
    } else
      e = I(e), t.push.apply(t, e.getClientRects());
    return !1;
  }
  Gt.prototype.getRootNode = function(e) {
    var t = C(
      this._fragmentFiber
    );
    return t === null ? this : I(t).getRootNode(e);
  }, Gt.prototype.compareDocumentPosition = function(e) {
    var t = C(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var n = [];
    p(
      this._fragmentFiber.child,
      !1,
      ro,
      n,
      void 0,
      void 0
    );
    var a = I(t);
    if (n.length === 0) {
      if (n = a, j(this._fragmentFiber)) {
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
      return n === e ? l = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (n = k(t)[1], n === null ? l = Node.DOCUMENT_POSITION_PRECEDING : (e = I(n).compareDocumentPosition(
        e
      ), l = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), l |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = I(n[0]), l = I(n[n.length - 1]);
    var u = j(this._fragmentFiber) ? t.parentElement : a;
    if (u == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = u.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, u = u.compareDocumentPosition(l) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var f = t.compareDocumentPosition(e), h = l.compareDocumentPosition(e), v = f & Node.DOCUMENT_POSITION_CONTAINED_BY || h & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return h = a && u && f & Node.DOCUMENT_POSITION_FOLLOWING && h & Node.DOCUMENT_POSITION_PRECEDING, t = a && t === e || u && l === e || v || h ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && t === e || !u && l === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : f, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || O0(
      t,
      this._fragmentFiber,
      n[0],
      n[n.length - 1],
      e
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function O0(e, t, n, a, l) {
    var u = Ca(l);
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
        for (u = t, t = C(t); u !== null; ) {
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
    return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!u) && !(t = u === n) && (t = Le(
      n,
      u,
      He
    ), t === null ? t = !1 : (p(
      t,
      !0,
      G,
      u,
      n
    ), u = B, B = null, t = u !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!u) && !(t = u === a) && (t = Le(
      a,
      u,
      He
    ), t === null ? t = !1 : (p(
      t,
      !0,
      ve,
      u,
      a
    ), u = B, te = B = null, t = u !== null)), t) : !1;
  }
  function Bm(e, t) {
    var n = e.ownerDocument.createRange();
    n.selectNodeContents(e), e = n.getBoundingClientRect(), window.scrollTo(
      window.scrollX + e.left,
      t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight
    );
  }
  Gt.prototype.scrollIntoView = function(e) {
    if (typeof e == "object") throw Error(r(566));
    var t = [];
    p(
      this._fragmentFiber.child,
      !1,
      ro,
      t,
      void 0,
      void 0
    );
    var n = e !== !1;
    if (t.length === 0) {
      var a = k(
        this._fragmentFiber
      );
      if (a = n ? a[1] || a[0] || C(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        e = I(a), Bm(e, n);
        return;
      }
      if (a = I(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          n = "host" in a ? a.host : null, n !== null && n.scrollIntoView(e);
          return;
        }
        a.scrollIntoView(e);
      }
    }
    for (a = n ? t.length - 1 : 0; a !== (n ? -1 : t.length); ) {
      var l = t[a];
      l.tag === 6 ? (l = I(l), Bm(l, n)) : I(l).scrollIntoView(e), a += n ? -1 : 1;
    }
  };
  function M0(e, t) {
    return e = I(e), Im(e, t), !1;
  }
  function Im(e, t) {
    e.reactFragments == null && (e.reactFragments = /* @__PURE__ */ new Set()), e.reactFragments.add(t);
  }
  function Zm(e, t) {
    var n = t._eventListeners;
    if (n !== null)
      for (var a = 0; a < n.length; a++) {
        var l = n[a];
        e.addEventListener(
          l.type,
          l.attachedListener,
          Il(l.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(u) {
      for (var f = 0, h = 0; h < hn.length; h++) {
        var v = hn[h];
        (v.fragmentInstance !== t || v.observer !== u || v.instance !== e) && (hn[f++] = v);
      }
      hn.length = f, u.observe(e);
    }), Im(e, t));
  }
  function z0(e, t) {
    var n = t._eventListeners;
    if (n !== null)
      for (var a = 0; a < n.length; a++) {
        var l = n[a];
        e.removeEventListener(
          l.type,
          l.attachedListener,
          Il(l.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(u) {
      typeof u.rootMargin == "string" ? A0(
        t,
        u,
        e
      ) : u.unobserve(e);
    }), e.reactFragments != null && e.reactFragments.delete(t));
  }
  function fo(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var n = t;
      switch (t = t.nextSibling, n.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          fo(n), ou(n);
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
  function N0(e, t, n, a) {
    for (; e.nodeType === 1; ) {
      var l = n;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!a && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (a) {
        if (!e[ni])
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
      if (e = en(e.nextSibling), e === null) break;
    }
    return null;
  }
  function C0(e, t, n) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = en(e.nextSibling), e === null)) return null;
    return e;
  }
  function Ym(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = en(e.nextSibling), e === null)) return null;
    return e;
  }
  function ho(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function mo(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function k0(e, t) {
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
  function en(e) {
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
  var go = null;
  function Vm(e) {
    e = e.nextSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var n = e.data;
        if (n === "/$" || n === "/&") {
          if (t === 0)
            return en(e.nextSibling);
          t--;
        } else
          n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function Lm(e) {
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
  function R0(e, t) {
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
  function D0(e) {
    Cm(function() {
      Cm(function(t) {
        return e(t);
      });
    });
  }
  function Gm(e, t, n) {
    switch (t = Hi(n), e) {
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
  function Xm(e, t, n) {
    for (var a in n) {
      var l = n[a];
      n.hasOwnProperty(a) && l != null && qe(e, t, a, null, c0, l);
    }
    n.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === vn && (e.onclick = null), ou(e);
  }
  function vo(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    ou(e);
  }
  var tn = /* @__PURE__ */ new Map(), Qm = /* @__PURE__ */ new Set();
  function Bi(e) {
    if (typeof e.getRootNode == "function") {
      var t = e.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  var Vn = le.d;
  le.d = {
    f: j0,
    r: U0,
    D: q0,
    C: w0,
    L: H0,
    m: B0,
    X: Z0,
    S: I0,
    M: Y0
  };
  function j0() {
    var e = Vn.f(), t = hs();
    return e || t;
  }
  function U0(e) {
    var t = il(e);
    t !== null && t.tag === 5 && t.type === "form" ? Jd(t) : Vn.r(e);
  }
  var Zl = typeof document > "u" ? null : document;
  function Km(e, t, n) {
    var a = Zl;
    if (a && typeof t == "string" && t) {
      var l = Qt(t);
      l = 'link[rel="' + e + '"][href="' + l + '"]', typeof n == "string" && (l += '[crossorigin="' + n + '"]'), Qm.has(l) || (Qm.add(l), e = { rel: e, crossOrigin: n, href: t }, a.querySelector(l) === null && (t = a.createElement("link"), gt(t, "link", e), ut(t), a.head.appendChild(t)));
    }
  }
  function q0(e) {
    Vn.D(e), Km("dns-prefetch", e, null);
  }
  function w0(e, t) {
    Vn.C(e, t), Km("preconnect", e, t);
  }
  function H0(e, t, n) {
    Vn.L(e, t, n);
    var a = Zl;
    if (a && e && t) {
      var l = 'link[rel="preload"][as="' + Qt(t) + '"]';
      t === "image" && n && n.imageSrcSet ? (l += '[imagesrcset="' + Qt(
        n.imageSrcSet
      ) + '"]', typeof n.imageSizes == "string" && (l += '[imagesizes="' + Qt(
        n.imageSizes
      ) + '"]')) : l += '[href="' + Qt(e) + '"]';
      var u = l;
      switch (t) {
        case "style":
          u = Yl(e);
          break;
        case "script":
          u = Vl(e);
      }
      if (!(tn.has(u) || (e = ae(
        {
          rel: "preload",
          href: t === "image" && n && n.imageSrcSet ? void 0 : e,
          as: t
        },
        n
      ), tn.set(u, e), a.querySelector(l) !== null || t === "style" && a.querySelector(Ii(u)) || t === "script" && a.querySelector(Zi(u))))) {
        var f = a.createElement("link");
        gt(f, "link", e), t === "style" && (f[ru] = !0, f.onload = f.onerror = function() {
          sf(f);
        }), ut(f), a.head.appendChild(f);
      }
    }
  }
  function B0(e, t) {
    Vn.m(e, t);
    var n = Zl;
    if (n && e) {
      var a = t && typeof t.as == "string" ? t.as : "script", l = 'link[rel="modulepreload"][as="' + Qt(a) + '"][href="' + Qt(e) + '"]', u = l;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          u = Vl(e);
      }
      if (!tn.has(u) && (e = ae({ rel: "modulepreload", href: e }, t), tn.set(u, e), n.querySelector(l) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (n.querySelector(Zi(u)))
              return;
        }
        a = n.createElement("link"), gt(a, "link", e), ut(a), n.head.appendChild(a);
      }
    }
  }
  function I0(e, t, n) {
    Vn.S(e, t, n);
    var a = Zl;
    if (a && e) {
      var l = ul(a).hoistableStyles, u = Yl(e);
      t = t || "default";
      var f = l.get(u);
      if (!f) {
        var h = { loading: 0, preload: null };
        if (f = a.querySelector(
          Ii(u)
        ))
          h.loading = 5;
        else {
          e = ae(
            { rel: "stylesheet", href: e, "data-precedence": t },
            n
          ), (n = tn.get(u)) && yo(e, n);
          var v = f = a.createElement("link");
          ut(v), gt(v, "link", e), v._p = new Promise(function(E, N) {
            v.onload = E, v.onerror = N;
          }), v.addEventListener("load", function() {
            h.loading |= 1;
          }), v.addEventListener("error", function() {
            h.loading |= 2;
          }), h.loading |= 4, _s(f, t, a);
        }
        f = {
          type: "stylesheet",
          instance: f,
          count: 1,
          state: h
        }, l.set(u, f);
      }
    }
  }
  function Z0(e, t) {
    Vn.X(e, t);
    var n = Zl;
    if (n && e) {
      var a = ul(n).hoistableScripts, l = Vl(e), u = a.get(l);
      u || (u = n.querySelector(Zi(l)), u || (e = ae({ src: e, async: !0 }, t), (t = tn.get(l)) && po(e, t), u = n.createElement("script"), ut(u), gt(u, "link", e), n.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, a.set(l, u));
    }
  }
  function Y0(e, t) {
    Vn.M(e, t);
    var n = Zl;
    if (n && e) {
      var a = ul(n).hoistableScripts, l = Vl(e), u = a.get(l);
      u || (u = n.querySelector(Zi(l)), u || (e = ae({ src: e, async: !0, type: "module" }, t), (t = tn.get(l)) && po(e, t), u = n.createElement("script"), ut(u), gt(u, "link", e), n.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, a.set(l, u));
    }
  }
  function Jm(e, t, n, a) {
    var l = (l = sn.current) ? Bi(l) : null;
    if (!l) throw Error(r(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof n.precedence == "string" && typeof n.href == "string" ? (n = Yl(n.href), t = ul(
          l
        ).hoistableStyles, a = t.get(n), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(n, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
          e = Yl(n.href);
          var u = ul(
            l
          ).hoistableStyles, f = u.get(e);
          if (f || (l = l.ownerDocument || l, f = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, u.set(e, f), (u = l.querySelector(
            Ii(e)
          )) ? u._p || (f.instance = u, f.state.loading = 5) : (u = tn.get(e), u || (u = {
            rel: "preload",
            as: "style",
            href: n.href,
            crossOrigin: n.crossOrigin,
            integrity: n.integrity,
            media: n.media,
            hrefLang: n.hrefLang,
            referrerPolicy: n.referrerPolicy
          }, tn.set(e, u)), V0(
            l,
            e,
            u,
            f.state
          ))), t && a === null)
            throw Error(r(528, ""));
          return f;
        }
        if (t && a !== null)
          throw Error(r(529, ""));
        return null;
      case "script":
        return t = n.async, n = n.src, typeof n == "string" && t && typeof t != "function" && typeof t != "symbol" ? (n = Vl(n), t = ul(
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
  function Yl(e) {
    return 'href="' + Qt(e) + '"';
  }
  function Ii(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function $m(e) {
    return ae({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function V0(e, t, n, a) {
    if (t = e.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[ru] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      t = e.createElement("link"), t[ru] = !0, t.onload = t.onerror = sf.bind(null, t), gt(t, "link", n), ut(t), e.head.appendChild(t);
    a.preload = t, t.addEventListener("load", function() {
      return a.loading |= 1;
    }), t.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function Vl(e) {
    return '[src="' + Qt(e) + '"]';
  }
  function Zi(e) {
    return "script[async]" + e;
  }
  function Fm(e, t, n) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var a = e.querySelector(
            'style[data-href~="' + Qt(n.href) + '"]'
          );
          if (a)
            return t.instance = a, ut(a), a;
          var l = ae({}, n, {
            "data-href": n.href,
            "data-precedence": n.precedence,
            href: null,
            precedence: null
          });
          return a = (e.ownerDocument || e).createElement(
            "style"
          ), ut(a), gt(a, "style", l), _s(a, n.precedence, e), t.instance = a;
        case "stylesheet":
          l = Yl(n.href);
          var u = e.querySelector(
            Ii(l)
          );
          if (u)
            return t.state.loading |= 4, t.instance = u, ut(u), u;
          a = $m(n), (l = tn.get(l)) && yo(a, l), u = (e.ownerDocument || e).createElement("link"), ut(u);
          var f = u;
          return f._p = new Promise(function(h, v) {
            f.onload = h, f.onerror = v;
          }), gt(u, "link", a), t.state.loading |= 4, _s(u, n.precedence, e), t.instance = u;
        case "script":
          return u = Vl(n.src), (l = e.querySelector(
            Zi(u)
          )) ? (t.instance = l, ut(l), l) : (a = n, (l = tn.get(u)) && (a = ae({}, n), po(a, l)), e = e.ownerDocument || e, l = e.createElement("script"), ut(l), gt(l, "link", a), e.head.appendChild(l), t.instance = l);
        case "void":
          return null;
        default:
          throw Error(r(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (a = t.instance, t.state.loading |= 4, _s(a, n.precedence, e));
    return t.instance;
  }
  function _s(e, t, n) {
    for (var a = n.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), l = a.length ? a[a.length - 1] : null, u = l, f = 0; f < a.length; f++) {
      var h = a[f];
      if (h.dataset.precedence === t) u = h;
      else if (u !== l) break;
    }
    u ? u.parentNode.insertBefore(e, u.nextSibling) : (t = n.nodeType === 9 ? n.head : n, t.insertBefore(e, t.firstChild));
  }
  function yo(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function po(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var Ss = null;
  function Wm(e, t, n) {
    if (Ss === null) {
      var a = /* @__PURE__ */ new Map(), l = Ss = /* @__PURE__ */ new Map();
      l.set(n, a);
    } else
      l = Ss, a = l.get(n), a || (a = /* @__PURE__ */ new Map(), l.set(n, a));
    if (a.has(e)) return a;
    for (a.set(e, null), n = n.getElementsByTagName(e), l = 0; l < n.length; l++) {
      var u = n[l];
      if (!(u[ni] || u[ot] || e === "link" && u.getAttribute("rel") === "stylesheet") && u.namespaceURI !== "http://www.w3.org/2000/svg") {
        var f = u.getAttribute(t) || "";
        f = e + f;
        var h = a.get(f);
        h ? h.push(u) : a.set(f, [u]);
      }
    }
    return a;
  }
  function bo(e, t, n) {
    e = e.ownerDocument || e, e.head.insertBefore(
      n,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function L0(e, t, n) {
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
  function Pm(e, t) {
    return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function eg(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function tg(e) {
    return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function ng(e, t) {
    typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += tg(t), e.suspenseyImages.push(t)), e = Q0.bind(e), t.decode().then(e, e));
  }
  function G0(e, t, n, a) {
    if (n.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (n.state.loading & 4) === 0) {
      if (n.instance === null) {
        var l = Yl(a.href), u = t.querySelector(
          Ii(l)
        );
        if (u) {
          t = u._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = Yi.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = u, ut(u);
          return;
        }
        u = t.ownerDocument || t, a = $m(a), (l = tn.get(l)) && yo(a, l), u = u.createElement("link"), ut(u);
        var f = u;
        f._p = new Promise(function(h, v) {
          f.onload = h, f.onerror = v;
        }), gt(u, "link", a), n.instance = u;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && (n.state.loading & 3) === 0 && (e.count++, n = Yi.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
    }
  }
  var Ts = 0;
  function X0(e, t) {
    return e.stylesheets && e.count === 0 && As(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
      var a = setTimeout(function() {
        if (e.stylesheets && As(e, e.stylesheets), e.unsuspend) {
          var u = e.unsuspend;
          e.unsuspend = null, u();
        }
      }, 6e4 + t);
      0 < e.imgBytes && Ts === 0 && (Ts = 62500 * o0());
      var l = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && As(e, e.stylesheets), e.unsuspend)) {
            var u = e.unsuspend;
            e.unsuspend = null, u();
          }
        },
        (e.imgBytes > Ts ? 50 : 800) + t
      );
      return e.unsuspend = n, function() {
        e.unsuspend = null, clearTimeout(a), clearTimeout(l);
      };
    } : null;
  }
  function ag(e) {
    if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
      if (e.stylesheets) As(e, e.stylesheets);
      else if (e.unsuspend) {
        var t = e.unsuspend;
        e.unsuspend = null, t();
      }
    }
  }
  function Yi() {
    this.count--, ag(this);
  }
  function Q0() {
    this.imgCount--, ag(this);
  }
  var xs = null;
  function As(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, xs = /* @__PURE__ */ new Map(), t.forEach(K0, e), xs = null, Yi.call(e));
  }
  function K0(e, t) {
    if (!(t.state.loading & 4)) {
      var n = xs.get(e);
      if (n) var a = n.get(null);
      else {
        n = /* @__PURE__ */ new Map(), xs.set(e, n);
        for (var l = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), u = 0; u < l.length; u++) {
          var f = l[u];
          (f.nodeName === "LINK" || f.getAttribute("media") !== "not all") && (n.set(f.dataset.precedence, f), a = f);
        }
        a && n.set(null, a);
      }
      l = t.instance, f = l.getAttribute("data-precedence"), u = n.get(f) || a, u === a && n.set(null, l), n.set(f, l), this.count++, a = Yi.bind(this), l.addEventListener("load", a), l.addEventListener("error", a), u ? u.parentNode.insertBefore(l, u.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(l, e.firstChild)), t.state.loading |= 4;
    }
  }
  var Ll = {
    $$typeof: ke,
    Provider: null,
    Consumer: null,
    _currentValue: ln,
    _currentValue2: ln,
    _threadCount: 0
  };
  function J0(e, t, n, a, l, u, f, h, v) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Ws(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Ws(0), this.hiddenUpdates = Ws(null), this.identifierPrefix = a, this.onUncaughtError = l, this.onCaughtError = u, this.onRecoverableError = f, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = v, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function lg(e, t, n, a, l, u, f, h, v, E, N, D) {
    return e = new J0(
      e,
      t,
      n,
      f,
      v,
      E,
      N,
      D,
      h
    ), t = 1, u === !0 && (t |= 24), u = Mt(3, null, null, t), e.current = u, u.stateNode = e, t = Dc(), t.refCount++, e.pooledCache = t, t.refCount++, u.memoizedState = {
      element: a,
      isDehydrated: n,
      cache: t
    }, wc(u), e;
  }
  function ig(e) {
    return e ? (e = vl, e) : vl;
  }
  function ug(e, t, n, a, l, u) {
    l = ig(l), a.context === null ? a.context = l : a.pendingContext = l, a = sa(t), a.payload = { element: n }, u = u === void 0 ? null : u, u !== null && (a.callback = u), n = ca(e, a, t), n !== null && (kt(n, e, t), bi(n, e, t));
  }
  function sg(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function _o(e, t) {
    sg(e, t), (e = e.alternate) && sg(e, t);
  }
  function cg(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = ja(e, 67108864);
      t !== null && kt(t, e, 67108864), _o(e, 67108864);
    }
  }
  function rg(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Lt();
      t = Ps(t);
      var n = ja(e, t);
      n !== null && kt(n, e, t), _o(e, t);
    }
  }
  var Gl = !0;
  function $0(e, t, n, a) {
    var l = $.T;
    $.T = null;
    var u = le.p;
    try {
      le.p = 2, So(e, t, n, a);
    } finally {
      le.p = u, $.T = l;
    }
  }
  function F0(e, t, n, a) {
    var l = $.T;
    $.T = null;
    var u = le.p;
    try {
      le.p = 8, So(e, t, n, a);
    } finally {
      le.p = u, $.T = l;
    }
  }
  function So(e, t, n, a) {
    if (Gl) {
      var l = To(a);
      if (l === null)
        to(
          e,
          t,
          a,
          Es,
          n
        ), fg(e, a);
      else if (P0(
        l,
        e,
        t,
        n,
        a
      ))
        a.stopPropagation();
      else if (fg(e, a), t & 4 && -1 < W0.indexOf(e)) {
        for (; l !== null; ) {
          var u = il(l);
          if (u !== null)
            switch (u.tag) {
              case 3:
                if (u = u.stateNode, u.current.memoizedState.isDehydrated) {
                  var f = Na(u.pendingLanes);
                  if (f !== 0) {
                    var h = u;
                    for (h.pendingLanes |= 2, h.entangledLanes |= 2; f; ) {
                      var v = 1 << 31 - wt(f);
                      h.entanglements[1] |= v, f &= ~v;
                    }
                    On(u), (Ne & 6) === 0 && (os = Ut() + 500, Ui(0));
                  }
                }
                break;
              case 31:
              case 13:
                h = ja(u, 2), h !== null && kt(h, u, 2), hs(), _o(u, 2);
            }
          if (u = To(a), u === null && to(
            e,
            t,
            a,
            Es,
            n
          ), u === l) break;
          l = u;
        }
        l !== null && a.stopPropagation();
      } else
        to(
          e,
          t,
          a,
          null,
          n
        );
    }
  }
  function To(e) {
    return e = uc(e), xo(e);
  }
  var Es = null;
  function xo(e) {
    if (Es = null, e = Ca(e), e !== null) {
      var t = d(e);
      if (t === null) e = null;
      else {
        var n = t.tag;
        if (n === 13) {
          if (e = g(t), e !== null) return e;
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
    return Es = e, null;
  }
  function og(e) {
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
        switch (ov()) {
          case Ko:
            return 2;
          case Jo:
            return 8;
          case lu:
          case fv:
            return 32;
          case $o:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Ao = !1, _a = null, Sa = null, Ta = null, Vi = /* @__PURE__ */ new Map(), Li = /* @__PURE__ */ new Map(), xa = [], W0 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function fg(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        _a = null;
        break;
      case "dragenter":
      case "dragleave":
        Sa = null;
        break;
      case "mouseover":
      case "mouseout":
        Ta = null;
        break;
      case "pointerover":
      case "pointerout":
        Vi.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Li.delete(t.pointerId);
    }
  }
  function Gi(e, t, n, a, l, u) {
    return e === null || e.nativeEvent !== u ? (e = {
      blockedOn: t,
      domEventName: n,
      eventSystemFlags: a,
      nativeEvent: u,
      targetContainers: [l]
    }, t !== null && (t = il(t), t !== null && cg(t)), e) : (e.eventSystemFlags |= a, t = e.targetContainers, l !== null && t.indexOf(l) === -1 && t.push(l), e);
  }
  function P0(e, t, n, a, l) {
    switch (t) {
      case "focusin":
        return _a = Gi(
          _a,
          e,
          t,
          n,
          a,
          l
        ), !0;
      case "dragenter":
        return Sa = Gi(
          Sa,
          e,
          t,
          n,
          a,
          l
        ), !0;
      case "mouseover":
        return Ta = Gi(
          Ta,
          e,
          t,
          n,
          a,
          l
        ), !0;
      case "pointerover":
        var u = l.pointerId;
        return Vi.set(
          u,
          Gi(
            Vi.get(u) || null,
            e,
            t,
            n,
            a,
            l
          )
        ), !0;
      case "gotpointercapture":
        return u = l.pointerId, Li.set(
          u,
          Gi(
            Li.get(u) || null,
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
  function dg(e) {
    var t = Ca(e.target);
    if (t !== null) {
      var n = d(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = g(n), t !== null) {
            e.blockedOn = t, af(e.priority, function() {
              rg(n);
            });
            return;
          }
        } else if (t === 31) {
          if (t = m(n), t !== null) {
            e.blockedOn = t, af(e.priority, function() {
              rg(n);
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
  function Os(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = To(e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var a = new n.constructor(
          n.type,
          n
        );
        ic = a, n.target.dispatchEvent(a), ic = null;
      } else
        return t = il(n), t !== null && cg(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function hg(e, t, n) {
    Os(e) && n.delete(t);
  }
  function ep() {
    Ao = !1, _a !== null && Os(_a) && (_a = null), Sa !== null && Os(Sa) && (Sa = null), Ta !== null && Os(Ta) && (Ta = null), Vi.forEach(hg), Li.forEach(hg);
  }
  function Ms(e, t) {
    e.blockedOn === t && (e.blockedOn = null, Ao || (Ao = !0, c.unstable_scheduleCallback(
      c.unstable_NormalPriority,
      ep
    )));
  }
  var zs = null;
  function mg(e) {
    zs !== e && (zs = e, c.unstable_scheduleCallback(
      c.unstable_NormalPriority,
      function() {
        zs === e && (zs = null);
        for (var t = 0; t < e.length; t += 3) {
          var n = e[t], a = e[t + 1], l = e[t + 2];
          if (typeof a != "function") {
            if (xo(a || n) === null)
              continue;
            break;
          }
          var u = il(n);
          u !== null && (e.splice(t, 3), t -= 3, lr(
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
  function Xl(e) {
    function t(v) {
      return Ms(v, e);
    }
    _a !== null && Ms(_a, e), Sa !== null && Ms(Sa, e), Ta !== null && Ms(Ta, e), Vi.forEach(t), Li.forEach(t);
    for (var n = 0; n < xa.length; n++) {
      var a = xa[n];
      a.blockedOn === e && (a.blockedOn = null);
    }
    for (; 0 < xa.length && (n = xa[0], n.blockedOn === null); )
      dg(n), n.blockedOn === null && xa.shift();
    if (n = (e.ownerDocument || e).$$reactFormReplay, n != null)
      for (a = 0; a < n.length; a += 3) {
        var l = n[a], u = n[a + 1], f = l[Ot] || null;
        if (typeof u == "function")
          f || mg(n);
        else if (f) {
          var h = null;
          if (u && u.hasAttribute("formAction")) {
            if (l = u, f = u[Ot] || null)
              h = f.formAction;
            else if (xo(l) !== null) continue;
          } else h = f.action;
          typeof h == "function" ? n[a + 1] = h : (n.splice(a, 3), a -= 3), mg(n);
        }
      }
  }
  function gg() {
    function e(u) {
      u.canIntercept && u.info === "react-transition" && u.intercept({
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
  function Eo(e) {
    this._internalRoot = e;
  }
  Ns.prototype.render = Eo.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(r(409));
    var n = t.current, a = Lt();
    ug(n, a, e, t, null, null);
  }, Ns.prototype.unmount = Eo.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      ug(e.current, 2, null, e, null, null), hs(), t[ll] = null;
    }
  };
  function Ns(e) {
    this._internalRoot = e;
  }
  Ns.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = nf();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < xa.length && t !== 0 && t < xa[n].priority; n++) ;
      xa.splice(n, 0, e), n === 0 && dg(e);
    }
  };
  var vg = i.version;
  if (vg !== "19.3.1")
    throw Error(
      r(
        527,
        vg,
        "19.3.1"
      )
    );
  le.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(r(188)) : (e = Object.keys(e).join(","), Error(r(268, e)));
    return e = b(t), e = e !== null ? y(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var tp = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: $,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Cs = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Cs.isDisabled && Cs.supportsFiber)
      try {
        Pl = Cs.inject(
          tp
        ), qt = Cs;
      } catch {
      }
  }
  return Qi.createRoot = function(e, t) {
    if (!o(e)) throw Error(r(299));
    var n = !1, a = "", l = ih, u = uh, f = sh;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (a = t.identifierPrefix), t.onUncaughtError !== void 0 && (l = t.onUncaughtError), t.onCaughtError !== void 0 && (u = t.onCaughtError), t.onRecoverableError !== void 0 && (f = t.onRecoverableError)), t = lg(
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
      f,
      gg
    ), e[ll] = t.current, eo(e), new Eo(t);
  }, Qi.hydrateRoot = function(e, t, n) {
    if (!o(e)) throw Error(r(299));
    var a = !1, l = "", u = ih, f = uh, h = sh, v = null;
    return n != null && (n.unstable_strictMode === !0 && (a = !0), n.identifierPrefix !== void 0 && (l = n.identifierPrefix), n.onUncaughtError !== void 0 && (u = n.onUncaughtError), n.onCaughtError !== void 0 && (f = n.onCaughtError), n.onRecoverableError !== void 0 && (h = n.onRecoverableError), n.formState !== void 0 && (v = n.formState)), t = lg(
      e,
      1,
      !0,
      t,
      n ?? null,
      a,
      l,
      v,
      u,
      f,
      h,
      gg
    ), t.context = ig(null), n = t.current, a = Lt(), a = Ps(a), l = sa(a), l.callback = null, ca(n, l, a), n = a, t.current.lanes = n, ti(t, n), On(t), e[ll] = t.current, eo(e), new Ns(t);
  }, Qi.version = "19.3.1", Qi;
}
var Og;
function dp() {
  if (Og) return Mo.exports;
  Og = 1;
  function c() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c);
      } catch (i) {
        console.error(i);
      }
  }
  return c(), Mo.exports = fp(), Mo.exports;
}
var hp = dp();
const Ji = 1;
var Me;
(function(c) {
  c.assertEqual = (o) => {
  };
  function i(o) {
  }
  c.assertIs = i;
  function s(o) {
    throw new Error();
  }
  c.assertNever = s, c.arrayToEnum = (o) => {
    const d = {};
    for (const g of o)
      d[g] = g;
    return d;
  }, c.getValidEnumValues = (o) => {
    const d = c.objectKeys(o).filter((m) => typeof o[o[m]] != "number"), g = {};
    for (const m of d)
      g[m] = o[m];
    return c.objectValues(g);
  }, c.objectValues = (o) => c.objectKeys(o).map(function(d) {
    return o[d];
  }), c.objectKeys = typeof Object.keys == "function" ? (o) => Object.keys(o) : (o) => {
    const d = [];
    for (const g in o)
      Object.prototype.hasOwnProperty.call(o, g) && d.push(g);
    return d;
  }, c.find = (o, d) => {
    for (const g of o)
      if (d(g))
        return g;
  }, c.isInteger = typeof Number.isInteger == "function" ? (o) => Number.isInteger(o) : (o) => typeof o == "number" && Number.isFinite(o) && Math.floor(o) === o;
  function r(o, d = " | ") {
    return o.map((g) => typeof g == "string" ? \`'\${g}'\` : g).join(d);
  }
  c.joinValues = r, c.jsonStringifyReplacer = (o, d) => typeof d == "bigint" ? d.toString() : d;
})(Me || (Me = {}));
var Mg;
(function(c) {
  c.mergeShapes = (i, s) => ({
    ...i,
    ...s
    // second overwrites first
  });
})(Mg || (Mg = {}));
const X = Me.arrayToEnum([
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
]), Ea = (c) => {
  switch (typeof c) {
    case "undefined":
      return X.undefined;
    case "string":
      return X.string;
    case "number":
      return Number.isNaN(c) ? X.nan : X.number;
    case "boolean":
      return X.boolean;
    case "function":
      return X.function;
    case "bigint":
      return X.bigint;
    case "symbol":
      return X.symbol;
    case "object":
      return Array.isArray(c) ? X.array : c === null ? X.null : c.then && typeof c.then == "function" && c.catch && typeof c.catch == "function" ? X.promise : typeof Map < "u" && c instanceof Map ? X.map : typeof Set < "u" && c instanceof Set ? X.set : typeof Date < "u" && c instanceof Date ? X.date : X.object;
    default:
      return X.unknown;
  }
}, H = Me.arrayToEnum([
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
class Jn extends Error {
  get errors() {
    return this.issues;
  }
  constructor(i) {
    super(), this.issues = [], this.addIssue = (r) => {
      this.issues = [...this.issues, r];
    }, this.addIssues = (r = []) => {
      this.issues = [...this.issues, ...r];
    };
    const s = new.target.prototype;
    Object.setPrototypeOf ? Object.setPrototypeOf(this, s) : this.__proto__ = s, this.name = "ZodError", this.issues = i;
  }
  format(i) {
    const s = i || function(d) {
      return d.message;
    }, r = { _errors: [] }, o = (d) => {
      for (const g of d.issues)
        if (g.code === "invalid_union")
          g.unionErrors.map(o);
        else if (g.code === "invalid_return_type")
          o(g.returnTypeError);
        else if (g.code === "invalid_arguments")
          o(g.argumentsError);
        else if (g.path.length === 0)
          r._errors.push(s(g));
        else {
          let m = r, x = 0;
          for (; x < g.path.length; ) {
            const b = g.path[x];
            x === g.path.length - 1 ? (m[b] = m[b] || { _errors: [] }, m[b]._errors.push(s(g))) : m[b] = m[b] || { _errors: [] }, m = m[b], x++;
          }
        }
    };
    return o(this), r;
  }
  static assert(i) {
    if (!(i instanceof Jn))
      throw new Error(\`Not a ZodError: \${i}\`);
  }
  toString() {
    return this.message;
  }
  get message() {
    return JSON.stringify(this.issues, Me.jsonStringifyReplacer, 2);
  }
  get isEmpty() {
    return this.issues.length === 0;
  }
  flatten(i = (s) => s.message) {
    const s = {}, r = [];
    for (const o of this.issues)
      if (o.path.length > 0) {
        const d = o.path[0];
        s[d] = s[d] || [], s[d].push(i(o));
      } else
        r.push(i(o));
    return { formErrors: r, fieldErrors: s };
  }
  get formErrors() {
    return this.flatten();
  }
}
Jn.create = (c) => new Jn(c);
const jo = (c, i) => {
  let s;
  switch (c.code) {
    case H.invalid_type:
      c.received === X.undefined ? s = "Required" : s = \`Expected \${c.expected}, received \${c.received}\`;
      break;
    case H.invalid_literal:
      s = \`Invalid literal value, expected \${JSON.stringify(c.expected, Me.jsonStringifyReplacer)}\`;
      break;
    case H.unrecognized_keys:
      s = \`Unrecognized key(s) in object: \${Me.joinValues(c.keys, ", ")}\`;
      break;
    case H.invalid_union:
      s = "Invalid input";
      break;
    case H.invalid_union_discriminator:
      s = \`Invalid discriminator value. Expected \${Me.joinValues(c.options)}\`;
      break;
    case H.invalid_enum_value:
      s = \`Invalid enum value. Expected \${Me.joinValues(c.options)}, received '\${c.received}'\`;
      break;
    case H.invalid_arguments:
      s = "Invalid function arguments";
      break;
    case H.invalid_return_type:
      s = "Invalid function return type";
      break;
    case H.invalid_date:
      s = "Invalid date";
      break;
    case H.invalid_string:
      typeof c.validation == "object" ? "includes" in c.validation ? (s = \`Invalid input: must include "\${c.validation.includes}"\`, typeof c.validation.position == "number" && (s = \`\${s} at one or more positions greater than or equal to \${c.validation.position}\`)) : "startsWith" in c.validation ? s = \`Invalid input: must start with "\${c.validation.startsWith}"\` : "endsWith" in c.validation ? s = \`Invalid input: must end with "\${c.validation.endsWith}"\` : Me.assertNever(c.validation) : c.validation !== "regex" ? s = \`Invalid \${c.validation}\` : s = "Invalid";
      break;
    case H.too_small:
      c.type === "array" ? s = \`Array must contain \${c.exact ? "exactly" : c.inclusive ? "at least" : "more than"} \${c.minimum} element(s)\` : c.type === "string" ? s = \`String must contain \${c.exact ? "exactly" : c.inclusive ? "at least" : "over"} \${c.minimum} character(s)\` : c.type === "number" ? s = \`Number must be \${c.exact ? "exactly equal to " : c.inclusive ? "greater than or equal to " : "greater than "}\${c.minimum}\` : c.type === "bigint" ? s = \`Number must be \${c.exact ? "exactly equal to " : c.inclusive ? "greater than or equal to " : "greater than "}\${c.minimum}\` : c.type === "date" ? s = \`Date must be \${c.exact ? "exactly equal to " : c.inclusive ? "greater than or equal to " : "greater than "}\${new Date(Number(c.minimum))}\` : s = "Invalid input";
      break;
    case H.too_big:
      c.type === "array" ? s = \`Array must contain \${c.exact ? "exactly" : c.inclusive ? "at most" : "less than"} \${c.maximum} element(s)\` : c.type === "string" ? s = \`String must contain \${c.exact ? "exactly" : c.inclusive ? "at most" : "under"} \${c.maximum} character(s)\` : c.type === "number" ? s = \`Number must be \${c.exact ? "exactly" : c.inclusive ? "less than or equal to" : "less than"} \${c.maximum}\` : c.type === "bigint" ? s = \`BigInt must be \${c.exact ? "exactly" : c.inclusive ? "less than or equal to" : "less than"} \${c.maximum}\` : c.type === "date" ? s = \`Date must be \${c.exact ? "exactly" : c.inclusive ? "smaller than or equal to" : "smaller than"} \${new Date(Number(c.maximum))}\` : s = "Invalid input";
      break;
    case H.custom:
      s = "Invalid input";
      break;
    case H.invalid_intersection_types:
      s = "Intersection results could not be merged";
      break;
    case H.not_multiple_of:
      s = \`Number must be a multiple of \${c.multipleOf}\`;
      break;
    case H.not_finite:
      s = "Number must be finite";
      break;
    default:
      s = i.defaultError, Me.assertNever(c);
  }
  return { message: s };
};
let mp = jo;
function gp() {
  return mp;
}
const vp = (c) => {
  const { data: i, path: s, errorMaps: r, issueData: o } = c, d = [...s, ...o.path || []], g = {
    ...o,
    path: d
  };
  if (o.message !== void 0)
    return {
      ...o,
      path: d,
      message: o.message
    };
  let m = "";
  const x = r.filter((b) => !!b).slice().reverse();
  for (const b of x)
    m = b(g, { data: i, defaultError: m }).message;
  return {
    ...o,
    path: d,
    message: m
  };
};
function V(c, i) {
  const s = gp(), r = vp({
    issueData: i,
    data: c.data,
    path: c.path,
    errorMaps: [
      c.common.contextualErrorMap,
      // contextual error map is first priority
      c.schemaErrorMap,
      // then schema-bound map if available
      s,
      // then global override map
      s === jo ? void 0 : jo
      // then global default map
    ].filter((o) => !!o)
  });
  c.common.issues.push(r);
}
class At {
  constructor() {
    this.value = "valid";
  }
  dirty() {
    this.value === "valid" && (this.value = "dirty");
  }
  abort() {
    this.value !== "aborted" && (this.value = "aborted");
  }
  static mergeArray(i, s) {
    const r = [];
    for (const o of s) {
      if (o.status === "aborted")
        return ie;
      o.status === "dirty" && i.dirty(), r.push(o.value);
    }
    return { status: i.value, value: r };
  }
  static async mergeObjectAsync(i, s) {
    const r = [];
    for (const o of s) {
      const d = await o.key, g = await o.value;
      r.push({
        key: d,
        value: g
      });
    }
    return At.mergeObjectSync(i, r);
  }
  static mergeObjectSync(i, s) {
    const r = {};
    for (const o of s) {
      const { key: d, value: g } = o;
      if (d.status === "aborted" || g.status === "aborted")
        return ie;
      d.status === "dirty" && i.dirty(), g.status === "dirty" && i.dirty(), d.value !== "__proto__" && (typeof g.value < "u" || o.alwaysSet) && (r[d.value] = g.value);
    }
    return { status: i.value, value: r };
  }
}
const ie = Object.freeze({
  status: "aborted"
}), Ki = (c) => ({ status: "dirty", value: c }), an = (c) => ({ status: "valid", value: c }), zg = (c) => c.status === "aborted", Ng = (c) => c.status === "dirty", $l = (c) => c.status === "valid", Ds = (c) => typeof Promise < "u" && c instanceof Promise;
var F;
(function(c) {
  c.errToObj = (i) => typeof i == "string" ? { message: i } : i || {}, c.toString = (i) => typeof i == "string" ? i : i?.message;
})(F || (F = {}));
class zn {
  constructor(i, s, r, o) {
    this._cachedPath = [], this.parent = i, this.data = s, this._path = r, this._key = o;
  }
  get path() {
    return this._cachedPath.length || (Array.isArray(this._key) ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath;
  }
}
const Cg = (c, i) => {
  if ($l(i))
    return { success: !0, data: i.value };
  if (!c.common.issues.length)
    throw new Error("Validation failed but no issues detected.");
  return {
    success: !1,
    get error() {
      if (this._error)
        return this._error;
      const s = new Jn(c.common.issues);
      return this._error = s, this._error;
    }
  };
};
function de(c) {
  if (!c)
    return {};
  const { errorMap: i, invalid_type_error: s, required_error: r, description: o } = c;
  if (i && (s || r))
    throw new Error(\`Can't use "invalid_type_error" or "required_error" in conjunction with custom error map.\`);
  return i ? { errorMap: i, description: o } : { errorMap: (g, m) => {
    const { message: x } = c;
    return g.code === "invalid_enum_value" ? { message: x ?? m.defaultError } : typeof m.data > "u" ? { message: x ?? r ?? m.defaultError } : g.code !== "invalid_type" ? { message: m.defaultError } : { message: x ?? s ?? m.defaultError };
  }, description: o };
}
class Ae {
  get description() {
    return this._def.description;
  }
  _getType(i) {
    return Ea(i.data);
  }
  _getOrReturnCtx(i, s) {
    return s || {
      common: i.parent.common,
      data: i.data,
      parsedType: Ea(i.data),
      schemaErrorMap: this._def.errorMap,
      path: i.path,
      parent: i.parent
    };
  }
  _processInputParams(i) {
    return {
      status: new At(),
      ctx: {
        common: i.parent.common,
        data: i.data,
        parsedType: Ea(i.data),
        schemaErrorMap: this._def.errorMap,
        path: i.path,
        parent: i.parent
      }
    };
  }
  _parseSync(i) {
    const s = this._parse(i);
    if (Ds(s))
      throw new Error("Synchronous parse encountered promise.");
    return s;
  }
  _parseAsync(i) {
    const s = this._parse(i);
    return Promise.resolve(s);
  }
  parse(i, s) {
    const r = this.safeParse(i, s);
    if (r.success)
      return r.data;
    throw r.error;
  }
  safeParse(i, s) {
    const r = {
      common: {
        issues: [],
        async: s?.async ?? !1,
        contextualErrorMap: s?.errorMap
      },
      path: s?.path || [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data: i,
      parsedType: Ea(i)
    }, o = this._parseSync({ data: i, path: r.path, parent: r });
    return Cg(r, o);
  }
  "~validate"(i) {
    const s = {
      common: {
        issues: [],
        async: !!this["~standard"].async
      },
      path: [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data: i,
      parsedType: Ea(i)
    };
    if (!this["~standard"].async)
      try {
        const r = this._parseSync({ data: i, path: [], parent: s });
        return $l(r) ? {
          value: r.value
        } : {
          issues: s.common.issues
        };
      } catch (r) {
        r?.message?.toLowerCase()?.includes("encountered") && (this["~standard"].async = !0), s.common = {
          issues: [],
          async: !0
        };
      }
    return this._parseAsync({ data: i, path: [], parent: s }).then((r) => $l(r) ? {
      value: r.value
    } : {
      issues: s.common.issues
    });
  }
  async parseAsync(i, s) {
    const r = await this.safeParseAsync(i, s);
    if (r.success)
      return r.data;
    throw r.error;
  }
  async safeParseAsync(i, s) {
    const r = {
      common: {
        issues: [],
        contextualErrorMap: s?.errorMap,
        async: !0
      },
      path: s?.path || [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data: i,
      parsedType: Ea(i)
    }, o = this._parse({ data: i, path: r.path, parent: r }), d = await (Ds(o) ? o : Promise.resolve(o));
    return Cg(r, d);
  }
  refine(i, s) {
    const r = (o) => typeof s == "string" || typeof s > "u" ? { message: s } : typeof s == "function" ? s(o) : s;
    return this._refinement((o, d) => {
      const g = i(o), m = () => d.addIssue({
        code: H.custom,
        ...r(o)
      });
      return typeof Promise < "u" && g instanceof Promise ? g.then((x) => x ? !0 : (m(), !1)) : g ? !0 : (m(), !1);
    });
  }
  refinement(i, s) {
    return this._refinement((r, o) => i(r) ? !0 : (o.addIssue(typeof s == "function" ? s(r, o) : s), !1));
  }
  _refinement(i) {
    return new tl({
      schema: this,
      typeName: ue.ZodEffects,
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
      validate: (s) => this["~validate"](s)
    };
  }
  optional() {
    return Kn.create(this, this._def);
  }
  nullable() {
    return nl.create(this, this._def);
  }
  nullish() {
    return this.nullable().optional();
  }
  array() {
    return Mn.create(this);
  }
  promise() {
    return Bs.create(this, this._def);
  }
  or(i) {
    return Us.create([this, i], this._def);
  }
  and(i) {
    return qs.create(this, i, this._def);
  }
  transform(i) {
    return new tl({
      ...de(this._def),
      schema: this,
      typeName: ue.ZodEffects,
      effect: { type: "transform", transform: i }
    });
  }
  default(i) {
    const s = typeof i == "function" ? i : () => i;
    return new Is({
      ...de(this._def),
      innerType: this,
      defaultValue: s,
      typeName: ue.ZodDefault
    });
  }
  brand() {
    return new ev({
      typeName: ue.ZodBranded,
      type: this,
      ...de(this._def)
    });
  }
  catch(i) {
    const s = typeof i == "function" ? i : () => i;
    return new Zs({
      ...de(this._def),
      innerType: this,
      catchValue: s,
      typeName: ue.ZodCatch
    });
  }
  describe(i) {
    const s = this.constructor;
    return new s({
      ...this._def,
      description: i
    });
  }
  pipe(i) {
    return Go.create(this, i);
  }
  readonly() {
    return Ys.create(this);
  }
  isOptional() {
    return this.safeParse(void 0).success;
  }
  isNullable() {
    return this.safeParse(null).success;
  }
}
const yp = /^c[^\\s-]{8,}$/i, pp = /^[0-9a-z]+$/, bp = /^[0-9A-HJKMNP-TV-Z]{26}$/i, _p = /^[0-9a-fA-F]{8}\\b-[0-9a-fA-F]{4}\\b-[0-9a-fA-F]{4}\\b-[0-9a-fA-F]{4}\\b-[0-9a-fA-F]{12}$/i, Sp = /^[a-z0-9_-]{21}$/i, Tp = /^[A-Za-z0-9-_]+\\.[A-Za-z0-9-_]+\\.[A-Za-z0-9-_]*$/, xp = /^[-+]?P(?!$)(?:(?:[-+]?\\d+Y)|(?:[-+]?\\d+[.,]\\d+Y$))?(?:(?:[-+]?\\d+M)|(?:[-+]?\\d+[.,]\\d+M$))?(?:(?:[-+]?\\d+W)|(?:[-+]?\\d+[.,]\\d+W$))?(?:(?:[-+]?\\d+D)|(?:[-+]?\\d+[.,]\\d+D$))?(?:T(?=[\\d+-])(?:(?:[-+]?\\d+H)|(?:[-+]?\\d+[.,]\\d+H$))?(?:(?:[-+]?\\d+M)|(?:[-+]?\\d+[.,]\\d+M$))?(?:[-+]?\\d+(?:[.,]\\d+)?S)?)??$/, Ap = /^(?!\\.)(?!.*\\.\\.)([A-Z0-9_'+\\-\\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\\-]*\\.)+[A-Z]{2,}$/i, Ep = "^(\\\\p{Extended_Pictographic}|\\\\p{Emoji_Component})+$";
let Ro;
const Op = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/, Mp = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\/(3[0-2]|[12]?[0-9])$/, zp = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/, Np = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/, Cp = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/, kp = /^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/, Fg = "((\\\\d\\\\d[2468][048]|\\\\d\\\\d[13579][26]|\\\\d\\\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\\\d|30)|(02)-(0[1-9]|1\\\\d|2[0-8])))", Rp = new RegExp(\`^\${Fg}$\`);
function Wg(c) {
  let i = "[0-5]\\\\d";
  c.precision ? i = \`\${i}\\\\.\\\\d{\${c.precision}}\` : c.precision == null && (i = \`\${i}(\\\\.\\\\d+)?\`);
  const s = c.precision ? "+" : "?";
  return \`([01]\\\\d|2[0-3]):[0-5]\\\\d(:\${i})\${s}\`;
}
function Dp(c) {
  return new RegExp(\`^\${Wg(c)}$\`);
}
function jp(c) {
  let i = \`\${Fg}T\${Wg(c)}\`;
  const s = [];
  return s.push(c.local ? "Z?" : "Z"), c.offset && s.push("([+-]\\\\d{2}:?\\\\d{2})"), i = \`\${i}(\${s.join("|")})\`, new RegExp(\`^\${i}$\`);
}
function Up(c, i) {
  return !!((i === "v4" || !i) && Op.test(c) || (i === "v6" || !i) && zp.test(c));
}
function qp(c, i) {
  if (!Tp.test(c))
    return !1;
  try {
    const [s] = c.split(".");
    if (!s)
      return !1;
    const r = s.replace(/-/g, "+").replace(/_/g, "/").padEnd(s.length + (4 - s.length % 4) % 4, "="), o = JSON.parse(atob(r));
    return !(typeof o != "object" || o === null || "typ" in o && o?.typ !== "JWT" || !o.alg || i && o.alg !== i);
  } catch {
    return !1;
  }
}
function wp(c, i) {
  return !!((i === "v4" || !i) && Mp.test(c) || (i === "v6" || !i) && Np.test(c));
}
class Qn extends Ae {
  _parse(i) {
    if (this._def.coerce && (i.data = String(i.data)), this._getType(i) !== X.string) {
      const d = this._getOrReturnCtx(i);
      return V(d, {
        code: H.invalid_type,
        expected: X.string,
        received: d.parsedType
      }), ie;
    }
    const r = new At();
    let o;
    for (const d of this._def.checks)
      if (d.kind === "min")
        i.data.length < d.value && (o = this._getOrReturnCtx(i, o), V(o, {
          code: H.too_small,
          minimum: d.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: d.message
        }), r.dirty());
      else if (d.kind === "max")
        i.data.length > d.value && (o = this._getOrReturnCtx(i, o), V(o, {
          code: H.too_big,
          maximum: d.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: d.message
        }), r.dirty());
      else if (d.kind === "length") {
        const g = i.data.length > d.value, m = i.data.length < d.value;
        (g || m) && (o = this._getOrReturnCtx(i, o), g ? V(o, {
          code: H.too_big,
          maximum: d.value,
          type: "string",
          inclusive: !0,
          exact: !0,
          message: d.message
        }) : m && V(o, {
          code: H.too_small,
          minimum: d.value,
          type: "string",
          inclusive: !0,
          exact: !0,
          message: d.message
        }), r.dirty());
      } else if (d.kind === "email")
        Ap.test(i.data) || (o = this._getOrReturnCtx(i, o), V(o, {
          validation: "email",
          code: H.invalid_string,
          message: d.message
        }), r.dirty());
      else if (d.kind === "emoji")
        Ro || (Ro = new RegExp(Ep, "u")), Ro.test(i.data) || (o = this._getOrReturnCtx(i, o), V(o, {
          validation: "emoji",
          code: H.invalid_string,
          message: d.message
        }), r.dirty());
      else if (d.kind === "uuid")
        _p.test(i.data) || (o = this._getOrReturnCtx(i, o), V(o, {
          validation: "uuid",
          code: H.invalid_string,
          message: d.message
        }), r.dirty());
      else if (d.kind === "nanoid")
        Sp.test(i.data) || (o = this._getOrReturnCtx(i, o), V(o, {
          validation: "nanoid",
          code: H.invalid_string,
          message: d.message
        }), r.dirty());
      else if (d.kind === "cuid")
        yp.test(i.data) || (o = this._getOrReturnCtx(i, o), V(o, {
          validation: "cuid",
          code: H.invalid_string,
          message: d.message
        }), r.dirty());
      else if (d.kind === "cuid2")
        pp.test(i.data) || (o = this._getOrReturnCtx(i, o), V(o, {
          validation: "cuid2",
          code: H.invalid_string,
          message: d.message
        }), r.dirty());
      else if (d.kind === "ulid")
        bp.test(i.data) || (o = this._getOrReturnCtx(i, o), V(o, {
          validation: "ulid",
          code: H.invalid_string,
          message: d.message
        }), r.dirty());
      else if (d.kind === "url")
        try {
          new URL(i.data);
        } catch {
          o = this._getOrReturnCtx(i, o), V(o, {
            validation: "url",
            code: H.invalid_string,
            message: d.message
          }), r.dirty();
        }
      else d.kind === "regex" ? (d.regex.lastIndex = 0, d.regex.test(i.data) || (o = this._getOrReturnCtx(i, o), V(o, {
        validation: "regex",
        code: H.invalid_string,
        message: d.message
      }), r.dirty())) : d.kind === "trim" ? i.data = i.data.trim() : d.kind === "includes" ? i.data.includes(d.value, d.position) || (o = this._getOrReturnCtx(i, o), V(o, {
        code: H.invalid_string,
        validation: { includes: d.value, position: d.position },
        message: d.message
      }), r.dirty()) : d.kind === "toLowerCase" ? i.data = i.data.toLowerCase() : d.kind === "toUpperCase" ? i.data = i.data.toUpperCase() : d.kind === "startsWith" ? i.data.startsWith(d.value) || (o = this._getOrReturnCtx(i, o), V(o, {
        code: H.invalid_string,
        validation: { startsWith: d.value },
        message: d.message
      }), r.dirty()) : d.kind === "endsWith" ? i.data.endsWith(d.value) || (o = this._getOrReturnCtx(i, o), V(o, {
        code: H.invalid_string,
        validation: { endsWith: d.value },
        message: d.message
      }), r.dirty()) : d.kind === "datetime" ? jp(d).test(i.data) || (o = this._getOrReturnCtx(i, o), V(o, {
        code: H.invalid_string,
        validation: "datetime",
        message: d.message
      }), r.dirty()) : d.kind === "date" ? Rp.test(i.data) || (o = this._getOrReturnCtx(i, o), V(o, {
        code: H.invalid_string,
        validation: "date",
        message: d.message
      }), r.dirty()) : d.kind === "time" ? Dp(d).test(i.data) || (o = this._getOrReturnCtx(i, o), V(o, {
        code: H.invalid_string,
        validation: "time",
        message: d.message
      }), r.dirty()) : d.kind === "duration" ? xp.test(i.data) || (o = this._getOrReturnCtx(i, o), V(o, {
        validation: "duration",
        code: H.invalid_string,
        message: d.message
      }), r.dirty()) : d.kind === "ip" ? Up(i.data, d.version) || (o = this._getOrReturnCtx(i, o), V(o, {
        validation: "ip",
        code: H.invalid_string,
        message: d.message
      }), r.dirty()) : d.kind === "jwt" ? qp(i.data, d.alg) || (o = this._getOrReturnCtx(i, o), V(o, {
        validation: "jwt",
        code: H.invalid_string,
        message: d.message
      }), r.dirty()) : d.kind === "cidr" ? wp(i.data, d.version) || (o = this._getOrReturnCtx(i, o), V(o, {
        validation: "cidr",
        code: H.invalid_string,
        message: d.message
      }), r.dirty()) : d.kind === "base64" ? Cp.test(i.data) || (o = this._getOrReturnCtx(i, o), V(o, {
        validation: "base64",
        code: H.invalid_string,
        message: d.message
      }), r.dirty()) : d.kind === "base64url" ? kp.test(i.data) || (o = this._getOrReturnCtx(i, o), V(o, {
        validation: "base64url",
        code: H.invalid_string,
        message: d.message
      }), r.dirty()) : Me.assertNever(d);
    return { status: r.value, value: i.data };
  }
  _regex(i, s, r) {
    return this.refinement((o) => i.test(o), {
      validation: s,
      code: H.invalid_string,
      ...F.errToObj(r)
    });
  }
  _addCheck(i) {
    return new Qn({
      ...this._def,
      checks: [...this._def.checks, i]
    });
  }
  email(i) {
    return this._addCheck({ kind: "email", ...F.errToObj(i) });
  }
  url(i) {
    return this._addCheck({ kind: "url", ...F.errToObj(i) });
  }
  emoji(i) {
    return this._addCheck({ kind: "emoji", ...F.errToObj(i) });
  }
  uuid(i) {
    return this._addCheck({ kind: "uuid", ...F.errToObj(i) });
  }
  nanoid(i) {
    return this._addCheck({ kind: "nanoid", ...F.errToObj(i) });
  }
  cuid(i) {
    return this._addCheck({ kind: "cuid", ...F.errToObj(i) });
  }
  cuid2(i) {
    return this._addCheck({ kind: "cuid2", ...F.errToObj(i) });
  }
  ulid(i) {
    return this._addCheck({ kind: "ulid", ...F.errToObj(i) });
  }
  base64(i) {
    return this._addCheck({ kind: "base64", ...F.errToObj(i) });
  }
  base64url(i) {
    return this._addCheck({
      kind: "base64url",
      ...F.errToObj(i)
    });
  }
  jwt(i) {
    return this._addCheck({ kind: "jwt", ...F.errToObj(i) });
  }
  ip(i) {
    return this._addCheck({ kind: "ip", ...F.errToObj(i) });
  }
  cidr(i) {
    return this._addCheck({ kind: "cidr", ...F.errToObj(i) });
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
      ...F.errToObj(i?.message)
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
      ...F.errToObj(i?.message)
    });
  }
  duration(i) {
    return this._addCheck({ kind: "duration", ...F.errToObj(i) });
  }
  regex(i, s) {
    return this._addCheck({
      kind: "regex",
      regex: i,
      ...F.errToObj(s)
    });
  }
  includes(i, s) {
    return this._addCheck({
      kind: "includes",
      value: i,
      position: s?.position,
      ...F.errToObj(s?.message)
    });
  }
  startsWith(i, s) {
    return this._addCheck({
      kind: "startsWith",
      value: i,
      ...F.errToObj(s)
    });
  }
  endsWith(i, s) {
    return this._addCheck({
      kind: "endsWith",
      value: i,
      ...F.errToObj(s)
    });
  }
  min(i, s) {
    return this._addCheck({
      kind: "min",
      value: i,
      ...F.errToObj(s)
    });
  }
  max(i, s) {
    return this._addCheck({
      kind: "max",
      value: i,
      ...F.errToObj(s)
    });
  }
  length(i, s) {
    return this._addCheck({
      kind: "length",
      value: i,
      ...F.errToObj(s)
    });
  }
  /**
   * Equivalent to \`.min(1)\`
   */
  nonempty(i) {
    return this.min(1, F.errToObj(i));
  }
  trim() {
    return new Qn({
      ...this._def,
      checks: [...this._def.checks, { kind: "trim" }]
    });
  }
  toLowerCase() {
    return new Qn({
      ...this._def,
      checks: [...this._def.checks, { kind: "toLowerCase" }]
    });
  }
  toUpperCase() {
    return new Qn({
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
    for (const s of this._def.checks)
      s.kind === "min" && (i === null || s.value > i) && (i = s.value);
    return i;
  }
  get maxLength() {
    let i = null;
    for (const s of this._def.checks)
      s.kind === "max" && (i === null || s.value < i) && (i = s.value);
    return i;
  }
}
Qn.create = (c) => new Qn({
  checks: [],
  typeName: ue.ZodString,
  coerce: c?.coerce ?? !1,
  ...de(c)
});
function Hp(c, i) {
  const s = (c.toString().split(".")[1] || "").length, r = (i.toString().split(".")[1] || "").length, o = s > r ? s : r, d = Number.parseInt(c.toFixed(o).replace(".", "")), g = Number.parseInt(i.toFixed(o).replace(".", ""));
  return d % g / 10 ** o;
}
class Fl extends Ae {
  constructor() {
    super(...arguments), this.min = this.gte, this.max = this.lte, this.step = this.multipleOf;
  }
  _parse(i) {
    if (this._def.coerce && (i.data = Number(i.data)), this._getType(i) !== X.number) {
      const d = this._getOrReturnCtx(i);
      return V(d, {
        code: H.invalid_type,
        expected: X.number,
        received: d.parsedType
      }), ie;
    }
    let r;
    const o = new At();
    for (const d of this._def.checks)
      d.kind === "int" ? Me.isInteger(i.data) || (r = this._getOrReturnCtx(i, r), V(r, {
        code: H.invalid_type,
        expected: "integer",
        received: "float",
        message: d.message
      }), o.dirty()) : d.kind === "min" ? (d.inclusive ? i.data < d.value : i.data <= d.value) && (r = this._getOrReturnCtx(i, r), V(r, {
        code: H.too_small,
        minimum: d.value,
        type: "number",
        inclusive: d.inclusive,
        exact: !1,
        message: d.message
      }), o.dirty()) : d.kind === "max" ? (d.inclusive ? i.data > d.value : i.data >= d.value) && (r = this._getOrReturnCtx(i, r), V(r, {
        code: H.too_big,
        maximum: d.value,
        type: "number",
        inclusive: d.inclusive,
        exact: !1,
        message: d.message
      }), o.dirty()) : d.kind === "multipleOf" ? Hp(i.data, d.value) !== 0 && (r = this._getOrReturnCtx(i, r), V(r, {
        code: H.not_multiple_of,
        multipleOf: d.value,
        message: d.message
      }), o.dirty()) : d.kind === "finite" ? Number.isFinite(i.data) || (r = this._getOrReturnCtx(i, r), V(r, {
        code: H.not_finite,
        message: d.message
      }), o.dirty()) : Me.assertNever(d);
    return { status: o.value, value: i.data };
  }
  gte(i, s) {
    return this.setLimit("min", i, !0, F.toString(s));
  }
  gt(i, s) {
    return this.setLimit("min", i, !1, F.toString(s));
  }
  lte(i, s) {
    return this.setLimit("max", i, !0, F.toString(s));
  }
  lt(i, s) {
    return this.setLimit("max", i, !1, F.toString(s));
  }
  setLimit(i, s, r, o) {
    return new Fl({
      ...this._def,
      checks: [
        ...this._def.checks,
        {
          kind: i,
          value: s,
          inclusive: r,
          message: F.toString(o)
        }
      ]
    });
  }
  _addCheck(i) {
    return new Fl({
      ...this._def,
      checks: [...this._def.checks, i]
    });
  }
  int(i) {
    return this._addCheck({
      kind: "int",
      message: F.toString(i)
    });
  }
  positive(i) {
    return this._addCheck({
      kind: "min",
      value: 0,
      inclusive: !1,
      message: F.toString(i)
    });
  }
  negative(i) {
    return this._addCheck({
      kind: "max",
      value: 0,
      inclusive: !1,
      message: F.toString(i)
    });
  }
  nonpositive(i) {
    return this._addCheck({
      kind: "max",
      value: 0,
      inclusive: !0,
      message: F.toString(i)
    });
  }
  nonnegative(i) {
    return this._addCheck({
      kind: "min",
      value: 0,
      inclusive: !0,
      message: F.toString(i)
    });
  }
  multipleOf(i, s) {
    return this._addCheck({
      kind: "multipleOf",
      value: i,
      message: F.toString(s)
    });
  }
  finite(i) {
    return this._addCheck({
      kind: "finite",
      message: F.toString(i)
    });
  }
  safe(i) {
    return this._addCheck({
      kind: "min",
      inclusive: !0,
      value: Number.MIN_SAFE_INTEGER,
      message: F.toString(i)
    })._addCheck({
      kind: "max",
      inclusive: !0,
      value: Number.MAX_SAFE_INTEGER,
      message: F.toString(i)
    });
  }
  get minValue() {
    let i = null;
    for (const s of this._def.checks)
      s.kind === "min" && (i === null || s.value > i) && (i = s.value);
    return i;
  }
  get maxValue() {
    let i = null;
    for (const s of this._def.checks)
      s.kind === "max" && (i === null || s.value < i) && (i = s.value);
    return i;
  }
  get isInt() {
    return !!this._def.checks.find((i) => i.kind === "int" || i.kind === "multipleOf" && Me.isInteger(i.value));
  }
  get isFinite() {
    let i = null, s = null;
    for (const r of this._def.checks) {
      if (r.kind === "finite" || r.kind === "int" || r.kind === "multipleOf")
        return !0;
      r.kind === "min" ? (s === null || r.value > s) && (s = r.value) : r.kind === "max" && (i === null || r.value < i) && (i = r.value);
    }
    return Number.isFinite(s) && Number.isFinite(i);
  }
}
Fl.create = (c) => new Fl({
  checks: [],
  typeName: ue.ZodNumber,
  coerce: c?.coerce || !1,
  ...de(c)
});
class Fi extends Ae {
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
    if (this._getType(i) !== X.bigint)
      return this._getInvalidInput(i);
    let r;
    const o = new At();
    for (const d of this._def.checks)
      d.kind === "min" ? (d.inclusive ? i.data < d.value : i.data <= d.value) && (r = this._getOrReturnCtx(i, r), V(r, {
        code: H.too_small,
        type: "bigint",
        minimum: d.value,
        inclusive: d.inclusive,
        message: d.message
      }), o.dirty()) : d.kind === "max" ? (d.inclusive ? i.data > d.value : i.data >= d.value) && (r = this._getOrReturnCtx(i, r), V(r, {
        code: H.too_big,
        type: "bigint",
        maximum: d.value,
        inclusive: d.inclusive,
        message: d.message
      }), o.dirty()) : d.kind === "multipleOf" ? i.data % d.value !== BigInt(0) && (r = this._getOrReturnCtx(i, r), V(r, {
        code: H.not_multiple_of,
        multipleOf: d.value,
        message: d.message
      }), o.dirty()) : Me.assertNever(d);
    return { status: o.value, value: i.data };
  }
  _getInvalidInput(i) {
    const s = this._getOrReturnCtx(i);
    return V(s, {
      code: H.invalid_type,
      expected: X.bigint,
      received: s.parsedType
    }), ie;
  }
  gte(i, s) {
    return this.setLimit("min", i, !0, F.toString(s));
  }
  gt(i, s) {
    return this.setLimit("min", i, !1, F.toString(s));
  }
  lte(i, s) {
    return this.setLimit("max", i, !0, F.toString(s));
  }
  lt(i, s) {
    return this.setLimit("max", i, !1, F.toString(s));
  }
  setLimit(i, s, r, o) {
    return new Fi({
      ...this._def,
      checks: [
        ...this._def.checks,
        {
          kind: i,
          value: s,
          inclusive: r,
          message: F.toString(o)
        }
      ]
    });
  }
  _addCheck(i) {
    return new Fi({
      ...this._def,
      checks: [...this._def.checks, i]
    });
  }
  positive(i) {
    return this._addCheck({
      kind: "min",
      value: BigInt(0),
      inclusive: !1,
      message: F.toString(i)
    });
  }
  negative(i) {
    return this._addCheck({
      kind: "max",
      value: BigInt(0),
      inclusive: !1,
      message: F.toString(i)
    });
  }
  nonpositive(i) {
    return this._addCheck({
      kind: "max",
      value: BigInt(0),
      inclusive: !0,
      message: F.toString(i)
    });
  }
  nonnegative(i) {
    return this._addCheck({
      kind: "min",
      value: BigInt(0),
      inclusive: !0,
      message: F.toString(i)
    });
  }
  multipleOf(i, s) {
    return this._addCheck({
      kind: "multipleOf",
      value: i,
      message: F.toString(s)
    });
  }
  get minValue() {
    let i = null;
    for (const s of this._def.checks)
      s.kind === "min" && (i === null || s.value > i) && (i = s.value);
    return i;
  }
  get maxValue() {
    let i = null;
    for (const s of this._def.checks)
      s.kind === "max" && (i === null || s.value < i) && (i = s.value);
    return i;
  }
}
Fi.create = (c) => new Fi({
  checks: [],
  typeName: ue.ZodBigInt,
  coerce: c?.coerce ?? !1,
  ...de(c)
});
class Uo extends Ae {
  _parse(i) {
    if (this._def.coerce && (i.data = !!i.data), this._getType(i) !== X.boolean) {
      const r = this._getOrReturnCtx(i);
      return V(r, {
        code: H.invalid_type,
        expected: X.boolean,
        received: r.parsedType
      }), ie;
    }
    return an(i.data);
  }
}
Uo.create = (c) => new Uo({
  typeName: ue.ZodBoolean,
  coerce: c?.coerce || !1,
  ...de(c)
});
class js extends Ae {
  _parse(i) {
    if (this._def.coerce && (i.data = new Date(i.data)), this._getType(i) !== X.date) {
      const d = this._getOrReturnCtx(i);
      return V(d, {
        code: H.invalid_type,
        expected: X.date,
        received: d.parsedType
      }), ie;
    }
    if (Number.isNaN(i.data.getTime())) {
      const d = this._getOrReturnCtx(i);
      return V(d, {
        code: H.invalid_date
      }), ie;
    }
    const r = new At();
    let o;
    for (const d of this._def.checks)
      d.kind === "min" ? i.data.getTime() < d.value && (o = this._getOrReturnCtx(i, o), V(o, {
        code: H.too_small,
        message: d.message,
        inclusive: !0,
        exact: !1,
        minimum: d.value,
        type: "date"
      }), r.dirty()) : d.kind === "max" ? i.data.getTime() > d.value && (o = this._getOrReturnCtx(i, o), V(o, {
        code: H.too_big,
        message: d.message,
        inclusive: !0,
        exact: !1,
        maximum: d.value,
        type: "date"
      }), r.dirty()) : Me.assertNever(d);
    return {
      status: r.value,
      value: new Date(i.data.getTime())
    };
  }
  _addCheck(i) {
    return new js({
      ...this._def,
      checks: [...this._def.checks, i]
    });
  }
  min(i, s) {
    return this._addCheck({
      kind: "min",
      value: i.getTime(),
      message: F.toString(s)
    });
  }
  max(i, s) {
    return this._addCheck({
      kind: "max",
      value: i.getTime(),
      message: F.toString(s)
    });
  }
  get minDate() {
    let i = null;
    for (const s of this._def.checks)
      s.kind === "min" && (i === null || s.value > i) && (i = s.value);
    return i != null ? new Date(i) : null;
  }
  get maxDate() {
    let i = null;
    for (const s of this._def.checks)
      s.kind === "max" && (i === null || s.value < i) && (i = s.value);
    return i != null ? new Date(i) : null;
  }
}
js.create = (c) => new js({
  checks: [],
  coerce: c?.coerce || !1,
  typeName: ue.ZodDate,
  ...de(c)
});
class kg extends Ae {
  _parse(i) {
    if (this._getType(i) !== X.symbol) {
      const r = this._getOrReturnCtx(i);
      return V(r, {
        code: H.invalid_type,
        expected: X.symbol,
        received: r.parsedType
      }), ie;
    }
    return an(i.data);
  }
}
kg.create = (c) => new kg({
  typeName: ue.ZodSymbol,
  ...de(c)
});
class qo extends Ae {
  _parse(i) {
    if (this._getType(i) !== X.undefined) {
      const r = this._getOrReturnCtx(i);
      return V(r, {
        code: H.invalid_type,
        expected: X.undefined,
        received: r.parsedType
      }), ie;
    }
    return an(i.data);
  }
}
qo.create = (c) => new qo({
  typeName: ue.ZodUndefined,
  ...de(c)
});
class wo extends Ae {
  _parse(i) {
    if (this._getType(i) !== X.null) {
      const r = this._getOrReturnCtx(i);
      return V(r, {
        code: H.invalid_type,
        expected: X.null,
        received: r.parsedType
      }), ie;
    }
    return an(i.data);
  }
}
wo.create = (c) => new wo({
  typeName: ue.ZodNull,
  ...de(c)
});
class Rg extends Ae {
  constructor() {
    super(...arguments), this._any = !0;
  }
  _parse(i) {
    return an(i.data);
  }
}
Rg.create = (c) => new Rg({
  typeName: ue.ZodAny,
  ...de(c)
});
class Dg extends Ae {
  constructor() {
    super(...arguments), this._unknown = !0;
  }
  _parse(i) {
    return an(i.data);
  }
}
Dg.create = (c) => new Dg({
  typeName: ue.ZodUnknown,
  ...de(c)
});
class Oa extends Ae {
  _parse(i) {
    const s = this._getOrReturnCtx(i);
    return V(s, {
      code: H.invalid_type,
      expected: X.never,
      received: s.parsedType
    }), ie;
  }
}
Oa.create = (c) => new Oa({
  typeName: ue.ZodNever,
  ...de(c)
});
class jg extends Ae {
  _parse(i) {
    if (this._getType(i) !== X.undefined) {
      const r = this._getOrReturnCtx(i);
      return V(r, {
        code: H.invalid_type,
        expected: X.void,
        received: r.parsedType
      }), ie;
    }
    return an(i.data);
  }
}
jg.create = (c) => new jg({
  typeName: ue.ZodVoid,
  ...de(c)
});
class Mn extends Ae {
  _parse(i) {
    const { ctx: s, status: r } = this._processInputParams(i), o = this._def;
    if (s.parsedType !== X.array)
      return V(s, {
        code: H.invalid_type,
        expected: X.array,
        received: s.parsedType
      }), ie;
    if (o.exactLength !== null) {
      const g = s.data.length > o.exactLength.value, m = s.data.length < o.exactLength.value;
      (g || m) && (V(s, {
        code: g ? H.too_big : H.too_small,
        minimum: m ? o.exactLength.value : void 0,
        maximum: g ? o.exactLength.value : void 0,
        type: "array",
        inclusive: !0,
        exact: !0,
        message: o.exactLength.message
      }), r.dirty());
    }
    if (o.minLength !== null && s.data.length < o.minLength.value && (V(s, {
      code: H.too_small,
      minimum: o.minLength.value,
      type: "array",
      inclusive: !0,
      exact: !1,
      message: o.minLength.message
    }), r.dirty()), o.maxLength !== null && s.data.length > o.maxLength.value && (V(s, {
      code: H.too_big,
      maximum: o.maxLength.value,
      type: "array",
      inclusive: !0,
      exact: !1,
      message: o.maxLength.message
    }), r.dirty()), s.common.async)
      return Promise.all([...s.data].map((g, m) => o.type._parseAsync(new zn(s, g, s.path, m)))).then((g) => At.mergeArray(r, g));
    const d = [...s.data].map((g, m) => o.type._parseSync(new zn(s, g, s.path, m)));
    return At.mergeArray(r, d);
  }
  get element() {
    return this._def.type;
  }
  min(i, s) {
    return new Mn({
      ...this._def,
      minLength: { value: i, message: F.toString(s) }
    });
  }
  max(i, s) {
    return new Mn({
      ...this._def,
      maxLength: { value: i, message: F.toString(s) }
    });
  }
  length(i, s) {
    return new Mn({
      ...this._def,
      exactLength: { value: i, message: F.toString(s) }
    });
  }
  nonempty(i) {
    return this.min(1, i);
  }
}
Mn.create = (c, i) => new Mn({
  type: c,
  minLength: null,
  maxLength: null,
  exactLength: null,
  typeName: ue.ZodArray,
  ...de(i)
});
function Kl(c) {
  if (c instanceof at) {
    const i = {};
    for (const s in c.shape) {
      const r = c.shape[s];
      i[s] = Kn.create(Kl(r));
    }
    return new at({
      ...c._def,
      shape: () => i
    });
  } else return c instanceof Mn ? new Mn({
    ...c._def,
    type: Kl(c.element)
  }) : c instanceof Kn ? Kn.create(Kl(c.unwrap())) : c instanceof nl ? nl.create(Kl(c.unwrap())) : c instanceof Pa ? Pa.create(c.items.map((i) => Kl(i))) : c;
}
class at extends Ae {
  constructor() {
    super(...arguments), this._cached = null, this.nonstrict = this.passthrough, this.augment = this.extend;
  }
  _getCached() {
    if (this._cached !== null)
      return this._cached;
    const i = this._def.shape(), s = Me.objectKeys(i);
    return this._cached = { shape: i, keys: s }, this._cached;
  }
  _parse(i) {
    if (this._getType(i) !== X.object) {
      const b = this._getOrReturnCtx(i);
      return V(b, {
        code: H.invalid_type,
        expected: X.object,
        received: b.parsedType
      }), ie;
    }
    const { status: r, ctx: o } = this._processInputParams(i), { shape: d, keys: g } = this._getCached(), m = [];
    if (!(this._def.catchall instanceof Oa && this._def.unknownKeys === "strip"))
      for (const b in o.data)
        g.includes(b) || m.push(b);
    const x = [];
    for (const b of g) {
      const y = d[b], p = o.data[b];
      x.push({
        key: { status: "valid", value: b },
        value: y._parse(new zn(o, p, o.path, b)),
        alwaysSet: b in o.data
      });
    }
    if (this._def.catchall instanceof Oa) {
      const b = this._def.unknownKeys;
      if (b === "passthrough")
        for (const y of m)
          x.push({
            key: { status: "valid", value: y },
            value: { status: "valid", value: o.data[y] }
          });
      else if (b === "strict")
        m.length > 0 && (V(o, {
          code: H.unrecognized_keys,
          keys: m
        }), r.dirty());
      else if (b !== "strip") throw new Error("Internal ZodObject error: invalid unknownKeys value.");
    } else {
      const b = this._def.catchall;
      for (const y of m) {
        const p = o.data[y];
        x.push({
          key: { status: "valid", value: y },
          value: b._parse(
            new zn(o, p, o.path, y)
            //, ctx.child(key), value, getParsedType(value)
          ),
          alwaysSet: y in o.data
        });
      }
    }
    return o.common.async ? Promise.resolve().then(async () => {
      const b = [];
      for (const y of x) {
        const p = await y.key, C = await y.value;
        b.push({
          key: p,
          value: C,
          alwaysSet: y.alwaysSet
        });
      }
      return b;
    }).then((b) => At.mergeObjectSync(r, b)) : At.mergeObjectSync(r, x);
  }
  get shape() {
    return this._def.shape();
  }
  strict(i) {
    return F.errToObj, new at({
      ...this._def,
      unknownKeys: "strict",
      ...i !== void 0 ? {
        errorMap: (s, r) => {
          const o = this._def.errorMap?.(s, r).message ?? r.defaultError;
          return s.code === "unrecognized_keys" ? {
            message: F.errToObj(i).message ?? o
          } : {
            message: o
          };
        }
      } : {}
    });
  }
  strip() {
    return new at({
      ...this._def,
      unknownKeys: "strip"
    });
  }
  passthrough() {
    return new at({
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
    return new at({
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
    return new at({
      unknownKeys: i._def.unknownKeys,
      catchall: i._def.catchall,
      shape: () => ({
        ...this._def.shape(),
        ...i._def.shape()
      }),
      typeName: ue.ZodObject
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
  setKey(i, s) {
    return this.augment({ [i]: s });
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
    return new at({
      ...this._def,
      catchall: i
    });
  }
  pick(i) {
    const s = {};
    for (const r of Me.objectKeys(i))
      i[r] && this.shape[r] && (s[r] = this.shape[r]);
    return new at({
      ...this._def,
      shape: () => s
    });
  }
  omit(i) {
    const s = {};
    for (const r of Me.objectKeys(this.shape))
      i[r] || (s[r] = this.shape[r]);
    return new at({
      ...this._def,
      shape: () => s
    });
  }
  /**
   * @deprecated
   */
  deepPartial() {
    return Kl(this);
  }
  partial(i) {
    const s = {};
    for (const r of Me.objectKeys(this.shape)) {
      const o = this.shape[r];
      i && !i[r] ? s[r] = o : s[r] = o.optional();
    }
    return new at({
      ...this._def,
      shape: () => s
    });
  }
  required(i) {
    const s = {};
    for (const r of Me.objectKeys(this.shape))
      if (i && !i[r])
        s[r] = this.shape[r];
      else {
        let d = this.shape[r];
        for (; d instanceof Kn; )
          d = d._def.innerType;
        s[r] = d;
      }
    return new at({
      ...this._def,
      shape: () => s
    });
  }
  keyof() {
    return Pg(Me.objectKeys(this.shape));
  }
}
at.create = (c, i) => new at({
  shape: () => c,
  unknownKeys: "strip",
  catchall: Oa.create(),
  typeName: ue.ZodObject,
  ...de(i)
});
at.strictCreate = (c, i) => new at({
  shape: () => c,
  unknownKeys: "strict",
  catchall: Oa.create(),
  typeName: ue.ZodObject,
  ...de(i)
});
at.lazycreate = (c, i) => new at({
  shape: c,
  unknownKeys: "strip",
  catchall: Oa.create(),
  typeName: ue.ZodObject,
  ...de(i)
});
class Us extends Ae {
  _parse(i) {
    const { ctx: s } = this._processInputParams(i), r = this._def.options;
    function o(d) {
      for (const m of d)
        if (m.result.status === "valid")
          return m.result;
      for (const m of d)
        if (m.result.status === "dirty")
          return s.common.issues.push(...m.ctx.common.issues), m.result;
      const g = d.map((m) => new Jn(m.ctx.common.issues));
      return V(s, {
        code: H.invalid_union,
        unionErrors: g
      }), ie;
    }
    if (s.common.async)
      return Promise.all(r.map(async (d) => {
        const g = {
          ...s,
          common: {
            ...s.common,
            issues: []
          },
          parent: null
        };
        return {
          result: await d._parseAsync({
            data: s.data,
            path: s.path,
            parent: g
          }),
          ctx: g
        };
      })).then(o);
    {
      let d;
      const g = [];
      for (const x of r) {
        const b = {
          ...s,
          common: {
            ...s.common,
            issues: []
          },
          parent: null
        }, y = x._parseSync({
          data: s.data,
          path: s.path,
          parent: b
        });
        if (y.status === "valid")
          return y;
        y.status === "dirty" && !d && (d = { result: y, ctx: b }), b.common.issues.length && g.push(b.common.issues);
      }
      if (d)
        return s.common.issues.push(...d.ctx.common.issues), d.result;
      const m = g.map((x) => new Jn(x));
      return V(s, {
        code: H.invalid_union,
        unionErrors: m
      }), ie;
    }
  }
  get options() {
    return this._def.options;
  }
}
Us.create = (c, i) => new Us({
  options: c,
  typeName: ue.ZodUnion,
  ...de(i)
});
const Gn = (c) => c instanceof Bo ? Gn(c.schema) : c instanceof tl ? Gn(c.innerType()) : c instanceof Hs ? [c.value] : c instanceof el ? c.options : c instanceof Io ? Me.objectValues(c.enum) : c instanceof Is ? Gn(c._def.innerType) : c instanceof qo ? [void 0] : c instanceof wo ? [null] : c instanceof Kn ? [void 0, ...Gn(c.unwrap())] : c instanceof nl ? [null, ...Gn(c.unwrap())] : c instanceof ev || c instanceof Ys ? Gn(c.unwrap()) : c instanceof Zs ? Gn(c._def.innerType) : [];
class Lo extends Ae {
  _parse(i) {
    const { ctx: s } = this._processInputParams(i);
    if (s.parsedType !== X.object)
      return V(s, {
        code: H.invalid_type,
        expected: X.object,
        received: s.parsedType
      }), ie;
    const r = this.discriminator, o = s.data[r], d = this.optionsMap.get(o);
    return d ? s.common.async ? d._parseAsync({
      data: s.data,
      path: s.path,
      parent: s
    }) : d._parseSync({
      data: s.data,
      path: s.path,
      parent: s
    }) : (V(s, {
      code: H.invalid_union_discriminator,
      options: Array.from(this.optionsMap.keys()),
      path: [r]
    }), ie);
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
  static create(i, s, r) {
    const o = /* @__PURE__ */ new Map();
    for (const d of s) {
      const g = Gn(d.shape[i]);
      if (!g.length)
        throw new Error(\`A discriminator value for key \\\`\${i}\\\` could not be extracted from all schema options\`);
      for (const m of g) {
        if (o.has(m))
          throw new Error(\`Discriminator property \${String(i)} has duplicate value \${String(m)}\`);
        o.set(m, d);
      }
    }
    return new Lo({
      typeName: ue.ZodDiscriminatedUnion,
      discriminator: i,
      options: s,
      optionsMap: o,
      ...de(r)
    });
  }
}
function Ho(c, i) {
  const s = Ea(c), r = Ea(i);
  if (c === i)
    return { valid: !0, data: c };
  if (s === X.object && r === X.object) {
    const o = Me.objectKeys(i), d = Me.objectKeys(c).filter((m) => o.indexOf(m) !== -1), g = { ...c, ...i };
    for (const m of d) {
      const x = Ho(c[m], i[m]);
      if (!x.valid)
        return { valid: !1 };
      g[m] = x.data;
    }
    return { valid: !0, data: g };
  } else if (s === X.array && r === X.array) {
    if (c.length !== i.length)
      return { valid: !1 };
    const o = [];
    for (let d = 0; d < c.length; d++) {
      const g = c[d], m = i[d], x = Ho(g, m);
      if (!x.valid)
        return { valid: !1 };
      o.push(x.data);
    }
    return { valid: !0, data: o };
  } else return s === X.date && r === X.date && +c == +i ? { valid: !0, data: c } : { valid: !1 };
}
class qs extends Ae {
  _parse(i) {
    const { status: s, ctx: r } = this._processInputParams(i), o = (d, g) => {
      if (zg(d) || zg(g))
        return ie;
      const m = Ho(d.value, g.value);
      return m.valid ? ((Ng(d) || Ng(g)) && s.dirty(), { status: s.value, value: m.data }) : (V(r, {
        code: H.invalid_intersection_types
      }), ie);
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
    ]).then(([d, g]) => o(d, g)) : o(this._def.left._parseSync({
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
qs.create = (c, i, s) => new qs({
  left: c,
  right: i,
  typeName: ue.ZodIntersection,
  ...de(s)
});
class Pa extends Ae {
  _parse(i) {
    const { status: s, ctx: r } = this._processInputParams(i);
    if (r.parsedType !== X.array)
      return V(r, {
        code: H.invalid_type,
        expected: X.array,
        received: r.parsedType
      }), ie;
    if (r.data.length < this._def.items.length)
      return V(r, {
        code: H.too_small,
        minimum: this._def.items.length,
        inclusive: !0,
        exact: !1,
        type: "array"
      }), ie;
    !this._def.rest && r.data.length > this._def.items.length && (V(r, {
      code: H.too_big,
      maximum: this._def.items.length,
      inclusive: !0,
      exact: !1,
      type: "array"
    }), s.dirty());
    const d = [...r.data].map((g, m) => {
      const x = this._def.items[m] || this._def.rest;
      return x ? x._parse(new zn(r, g, r.path, m)) : null;
    }).filter((g) => !!g);
    return r.common.async ? Promise.all(d).then((g) => At.mergeArray(s, g)) : At.mergeArray(s, d);
  }
  get items() {
    return this._def.items;
  }
  rest(i) {
    return new Pa({
      ...this._def,
      rest: i
    });
  }
}
Pa.create = (c, i) => {
  if (!Array.isArray(c))
    throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
  return new Pa({
    items: c,
    typeName: ue.ZodTuple,
    rest: null,
    ...de(i)
  });
};
class ws extends Ae {
  get keySchema() {
    return this._def.keyType;
  }
  get valueSchema() {
    return this._def.valueType;
  }
  _parse(i) {
    const { status: s, ctx: r } = this._processInputParams(i);
    if (r.parsedType !== X.object)
      return V(r, {
        code: H.invalid_type,
        expected: X.object,
        received: r.parsedType
      }), ie;
    const o = [], d = this._def.keyType, g = this._def.valueType;
    for (const m in r.data)
      o.push({
        key: d._parse(new zn(r, m, r.path, m)),
        value: g._parse(new zn(r, r.data[m], r.path, m)),
        alwaysSet: m in r.data
      });
    return r.common.async ? At.mergeObjectAsync(s, o) : At.mergeObjectSync(s, o);
  }
  get element() {
    return this._def.valueType;
  }
  static create(i, s, r) {
    return s instanceof Ae ? new ws({
      keyType: i,
      valueType: s,
      typeName: ue.ZodRecord,
      ...de(r)
    }) : new ws({
      keyType: Qn.create(),
      valueType: i,
      typeName: ue.ZodRecord,
      ...de(s)
    });
  }
}
class Ug extends Ae {
  get keySchema() {
    return this._def.keyType;
  }
  get valueSchema() {
    return this._def.valueType;
  }
  _parse(i) {
    const { status: s, ctx: r } = this._processInputParams(i);
    if (r.parsedType !== X.map)
      return V(r, {
        code: H.invalid_type,
        expected: X.map,
        received: r.parsedType
      }), ie;
    const o = this._def.keyType, d = this._def.valueType, g = [...r.data.entries()].map(([m, x], b) => ({
      key: o._parse(new zn(r, m, r.path, [b, "key"])),
      value: d._parse(new zn(r, x, r.path, [b, "value"]))
    }));
    if (r.common.async) {
      const m = /* @__PURE__ */ new Map();
      return Promise.resolve().then(async () => {
        for (const x of g) {
          const b = await x.key, y = await x.value;
          if (b.status === "aborted" || y.status === "aborted")
            return ie;
          (b.status === "dirty" || y.status === "dirty") && s.dirty(), m.set(b.value, y.value);
        }
        return { status: s.value, value: m };
      });
    } else {
      const m = /* @__PURE__ */ new Map();
      for (const x of g) {
        const b = x.key, y = x.value;
        if (b.status === "aborted" || y.status === "aborted")
          return ie;
        (b.status === "dirty" || y.status === "dirty") && s.dirty(), m.set(b.value, y.value);
      }
      return { status: s.value, value: m };
    }
  }
}
Ug.create = (c, i, s) => new Ug({
  valueType: i,
  keyType: c,
  typeName: ue.ZodMap,
  ...de(s)
});
class Wi extends Ae {
  _parse(i) {
    const { status: s, ctx: r } = this._processInputParams(i);
    if (r.parsedType !== X.set)
      return V(r, {
        code: H.invalid_type,
        expected: X.set,
        received: r.parsedType
      }), ie;
    const o = this._def;
    o.minSize !== null && r.data.size < o.minSize.value && (V(r, {
      code: H.too_small,
      minimum: o.minSize.value,
      type: "set",
      inclusive: !0,
      exact: !1,
      message: o.minSize.message
    }), s.dirty()), o.maxSize !== null && r.data.size > o.maxSize.value && (V(r, {
      code: H.too_big,
      maximum: o.maxSize.value,
      type: "set",
      inclusive: !0,
      exact: !1,
      message: o.maxSize.message
    }), s.dirty());
    const d = this._def.valueType;
    function g(x) {
      const b = /* @__PURE__ */ new Set();
      for (const y of x) {
        if (y.status === "aborted")
          return ie;
        y.status === "dirty" && s.dirty(), b.add(y.value);
      }
      return { status: s.value, value: b };
    }
    const m = [...r.data.values()].map((x, b) => d._parse(new zn(r, x, r.path, b)));
    return r.common.async ? Promise.all(m).then((x) => g(x)) : g(m);
  }
  min(i, s) {
    return new Wi({
      ...this._def,
      minSize: { value: i, message: F.toString(s) }
    });
  }
  max(i, s) {
    return new Wi({
      ...this._def,
      maxSize: { value: i, message: F.toString(s) }
    });
  }
  size(i, s) {
    return this.min(i, s).max(i, s);
  }
  nonempty(i) {
    return this.min(1, i);
  }
}
Wi.create = (c, i) => new Wi({
  valueType: c,
  minSize: null,
  maxSize: null,
  typeName: ue.ZodSet,
  ...de(i)
});
class Bo extends Ae {
  get schema() {
    return this._def.getter();
  }
  _parse(i) {
    const { ctx: s } = this._processInputParams(i);
    return this._def.getter()._parse({ data: s.data, path: s.path, parent: s });
  }
}
Bo.create = (c, i) => new Bo({
  getter: c,
  typeName: ue.ZodLazy,
  ...de(i)
});
class Hs extends Ae {
  _parse(i) {
    if (i.data !== this._def.value) {
      const s = this._getOrReturnCtx(i);
      return V(s, {
        received: s.data,
        code: H.invalid_literal,
        expected: this._def.value
      }), ie;
    }
    return { status: "valid", value: i.data };
  }
  get value() {
    return this._def.value;
  }
}
Hs.create = (c, i) => new Hs({
  value: c,
  typeName: ue.ZodLiteral,
  ...de(i)
});
function Pg(c, i) {
  return new el({
    values: c,
    typeName: ue.ZodEnum,
    ...de(i)
  });
}
class el extends Ae {
  _parse(i) {
    if (typeof i.data != "string") {
      const s = this._getOrReturnCtx(i), r = this._def.values;
      return V(s, {
        expected: Me.joinValues(r),
        received: s.parsedType,
        code: H.invalid_type
      }), ie;
    }
    if (this._cache || (this._cache = new Set(this._def.values)), !this._cache.has(i.data)) {
      const s = this._getOrReturnCtx(i), r = this._def.values;
      return V(s, {
        received: s.data,
        code: H.invalid_enum_value,
        options: r
      }), ie;
    }
    return an(i.data);
  }
  get options() {
    return this._def.values;
  }
  get enum() {
    const i = {};
    for (const s of this._def.values)
      i[s] = s;
    return i;
  }
  get Values() {
    const i = {};
    for (const s of this._def.values)
      i[s] = s;
    return i;
  }
  get Enum() {
    const i = {};
    for (const s of this._def.values)
      i[s] = s;
    return i;
  }
  extract(i, s = this._def) {
    return el.create(i, {
      ...this._def,
      ...s
    });
  }
  exclude(i, s = this._def) {
    return el.create(this.options.filter((r) => !i.includes(r)), {
      ...this._def,
      ...s
    });
  }
}
el.create = Pg;
class Io extends Ae {
  _parse(i) {
    const s = Me.getValidEnumValues(this._def.values), r = this._getOrReturnCtx(i);
    if (r.parsedType !== X.string && r.parsedType !== X.number) {
      const o = Me.objectValues(s);
      return V(r, {
        expected: Me.joinValues(o),
        received: r.parsedType,
        code: H.invalid_type
      }), ie;
    }
    if (this._cache || (this._cache = new Set(Me.getValidEnumValues(this._def.values))), !this._cache.has(i.data)) {
      const o = Me.objectValues(s);
      return V(r, {
        received: r.data,
        code: H.invalid_enum_value,
        options: o
      }), ie;
    }
    return an(i.data);
  }
  get enum() {
    return this._def.values;
  }
}
Io.create = (c, i) => new Io({
  values: c,
  typeName: ue.ZodNativeEnum,
  ...de(i)
});
class Bs extends Ae {
  unwrap() {
    return this._def.type;
  }
  _parse(i) {
    const { ctx: s } = this._processInputParams(i);
    if (s.parsedType !== X.promise && s.common.async === !1)
      return V(s, {
        code: H.invalid_type,
        expected: X.promise,
        received: s.parsedType
      }), ie;
    const r = s.parsedType === X.promise ? s.data : Promise.resolve(s.data);
    return an(r.then((o) => this._def.type.parseAsync(o, {
      path: s.path,
      errorMap: s.common.contextualErrorMap
    })));
  }
}
Bs.create = (c, i) => new Bs({
  type: c,
  typeName: ue.ZodPromise,
  ...de(i)
});
class tl extends Ae {
  innerType() {
    return this._def.schema;
  }
  sourceType() {
    return this._def.schema._def.typeName === ue.ZodEffects ? this._def.schema.sourceType() : this._def.schema;
  }
  _parse(i) {
    const { status: s, ctx: r } = this._processInputParams(i), o = this._def.effect || null, d = {
      addIssue: (g) => {
        V(r, g), g.fatal ? s.abort() : s.dirty();
      },
      get path() {
        return r.path;
      }
    };
    if (d.addIssue = d.addIssue.bind(d), o.type === "preprocess") {
      const g = o.transform(r.data, d);
      if (r.common.async)
        return Promise.resolve(g).then(async (m) => {
          if (s.value === "aborted")
            return ie;
          const x = await this._def.schema._parseAsync({
            data: m,
            path: r.path,
            parent: r
          });
          return x.status === "aborted" ? ie : x.status === "dirty" || s.value === "dirty" ? Ki(x.value) : x;
        });
      {
        if (s.value === "aborted")
          return ie;
        const m = this._def.schema._parseSync({
          data: g,
          path: r.path,
          parent: r
        });
        return m.status === "aborted" ? ie : m.status === "dirty" || s.value === "dirty" ? Ki(m.value) : m;
      }
    }
    if (o.type === "refinement") {
      const g = (m) => {
        const x = o.refinement(m, d);
        if (r.common.async)
          return Promise.resolve(x);
        if (x instanceof Promise)
          throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
        return m;
      };
      if (r.common.async === !1) {
        const m = this._def.schema._parseSync({
          data: r.data,
          path: r.path,
          parent: r
        });
        return m.status === "aborted" ? ie : (m.status === "dirty" && s.dirty(), g(m.value), { status: s.value, value: m.value });
      } else
        return this._def.schema._parseAsync({ data: r.data, path: r.path, parent: r }).then((m) => m.status === "aborted" ? ie : (m.status === "dirty" && s.dirty(), g(m.value).then(() => ({ status: s.value, value: m.value }))));
    }
    if (o.type === "transform")
      if (r.common.async === !1) {
        const g = this._def.schema._parseSync({
          data: r.data,
          path: r.path,
          parent: r
        });
        if (!$l(g))
          return ie;
        const m = o.transform(g.value, d);
        if (m instanceof Promise)
          throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");
        return { status: s.value, value: m };
      } else
        return this._def.schema._parseAsync({ data: r.data, path: r.path, parent: r }).then((g) => $l(g) ? Promise.resolve(o.transform(g.value, d)).then((m) => ({
          status: s.value,
          value: m
        })) : ie);
    Me.assertNever(o);
  }
}
tl.create = (c, i, s) => new tl({
  schema: c,
  typeName: ue.ZodEffects,
  effect: i,
  ...de(s)
});
tl.createWithPreprocess = (c, i, s) => new tl({
  schema: i,
  effect: { type: "preprocess", transform: c },
  typeName: ue.ZodEffects,
  ...de(s)
});
class Kn extends Ae {
  _parse(i) {
    return this._getType(i) === X.undefined ? an(void 0) : this._def.innerType._parse(i);
  }
  unwrap() {
    return this._def.innerType;
  }
}
Kn.create = (c, i) => new Kn({
  innerType: c,
  typeName: ue.ZodOptional,
  ...de(i)
});
class nl extends Ae {
  _parse(i) {
    return this._getType(i) === X.null ? an(null) : this._def.innerType._parse(i);
  }
  unwrap() {
    return this._def.innerType;
  }
}
nl.create = (c, i) => new nl({
  innerType: c,
  typeName: ue.ZodNullable,
  ...de(i)
});
class Is extends Ae {
  _parse(i) {
    const { ctx: s } = this._processInputParams(i);
    let r = s.data;
    return s.parsedType === X.undefined && (r = this._def.defaultValue()), this._def.innerType._parse({
      data: r,
      path: s.path,
      parent: s
    });
  }
  removeDefault() {
    return this._def.innerType;
  }
}
Is.create = (c, i) => new Is({
  innerType: c,
  typeName: ue.ZodDefault,
  defaultValue: typeof i.default == "function" ? i.default : () => i.default,
  ...de(i)
});
class Zs extends Ae {
  _parse(i) {
    const { ctx: s } = this._processInputParams(i), r = {
      ...s,
      common: {
        ...s.common,
        issues: []
      }
    }, o = this._def.innerType._parse({
      data: r.data,
      path: r.path,
      parent: {
        ...r
      }
    });
    return Ds(o) ? o.then((d) => ({
      status: "valid",
      value: d.status === "valid" ? d.value : this._def.catchValue({
        get error() {
          return new Jn(r.common.issues);
        },
        input: r.data
      })
    })) : {
      status: "valid",
      value: o.status === "valid" ? o.value : this._def.catchValue({
        get error() {
          return new Jn(r.common.issues);
        },
        input: r.data
      })
    };
  }
  removeCatch() {
    return this._def.innerType;
  }
}
Zs.create = (c, i) => new Zs({
  innerType: c,
  typeName: ue.ZodCatch,
  catchValue: typeof i.catch == "function" ? i.catch : () => i.catch,
  ...de(i)
});
class qg extends Ae {
  _parse(i) {
    if (this._getType(i) !== X.nan) {
      const r = this._getOrReturnCtx(i);
      return V(r, {
        code: H.invalid_type,
        expected: X.nan,
        received: r.parsedType
      }), ie;
    }
    return { status: "valid", value: i.data };
  }
}
qg.create = (c) => new qg({
  typeName: ue.ZodNaN,
  ...de(c)
});
class ev extends Ae {
  _parse(i) {
    const { ctx: s } = this._processInputParams(i), r = s.data;
    return this._def.type._parse({
      data: r,
      path: s.path,
      parent: s
    });
  }
  unwrap() {
    return this._def.type;
  }
}
class Go extends Ae {
  _parse(i) {
    const { status: s, ctx: r } = this._processInputParams(i);
    if (r.common.async)
      return (async () => {
        const d = await this._def.in._parseAsync({
          data: r.data,
          path: r.path,
          parent: r
        });
        return d.status === "aborted" ? ie : d.status === "dirty" ? (s.dirty(), Ki(d.value)) : this._def.out._parseAsync({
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
      return o.status === "aborted" ? ie : o.status === "dirty" ? (s.dirty(), {
        status: "dirty",
        value: o.value
      }) : this._def.out._parseSync({
        data: o.value,
        path: r.path,
        parent: r
      });
    }
  }
  static create(i, s) {
    return new Go({
      in: i,
      out: s,
      typeName: ue.ZodPipeline
    });
  }
}
class Ys extends Ae {
  _parse(i) {
    const s = this._def.innerType._parse(i), r = (o) => ($l(o) && (o.value = Object.freeze(o.value)), o);
    return Ds(s) ? s.then((o) => r(o)) : r(s);
  }
  unwrap() {
    return this._def.innerType;
  }
}
Ys.create = (c, i) => new Ys({
  innerType: c,
  typeName: ue.ZodReadonly,
  ...de(i)
});
var ue;
(function(c) {
  c.ZodString = "ZodString", c.ZodNumber = "ZodNumber", c.ZodNaN = "ZodNaN", c.ZodBigInt = "ZodBigInt", c.ZodBoolean = "ZodBoolean", c.ZodDate = "ZodDate", c.ZodSymbol = "ZodSymbol", c.ZodUndefined = "ZodUndefined", c.ZodNull = "ZodNull", c.ZodAny = "ZodAny", c.ZodUnknown = "ZodUnknown", c.ZodNever = "ZodNever", c.ZodVoid = "ZodVoid", c.ZodArray = "ZodArray", c.ZodObject = "ZodObject", c.ZodUnion = "ZodUnion", c.ZodDiscriminatedUnion = "ZodDiscriminatedUnion", c.ZodIntersection = "ZodIntersection", c.ZodTuple = "ZodTuple", c.ZodRecord = "ZodRecord", c.ZodMap = "ZodMap", c.ZodSet = "ZodSet", c.ZodFunction = "ZodFunction", c.ZodLazy = "ZodLazy", c.ZodLiteral = "ZodLiteral", c.ZodEnum = "ZodEnum", c.ZodEffects = "ZodEffects", c.ZodNativeEnum = "ZodNativeEnum", c.ZodOptional = "ZodOptional", c.ZodNullable = "ZodNullable", c.ZodDefault = "ZodDefault", c.ZodCatch = "ZodCatch", c.ZodPromise = "ZodPromise", c.ZodBranded = "ZodBranded", c.ZodPipeline = "ZodPipeline", c.ZodReadonly = "ZodReadonly";
})(ue || (ue = {}));
const Xn = Qn.create, nn = Fl.create, Pi = Uo.create;
Oa.create;
const $i = Mn.create, jt = at.create;
Us.create;
const Zo = Lo.create;
qs.create;
Pa.create;
const Rt = ws.create, Wa = Hs.create, Vs = el.create;
Bs.create;
Kn.create;
nl.create;
const eu = nn().int().nonnegative().finite(), wg = jt({
  x: nn().finite(),
  y: nn().finite()
}), tv = jt({
  width: nn().positive().finite(),
  height: nn().positive().finite()
}), ks = jt({
  startMs: eu,
  endMs: eu
}).refine((c) => c.endMs > c.startMs, {
  message: "TimeRange endMs must be strictly greater than startMs"
}), Bp = jt({
  position: wg,
  size: tv,
  rotationDeg: nn().finite(),
  flipX: Pi(),
  flipY: Pi(),
  anchor: wg
}), Ip = jt({
  canvas: tv,
  frameRate: jt({
    numerator: nn().int().positive(),
    denominator: nn().int().positive()
  }),
  language: Xn().min(1),
  titleSafeGuides: Pi()
}), Dt = Xn().min(1), xt = jt({ id: Dt }), Rs = xt.extend({ name: Xn() }), Ls = $i(Dt), Zp = Vs(["visual", "interactive", "audio"]), Yp = Rs.extend({
  duration: Zo("mode", [
    jt({ mode: Wa("auto") }),
    jt({ mode: Wa("fixed"), endMs: eu.gt(0) })
  ]),
  background: Zo("kind", [
    jt({ kind: Wa("solid"), color: Xn() }),
    jt({ kind: Wa("asset"), assetId: Dt, fit: Vs(["fit", "fill", "stretch"]) })
  ]),
  trackOrder: Ls,
  scheduledActionOrder: Ls,
  markers: $i(xt)
}), Vp = Zo("kind", [
  xt.extend({ kind: Wa("visual"), trackId: Dt, objectId: Dt, range: ks }),
  xt.extend({ kind: Wa("interactive"), trackId: Dt, activityId: Dt, range: ks }),
  xt.extend({
    kind: Wa("audio"),
    trackId: Dt,
    assetId: Dt,
    range: ks,
    settings: jt({
      sourceRange: ks,
      playbackRate: nn().positive().finite(),
      volume: nn().finite(),
      muted: Pi(),
      loop: Pi(),
      fadeInMs: eu,
      fadeOutMs: eu
    })
  })
]), Hg = xt.extend({ mode: Vs(["sequence", "parallel"]), actionIds: Ls, wait: Vs(["none", "all"]) }), Lp = jt({
  schemaVersion: nn().int().positive(),
  id: Xn().min(1),
  revision: nn().int().nonnegative(),
  name: Xn().min(1).max(120),
  createdAt: Xn().min(1),
  updatedAt: Xn().min(1),
  settings: Ip,
  sceneOrder: $i(Xn()),
  scenes: Rt(Yp),
  assets: Rt(xt),
  artworks: Rt(xt),
  poses: Rt(xt),
  animations: Rt(xt),
  objects: Rt(Rs.extend({ sceneId: Dt, transform: Bp, kind: Dt })),
  tracks: Rt(Rs.extend({ sceneId: Dt, kind: Zp, clipOrder: Ls })),
  clips: Rt(Vp),
  activities: Rt(xt),
  actions: Rt(xt),
  rules: Rt(Rs.extend({ sceneId: Dt, trigger: jt({ kind: Dt }), then: $i(Hg), otherwise: $i(Hg) })),
  variables: Rt(xt),
  lists: Rt(xt),
  timers: Rt(xt)
});
function Gp(c) {
  const i = [], s = Lp.safeParse(c);
  if (!s.success) {
    for (const o of s.error.issues)
      i.push({
        code: "SCHEMA_ENVELOPE_INVALID",
        severity: "error",
        message: o.message,
        fieldPath: o.path.join(".")
      });
    return i;
  }
  c.schemaVersion > Ji && i.push({
    code: "UNSUPPORTED_FUTURE_SCHEMA",
    severity: "error",
    message: \`Schema version \${c.schemaVersion} is newer than supported version \${Ji}\`
  });
  for (const o of c.sceneOrder) {
    const d = c.scenes[o];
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
    for (const g of d.trackOrder) {
      const m = c.tracks[g];
      if (!m) {
        i.push({
          code: "MISSING_TRACK",
          severity: "error",
          message: \`Track \${g} missing in scene "\${d.name}"\`,
          entityId: g
        });
        continue;
      }
      for (const x of m.clipOrder) {
        const b = c.clips[x];
        if (!b) {
          i.push({
            code: "MISSING_CLIP",
            severity: "error",
            message: \`Clip \${x} missing in track "\${m.name}"\`,
            entityId: x
          });
          continue;
        }
        b.kind !== m.kind && i.push({
          code: "TRACK_CLIP_KIND_MISMATCH",
          severity: "error",
          message: \`Clip \${x} (\${b.kind}) does not match track \${g} (\${m.kind})\`,
          entityId: x
        }), (!Number.isInteger(b.range.startMs) || !Number.isInteger(b.range.endMs) || b.range.endMs <= b.range.startMs) && i.push({
          code: "INVALID_CLIP_RANGE",
          severity: "error",
          message: \`Clip \${x} has invalid range [\${b.range.startMs}, \${b.range.endMs})\`,
          entityId: x
        });
      }
    }
  }
  const r = (o, d) => {
    for (const [g, m] of Object.entries(o))
      m && m.id !== g && i.push({
        code: "ENTITY_KEY_MISMATCH",
        severity: "error",
        message: \`\${d} key \${g} does not match record id \${m.id}\`,
        entityId: g
      });
  };
  return r(c.scenes, "Scene"), r(c.assets, "Asset"), r(c.artworks, "Artwork"), r(c.poses, "Pose"), r(c.animations, "Animation"), r(c.objects, "Object"), r(c.tracks, "Track"), r(c.clips, "Clip"), r(c.activities, "Activity"), r(c.actions, "Action"), r(c.rules, "Rule"), r(c.variables, "Variable"), r(c.lists, "List"), r(c.timers, "Timer"), i;
}
function Xp(c) {
  if (!c || typeof c != "object")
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
  const i = structuredClone(c), s = typeof i.schemaVersion == "number" ? i.schemaVersion : 0;
  if (s > Ji)
    return {
      ok: !1,
      diagnostics: [
        {
          code: "UNSUPPORTED_FUTURE_SCHEMA",
          severity: "error",
          message: \`Project schemaVersion \${s} is newer than supported \${Ji}\`
        }
      ]
    };
  s < 1 && (i.schemaVersion = 1, i.scenes = i.scenes ?? {}, i.assets = i.assets ?? {}, i.artworks = i.artworks ?? {}, i.poses = i.poses ?? {}, i.animations = i.animations ?? {}, i.objects = i.objects ?? {}, i.tracks = i.tracks ?? {}, i.clips = i.clips ?? {}, i.activities = i.activities ?? {}, i.actions = i.actions ?? {}, i.rules = i.rules ?? {}, i.variables = i.variables ?? {}, i.lists = i.lists ?? {}, i.timers = i.timers ?? {});
  const r = Gp(i);
  return r.some((d) => d.severity === "error") ? { ok: !1, diagnostics: r } : {
    ok: !0,
    document: i,
    migratedFrom: s !== Ji ? s : void 0,
    diagnostics: r
  };
}
var Ce = Vo();
const Qp = /* @__PURE__ */ ap(Ce);
function Kp({
  activity: c,
  run: i,
  region: s,
  submit: r
}) {
  const o = Ce.useRef(null), [d, g] = Ce.useState([]), { position: m, size: x } = s.transform, b = (C) => {
    const j = C.currentTarget.getScreenCTM();
    if (!j || !o.current) return;
    const k = new DOMPoint(C.clientX, C.clientY).matrixTransform(
      j.inverse()
    );
    o.current.push({
      x: Math.max(0, Math.min(x.width, k.x)),
      y: Math.max(0, Math.min(x.height, k.y)),
      timeMs: Math.round(C.timeStamp),
      pressure: C.pressure
    }), g([...o.current]);
  }, { color: y, width: p } = c.config.brush;
  return /* @__PURE__ */ q.jsxs("g", { transform: \`translate(\${m.x} \${m.y})\`, children: [
    [...i.strokes.map((C) => C.points), d].map((C, j) => /* @__PURE__ */ q.jsx(
      "polyline",
      {
        points: C.map((k) => k.x + "," + k.y).join(" "),
        fill: "none",
        stroke: y,
        strokeWidth: p,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        pointerEvents: "none"
      },
      j
    )),
    /* @__PURE__ */ q.jsx(
      "rect",
      {
        width: x.width,
        height: x.height,
        fill: "transparent",
        className: "cs-player__drawing-area",
        onPointerDown: (C) => {
          C.isPrimary && (o.current = [], C.currentTarget.setPointerCapture(C.pointerId), b(C));
        },
        onPointerMove: b,
        onPointerUp: (C) => {
          b(C), o.current?.length && r({ points: o.current }), o.current = null, g([]);
        },
        onPointerCancel: () => {
          o.current = null, g([]);
        }
      }
    )
  ] });
}
const Jp = Ce.createContext(null);
function nv(c) {
  const i = Ce.useContext(Jp), [s, r] = Ce.useState();
  return Ce.useEffect(() => {
    if (!c || !i) return;
    let o = !1, d;
    return i.get(c).then((g) => {
      g && !o && (d = URL.createObjectURL(g), r({ id: c, url: d }));
    }).catch(() => r(void 0)), () => {
      o = !0, d && URL.revokeObjectURL(d);
    };
  }, [c, i]), !i && c ? "./assets/" + encodeURIComponent(c) : s && s.id === c ? s.url : void 0;
}
function $p({
  item: c,
  asset: i,
  sceneTime: s,
  playing: r
}) {
  const o = nv(i.source.blobId), d = Ce.useRef(null), [g, m] = Ce.useState(""), [x, b] = Ce.useState(!1), { range: y, settings: p } = c.clip, C = s - y.startMs, j = y.endMs - s, k = p.sourceRange.endMs - p.sourceRange.startMs, Z = C * p.playbackRate, I = r && C >= 0 && j > 0 && k > 0 && (p.loop || Z < k) && !p.muted && !c.track.audio?.muted, B = (p.sourceRange.startMs + (p.loop ? Z % k : Z)) / 1e3, te = Math.min(
    1,
    Math.max(
      0,
      p.volume * Math.min(
        1,
        p.fadeInMs ? C / p.fadeInMs : 1,
        p.fadeOutMs ? j / p.fadeOutMs : 1
      )
    )
  );
  return Ce.useEffect(() => {
    const G = d.current;
    !G || !x || !I || (G.volume = te, G.playbackRate = p.playbackRate, (Math.abs(G.currentTime - B) > 0.12 || G.paused) && (G.currentTime = Math.max(0, B)));
  }, [x, I, B, te, p.playbackRate]), Ce.useEffect(() => {
    const G = d.current;
    if (!G || !x || !I) return;
    let ve = !1;
    return G.play().then(() => {
      ve || m("");
    }).catch(() => {
      ve || m("Audio unavailable: " + i.name);
    }), () => {
      ve = !0, G.pause();
    };
  }, [x, I, i.name, o]), /* @__PURE__ */ q.jsxs(q.Fragment, { children: [
    /* @__PURE__ */ q.jsx(
      "audio",
      {
        ref: d,
        src: o,
        preload: "auto",
        onLoadedData: () => b(!0),
        onEmptied: () => b(!1),
        onError: () => m("Could not load " + i.name)
      }
    ),
    I && g && /* @__PURE__ */ q.jsx("span", { role: "status", children: g })
  ] });
}
const Fp = (c) => c.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), av = (...c) => c.filter((i, s, r) => !!i && i.trim() !== "" && r.indexOf(i) === s).join(" ").trim();
var Wp = {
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
const Pp = Ce.forwardRef(
  ({
    color: c = "currentColor",
    size: i = 24,
    strokeWidth: s = 2,
    absoluteStrokeWidth: r,
    className: o = "",
    children: d,
    iconNode: g,
    ...m
  }, x) => Ce.createElement(
    "svg",
    {
      ref: x,
      ...Wp,
      width: i,
      height: i,
      stroke: c,
      strokeWidth: r ? Number(s) * 24 / Number(i) : s,
      className: av("lucide", o),
      ...m
    },
    [
      ...g.map(([b, y]) => Ce.createElement(b, y)),
      ...Array.isArray(d) ? d : [d]
    ]
  )
);
const nu = (c, i) => {
  const s = Ce.forwardRef(
    ({ className: r, ...o }, d) => Ce.createElement(Pp, {
      ref: d,
      iconNode: i,
      className: av(\`lucide-\${Fp(c)}\`, r),
      ...o
    })
  );
  return s.displayName = \`\${c}\`, s;
};
const e1 = [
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
], t1 = nu("Bug", e1);
const n1 = [
  ["path", { d: "M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z", key: "131961" }],
  ["path", { d: "M19 10v2a7 7 0 0 1-14 0v-2", key: "1vc78b" }],
  ["line", { x1: "12", x2: "12", y1: "19", y2: "22", key: "x3vr5v" }]
], a1 = nu("Mic", n1);
const l1 = [
  ["rect", { x: "14", y: "4", width: "4", height: "16", rx: "1", key: "zuxfzm" }],
  ["rect", { x: "6", y: "4", width: "4", height: "16", rx: "1", key: "1okwgv" }]
], i1 = nu("Pause", l1);
const u1 = [["polygon", { points: "6 3 20 12 6 21 6 3", key: "1oa8hb" }]], s1 = nu("Play", u1);
const c1 = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
], Bg = nu("RotateCcw", c1), r1 = 12, o1 = 1e3;
function f1(c, i) {
  if (!c)
    return { ok: !1, code: "unavailable", message: \`Activity run not initialized for built-in key \${i}\` };
  switch (i) {
    case "attempts":
      return { ok: !0, value: c.attempts };
    case "correctCount":
      return { ok: !0, value: c.correctCount };
    case "incorrectCount":
      return { ok: !0, value: c.incorrectCount };
    case "completed":
      return { ok: !0, value: c.status === "completed" };
    case "lastAnswer":
      return c.lastAnswer !== void 0 ? { ok: !0, value: c.lastAnswer } : { ok: !1, code: "unavailable", message: "No answer recorded yet" };
    case "selectedCount":
      return c.kind === "tapClick" ? { ok: !0, value: c.selectedIds.length } : c.kind === "multipleChoice" ? { ok: !0, value: c.selectedOptionIds.length } : { ok: !0, value: 0 };
    case "count":
      return c.kind === "counting" ? { ok: !0, value: c.count } : c.kind === "tapClick" ? { ok: !0, value: c.tapHistory.length } : { ok: !0, value: 0 };
    case "progress":
      return c.kind === "drawingTracing" ? { ok: !0, value: Math.round(c.coverage * 100) } : { ok: !0, value: c.status === "completed" ? 100 : 0 };
    case "accuracy":
      return c.kind === "drawingTracing" ? { ok: !0, value: Math.round(c.accuracy * 100) } : { ok: !0, value: c.attempts > 0 ? Math.round(c.correctCount / c.attempts * 100) : 0 };
    case "elapsedMs":
      return { ok: !0, value: 0 };
  }
}
function tu(c, i, s) {
  switch (c.kind) {
    case "literal":
      return { ok: !0, value: c.value };
    case "variable": {
      const r = i.variables[c.variableId];
      return r ? { ok: !0, value: s.variables[c.variableId] ?? r.initial } : { ok: !1, code: "missing-reference", message: \`Variable \${c.variableId} missing\` };
    }
    case "list": {
      const r = i.lists[c.listId];
      if (!r) return { ok: !1, code: "missing-reference", message: \`List \${c.listId} missing\` };
      const o = s.lists[c.listId] ?? r.initial;
      return { ok: !0, value: c.read === "length" ? o.length : o };
    }
    case "timer": {
      const r = i.timers[c.timerId];
      if (!r) return { ok: !1, code: "missing-reference", message: \`Timer \${c.timerId} missing\` };
      const o = s.timers[c.timerId] ?? { running: !1, elapsedMs: 0 };
      if (c.read === "running") return { ok: !0, value: o.running };
      if (c.read === "elapsed") return { ok: !0, value: o.elapsedMs };
      const d = r.endMs ?? r.initialMs;
      return { ok: !0, value: Math.max(0, d - o.elapsedMs) };
    }
    case "builtIn":
      return f1(s.activities[c.activityId], c.key);
  }
}
function Jl(c, i, s, r = 0) {
  if (r > r1)
    return { ok: !1, code: "limit-exceeded", message: "Condition nesting exceeds limit" };
  switch (c.kind) {
    case "not": {
      const o = Jl(c.child, i, s, r + 1);
      return o.ok ? { ok: !0, value: !o.value } : o;
    }
    case "all": {
      if (c.children.length === 0)
        return { ok: !1, code: "unsupported-operation", message: "Empty ALL condition group" };
      for (const o of c.children) {
        const d = Jl(o, i, s, r + 1);
        if (!d.ok) return d;
        if (!d.value) return { ok: !0, value: !1 };
      }
      return { ok: !0, value: !0 };
    }
    case "any": {
      if (c.children.length === 0)
        return { ok: !1, code: "unsupported-operation", message: "Empty ANY condition group" };
      for (const o of c.children) {
        const d = Jl(o, i, s, r + 1);
        if (!d.ok) return d;
        if (d.value) return { ok: !0, value: !0 };
      }
      return { ok: !0, value: !1 };
    }
    case "compare": {
      const o = tu(c.left, i, s);
      if (!o.ok) return o;
      const d = tu(c.right, i, s);
      if (!d.ok) return d;
      const g = o.value, m = d.value;
      if (c.op === "contains")
        return Array.isArray(g) ? { ok: !0, value: g.includes(m) } : typeof g == "string" && typeof m == "string" ? { ok: !0, value: g.includes(m) } : { ok: !1, code: "type-mismatch", message: "contains requires list or string" };
      if (typeof g != typeof m)
        return { ok: !1, code: "type-mismatch", message: \`Cannot compare \${typeof g} with \${typeof m}\` };
      switch (c.op) {
        case "eq":
          return { ok: !0, value: g === m };
        case "neq":
          return { ok: !0, value: g !== m };
        case "gt":
          return typeof g == "number" && typeof m == "number" ? { ok: !0, value: g > m } : { ok: !1, code: "type-mismatch", message: "gt requires numbers" };
        case "gte":
          return typeof g == "number" && typeof m == "number" ? { ok: !0, value: g >= m } : { ok: !1, code: "type-mismatch", message: "gte requires numbers" };
        case "lt":
          return typeof g == "number" && typeof m == "number" ? { ok: !0, value: g < m } : { ok: !1, code: "type-mismatch", message: "lt requires numbers" };
        case "lte":
          return typeof g == "number" && typeof m == "number" ? { ok: !0, value: g <= m } : { ok: !1, code: "type-mismatch", message: "lte requires numbers" };
      }
    }
  }
}
function d1(c, i, s) {
  switch (c.type) {
    case "modifyVariable": {
      const r = i.variables[c.variableId];
      if (!r) return { ok: !1, code: "missing-reference", message: \`Variable \${c.variableId} not found\` };
      const o = s.variables[c.variableId] ?? r.initial, d = tu(c.value, i, s);
      if (!d.ok) return d;
      const g = d.value;
      if (c.op === "set") {
        if (typeof g != typeof r.initial)
          return { ok: !1, code: "type-mismatch", message: "Operand type mismatch" };
        let b = g;
        if (r.valueType === "number" && typeof b == "number") {
          if (!Number.isFinite(b)) return { ok: !1, code: "invalid-number", message: "Non-finite number" };
          r.min !== void 0 && (b = Math.max(r.min, b)), r.max !== void 0 && (b = Math.min(r.max, b));
        }
        return s.variables[c.variableId] = b, {
          ok: !0,
          value: {
            changed: o !== b,
            dataId: c.variableId,
            previous: o,
            next: b,
            reason: o === b ? "same-value" : void 0
          }
        };
      }
      if (r.valueType !== "number" || typeof o != "number" || typeof g != "number")
        return { ok: !1, code: "type-mismatch", message: "Arithmetic requires number variable and operand" };
      if (!Number.isFinite(g))
        return { ok: !1, code: "invalid-number", message: "Non-finite operand" };
      let m = o;
      if (c.op === "increase") m = o + g;
      else if (c.op === "decrease") m = o - g;
      else if (c.op === "multiply") m = o * g;
      else if (c.op === "divide") {
        if (g === 0) return { ok: !1, code: "division-by-zero", message: "Cannot divide by zero" };
        m = o / g;
      }
      if (!Number.isFinite(m) || Math.abs(m) > 1e12)
        return { ok: !1, code: "invalid-number", message: "Numeric overflow" };
      let x = m;
      return r.min !== void 0 && (x = Math.max(r.min, x)), r.max !== void 0 && (x = Math.min(r.max, x)), s.variables[c.variableId] = x, {
        ok: !0,
        value: {
          changed: o !== x,
          dataId: c.variableId,
          previous: o,
          next: x,
          numericDelta: x - o,
          reason: o === x ? "same-value" : void 0
        }
      };
    }
    case "resetVariable": {
      const r = i.variables[c.variableId];
      if (!r) return { ok: !1, code: "missing-reference", message: "Variable not found" };
      const o = s.variables[c.variableId] ?? r.initial;
      return s.variables[c.variableId] = r.initial, {
        ok: !0,
        value: {
          changed: o !== r.initial,
          dataId: c.variableId,
          previous: o,
          next: r.initial,
          reason: o === r.initial ? "same-value" : void 0
        }
      };
    }
    case "toggleVariable": {
      const r = i.variables[c.variableId];
      if (!r || r.valueType !== "boolean")
        return { ok: !1, code: "type-mismatch", message: "Toggle requires boolean variable" };
      const o = !!(s.variables[c.variableId] ?? r.initial), d = !o;
      return s.variables[c.variableId] = d, { ok: !0, value: { changed: !0, dataId: c.variableId, previous: o, next: d } };
    }
    case "modifyList": {
      const r = i.lists[c.listId];
      if (!r) return { ok: !1, code: "missing-reference", message: "List not found" };
      const o = [...s.lists[c.listId] ?? r.initial], d = [...o];
      if (c.op === "removeAt")
        return c.index < 0 || c.index >= o.length ? { ok: !1, code: "invalid-index", message: "List index out of bounds" } : (o.splice(c.index, 1), s.lists[c.listId] = o, { ok: !0, value: { changed: !0, dataId: c.listId, previous: d, next: o } });
      const g = tu(c.value, i, s);
      if (!g.ok) return g;
      const m = g.value;
      if (c.op === "append") {
        if (!r.allowDuplicates && o.includes(m))
          return { ok: !0, value: { changed: !1, dataId: c.listId, previous: d, next: o, reason: "duplicate-item" } };
        if (o.length >= o1)
          return { ok: !1, code: "limit-exceeded", message: "List item limit reached" };
        o.push(m);
      } else if (c.op === "removeValue") {
        const x = o.indexOf(m);
        if (x === -1)
          return { ok: !0, value: { changed: !1, dataId: c.listId, previous: d, next: o, reason: "missing-item" } };
        o.splice(x, 1);
      } else if (c.op === "insert") {
        if (c.index < 0 || c.index > o.length)
          return { ok: !1, code: "invalid-index", message: "Insert index out of bounds" };
        if (!r.allowDuplicates && o.includes(m))
          return { ok: !0, value: { changed: !1, dataId: c.listId, previous: d, next: o, reason: "duplicate-item" } };
        o.splice(c.index, 0, m);
      } else if (c.op === "replace") {
        if (c.index < 0 || c.index >= o.length)
          return { ok: !1, code: "invalid-index", message: "Replace index out of bounds" };
        o[c.index] = m;
      }
      return s.lists[c.listId] = o, { ok: !0, value: { changed: !0, dataId: c.listId, previous: d, next: o } };
    }
    case "clearList": {
      const r = i.lists[c.listId];
      if (!r) return { ok: !1, code: "missing-reference", message: "List not found" };
      const o = s.lists[c.listId] ?? r.initial;
      return s.lists[c.listId] = [], { ok: !0, value: { changed: o.length > 0, dataId: c.listId, previous: o, next: [] } };
    }
    case "resetList": {
      const r = i.lists[c.listId];
      if (!r) return { ok: !1, code: "missing-reference", message: "List not found" };
      const o = s.lists[c.listId] ?? r.initial;
      return s.lists[c.listId] = [...r.initial], { ok: !0, value: { changed: !0, dataId: c.listId, previous: o, next: [...r.initial] } };
    }
    case "timerControl": {
      if (!i.timers[c.timerId]) return { ok: !1, code: "missing-reference", message: "Timer not found" };
      const o = s.timers[c.timerId] ?? { running: !1, elapsedMs: 0 }, d = { ...o };
      return c.op === "start" || c.op === "resume" ? o.running = !0 : c.op === "pause" || c.op === "stop" ? o.running = !1 : c.op === "reset" && (o.running = !1, o.elapsedMs = 0), s.timers[c.timerId] = o, { ok: !0, value: { changed: !0, dataId: c.timerId, previous: d, next: { ...o } } };
    }
  }
}
function h1(c, i = "", s = "") {
  return c === void 0 ? \`\${i}—\${s}\` : Array.isArray(c) ? \`\${i}\${c.join(", ")}\${s}\` : \`\${i}\${String(c)}\${s}\`;
}
function Xt(c) {
  if (typeof crypto < "u" && typeof crypto.randomUUID == "function")
    return \`\${c}_\${crypto.randomUUID().replace(/-/g, "").slice(0, 12)}\`;
  const i = Math.random().toString(36).slice(2, 10), s = Date.now().toString(36);
  return \`\${c}_\${s}\${i}\`;
}
const Ig = 5e3;
function m1(c, i) {
  const s = c.scenes[i];
  if (!s) return Ig;
  if (s.duration.mode === "fixed")
    return Math.max(33, Math.round(s.duration.endMs));
  let r = 0, o = !1;
  for (const d of s.trackOrder) {
    const g = c.tracks[d];
    if (!(!g || !g.enabled))
      for (const m of g.clipOrder) {
        const x = c.clips[m];
        x && (o = !0, x.range.endMs > r && (r = x.range.endMs));
      }
  }
  for (const d of s.scheduledActionOrder) {
    const g = c.actions[d];
    if (!(!g || !g.enabled) && g.schedule.kind === "sceneTime") {
      o = !0;
      const m = g.schedule.timing.kind === "range" ? g.schedule.timing.range.endMs : g.schedule.timing.atMs;
      m > r && (r = m);
    }
  }
  return o && r > 0 ? r : Ig;
}
function lv(c, i) {
  const s = c.scenes[i];
  if (!s) return null;
  const r = m1(c, i), o = [], d = [], g = [], m = /* @__PURE__ */ new Set([0, r]), x = s.trackOrder.map((k) => c.tracks[k]).filter((k) => !!(k && k.kind === "visual" && k.enabled));
  let b = 0;
  for (let k = x.length - 1; k >= 0; k--) {
    const Z = x[k];
    for (const I of Z.clipOrder) {
      const B = c.clips[I];
      !B || B.kind !== "visual" || (o.push({
        objectId: B.objectId,
        clipId: B.id,
        trackId: Z.id,
        range: { ...B.range },
        stackIndex: b++
      }), m.add(B.range.startMs), m.add(B.range.endMs));
    }
  }
  let y = 0;
  for (const k of s.trackOrder) {
    const Z = c.tracks[k];
    if (!(!Z || !Z.enabled)) {
      if (Z.kind === "interactive")
        for (const I of Z.clipOrder) {
          const B = c.clips[I];
          if (!B || B.kind !== "interactive") continue;
          const te = c.activities[B.activityId];
          !te || !te.enabled || (g.push({
            clipId: B.id,
            trackId: Z.id,
            activityId: te.id,
            activity: te,
            range: { ...B.range },
            orderIndex: y++
          }), m.add(B.range.startMs), m.add(B.range.endMs));
        }
      else if (Z.kind === "audio")
        for (const I of Z.clipOrder) {
          const B = c.clips[I];
          !B || B.kind !== "audio" || (d.push({ clipId: B.id, trackId: Z.id, clip: B, track: Z }), m.add(B.range.startMs), m.add(B.range.endMs));
        }
    }
  }
  const p = [];
  for (const k of s.scheduledActionOrder) {
    const Z = c.actions[k];
    !Z || !Z.enabled || p.push(Z);
  }
  const C = Object.values(c.rules).filter((k) => !!(k && k.sceneId === i && k.enabled)).sort((k, Z) => Z.priority !== k.priority ? Z.priority - k.priority : k.id.localeCompare(Z.id)), j = Array.from(m).filter((k) => k >= 0 && k <= r).sort((k, Z) => k - Z);
  return {
    id: i,
    durationMs: r,
    visualItems: o,
    audioItems: d,
    interactiveItems: g,
    scheduledActions: p,
    rules: C,
    boundaries: j
  };
}
function g1(c) {
  const i = {};
  for (const s of c.sceneOrder) {
    const r = lv(c, s);
    r && (i[s] = r);
  }
  return {
    projectId: c.id,
    revision: c.revision,
    sceneOrder: [...c.sceneOrder],
    scenes: i
  };
}
function Zg(c, i) {
  return Object.values(c.clips).find((s) => s?.kind === "visual" && s.objectId === i);
}
const Yg = {
  slow: 4,
  normal: 8,
  fast: 12
}, v1 = {
  slow: 1,
  normal: 2,
  fast: 3
}, y1 = {
  slow: 3,
  normal: 6,
  fast: 9
};
function p1(c, i) {
  const s = Math.max(0, Math.min(1, i));
  if (c === "linear") return s;
  if (c === "hold") return s >= 1 ? 1 : 0;
  const [r, o, d, g] = c === "easeIn" ? [0.42, 0, 1, 1] : c === "easeOut" ? [0, 0, 0.58, 1] : [0.42, 0, 0.58, 1];
  let m = 0, x = 1;
  for (let p = 0; p < 16; p++) {
    const C = (m + x) * 0.5, j = 1 - C;
    3 * j * j * C * r + 3 * j * C * C * d + C * C * C < s ? m = C : x = C;
  }
  const b = (m + x) * 0.5, y = 1 - b;
  return 3 * y * y * b * o + 3 * y * b * b * g + b * b * b;
}
function mn(c, i, s) {
  return c + (i - c) * s;
}
function b1(c, i) {
  const s = [];
  for (const j of c)
    if (j.command.kind === "M" || j.command.kind === "L")
      s.push(j.command.to);
    else if (j.command.kind === "Q") {
      const k = s[s.length - 1] ?? { x: 0, y: 0 }, Z = j.command.control, I = j.command.to;
      for (let B = 1; B <= 8; B++) {
        const te = B / 8, G = 1 - te;
        s.push({
          x: G * G * k.x + 2 * G * te * Z.x + te * te * I.x,
          y: G * G * k.y + 2 * G * te * Z.y + te * te * I.y
        });
      }
    } else if (j.command.kind === "C") {
      const k = s[s.length - 1] ?? { x: 0, y: 0 }, { control1: Z, control2: I, to: B } = j.command;
      for (let te = 1; te <= 12; te++) {
        const G = te / 12, ve = 1 - G;
        s.push({
          x: ve ** 3 * k.x + 3 * ve ** 2 * G * Z.x + 3 * ve * G ** 2 * I.x + G ** 3 * B.x,
          y: ve ** 3 * k.y + 3 * ve ** 2 * G * Z.y + 3 * ve * G ** 2 * I.y + G ** 3 * B.y
        });
      }
    }
  if (s.length === 0) return { point: { x: 0, y: 0 }, angleDeg: 0 };
  if (s.length === 1) return { point: s[0], angleDeg: 0 };
  const r = [0];
  let o = 0;
  for (let j = 1; j < s.length; j++)
    o += Math.hypot(s[j].x - s[j - 1].x, s[j].y - s[j - 1].y), r.push(o);
  if (o <= 0) return { point: s[0], angleDeg: 0 };
  const d = Math.max(0, Math.min(1, i)) * o;
  let g = 0;
  for (let j = 1; j < r.length; j++)
    if (r[j] >= d) {
      g = j - 1;
      break;
    }
  const m = s[g], x = s[Math.min(s.length - 1, g + 1)], b = r[g], y = Math.max(1e-4, r[Math.min(r.length - 1, g + 1)] - b), p = (d - b) / y, C = Math.atan2(x.y - m.y, x.x - m.x) * 180 / Math.PI;
  return {
    point: { x: mn(m.x, x.x, p), y: mn(m.y, x.y, p) },
    angleDeg: C
  };
}
function _1(c, i) {
  if (i >= 1) return c;
  if (i <= 0) return "";
  if (typeof Intl < "u" && "Segmenter" in Intl) {
    const r = new Intl.Segmenter(void 0, { granularity: "grapheme" }), o = Array.from(r.segment(c), (g) => g.segment), d = Math.floor(o.length * i);
    return o.slice(0, d).join("");
  }
  const s = Array.from(c);
  return s.slice(0, Math.floor(s.length * i)).join("");
}
function Do(c, i, s, r, o, d, g) {
  const m = o > 0 ? Math.max(0, Math.min(1, r / o)) : 1, x = s.schedule.timing.kind === "range" ? s.schedule.timing.easing : "linear", b = p1(x, m);
  if (!(d && s.endBehavior === "restore"))
    switch (s.category) {
      case "motion": {
        const y = s.spec;
        if (y.type === "move") {
          let p = c.transform.position.x, C = c.transform.position.y;
          if (y.destination.kind === "point")
            p = y.destination.position.x, C = y.destination.position.y;
          else if (y.destination.kind === "object") {
            const j = g.objects[y.destination.objectId];
            j && (p = j.transform.position.x + y.destination.offset.x, C = j.transform.position.y + y.destination.offset.y);
          } else if (y.destination.kind === "direction") {
            const j = y.destination.angleDeg * Math.PI / 180;
            p += Math.cos(j) * y.destination.distance, C += Math.sin(j) * y.destination.distance;
          }
          if (c.transform.position = {
            x: mn(c.transform.position.x, p, b),
            y: mn(c.transform.position.y, C, b)
          }, y.animationId && !d) {
            const j = g.animations[y.animationId];
            if (j && j.sequence.length >= 2) {
              const k = Math.floor(r * Yg[j.speed] / 1e3) % j.sequence.length;
              c.poseId = j.sequence[k];
            }
          }
        } else if (y.type === "rotate") {
          const p = y.direction === "ccw" ? -1 : 1, C = y.mode === "by" ? c.transform.rotationDeg + p * y.angleDeg : y.angleDeg;
          c.transform.rotationDeg = mn(c.transform.rotationDeg, C, b);
        } else if (y.type === "scale") {
          const p = y.mode === "by" ? c.transform.size.width * y.scaleX : i.size.width * y.scaleX, C = y.mode === "by" ? c.transform.size.height * y.scaleY : i.size.height * y.scaleY;
          c.transform.size = {
            width: mn(c.transform.size.width, p, b),
            height: mn(c.transform.size.height, C, b)
          };
        } else if (y.type === "flip")
          b >= 0.5 && (y.axis === "horizontal" ? c.transform.flipX = !c.transform.flipX : c.transform.flipY = !c.transform.flipY);
        else if (y.type === "returnToPosition") {
          const p = y.targetKind === "point" && y.point ? y.point : i.position;
          c.transform.position = {
            x: mn(c.transform.position.x, p.x, b),
            y: mn(c.transform.position.y, p.y, b)
          };
        } else if (y.type === "bounce" && !d) {
          const p = v1[y.speed], C = r * p / 1e3;
          if (y.direction === "horizontal") {
            if (c.offsetX += Math.sin(2 * Math.PI * C) * y.distance, y.squashStretch) {
              const j = 1 - 0.12 * Math.cos(2 * Math.PI * C);
              c.squashX *= j, c.squashY *= 1 / j;
            }
          } else {
            const j = y.direction === "down" ? 1 : -1;
            if (c.offsetY += j * Math.abs(Math.sin(Math.PI * C)) * y.distance, y.squashStretch) {
              const k = 1 - 0.12 * Math.cos(2 * Math.PI * C);
              c.squashY *= k, c.squashX *= 1 / k;
            }
          }
        } else if (y.type === "shake" && !d) {
          const p = y1[y.speed], C = r * p / 1e3, j = Math.min(1, r / 50, Math.max(0, (o - r) / 100)), k = Math.sin(2 * Math.PI * C) * y.distance * j;
          (y.axis === "horizontal" || y.axis === "both") && (c.offsetX += k), (y.axis === "vertical" || y.axis === "both") && (c.offsetY += k), y.axis === "rotation" && (c.offsetRotationDeg += k * 0.5);
        } else if (y.type === "moveAlongPath") {
          const p = b1(y.segments, b);
          c.transform.position = p.point, y.orientToPath && (c.transform.rotationDeg = p.angleDeg);
        }
        break;
      }
      case "appearance": {
        const y = s.spec;
        if (y.type === "show") {
          if (c.visible = !0, y.transition.kind === "fade" && !d) c.opacity *= b;
          else if (y.transition.kind === "scale" && !d) {
            const p = mn(0.05, 1, b);
            c.squashX *= p, c.squashY *= p;
          }
        } else y.type === "hide" ? y.transition.kind === "fade" && !d ? (c.opacity *= 1 - b, c.visible = b < 1) : (d || y.transition.kind === "instant") && (c.visible = !1) : y.type === "changeOpacity" ? c.opacity = mn(c.opacity, y.opacity, b) : y.type === "changeColor" ? (b >= 0.5 || d) && (c.overrideColor = y.color) : y.type === "changeImage" ? (b >= 0.5 || d) && (c.overrideAssetId = y.assetId) : y.type === "changePose" ? (b >= 0.5 || d) && (c.poseId = y.poseId) : y.type === "changeText" ? c.overrideText = y.transition.kind === "reveal" ? _1(y.text, b) : y.text : y.type === "highlight" && !d && (c.highlight = {
          style: y.style,
          color: y.color,
          intensity: y.intensity,
          width: y.width ?? 4
        });
        break;
      }
      case "character": {
        if (!d) {
          const y = g.animations[s.spec.animationId];
          if (y && y.sequence.length >= 2) {
            const p = Math.floor(r * Yg[y.speed] / 1e3) % y.sequence.length;
            c.poseId = y.sequence[p];
          }
        }
        break;
      }
    }
}
function S1(c, i, s, r = 0, o = []) {
  const d = c.scenes[i];
  if (!d) return {};
  const g = {};
  for (const m of Object.values(c.objects)) {
    if (!m || m.sceneId !== i) continue;
    const x = Zg(c, m.id), b = x ? s >= x.range.startMs && s < x.range.endMs : !0;
    let y;
    if (m.kind === "character") {
      const p = c.assets[m.assetId];
      y = m.poseOverrideId ?? (p?.kind === "character" ? p.defaultPoseId : void 0);
    }
    g[m.id] = {
      objectId: m.id,
      visible: m.initiallyVisible && b,
      inClipLifetime: b,
      transform: structuredClone(m.transform),
      opacity: m.opacity,
      offsetX: 0,
      offsetY: 0,
      offsetRotationDeg: 0,
      squashX: 1,
      squashY: 1,
      poseId: y
    };
  }
  for (const m of d.scheduledActionOrder) {
    const x = c.actions[m];
    if (!x || !x.enabled || x.target.kind !== "object") continue;
    const b = x.target.objectId, y = g[b], p = c.objects[b];
    if (!y || !p || !y.inClipLifetime) continue;
    let C = s;
    if (x.schedule.kind === "objectTime") {
      const j = Zg(c, x.schedule.ownerObjectId);
      if (!j) continue;
      C = s - j.range.startMs;
    }
    if (x.schedule.timing.kind === "instant")
      C >= x.schedule.timing.atMs && Do(y, p.transform, x, 1, 1, !0, c);
    else {
      const { startMs: j, endMs: k } = x.schedule.timing.range;
      if (C >= j) {
        const Z = Math.min(C - j, k - j), I = Math.max(1, k - j), B = C >= k;
        Do(y, p.transform, x, Z, I, B, c);
      }
    }
  }
  for (const m of o) {
    const x = m.targetObjectId ?? (m.action.target.kind === "object" ? m.action.target.objectId : void 0);
    if (!x) continue;
    const b = g[x], y = c.objects[x];
    if (!b || !y) continue;
    const p = Math.max(0, r - m.startedAtFeedbackMs), C = Math.max(1, m.endAtFeedbackMs - m.startedAtFeedbackMs), j = r >= m.endAtFeedbackMs;
    Do(b, y.transform, m.action, p, C, j, c);
  }
  return g;
}
const Vg = 32, Lg = 256;
function T1(c, i) {
  if (c.kind !== i.kind) return !1;
  switch (c.kind) {
    case "sceneStarted":
    case "sceneEnded":
      return !0;
    case "objectTapped":
      return i.kind === "objectTapped" && c.objectId === i.objectId;
    case "activityActivated":
    case "answerSubmitted":
    case "activityCompleted":
    case "hintRequested":
    case "activityReset":
    case "activityRetried":
      return "activityId" in i && c.activityId === i.activityId;
    case "validationResult":
      return i.kind === "validationResult" && c.activityId === i.activityId && c.result === i.result;
    case "activityInput":
      return i.kind === "activityInput" && c.activityId === i.activityId && c.event === i.event;
    case "timerElapsed":
      return i.kind === "timerElapsed" && c.timerId === i.timerId;
    case "variableChanged":
      return i.kind === "variableChanged" && c.variableId === i.variableId;
  }
}
function x1(c, i) {
  switch (c.execution) {
    case "everyEvent":
      return null;
    case "oncePerAttempt":
      return \`attempt:\${c.id}:\${i.attemptId ?? i.activationId ?? i.sceneId}\`;
    case "oncePerActivation":
      return \`activation:\${c.id}:\${i.activationId ?? i.sceneId}\`;
    case "oncePerSession":
      return \`session:\${c.id}\`;
  }
}
function Ln(c, i, s, r = {}) {
  if (s.generation !== i.generation)
    return { blockingFeedbackPending: !1, admittedActions: 0 };
  if (s.depth > Vg)
    return r.onTrace?.({
      timestampMs: s.feedbackTimeMs,
      kind: "error",
      summary: \`Causal depth limit (\${Vg}) reached for \${s.payload.kind}\`
    }), { blockingFeedbackPending: !1, admittedActions: 0 };
  r.onTrace?.({
    timestampMs: s.feedbackTimeMs,
    kind: "event",
    summary: \`Event \${s.payload.kind} (depth \${s.depth})\`
  });
  const o = Object.values(c.rules).filter((m) => !!(m && m.sceneId === s.sceneId && m.enabled)).sort((m, x) => x.priority !== m.priority ? x.priority - m.priority : m.id.localeCompare(x.id));
  let d = 0, g = !1;
  for (const m of o) {
    if (d >= Lg) break;
    if (!T1(m.trigger, s.payload)) continue;
    const x = x1(m, s);
    if (x) {
      if (i.completedExecutionKeys.includes(x)) continue;
      i.completedExecutionKeys.push(x);
    }
    let b = !0;
    if (m.condition) {
      const p = Jl(m.condition, c, i);
      if (!p.ok) {
        r.onTrace?.({
          timestampMs: s.feedbackTimeMs,
          kind: "error",
          summary: \`Rule "\${m.name}" condition error: \${p.message}\`
        });
        continue;
      }
      b = p.value;
    }
    r.onTrace?.({
      timestampMs: s.feedbackTimeMs,
      kind: "rule",
      summary: \`Rule "\${m.name}" -> \${b ? "then" : "otherwise"}\`
    });
    const y = b ? m.then : m.otherwise;
    for (const p of y) {
      let C = 0;
      for (const j of p.actionIds) {
        if (d >= Lg) break;
        const k = c.actions[j];
        if (!k || !k.enabled) continue;
        d += 1;
        const Z = k.schedule.kind === "event" ? k.schedule.delayMs : 0, I = k.schedule.timing.kind === "range" ? k.schedule.timing.range.endMs - k.schedule.timing.range.startMs : 0, B = s.feedbackTimeMs + Z + (p.mode === "sequence" ? C : 0), te = B + I;
        if (p.wait === "all" && I > 0 && (g = !0), p.mode === "sequence" && (C += Z + I), k.category === "data") {
          const G = d1(k.spec, c, i);
          G.ok && G.value.changed && k.spec.type === "modifyVariable" && r.onVariableChanged?.(k.spec.variableId, s.sceneId, s.depth + 1);
        } else if (k.category === "audio")
          r.onAudioAction?.(k);
        else if (k.category === "navigation")
          r.onNavigationAction?.(k);
        else if (k.category === "activity")
          r.onActivityAction?.(k, s.activityId);
        else {
          const G = k.target.kind === "eventObject" ? s.objectId : k.target.kind === "object" ? k.target.objectId : void 0;
          r.onSpawnVisualAction?.(
            {
              action: k,
              targetObjectId: G,
              startedAtFeedbackMs: B,
              endAtFeedbackMs: te
            },
            p.wait
          );
        }
        r.onTrace?.({
          timestampMs: s.feedbackTimeMs,
          kind: "action",
          summary: \`Admitted \${k.category}:\${k.name}\`
        });
      }
    }
  }
  return { blockingFeedbackPending: g, admittedActions: d };
}
function Gg(c, i) {
  const s = [...c];
  let r = i || 1;
  for (let o = s.length - 1; o > 0; o--) {
    r = r * 1664525 + 1013904223 >>> 0;
    const d = r % (o + 1), g = s[o];
    s[o] = s[d], s[d] = g;
  }
  return s;
}
function Xg(c, i) {
  let s = i.normalizeUnicode !== !1 ? c.normalize("NFC") : c;
  return i.ignoreWhitespace ? s = s.trim().replace(/\\s+/g, " ") : s = s.trim(), i.caseSensitive || (s = s.toLocaleLowerCase(i.language || void 0), i.normalizeUnicode !== !1 && (s = s.normalize("NFC"))), s;
}
function A1(c) {
  const i = c.trim();
  if (!/^-?[0-9]+(?:\\.[0-9]+)?$/u.test(i)) return null;
  const s = Number(i);
  return Number.isFinite(s) ? s : null;
}
function Qg(c, i, s) {
  for (const r of i)
    if (r.kind === "number") {
      const o = A1(c);
      if (o !== null && Math.abs(o - r.value) <= r.tolerance) return !0;
    } else {
      const o = Xg(c, s), d = Xg(r.value, s);
      if (o === d) return !0;
    }
  return !1;
}
function iv(c, i) {
  const s = (c % 360 + 360) % 360, r = (i % 360 + 360) % 360, o = Math.abs(s - r);
  return Math.min(o, 360 - o);
}
function Kg(c, i, s) {
  const r = {
    activityId: c.id,
    activationId: Xt("actv"),
    attemptId: Xt("att"),
    status: "active",
    attempts: 0,
    correctCount: 0,
    incorrectCount: 0,
    enabledObjectIds: [...c.questionObjectIds],
    startedAtFeedbackMs: s
  };
  switch (c.kind) {
    case "tapClick":
      return { ...r, kind: "tapClick", selectedIds: [], tapHistory: [], exploredIds: [] };
    case "multipleChoice": {
      const o = c.config.options.map((d) => d.id);
      return {
        ...r,
        kind: "multipleChoice",
        selectedOptionIds: [],
        optionOrder: c.config.shuffle ? Gg(o, i) : o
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
        currentOrder: c.config.shuffle ? Gg(c.config.itemIds, i) : [...c.config.itemIds]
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
        placements: c.config.pieces.map((o, d) => ({
          objectId: o.objectId,
          position: c.config.shuffle ? { x: 240 + d % 4 * 220, y: 740 } : { x: o.targetPosition.x - 160, y: o.targetPosition.y },
          rotationDeg: 0,
          locked: !1
        }))
      };
    case "interactiveStory":
      return { ...r, kind: "interactiveStory", selectedChoiceIds: [] };
  }
}
function E1(c, i, s) {
  const r = [];
  for (const m of i)
    for (const x of m.segments)
      x.command.to && r.push(x.command.to);
  const o = c.flatMap((m) => m.points);
  if (r.length === 0 || o.length === 0)
    return { coverage: 0, accuracy: 0 };
  let d = 0;
  for (const m of r)
    o.some((b) => Math.hypot(b.x - m.x, b.y - m.y) <= s * 2) && d++;
  let g = 0;
  for (const m of o)
    r.some((b) => Math.hypot(m.x - b.x, m.y - b.y) <= s * 2) && g++;
  return {
    coverage: d / r.length,
    accuracy: g / o.length
  };
}
function O1(c, i, s) {
  if (i.status !== "active" && i.status !== "feedback") return i;
  if (c.kind === "tapClick" && i.kind === "tapClick" && s.kind === "tapObject") {
    if (!c.config.objectIds.includes(s.objectId)) return i;
    const r = [...i.tapHistory, s.objectId], o = i.exploredIds.includes(s.objectId) ? i.exploredIds : [...i.exploredIds, s.objectId];
    let d = [...i.selectedIds];
    if (c.config.selection.mode === "single")
      d = c.config.selection.allowDeselect && d.includes(s.objectId) ? [] : [s.objectId];
    else if (c.config.selection.mode === "multiple") {
      if (d.includes(s.objectId) && c.config.selection.allowDeselect)
        d = d.filter((g) => g !== s.objectId);
      else if (!d.includes(s.objectId)) {
        const g = c.config.selection.limit;
        (!g || d.length < g) && d.push(s.objectId);
      }
    }
    return { ...i, selectedIds: d, tapHistory: r, exploredIds: o, lastAnswer: s.objectId };
  }
  if (c.kind === "multipleChoice" && i.kind === "multipleChoice" && s.kind === "selectOption") {
    if (!c.config.options.some((d) => d.id === s.optionId)) return i;
    let o = [...i.selectedOptionIds];
    if (c.config.selection.mode === "single")
      o = c.config.selection.allowDeselect && o.includes(s.optionId) ? [] : [s.optionId];
    else if (o.includes(s.optionId) && c.config.selection.allowDeselect)
      o = o.filter((d) => d !== s.optionId);
    else if (!o.includes(s.optionId)) {
      const d = c.config.selection.limit;
      (!d || o.length < d) && o.push(s.optionId);
    }
    return { ...i, selectedOptionIds: o, lastAnswer: s.optionId };
  }
  if (c.kind === "dragDrop" && i.kind === "dragDrop") {
    if (s.kind === "placeDraggable") {
      if (!c.config.draggableIds.includes(s.draggableId)) return i;
      const r = c.config.targets.find((g) => g.objectId === s.targetId);
      if (!r) return i;
      const o = i.placements.filter((g) => g.targetId === s.targetId);
      if (r.capacity !== void 0 && o.length >= r.capacity)
        return i;
      const d = i.placements.filter((g) => g.sourceId !== s.draggableId);
      return {
        ...i,
        placements: [...d, { sourceId: s.draggableId, targetId: s.targetId }],
        lastAnswer: \`\${s.draggableId}->\${s.targetId}\`
      };
    }
    if (s.kind === "removePlacement")
      return {
        ...i,
        placements: i.placements.filter((r) => r.sourceId !== s.draggableId)
      };
  }
  if (c.kind === "matchPairs" && i.kind === "matchPairs") {
    if (s.kind === "connectPair") {
      if (!c.config.sourceIds.includes(s.sourceId) || !c.config.targetIds.includes(s.targetId) || i.connections.some(
        (d) => d.sourceId === s.sourceId && d.targetId === s.targetId
      )) return i;
      let o = [...i.connections];
      return c.config.allowMultiplePerSource || (o = o.filter((d) => d.sourceId !== s.sourceId)), c.config.allowMultiplePerTarget || (o = o.filter((d) => d.targetId !== s.targetId)), o.push({ sourceId: s.sourceId, targetId: s.targetId }), { ...i, connections: o };
    }
    if (s.kind === "removePair" && c.config.allowRemove)
      return {
        ...i,
        connections: i.connections.filter(
          (r) => !(r.sourceId === s.sourceId && r.targetId === s.targetId)
        )
      };
  }
  if (c.kind === "arrangeOrder" && i.kind === "arrangeOrder" && s.kind === "reorderItem") {
    const r = [...i.currentOrder];
    if (s.fromIndex < 0 || s.fromIndex >= r.length || s.toIndex < 0 || s.toIndex >= r.length)
      return i;
    const [o] = r.splice(s.fromIndex, 1);
    return o && r.splice(s.toIndex, 0, o), { ...i, currentOrder: r };
  }
  if (c.kind === "fillBlanks" && i.kind === "fillBlanks" && s.kind === "setBlank")
    return {
      ...i,
      responses: { ...i.responses, [s.blankId]: s.value },
      lastAnswer: s.value
    };
  if (c.kind === "counting" && i.kind === "counting") {
    if (s.kind === "countTap") {
      if (!c.config.countableIds.includes(s.objectId) || c.config.preventDuplicates && i.countedIds.includes(s.objectId))
        return i;
      const r = i.count + c.config.step;
      return c.config.max !== void 0 && r > c.config.max ? i : {
        ...i,
        count: r,
        countedIds: i.countedIds.includes(s.objectId) ? i.countedIds : [...i.countedIds, s.objectId],
        lastAnswer: r
      };
    }
    if (s.kind === "countDelta") {
      const r = i.count + s.delta;
      return r < c.config.min || c.config.max !== void 0 && r > c.config.max ? i : { ...i, count: r, lastAnswer: r };
    }
  }
  if (c.kind === "drawingTracing" && i.kind === "drawingTracing") {
    if (s.kind === "addStroke") {
      const r = [...i.strokes, s.stroke], o = E1(
        r,
        c.config.referenceStrokes,
        c.config.tolerancePx
      );
      return { ...i, strokes: r, ...o };
    }
    if (s.kind === "clearStrokes")
      return { ...i, strokes: [], coverage: 0, accuracy: 0 };
  }
  if (c.kind === "coloring" && i.kind === "coloring" && s.kind === "colorRegion")
    return {
      ...i,
      regionColors: { ...i.regionColors, [s.regionId]: s.color.toUpperCase() },
      lastAnswer: s.color.toUpperCase()
    };
  if (c.kind === "voiceAnswer" && i.kind === "voiceAnswer" && s.kind === "voicePhase")
    return {
      ...i,
      phase: s.phase,
      transcript: s.transcript ?? i.transcript,
      errorReason: s.errorReason,
      lastAnswer: s.transcript ?? i.lastAnswer
    };
  if (c.kind === "puzzle" && i.kind === "puzzle" && s.kind === "placePuzzlePiece") {
    const r = c.config.pieces.find((b) => b.objectId === s.objectId);
    if (!r || i.placements.some((b) => b.objectId === s.objectId && b.locked)) return i;
    const o = Math.hypot(
      s.position.x - r.targetPosition.x,
      s.position.y - r.targetPosition.y
    ), d = iv(s.rotationDeg, r.targetRotationDeg), g = o <= c.config.snapDistance && d <= c.config.rotationToleranceDeg, m = g ? { ...r.targetPosition } : s.position, x = g ? r.targetRotationDeg : s.rotationDeg;
    return {
      ...i,
      placements: i.placements.map(
        (b) => b.objectId === s.objectId ? {
          ...b,
          position: m,
          rotationDeg: x,
          locked: c.config.lockCompleted && g
        } : b
      )
    };
  }
  return c.kind === "interactiveStory" && i.kind === "interactiveStory" && s.kind === "chooseStory" ? {
    ...i,
    selectedChoiceIds: [s.choiceId],
    lastAnswer: s.choiceId
  } : i;
}
function Ql(c, i) {
  switch (c.kind) {
    case "tapClick": {
      if (i.kind !== "tapClick") return { grade: "incorrect", requiredSatisfied: !1 };
      const s = c.config.validation;
      if (s.kind === "none") {
        const r = c.config.requiredObjectIds;
        return { grade: "ungraded", requiredSatisfied: r ? r.every((d) => i.exploredIds.includes(d)) : !0 };
      }
      if (s.kind === "correctObjects") {
        if (s.match === "any") {
          const m = i.selectedIds.length === 1 && s.correctObjectIds.includes(i.selectedIds[0]);
          return { grade: m ? "correct" : "incorrect", requiredSatisfied: m };
        }
        const r = new Set(s.correctObjectIds), o = new Set(i.selectedIds), d = i.selectedIds.some((m) => !r.has(m));
        return r.size === o.size && !d ? { grade: "correct", requiredSatisfied: !0 } : !d && o.size > 0 ? { grade: "partial", requiredSatisfied: !1 } : { grade: "incorrect", requiredSatisfied: !1 };
      }
      if (s.kind === "sequence") {
        const r = s.objectIds, o = i.tapHistory;
        if (o.length === 0) return { grade: "incorrect", requiredSatisfied: !1 };
        for (let d = 0; d < o.length; d++)
          if (o[d] !== r[d]) return { grade: "incorrect", requiredSatisfied: !1 };
        return o.length === r.length ? { grade: "correct", requiredSatisfied: !0 } : { grade: "partial", requiredSatisfied: !1 };
      }
      if (s.kind === "tapCount") {
        const o = (s.unique ? i.exploredIds.length : i.tapHistory.length) >= s.requiredCount;
        return { grade: o ? "correct" : "incorrect", requiredSatisfied: o };
      }
      return { grade: "ungraded", requiredSatisfied: !0 };
    }
    case "multipleChoice": {
      if (i.kind !== "multipleChoice") return { grade: "incorrect", requiredSatisfied: !1 };
      if (c.config.grading.kind === "ungraded")
        return { grade: "ungraded", requiredSatisfied: i.selectedOptionIds.length > 0 };
      const s = new Set(c.config.grading.correctOptionIds), r = new Set(i.selectedOptionIds), o = i.selectedOptionIds.some((d) => !s.has(d));
      return !o && r.size === s.size ? { grade: "correct", requiredSatisfied: !0 } : !o && r.size > 0 && r.size < s.size ? { grade: "partial", requiredSatisfied: !1 } : { grade: "incorrect", requiredSatisfied: !1 };
    }
    case "dragDrop": {
      if (i.kind !== "dragDrop") return { grade: "incorrect", requiredSatisfied: !1 };
      if (c.config.grading === "free") {
        const o = i.placements.length >= c.config.requiredPlacements;
        return { grade: o ? "ungraded" : "partial", requiredSatisfied: o };
      }
      let s = 0, r = 0;
      for (const o of i.placements) {
        const d = c.config.targets.find((g) => g.objectId === o.targetId);
        d && d.acceptedObjectIds.includes(o.sourceId) ? s++ : r++;
      }
      return r === 0 && s >= c.config.requiredPlacements ? { grade: "correct", requiredSatisfied: !0 } : r > 0 ? { grade: "incorrect", requiredSatisfied: !1 } : { grade: "partial", requiredSatisfied: !1 };
    }
    case "matchPairs": {
      if (i.kind !== "matchPairs") return { grade: "incorrect", requiredSatisfied: !1 };
      const s = (d) => c.config.correctPairs.some(
        (g) => g.sourceId === d.sourceId && g.targetId === d.targetId
      );
      if (i.connections.some((d) => !s(d))) return { grade: "incorrect", requiredSatisfied: !1 };
      const o = i.connections.length >= c.config.requiredPairs;
      return { grade: o ? "correct" : "partial", requiredSatisfied: o };
    }
    case "arrangeOrder": {
      if (i.kind !== "arrangeOrder") return { grade: "incorrect", requiredSatisfied: !1 };
      const s = c.config.correctOrder, r = i.currentOrder;
      if (s.length === r.length && s.every((g, m) => r[m] === g)) return { grade: "correct", requiredSatisfied: !0 };
      const d = r.filter((g, m) => s[m] === g).length;
      return c.config.partialCorrectness && d > 0 ? { grade: "partial", requiredSatisfied: !1 } : { grade: "incorrect", requiredSatisfied: !1 };
    }
    case "fillBlanks": {
      if (i.kind !== "fillBlanks") return { grade: "incorrect", requiredSatisfied: !1 };
      if (!c.config.graded)
        return { grade: "ungraded", requiredSatisfied: c.config.blanks.every((d) => (i.responses[d.id] ?? "").trim().length > 0) };
      let s = !0, r = !1;
      for (const o of c.config.blanks) {
        const d = i.responses[o.id] ?? "";
        Qg(d, o.acceptedAnswers, {
          caseSensitive: c.config.caseSensitive,
          ignoreWhitespace: c.config.ignoreWhitespace,
          normalizeUnicode: c.config.normalizeUnicode,
          language: c.config.language
        }) ? r = !0 : s = !1;
      }
      return s ? { grade: "correct", requiredSatisfied: !0 } : r ? { grade: "partial", requiredSatisfied: !1 } : { grade: "incorrect", requiredSatisfied: !1 };
    }
    case "counting": {
      if (i.kind !== "counting") return { grade: "incorrect", requiredSatisfied: !1 };
      const s = i.count === c.config.targetCount;
      return { grade: s ? "correct" : "incorrect", requiredSatisfied: s };
    }
    case "drawingTracing": {
      if (i.kind !== "drawingTracing") return { grade: "incorrect", requiredSatisfied: !1 };
      if (c.config.mode === "free")
        return { grade: "ungraded", requiredSatisfied: i.strokes.length > 0 };
      const s = i.coverage >= c.config.requiredCoverage, r = c.config.requiredAccuracy === void 0 || i.accuracy >= c.config.requiredAccuracy, o = s && r;
      return { grade: o ? "correct" : "incorrect", requiredSatisfied: o };
    }
    case "coloring": {
      if (i.kind !== "coloring") return { grade: "incorrect", requiredSatisfied: !1 };
      if (c.config.mode === "free")
        return { grade: "ungraded", requiredSatisfied: Object.keys(i.regionColors).length > 0 };
      const s = c.config.regions.every((r) => {
        const o = i.regionColors[r.id];
        return o ? r.expectedColors.map((d) => d.toUpperCase()).includes(o.toUpperCase()) : !1;
      });
      return { grade: s ? "correct" : "incorrect", requiredSatisfied: s };
    }
    case "voiceAnswer": {
      if (i.kind !== "voiceAnswer") return { grade: "incorrect", requiredSatisfied: !1 };
      if (c.config.grading === "pronunciation") return { grade: "ungraded", requiredSatisfied: !1, reasonCode: "assessment-unavailable" };
      if (c.config.grading === "ungraded")
        return { grade: "ungraded", requiredSatisfied: !!i.transcript?.trim() };
      const s = i.transcript ?? "";
      if (!s.trim()) return { grade: "incorrect", requiredSatisfied: !1 };
      const r = Qg(s, c.config.acceptedAnswers, {
        caseSensitive: !1,
        ignoreWhitespace: !0,
        normalizeUnicode: !0,
        language: c.config.language
      });
      return { grade: r ? "correct" : "incorrect", requiredSatisfied: r };
    }
    case "puzzle": {
      if (i.kind !== "puzzle") return { grade: "incorrect", requiredSatisfied: !1 };
      const s = c.config.pieces.every((r) => {
        const o = i.placements.find((m) => m.objectId === r.objectId);
        if (!o) return !1;
        const d = Math.hypot(
          o.position.x - r.targetPosition.x,
          o.position.y - r.targetPosition.y
        ), g = iv(o.rotationDeg, r.targetRotationDeg);
        return d <= c.config.snapDistance && g <= c.config.rotationToleranceDeg;
      });
      return { grade: s ? "correct" : "incorrect", requiredSatisfied: s };
    }
    case "interactiveStory":
      return i.kind !== "interactiveStory" ? { grade: "incorrect", requiredSatisfied: !1 } : { grade: "ungraded", requiredSatisfied: i.selectedChoiceIds.length > 0 };
  }
}
function uv(c, i, s, r) {
  const o = s.activities[c.id], d = o?.kind === "interactiveStory" ? o.selectedChoiceIds : [];
  return c.config.choices.filter((g) => {
    if (!i.scenes[g.destinationSceneId] || g.destinationSceneId === r && !c.config.allowPreviousChoices || !c.config.allowPreviousChoices && d.includes(g.id)) return !1;
    if (g.condition) {
      const m = Jl(g.condition, i, s);
      if (!m.ok || !m.value) return !1;
    }
    return !0;
  });
}
const M1 = 500, z1 = 32;
class N1 {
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
  constructor(i, s = {}) {
    this.onlyScene = !!(s.onlyScene || s.testActivityId), this.doc = structuredClone(i), this.compiled = g1(this.doc), this.onAudioCallback = s.onAudioAction;
    const r = s.startSceneId && this.doc.scenes[s.startSceneId] ? s.startSceneId : this.doc.sceneOrder[0] ?? "";
    this.firstScene = r, this.testActivity = s.mode === "test" ? s.testActivityId : void 0, this.session = {
      id: Xt("sess"),
      projectId: this.doc.id,
      projectRevision: this.doc.revision,
      generation: 1,
      mode: s.mode ?? "preview",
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
      randomSeed: s.randomSeed ?? 42
    }, this.initScopeData("session"), r && this.enterScene(r);
  }
  initScopeData(i, s) {
    for (const r of Object.values(this.doc.variables))
      r && (i === "session" || r.reset === "sceneEntry" && r.scope.kind === "scene" && r.scope.sceneId === s) && (this.session.variables[r.id] = r.initial);
    for (const r of Object.values(this.doc.lists))
      r && (i === "session" || r.reset === "sceneEntry" && r.scope.kind === "scene" && r.scope.sceneId === s) && (this.session.lists[r.id] = [...r.initial]);
    for (const r of Object.values(this.doc.timers))
      r && (i === "session" || r.reset === "sceneEntry" && r.scope.kind === "scene" && r.scope.sceneId === s) && (this.session.timers[r.id] = { running: !1, elapsedMs: 0 });
  }
  pushTrace(i) {
    this.debugTrace.push(i), this.debugTrace.length > M1 && this.debugTrace.shift();
  }
  getEventHooks() {
    return {
      onSpawnVisualAction: (i, s) => {
        this.activeEventActions.push({ ...i, wait: s });
      },
      onAudioAction: (i) => {
        this.onAudioCallback?.(i);
      },
      onNavigationAction: (i) => {
        if (i.category === "navigation")
          if (i.spec.type === "goToScene")
            this.requestNavigation(i.spec.sceneId);
          else if (i.spec.type === "nextScene") {
            const s = this.doc.sceneOrder.indexOf(this.session.sceneId), r = this.doc.sceneOrder[s + 1];
            r ? this.requestNavigation(r) : this.finishLesson();
          } else if (i.spec.type === "previousScene") {
            const s = this.session.sceneHistory[this.session.sceneHistory.length - 2];
            s && this.requestNavigation(s);
          } else i.spec.type === "finishLesson" && this.finishLesson();
      },
      onVariableChanged: (i, s, r) => {
        Ln(
          this.doc,
          this.session,
          {
            id: Xt("evt"),
            sessionId: this.session.id,
            generation: this.session.generation,
            sceneId: s,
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
    this.session.generation += 1, this.session.sceneId = i, this.session.sceneTimeMs = 0, this.session.status = "playing", this.activatedClipIds.clear(), this.activeBlockingActivityId = null, this.pendingBarrier = null, this.activeEventActions = [], this.sceneEndedEmitted = !1, this.initScopeData("sceneEntry", i), Ln(
      this.doc,
      this.session,
      {
        id: Xt("evt"),
        sessionId: this.session.id,
        generation: this.session.generation,
        sceneId: i,
        feedbackTimeMs: this.session.feedbackTimeMs,
        payload: { kind: "sceneStarted" },
        depth: 0
      },
      this.getEventHooks()
    );
    const s = this.testActivity && this.compiled.scenes[i]?.interactiveItems.find((r) => r.activityId === this.testActivity);
    this.session.sceneTimeMs = s ? s.range.startMs : 0, this.processBoundariesAt(this.session.sceneTimeMs);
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
    if (this.autoNavCount += 1, this.autoNavCount > z1) {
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
    return this.activeBlockingActivityId ? this.activeBlockingActivityId : this.getCompiledScene()?.interactiveItems.filter((s) => s.activity.activation === "nonBlocking" && this.session.activities[s.activityId]?.status === "active" && this.session.sceneTimeMs >= s.range.startMs && this.session.sceneTimeMs < s.range.endMs)?.[0]?.activityId ?? null;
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
    const s = this.session.status;
    if (s === "paused" || s === "ended" || s === "error" || s === "disposed")
      return;
    const r = this.session.feedbackTimeMs;
    this.session.feedbackTimeMs += i;
    let o = i;
    for (const b of Object.values(this.doc.timers)) {
      if (!b || b.clock !== "feedback") continue;
      const y = this.session.timers[b.id];
      y?.running && (y.elapsedMs += i);
    }
    if (this.pendingBarrier?.pendingCompletion && this.session.feedbackTimeMs >= this.pendingBarrier.requiredActionEndMs) {
      const b = this.pendingBarrier;
      if (o = Math.max(0, this.session.feedbackTimeMs - Math.max(r, b.requiredActionEndMs)), this.pendingBarrier = null, b.pendingCompletion) {
        const y = this.session.activities[b.activityId];
        if (y && (y.status = "completed"), this.activeBlockingActivityId = null, this.session.status = "playing", b.pendingNavigationSceneId === "finish") {
          this.finishLesson();
          return;
        } else if (b.pendingNavigationSceneId) {
          this.requestNavigation(b.pendingNavigationSceneId);
          return;
        }
      }
    }
    if (this.activeEventActions = this.activeEventActions.filter(
      (b) => !(b.action.endBehavior === "restore" && this.session.feedbackTimeMs >= b.endAtFeedbackMs)
    ), this.session.status !== "playing")
      return;
    const d = this.getCompiledScene();
    if (!d) {
      this.finishLesson();
      return;
    }
    const g = (b) => {
      const y = b - this.session.sceneTimeMs;
      this.session.sceneTimeMs = b;
      for (const p of Object.values(this.doc.timers)) {
        if (!p || p.clock !== "scene") continue;
        const C = this.session.timers[p.id];
        C?.running && (C.elapsedMs += y);
      }
    }, m = Math.min(d.durationMs, this.session.sceneTimeMs + o), x = d.boundaries.filter(
      (b) => b > this.session.sceneTimeMs && b <= m
    );
    for (const b of x)
      if (g(b), this.processBoundariesAt(b), this.session.status !== "playing")
        return;
    if (g(m), this.session.sceneTimeMs >= d.durationMs && !this.sceneEndedEmitted) {
      this.sceneEndedEmitted = !0;
      const b = this.session.generation;
      if (Ln(
        this.doc,
        this.session,
        {
          id: Xt("evt"),
          sessionId: this.session.id,
          generation: this.session.generation,
          sceneId: d.id,
          sceneTimeMs: this.session.sceneTimeMs,
          feedbackTimeMs: this.session.feedbackTimeMs,
          payload: { kind: "sceneEnded" },
          depth: 0
        },
        this.getEventHooks()
      ), this.session.status === "playing" && this.session.generation === b) {
        const p = this.doc.scenes[d.id]?.nextSceneId ?? this.doc.sceneOrder[this.doc.sceneOrder.indexOf(d.id) + 1];
        p && this.doc.scenes[p] ? this.requestNavigation(p) : this.finishLesson();
      }
    }
  }
  processBoundariesAt(i) {
    const s = this.getCompiledScene();
    if (s)
      for (const r of s.interactiveItems) {
        if (r.range.endMs === i && r.activity.activation === "nonBlocking") {
          const o = this.session.activities[r.activityId];
          o?.status === "active" && (o.status = "cancelled");
        }
        if (!(this.testActivity && r.activityId !== this.testActivity) && r.range.startMs === i && !this.activatedClipIds.has(r.clipId)) {
          this.activatedClipIds.add(r.clipId);
          const o = Kg(
            r.activity,
            this.session.randomSeed + r.orderIndex,
            this.session.feedbackTimeMs
          );
          if (this.session.activities[r.activityId] = o, (r.activity.activation === "blocking" || this.testActivity === r.activityId) && (this.activeBlockingActivityId = r.activityId, this.session.status = "waitingForActivity"), Ln(
            this.doc,
            this.session,
            {
              id: Xt("evt"),
              sessionId: this.session.id,
              generation: this.session.generation,
              sceneId: s.id,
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
  submitActivityInput(i, s) {
    if (this.session.status === "paused" || this.session.status === "ended") return;
    const r = this.doc.activities[i], o = this.session.activities[i];
    if (!(!r || !o || r.sceneId !== this.session.sceneId || o.status !== "active") && !(this.activeBlockingActivityId && this.activeBlockingActivityId !== i) && !(r.kind === "interactiveStory" && s.kind === "chooseStory" && !uv(r, this.doc, this.session, r.sceneId).some((d) => d.id === s.choiceId)))
      if (this.autoNavCount = 0, s.kind !== "submit") {
        const d = O1(r, o, s);
        if (d === o) return;
        this.session.activities[i] = d;
        const g = s.kind === "placeDraggable" ? "drop" : s.kind === "connectPair" ? "connect" : s.kind === "addStroke" ? "stroke" : s.kind === "countTap" || s.kind === "countDelta" ? "count" : "tap";
        if (Ln(
          this.doc,
          this.session,
          {
            id: Xt("evt"),
            sessionId: this.session.id,
            generation: this.session.generation,
            sceneId: this.session.sceneId,
            sceneTimeMs: this.session.sceneTimeMs,
            feedbackTimeMs: this.session.feedbackTimeMs,
            payload: { kind: "activityInput", activityId: i, event: g },
            activityId: i,
            activationId: d.activationId,
            attemptId: d.attemptId,
            objectId: "objectId" in s ? s.objectId : void 0,
            depth: 0
          },
          this.getEventHooks()
        ), r.kind === "interactiveStory" && s.kind === "chooseStory") {
          const m = r.config.choices.find((x) => x.id === s.choiceId);
          if (m) {
            this.validateAndComplete(r, d, "objectId" in s ? s.objectId : void 0, m.destinationSceneId);
            return;
          }
        }
        r.submission.mode === "instant" && this.shouldAutoValidateOnInstant(r, d, s) && this.validateAndComplete(
          r,
          d,
          "objectId" in s ? s.objectId : void 0
        );
      } else
        this.validateAndComplete(r, o);
  }
  shouldAutoValidateOnInstant(i, s, r) {
    if (i.kind === "tapClick") return !0;
    if (i.kind === "multipleChoice") return i.config.selection.mode === "single";
    if (i.kind === "counting" && s.kind === "counting")
      return s.count >= i.config.targetCount;
    if (i.kind === "puzzle" && s.kind === "puzzle")
      return Ql(i, s).requiredSatisfied;
    if (i.kind === "dragDrop" && r.kind === "placeDraggable")
      return Ql(i, s).grade !== "partial";
    if (i.kind === "matchPairs" && r.kind === "connectPair") {
      const o = Ql(i, s);
      return o.grade === "correct" || o.grade === "incorrect";
    }
    return i.kind === "drawingTracing" && r.kind === "addStroke" || i.kind === "coloring" && r.kind === "colorRegion" ? Ql(i, s).requiredSatisfied : !1;
  }
  validateAndComplete(i, s, r, o) {
    s.status = "validating", s.attempts += 1, Ln(
      this.doc,
      this.session,
      {
        id: Xt("evt"),
        sessionId: this.session.id,
        generation: this.session.generation,
        sceneId: this.session.sceneId,
        sceneTimeMs: this.session.sceneTimeMs,
        feedbackTimeMs: this.session.feedbackTimeMs,
        payload: { kind: "answerSubmitted", activityId: i.id },
        activityId: i.id,
        activationId: s.activationId,
        attemptId: s.attemptId,
        objectId: r,
        depth: 0
      },
      this.getEventHooks()
    );
    const d = Ql(i, s);
    s.lastResult = d.grade, d.grade === "correct" ? s.correctCount += 1 : d.grade === "incorrect" && (s.incorrectCount += 1);
    const g = this.activeEventActions.length;
    Ln(
      this.doc,
      this.session,
      {
        id: Xt("evt"),
        sessionId: this.session.id,
        generation: this.session.generation,
        sceneId: this.session.sceneId,
        sceneTimeMs: this.session.sceneTimeMs,
        feedbackTimeMs: this.session.feedbackTimeMs,
        payload: { kind: "validationResult", activityId: i.id, result: d.grade },
        activityId: i.id,
        activationId: s.activationId,
        attemptId: s.attemptId,
        objectId: r,
        depth: 0
      },
      this.getEventHooks()
    );
    const x = this.activeEventActions.slice(g).filter((y) => y.wait === "all").reduce((y, p) => Math.max(y, p.endAtFeedbackMs), this.session.feedbackTimeMs);
    if (i.completion.kind === "submitted" || i.completion.kind === "correct" && (d.grade === "correct" || d.grade === "ungraded" && d.requiredSatisfied) || i.completion.kind === "allRequired" && d.requiredSatisfied || i.completion.kind === "manual" && d.requiredSatisfied || i.completion.kind === "condition" && (() => {
      const y = Jl(i.completion.condition, this.doc, this.session);
      return y.ok && y.value;
    })()) {
      s.status = "feedback", Ln(
        this.doc,
        this.session,
        {
          id: Xt("evt"),
          sessionId: this.session.id,
          generation: this.session.generation,
          sceneId: this.session.sceneId,
          sceneTimeMs: this.session.sceneTimeMs,
          feedbackTimeMs: this.session.feedbackTimeMs,
          payload: { kind: "activityCompleted", activityId: i.id },
          activityId: i.id,
          activationId: s.activationId,
          attemptId: s.attemptId,
          depth: 0
        },
        this.getEventHooks()
      );
      const y = this.activeEventActions.slice(g).filter((p) => p.wait === "all").reduce((p, C) => Math.max(p, C.endAtFeedbackMs), x);
      this.activeBlockingActivityId === i.id && (i.feedbackBarrier === "manualContinue" || i.feedbackBarrier === "afterBlockingActions" && y > this.session.feedbackTimeMs) ? this.pendingBarrier = {
        activityId: i.id,
        requiredActionEndMs: y,
        pendingCompletion: i.feedbackBarrier !== "manualContinue",
        pendingNavigationSceneId: o
      } : (s.status = "completed", this.activeBlockingActivityId = null, this.session.status = "playing", o && this.requestNavigation(o));
    } else {
      const y = i.retries.maximumAttempts;
      if (i.retries.allowed && (y === void 0 || s.attempts < y)) {
        if (s.status = "active", s.attemptId = Xt("att"), i.retries.resetSelection) {
          const p = Kg(i, this.session.randomSeed, s.startedAtFeedbackMs);
          this.session.activities[i.id] = {
            ...p,
            activationId: s.activationId,
            attemptId: s.attemptId,
            attempts: s.attempts,
            correctCount: s.correctCount,
            incorrectCount: s.incorrectCount,
            lastResult: s.lastResult
          };
        }
      } else
        s.status = "completed", this.activeBlockingActivityId = null, this.session.status = "playing";
    }
  }
  tapObject(i) {
    if (this.session.status === "paused" || this.session.status === "ended") return;
    this.autoNavCount = 0, Ln(
      this.doc,
      this.session,
      {
        id: Xt("evt"),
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
    const s = this.activeInputActivityId;
    if (s) {
      const r = this.doc.activities[s];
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
    return S1(
      this.doc,
      this.session.sceneId,
      this.session.sceneTimeMs,
      this.session.feedbackTimeMs,
      this.activeEventActions
    );
  }
}
function Jg(c, i) {
  return c ? c.kind === "solid" ? c.color : "url(#" + i + ")" : "none";
}
function $g(c, i, s, r) {
  if (!c || c.kind === "solid") return null;
  const o = [...c.stops].sort((d, g) => d.offset - g.offset).map((d) => /* @__PURE__ */ q.jsx(
    "stop",
    {
      offset: d.offset,
      stopColor: d.color,
      stopOpacity: d.opacity
    },
    d.id
  ));
  return c.kind === "linearGradient" ? /* @__PURE__ */ q.jsx(
    "linearGradient",
    {
      id: i,
      gradientUnits: "userSpaceOnUse",
      x1: s + c.start.x,
      y1: r + c.start.y,
      x2: s + c.end.x,
      y2: r + c.end.y,
      children: o
    }
  ) : /* @__PURE__ */ q.jsx(
    "radialGradient",
    {
      id: i,
      gradientUnits: "userSpaceOnUse",
      cx: s + c.start.x,
      cy: r + c.start.y,
      r: Math.max(
        1e-3,
        Math.hypot(c.end.x - c.start.x, c.end.y - c.start.y)
      ),
      children: o
    }
  );
}
const Yo = ({
  artwork: c,
  onSelectNode: i,
  selectedNodeIds: s = [],
  opacity: r = 1
}) => {
  const o = Qp.useId(), d = (g) => {
    const m = c.nodes[g];
    if (!m || !m.visible) return null;
    const x = o + "-fill-" + m.id, b = o + "-stroke-" + m.id, y = m.appearance.fills.find((ye) => ye.enabled), p = y ? Jg(y.paint, x) : "none", C = y ? y.paint.opacity : 1, j = m.appearance.strokes.find(
      (ye) => ye.enabled !== !1
    ), k = j ? Jg(j.paint, b) : "none", Z = j ? j.width : 0, { x: I, y: B } = m.transform.position, { width: te, height: G } = m.transform.size, ve = I + te / 2, He = B + G / 2, Le = m.transform.rotationDeg, ae = m.transform.flipX ? -1 : 1, he = m.transform.flipY ? -1 : 1, We = [];
    Le && We.push(\`rotate(\${Le} \${ve} \${He})\`), (ae !== 1 || he !== 1) && We.push(
      \`translate(\${ve} \${He}) scale(\${ae} \${he}) translate(\${-ve} \${-He})\`
    );
    const Q = We.length > 0 ? We.join(" ") : void 0, ce = s.includes(m.id), lt = i ? (ye) => {
      ye.stopPropagation(), i(m.id, ye);
    } : void 0;
    if (m.kind === "group")
      return /* @__PURE__ */ q.jsx(
        "g",
        {
          transform: Q,
          opacity: m.appearance.opacity,
          onMouseDown: lt,
          children: m.childIds.map((ye) => d(ye))
        },
        m.id
      );
    let Ge = null;
    if (m.kind === "shape") {
      const ye = m.geometry;
      if (ye.kind === "rectangle")
        Ge = /* @__PURE__ */ q.jsx(
          "rect",
          {
            x: I,
            y: B,
            width: te,
            height: G,
            rx: ye.radius,
            fill: p,
            fillOpacity: C,
            stroke: k,
            strokeWidth: Z
          }
        );
      else if (ye.kind === "ellipse")
        Ge = /* @__PURE__ */ q.jsx(
          "ellipse",
          {
            cx: ve,
            cy: He,
            rx: te / 2,
            ry: G / 2,
            fill: p,
            fillOpacity: C,
            stroke: k,
            strokeWidth: Z
          }
        );
      else if (ye.kind === "polygon") {
        const ke = ye.points.map((O) => \`\${I + O.x},\${B + O.y}\`).join(" ");
        Ge = /* @__PURE__ */ q.jsx(
          "polygon",
          {
            points: ke,
            fill: p,
            fillOpacity: C,
            stroke: k,
            strokeWidth: Z,
            strokeLinejoin: "round"
          }
        );
      } else if (ye.kind === "star") {
        const ke = [], O = Math.max(3, ye.points), U = Math.min(te, G) / 2, K = U * ye.innerRatio;
        for (let me = 0; me < O * 2; me++) {
          const fe = me % 2 === 0 ? U : K, Je = Math.PI / O * me - Math.PI / 2;
          ke.push(\`\${ve + Math.cos(Je) * fe},\${He + Math.sin(Je) * fe}\`);
        }
        Ge = /* @__PURE__ */ q.jsx(
          "polygon",
          {
            points: ke.join(" "),
            fill: p,
            fillOpacity: C,
            stroke: k,
            strokeWidth: Z,
            strokeLinejoin: "round"
          }
        );
      } else if (ye.kind === "line")
        Ge = /* @__PURE__ */ q.jsx(
          "line",
          {
            x1: I + ye.from.x,
            y1: B + ye.from.y,
            x2: I + ye.to.x,
            y2: B + ye.to.y,
            stroke: k !== "none" ? k : p,
            strokeWidth: Z || 4,
            strokeLinecap: "round"
          }
        );
      else if (ye.kind === "path") {
        const ke = ye.segments.map((O) => {
          const U = O.command;
          return U.kind === "M" ? \`M \${I + U.to.x} \${B + U.to.y}\` : U.kind === "L" ? \`L \${I + U.to.x} \${B + U.to.y}\` : U.kind === "Q" ? \`Q \${I + U.control.x} \${B + U.control.y} \${I + U.to.x} \${B + U.to.y}\` : U.kind === "C" ? \`C \${I + U.control1.x} \${B + U.control1.y} \${I + U.control2.x} \${B + U.control2.y} \${I + U.to.x} \${B + U.to.y}\` : "Z";
        }).join(" ");
        Ge = /* @__PURE__ */ q.jsx(
          "path",
          {
            d: ke,
            fill: p,
            fillOpacity: C,
            fillRule: ye.fillRule,
            stroke: k,
            strokeWidth: Z,
            strokeLinecap: "round",
            strokeLinejoin: "round"
          }
        );
      }
    } else m.kind === "text" && (Ge = /* @__PURE__ */ q.jsx(
      "text",
      {
        x: ve,
        y: He,
        textAnchor: "middle",
        dominantBaseline: "central",
        fontFamily: m.style.fontFamily,
        fontSize: m.style.fontSize,
        fontWeight: m.style.fontWeight,
        fill: p,
        children: m.text.split(\`
\`).map((ye, ke, O) => /* @__PURE__ */ q.jsx(
          "tspan",
          {
            x: ve,
            dy: ke ? m.style.fontSize * m.style.lineHeight : -(O.length - 1) * m.style.fontSize * m.style.lineHeight / 2,
            children: ye || " "
          },
          ke
        ))
      }
    ));
    return /* @__PURE__ */ q.jsxs(
      "g",
      {
        transform: Q,
        opacity: m.appearance.opacity * r,
        strokeOpacity: j?.paint.opacity,
        onMouseDown: lt,
        children: [
          (y?.paint.kind && y.paint.kind !== "solid" || j?.paint.kind && j.paint.kind !== "solid") && /* @__PURE__ */ q.jsxs("defs", { children: [
            $g(y?.paint, x, I, B),
            $g(j?.paint, b, I, B)
          ] }),
          Ge,
          ce && /* @__PURE__ */ q.jsx(
            "rect",
            {
              x: I - 2,
              y: B - 2,
              width: te + 4,
              height: G + 4,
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
  return /* @__PURE__ */ q.jsx("g", { children: c.rootNodeIds.map((g) => d(g)) });
};
function C1({
  doc: c,
  obj: i,
  ev: s,
  transform: r,
  session: o
}) {
  const d = i.kind === "image" ? c.assets[s?.overrideAssetId ?? i.assetId] : void 0, g = nv(
    d?.kind === "image" ? d.source.blobId : void 0
  ), { x: m, y: x } = r.position, { width: b, height: y } = r.size, p = m + b / 2, C = x + y / 2;
  let j = null;
  if (i.kind === "character") {
    const k = c.assets[i.assetId], Z = s?.poseId ?? i.poseOverrideId ?? (k?.kind === "character" ? k.defaultPoseId : void 0), I = Z ? c.poses[Z] : void 0, B = I ? c.artworks[I.artworkId] : k?.kind === "character" ? c.artworks[k.originalArtworkId] : void 0;
    B && (j = /* @__PURE__ */ q.jsx(
      "svg",
      {
        x: m,
        y: x,
        width: b,
        height: y,
        viewBox: \`0 0 \${B.artboard.width} \${B.artboard.height}\`,
        children: /* @__PURE__ */ q.jsx(Yo, { artwork: B })
      }
    ));
  } else if (i.kind === "artwork") {
    const k = c.assets[s?.overrideAssetId ?? i.assetId], Z = k?.kind === "artwork" ? c.artworks[k.artworkId] : void 0;
    Z && (j = /* @__PURE__ */ q.jsx(
      "svg",
      {
        x: m,
        y: x,
        width: b,
        height: y,
        viewBox: \`0 0 \${Z.artboard.width} \${Z.artboard.height}\`,
        children: /* @__PURE__ */ q.jsx(Yo, { artwork: Z })
      }
    ));
  } else if (i.kind === "shape") {
    const k = s?.overrideColor ?? (i.appearance.fills[0]?.paint.kind === "solid" ? i.appearance.fills[0].paint.color : "#8B7CF6"), Z = i.appearance.strokes[0]?.paint.kind === "solid" ? i.appearance.strokes[0].paint.color : "none", I = i.appearance.strokes[0]?.width ?? 0;
    if (i.geometry.kind === "ellipse")
      j = /* @__PURE__ */ q.jsx(
        "ellipse",
        {
          cx: p,
          cy: C,
          rx: b / 2,
          ry: y / 2,
          fill: k,
          stroke: Z,
          strokeWidth: I
        }
      );
    else if (i.geometry.kind === "rectangle")
      j = /* @__PURE__ */ q.jsx(
        "rect",
        {
          x: m,
          y: x,
          width: b,
          height: y,
          rx: i.geometry.radius,
          fill: k,
          stroke: Z,
          strokeWidth: I
        }
      );
    else if (i.geometry.kind === "star") {
      const B = [], te = i.geometry.points, G = Math.min(b, y) / 2, ve = G * i.geometry.innerRatio;
      for (let He = 0; He < te * 2; He++) {
        const Le = He % 2 === 0 ? G : ve, ae = Math.PI / te * He - Math.PI / 2;
        B.push(\`\${p + Math.cos(ae) * Le},\${C + Math.sin(ae) * Le}\`);
      }
      j = /* @__PURE__ */ q.jsx(
        "polygon",
        {
          points: B.join(" "),
          fill: k,
          stroke: Z,
          strokeWidth: I
        }
      );
    } else if (i.geometry.kind === "polygon") {
      const B = i.geometry.points.map((te) => \`\${m + te.x},\${x + te.y}\`).join(" ");
      j = /* @__PURE__ */ q.jsx("polygon", { points: B, fill: k, stroke: Z, strokeWidth: I });
    }
  } else if (i.kind === "text") {
    const k = s?.overrideColor ?? (i.appearance.fills[0]?.paint.kind === "solid" ? i.appearance.fills[0].paint.color : "#1E293B"), Z = s?.overrideText ?? i.text;
    j = /* @__PURE__ */ q.jsx(
      "text",
      {
        x: i.style.align === "left" ? m : i.style.align === "right" ? m + b : p,
        y: C,
        textAnchor: i.style.align === "left" ? "start" : i.style.align === "right" ? "end" : "middle",
        dominantBaseline: "central",
        fontFamily: i.style.fontFamily,
        fontSize: i.style.fontSize,
        fontWeight: i.style.fontWeight,
        fill: k,
        children: Z.split(\`
\`).map((I, B, te) => /* @__PURE__ */ q.jsx(
          "tspan",
          {
            x: i.style.align === "left" ? m : i.style.align === "right" ? m + b : p,
            dy: B ? i.style.fontSize * i.style.lineHeight : -(te.length - 1) * i.style.fontSize * i.style.lineHeight / 2,
            children: I || " "
          },
          B
        ))
      }
    );
  } else if (i.kind === "dataDisplay") {
    const k = i.appearance.fills[0]?.paint.kind === "solid" ? i.appearance.fills[0].paint.color : "#312E81", Z = o ? tu(i.binding, c, o) : void 0, I = i.binding.kind === "variable" ? c.variables[i.binding.variableId]?.initial : void 0, B = h1(
      Z?.ok ? Z.value : I,
      i.format.prefix,
      i.format.suffix
    );
    j = /* @__PURE__ */ q.jsx(
      "text",
      {
        x: i.style.align === "right" ? m + b : i.style.align === "left" ? m : p,
        y: C,
        textAnchor: i.style.align === "right" ? "end" : i.style.align === "left" ? "start" : "middle",
        dominantBaseline: "central",
        fontFamily: i.style.fontFamily,
        fontSize: i.style.fontSize,
        fontWeight: i.style.fontWeight,
        fill: k,
        children: B
      }
    );
  } else i.kind === "image" && g && (j = /* @__PURE__ */ q.jsx(
    "image",
    {
      href: g,
      x: m,
      y: x,
      width: b,
      height: y,
      preserveAspectRatio: i.fit === "stretch" ? "none" : i.fit === "fill" ? "xMidYMid slice" : "xMidYMid meet"
    }
  ));
  return j;
}
function k1({ activity: c, run: i, submit: s, paused: r }) {
  const o = Ce.useRef(null), d = Ce.useRef(null), [g, m] = Ce.useState(""), x = () => {
    d.current && clearTimeout(d.current);
    const C = o.current;
    C && (o.current = null, C.onresult = null, C.onerror = null, C.onend = null, C.abort());
  };
  if (Ce.useEffect(() => (r && x(), x), [r, i.attemptId]), c.config.grading === "pronunciation") return /* @__PURE__ */ q.jsx("div", { className: "cs-activity-hud", role: "status", children: "This lesson requires a pronunciation assessment provider." });
  const b = (C) => {
    x(), s({ kind: "voicePhase", phase: "failed", errorReason: C });
  }, y = (C) => {
    C.trim() && (x(), s({ kind: "voicePhase", phase: "finished", transcript: C }), s({ kind: "submit" }));
  }, p = () => {
    if (o.current) {
      x(), s({ kind: "voicePhase", phase: "ready" });
      return;
    }
    const C = window, j = C.SpeechRecognition ?? C.webkitSpeechRecognition;
    if (!j) {
      b("Speech recognition is unavailable in this browser.");
      return;
    }
    const k = new j();
    o.current = k, k.lang = c.config.language, k.interimResults = !1, k.onresult = (Z) => {
      if (o.current !== k) return;
      const I = Array.from(Z.results).find((B) => B.isFinal);
      I?.[0].transcript.trim() && y(I[0].transcript);
    }, k.onerror = () => b("Could not recognize speech. Try again."), k.onend = () => b("No final transcript received.");
    try {
      k.start(), s({ kind: "voicePhase", phase: "listening" }), d.current = setTimeout(() => b("Listening timed out."), Math.max(1, Math.min(c.config.recordingLimitMs, c.config.recognitionTimeoutMs)));
    } catch {
      b("Microphone access is unavailable.");
    }
  };
  return /* @__PURE__ */ q.jsxs("div", { className: "cs-activity-hud", children: [
    /* @__PURE__ */ q.jsxs("button", { className: "cs-btn cs-btn--primary", disabled: r, onClick: p, children: [
      /* @__PURE__ */ q.jsx(a1, { size: 15 }),
      o.current ? "Stop listening" : "Speak answer"
    ] }),
    i.errorReason && /* @__PURE__ */ q.jsx("span", { role: "status", children: i.errorReason }),
    c.config.textFallback && /* @__PURE__ */ q.jsxs("form", { onSubmit: (C) => {
      C.preventDefault(), y(g);
    }, children: [
      /* @__PURE__ */ q.jsx("input", { "aria-label": "Typed answer", className: "cs-activity-hud__input", value: g, onChange: (C) => m(C.target.value) }),
      /* @__PURE__ */ q.jsx("button", { className: "cs-btn", disabled: r || !g.trim(), children: "Submit" })
    ] })
  ] });
}
const R1 = ({
  project: c,
  mode: i,
  startSceneId: s,
  testActivityId: r,
  onlyScene: o,
  showDiagnosticsToggle: d = !1
}) => {
  const g = Ce.useMemo(
    () => new N1(c, { mode: i, startSceneId: s, testActivityId: r, onlyScene: o }),
    [c, i, s, r, o]
  ), [, m] = Ce.useState(0), [x, b] = Ce.useState(!1), [y, p] = Ce.useState(null), [C, j] = Ce.useState(null), [k, Z] = Ce.useState("#EF4444"), [I, B] = Ce.useState(!1), te = Ce.useRef(0);
  Ce.useEffect(() => {
    let O = performance.now();
    const U = (K) => {
      const me = Math.min(100, K - O);
      O = K, g.step(me), m((fe) => fe + 1), te.current = requestAnimationFrame(U);
    };
    return te.current = requestAnimationFrame(U), () => cancelAnimationFrame(te.current);
  }, [g]);
  const G = g.session, ve = c.scenes[G.sceneId], He = Ce.useMemo(() => lv(c, G.sceneId), [c, G.sceneId]), Le = g.evaluateVisuals(), ae = c.settings.canvas.width, he = c.settings.canvas.height, We = g.activeInputActivityId, Q = We ? c.activities[We] : void 0, ce = We ? G.activities[We] : void 0, lt = ve?.background.kind === "asset" ? c.assets[ve.background.assetId] : void 0, Ge = lt?.kind === "artwork" ? c.artworks[lt.artworkId] : void 0, ye = (He?.visualItems ?? []).map((O) => c.objects[O.objectId]).filter((O) => !!O), ke = (O) => {
    const U = Le[O.id];
    if (!U || !U.visible) return null;
    const K = ce?.kind === "puzzle" ? ce.placements.find((Xe) => Xe.objectId === O.id) : void 0, me = ce?.kind === "dragDrop" ? ce.placements.find((Xe) => Xe.sourceId === O.id) : void 0, fe = me && Le[me.targetId]?.transform, Je = K ? { ...U.transform, position: K.position, rotationDeg: K.rotationDeg } : fe ? { ...U.transform, position: { x: fe.position.x + (fe.size.width - U.transform.size.width) / 2, y: fe.position.y + (fe.size.height - U.transform.size.height) / 2 } } : U.transform, Et = Q?.kind === "coloring" && Q.config.regions.find((Xe) => Xe.objectId === O.id), gn = Et && ce?.kind === "coloring" ? ce.regionColors[Et.id] : void 0, S = () => {
      Et && Q ? g.submitActivityInput(Q.id, { kind: "colorRegion", regionId: Et.id, color: k }) : g.tapObject(O.id);
    }, { x: w, y: W } = Je.position, { width: P, height: _e } = Je.size, Se = w + P / 2, Ee = W + _e / 2, $ = Je.rotationDeg + U.offsetRotationDeg, le = (Je.flipX ? -1 : 1) * U.squashX, ln = (Je.flipY ? -1 : 1) * U.squashY, Wl = \`translate(\${U.offsetX} \${U.offsetY}) rotate(\${$} \${Se} \${Ee}) translate(\${Se} \${Ee}) scale(\${le} \${ln}) translate(\${-Se} \${-Ee})\`;
    return /* @__PURE__ */ q.jsxs(
      "g",
      {
        transform: Wl,
        opacity: U.opacity,
        className: "cs-player-obj",
        role: "button",
        "aria-label": O.name,
        tabIndex: 0,
        onKeyDown: (Xe) => {
          (Xe.key === "Enter" || Xe.key === " ") && (Xe.preventDefault(), S());
        },
        onPointerDown: (Xe) => {
          if (!K || K.locked || !Q) return;
          const $e = Xe.currentTarget.ownerSVGElement?.getScreenCTM();
          if (!$e) return;
          const De = new DOMPoint(Xe.clientX, Xe.clientY).matrixTransform($e.inverse()), yt = Xe.currentTarget;
          yt.setPointerCapture(Xe.pointerId);
          const $n = (Ma) => {
            const za = new DOMPoint(Ma.clientX, Ma.clientY).matrixTransform($e.inverse());
            g.submitActivityInput(Q.id, { kind: "placePuzzlePiece", objectId: O.id, position: { x: K.position.x + za.x - De.x, y: K.position.y + za.y - De.y }, rotationDeg: K.rotationDeg }), yt.removeEventListener("pointercancel", sn);
          }, sn = () => yt.removeEventListener("pointerup", $n);
          yt.addEventListener("pointerup", $n, { once: !0 }), yt.addEventListener("pointercancel", sn, { once: !0 });
        },
        onClick: S,
        children: [
          /* @__PURE__ */ q.jsx(C1, { doc: c, obj: O, ev: gn ? { ...U, overrideColor: gn } : U, transform: Je, session: G }),
          U.highlight && /* @__PURE__ */ q.jsx(
            "rect",
            {
              x: w - 8,
              y: W - 8,
              width: P + 16,
              height: _e + 16,
              rx: 14,
              fill: "none",
              stroke: U.highlight.color,
              strokeWidth: U.highlight.width,
              opacity: U.highlight.intensity
            }
          )
        ]
      },
      O.id
    );
  };
  return /* @__PURE__ */ q.jsxs("div", { className: "cs-player", children: [
    He?.audioItems.map((O) => {
      const U = c.assets[O.clip.assetId], K = He.audioItems.some((me) => me.track.audio?.solo);
      return U?.kind === "audio" && /* @__PURE__ */ q.jsx(
        $p,
        {
          item: O,
          asset: U,
          sceneTime: G.sceneTimeMs,
          playing: G.status === "playing" && (!K || !!O.track.audio?.solo)
        },
        O.clipId
      );
    }),
    /* @__PURE__ */ q.jsxs("div", { className: "cs-player__bar", children: [
      /* @__PURE__ */ q.jsxs("div", { className: "cs-player__controls", children: [
        /* @__PURE__ */ q.jsxs(
          "button",
          {
            type: "button",
            className: "cs-btn cs-btn--sm cs-btn--primary",
            onClick: () => G.status === "paused" ? g.resume() : g.pause(),
            children: [
              G.status === "paused" ? /* @__PURE__ */ q.jsx(s1, { size: 14 }) : /* @__PURE__ */ q.jsx(i1, { size: 14 }),
              /* @__PURE__ */ q.jsx("span", { children: G.status === "paused" ? "Resume" : "Pause" })
            ]
          }
        ),
        /* @__PURE__ */ q.jsxs("button", { type: "button", className: "cs-btn cs-btn--sm", onClick: () => g.restart(), children: [
          /* @__PURE__ */ q.jsx(Bg, { size: 14 }),
          /* @__PURE__ */ q.jsx("span", { children: "Restart" })
        ] }),
        /* @__PURE__ */ q.jsxs("span", { className: "cs-player__status", children: [
          ve?.name ?? "Ended",
          " · ",
          G.status
        ] })
      ] }),
      /* @__PURE__ */ q.jsxs("div", { className: "cs-player__controls", children: [
        /* @__PURE__ */ q.jsxs("span", { className: "cs-player__time tabular-nums", children: [
          "Scene ",
          (G.sceneTimeMs / 1e3).toFixed(1),
          "s / ",
          ((He?.durationMs ?? 0) / 1e3).toFixed(1),
          "s"
        ] }),
        d && /* @__PURE__ */ q.jsxs(
          "button",
          {
            type: "button",
            className: \`cs-btn cs-btn--sm \${x ? "cs-btn--primary" : ""}\`,
            onClick: () => b((O) => !O),
            children: [
              /* @__PURE__ */ q.jsx(t1, { size: 14 }),
              /* @__PURE__ */ q.jsx("span", { children: "Trace" })
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ q.jsxs("div", { className: "cs-player__stage-wrap", children: [
      /* @__PURE__ */ q.jsxs("svg", { className: "cs-player__svg", viewBox: \`0 0 \${ae} \${he}\`, children: [
        ve?.background.kind === "solid" ? /* @__PURE__ */ q.jsx("rect", { x: 0, y: 0, width: ae, height: he, fill: ve.background.color }) : Ge ? /* @__PURE__ */ q.jsx("svg", { x: 0, y: 0, width: ae, height: he, viewBox: \`0 0 \${Ge.artboard.width} \${Ge.artboard.height}\`, preserveAspectRatio: "xMidYMid slice", children: /* @__PURE__ */ q.jsx(Yo, { artwork: Ge }) }) : /* @__PURE__ */ q.jsx("rect", { x: 0, y: 0, width: ae, height: he, fill: "#F8FAFC" }),
        ye.map((O) => ke(O)),
        Q?.kind === "drawingTracing" && ce?.kind === "drawingTracing" && c.objects[Q.config.regionObjectId] && /* @__PURE__ */ q.jsx(
          Kp,
          {
            activity: Q,
            run: ce,
            region: c.objects[Q.config.regionObjectId],
            submit: (O) => g.submitActivityInput(Q.id, { kind: "addStroke", stroke: O })
          },
          ce.attemptId
        )
      ] }),
      Q && ce && ce.status !== "completed" && /* @__PURE__ */ q.jsxs("div", { className: "cs-player__activity-overlay", children: [
        Q.feedbackBarrier === "manualContinue" && ce.status === "feedback" && /* @__PURE__ */ q.jsx(
          "button",
          {
            className: "cs-btn cs-btn--primary",
            disabled: G.feedbackTimeMs < (g.pendingBarrier?.requiredActionEndMs ?? 0),
            onClick: () => g.continueAfterFeedback(),
            children: "Continue"
          }
        ),
        Q.kind === "multipleChoice" && ce.kind === "multipleChoice" && /* @__PURE__ */ q.jsx("div", { className: "cs-activity-hud", children: ce.optionOrder.map((O) => {
          const U = Q.config.options.find((K) => K.id === O);
          return U && /* @__PURE__ */ q.jsx(
            "button",
            {
              className: "cs-btn",
              "aria-pressed": ce.selectedOptionIds.includes(O),
              onClick: () => g.submitActivityInput(Q.id, { kind: "selectOption", optionId: O }),
              children: c.objects[U.objectId]?.name
            },
            O
          );
        }) }),
        ce.kind === "counting" && /* @__PURE__ */ q.jsxs("output", { className: "cs-activity-hud", children: [
          "Count ",
          ce.count
        ] }),
        Q.kind === "puzzle" && ce.kind === "puzzle" && Q.config.allowRotation && /* @__PURE__ */ q.jsx("div", { className: "cs-activity-hud", children: ce.placements.map((O) => /* @__PURE__ */ q.jsxs(
          "button",
          {
            className: "cs-btn",
            disabled: O.locked,
            onClick: () => g.submitActivityInput(Q.id, { ...O, kind: "placePuzzlePiece", rotationDeg: (O.rotationDeg + 15) % 360 }),
            children: [
              "Rotate ",
              c.objects[O.objectId]?.name
            ]
          },
          O.objectId
        )) }),
        Q.submission.mode === "manual" && !["fillBlanks", "voiceAnswer", "arrangeOrder"].includes(Q.kind) && /* @__PURE__ */ q.jsx("button", { className: "cs-btn cs-btn--primary", onClick: () => g.submitActivityInput(Q.id, { kind: "submit" }), children: "Check answer" }),
        Q.kind === "fillBlanks" && ce.kind === "fillBlanks" && /* @__PURE__ */ q.jsxs("div", { className: "cs-activity-hud", children: [
          Q.config.blanks.map((O) => /* @__PURE__ */ q.jsx(
            "input",
            {
              type: "text",
              className: "cs-activity-hud__input",
              placeholder: O.placeholder || "Type answer…",
              value: ce.responses[O.id] ?? "",
              onCompositionStart: () => B(!0),
              onCompositionEnd: (U) => {
                B(!1), g.submitActivityInput(Q.id, {
                  kind: "setBlank",
                  blankId: O.id,
                  value: U.target.value
                });
              },
              onChange: (U) => g.submitActivityInput(Q.id, {
                kind: "setBlank",
                blankId: O.id,
                value: U.target.value
              }),
              onKeyDown: (U) => {
                U.key === "Enter" && !I && g.submitActivityInput(Q.id, { kind: "submit" });
              }
            },
            O.id
          )),
          /* @__PURE__ */ q.jsx(
            "button",
            {
              type: "button",
              className: "cs-btn cs-btn--primary",
              onClick: () => g.submitActivityInput(Q.id, { kind: "submit" }),
              children: "Check Answer"
            }
          )
        ] }),
        Q.kind === "arrangeOrder" && ce.kind === "arrangeOrder" && /* @__PURE__ */ q.jsxs("div", { className: "cs-activity-hud", children: [
          ce.currentOrder.map((O, U) => /* @__PURE__ */ q.jsxs(
            "button",
            {
              type: "button",
              className: "cs-btn",
              onClick: () => g.submitActivityInput(Q.id, {
                kind: "reorderItem",
                fromIndex: U,
                toIndex: (U + 1) % ce.currentOrder.length
              }),
              children: [
                c.objects[O]?.name ?? O,
                " ↻"
              ]
            },
            O
          )),
          /* @__PURE__ */ q.jsx(
            "button",
            {
              type: "button",
              className: "cs-btn cs-btn--primary",
              onClick: () => g.submitActivityInput(Q.id, { kind: "submit" }),
              children: "Submit Order"
            }
          )
        ] }),
        Q.kind === "dragDrop" && ce.kind === "dragDrop" && /* @__PURE__ */ q.jsxs("div", { className: "cs-activity-hud", children: [
          Q.config.draggableIds.map((O) => /* @__PURE__ */ q.jsxs(
            "button",
            {
              type: "button",
              className: \`cs-btn \${C === O ? "cs-btn--primary" : ""}\`,
              onClick: () => j(O),
              children: [
                "Pick: ",
                c.objects[O]?.name ?? O
              ]
            },
            O
          )),
          C && Q.config.targets.map((O) => /* @__PURE__ */ q.jsxs(
            "button",
            {
              type: "button",
              className: "cs-btn",
              onClick: () => {
                g.submitActivityInput(Q.id, {
                  kind: "placeDraggable",
                  draggableId: C,
                  targetId: O.objectId
                }), j(null);
              },
              children: [
                "Drop on ",
                c.objects[O.objectId]?.name ?? O.objectId
              ]
            },
            O.objectId
          ))
        ] }),
        Q.kind === "matchPairs" && ce.kind === "matchPairs" && /* @__PURE__ */ q.jsxs("div", { className: "cs-activity-hud", children: [
          Q.config.sourceIds.map((O) => /* @__PURE__ */ q.jsx(
            "button",
            {
              type: "button",
              className: \`cs-btn \${y === O ? "cs-btn--primary" : ""}\`,
              onClick: () => p(O),
              children: c.objects[O]?.name ?? O
            },
            O
          )),
          y && Q.config.targetIds.map((O) => /* @__PURE__ */ q.jsxs(
            "button",
            {
              type: "button",
              className: "cs-btn",
              onClick: () => {
                g.submitActivityInput(Q.id, {
                  kind: "connectPair",
                  sourceId: y,
                  targetId: O
                }), p(null);
              },
              children: [
                "→ ",
                c.objects[O]?.name ?? O
              ]
            },
            O
          ))
        ] }),
        Q.kind === "coloring" && ce.kind === "coloring" && /* @__PURE__ */ q.jsxs("div", { className: "cs-activity-hud", children: [
          Q.config.palette.map((O) => /* @__PURE__ */ q.jsx(
            "button",
            {
              type: "button",
              className: \`cs-btn \${k === O ? "cs-btn--primary" : ""}\`,
              onClick: () => Z(O),
              children: O
            },
            O
          )),
          Q.config.regions.map((O) => /* @__PURE__ */ q.jsxs(
            "button",
            {
              type: "button",
              className: "cs-btn",
              onClick: () => g.submitActivityInput(Q.id, {
                kind: "colorRegion",
                regionId: O.id,
                color: k
              }),
              children: [
                "Fill ",
                O.id
              ]
            },
            O.id
          ))
        ] }),
        Q.kind === "voiceAnswer" && ce.kind === "voiceAnswer" && /* @__PURE__ */ q.jsx(
          k1,
          {
            activity: Q,
            run: ce,
            paused: G.status === "paused",
            submit: (O) => g.submitActivityInput(Q.id, O)
          },
          ce.attemptId
        ),
        Q.kind === "interactiveStory" && /* @__PURE__ */ q.jsx("div", { className: "cs-activity-hud", children: uv(Q, c, G, G.sceneId).map((O) => /* @__PURE__ */ q.jsx(
          "button",
          {
            type: "button",
            className: "cs-btn cs-btn--primary",
            onClick: () => g.submitActivityInput(Q.id, {
              kind: "chooseStory",
              choiceId: O.id
            }),
            children: c.objects[O.objectId]?.name ?? O.id
          },
          O.id
        )) })
      ] }),
      G.status === "ended" && /* @__PURE__ */ q.jsxs("div", { className: "cs-player__ended", children: [
        /* @__PURE__ */ q.jsx("h3", { children: "Lesson Complete" }),
        /* @__PURE__ */ q.jsxs("button", { type: "button", className: "cs-btn cs-btn--primary", onClick: () => g.restart(), children: [
          /* @__PURE__ */ q.jsx(Bg, { size: 15 }),
          /* @__PURE__ */ q.jsx("span", { children: "Play Again" })
        ] })
      ] })
    ] }),
    x && /* @__PURE__ */ q.jsx("div", { className: "cs-player__debug", children: /* @__PURE__ */ q.jsxs("div", { className: "cs-player__debug-cols", children: [
      /* @__PURE__ */ q.jsxs("div", { children: [
        /* @__PURE__ */ q.jsx("strong", { children: "Variables:" }),
        " ",
        Object.entries(G.variables).map(([O, U]) => \`\${c.variables[O]?.name ?? O}=\${String(U)}\`).join(", ") || "none"
      ] }),
      /* @__PURE__ */ q.jsxs("div", { children: [
        /* @__PURE__ */ q.jsxs("strong", { children: [
          "Events (",
          g.debugTrace.length,
          "):"
        ] }),
        " ",
        g.debugTrace.slice(-5).map((O) => O.summary).join(" → ")
      ] })
    ] }) })
  ] });
};
async function D1() {
  const c = hp.createRoot(document.getElementById("root"));
  try {
    const i = await fetch("./lesson.json");
    if (!i.ok) throw new Error("Could not load lesson.json.");
    const s = Xp(await i.json());
    if (!s.ok || !s.document) throw new Error("The lesson is invalid.");
    const r = s.document;
    document.title = r.name, document.documentElement.lang = r.settings.language, c.render(/* @__PURE__ */ q.jsx(R1, { project: r, mode: "player" }));
  } catch (i) {
    c.render(/* @__PURE__ */ q.jsx("p", { role: "alert", children: i instanceof Error ? i.message : "Could not open lesson." }));
  }
}
D1();
`,e=`.cs-player{display:flex;flex-direction:column;inline-size:100%;block-size:100%;background:var(--cs-bg-workspace)}.cs-player__bar{display:flex;align-items:center;justify-content:space-between;padding:var(--cs-space-2) var(--cs-space-4);background:var(--cs-bg-panel);border-block-end:1px solid var(--cs-border)}.cs-player__controls{display:flex;align-items:center;gap:var(--cs-space-2)}.cs-player__status{font-size:var(--cs-text-control);color:var(--cs-text-secondary)}.cs-player__time{font-size:var(--cs-text-control);color:var(--cs-accent-strong)}.cs-player__stage-wrap{flex:1;position:relative;display:flex;align-items:center;justify-content:center;padding:var(--cs-space-4);background:var(--cs-bg-canvas);overflow:hidden}.cs-player__svg{max-inline-size:100%;max-block-size:100%;aspect-ratio:16/9;border:1px solid var(--cs-border-strong);border-radius:var(--cs-radius-md);box-shadow:0 12px 36px #00000080}.cs-player__activity-overlay{position:absolute;inset-block-end:var(--cs-space-5);inset-inline:0;display:flex;justify-content:center;pointer-events:none}.cs-player__ended{position:absolute;padding:var(--cs-space-5);background:var(--cs-bg-panel);border:1px solid var(--cs-border-strong);border-radius:var(--cs-radius-lg);box-shadow:var(--cs-shadow-dialog);display:flex;flex-direction:column;align-items:center;gap:var(--cs-space-3)}.cs-player__ended h3{margin:0}.cs-player__debug{padding:var(--cs-space-2) var(--cs-space-4);background:var(--cs-bg-elevated);border-block-start:1px solid var(--cs-border);font-size:var(--cs-text-meta);color:var(--cs-text-secondary)}.cs-player__debug-cols{display:flex;flex-direction:column;gap:4px}.cs-player-obj{cursor:pointer}.cs-activity-hud{pointer-events:auto;display:flex;flex-wrap:wrap;align-items:center;gap:var(--cs-space-2);padding:var(--cs-space-2) var(--cs-space-3);background:var(--cs-bg-panel);border:1px solid var(--cs-accent);border-radius:var(--cs-radius-lg);box-shadow:var(--cs-shadow-popover)}.cs-activity-hud__input{block-size:36px;padding-inline:var(--cs-space-3);background:var(--cs-bg-input);border:1px solid var(--cs-border);border-radius:var(--cs-radius-md);color:var(--cs-text);font-size:15px}.cs-player__drawing-area,.cs-player-obj{touch-action:none}.cs-player__drawing-area{cursor:crosshair}.cs-activity-hud button[aria-pressed=true]{outline:2px solid var(--cs-accent)}:root{--cs-bg-workspace: #14141C;--cs-bg-canvas: #101017;--cs-bg-panel: #1C1C26;--cs-bg-elevated: #242430;--cs-bg-input: #181820;--cs-bg-hover: #2C2C3A;--cs-bg-selected: #3D3459;--cs-border: #343440;--cs-border-strong: #505063;--cs-accent: #8B7CF6;--cs-accent-hover: #A192FF;--cs-accent-strong: #B6A5FF;--cs-on-accent: #14141C;--cs-text: #F2F2F5;--cs-text-secondary: #9B9BAA;--cs-text-muted: #6F6F80;--cs-focus: #B6A5FF;--cs-success: #56B89D;--cs-warning: #E5B65D;--cs-danger: #E57373;--cs-info: #91B7F8;--cs-clip-visual: #51447C;--cs-clip-interactive: #66532E;--cs-clip-audio: #305B54;--cs-clip-label: #F2F2F5;--cs-playhead: #B6A5FF;color-scheme:dark}:root{--cs-space-1: 4px;--cs-space-2: 8px;--cs-space-3: 12px;--cs-space-4: 16px;--cs-space-5: 24px;--cs-space-6: 32px;--cs-radius-sm: 4px;--cs-radius-md: 6px;--cs-radius-lg: 8px;--cs-shadow-popover: 0 8px 24px rgba(0, 0, 0, .45);--cs-shadow-dialog: 0 16px 40px rgba(0, 0, 0, .55);--cs-transition-fast: .12s cubic-bezier(.2, 0, 0, 1);--cs-transition-panel: .18s cubic-bezier(.2, 0, 0, 1)}:root{--cs-font-sans: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans Tamil", "Kohinoor Tamil", system-ui, sans-serif;--cs-font-mono: ui-monospace, "SFMono-Regular", Menlo, Monaco, Consolas, monospace;--cs-text-project-title: 15px;--cs-text-panel-heading: 14px;--cs-text-section-heading: 13px;--cs-text-label: 13px;--cs-text-control: 12px;--cs-text-meta: 11px;--cs-text-dialog-title: 18px}:root{--cs-topbar-height: 52px;--cs-rail-width: 52px;--cs-design-rail-width: 48px;--cs-toolbar-height: 40px;--cs-panel-width: 320px;--cs-panel-min-width: 280px;--cs-panel-max-width: 420px;--cs-timeline-height: 260px;--cs-track-height: 36px;--cs-control-height: 32px;--cs-control-height-sm: 28px;--cs-control-height-lg: 36px}*,*:before,*:after{box-sizing:border-box}html,body,#root{margin:0;padding:0;inline-size:100%;block-size:100%;background-color:var(--cs-bg-workspace);color:var(--cs-text);font-family:var(--cs-font-sans);font-size:var(--cs-text-label);line-height:1.4;-webkit-font-smoothing:antialiased;overflow:hidden}button,input,select,textarea{font-family:inherit;color:inherit}button{cursor:pointer}.tabular-nums{font-variant-numeric:tabular-nums}@media(prefers-reduced-motion:reduce){:root{--cs-transition-fast: 0ms;--cs-transition-panel: 0ms}}:focus-visible{outline:2px solid var(--cs-focus);outline-offset:2px}.cs-sr-only{position:absolute;inline-size:1px;block-size:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}.cs-btn{display:inline-flex;align-items:center;justify-content:center;gap:var(--cs-space-1);block-size:var(--cs-control-height);padding-inline:var(--cs-space-3);border-radius:var(--cs-radius-md);border:1px solid var(--cs-border);background:var(--cs-bg-elevated);color:var(--cs-text);font-size:var(--cs-text-control);font-weight:500;white-space:nowrap}.cs-btn:hover:not(:disabled){background:var(--cs-bg-hover)}.cs-btn:disabled{opacity:.45;cursor:not-allowed}.cs-btn--sm{block-size:var(--cs-control-height-sm);padding-inline:var(--cs-space-2)}.cs-btn--primary{background:var(--cs-accent);border-color:var(--cs-accent);color:var(--cs-on-accent);font-weight:600}.cs-btn--primary:hover:not(:disabled){background:var(--cs-accent-hover)}.cs-btn--danger{border-color:var(--cs-danger);color:var(--cs-danger)}.cs-tool-btn{display:inline-flex;align-items:center;justify-content:center;inline-size:28px;block-size:28px;border:1px solid transparent;border-radius:var(--cs-radius-sm);background:transparent;color:var(--cs-text-secondary)}.cs-tool-btn:hover{background:var(--cs-bg-hover);color:var(--cs-text)}.cs-tool-btn--active{background:var(--cs-bg-selected);border-color:var(--cs-accent);color:var(--cs-accent-strong)}.cs-tool-btn--danger:hover{color:var(--cs-danger)}.cs-route-loading{display:grid;place-items:center;min-height:48px;color:var(--cs-text-secondary)}.cs-modal-backdrop{position:fixed;inset:0;z-index:1000;display:flex;align-items:center;justify-content:center;background:#0a0a10b8;padding:var(--cs-space-4)}.cs-modal{display:flex;flex-direction:column;max-block-size:90vh;background:var(--cs-bg-panel);border:1px solid var(--cs-border-strong);border-radius:var(--cs-radius-lg);box-shadow:var(--cs-shadow-dialog);overflow:hidden}.cs-modal--sm{inline-size:min(420px,100%)}.cs-modal--md{inline-size:min(640px,100%)}.cs-modal--lg{inline-size:min(960px,100%)}.cs-modal--xl{inline-size:min(1200px,100%);block-size:min(820px,90vh)}.cs-modal__header{display:flex;align-items:center;justify-content:space-between;padding:var(--cs-space-3) var(--cs-space-4);border-block-end:1px solid var(--cs-border)}.cs-modal__title{margin:0;font-size:var(--cs-text-dialog-title);font-weight:600;color:var(--cs-text)}.cs-modal__close{display:inline-flex;align-items:center;justify-content:center;inline-size:28px;block-size:28px;border:none;border-radius:var(--cs-radius-sm);background:transparent;color:var(--cs-text-secondary)}.cs-modal__close:hover{background:var(--cs-bg-hover);color:var(--cs-text)}.cs-modal__body{flex:1;overflow:auto;padding:var(--cs-space-4)}.cs-modal__footer{display:flex;align-items:center;justify-content:flex-end;gap:var(--cs-space-2);padding:var(--cs-space-3) var(--cs-space-4);border-block-start:1px solid var(--cs-border)}
`;export{n as javascript,e as stylesheet};
