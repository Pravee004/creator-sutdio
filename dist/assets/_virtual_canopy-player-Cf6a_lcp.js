const n=`function yp(s) {
  return s && s.__esModule && Object.prototype.hasOwnProperty.call(s, "default") ? s.default : s;
}
var Do = { exports: {} }, es = {};
var Eg;
function pp() {
  if (Eg) return es;
  Eg = 1;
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
  return es.Fragment = i, es.jsx = c, es.jsxs = c, es;
}
var Og;
function bp() {
  return Og || (Og = 1, Do.exports = pp()), Do.exports;
}
var N = bp(), jo = { exports: {} }, ts = {}, Uo = { exports: {} }, wo = {};
var zg;
function _p() {
  return zg || (zg = 1, (function(s) {
    function i(E, B) {
      var F = E.length;
      E.push(B);
      e: for (; 0 < F; ) {
        var be = F - 1 >>> 1, ve = E[be];
        if (0 < o(ve, B))
          E[be] = B, E[F] = ve, F = be;
        else break e;
      }
    }
    function c(E) {
      return E.length === 0 ? null : E[0];
    }
    function r(E) {
      if (E.length === 0) return null;
      var B = E[0], F = E.pop();
      if (F !== B) {
        E[0] = F;
        e: for (var be = 0, ve = E.length, Ke = ve >>> 1; be < Ke; ) {
          var Et = 2 * (be + 1) - 1, yn = E[Et], k = Et + 1, Y = E[k];
          if (0 > o(yn, F))
            k < ve && 0 > o(Y, yn) ? (E[be] = Y, E[k] = F, be = k) : (E[be] = yn, E[Et] = F, be = Et);
          else if (k < ve && 0 > o(Y, F))
            E[be] = Y, E[k] = F, be = k;
          else break e;
        }
      }
      return B;
    }
    function o(E, B) {
      var F = E.sortIndex - B.sortIndex;
      return F !== 0 ? F : E.id - B.id;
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
    var p = [], y = [], S = 1, g = null, x = 3, T = !1, b = !1, D = !1, I = !1, H = typeof setTimeout == "function" ? setTimeout : null, X = typeof clearTimeout == "function" ? clearTimeout : null, U = typeof setImmediate < "u" ? setImmediate : null;
    function ne(E) {
      for (var B = c(y); B !== null; ) {
        if (B.callback === null) r(y);
        else if (B.startTime <= E)
          r(y), B.sortIndex = B.expirationTime, i(p, B);
        else break;
        B = c(y);
      }
    }
    function de(E) {
      if (D = !1, ne(E), !b)
        if (c(p) !== null)
          b = !0, he || (he = !0, Qe());
        else {
          var B = c(y);
          B !== null && De(de, B.startTime - E);
        }
    }
    var he = !1, Q = -1, W = 5, Ce = -1;
    function K() {
      return I ? !0 : !(s.unstable_now() - Ce < W);
    }
    function ue() {
      if (I = !1, he) {
        var E = s.unstable_now();
        Ce = E;
        var B = !0;
        try {
          e: {
            b = !1, D && (D = !1, X(Q), Q = -1), T = !0;
            var F = x;
            try {
              t: {
                for (ne(E), g = c(p); g !== null && !(g.expirationTime > E && K()); ) {
                  var be = g.callback;
                  if (typeof be == "function") {
                    g.callback = null, x = g.priorityLevel;
                    var ve = be(
                      g.expirationTime <= E
                    );
                    if (E = s.unstable_now(), typeof ve == "function") {
                      g.callback = ve, ne(E), B = !0;
                      break t;
                    }
                    g === c(p) && r(p), ne(E);
                  } else r(p);
                  g = c(p);
                }
                if (g !== null) B = !0;
                else {
                  var Ke = c(y);
                  Ke !== null && De(
                    de,
                    Ke.startTime - E
                  ), B = !1;
                }
              }
              break e;
            } finally {
              g = null, x = F, T = !1;
            }
            B = void 0;
          }
        } finally {
          B ? Qe() : he = !1;
        }
      }
    }
    var Qe;
    if (typeof U == "function")
      Qe = function() {
        U(ue);
      };
    else if (typeof MessageChannel < "u") {
      var qe = new MessageChannel(), pe = qe.port2;
      qe.port1.onmessage = ue, Qe = function() {
        pe.postMessage(null);
      };
    } else
      Qe = function() {
        H(ue, 0);
      };
    function De(E, B) {
      Q = H(function() {
        E(s.unstable_now());
      }, B);
    }
    s.unstable_IdlePriority = 5, s.unstable_ImmediatePriority = 1, s.unstable_LowPriority = 4, s.unstable_NormalPriority = 3, s.unstable_Profiling = null, s.unstable_UserBlockingPriority = 2, s.unstable_cancelCallback = function(E) {
      E.callback = null;
    }, s.unstable_forceFrameRate = function(E) {
      0 > E || 125 < E ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : W = 0 < E ? Math.floor(1e3 / E) : 5;
    }, s.unstable_getCurrentPriorityLevel = function() {
      return x;
    }, s.unstable_next = function(E) {
      switch (x) {
        case 1:
        case 2:
        case 3:
          var B = 3;
          break;
        default:
          B = x;
      }
      var F = x;
      x = B;
      try {
        return E();
      } finally {
        x = F;
      }
    }, s.unstable_requestPaint = function() {
      I = !0;
    }, s.unstable_runWithPriority = function(E, B) {
      switch (E) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          E = 3;
      }
      var F = x;
      x = E;
      try {
        return B();
      } finally {
        x = F;
      }
    }, s.unstable_scheduleCallback = function(E, B, F) {
      var be = s.unstable_now();
      switch (typeof F == "object" && F !== null ? (F = F.delay, F = typeof F == "number" && 0 < F ? be + F : be) : F = be, E) {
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
      return ve = F + ve, E = {
        id: S++,
        callback: B,
        priorityLevel: E,
        startTime: F,
        expirationTime: ve,
        sortIndex: -1
      }, F > be ? (E.sortIndex = F, i(y, E), c(p) === null && E === c(y) && (D ? (X(Q), Q = -1) : D = !0, De(de, F - be))) : (E.sortIndex = ve, i(p, E), b || T || (b = !0, he || (he = !0, Qe()))), E;
    }, s.unstable_shouldYield = K, s.unstable_wrapCallback = function(E) {
      var B = x;
      return function() {
        var F = x;
        x = B;
        try {
          return E.apply(this, arguments);
        } finally {
          x = F;
        }
      };
    };
  })(wo)), wo;
}
var Ng;
function Sp() {
  return Ng || (Ng = 1, Uo.exports = _p()), Uo.exports;
}
var qo = { exports: {} }, fe = {};
var Cg;
function xp() {
  if (Cg) return fe;
  Cg = 1;
  var s = /* @__PURE__ */ Symbol.for("react.transitional.element"), i = /* @__PURE__ */ Symbol.for("react.portal"), c = /* @__PURE__ */ Symbol.for("react.fragment"), r = /* @__PURE__ */ Symbol.for("react.strict_mode"), o = /* @__PURE__ */ Symbol.for("react.profiler"), f = /* @__PURE__ */ Symbol.for("react.consumer"), h = /* @__PURE__ */ Symbol.for("react.context"), m = /* @__PURE__ */ Symbol.for("react.forward_ref"), p = /* @__PURE__ */ Symbol.for("react.suspense"), y = /* @__PURE__ */ Symbol.for("react.memo"), S = /* @__PURE__ */ Symbol.for("react.lazy"), g = /* @__PURE__ */ Symbol.for("react.activity"), x = /* @__PURE__ */ Symbol.for("react.view_transition"), T = Symbol.iterator;
  function b(k) {
    return k === null || typeof k != "object" ? null : (k = T && k[T] || k["@@iterator"], typeof k == "function" ? k : null);
  }
  var D = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, I = Object.assign, H = {};
  function X(k, Y, ae) {
    this.props = k, this.context = Y, this.refs = H, this.updater = ae || D;
  }
  X.prototype.isReactComponent = {}, X.prototype.setState = function(k, Y) {
    if (typeof k != "object" && typeof k != "function" && k != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, k, Y, "setState");
  }, X.prototype.forceUpdate = function(k) {
    this.updater.enqueueForceUpdate(this, k, "forceUpdate");
  };
  function U() {
  }
  U.prototype = X.prototype;
  function ne(k, Y, ae) {
    this.props = k, this.context = Y, this.refs = H, this.updater = ae || D;
  }
  var de = ne.prototype = new U();
  de.constructor = ne, I(de, X.prototype), de.isPureReactComponent = !0;
  var he = Array.isArray;
  function Q() {
  }
  var W = { H: null, A: null, T: null, S: null }, Ce = Object.prototype.hasOwnProperty;
  function K(k, Y, ae) {
    var ie = ae.ref;
    return {
      $$typeof: s,
      type: k,
      key: Y,
      ref: ie !== void 0 ? ie : null,
      props: ae
    };
  }
  function ue(k, Y) {
    return K(k.type, Y, k.props);
  }
  function Qe(k) {
    return typeof k == "object" && k !== null && k.$$typeof === s;
  }
  function qe(k) {
    var Y = { "=": "=0", ":": "=2" };
    return "$" + k.replace(/[=:]/g, function(ae) {
      return Y[ae];
    });
  }
  var pe = /\\/+/g;
  function De(k, Y) {
    return typeof k == "object" && k !== null && k.key != null ? qe("" + k.key) : Y.toString(36);
  }
  function E(k) {
    switch (k.status) {
      case "fulfilled":
        return k.value;
      case "rejected":
        throw k.reason;
      default:
        switch (typeof k.status == "string" ? k.then(Q, Q) : (k.status = "pending", k.then(
          function(Y) {
            k.status === "pending" && (k.status = "fulfilled", k.value = Y);
          },
          function(Y) {
            k.status === "pending" && (k.status = "rejected", k.reason = Y);
          }
        )), k.status) {
          case "fulfilled":
            return k.value;
          case "rejected":
            throw k.reason;
        }
    }
    throw k;
  }
  function B(k, Y, ae, ie, ke) {
    var Se = typeof k;
    (Se === "undefined" || Se === "boolean") && (k = null);
    var Ae = !1;
    if (k === null) Ae = !0;
    else
      switch (Se) {
        case "bigint":
        case "string":
        case "number":
          Ae = !0;
          break;
        case "object":
          switch (k.$$typeof) {
            case s:
            case i:
              Ae = !0;
              break;
            case S:
              return Ae = k._init, B(
                Ae(k._payload),
                Y,
                ae,
                ie,
                ke
              );
          }
      }
    if (Ae)
      return ke = ke(k), Ae = ie === "" ? "." + De(k, 0) : ie, he(ke) ? (ae = "", Ae != null && (ae = Ae.replace(pe, "$&/") + "/"), B(ke, Y, ae, "", function(on) {
        return on;
      })) : ke != null && (Qe(ke) && (ke = ue(
        ke,
        ae + (ke.key == null || k && k.key === ke.key ? "" : ("" + ke.key).replace(
          pe,
          "$&/"
        ) + "/") + Ae
      )), Y.push(ke)), 1;
    Ae = 0;
    var ee = ie === "" ? "." : ie + ":";
    if (he(k))
      for (var ce = 0; ce < k.length; ce++)
        ie = k[ce], Se = ee + De(ie, ce), Ae += B(
          ie,
          Y,
          ae,
          Se,
          ke
        );
    else if (ce = b(k), typeof ce == "function")
      for (k = ce.call(k), ce = 0; !(ie = k.next()).done; )
        ie = ie.value, Se = ee + De(ie, ce++), Ae += B(
          ie,
          Y,
          ae,
          Se,
          ke
        );
    else if (Se === "object") {
      if (typeof k.then == "function")
        return B(
          E(k),
          Y,
          ae,
          ie,
          ke
        );
      throw Y = String(k), Error(
        "Objects are not valid as a React child (found: " + (Y === "[object Object]" ? "object with keys {" + Object.keys(k).join(", ") + "}" : Y) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return Ae;
  }
  function F(k, Y, ae) {
    if (k == null) return k;
    var ie = [], ke = 0;
    return B(k, ie, "", "", function(Se) {
      return Y.call(ae, Se, ke++);
    }), ie;
  }
  function be(k) {
    if (k._status === -1) {
      var Y = k._result, ae = Y();
      ae.then(
        function(ie) {
          (k._status === 0 || k._status === -1) && (k._status = 1, k._result = ie, ae.status === void 0 && (ae.status = "fulfilled", ae.value = ie));
        },
        function(ie) {
          (k._status === 0 || k._status === -1) && (k._status = 2, k._result = ie, ae.status === void 0 && (ae.status = "rejected", ae.reason = ie));
        }
      ), k._status === -1 && (k._status = 0, k._result = ae);
    }
    if (k._status === 1) return k._result.default;
    throw k._result;
  }
  var ve = typeof reportError == "function" ? reportError : function(k) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var Y = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof k == "object" && k !== null && typeof k.message == "string" ? String(k.message) : String(k),
        error: k
      });
      if (!window.dispatchEvent(Y)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", k);
      return;
    }
    console.error(k);
  };
  function Ke(k) {
    var Y = W.T, ae = {};
    ae.types = Y !== null ? Y.types : null, W.T = ae;
    try {
      var ie = k(), ke = W.S;
      ke !== null && ke(ae, ie), typeof ie == "object" && ie !== null && typeof ie.then == "function" && ie.then(Q, ve);
    } catch (Se) {
      ve(Se);
    } finally {
      Y !== null && ae.types !== null && (Y.types = ae.types), W.T = Y;
    }
  }
  function Et(k) {
    var Y = W.T;
    if (Y !== null) {
      var ae = Y.types;
      ae === null ? Y.types = [k] : ae.indexOf(k) === -1 && ae.push(k);
    } else Ke(Et.bind(null, k));
  }
  var yn = {
    map: F,
    forEach: function(k, Y, ae) {
      F(
        k,
        function() {
          Y.apply(this, arguments);
        },
        ae
      );
    },
    count: function(k) {
      var Y = 0;
      return F(k, function() {
        Y++;
      }), Y;
    },
    toArray: function(k) {
      return F(k, function(Y) {
        return Y;
      }) || [];
    },
    only: function(k) {
      if (!Qe(k))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return k;
    }
  };
  return fe.Activity = g, fe.Children = yn, fe.Component = X, fe.Fragment = c, fe.Profiler = o, fe.PureComponent = ne, fe.StrictMode = r, fe.Suspense = p, fe.ViewTransition = x, fe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = W, fe.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(k) {
      return W.H.useMemoCache(k);
    }
  }, fe.addTransitionType = Et, fe.cache = function(k) {
    return function() {
      return k.apply(null, arguments);
    };
  }, fe.cacheSignal = function() {
    return null;
  }, fe.cloneElement = function(k, Y, ae) {
    if (k == null)
      throw Error(
        "The argument must be a React element, but you passed " + k + "."
      );
    var ie = I({}, k.props), ke = k.key;
    if (Y != null)
      for (Se in Y.key !== void 0 && (ke = "" + Y.key), Y)
        !Ce.call(Y, Se) || Se === "key" || Se === "__self" || Se === "__source" || Se === "ref" && Y.ref === void 0 || (ie[Se] = Y[Se]);
    var Se = arguments.length - 2;
    if (Se === 1) ie.children = ae;
    else if (1 < Se) {
      for (var Ae = Array(Se), ee = 0; ee < Se; ee++)
        Ae[ee] = arguments[ee + 2];
      ie.children = Ae;
    }
    return K(k.type, ke, ie);
  }, fe.createContext = function(k) {
    return k = {
      $$typeof: h,
      _currentValue: k,
      _currentValue2: k,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, k.Provider = k, k.Consumer = {
      $$typeof: f,
      _context: k
    }, k;
  }, fe.createElement = function(k, Y, ae) {
    var ie, ke = {}, Se = null;
    if (Y != null)
      for (ie in Y.key !== void 0 && (Se = "" + Y.key), Y)
        Ce.call(Y, ie) && ie !== "key" && ie !== "__self" && ie !== "__source" && (ke[ie] = Y[ie]);
    var Ae = arguments.length - 2;
    if (Ae === 1) ke.children = ae;
    else if (1 < Ae) {
      for (var ee = Array(Ae), ce = 0; ce < Ae; ce++)
        ee[ce] = arguments[ce + 2];
      ke.children = ee;
    }
    if (k && k.defaultProps)
      for (ie in Ae = k.defaultProps, Ae)
        ke[ie] === void 0 && (ke[ie] = Ae[ie]);
    return K(k, Se, ke);
  }, fe.createRef = function() {
    return { current: null };
  }, fe.forwardRef = function(k) {
    return { $$typeof: m, render: k };
  }, fe.isValidElement = Qe, fe.lazy = function(k) {
    return {
      $$typeof: S,
      _payload: { _status: -1, _result: k },
      _init: be
    };
  }, fe.memo = function(k, Y) {
    return {
      $$typeof: y,
      type: k,
      compare: Y === void 0 ? null : Y
    };
  }, fe.startTransition = Ke, fe.unstable_useCacheRefresh = function() {
    return W.H.useCacheRefresh();
  }, fe.use = function(k) {
    return W.H.use(k);
  }, fe.useActionState = function(k, Y, ae) {
    return W.H.useActionState(k, Y, ae);
  }, fe.useCallback = function(k, Y) {
    return W.H.useCallback(k, Y);
  }, fe.useContext = function(k) {
    return W.H.useContext(k);
  }, fe.useDebugValue = function() {
  }, fe.useDeferredValue = function(k, Y) {
    return W.H.useDeferredValue(k, Y);
  }, fe.useEffect = function(k, Y) {
    return W.H.useEffect(k, Y);
  }, fe.useEffectEvent = function(k) {
    return W.H.useEffectEvent(k);
  }, fe.useId = function() {
    return W.H.useId();
  }, fe.useImperativeHandle = function(k, Y, ae) {
    return W.H.useImperativeHandle(k, Y, ae);
  }, fe.useInsertionEffect = function(k, Y) {
    return W.H.useInsertionEffect(k, Y);
  }, fe.useLayoutEffect = function(k, Y) {
    return W.H.useLayoutEffect(k, Y);
  }, fe.useMemo = function(k, Y) {
    return W.H.useMemo(k, Y);
  }, fe.useOptimistic = function(k, Y) {
    return W.H.useOptimistic(k, Y);
  }, fe.useReducer = function(k, Y, ae) {
    return W.H.useReducer(k, Y, ae);
  }, fe.useRef = function(k) {
    return W.H.useRef(k);
  }, fe.useState = function(k) {
    return W.H.useState(k);
  }, fe.useSyncExternalStore = function(k, Y, ae) {
    return W.H.useSyncExternalStore(
      k,
      Y,
      ae
    );
  }, fe.useTransition = function() {
    return W.H.useTransition();
  }, fe.version = "19.3.1", fe;
}
var Rg;
function ef() {
  return Rg || (Rg = 1, qo.exports = xp()), qo.exports;
}
var Io = { exports: {} }, bt = {};
var Dg;
function Tp() {
  if (Dg) return bt;
  Dg = 1;
  var s = ef();
  function i(S) {
    var g = "https://react.dev/errors/" + S;
    if (1 < arguments.length) {
      g += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var x = 2; x < arguments.length; x++)
        g += "&args[]=" + encodeURIComponent(arguments[x]);
    }
    return "Minified React error #" + S + "; visit " + g + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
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
  function m(S, g, x) {
    var T = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: o,
      key: T == null ? null : T === h ? h : "" + T,
      children: S,
      containerInfo: g,
      implementation: x
    };
  }
  var p = s.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function y(S, g) {
    if (S === "font") return "";
    if (typeof g == "string")
      return g === "use-credentials" ? g : "";
  }
  return bt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = r, bt.browser = function(S) {
    return { $$typeof: f, _reason: S };
  }, bt.createPortal = function(S, g) {
    var x = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!g || g.nodeType !== 1 && g.nodeType !== 9 && g.nodeType !== 11)
      throw Error(i(299));
    return m(S, g, null, x);
  }, bt.flushSync = function(S) {
    var g = p.T, x = r.p;
    try {
      if (p.T = null, r.p = 2, S) return S();
    } finally {
      p.T = g, r.p = x, r.d.f();
    }
  }, bt.preconnect = function(S, g) {
    typeof S == "string" && (g ? (g = g.crossOrigin, g = typeof g == "string" ? g === "use-credentials" ? g : "" : void 0) : g = null, r.d.C(S, g));
  }, bt.prefetchDNS = function(S) {
    typeof S == "string" && r.d.D(S);
  }, bt.preinit = function(S, g) {
    if (typeof S == "string" && g && typeof g.as == "string") {
      var x = g.as, T = y(x, g.crossOrigin), b = typeof g.integrity == "string" ? g.integrity : void 0, D = typeof g.fetchPriority == "string" ? g.fetchPriority : void 0;
      x === "style" ? r.d.S(
        S,
        typeof g.precedence == "string" ? g.precedence : void 0,
        {
          crossOrigin: T,
          integrity: b,
          fetchPriority: D
        }
      ) : x === "script" && r.d.X(S, {
        crossOrigin: T,
        integrity: b,
        fetchPriority: D,
        nonce: typeof g.nonce == "string" ? g.nonce : void 0
      });
    }
  }, bt.preinitModule = function(S, g) {
    if (typeof S == "string")
      if (typeof g == "object" && g !== null) {
        if (g.as == null || g.as === "script") {
          var x = y(
            g.as,
            g.crossOrigin
          );
          r.d.M(S, {
            crossOrigin: x,
            integrity: typeof g.integrity == "string" ? g.integrity : void 0,
            nonce: typeof g.nonce == "string" ? g.nonce : void 0,
            fetchPriority: typeof g.fetchPriority == "string" ? g.fetchPriority : void 0
          });
        }
      } else g == null && r.d.M(S);
  }, bt.preload = function(S, g) {
    if (typeof S == "string" && typeof g == "object" && g !== null && typeof g.as == "string") {
      var x = g.as, T = y(x, g.crossOrigin);
      r.d.L(S, x, {
        crossOrigin: T,
        integrity: typeof g.integrity == "string" ? g.integrity : void 0,
        nonce: typeof g.nonce == "string" ? g.nonce : void 0,
        type: typeof g.type == "string" ? g.type : void 0,
        fetchPriority: typeof g.fetchPriority == "string" ? g.fetchPriority : void 0,
        referrerPolicy: typeof g.referrerPolicy == "string" ? g.referrerPolicy : void 0,
        imageSrcSet: typeof g.imageSrcSet == "string" ? g.imageSrcSet : void 0,
        imageSizes: typeof g.imageSizes == "string" ? g.imageSizes : void 0,
        media: typeof g.media == "string" ? g.media : void 0
      });
    }
  }, bt.preloadModule = function(S, g) {
    if (typeof S == "string")
      if (g) {
        var x = y(g.as, g.crossOrigin);
        r.d.m(S, {
          as: typeof g.as == "string" && g.as !== "script" ? g.as : void 0,
          crossOrigin: x,
          integrity: typeof g.integrity == "string" ? g.integrity : void 0,
          nonce: typeof g.nonce == "string" ? g.nonce : void 0,
          fetchPriority: typeof g.fetchPriority == "string" ? g.fetchPriority : void 0
        });
      } else r.d.m(S);
  }, bt.requestFormReset = function(S) {
    r.d.r(S);
  }, bt.unstable_batchedUpdates = function(S, g) {
    return S(g);
  }, bt.useFormState = function(S, g, x) {
    return p.H.useFormState(S, g, x);
  }, bt.useFormStatus = function() {
    return p.H.useHostTransitionStatus();
  }, bt.version = "19.3.1", bt;
}
var jg;
function Mp() {
  if (jg) return Io.exports;
  jg = 1;
  function s() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s);
      } catch (i) {
        console.error(i);
      }
  }
  return s(), Io.exports = Tp(), Io.exports;
}
var Ug;
function kp() {
  if (Ug) return ts;
  Ug = 1;
  var s = Sp(), i = ef(), c = Mp();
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
  function p(e) {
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
          if (u === n) return p(l), e;
          if (u === a) return p(l), t;
          u = u.sibling;
        }
        throw Error(r(188));
      }
      if (n.return !== a.return) n = l, a = u;
      else {
        for (var d = !1, v = l.child; v; ) {
          if (v === n) {
            d = !0, n = l, a = u;
            break;
          }
          if (v === a) {
            d = !0, a = l, n = u;
            break;
          }
          v = v.sibling;
        }
        if (!d) {
          for (v = u.child; v; ) {
            if (v === n) {
              d = !0, n = u, a = l;
              break;
            }
            if (v === a) {
              d = !0, a = u, n = l;
              break;
            }
            v = v.sibling;
          }
          if (!d) throw Error(r(189));
        }
      }
      if (n.alternate !== a) throw Error(r(190));
    }
    if (n.tag !== 3) throw Error(r(188));
    return n.stateNode.current === n ? e : t;
  }
  function S(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null; ) {
      if (t = S(e), t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  function g(e, t, n, a, l, u) {
    for (; e !== null; ) {
      if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && n(e, a, l, u) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && g(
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
  function x(e) {
    for (e = e.return; e !== null; ) {
      if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
      e = e.return;
    }
    return null;
  }
  function T(e) {
    var t = !1;
    for (e = e.return; e !== null && (e.tag === 4 && (t = !0), !(e.tag === 3 || e.tag === 5 || e.tag === 27)); )
      e = e.return;
    return t;
  }
  function b(e) {
    var t = [null, null], n = x(e);
    return n === null || D(
      t,
      e,
      n.child,
      { foundSelf: !1 }
    ), t;
  }
  function D(e, t, n, a) {
    for (; n !== null; ) {
      if (n === t) a.foundSelf = !0;
      else if (n.tag === 5 || n.tag === 27 || n.tag === 6) {
        if (a.foundSelf) return e[1] = n, !0;
        e[0] = n;
      } else if ((n.tag !== 22 || n.memoizedState === null) && D(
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
  var H = null, X = null;
  function U(e, t, n) {
    return e === n ? !0 : e === t ? (H = e, !0) : !1;
  }
  function ne(e, t, n) {
    return e === n ? (X = e, !1) : e === t ? (X !== null && (H = e), !0) : !1;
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
  var Q = Object.assign, W = /* @__PURE__ */ Symbol.for("react.element"), Ce = /* @__PURE__ */ Symbol.for("react.transitional.element"), K = /* @__PURE__ */ Symbol.for("react.portal"), ue = /* @__PURE__ */ Symbol.for("react.fragment"), Qe = /* @__PURE__ */ Symbol.for("react.strict_mode"), qe = /* @__PURE__ */ Symbol.for("react.profiler"), pe = /* @__PURE__ */ Symbol.for("react.consumer"), De = /* @__PURE__ */ Symbol.for("react.context"), E = /* @__PURE__ */ Symbol.for("react.forward_ref"), B = /* @__PURE__ */ Symbol.for("react.suspense"), F = /* @__PURE__ */ Symbol.for("react.suspense_list"), be = /* @__PURE__ */ Symbol.for("react.memo"), ve = /* @__PURE__ */ Symbol.for("react.lazy"), Ke = /* @__PURE__ */ Symbol.for("react.activity"), Et = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), yn = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), k = /* @__PURE__ */ Symbol.for("react.view_transition"), Y = /* @__PURE__ */ Symbol.for("react.recoverable"), ae = Symbol.iterator;
  function ie(e) {
    return e === null || typeof e != "object" ? null : (e = ae && e[ae] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var ke = /* @__PURE__ */ Symbol.for("react.client.reference");
  function Se(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === ke ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case ue:
        return "Fragment";
      case qe:
        return "Profiler";
      case Qe:
        return "StrictMode";
      case B:
        return "Suspense";
      case F:
        return "SuspenseList";
      case Ke:
        return "Activity";
      case k:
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
        case E:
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
  var Ae = Array.isArray, ee = i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ce = c.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, on = {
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
        e = (e = t.documentElement) && (e = e.namespaceURI) ? wm(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = wm(t), e = qm(t, e);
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
  function oi(e) {
    var t = e.memoizedState;
    t !== null && (Wi._currentValue = t.memoizedState, Ze(na, e)), t = Jt.current;
    var n = qm(t, e.type);
    t !== n && (Ze(Je, e), Ze(Jt, n));
  }
  function ja(e) {
    Je.current === e && (tt(Jt), tt(Je)), na.current === e && (tt(na), Wi._currentValue = on);
  }
  var fi, sl;
  function aa(e) {
    if (fi === void 0)
      try {
        throw Error();
      } catch (n) {
        var t = n.stack.trim().match(/\\n( *(at )?)/);
        fi = t && t[1] || "", sl = -1 < n.stack.indexOf(\`
    at\`) ? " (<anonymous>)" : -1 < n.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return \`
\` + fi + e + sl;
  }
  var ec = !1;
  function tc(e, t) {
    if (!e || ec) return "";
    ec = !0;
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
      var u = a.DetermineComponentFrameRoot(), d = u[0], v = u[1];
      if (d && v) {
        var _ = d.split(\`
\`), z = v.split(\`
\`);
        for (l = a = 0; a < _.length && !_[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; l < z.length && !z[l].includes(
          "DetermineComponentFrameRoot"
        ); )
          l++;
        if (a === _.length || l === z.length)
          for (a = _.length - 1, l = z.length - 1; 1 <= a && 0 <= l && _[a] !== z[l]; )
            l--;
        for (; 1 <= a && 0 <= l; a--, l--)
          if (_[a] !== z[l]) {
            if (a !== 1 || l !== 1)
              do
                if (a--, l--, 0 > l || _[a] !== z[l]) {
                  var j = \`
\` + _[a].replace(" at new ", " at ");
                  return e.displayName && j.includes("<anonymous>") && (j = j.replace("<anonymous>", e.displayName)), j;
                }
              while (1 <= a && 0 <= l);
            break;
          }
      }
    } finally {
      ec = !1, Error.prepareStackTrace = n;
    }
    return (n = e ? e.displayName || e.name : "") ? aa(n) : "";
  }
  function Sv(e, t) {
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
        return tc(e.type, !1);
      case 11:
        return tc(e.type.render, !1);
      case 1:
        return tc(e.type, !0);
      case 31:
        return aa("Activity");
      case 30:
        return aa("ViewTransition");
      default:
        return "";
    }
  }
  function af(e) {
    try {
      var t = "", n = null;
      do
        t += Sv(e, n), n = e, e = e.return;
      while (e);
      return t;
    } catch (a) {
      return \`
Error generating stack: \` + a.message + \`
\` + a.stack;
    }
  }
  var nc = Object.prototype.hasOwnProperty, ac = s.unstable_scheduleCallback, ic = s.unstable_cancelCallback, xv = s.unstable_shouldYield, Tv = s.unstable_requestPaint, It = s.unstable_now, Mv = s.unstable_getCurrentPriorityLevel, lf = s.unstable_ImmediatePriority, sf = s.unstable_UserBlockingPriority, ds = s.unstable_NormalPriority, kv = s.unstable_LowPriority, uf = s.unstable_IdlePriority, Av = s.log, Ev = s.unstable_setDisableYieldValue, ul = null, Bt = null;
  function ia(e) {
    if (typeof Av == "function" && Ev(e), Bt && typeof Bt.setStrictMode == "function")
      try {
        Bt.setStrictMode(ul, e);
      } catch {
      }
  }
  var Ht = Math.clz32 ? Math.clz32 : Nv, Ov = Math.log, zv = Math.LN2;
  function Nv(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (Ov(e) / zv | 0) | 0;
  }
  var hs = 256, ms = 262144, gs = 4194304;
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
  function vs(e, t, n) {
    var a = e.pendingLanes;
    if (a === 0) return 0;
    var l = 0, u = e.suspendedLanes, d = e.pingedLanes;
    e = e.warmLanes;
    var v = a & 134217727;
    return v !== 0 ? (a = v & ~u, a !== 0 ? l = Ua(a) : (d &= v, d !== 0 ? l = Ua(d) : n || (n = v & ~e, n !== 0 && (l = Ua(n))))) : (v = a & ~u, v !== 0 ? l = Ua(v) : d !== 0 ? l = Ua(d) : n || (n = a & ~e, n !== 0 && (l = Ua(n)))), l === 0 ? 0 : t !== 0 && t !== l && (t & u) === 0 && (u = l & -l, n = t & -t, u >= n || u === 32 && (n & 4194048) !== 0) ? t : l;
  }
  function cl(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function cf(e, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var n = e.entangledLanes;
    if (n !== 0)
      for (e = e.entanglements, n &= t; 0 < n; ) {
        var a = 31 - Ht(n), l = 1 << a;
        t |= e[a], n &= ~l;
      }
    return t;
  }
  function Cv(e, t) {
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
  function rf() {
    var e = gs;
    return gs <<= 1, (gs & 62914560) === 0 && (gs = 4194304), e;
  }
  function lc(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function rl(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function Rv(e, t, n, a, l, u) {
    var d = e.pendingLanes;
    e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
    var v = e.entanglements, _ = e.expirationTimes, z = e.hiddenUpdates;
    for (n = d & ~n; 0 < n; ) {
      var j = 31 - Ht(n), q = 1 << j;
      v[j] = 0, _[j] = -1;
      var A = z[j];
      if (A !== null)
        for (z[j] = null, j = 0; j < A.length; j++) {
          var R = A[j];
          R !== null && (R.lane &= -536870913);
        }
      n &= ~q;
    }
    a !== 0 && of(e, a, 0), u !== 0 && l === 0 && e.tag !== 0 && (e.suspendedLanes |= u & ~(d & ~t));
  }
  function of(e, t, n) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var a = 31 - Ht(t);
    e.entangledLanes |= t, e.entanglements[a] = e.entanglements[a] | 1073741824 | n & 261930;
  }
  function ff(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var a = 31 - Ht(n), l = 1 << a;
      l & t | e[a] & t && (e[a] |= t), n &= ~l;
    }
  }
  function df(e, t) {
    var n = t & -t;
    return n = (n & 42) !== 0 ? 1 : sc(n), (n & (e.suspendedLanes | t)) !== 0 ? 0 : n;
  }
  function sc(e) {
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
  function uc(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function hf() {
    var e = ce.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : _g(e.type));
  }
  function mf(e, t) {
    var n = ce.p;
    try {
      return ce.p = e, t();
    } finally {
      ce.p = n;
    }
  }
  var Dn = Math.random().toString(36).slice(2), ht = "__reactFiber$" + Dn, Ot = "__reactProps$" + Dn, di = "__reactContainer$" + Dn, gf = "__reactEvents$" + Dn, Dv = "__reactListeners$" + Dn, jv = "__reactHandles$" + Dn, vf = "__reactResources$" + Dn, ol = "__reactMarker$" + Dn, ys = "__reactLoad$" + Dn;
  function ps(e) {
    delete e[ht], delete e[Ot], delete e[Dv], delete e[jv];
  }
  function wa(e) {
    var t;
    if (t = e[ht]) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[di] || n[ht]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null)
          for (e = eg(e); e !== null; ) {
            if (n = e[ht]) return n;
            e = eg(e);
          }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function hi(e) {
    if (e = e[ht] || e[di]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function fl(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(r(33));
  }
  function mi(e) {
    var t = e[vf];
    return t || (t = e[vf] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function rt(e) {
    e[ol] = !0;
  }
  function yf(e) {
    e[ys] = void 0;
  }
  var pf = /* @__PURE__ */ new Set(), bf = {};
  function qa(e, t) {
    gi(e, t), gi(e + "Capture", t);
  }
  function gi(e, t) {
    for (bf[e] = t, e = 0; e < t.length; e++)
      pf.add(t[e]);
  }
  var Uv = RegExp(
    "^[:A-Z_a-z\\\\u00C0-\\\\u00D6\\\\u00D8-\\\\u00F6\\\\u00F8-\\\\u02FF\\\\u0370-\\\\u037D\\\\u037F-\\\\u1FFF\\\\u200C-\\\\u200D\\\\u2070-\\\\u218F\\\\u2C00-\\\\u2FEF\\\\u3001-\\\\uD7FF\\\\uF900-\\\\uFDCF\\\\uFDF0-\\\\uFFFD][:A-Z_a-z\\\\u00C0-\\\\u00D6\\\\u00D8-\\\\u00F6\\\\u00F8-\\\\u02FF\\\\u0370-\\\\u037D\\\\u037F-\\\\u1FFF\\\\u200C-\\\\u200D\\\\u2070-\\\\u218F\\\\u2C00-\\\\u2FEF\\\\u3001-\\\\uD7FF\\\\uF900-\\\\uFDCF\\\\uFDF0-\\\\uFFFD\\\\-.0-9\\\\u00B7\\\\u0300-\\\\u036F\\\\u203F-\\\\u2040]*$"
  ), _f = {}, Sf = {};
  function wv(e) {
    return nc.call(Sf, e) ? !0 : nc.call(_f, e) ? !1 : Uv.test(e) ? Sf[e] = !0 : (_f[e] = !0, !1);
  }
  var Ue = !1;
  function xf() {
    var e = Ue;
    return Ue = !1, e;
  }
  function bs(e, t, n) {
    if (wv(t))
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
  function _s(e, t, n) {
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
  function Tf(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function qv(e, t, n) {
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
  function cc(e) {
    if (!e._valueTracker) {
      var t = Tf(e) ? "checked" : "value";
      e._valueTracker = qv(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function Mf(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(), a = "";
    return e && (a = Tf(e) ? e.checked ? "true" : "false" : e.value), e = a, e !== n ? (t.setValue(e), !0) : !1;
  }
  var Iv = /[\\n"\\\\]/g;
  function Wt(e) {
    return e.replace(
      Iv,
      function(t) {
        return "\\\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function rc(e, t, n, a, l, u, d, v) {
    e.name = "", d != null && typeof d != "function" && typeof d != "symbol" && typeof d != "boolean" ? e.type = d : e.removeAttribute("type"), t != null ? d === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Yt(t)) : e.value !== "" + Yt(t) && (e.value = "" + Yt(t)) : d !== "submit" && d !== "reset" || e.removeAttribute("value"), t != null ? d === "number" && e.value == t ? oc(e, Yt(e.value)) : oc(e, Yt(t)) : n != null ? oc(e, Yt(n)) : a != null && e.removeAttribute("value"), l == null && u != null && (e.defaultChecked = !!u), l != null && (e.checked = l && typeof l != "function" && typeof l != "symbol"), v != null && typeof v != "function" && typeof v != "symbol" && typeof v != "boolean" ? e.name = "" + Yt(v) : e.removeAttribute("name");
  }
  function kf(e, t, n, a, l, u, d, v) {
    if (u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (e.type = u), t != null || n != null) {
      if (!(u !== "submit" && u !== "reset" || t != null)) {
        cc(e);
        return;
      }
      n = n != null ? "" + Yt(n) : "", t = t != null ? "" + Yt(t) : n, v || t === e.value || (e.value = t), e.defaultValue = t;
    }
    a = a ?? l, a = typeof a != "function" && typeof a != "symbol" && !!a, e.checked = v ? e.checked : !!a, e.defaultChecked = !!a, d != null && typeof d != "function" && typeof d != "symbol" && typeof d != "boolean" && (e.name = d), cc(e);
  }
  function oc(e, t) {
    e.defaultValue !== "" + t && (e.defaultValue = "" + t);
  }
  function vi(e, t, n, a) {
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
  function Ef(e, t, n, a) {
    if (t == null) {
      if (a != null) {
        if (n != null) throw Error(r(92));
        if (Ae(a)) {
          if (1 < a.length) throw Error(r(93));
          a = a[0];
        }
        n = a;
      }
      n == null && (n = ""), t = n;
    }
    n = Yt(t), e.defaultValue = n, a = e.textContent, a === n && a !== "" && a !== null && (e.value = a), cc(e);
  }
  function yi(e, t) {
    if (t) {
      var n = e.firstChild;
      if (n && n === e.lastChild && n.nodeType === 3) {
        n.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var Bv = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Of(e, t, n) {
    var a = t.indexOf("--") === 0;
    n == null || typeof n == "boolean" || n === "" ? a ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : a ? e.setProperty(t, n) : typeof n != "number" || n === 0 || Bv.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
  }
  function zf(e, t, n) {
    if (t != null && typeof t != "object")
      throw Error(r(62));
    if (e = e.style, n != null) {
      for (var a in n)
        !n.hasOwnProperty(a) || t != null && t.hasOwnProperty(a) || (a.indexOf("--") === 0 ? e.setProperty(a, "") : a === "float" ? e.cssFloat = "" : e[a] = "", Ue = !0);
      for (var l in t)
        a = t[l], t.hasOwnProperty(l) && n[l] !== a && (Of(e, l, a), Ue = !0);
    } else
      for (var u in t)
        t.hasOwnProperty(u) && Of(e, u, t[u]);
  }
  function fc(e) {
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
  var Hv = /* @__PURE__ */ new Map([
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
  ]), Yv = /^[\\u0000-\\u001F ]*j[\\r\\n\\t]*a[\\r\\n\\t]*v[\\r\\n\\t]*a[\\r\\n\\t]*s[\\r\\n\\t]*c[\\r\\n\\t]*r[\\r\\n\\t]*i[\\r\\n\\t]*p[\\r\\n\\t]*t[\\r\\n\\t]*:/i;
  function Ss(e) {
    return Yv.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function pn() {
  }
  var dc = null;
  function hc(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var pi = null, bi = null;
  function Nf(e) {
    var t = hi(e);
    if (t && (e = t.stateNode)) {
      var n = e[Ot] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (rc(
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
                var l = a[Ot] || null;
                if (!l) throw Error(r(90));
                rc(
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
              a = n[t], a.form === e.form && Mf(a);
          }
          break e;
        case "textarea":
          Af(e, n.value, n.defaultValue);
          break e;
        case "select":
          t = n.value, t != null && vi(e, !!n.multiple, t, !1);
      }
    }
  }
  var mc = !1;
  function Cf(e, t, n) {
    if (mc) return e(t, n);
    mc = !0;
    try {
      var a = e(t);
      return a;
    } finally {
      if (mc = !1, (pi !== null || bi !== null) && (Su(), pi && (t = pi, e = bi, bi = pi = null, Nf(t), e)))
        for (t = 0; t < e.length; t++) Nf(e[t]);
    }
  }
  function dl(e, t) {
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
  var Un = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), gc = !1;
  if (Un)
    try {
      var hl = {};
      Object.defineProperty(hl, "passive", {
        get: function() {
          gc = !0;
        }
      }), window.addEventListener("test", hl, hl), window.removeEventListener("test", hl, hl);
    } catch {
      gc = !1;
    }
  var la = null, vc = null, xs = null;
  function Rf() {
    if (xs) return xs;
    var e, t = vc, n = t.length, a, l = "value" in la ? la.value : la.textContent, u = l.length;
    for (e = 0; e < n && t[e] === l[e]; e++) ;
    var d = n - e;
    for (a = 1; a <= d && t[n - a] === l[u - a]; a++) ;
    return xs = l.slice(e, 1 < a ? 1 - a : void 0);
  }
  function Ts(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Ms() {
    return !0;
  }
  function Df() {
    return !1;
  }
  function St(e) {
    function t(n, a, l, u, d) {
      this._reactName = n, this._targetInst = l, this.type = a, this.nativeEvent = u, this.target = d, this.currentTarget = null;
      for (var v in e)
        e.hasOwnProperty(v) && (n = e[v], this[v] = n ? n(u) : u[v]);
      return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? Ms : Df, this.isPropagationStopped = Df, this;
    }
    return Q(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var n = this.nativeEvent;
        n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = Ms);
      },
      stopPropagation: function() {
        var n = this.nativeEvent;
        n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = Ms);
      },
      persist: function() {
      },
      isPersistent: Ms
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
  }, ks = St(sa), ml = Q({}, sa, { view: 0, detail: 0 }), Zv = St(ml), yc, pc, gl, As = Q({}, ml, {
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
    getModifierState: _c,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== gl && (gl && e.type === "mousemove" ? (yc = e.screenX - gl.screenX, pc = e.screenY - gl.screenY) : pc = yc = 0, gl = e), yc);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : pc;
    }
  }), jf = St(As), Vv = Q({}, As, { dataTransfer: 0 }), Xv = St(Vv), Lv = Q({}, ml, { relatedTarget: 0 }), bc = St(Lv), Gv = Q({}, sa, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Qv = St(Gv), Kv = Q({}, sa, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), $v = St(Kv), Jv = Q({}, sa, { data: 0 }), Uf = St(Jv), Fv = {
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
  }, Wv = {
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
  }, Pv = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function ey(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = Pv[e]) ? !!t[e] : !1;
  }
  function _c() {
    return ey;
  }
  var ty = Q({}, ml, {
    key: function(e) {
      if (e.key) {
        var t = Fv[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = Ts(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Wv[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: _c,
    charCode: function(e) {
      return e.type === "keypress" ? Ts(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? Ts(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), ny = St(ty), ay = Q({}, As, {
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
  }), wf = St(ay), iy = Q({}, sa, { submitter: 0 }), ly = St(iy), sy = Q({}, ml, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: _c
  }), uy = St(sy), cy = Q({}, sa, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), ry = St(cy), oy = Q({}, As, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), fy = St(oy), dy = Q({}, sa, {
    newState: 0,
    oldState: 0,
    source: 0
  }), hy = St(dy), my = [9, 13, 27, 32], Sc = Un && "CompositionEvent" in window, vl = null;
  Un && "documentMode" in document && (vl = document.documentMode);
  var gy = Un && "TextEvent" in window && !vl, qf = Un && (!Sc || vl && 8 < vl && 11 >= vl), If = " ", Bf = !1;
  function Hf(e, t) {
    switch (e) {
      case "keyup":
        return my.indexOf(t.keyCode) !== -1;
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
  function Yf(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var _i = !1;
  function vy(e, t) {
    switch (e) {
      case "compositionend":
        return Yf(t);
      case "keypress":
        return t.which !== 32 ? null : (Bf = !0, If);
      case "textInput":
        return e = t.data, e === If && Bf ? null : e;
      default:
        return null;
    }
  }
  function yy(e, t) {
    if (_i)
      return e === "compositionend" || !Sc && Hf(e, t) ? (e = Rf(), xs = vc = la = null, _i = !1, e) : null;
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
        return qf && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var py = {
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
  function Zf(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!py[e.type] : t === "textarea";
  }
  function Vf(e, t, n, a) {
    pi ? bi ? bi.push(a) : bi = [a] : pi = a, t = Eu(t, "onChange"), 0 < t.length && (n = new ks(
      "onChange",
      "change",
      null,
      n,
      a
    ), e.push({ event: n, listeners: t }));
  }
  var yl = null, pl = null;
  function by(e) {
    Nm(e, 0);
  }
  function Es(e) {
    var t = fl(e);
    if (Mf(t)) return e;
  }
  function Xf(e, t) {
    if (e === "change") return t;
  }
  var Lf = !1;
  if (Un) {
    var xc;
    if (Un) {
      var Tc = "oninput" in document;
      if (!Tc) {
        var Gf = document.createElement("div");
        Gf.setAttribute("oninput", "return;"), Tc = typeof Gf.oninput == "function";
      }
      xc = Tc;
    } else xc = !1;
    Lf = xc && (!document.documentMode || 9 < document.documentMode);
  }
  function Qf() {
    yl && (yl.detachEvent("onpropertychange", Kf), pl = yl = null);
  }
  function Kf(e) {
    if (e.propertyName === "value" && Es(pl)) {
      var t = [];
      Vf(
        t,
        pl,
        e,
        hc(e)
      ), Cf(by, t);
    }
  }
  function _y(e, t, n) {
    e === "focusin" ? (Qf(), yl = t, pl = n, yl.attachEvent("onpropertychange", Kf)) : e === "focusout" && Qf();
  }
  function Sy(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return Es(pl);
  }
  function xy(e, t) {
    if (e === "click") return Es(t);
  }
  function Ty(e, t) {
    if (e === "input" || e === "change")
      return Es(t);
  }
  function My(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var Zt = typeof Object.is == "function" ? Object.is : My;
  function bl(e, t) {
    if (Zt(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var n = Object.keys(e), a = Object.keys(t);
    if (n.length !== a.length) return !1;
    for (a = 0; a < n.length; a++) {
      var l = n[a];
      if (!nc.call(t, l) || !Zt(e[l], t[l]))
        return !1;
    }
    return !0;
  }
  function Mc(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function $f(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Jf(e, t) {
    var n = $f(e);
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
      n = $f(n);
    }
  }
  function Ff(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Ff(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Wf(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var t = Mc(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = Mc(e.document);
    }
    return t;
  }
  function kc(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var ky = Un && "documentMode" in document && 11 >= document.documentMode, Si = null, Ac = null, _l = null, Ec = !1;
  function Pf(e, t, n) {
    var a = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    Ec || Si == null || Si !== Mc(a) || (a = Si, "selectionStart" in a && kc(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), _l && bl(_l, a) || (_l = a, a = Eu(Ac, "onSelect"), 0 < a.length && (t = new ks(
      "onSelect",
      "select",
      null,
      t,
      n
    ), e.push({ event: t, listeners: a }), t.target = Si)));
  }
  function Ia(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var xi = {
    animationend: Ia("Animation", "AnimationEnd"),
    animationiteration: Ia("Animation", "AnimationIteration"),
    animationstart: Ia("Animation", "AnimationStart"),
    transitionrun: Ia("Transition", "TransitionRun"),
    transitionstart: Ia("Transition", "TransitionStart"),
    transitioncancel: Ia("Transition", "TransitionCancel"),
    transitionend: Ia("Transition", "TransitionEnd")
  }, Oc = {}, ed = {};
  Un && (ed = document.createElement("div").style, "AnimationEvent" in window || (delete xi.animationend.animation, delete xi.animationiteration.animation, delete xi.animationstart.animation), "TransitionEvent" in window || delete xi.transitionend.transition);
  function Ba(e) {
    if (Oc[e]) return Oc[e];
    if (!xi[e]) return e;
    var t = xi[e], n;
    for (n in t)
      if (t.hasOwnProperty(n) && n in ed)
        return Oc[e] = t[n];
    return e;
  }
  var td = Ba("animationend"), nd = Ba("animationiteration"), ad = Ba("animationstart"), Ay = Ba("transitionrun"), Ey = Ba("transitionstart"), Oy = Ba("transitioncancel"), id = Ba("transitionend"), ld = /* @__PURE__ */ new Map(), zc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  zc.push("scrollEnd");
  function fn(e, t) {
    ld.set(e, t), qa(t, [e]);
  }
  var zy = 0;
  function wn(e, t) {
    if (e.name != null && e.name !== "auto") return e.name;
    if (t.autoName !== null) return t.autoName;
    e = gn.identifierPrefix;
    var n = zy++;
    return e = "_" + e + "t_" + n.toString(32) + "_", t.autoName = e;
  }
  function sd(e) {
    if (e == null || typeof e == "string")
      return e;
    var t = null, n = Zi;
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
    return e = sd(e), t = sd(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
  }
  var Os = typeof reportError == "function" ? reportError : function(e) {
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
  }, Pt = [], Ti = 0, Nc = 0;
  function zs() {
    for (var e = Ti, t = Nc = Ti = 0; t < e; ) {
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
      u !== 0 && ud(n, l, u);
    }
  }
  function Ns(e, t, n, a) {
    Pt[Ti++] = e, Pt[Ti++] = t, Pt[Ti++] = n, Pt[Ti++] = a, Nc |= a, e.lanes |= a, e = e.alternate, e !== null && (e.lanes |= a);
  }
  function Cc(e, t, n, a) {
    return Ns(e, t, n, a), Cs(e);
  }
  function Ha(e, t) {
    return Ns(e, null, null, t), Cs(e);
  }
  function ud(e, t, n) {
    e.lanes |= n;
    var a = e.alternate;
    a !== null && (a.lanes |= n);
    for (var l = !1, u = e.return; u !== null; )
      u.childLanes |= n, a = u.alternate, a !== null && (a.childLanes |= n), u.tag === 22 && (e = u.stateNode, e === null || e._visibility & 1 || (l = !0)), e = u, u = u.return;
    return e.tag === 3 ? (u = e.stateNode, l && t !== null && (l = 31 - Ht(n), e = u.hiddenUpdates, a = e[l], a === null ? e[l] = [t] : a.push(t), t.lane = n | 536870912), u) : null;
  }
  function Cs(e) {
    if (50 < Zl)
      throw Zl = 0, _u = null, Error(r(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var Mi = {};
  function Ny(e, t, n, a) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function zt(e, t, n, a) {
    return new Ny(e, t, n, a);
  }
  function Rc(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function In(e, t) {
    var n = e.alternate;
    return n === null ? (n = zt(
      e.tag,
      t,
      e.key,
      e.mode
    ), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 1206910976, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
  }
  function cd(e, t) {
    e.flags &= 1206910978;
    var n = e.alternate;
    return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function Rs(e, t, n, a, l, u) {
    var d = 0;
    if (a = e, typeof a == "function") Rc(a) && (d = 1);
    else if (typeof a == "string")
      d = ip(
        e,
        n,
        Jt.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (a) {
        case Ke:
          return e = zt(31, n, t, l), e.elementType = Ke, e.lanes = u, e;
        case ue:
          return Ya(n.children, l, u, t);
        case Qe:
          d = 8, l |= 24;
          break;
        case qe:
          return e = zt(12, n, t, l | 2), e.elementType = qe, e.lanes = u, e;
        case B:
          return e = zt(13, n, t, l), e.elementType = B, e.lanes = u, e;
        case F:
          return e = zt(19, n, t, l), e.elementType = F, e.lanes = u, e;
        case Et:
        case k:
          return e = l | 32, e = zt(30, n, t, e), e.elementType = k, e.lanes = u, e.stateNode = {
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
              case E:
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
    return t = zt(d, n, t, l), t.elementType = e, t.type = a, t.lanes = u, t;
  }
  function Ya(e, t, n, a) {
    return e = zt(7, e, a, t), e.lanes = n, e;
  }
  function Dc(e, t, n) {
    return e = zt(6, e, null, t), e.lanes = n, e;
  }
  function rd(e) {
    var t = zt(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function jc(e, t, n) {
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
  var od = /* @__PURE__ */ new WeakMap();
  function en(e, t) {
    if (typeof e == "object" && e !== null) {
      var n = od.get(e);
      return n !== void 0 ? n : (t = {
        value: e,
        source: t,
        stack: af(t)
      }, od.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: af(t)
    };
  }
  var ki = [], Ai = 0, Ds = null, Sl = 0, tn = [], nn = 0, ua = null, bn = 1, _n = "";
  function Bn(e, t) {
    ki[Ai++] = Sl, ki[Ai++] = Ds, Ds = e, Sl = t;
  }
  function fd(e, t, n) {
    tn[nn++] = bn, tn[nn++] = _n, tn[nn++] = ua, ua = e;
    var a = bn;
    e = _n;
    var l = 32 - Ht(a) - 1;
    a &= ~(1 << l), n += 1;
    var u = 32 - Ht(t) + l;
    if (30 < u) {
      var d = l - l % 5;
      u = (a & (1 << d) - 1).toString(32), a >>= d, l -= d, bn = 1 << 32 - Ht(t) + l | n << l | a, _n = u + e;
    } else
      bn = 1 << u | n << l | a, _n = e;
  }
  function js(e) {
    e.return !== null && (Bn(e, 1), fd(e, 1, 0));
  }
  function Uc(e) {
    for (; e === Ds; )
      Ds = ki[--Ai], ki[Ai] = null, Sl = ki[--Ai], ki[Ai] = null;
    for (; e === ua; )
      ua = tn[--nn], tn[nn] = null, _n = tn[--nn], tn[nn] = null, bn = tn[--nn], tn[nn] = null;
  }
  function dd(e, t) {
    tn[nn++] = bn, tn[nn++] = _n, tn[nn++] = ua, bn = t.id, _n = t.overflow, ua = e;
  }
  var ot = null, Le = null, _e = !1, ca = null, an = !1, wc = Error(r(519));
  function ra(e) {
    var t = Error(
      r(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw xl(en(t, e)), wc;
  }
  function hd(e) {
    var t = e.stateNode, n = e.type, a = e.memoizedProps;
    switch (t[ht] = e, t[Ot] = a, n) {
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
        for (n = 0; n < Xl.length; n++)
          Te(Xl[n], t);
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
        Te("invalid", t), kf(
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
        Te("invalid", t), Ef(t, a.value, a.defaultValue, a.children);
    }
    n = a.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || a.suppressHydrationWarning === !0 || jm(t.textContent, n) ? (a.popover != null && (Te("beforetoggle", t), Te("toggle", t)), a.onScroll != null && Te("scroll", t), a.onScrollEnd != null && Te("scrollend", t), a.onClick != null && (t.onclick = pn), t = !0) : t = !1, t || ra(e, !0);
  }
  function Us(e) {
    for (ot = e.return; ot; )
      switch (ot.tag) {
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
          ot = ot.return;
      }
  }
  function Ei(e) {
    if (e !== ot) return !1;
    if (!_e) return Us(e), _e = !0, !1;
    var t = e.tag, n;
    if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = !(n !== "form" && n !== "button") || ho(e.type, e.memoizedProps)), n = !n), n && Le && ra(e), Us(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(317));
      Le = Pm(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(317));
      Le = Pm(e);
    } else
      t === 27 ? (t = Le, ka(e.type) ? (e = xo, xo = null, Le = e) : Le = t) : Le = ot ? sn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Za() {
    Le = ot = null, _e = !1;
  }
  function qc() {
    var e = ca;
    return e !== null && (Rt === null ? Rt = e : Rt.push.apply(
      Rt,
      e
    ), ca = null), e;
  }
  function xl(e) {
    ca === null ? ca = [e] : ca.push(e);
  }
  var Ic = qt(null), Va = null, Hn = null;
  function oa(e, t, n) {
    Ze(Ic, t._currentValue), t._currentValue = n;
  }
  function Yn(e) {
    e._currentValue = Ic.current, tt(Ic);
  }
  function ws(e, t, n) {
    for (; e !== null; ) {
      var a = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, a !== null && (a.childLanes |= t)) : a !== null && (a.childLanes & t) !== t && (a.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function Bc(e, t, n, a) {
    var l = e.child;
    for (l !== null && (l.return = e); l !== null; ) {
      var u = l.dependencies;
      if (u !== null) {
        var d = l.child;
        u = u.firstContext;
        e: for (; u !== null; ) {
          var v = u;
          u = l;
          for (var _ = 0; _ < t.length; _++)
            if (v.context === t[_]) {
              u.lanes |= n, v = u.alternate, v !== null && (v.lanes |= n), ws(
                u.return,
                n,
                e
              ), a || (d = null);
              break e;
            }
          u = v.next;
        }
      } else if (l.tag === 18) {
        if (d = l.return, d === null) throw Error(r(341));
        d.lanes |= n, u = d.alternate, u !== null && (u.lanes |= n), ws(d, n, e), d = null;
      } else
        l.tag === 13 && l.memoizedState !== null && l.memoizedState.dehydrated === null ? (l.lanes |= n, d = l.alternate, d !== null && (d.lanes |= n), ws(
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
          var v = l.type;
          Zt(l.pendingProps.value, d.value) || (e !== null ? e.push(v) : e = [v]);
        }
      } else if (l === na.current) {
        if (d = l.alternate, d === null) throw Error(r(387));
        d.memoizedState.memoizedState !== l.memoizedState.memoizedState && (e !== null ? e.push(Wi) : e = [Wi]);
      }
      l = l.return;
    }
    return e !== null && Bc(
      t,
      e,
      n,
      a
    ), t.flags |= 262144, e !== null;
  }
  function qs(e) {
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
    Va = e, Hn = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function mt(e) {
    return md(Va, e);
  }
  function Is(e, t) {
    return Va === null && La(e), md(e, t);
  }
  function md(e, t) {
    var n = t._currentValue;
    if (t = { context: t, memoizedValue: n, next: null }, Hn === null) {
      if (e === null) throw Error(r(308));
      Hn = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else Hn = Hn.next = t;
    return n;
  }
  var Cy = typeof AbortController < "u" ? AbortController : function() {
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
  }, Ry = s.unstable_scheduleCallback, Dy = s.unstable_NormalPriority, nt = {
    $$typeof: De,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Hc() {
    return {
      controller: new Cy(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Tl(e) {
    e.refCount--, e.refCount === 0 && Ry(Dy, function() {
      e.controller.abort();
    });
  }
  function gd(e, t) {
    if ((e.pendingLanes & 4194048) !== 0) {
      var n = e.transitionTypes;
      for (n === null && (n = e.transitionTypes = []), e = 0; e < t.length; e++) {
        var a = t[e];
        n.indexOf(a) === -1 && n.push(a);
      }
    }
  }
  var Ml = null;
  function jy(e) {
    var t = e.transitionTypes;
    return e.transitionTypes = null, t;
  }
  var kl = null, Yc = 0, Ga = 0, Oi = null;
  function Uy(e, t) {
    if (kl === null) {
      var n = kl = [];
      Yc = 0, Ga = ao(), Oi = {
        status: "pending",
        value: void 0,
        then: function(a) {
          n.push(a);
        }
      };
    }
    return Yc++, t.then(vd, vd), t;
  }
  function vd() {
    if (--Yc === 0 && (Ml = null, kl !== null)) {
      Oi !== null && (Oi.status = "fulfilled");
      var e = kl;
      kl = null, Ga = 0, Oi = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function wy(e, t) {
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
  var yd = ee.S;
  ee.S = function(e, t) {
    if (rm = It(), typeof t == "object" && t !== null && typeof t.then == "function" && Uy(e, t), Ml !== null)
      for (var n = Gi; n !== null; )
        gd(n, Ml), n = n.next;
    if (n = e.types, n !== null) {
      for (var a = Gi; a !== null; )
        gd(a, n), a = a.next;
      if (Ga !== 0) {
        a = Ml, a === null && (a = Ml = []);
        for (var l = 0; l < n.length; l++) {
          var u = n[l];
          a.indexOf(u) === -1 && a.push(u);
        }
      }
    }
    yd !== null && yd(e, t);
  };
  var Qa = qt(null);
  function Zc() {
    var e = Qa.current;
    return e !== null ? e : Xe.pooledCache;
  }
  function Bs(e, t) {
    t === null ? Ze(Qa, Qa.current) : Ze(Qa, t.pool);
  }
  function pd() {
    var e = Zc();
    return e === null ? null : { parent: nt._currentValue, pool: e };
  }
  var zi = Error(r(460)), Vc = Error(r(474)), Hs = Error(r(542)), Ys = { then: function() {
  } };
  function bd(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function _d(e, t, n) {
    switch (n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then(pn, pn), t = n), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, xd(e), e === void 0 && !("reason" in t) ? Error(r(600)) : e;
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
            throw e = t.reason, xd(e), e;
        }
        throw $a = t, zi;
    }
  }
  function Ka(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (n) {
      throw n !== null && typeof n == "object" && typeof n.then == "function" ? ($a = n, zi) : n;
    }
  }
  var $a = null;
  function Sd() {
    if ($a === null) throw Error(r(459));
    var e = $a;
    return $a = null, e;
  }
  function xd(e) {
    if (e === zi || e === Hs)
      throw Error(r(483));
  }
  var Ni = null, Al = 0;
  function Zs(e) {
    var t = Al;
    return Al += 1, Ni === null && (Ni = []), _d(Ni, e, t);
  }
  function fa(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function Vs(e, t) {
    throw t.$$typeof === W ? Error(r(525)) : (e = Object.prototype.toString.call(t), Error(
      r(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function Td(e) {
    function t(O, M) {
      if (e) {
        var C = O.deletions;
        C === null ? (O.deletions = [M], O.flags |= 16) : C.push(M);
      }
    }
    function n(O, M) {
      if (!e) return null;
      for (; M !== null; )
        t(O, M), M = M.sibling;
      return null;
    }
    function a(O) {
      for (var M = /* @__PURE__ */ new Map(); O !== null; )
        O.key === null ? M.set(O.index, O) : M.set(O.key, O), O = O.sibling;
      return M;
    }
    function l(O, M) {
      return O = In(O, M), O.index = 0, O.sibling = null, O;
    }
    function u(O, M, C) {
      return O.index = C, e ? (C = O.alternate, C !== null ? (C = C.index, C < M ? (O.flags |= 2, M) : C) : (O.flags |= 134217730, M)) : (O.flags |= 1048576, M);
    }
    function d(O) {
      return e && O.alternate === null && (O.flags |= 134217730), O;
    }
    function v(O, M, C, w) {
      return M === null || M.tag !== 6 ? (M = Dc(C, O.mode, w), M.return = O, M) : (M = l(M, C), M.return = O, M);
    }
    function _(O, M, C, w) {
      var $ = C.type;
      return $ === ue ? (O = j(
        O,
        M,
        C.props.children,
        w,
        C.key
      ), fa(O, C), O) : M !== null && (M.elementType === $ || typeof $ == "object" && $ !== null && $.$$typeof === ve && Ka($) === M.type) ? (M = l(M, C.props), fa(M, C), M.return = O, M) : (M = Rs(
        C.type,
        C.key,
        C.props,
        null,
        O.mode,
        w
      ), fa(M, C), M.return = O, M);
    }
    function z(O, M, C, w) {
      return M === null || M.tag !== 4 || M.stateNode.containerInfo !== C.containerInfo || M.stateNode.implementation !== C.implementation ? (M = jc(C, O.mode, w), M.return = O, M) : (M = l(M, C.children || []), M.return = O, M);
    }
    function j(O, M, C, w, $) {
      return M === null || M.tag !== 7 ? (M = Ya(
        C,
        O.mode,
        w,
        $
      ), M.return = O, M) : (M = l(M, C), M.return = O, M);
    }
    function q(O, M, C) {
      if (typeof M == "string" && M !== "" || typeof M == "number" || typeof M == "bigint")
        return M = Dc(
          "" + M,
          O.mode,
          C
        ), M.return = O, M;
      if (typeof M == "object" && M !== null) {
        switch (M.$$typeof) {
          case Ce:
            return C = Rs(
              M.type,
              M.key,
              M.props,
              null,
              O.mode,
              C
            ), fa(C, M), C.return = O, C;
          case K:
            return M = jc(
              M,
              O.mode,
              C
            ), M.return = O, M;
          case ve:
            return M = Ka(M), q(O, M, C);
        }
        if (Ae(M) || ie(M))
          return M = Ya(
            M,
            O.mode,
            C,
            null
          ), M.return = O, M;
        if (typeof M.then == "function")
          return q(O, Zs(M), C);
        if (M.$$typeof === De)
          return q(
            O,
            Is(O, M),
            C
          );
        Vs(O, M);
      }
      return null;
    }
    function A(O, M, C, w) {
      var $ = M !== null ? M.key : null;
      if (typeof C == "string" && C !== "" || typeof C == "number" || typeof C == "bigint")
        return $ !== null ? null : v(O, M, "" + C, w);
      if (typeof C == "object" && C !== null) {
        switch (C.$$typeof) {
          case Ce:
            return C.key === $ ? _(O, M, C, w) : null;
          case K:
            return C.key === $ ? z(O, M, C, w) : null;
          case ve:
            return C = Ka(C), A(O, M, C, w);
        }
        if (Ae(C) || ie(C))
          return $ !== null ? null : j(O, M, C, w, null);
        if (typeof C.then == "function")
          return A(
            O,
            M,
            Zs(C),
            w
          );
        if (C.$$typeof === De)
          return A(
            O,
            M,
            Is(O, C),
            w
          );
        Vs(O, C);
      }
      return null;
    }
    function R(O, M, C, w, $) {
      if (typeof w == "string" && w !== "" || typeof w == "number" || typeof w == "bigint")
        return O = O.get(C) || null, v(M, O, "" + w, $);
      if (typeof w == "object" && w !== null) {
        switch (w.$$typeof) {
          case Ce:
            return O = O.get(
              w.key === null ? C : w.key
            ) || null, _(M, O, w, $);
          case K:
            return O = O.get(
              w.key === null ? C : w.key
            ) || null, z(M, O, w, $);
          case ve:
            return w = Ka(w), R(
              O,
              M,
              C,
              w,
              $
            );
        }
        if (Ae(w) || ie(w))
          return O = O.get(C) || null, j(M, O, w, $, null);
        if (typeof w.then == "function")
          return R(
            O,
            M,
            C,
            Zs(w),
            $
          );
        if (w.$$typeof === De)
          return R(
            O,
            M,
            C,
            Is(M, w),
            $
          );
        Vs(M, w);
      }
      return null;
    }
    function V(O, M, C, w) {
      for (var $ = null, Oe = null, le = M, se = M = 0, lt = null; le !== null && se < C.length; se++) {
        le.index > se ? (lt = le, le = null) : lt = le.sibling;
        var Re = A(
          O,
          le,
          C[se],
          w
        );
        if (Re === null) {
          le === null && (le = lt);
          break;
        }
        e && le && Re.alternate === null && t(O, le), M = u(Re, M, se), Oe === null ? $ = Re : Oe.sibling = Re, Oe = Re, le = lt;
      }
      if (se === C.length)
        return n(O, le), _e && Bn(O, se), $;
      if (le === null) {
        for (; se < C.length; se++)
          le = q(O, C[se], w), le !== null && (M = u(
            le,
            M,
            se
          ), Oe === null ? $ = le : Oe.sibling = le, Oe = le);
        return _e && Bn(O, se), $;
      }
      for (le = a(le); se < C.length; se++)
        lt = R(
          le,
          O,
          se,
          C[se],
          w
        ), lt !== null && (e && (Re = lt.alternate, Re !== null && le.delete(Re.key === null ? se : Re.key)), M = u(
          lt,
          M,
          se
        ), Oe === null ? $ = lt : Oe.sibling = lt, Oe = lt);
      return e && le.forEach(function(Na) {
        return t(O, Na);
      }), _e && Bn(O, se), $;
    }
    function P(O, M, C, w) {
      if (C == null) throw Error(r(151));
      for (var $ = null, Oe = null, le = M, se = M = 0, lt = null, Re = C.next(); le !== null && !Re.done; se++, Re = C.next()) {
        le.index > se ? (lt = le, le = null) : lt = le.sibling;
        var Na = A(O, le, Re.value, w);
        if (Na === null) {
          le === null && (le = lt);
          break;
        }
        e && le && Na.alternate === null && t(O, le), M = u(Na, M, se), Oe === null ? $ = Na : Oe.sibling = Na, Oe = Na, le = lt;
      }
      if (Re.done)
        return n(O, le), _e && Bn(O, se), $;
      if (le === null) {
        for (; !Re.done; se++, Re = C.next())
          Re = q(O, Re.value, w), Re !== null && (M = u(Re, M, se), Oe === null ? $ = Re : Oe.sibling = Re, Oe = Re);
        return _e && Bn(O, se), $;
      }
      for (le = a(le); !Re.done; se++, Re = C.next())
        Re = R(le, O, se, Re.value, w), Re !== null && (e && (lt = Re.alternate, lt !== null && le.delete(
          lt.key === null ? se : lt.key
        )), M = u(Re, M, se), Oe === null ? $ = Re : Oe.sibling = Re, Oe = Re);
      return e && le.forEach(function(vp) {
        return t(O, vp);
      }), _e && Bn(O, se), $;
    }
    function ge(O, M, C, w) {
      if (typeof C == "object" && C !== null && C.type === ue && C.key === null && C.props.ref === void 0 && (C = C.props.children), typeof C == "object" && C !== null) {
        switch (C.$$typeof) {
          case Ce:
            e: {
              for (var $ = C.key; M !== null; ) {
                if (M.key === $) {
                  if ($ = C.type, $ === ue) {
                    if (M.tag === 7) {
                      n(
                        O,
                        M.sibling
                      ), w = l(
                        M,
                        C.props.children
                      ), fa(w, C), w.return = O, O = w;
                      break e;
                    }
                  } else if (M.elementType === $ || typeof $ == "object" && $ !== null && $.$$typeof === ve && Ka($) === M.type) {
                    n(
                      O,
                      M.sibling
                    ), w = l(M, C.props), fa(w, C), w.return = O, O = w;
                    break e;
                  }
                  n(O, M);
                  break;
                } else t(O, M);
                M = M.sibling;
              }
              C.type === ue ? (w = Ya(
                C.props.children,
                O.mode,
                w,
                C.key
              ), fa(w, C), w.return = O, O = w) : (w = Rs(
                C.type,
                C.key,
                C.props,
                null,
                O.mode,
                w
              ), fa(w, C), w.return = O, O = w);
            }
            return d(O);
          case K:
            e: {
              for ($ = C.key; M !== null; ) {
                if (M.key === $)
                  if (M.tag === 4 && M.stateNode.containerInfo === C.containerInfo && M.stateNode.implementation === C.implementation) {
                    n(
                      O,
                      M.sibling
                    ), w = l(M, C.children || []), w.return = O, O = w;
                    break e;
                  } else {
                    n(O, M);
                    break;
                  }
                else t(O, M);
                M = M.sibling;
              }
              w = jc(C, O.mode, w), w.return = O, O = w;
            }
            return d(O);
          case ve:
            return C = Ka(C), ge(
              O,
              M,
              C,
              w
            );
        }
        if (Ae(C))
          return V(
            O,
            M,
            C,
            w
          );
        if (ie(C)) {
          if ($ = ie(C), typeof $ != "function") throw Error(r(150));
          return C = $.call(C), P(
            O,
            M,
            C,
            w
          );
        }
        if (typeof C.then == "function")
          return ge(
            O,
            M,
            Zs(C),
            w
          );
        if (C.$$typeof === De)
          return ge(
            O,
            M,
            Is(O, C),
            w
          );
        Vs(O, C);
      }
      return typeof C == "string" && C !== "" || typeof C == "number" || typeof C == "bigint" ? (C = "" + C, M !== null && M.tag === 6 ? (n(O, M.sibling), w = l(M, C), w.return = O, O = w) : (n(O, M), w = Dc(C, O.mode, w), w.return = O, O = w), d(O)) : n(O, M);
    }
    return function(O, M, C, w) {
      try {
        Al = 0;
        var $ = ge(
          O,
          M,
          C,
          w
        );
        return Ni = null, $;
      } catch (le) {
        if (le === zi || le === Hs) throw le;
        var Oe = zt(29, le, null, O.mode);
        return Oe.lanes = w, Oe.return = O, Oe;
      }
    };
  }
  var Ja = Td(!0), Md = Td(!1), da = !1;
  function Xc(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Lc(e, t) {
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
      return l === null ? t.next = t : (t.next = l.next, l.next = t), a.pending = t, t = Cs(e), ud(e, null, n), t;
    }
    return Ns(e, a, t, n), Cs(e);
  }
  function El(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194048) !== 0)) {
      var a = t.lanes;
      a &= e.pendingLanes, n |= a, t.lanes = n, ff(e, n);
    }
  }
  function Gc(e, t) {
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
  var Qc = !1;
  function Ol() {
    if (Qc) {
      var e = Oi;
      if (e !== null) throw e;
    }
  }
  function zl(e, t, n, a) {
    Qc = !1;
    var l = e.updateQueue;
    da = !1;
    var u = l.firstBaseUpdate, d = l.lastBaseUpdate, v = l.shared.pending;
    if (v !== null) {
      l.shared.pending = null;
      var _ = v, z = _.next;
      _.next = null, d === null ? u = z : d.next = z, d = _;
      var j = e.alternate;
      j !== null && (j = j.updateQueue, v = j.lastBaseUpdate, v !== d && (v === null ? j.firstBaseUpdate = z : v.next = z, j.lastBaseUpdate = _));
    }
    if (u !== null) {
      var q = l.baseState;
      d = 0, j = z = _ = null, v = u;
      do {
        var A = v.lane & -536870913, R = A !== v.lane;
        if (R ? (Ee & A) === A : (a & A) === A) {
          A !== 0 && A === Ga && (Qc = !0), j !== null && (j = j.next = {
            lane: 0,
            tag: v.tag,
            payload: v.payload,
            callback: null,
            next: null
          });
          e: {
            var V = e, P = v;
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
                q = Q({}, q, A);
                break e;
              case 2:
                da = !0;
            }
          }
          A = v.callback, A !== null && (e.flags |= 64, R && (e.flags |= 8192), R = l.callbacks, R === null ? l.callbacks = [A] : R.push(A));
        } else
          R = {
            lane: A,
            tag: v.tag,
            payload: v.payload,
            callback: v.callback,
            next: null
          }, j === null ? (z = j = R, _ = q) : j = j.next = R, d |= A;
        if (v = v.next, v === null) {
          if (v = l.shared.pending, v === null)
            break;
          R = v, v = R.next, R.next = null, l.lastBaseUpdate = R, l.shared.pending = null;
        }
      } while (!0);
      j === null && (_ = q), l.baseState = _, l.firstBaseUpdate = z, l.lastBaseUpdate = j, u === null && (l.shared.lanes = 0), Sa |= d, e.lanes = d, e.memoizedState = q;
    }
  }
  function kd(e, t) {
    if (typeof e != "function")
      throw Error(r(191, e));
    e.call(t);
  }
  function Ad(e, t) {
    var n = e.callbacks;
    if (n !== null)
      for (e.callbacks = null, e = 0; e < n.length; e++)
        kd(n[e], t);
  }
  var ga = qt(null), Xs = qt(0);
  function Ed(e, t) {
    e = Gn, Ze(Xs, e), Ze(ga, t), Gn = e | t.baseLanes;
  }
  function Kc() {
    Ze(Xs, Gn), Ze(ga, ga.current);
  }
  function $c() {
    Gn = Xs.current, tt(ga), tt(Xs);
  }
  var gt = qt(null), _t = null;
  function va(e) {
    var t = e.alternate;
    Ze(vt, vt.current & 1), Ze(gt, e), _t === null && (t === null || ga.current !== null || t.memoizedState !== null) && (_t = e);
  }
  function Jc(e) {
    Ze(vt, vt.current), Ze(gt, e), _t === null && (_t = e);
  }
  function Od(e) {
    e.tag === 22 ? (Ze(vt, vt.current), Ze(gt, e), _t === null && (_t = e)) : ya();
  }
  function ya() {
    Ze(vt, vt.current), Ze(gt, gt.current);
  }
  function Vt(e) {
    tt(gt), _t === e && (_t = null), tt(vt);
  }
  var vt = qt(0);
  function Nl(e, t) {
    Ze(gt, gt.current), Ze(vt, t);
  }
  function Fc(e) {
    tt(vt), tt(gt), _t === e && (_t = null);
  }
  function Ls(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var n = t.memoizedState;
        if (n !== null && (n = n.dehydrated, n === null || _o(n) || So(n)))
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
  var Zn = 0, me = null, Ve = null, at = null, Gs = !1, Ci = !1, Fa = !1, Qs = 0, Cl = 0, Ri = null, qy = 0;
  function We() {
    throw Error(r(321));
  }
  function Wc(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++)
      if (!Zt(e[n], t[n])) return !1;
    return !0;
  }
  function Pc(e, t, n, a, l, u) {
    return Zn = u, me = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, ee.H = e === null || e.memoizedState === null ? fh : dh, Fa = !1, u = n(a, l), Fa = !1, Ci && (u = Nd(
      t,
      n,
      a,
      l
    )), zd(e), u;
  }
  function zd(e) {
    ee.H = eu;
    var t = Ve !== null && Ve.next !== null;
    if (Zn = 0, at = Ve = me = null, Gs = !1, Cl = 0, Ri = null, t) throw Error(r(300));
    e === null || it || (e = e.dependencies, e !== null && qs(e) && (it = !0));
  }
  function Nd(e, t, n, a) {
    me = e;
    var l = 0;
    do {
      if (Ci && (Ri = null), Cl = 0, Ci = !1, 25 <= l) throw Error(r(301));
      if (l += 1, at = Ve = null, e.updateQueue != null) {
        var u = e.updateQueue;
        u.lastEffect = null, u.events = null, u.stores = null, u.memoCache != null && (u.memoCache.index = 0);
      }
      ee.H = Ly, u = t(n, a);
    } while (Ci);
    return u;
  }
  function Iy() {
    var e = ee.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? Rl(t) : t, e = e.useState()[0], (Ve !== null ? Ve.memoizedState : null) !== e && (me.flags |= 1024), t;
  }
  function er() {
    var e = Qs !== 0;
    return Qs = 0, e;
  }
  function tr(e, t, n) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
  }
  function nr(e) {
    if (Gs) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      Gs = !1;
    }
    Zn = 0, at = Ve = me = null, Ci = !1, Cl = Qs = 0, Ri = null;
  }
  function xt() {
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
  function Ks() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Rl(e) {
    var t = Cl;
    return Cl += 1, Ri === null && (Ri = []), e = _d(Ri, e, t), t = me, (at === null ? t.memoizedState : at.next) === null && (t = t.alternate, ee.H = t === null || t.memoizedState === null ? fh : dh), e;
  }
  function $s(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return Rl(e);
      if (e.$$typeof === Y) return;
      if (e.$$typeof === De) return mt(e);
    }
    throw Error(r(438, String(e)));
  }
  function ar(e) {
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
    if (t == null && (t = { data: [], index: 0 }), n === null && (n = Ks(), me.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0)
      for (n = t.data[t.index] = Array(e), a = 0; a < e; a++)
        n[a] = yn;
    return t.index++, n;
  }
  function Vn(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Js(e) {
    var t = et();
    return ir(t, Ve, e);
  }
  function ir(e, t, n) {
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
      var v = d = null, _ = null, z = t, j = !1;
      do {
        var q = z.lane & -536870913;
        if (q !== z.lane ? (Ee & q) === q : (Zn & q) === q) {
          var A = z.revertLane;
          if (A === 0)
            _ !== null && (_ = _.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: z.action,
              hasEagerState: z.hasEagerState,
              eagerState: z.eagerState,
              next: null
            }), q === Ga && (j = !0);
          else if ((Zn & A) === A) {
            z = z.next, A === Ga && (j = !0);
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
            }, _ === null ? (v = _ = q, d = u) : _ = _.next = q, me.lanes |= A, Sa |= A;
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
          }, _ === null ? (v = _ = A, d = u) : _ = _.next = A, me.lanes |= q, Sa |= q;
        z = z.next;
      } while (z !== null && z !== t);
      if (_ === null ? d = u : _.next = v, !Zt(u, e.memoizedState) && (it = !0, j && (n = Oi, n !== null)))
        throw n;
      e.memoizedState = u, e.baseState = d, e.baseQueue = _, a.lastRenderedState = u;
    }
    return l === null && (a.lanes = 0), [e.memoizedState, a.dispatch];
  }
  function lr(e) {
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
  function Cd(e, t, n) {
    var a = me, l = et(), u = _e;
    if (u) {
      if (n === void 0) throw Error(r(407));
      n = n();
    } else n = t();
    var d = !Zt(
      (Ve || l).memoizedState,
      n
    );
    if (d && (l.memoizedState = n, it = !0), l = l.queue, cr(jd.bind(null, a, l, e), [
      e
    ]), e = l.getSnapshot !== t || d || at !== null && (at.memoizedState.tag & 1) !== 0, Di(
      e ? 9 : 8,
      { destroy: void 0 },
      Dd.bind(null, a, l, n, t),
      null
    ), e) {
      if (a.flags |= 2048, Xe === null) throw Error(r(349));
      u || (Zn & 127) !== 0 || Rd(a, t, n);
    }
    return n;
  }
  function Rd(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = me.updateQueue, t === null ? (t = Ks(), me.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function Dd(e, t, n, a) {
    t.value = n, t.getSnapshot = a, Ud(t) && wd(e);
  }
  function jd(e, t, n) {
    return n(function() {
      Ud(t) && wd(e);
    });
  }
  function Ud(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !Zt(e, n);
    } catch {
      return !0;
    }
  }
  function wd(e) {
    var t = Ha(e, 2);
    t !== null && Dt(t, e, 2);
  }
  function sr(e) {
    var t = xt();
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
  function qd(e, t, n, a) {
    return e.baseState = n, ir(
      e,
      Ve,
      typeof a == "function" ? a : Vn
    );
  }
  function By(e, t, n, a, l) {
    if (Ps(e)) throw Error(r(485));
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
      ee.T !== null ? n(!0) : u.isTransition = !1, a(u), n = t.pending, n === null ? (u.next = t.pending = u, Id(t, u)) : (u.next = n.next, t.pending = n.next = u);
    }
  }
  function Id(e, t) {
    var n = t.action, a = t.payload, l = e.state;
    if (t.isTransition) {
      var u = ee.T, d = {};
      d.types = u !== null ? u.types : null, ee.T = d;
      try {
        var v = n(l, a), _ = ee.S;
        _ !== null && _(d, v), Bd(e, t, v);
      } catch (z) {
        ur(e, t, z);
      } finally {
        u !== null && d.types !== null && (u.types = d.types), ee.T = u;
      }
    } else
      try {
        u = n(l, a), Bd(e, t, u);
      } catch (z) {
        ur(e, t, z);
      }
  }
  function Bd(e, t, n) {
    n !== null && typeof n == "object" && typeof n.then == "function" ? n.then(
      function(a) {
        Hd(e, t, a);
      },
      function(a) {
        return ur(e, t, a);
      }
    ) : Hd(e, t, n);
  }
  function Hd(e, t, n) {
    t.status = "fulfilled", t.value = n, Yd(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, Id(e, n)));
  }
  function ur(e, t, n) {
    var a = e.pending;
    if (e.pending = null, a !== null) {
      a = a.next;
      do
        t.status = "rejected", t.reason = n, Yd(t), t = t.next;
      while (t !== a);
    }
    e.action = null;
  }
  function Yd(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function Zd(e, t) {
    return t;
  }
  function Vd(e, t) {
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
    return n = xt(), n.memoizedState = n.baseState = t, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Zd,
      lastRenderedState: t
    }, n.queue = a, n = ch.bind(
      null,
      me,
      a
    ), a.dispatch = n, a = sr(!1), u = hr.bind(
      null,
      me,
      !1,
      a.queue
    ), a = xt(), l = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, a.queue = l, n = By.bind(
      null,
      me,
      l,
      u,
      n
    ), l.dispatch = n, a.memoizedState = e, [t, n, !1];
  }
  function Xd(e) {
    var t = et();
    return Ld(t, Ve, e);
  }
  function Ld(e, t, n) {
    if (t = ir(
      e,
      t,
      Zd
    )[0], e = Js(Vn)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var a = Rl(t);
      } catch (d) {
        throw d === zi ? Hs : d;
      }
    else a = t;
    t = et();
    var l = t.queue, u = l.dispatch;
    return n !== t.memoizedState && (me.flags |= 2048, Di(
      9,
      { destroy: void 0 },
      Hy.bind(null, l, n),
      null
    )), [a, u, e];
  }
  function Hy(e, t) {
    e.action = t;
  }
  function Gd(e) {
    var t = et(), n = Ve;
    if (n !== null)
      return Ld(t, n, e);
    et(), t = t.memoizedState, n = et();
    var a = n.queue.dispatch;
    return n.memoizedState = e, [t, a, !1];
  }
  function Di(e, t, n, a) {
    return e = { tag: e, create: n, deps: a, inst: t, next: null }, t = me.updateQueue, t === null && (t = Ks(), me.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (a = n.next, n.next = e, e.next = a, t.lastEffect = e), e;
  }
  function Qd() {
    return et().memoizedState;
  }
  function Fs(e, t, n, a) {
    var l = xt();
    me.flags |= e, l.memoizedState = Di(
      1 | t,
      { destroy: void 0 },
      n,
      a === void 0 ? null : a
    );
  }
  function Ws(e, t, n, a) {
    var l = et();
    a = a === void 0 ? null : a;
    var u = l.memoizedState.inst;
    Ve !== null && a !== null && Wc(a, Ve.memoizedState.deps) ? l.memoizedState = Di(t, u, n, a) : (me.flags |= e, l.memoizedState = Di(
      1 | t,
      u,
      n,
      a
    ));
  }
  function Kd(e, t) {
    Fs(8390656, 8, e, t);
  }
  function cr(e, t) {
    Ws(2048, 8, e, t);
  }
  function Yy(e) {
    me.flags |= 4;
    var t = me.updateQueue;
    if (t === null)
      t = Ks(), me.updateQueue = t, t.events = [e];
    else {
      var n = t.events;
      n === null ? t.events = [e] : n.push(e);
    }
  }
  function $d(e) {
    var t = et().memoizedState;
    return Yy({ ref: t, nextImpl: e }), function() {
      if ((we & 2) !== 0) throw Error(r(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function Jd(e, t) {
    return Ws(4, 2, e, t);
  }
  function Fd(e, t) {
    return Ws(4, 4, e, t);
  }
  function Wd(e, t) {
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
  function Pd(e, t, n) {
    n = n != null ? n.concat([e]) : null, Ws(4, 4, Wd.bind(null, t, e), n);
  }
  function rr() {
  }
  function eh(e, t) {
    var n = et();
    t = t === void 0 ? null : t;
    var a = n.memoizedState;
    return t !== null && Wc(t, a[1]) ? a[0] : (n.memoizedState = [e, t], e);
  }
  function th(e, t) {
    var n = et();
    t = t === void 0 ? null : t;
    var a = n.memoizedState;
    if (t !== null && Wc(t, a[1]))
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
  function or(e, t, n) {
    return n === void 0 || (Zn & 1073741824) !== 0 && (Ee & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = n, e = fm(), me.lanes |= e, Sa |= e, n);
  }
  function nh(e, t, n, a) {
    return Zt(n, t) ? n : ga.current !== null ? (e = or(e, n, a), Zt(e, t) || (it = !0), e) : (Zn & 106) === 0 || (Zn & 1073741824) !== 0 && (Ee & 261930) === 0 ? (it = !0, e.memoizedState = n) : (e = fm(), me.lanes |= e, Sa |= e, t);
  }
  function ah(e, t, n, a, l) {
    var u = ce.p;
    ce.p = u !== 0 && 8 > u ? u : 8;
    var d = ee.T, v = {};
    v.types = d !== null ? d.types : null, ee.T = v, hr(e, !1, t, n);
    try {
      var _ = l(), z = ee.S;
      if (z !== null && z(v, _), _ !== null && typeof _ == "object" && typeof _.then == "function") {
        var j = wy(
          _,
          a
        );
        Dl(
          e,
          t,
          j,
          Qt(e)
        );
      } else
        Dl(
          e,
          t,
          a,
          Qt(e)
        );
    } catch (q) {
      Dl(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: q },
        Qt()
      );
    } finally {
      ce.p = u, d !== null && v.types !== null && (d.types = v.types), ee.T = d;
    }
  }
  function Zy() {
  }
  function fr(e, t, n, a) {
    if (e.tag !== 5) throw Error(r(476));
    var l = ih(e).queue;
    ah(
      e,
      l,
      t,
      on,
      n === null ? Zy : function() {
        return lh(e), n(a);
      }
    );
  }
  function ih(e) {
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
  function lh(e) {
    var t = ih(e);
    t.next === null && (t = e.alternate.memoizedState), Dl(
      e,
      t.next.queue,
      {},
      Qt()
    );
  }
  function dr() {
    return mt(Wi);
  }
  function sh() {
    return et().memoizedState;
  }
  function uh() {
    return et().memoizedState;
  }
  function Vy(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var n = Qt();
          e = ha(n);
          var a = ma(t, e, n);
          a !== null && (Dt(a, t, n), El(a, t, n)), t = { cache: Hc() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function Xy(e, t, n) {
    var a = Qt();
    n = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Ps(e) ? rh(t, n) : (n = Cc(e, t, n, a), n !== null && (Dt(n, e, a), oh(n, t, a)));
  }
  function ch(e, t, n) {
    var a = Qt();
    Dl(e, t, n, a);
  }
  function Dl(e, t, n, a) {
    var l = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (Ps(e)) rh(t, l);
    else {
      var u = e.alternate;
      if (e.lanes === 0 && (u === null || u.lanes === 0) && (u = t.lastRenderedReducer, u !== null))
        try {
          var d = t.lastRenderedState, v = u(d, n);
          if (l.hasEagerState = !0, l.eagerState = v, Zt(v, d))
            return Ns(e, t, l, 0), Xe === null && zs(), !1;
        } catch {
        }
      if (n = Cc(e, t, l, a), n !== null)
        return Dt(n, e, a), oh(n, t, a), !0;
    }
    return !1;
  }
  function hr(e, t, n, a) {
    if (a = {
      lane: 2,
      revertLane: ao(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Ps(e)) {
      if (t) throw Error(r(479));
    } else
      t = Cc(
        e,
        n,
        a,
        2
      ), t !== null && Dt(t, e, 2);
  }
  function Ps(e) {
    var t = e.alternate;
    return e === me || t !== null && t === me;
  }
  function rh(e, t) {
    Ci = Gs = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function oh(e, t, n) {
    if ((n & 4194048) !== 0) {
      var a = t.lanes;
      a &= e.pendingLanes, n |= a, t.lanes = n, ff(e, n);
    }
  }
  var eu = {
    readContext: mt,
    use: $s,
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
  }, fh = {
    readContext: mt,
    use: $s,
    useCallback: function(e, t) {
      return xt().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: mt,
    useEffect: Kd,
    useImperativeHandle: function(e, t, n) {
      n = n != null ? n.concat([e]) : null, Fs(
        4194308,
        4,
        Wd.bind(null, t, e),
        n
      );
    },
    useLayoutEffect: function(e, t) {
      return Fs(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      Fs(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var n = xt();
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
      var a = xt();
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
      }, a.queue = e, e = e.dispatch = Xy.bind(
        null,
        me,
        e
      ), [a.memoizedState, e];
    },
    useRef: function(e) {
      var t = xt();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = sr(e);
      var t = e.queue, n = ch.bind(null, me, t);
      return t.dispatch = n, [e.memoizedState, n];
    },
    useDebugValue: rr,
    useDeferredValue: function(e, t) {
      var n = xt();
      return or(n, e, t);
    },
    useTransition: function() {
      var e = sr(!1);
      return e = ah.bind(
        null,
        me,
        e.queue,
        !0,
        !1
      ), xt().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, n) {
      var a = me, l = xt();
      if (_e) {
        if (n === void 0)
          throw Error(r(407));
        n = n();
      } else {
        if (n = t(), Xe === null)
          throw Error(r(349));
        (Ee & 127) !== 0 || Rd(a, t, n);
      }
      l.memoizedState = n;
      var u = { value: n, getSnapshot: t };
      return l.queue = u, Kd(jd.bind(null, a, u, e), [
        e
      ]), a.flags |= 2048, Di(
        9,
        { destroy: void 0 },
        Dd.bind(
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
      var e = xt(), t = Xe.identifierPrefix;
      if (_e) {
        var n = _n, a = bn;
        n = (a & ~(1 << 32 - Ht(a) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = Qs++, 0 < n && (t += "H" + n.toString(32)), t += "_";
      } else
        n = qy++, t = "_" + t + "r_" + n.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: dr,
    useFormState: Vd,
    useActionState: Vd,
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
      return t.queue = n, t = hr.bind(
        null,
        me,
        !0,
        n
      ), n.dispatch = t, [e, t];
    },
    useMemoCache: ar,
    useCacheRefresh: function() {
      return xt().memoizedState = Vy.bind(
        null,
        me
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
  }, dh = {
    readContext: mt,
    use: $s,
    useCallback: eh,
    useContext: mt,
    useEffect: cr,
    useImperativeHandle: Pd,
    useInsertionEffect: Jd,
    useLayoutEffect: Fd,
    useMemo: th,
    useReducer: Js,
    useRef: Qd,
    useState: function() {
      return Js(Vn);
    },
    useDebugValue: rr,
    useDeferredValue: function(e, t) {
      var n = et();
      return nh(
        n,
        Ve.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Js(Vn)[0], t = et().memoizedState;
      return [
        typeof e == "boolean" ? e : Rl(e),
        t
      ];
    },
    useSyncExternalStore: Cd,
    useId: sh,
    useHostTransitionStatus: dr,
    useFormState: Xd,
    useActionState: Xd,
    useOptimistic: function(e, t) {
      var n = et();
      return qd(n, Ve, e, t);
    },
    useMemoCache: ar,
    useCacheRefresh: uh,
    useEffectEvent: $d
  }, Ly = {
    readContext: mt,
    use: $s,
    useCallback: eh,
    useContext: mt,
    useEffect: cr,
    useImperativeHandle: Pd,
    useInsertionEffect: Jd,
    useLayoutEffect: Fd,
    useMemo: th,
    useReducer: lr,
    useRef: Qd,
    useState: function() {
      return lr(Vn);
    },
    useDebugValue: rr,
    useDeferredValue: function(e, t) {
      var n = et();
      return Ve === null ? or(n, e, t) : nh(
        n,
        Ve.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = lr(Vn)[0], t = et().memoizedState;
      return [
        typeof e == "boolean" ? e : Rl(e),
        t
      ];
    },
    useSyncExternalStore: Cd,
    useId: sh,
    useHostTransitionStatus: dr,
    useFormState: Gd,
    useActionState: Gd,
    useOptimistic: function(e, t) {
      var n = et();
      return Ve !== null ? qd(n, Ve, e, t) : (n.baseState = e, [e, n.queue.dispatch]);
    },
    useMemoCache: ar,
    useCacheRefresh: uh,
    useEffectEvent: $d
  };
  function mr(e, t, n, a) {
    t = e.memoizedState, n = n(a, t), n = n == null ? t : Q({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var gr = {
    enqueueSetState: function(e, t, n) {
      e = e._reactInternals;
      var a = Qt(), l = ha(a);
      l.payload = t, n != null && (l.callback = n), t = ma(e, l, a), t !== null && (Dt(t, e, a), El(t, e, a));
    },
    enqueueReplaceState: function(e, t, n) {
      e = e._reactInternals;
      var a = Qt(), l = ha(a);
      l.tag = 1, l.payload = t, n != null && (l.callback = n), t = ma(e, l, a), t !== null && (Dt(t, e, a), El(t, e, a));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var n = Qt(), a = ha(n);
      a.tag = 2, t != null && (a.callback = t), t = ma(e, a, n), t !== null && (Dt(t, e, n), El(t, e, n));
    }
  };
  function hh(e, t, n, a, l, u, d) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(a, u, d) : t.prototype && t.prototype.isPureReactComponent ? !bl(n, a) || !bl(l, u) : !0;
  }
  function mh(e, t, n, a) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, a), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, a), t.state !== e && gr.enqueueReplaceState(t, t.state, null);
  }
  function Wa(e, t) {
    var n = t;
    if ("ref" in t) {
      n = {};
      for (var a in t)
        a !== "ref" && (n[a] = t[a]);
    }
    if (e = e.defaultProps) {
      n === t && (n = Q({}, n));
      for (var l in e)
        n[l] === void 0 && (n[l] = e[l]);
    }
    return n;
  }
  function gh(e) {
    Os(e);
  }
  function vh(e) {
    console.error(e);
  }
  function yh(e) {
    Os(e);
  }
  function tu(e, t) {
    try {
      var n = e.onUncaughtError;
      n(t.value, { componentStack: t.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function ph(e, t, n) {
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
  function vr(e, t, n) {
    return n = ha(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
      tu(e, t);
    }, n;
  }
  function bh(e) {
    return e = ha(e), e.tag = 3, e;
  }
  function _h(e, t, n, a) {
    var l = n.type.getDerivedStateFromError;
    if (typeof l == "function") {
      var u = a.value;
      e.payload = function() {
        return l(u);
      }, e.callback = function() {
        ph(t, n, a);
      };
    }
    var d = n.stateNode;
    d !== null && typeof d.componentDidCatch == "function" && (e.callback = function() {
      ph(t, n, a), typeof l != "function" && (xa === null ? xa = /* @__PURE__ */ new Set([this]) : xa.add(this));
      var v = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: v !== null ? v : ""
      });
    });
  }
  function Gy(e, t, n, a, l) {
    if (n.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (t = n.alternate, t !== null && Xa(
        t,
        n,
        l,
        !0
      ), n = gt.current, n !== null) {
        switch (n.tag) {
          case 31:
          case 13:
          case 19:
            return _t === null ? xu() : n.alternate === null && Pe === 0 && (Pe = 3), n.flags &= -257, n.flags |= 65536, n.lanes = l, a === Ys ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = /* @__PURE__ */ new Set([a]) : t.add(a), eo(e, a, l)), !1;
          case 22:
            return n.flags |= 65536, a === Ys ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = /* @__PURE__ */ new Set([a]) : n.add(a)), eo(e, a, l)), !1;
        }
        throw Error(r(435, n.tag));
      }
      return eo(e, a, l), xu(), !1;
    }
    if (_e)
      return t = gt.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = l, a !== wc && (e = Error(r(422), { cause: a }), xl(en(e, n)))) : (a !== wc && (t = Error(r(423), {
        cause: a
      }), xl(
        en(t, n)
      )), e = e.current.alternate, e.flags |= 65536, l &= -l, e.lanes |= l, a = en(a, n), l = vr(
        e.stateNode,
        a,
        l
      ), Gc(e, l), Pe !== 4 && (Pe = 2)), !1;
    var u = Error(r(520), { cause: a });
    if (u = en(u, n), Yl === null ? Yl = [u] : Yl.push(u), Pe !== 4 && (Pe = 2), t === null) return !0;
    a = en(a, n), n = t;
    do {
      switch (n.tag) {
        case 3:
          return n.flags |= 65536, e = l & -l, n.lanes |= e, e = vr(n.stateNode, a, e), Gc(n, e), !1;
        case 1:
          if (t = n.type, u = n.stateNode, (n.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || u !== null && typeof u.componentDidCatch == "function" && (xa === null || !xa.has(u))))
            return n.flags |= 65536, l &= -l, n.lanes |= l, l = bh(l), _h(
              l,
              e,
              n,
              a
            ), Gc(n, l), !1;
          break;
        case 22:
          if (n.memoizedState !== null)
            return n.flags |= 65536, !1;
      }
      n = n.return;
    } while (n !== null);
    return !1;
  }
  var yr = Error(r(461)), it = !1;
  function ct(e, t, n, a) {
    t.child = e === null ? Md(t, null, n, a) : Ja(
      t,
      e.child,
      n,
      a
    );
  }
  function Sh(e, t, n, a, l) {
    n = n.render;
    var u = t.ref;
    if ("ref" in a) {
      var d = {};
      for (var v in a)
        v !== "ref" && (d[v] = a[v]);
    } else d = a;
    return La(t), a = Pc(
      e,
      t,
      n,
      d,
      u,
      l
    ), v = er(), e !== null && !it ? (tr(e, t, l), Xn(e, t, l)) : (_e && v && js(t), t.flags |= 1, ct(e, t, a, l), t.child);
  }
  function xh(e, t, n, a, l) {
    if (e === null) {
      var u = n.type;
      return typeof u == "function" && !Rc(u) && u.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = u, Th(
        e,
        t,
        u,
        a,
        l
      )) : (e = Rs(
        n.type,
        null,
        a,
        t,
        t.mode,
        l
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (u = e.child, !kr(e, l)) {
      var d = u.memoizedProps;
      if (n = n.compare, n = n !== null ? n : bl, n(d, a) && e.ref === t.ref)
        return Xn(e, t, l);
    }
    return t.flags |= 1, e = In(u, a), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Th(e, t, n, a, l) {
    if (e !== null) {
      var u = e.memoizedProps;
      if (bl(u, a) && e.ref === t.ref)
        if (it = !1, t.pendingProps = a = u, kr(e, l))
          (e.flags & 131072) !== 0 && (it = !0);
        else
          return t.lanes = e.lanes, Xn(e, t, l);
    }
    return pr(
      e,
      t,
      n,
      a,
      l
    );
  }
  function Mh(e, t, n, a) {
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
        return kh(
          e,
          t,
          u,
          n,
          a
        );
      }
      if ((n & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && Bs(
          t,
          u !== null ? u.cachePool : null
        ), u !== null ? Ed(t, u) : Kc(), Od(t);
      else
        return a = t.lanes = 536870912, kh(
          e,
          t,
          u !== null ? u.baseLanes | n : n,
          n,
          a
        );
    } else
      u !== null ? (Bs(t, u.cachePool), Ed(t, u), ya(), t.memoizedState = null) : (e !== null && Bs(t, null), Kc(), ya());
    return ct(e, t, l, n), t.child;
  }
  function jl(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function kh(e, t, n, a, l) {
    var u = Zc();
    return u = u === null ? null : { parent: nt._currentValue, pool: u }, t.memoizedState = {
      baseLanes: n,
      cachePool: u
    }, e !== null && Bs(t, null), Kc(), Od(t), e !== null && Xa(e, t, a, !0), t.childLanes = l, null;
  }
  function nu(e, t) {
    return t = au(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function Ah(e, t, n) {
    return Ja(t, e.child, null, n), e = nu(t, t.pendingProps), e.flags |= 2, Vt(t), t.memoizedState = null, e;
  }
  function Qy(e, t, n) {
    var a = t.pendingProps, l = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (_e) {
        if (a.mode === "hidden")
          return e = nu(t, a), t.lanes = 536870912, e.memoizedState = { baseLanes: 0, cachePool: null }, jl(null, e);
        if (Jc(t), (e = Le) ? (e = Wm(
          e,
          an
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: ua !== null ? { id: bn, overflow: _n } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = rd(e), n.return = t, t.child = n, ot = t, Le = null)) : e = null, e === null) throw ra(t);
        return t.lanes = 536870912, null;
      }
      return nu(t, a);
    }
    var u = e.memoizedState;
    if (u !== null) {
      var d = u.dehydrated;
      if (Jc(t), l)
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
          if (a = Xe, a !== null && (d = df(a, n), d !== 0 && d !== u.retryLane))
            throw u.retryLane = d, Ha(e, d), Dt(a, e, d), yr;
          xu();
        }
        t = Ah(
          e,
          t,
          n
        );
      } else
        e = u.treeContext, Le = sn(d.nextSibling), ot = t, _e = !0, ca = null, an = !1, e !== null && dd(t, e), t = nu(t, a), t.flags |= 134221824;
      return t;
    }
    return e = In(e.child, {
      mode: a.mode,
      children: a.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function ji(e, t) {
    var n = t.ref;
    if (n === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof n != "function" && typeof n != "object")
        throw Error(r(284));
      (e === null || e.ref !== n) && (t.flags |= 4194816);
    }
  }
  function pr(e, t, n, a, l) {
    return La(t), n = Pc(
      e,
      t,
      n,
      a,
      void 0,
      l
    ), a = er(), e !== null && !it ? (tr(e, t, l), Xn(e, t, l)) : (_e && a && js(t), t.flags |= 1, ct(e, t, n, l), t.child);
  }
  function Eh(e, t, n, a, l, u) {
    return La(t), t.updateQueue = null, n = Nd(
      t,
      a,
      n,
      l
    ), zd(e), a = er(), e !== null && !it ? (tr(e, t, u), Xn(e, t, u)) : (_e && a && js(t), t.flags |= 1, ct(e, t, n, u), t.child);
  }
  function Oh(e, t, n, a, l) {
    if (La(t), t.stateNode === null) {
      var u = Mi, d = n.contextType;
      typeof d == "object" && d !== null && (u = mt(d)), u = new n(a, u), t.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, u.updater = gr, t.stateNode = u, u._reactInternals = t, u = t.stateNode, u.props = a, u.state = t.memoizedState, u.refs = {}, Xc(t), d = n.contextType, u.context = typeof d == "object" && d !== null ? mt(d) : Mi, u.state = t.memoizedState, d = n.getDerivedStateFromProps, typeof d == "function" && (mr(
        t,
        n,
        d,
        a
      ), u.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (d = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), d !== u.state && gr.enqueueReplaceState(u, u.state, null), zl(t, a, u, l), Ol(), u.state = t.memoizedState), typeof u.componentDidMount == "function" && (t.flags |= 4194308), a = !0;
    } else if (e === null) {
      u = t.stateNode;
      var v = t.memoizedProps, _ = Wa(n, v);
      u.props = _;
      var z = u.context, j = n.contextType;
      d = Mi, typeof j == "object" && j !== null && (d = mt(j));
      var q = n.getDerivedStateFromProps;
      j = typeof q == "function" || typeof u.getSnapshotBeforeUpdate == "function", v = t.pendingProps !== v, j || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (v || z !== d) && mh(
        t,
        u,
        a,
        d
      ), da = !1;
      var A = t.memoizedState;
      u.state = A, zl(t, a, u, l), Ol(), z = t.memoizedState, v || A !== z || da ? (typeof q == "function" && (mr(
        t,
        n,
        q,
        a
      ), z = t.memoizedState), (_ = da || hh(
        t,
        n,
        _,
        a,
        A,
        z,
        d
      )) ? (j || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = a, t.memoizedState = z), u.props = a, u.state = z, u.context = d, a = _) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), a = !1);
    } else {
      u = t.stateNode, Lc(e, t), d = t.memoizedProps, j = Wa(n, d), u.props = j, q = t.pendingProps, A = u.context, z = n.contextType, _ = Mi, typeof z == "object" && z !== null && (_ = mt(z)), v = n.getDerivedStateFromProps, (z = typeof v == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (d !== q || A !== _) && mh(
        t,
        u,
        a,
        _
      ), da = !1, A = t.memoizedState, u.state = A, zl(t, a, u, l), Ol();
      var R = t.memoizedState;
      d !== q || A !== R || da || e !== null && e.dependencies !== null && qs(e.dependencies) ? (typeof v == "function" && (mr(
        t,
        n,
        v,
        a
      ), R = t.memoizedState), (j = da || hh(
        t,
        n,
        j,
        a,
        A,
        R,
        _
      ) || e !== null && e.dependencies !== null && qs(e.dependencies)) ? (z || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(a, R, _), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(
        a,
        R,
        _
      )), typeof u.componentDidUpdate == "function" && (t.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || d === e.memoizedProps && A === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || d === e.memoizedProps && A === e.memoizedState || (t.flags |= 1024), t.memoizedProps = a, t.memoizedState = R), u.props = a, u.state = R, u.context = _, a = j) : (typeof u.componentDidUpdate != "function" || d === e.memoizedProps && A === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || d === e.memoizedProps && A === e.memoizedState || (t.flags |= 1024), a = !1);
    }
    return u = a, ji(e, t), a = (t.flags & 128) !== 0, u || a ? (u = t.stateNode, n = a && typeof n.getDerivedStateFromError != "function" ? null : u.render(), t.flags |= 1, e !== null && a ? (t.child = Ja(
      t,
      e.child,
      null,
      l
    ), t.child = Ja(
      t,
      null,
      n,
      l
    )) : ct(e, t, n, l), t.memoizedState = u.state, e = t.child) : e = Xn(
      e,
      t,
      l
    ), e;
  }
  function zh(e, t, n, a) {
    return Za(), t.flags |= 256, ct(e, t, n, a), t.child;
  }
  var br = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function _r(e) {
    return { baseLanes: e, cachePool: pd() };
  }
  function Sr(e, t, n) {
    return e = e !== null ? e.childLanes & ~n : 0, t && (e |= Gt), e;
  }
  function Nh(e, t, n) {
    var a = t.pendingProps, l = !1, u = (t.flags & 128) !== 0, d;
    if ((d = u) || (d = e !== null && e.memoizedState === null ? !1 : (vt.current & 2) !== 0), d && (l = !0, t.flags &= -129), d = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (_e) {
        if (l ? va(t) : ya(), (e = Le) ? (e = Wm(
          e,
          an
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: ua !== null ? { id: bn, overflow: _n } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = rd(e), n.return = t, t.child = n, ot = t, Le = null)) : e = null, e === null) throw ra(t);
        return So(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return u = a.children, a = a.fallback, l ? (ya(), l = t.mode, u = au(
        { mode: "hidden", children: u },
        l
      ), a = Ya(
        a,
        l,
        n,
        null
      ), u.return = t, a.return = t, u.sibling = a, t.child = u, a = t.child, a.memoizedState = _r(n), a.childLanes = Sr(
        e,
        d,
        n
      ), t.memoizedState = br, jl(null, a)) : (va(t), xr(t, u));
    }
    var v = e.memoizedState;
    if (v !== null) {
      var _ = v.dehydrated;
      if (_ !== null)
        return Ky(
          e,
          t,
          u,
          d,
          a,
          _,
          v,
          n
        );
    }
    return l ? (ya(), l = a.fallback, u = t.mode, v = e.child, _ = v.sibling, a = In(v, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = v.subtreeFlags & 1206910976, _ !== null ? l = In(_, l) : (l = Ya(
      l,
      u,
      n,
      null
    ), l.flags |= 2), l.return = t, a.return = t, a.sibling = l, t.child = a, jl(null, a), a = t.child, l = e.child.memoizedState, l === null ? l = _r(n) : (u = l.cachePool, u !== null ? (v = nt._currentValue, u = u.parent !== v ? { parent: v, pool: v } : u) : u = pd(), l = {
      baseLanes: l.baseLanes | n,
      cachePool: u
    }), a.memoizedState = l, a.childLanes = Sr(
      e,
      d,
      n
    ), t.memoizedState = br, jl(e.child, a)) : (va(t), n = e.child, e = n.sibling, n = In(n, {
      mode: "visible",
      children: a.children
    }), n.return = t, n.sibling = null, e !== null && (d = t.deletions, d === null ? (t.deletions = [e], t.flags |= 16) : d.push(e)), t.child = n, t.memoizedState = null, n);
  }
  function xr(e, t) {
    return t = au(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function au(e, t) {
    return e = zt(22, e, null, t), e.lanes = 0, e;
  }
  function iu(e, t, n) {
    return Ja(t, e.child, null, n), e = xr(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function Ky(e, t, n, a, l, u, d, v) {
    if (n)
      return t.flags & 256 ? (va(t), t.flags &= -257, iu(
        e,
        t,
        v
      )) : t.memoizedState !== null ? (ya(), t.child = e.child, t.flags |= 128, null) : (ya(), u = l.fallback, d = t.mode, l = au(
        { mode: "visible", children: l.children },
        d
      ), u = Ya(
        u,
        d,
        v,
        null
      ), u.flags |= 2, l.return = t, u.return = t, l.sibling = u, t.child = l, Ja(t, e.child, null, v), l = t.child, l.memoizedState = _r(v), l.childLanes = Sr(
        e,
        a,
        v
      ), t.memoizedState = br, jl(null, l));
    if (va(t), So(u)) {
      if (a = u.nextSibling && u.nextSibling.dataset, a) var _ = a.dgst;
      return a = _, a !== "" && (l = Error(r(419)), l.stack = "", l.digest = a, xl({ value: l, source: null, stack: null })), iu(
        e,
        t,
        v
      );
    }
    if (it || Xa(e, t, v, !1), a = (v & e.childLanes) !== 0, it || a) {
      if (ga.current !== null)
        return iu(
          e,
          t,
          v
        );
      if (a = Xe, a !== null && (l = df(
        a,
        v
      ), l !== 0 && l !== d.retryLane))
        throw d.retryLane = l, Ha(e, l), Dt(a, e, l), yr;
      return _o(u) || xu(), iu(
        e,
        t,
        v
      );
    }
    return _o(u) ? (t.flags |= 192, t.child = e.child, null) : (e = d.treeContext, Le = sn(u.nextSibling), ot = t, _e = !0, ca = null, an = !1, e !== null && dd(t, e), t = xr(
      t,
      l.children
    ), t.flags |= 134221824, t);
  }
  function Ch(e, t, n) {
    e.lanes |= t;
    var a = e.alternate;
    a !== null && (a.lanes |= t), ws(e.return, t, n);
  }
  function Rh(e) {
    for (var t = null; e !== null; ) {
      var n = e.alternate;
      n !== null && Ls(n) === null && (t = e), e = e.sibling;
    }
    return t;
  }
  function lu(e, t, n, a, l, u) {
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
  function Tr(e) {
    var t = e.child;
    for (e.child = null; t !== null; ) {
      var n = t.sibling;
      t.sibling = e.child, e.child = t, t = n;
    }
  }
  function Mr(e, t, n) {
    var a = t.pendingProps, l = a.revealOrder, u = a.tail;
    a = a.children;
    var d = vt.current;
    if (t.flags & 128)
      return Nl(t, d), null;
    var v = (d & 2) !== 0;
    if (v ? (d = d & 1 | 2, t.flags |= 128) : d &= 1, Nl(t, d), l === "backwards" && e !== null ? (Tr(e), ct(e, t, a, n), Tr(e)) : ct(e, t, a, n), a = _e ? Sl : 0, !v && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && Ch(e, n, t);
        else if (e.tag === 19)
          Ch(e, n, t);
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
        n = Rh(t.child), n === null ? (l = t.child, t.child = null) : (l = n.sibling, n.sibling = null, Tr(t)), lu(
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
          if (e = l.alternate, e !== null && Ls(e) === null) {
            t.child = l;
            break;
          }
          e = l.sibling, l.sibling = n, n = l, l = e;
        }
        lu(
          t,
          !0,
          n,
          null,
          u,
          a
        );
        break;
      case "together":
        lu(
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
        n = Rh(t.child), n === null ? (l = t.child, t.child = null) : (l = n.sibling, n.sibling = null), lu(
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
  function Dh(e, t, n) {
    var a = t.pendingProps;
    return oa(t, t.type, a.value), ct(e, t, a.children, n), t.child;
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
  function kr(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && qs(e)));
  }
  function $y(e, t, n) {
    switch (t.tag) {
      case 3:
        Da(t, t.stateNode.containerInfo), oa(t, nt, e.memoizedState.cache), Za();
        break;
      case 27:
      case 5:
        oi(t);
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
          return t.flags |= 128, Jc(t), null;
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
          return a || (n & l) !== 0 ? Nh(e, t, n) : (va(t), e = Xn(
            e,
            t,
            n
          ), e !== null ? e.sibling : null);
        }
        va(t);
        break;
      case 19:
        if (t.flags & 128)
          return Mr(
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
            return Mr(
              e,
              t,
              n
            );
          t.flags |= 128;
        }
        if (l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), Nl(t, vt.current), a) break;
        return null;
      case 22:
        return t.lanes = 0, Mh(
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
  function jh(e, t, n) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        it = !0;
      else {
        if (!kr(e, n) && (t.flags & 128) === 0)
          return it = !1, $y(
            e,
            t,
            n
          );
        it = (e.flags & 131072) !== 0;
      }
    else
      it = !1, _e && (t.flags & 1048576) !== 0 && fd(t, Sl, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var a = t.pendingProps;
          if (e = Ka(t.elementType), t.type = e, typeof e == "function")
            Rc(e) ? (a = Wa(e, a), t.tag = 1, t = Oh(
              null,
              t,
              e,
              a,
              n
            )) : (t.tag = 0, t = pr(
              null,
              t,
              e,
              a,
              n
            ));
          else {
            if (e != null) {
              var l = e.$$typeof;
              if (l === E) {
                t.tag = 11, t = Sh(
                  null,
                  t,
                  e,
                  a,
                  n
                );
                break e;
              } else if (l === be) {
                t.tag = 14, t = xh(
                  null,
                  t,
                  e,
                  a,
                  n
                );
                break e;
              } else if (l === De) {
                t.tag = 10, t.type = e, t = Dh(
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
        return pr(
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
        ), Oh(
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
          l = u.element, Lc(e, t), zl(t, a, null, n);
          var d = t.memoizedState;
          if (a = d.cache, oa(t, nt, a), a !== u.cache && Bc(
            t,
            [nt],
            n,
            !0
          ), Ol(), a = d.element, u.isDehydrated)
            if (u = {
              element: a,
              isDehydrated: !1,
              cache: d.cache
            }, t.updateQueue.baseState = u, t.memoizedState = u, t.flags & 256) {
              t = zh(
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
              ), xl(l), t = zh(
                e,
                t,
                a,
                n
              );
              break e;
            } else
              for (e = t.stateNode.containerInfo, e.nodeType === 9 ? e = e.body : e = e.nodeName === "HTML" ? e.ownerDocument.body : e, Le = sn(e.firstChild), ot = t, _e = !0, ca = null, an = !0, n = Md(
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
            ct(e, t, a, n);
          }
          t = t.child;
        }
        return t;
      case 26:
        return ji(e, t), e === null ? (n = lg(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = n : _e || (t.stateNode = Im(
          t.type,
          t.pendingProps,
          Rn.current,
          t
        )) : t.memoizedState = lg(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return oi(t), e === null && _e && (a = t.stateNode = tg(
          t.type,
          t.pendingProps,
          Rn.current
        ), ot = t, an = !0, l = Le, ka(t.type) ? (xo = l, Le = sn(a.firstChild)) : Le = l), ct(
          e,
          t,
          t.pendingProps.children,
          n
        ), ji(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && _e && ((l = a = Le) && (a = V0(
          a,
          t.type,
          t.pendingProps,
          an
        ), a !== null ? (t.stateNode = a, ot = t, Le = sn(a.firstChild), an = !1, l = !0) : l = !1), l || ra(t)), oi(t), l = t.type, u = t.pendingProps, d = e !== null ? e.memoizedProps : null, a = u.children, ho(l, u) ? a = null : d !== null && ho(l, d) && (t.flags |= 32), t.memoizedState !== null && (l = Pc(
          e,
          t,
          Iy,
          null,
          null,
          n
        ), Wi._currentValue = l), ji(e, t), ct(e, t, a, n), t.child;
      case 6:
        return e === null && _e && ((e = n = Le) && (n = X0(
          n,
          t.pendingProps,
          an
        ), n !== null ? (t.stateNode = n, ot = t, Le = null, e = !0) : e = !1), e || ra(t)), null;
      case 13:
        return Nh(e, t, n);
      case 4:
        return Da(
          t,
          t.stateNode.containerInfo
        ), a = t.pendingProps, e === null ? t.child = Ja(
          t,
          null,
          a,
          n
        ) : ct(e, t, a, n), t.child;
      case 11:
        return Sh(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 7:
        return a = t.pendingProps, ji(e, t), ct(e, t, a, n), t.child;
      case 8:
        return ct(
          e,
          t,
          t.pendingProps.children,
          n
        ), t.child;
      case 12:
        return ct(
          e,
          t,
          t.pendingProps.children,
          n
        ), t.child;
      case 10:
        return Dh(e, t, n);
      case 9:
        return l = t.type._context, a = t.pendingProps.children, La(t), l = mt(l), a = a(l), t.flags |= 1, ct(e, t, a, n), t.child;
      case 14:
        return xh(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 15:
        return Th(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 19:
        return Mr(e, t, n);
      case 31:
        return Qy(e, t, n);
      case 22:
        return Mh(
          e,
          t,
          n,
          t.pendingProps
        );
      case 24:
        return La(t), a = mt(nt), e === null ? (l = Zc(), l === null && (l = Xe, u = Hc(), l.pooledCache = u, u.refCount++, u !== null && (l.pooledCacheLanes |= n), l = u), t.memoizedState = { parent: a, cache: l }, Xc(t), oa(t, nt, l)) : ((e.lanes & n) !== 0 && (Lc(e, t), zl(t, null, null, n), Ol()), l = e.memoizedState, u = t.memoizedState, l.parent !== a ? (l = { parent: a, cache: a }, t.memoizedState = l, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = l), oa(t, nt, a)) : (a = u.cache, oa(t, nt, a), a !== l.cache && Bc(
          t,
          [nt],
          n,
          !0
        ))), ct(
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
        }), a = t.pendingProps, a.name != null && a.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : _e && js(t), e !== null && e.memoizedProps.name !== a.name ? t.flags |= 4194816 : ji(e, t), ct(e, t, a.children, n), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(r(156, t.tag));
  }
  function Ln(e) {
    e.flags |= 4;
  }
  function Ar(e, t, n, a, l) {
    var u;
    if ((u = (e.mode & 32) !== 0) && (u = n === null ? rg(t, a) : rg(t, a) && (a.src !== n.src || a.srcSet !== n.srcSet)), u) {
      if (e.flags |= 16777216, (l & 335544128) === l)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (gm()) e.flags |= 8192;
        else
          throw $a = Ys, Vc;
    } else e.flags &= -16777217;
  }
  function Uh(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !og(t))
      if (gm()) e.flags |= 8192;
      else
        throw $a = Ys, Vc;
  }
  function su(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? rf() : 536870912, e.lanes |= t, Bi |= t);
  }
  function Ul(e, t) {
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
  function Jy(e, t, n) {
    var a = t.pendingProps;
    switch (Uc(t), t.tag) {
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
        return n = t.stateNode, a = null, e !== null && (a = e.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), Yn(nt), Ft(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (Ei(t) ? Ln(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, qc())), Ge(t), null;
      case 26:
        var l = t.type, u = t.memoizedState;
        return e === null ? (Ln(t), u !== null ? (Ge(t), Uh(t, u)) : (Ge(t), Ar(
          t,
          l,
          null,
          a,
          n
        ))) : u ? u !== e.memoizedState ? (Ln(t), Ge(t), Uh(t, u)) : (Ge(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== a && Ln(t), Ge(t), Ar(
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
          e = Jt.current, Ei(t) ? hd(t) : (e = tg(l, a, n), t.stateNode = e, Ln(t));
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
          if (u = Jt.current, Ei(t))
            hd(t);
          else {
            var d = Gl(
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
            u[ht] = t, u[Ot] = a;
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
            e: switch (pt(u, l, a), l) {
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
        return Ge(t), t.subtreeFlags &= -33554433, Ar(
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
          if (e = Rn.current, Ei(t)) {
            if (e = t.stateNode, n = t.memoizedProps, a = null, l = ot, l !== null)
              switch (l.tag) {
                case 27:
                case 5:
                  a = l.memoizedProps;
              }
            e[ht] = t, e = !!(e.nodeValue === n || a !== null && a.suppressHydrationWarning === !0 || jm(e.nodeValue, n)), e || ra(t, !0);
          } else
            e = Gl(e).createTextNode(
              a
            ), e[ht] = t, t.stateNode = e;
        }
        return Ge(t), null;
      case 31:
        if (n = t.memoizedState, e === null || e.memoizedState !== null) {
          if (a = Ei(t), n !== null) {
            if (e === null) {
              if (!a) throw Error(r(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(557));
              e[ht] = t;
            } else
              Za(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Ge(t), e = !1;
          } else
            n = qc(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
          if (!e)
            return t.flags & 256 ? (Vt(t), t) : (Vt(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(r(558));
        }
        return Ge(t), null;
      case 13:
        if (a = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (l = Ei(t), a !== null && a.dehydrated !== null) {
            if (e === null) {
              if (!l) throw Error(r(318));
              if (l = t.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(r(317));
              l[ht] = t;
            } else
              Za(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Ge(t), l = !1;
          } else
            l = qc(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = l), l = !0;
          if (!l)
            return t.flags & 256 ? (Vt(t), t) : (Vt(t), null);
        }
        return Vt(t), (t.flags & 128) !== 0 ? (t.lanes = n, t) : (n = a !== null, e = e !== null && e.memoizedState !== null, n && (a = t.child, l = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (l = a.alternate.memoizedState.cachePool.pool), u = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (u = a.memoizedState.cachePool.pool), u !== l && (a.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), su(t, t.updateQueue), Ge(t), null);
      case 4:
        return Ft(), e === null && uo(t.stateNode.containerInfo), t.flags |= 67108864, Ge(t), null;
      case 10:
        return Yn(t.type), Ge(t), null;
      case 19:
        if (Fc(t), a = t.memoizedState, a === null) return Ge(t), null;
        if (l = (t.flags & 128) !== 0, u = a.rendering, u === null)
          if (l) Ul(a, !1);
          else {
            if (Pe !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (u = Ls(e), u !== null) {
                  for (t.flags |= 128, Ul(a, !1), e = u.updateQueue, t.updateQueue = e, su(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null; )
                    cd(n, e), n = n.sibling;
                  return Nl(
                    t,
                    vt.current & 1 | 2
                  ), _e && Bn(t, a.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            a.tail !== null && It() > pu && (t.flags |= 128, l = !0, Ul(a, !1), t.lanes = 4194304);
          }
        else {
          if (!l)
            if (e = Ls(u), e !== null) {
              if (t.flags |= 128, l = !0, e = e.updateQueue, t.updateQueue = e, su(t, e), Ul(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !u.alternate && !_e)
                return Ge(t), null;
            } else
              2 * It() - a.renderingStartTime > pu && n !== 536870912 && (t.flags |= 128, l = !0, Ul(a, !1), t.lanes = 4194304);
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
          return a.rendering = e, a.tail = e.sibling, a.renderingStartTime = It(), e.sibling = null, u = vt.current, u = l ? u & 1 | 2 : u & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !n || _e ? Nl(t, u) : (n = u, Ze(gt, t), Ze(vt, n), _t === null && (_t = t)), _e && Bn(t, a.treeForkCount), e;
        }
        return Ge(t), null;
      case 22:
      case 23:
        return Vt(t), $c(), a = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== a && (t.flags |= 8192) : a && (t.flags |= 8192), a ? (n & 536870912) !== 0 && (t.flags & 128) === 0 && (Ge(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Ge(t), n = t.updateQueue, n !== null && su(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), a = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), a !== n && (t.flags |= 2048), e !== null && tt(Qa), null;
      case 24:
        return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), Yn(nt), Ge(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, Ge(t), null;
    }
    throw Error(r(156, t.tag));
  }
  function Fy(e, t) {
    switch (Uc(t), t.tag) {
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
        return Fc(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
      case 4:
        return Ft(), null;
      case 10:
        return Yn(t.type), null;
      case 22:
      case 23:
        return Vt(t), $c(), e !== null && tt(Qa), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return Yn(nt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function wh(e, t) {
    switch (Uc(t), t.tag) {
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
        Fc(t);
        break;
      case 10:
        Yn(t.type);
        break;
      case 22:
      case 23:
        Vt(t), $c(), e !== null && tt(Qa);
        break;
      case 24:
        Yn(nt);
    }
  }
  function wl(e, t) {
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
    } catch (v) {
      He(t, t.return, v);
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
            var d = a.inst, v = d.destroy;
            if (v !== void 0) {
              d.destroy = void 0, l = t;
              var _ = n, z = v;
              try {
                z();
              } catch (j) {
                He(
                  l,
                  _,
                  j
                );
              }
            }
          }
          a = a.next;
        } while (a !== u);
      }
    } catch (j) {
      He(t, t.return, j);
    }
  }
  function qh(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var n = e.stateNode;
      try {
        Ad(t, n);
      } catch (a) {
        He(e, e.return, a);
      }
    }
  }
  function Ih(e, t, n) {
    n.props = Wa(
      e.type,
      e.memoizedProps
    ), n.state = e.memoizedState;
    try {
      n.componentWillUnmount();
    } catch (a) {
      He(e, t, a);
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
            (l.ref === null || l.ref.name !== u) && (l.ref = Lm(u)), a = l.ref;
            break;
          case 7:
            if (e.stateNode === null) {
              var d = new Kt(e);
              g(
                e.child,
                !1,
                Y0,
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
    } catch (v) {
      He(e, t, v);
    }
  }
  function yt(e, t) {
    var n = e.ref, a = e.refCleanup;
    if (n !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (l) {
          He(e, t, l);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof n == "function")
        try {
          n(null);
        } catch (l) {
          He(e, t, l);
        }
      else n.current = null;
  }
  function uu(e, t) {
    if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null)
      for (var n = 0; n < t.length; n++)
        Fm(
          e.stateNode,
          t[n]
        );
  }
  function Bh(e) {
    for (var t = e.return; t !== null && (Or(t) && Fm(e.stateNode, t.stateNode), !Er(t)); )
      t = t.return;
  }
  function ql(e) {
    for (var t = e.return; t !== null && (Or(t) && Z0(e.stateNode, t.stateNode), !Er(t)); )
      t = t.return;
  }
  function Er(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 27;
  }
  function Or(e) {
    return e && e.tag === 7 && e.stateNode !== null;
  }
  function zr(e) {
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
      He(e, e.return, l);
    }
  }
  function Nr(e, t, n) {
    try {
      var a = e.stateNode;
      T0(a, e.type, n, t), a[Ot] = t;
    } catch (l) {
      He(e, e.return, l);
    }
  }
  function Hh(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && ka(e.type) || e.tag === 4;
  }
  function Cr(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || Hh(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && ka(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function Rr(e, t, n, a) {
    var l = e.tag;
    if (l === 5 || l === 6)
      l = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(l, t) : (t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, t.appendChild(l), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = pn)), uu(e, a), Ue = !0;
    else if (l !== 4 && (l === 27 && (uu(e, a), a = null, ka(e.type) && (n = e.stateNode, t = null)), e = e.child, e !== null))
      for (Rr(
        e,
        t,
        n,
        a
      ), e = e.sibling; e !== null; )
        Rr(
          e,
          t,
          n,
          a
        ), e = e.sibling;
  }
  function cu(e, t, n, a) {
    var l = e.tag;
    if (l === 5 || l === 6)
      l = e.stateNode, t ? n.insertBefore(l, t) : n.appendChild(l), uu(e, a), Ue = !0;
    else if (l !== 4 && (l === 27 && (uu(e, a), a = null, ka(e.type) && (n = e.stateNode)), e = e.child, e !== null))
      for (cu(
        e,
        t,
        n,
        a
      ), e = e.sibling; e !== null; )
        cu(
          e,
          t,
          n,
          a
        ), e = e.sibling;
  }
  function Yh(e) {
    var t = e.stateNode, n = e.memoizedProps;
    try {
      for (var a = e.type, l = t.attributes; l.length; )
        t.removeAttributeNode(l[0]);
      pt(t, a, n), t[ht] = e, t[Ot] = n;
    } catch (u) {
      He(e, e.return, u);
    }
  }
  var ru = !1, Xt = null;
  function Zh(e) {
    (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) && (ru = !0);
  }
  var xn = null;
  function Vh() {
    var e = xn;
    return xn = null, e;
  }
  var Nt = 0;
  function Ui(e, t, n, a, l) {
    return Nt = 0, Xh(
      e.child,
      t,
      n,
      a,
      l
    );
  }
  function Xh(e, t, n, a, l) {
    for (var u = !1; e !== null; ) {
      if (e.tag === 5) {
        var d = e.stateNode;
        if (a !== null) {
          var v = vo(d);
          a.push(v), v.view && (u = !0);
        } else
          u || vo(d).view && (u = !0);
        ru = !0, Vm(
          d,
          Nt === 0 ? t : t + "_" + Nt,
          n
        ), Nt++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && l || Xh(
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
      e.tag === 5 ? Xm(e.stateNode, e.memoizedProps) : (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && t || Tn(
        e.child,
        t
      )), e = e.sibling;
  }
  function ou(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if ((e.tag !== 22 || e.memoizedState === null) && (ou(e), e.tag === 30 && (e.flags & 18874368) !== 0 && e.stateNode.paired)) {
          var t = e.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(r(544));
          var n = t.name;
          t = qn(t.default, t.share), t !== "none" && (Ui(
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
  function Dr(e, t) {
    if (e.tag === 30) {
      var n = e.stateNode, a = e.memoizedProps, l = wn(a, n), u = qn(
        a.default,
        n.paired ? a.share : a.enter
      );
      u !== "none" ? Ui(e, l, u, null, !1) ? (ou(e), n.paired || t || Vi(e, a.onEnter)) : Tn(e.child, !1) : ou(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Dr(e, t), e = e.sibling;
    else ou(e);
  }
  function jr(e) {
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
                  if (u !== "none" && (Ui(
                    e,
                    a,
                    u,
                    null,
                    !1
                  ) ? (u = e.stateNode, l.paired = u, u.paired = l, Vi(e, n.onShare)) : Tn(e.child, !1)), t.delete(a), t.size === 0) break;
                }
              }
            }
            jr(e);
          }
          e = e.sibling;
        }
    }
  }
  function Ur(e) {
    if (e.tag === 30) {
      var t = e.memoizedProps, n = wn(t, e.stateNode), a = Xt !== null ? Xt.get(n) : void 0, l = qn(
        t.default,
        a !== void 0 ? t.share : t.exit
      );
      l !== "none" && (Ui(e, n, l, null, !1) ? a !== void 0 ? (l = e.stateNode, a.paired = l, l.paired = a, Xt.delete(n), Vi(e, t.onShare)) : Vi(e, t.onExit) : Tn(e.child, !1)), Xt !== null && jr(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Ur(e), e = e.sibling;
    else
      Xt !== null && jr(e);
  }
  function Lh(e) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var t = e.memoizedProps, n = wn(t, e.stateNode);
        t = qn(t.default, t.update), e.flags &= -5, t !== "none" && Ui(
          e,
          n,
          t,
          e.memoizedState = [],
          !1
        );
      } else
        (e.subtreeFlags & 33554432) !== 0 && Lh(e);
      e = e.sibling;
    }
  }
  function wr(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if (e.tag !== 22 || e.memoizedState === null) {
          if (e.tag === 30 && (e.flags & 18874368) !== 0) {
            var t = e.stateNode;
            t.paired !== null && (t.paired = null, Tn(e.child, !1));
          }
          wr(e);
        }
        e = e.sibling;
      }
  }
  function fu(e) {
    if (e.tag === 30)
      e.stateNode.paired = null, Tn(e.child, !1), wr(e);
    else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        fu(e), e = e.sibling;
    else wr(e);
  }
  function Gh(e) {
    for (e = e.child; e !== null; )
      e.tag === 30 ? Tn(e.child, !1) : (e.subtreeFlags & 33554432) !== 0 && Gh(e), e = e.sibling;
  }
  function qr(e, t, n, a, l, u, d) {
    for (var v = !1; t !== null; ) {
      if (t.tag === 5) {
        var _ = t.stateNode;
        if (u !== null && Nt < u.length) {
          var z = u[Nt], j = vo(_);
          (z.view || j.view) && (v = !0);
          var q;
          if (q = (e.flags & 4) === 0)
            if (j.clip) q = !0;
            else {
              q = z.rect;
              var A = j.rect;
              q = q.y !== A.y || q.x !== A.x || q.height !== A.height || q.width !== A.width;
            }
          q && (e.flags |= 4), j.abs ? j = !z.abs : (z = z.rect, j = j.rect, j = z.height !== j.height || z.width !== j.width), j && (e.flags |= 32);
        } else e.flags |= 32;
        (e.flags & 4) !== 0 && Vm(
          _,
          Nt === 0 ? n : n + "_" + Nt,
          l
        ), v && (e.flags & 4) !== 0 || (xn === null && (xn = []), xn.push(
          _,
          Nt === 0 ? a : a + "_" + Nt,
          t.memoizedProps
        )), Nt++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && d ? e.flags |= t.flags & 32 : qr(
        e,
        t.child,
        n,
        a,
        l,
        u,
        d
      ) && (v = !0));
      t = t.sibling;
    }
    return v;
  }
  function Qh(e, t) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var n = e.memoizedProps, a = e.stateNode, l = wn(n, a), u = qn(n.default, n.update), d;
        d = e.memoizedState, e.memoizedState = null, a = e;
        var v = e.child;
        Nt = 0, l = qr(
          a,
          v,
          l,
          l,
          u,
          d,
          !1
        ), (e.flags & 4) !== 0 && l && Vi(e, n.onUpdate);
      } else
        (e.subtreeFlags & 33554432) !== 0 && Qh(e);
      e = e.sibling;
    }
  }
  var ft = !1, Ie = !1, Mn = !1, Ir = !1, Kh = typeof WeakSet == "function" ? WeakSet : Set, dt = null, kn = !1, Il = !1, du = !1, Br = !1;
  function Wy(e, t, n) {
    if (e = e.containerInfo, oo = Pi, e = Wf(e), kc(e)) {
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
            var v = 0, _ = -1, z = -1, j = 0, q = 0, A = e, R = null;
            t: for (; ; ) {
              for (var V; A !== a || u !== 0 && A.nodeType !== 3 || (_ = v + u), A !== d || l !== 0 && A.nodeType !== 3 || (z = v + l), A.nodeType === 3 && (v += A.nodeValue.length), (V = A.firstChild) !== null; )
                R = A, A = V;
              for (; ; ) {
                if (A === e) break t;
                if (R === a && ++j === u && (_ = v), R === d && ++q === l && (z = v), (V = A.nextSibling) !== null) break;
                A = R, R = A.parentNode;
              }
              A = V;
            }
            a = _ === -1 || z === -1 ? null : { start: _, end: z };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (fo = { focusedElem: e, selectionRange: a }, Pi = !1, n = (n & 335544064) === n, dt = t, t = n ? 9270 : 1024; dt !== null; ) {
      if (e = dt, n && (a = e.deletions, a !== null))
        for (u = 0; u < a.length; u++)
          n && Ur(a[u]);
      if (e.alternate === null && (e.flags & 2) !== 0)
        n && Zh(e), hu(n);
      else {
        if (e.tag === 22) {
          if (a = e.alternate, e.memoizedState !== null) {
            a !== null && a.memoizedState === null && n && Ur(a), hu(n);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            n && Zh(e), hu(n);
            continue;
          }
        }
        a = e.child, (e.subtreeFlags & t) !== 0 && a !== null ? (a.return = e, dt = a) : (n && Lh(e), hu(n));
      }
    }
    Xt = null;
  }
  function hu(e) {
    for (; dt !== null; ) {
      var t = dt, n = e, a = t.alternate, l = t.flags;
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
            } catch (v) {
              He(t, t.return, v);
            }
          }
          break;
        case 3:
          if ((l & 1024) !== 0) {
            if (a = t.stateNode.containerInfo, n = a.nodeType, n === 9)
              bo(a);
            else if (n === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  bo(a);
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
          ), l = t.memoizedProps, l = qn(l.default, l.update), l !== "none" && Ui(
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
        a.return = t.return, dt = a;
        break;
      }
      dt = t.return;
    }
  }
  function $h(e, t, n) {
    var a = n.flags;
    switch (n.tag) {
      case 0:
      case 11:
      case 15:
        An(e, n), a & 4 && wl(5, n);
        break;
      case 1:
        if (An(e, n), a & 4)
          if (e = n.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (d) {
              He(n, n.return, d);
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
              He(
                n,
                n.return,
                d
              );
            }
          }
        a & 64 && qh(n), a & 512 && Sn(n, n.return);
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
            Ad(e, t);
          } catch (d) {
            He(n, n.return, d);
          }
        }
        break;
      case 27:
        t === null && a & 4 && Yh(n);
      case 26:
      case 5:
        An(e, n), t === null && a & 4 && zr(n), a & 512 && Sn(n, n.return);
        break;
      case 12:
        An(e, n);
        break;
      case 31:
        An(e, n), a & 4 && Ph(e, n);
        break;
      case 13:
        An(e, n), a & 4 && em(e, n), a & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (n = o0.bind(
          null,
          n
        ), L0(e, n))));
        break;
      case 22:
        if (a = n.memoizedState !== null || ft, !a) {
          var u = t !== null && t.memoizedState !== null || Ie;
          t = ft, l = Ie, ft = a, (Ie = u) && !l ? (a = 2, (n.subtreeFlags & 8772) !== 0 && (a |= 1), mn(
            e,
            n,
            a
          )) : An(e, n), ft = t, Ie = l;
        }
        break;
      case 30:
        An(e, n), a & 512 && Sn(n, n.return);
        break;
      case 7:
        a & 512 && Sn(n, n.return);
      default:
        An(e, n);
    }
  }
  function Hr(e, t) {
    for (e = e.child; e !== null; )
      Jh(e, t), e = e.sibling;
  }
  function Jh(e, t) {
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
        } catch (_) {
          He(e, e.return, _);
        }
        Yr(e, t);
        break;
      case 6:
        try {
          e.stateNode.nodeValue = t ? "" : e.memoizedProps, Ue = !0;
        } catch (_) {
          He(e, e.return, _);
        }
        break;
      case 18:
        try {
          var v = e.stateNode;
          t ? Zm(v, !0) : Zm(e.stateNode, !1);
        } catch (_) {
          He(e, e.return, _);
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
  function Yr(e, t) {
    if (e.subtreeFlags & 67108864)
      for (e = e.child; e !== null; ) {
        e: {
          var n = e, a = t;
          switch (n.tag) {
            case 4:
              Jh(n, a);
              break e;
            case 22:
              n.memoizedState === null && Yr(n, a);
              break e;
            default:
              Yr(n, a);
          }
        }
        e = e.sibling;
      }
  }
  function Fh(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, Fh(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && ps(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var $e = null, Ct = !1;
  function dn(e, t, n) {
    for (n = n.child; n !== null; )
      Wh(e, t, n), n = n.sibling;
  }
  function Wh(e, t, n) {
    if (Bt && typeof Bt.onCommitFiberUnmount == "function")
      try {
        Bt.onCommitFiberUnmount(ul, n);
      } catch {
      }
    switch (n.tag) {
      case 26:
        Ie || yt(n, t), dn(
          e,
          t,
          n
        ), n.memoizedState ? n.memoizedState.count-- : n.stateNode && !Ie && (n = n.stateNode, n.parentNode.removeChild(n));
        break;
      case 27:
        Ie || yt(n, t), ql(n);
        var a = $e, l = Ct;
        ka(n.type) && ($e = n.stateNode, Ct = !1), dn(
          e,
          t,
          n
        ), ng(
          n.stateNode,
          n.type,
          n.memoizedProps
        ), $e = a, Ct = l;
        break;
      case 5:
        Ie || yt(n, t), ql(n);
      case 6:
        if (n.tag === 6 && ql(n), a = $e, l = Ct, $e = null, dn(
          e,
          t,
          n
        ), $e = a, Ct = l, $e !== null)
          if (Ct)
            try {
              ($e.nodeType === 9 ? $e.body : $e.nodeName === "HTML" ? $e.ownerDocument.body : $e).removeChild(n.stateNode), Ue = !0;
            } catch (u) {
              He(
                n,
                t,
                u
              );
            }
          else
            try {
              $e.removeChild(n.stateNode), Ue = !0;
            } catch (u) {
              He(
                n,
                t,
                u
              );
            }
        break;
      case 18:
        $e !== null && (Ct ? (e = $e, Ym(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          n.stateNode
        ), el(e)) : Ym($e, n.stateNode));
        break;
      case 4:
        a = $e, l = Ct, $e = n.stateNode.containerInfo, Ct = !0, dn(
          e,
          t,
          n
        ), $e = a, Ct = l;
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
        Ie || (yt(n, t), a = n.stateNode, typeof a.componentWillUnmount == "function" && Ih(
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
        yt(n, t), dn(
          e,
          t,
          n
        );
        break;
      case 7:
        Ie || yt(n, t), dn(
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
  function Ph(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        el(e);
      } catch (n) {
        He(t, t.return, n);
      }
    }
  }
  function em(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        el(e);
      } catch (n) {
        He(t, t.return, n);
      }
  }
  function Py(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new Kh()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new Kh()), t;
      default:
        throw Error(r(435, e.tag));
    }
  }
  function mu(e, t) {
    var n = Py(e);
    t.forEach(function(a) {
      if (!n.has(a)) {
        n.add(a);
        var l = f0.bind(null, e, a);
        a.then(l, l);
      }
    });
  }
  function Tt(e, t, n) {
    var a = t.deletions;
    if (a !== null)
      for (var l = 0; l < a.length; l++) {
        var u = a[l], d = e, v = t, _ = v;
        e: for (; _ !== null; ) {
          switch (_.tag) {
            case 27:
              if (ka(_.type)) {
                $e = _.stateNode, Ct = !1;
                break e;
              }
              break;
            case 5:
              $e = _.stateNode, Ct = !1;
              break e;
            case 3:
            case 4:
              $e = _.stateNode.containerInfo, Ct = !0;
              break e;
          }
          _ = _.return;
        }
        if ($e === null) throw Error(r(160));
        Wh(d, v, u), $e = null, Ct = !1, d = u.alternate, d !== null && (d.return = null), u.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        tm(t, e, n), t = t.sibling;
  }
  var hn = null;
  function tm(e, t, n) {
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
        Tt(t, e, n), Mt(e), l & 4 && (pa(3, e, e.return), wl(3, e), pa(5, e, e.return));
        break;
      case 1:
        Tt(t, e, n), Mt(e), l & 512 && (Ie || a === null || yt(a, a.return)), l & 64 && ft && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? t : n.concat(t))));
        break;
      case 26:
        if (u = hn, Tt(t, e, n), Mt(e), l & 512 && (Ie || a === null || yt(a, a.return)), l & 4)
          if (l = a !== null ? a.memoizedState : null, n = e.memoizedState, a === null)
            if (n === null)
              if (e.stateNode === null)
                if (ft)
                  e.stateNode = Im(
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
                        a = l.getElementsByTagName("title")[0], (!a || a[ol] || a[ht] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = l.createElement(t), l.head.insertBefore(
                          a,
                          l.querySelector("head > title")
                        )), pt(a, t, n), a[ht] = e, rt(a), t = a;
                        break e;
                      case "link":
                        if (u = cg(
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
                        a = l.createElement(t), pt(a, t, n), l.head.appendChild(a);
                        break;
                      case "meta":
                        if (u = cg(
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
                        a = l.createElement(t), pt(a, t, n), l.head.appendChild(a);
                        break;
                      default:
                        throw Error(r(468, t));
                    }
                    a[ht] = e, rt(a), t = a;
                  }
                  e.stateNode = t;
                }
              else
                ft || Ao(u, e.type, e.stateNode);
            else
              e.stateNode = ug(
                u,
                n,
                e.memoizedProps
              );
          else
            l !== n ? (l === null ? (t = a.stateNode, t === null || Ie || t.parentNode.removeChild(t)) : l.count--, n === null ? ft || Ao(u, e.type, e.stateNode) : ug(u, n, e.memoizedProps)) : n === null && e.stateNode !== null && Nr(
              e,
              e.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        Tt(t, e, n), Mt(e), l & 512 && (Ie || a === null || yt(a, a.return)), a !== null && l & 4 && Nr(
          e,
          e.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (u = Mn, Mn = !1, Tt(t, e, n), Mn = u, Mt(e), l & 512 && (Ie || a === null || yt(a, a.return)), e.flags & 32) {
          t = e.stateNode;
          try {
            yi(t, ""), Ue = !0;
          } catch (j) {
            He(e, e.return, j);
          }
        }
        l & 4 && e.stateNode != null && (t = e.memoizedProps, Nr(
          e,
          t,
          a !== null ? a.memoizedProps : t
        )), l & 1024 && (Ir = !0);
        break;
      case 6:
        if (Tt(t, e, n), Mt(e), l & 4) {
          if (e.stateNode === null)
            throw Error(r(162));
          t = e.memoizedProps, n = e.stateNode;
          try {
            n.nodeValue = t, Ue = !0;
          } catch (j) {
            He(e, e.return, j);
          }
        }
        break;
      case 3:
        if (Ue = !1, zu = null, u = hn, hn = Ql(t.containerInfo), Tt(t, e, n), hn = u, Mt(e), l & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            el(t.containerInfo);
          } catch (j) {
            He(e, e.return, j);
          }
        Ir && (Ir = !1, nm(e)), Ue = !1;
        break;
      case 4:
        l = Mn, Mn = ft, a = xf(), u = hn, hn = Ql(
          e.stateNode.containerInfo
        ), Tt(t, e, n), Mt(e), hn = u, Ue && Il && (du = !0), Ue = a, Mn = l;
        break;
      case 12:
        Tt(t, e, n), Mt(e);
        break;
      case 31:
        Tt(t, e, n), Mt(e), l & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, mu(e, t)));
        break;
      case 13:
        Tt(t, e, n), Mt(e), e.child.flags & 8192 && e.memoizedState !== null != (a !== null && a.memoizedState !== null) && (yu = It()), l & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, mu(e, t)));
        break;
      case 22:
        u = e.memoizedState !== null, d = a !== null && a.memoizedState !== null;
        var v = ft, _ = Ie, z = Mn;
        ft = v || u, Mn = z || u, Ie = _ || d, Tt(t, e, n), Ie = _, Mn = z, ft = v, Mt(e), l & 8192 && (t = e.stateNode, t._visibility = u ? t._visibility & -2 : t._visibility | 1, !u || a === null || d || ft || Ie || (t = d || Ie, n = ft, a = Ie, ft = u || ft, Ie = t, ba(e, 2), ft = n, Ie = a), !u && Mn || Hr(e, u)), l & 4 && (t = e.updateQueue, t !== null && (n = t.retryQueue, n !== null && (t.retryQueue = null, mu(e, n))));
        break;
      case 19:
        Tt(t, e, n), Mt(e), l & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, mu(e, t)));
        break;
      case 30:
        l & 512 && (Ie || a === null || yt(a, a.return)), l = xf(), u = Il, d = (n & 335544064) === n, v = e.memoizedProps, Il = d && qn(
          v.default,
          v.update
        ) !== "none", Tt(t, e, n), Mt(e), d && a !== null && Ue && (e.flags |= 4), Il = u, Ue = l;
        break;
      case 21:
        break;
      case 7:
        l & 512 && (Ie || a === null || yt(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = e);
      default:
        Tt(t, e, n), Mt(e);
    }
  }
  function Mt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var n, a = e.return; a !== null; ) {
          if (Hh(a)) {
            n = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var l = e.return; l !== null; ) {
          if (Or(l)) {
            var u = l.stateNode;
            a === null ? a = [u] : a.push(u);
          }
          if (Er(l)) break;
          l = l.return;
        }
        var d = a;
        if (n == null) throw Error(r(160));
        switch (n.tag) {
          case 27:
            var v = n.stateNode, _ = Cr(e);
            cu(
              e,
              _,
              v,
              d
            );
            break;
          case 5:
            var z = n.stateNode;
            n.flags & 32 && (yi(z, ""), n.flags &= -33);
            var j = Cr(e);
            cu(
              e,
              j,
              z,
              d
            );
            break;
          case 3:
          case 4:
            var q = n.stateNode.containerInfo, A = Cr(e);
            Rr(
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
        He(e, e.return, R);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function nm(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        nm(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, Pi = !0, t.reset(), Pi = !1), e = e.sibling;
      }
  }
  function wi(e, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        am(t, e), t = t.sibling;
    else Qh(t);
  }
  function am(e, t) {
    var n = e.alternate;
    if (n === null) Dr(e, !1);
    else
      switch (e.tag) {
        case 3:
          if (Br = kn = !1, Vh(), wi(t, e), !kn && !du) {
            if (e = xn, e !== null)
              for (var a = 0; a < e.length; a += 3) {
                n = e[a];
                var l = e[a + 1];
                Xm(n, e[a + 2]), n = n.ownerDocument.documentElement, n !== null && n.animate(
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
            )), Br = !0;
          }
          xn = null;
          break;
        case 5:
          wi(t, e);
          break;
        case 4:
          a = kn, kn = !1, wi(t, e), kn && (du = !0), kn = a;
          break;
        case 22:
          e.memoizedState === null && (n.memoizedState !== null ? Dr(e, !1) : wi(t, e));
          break;
        case 30:
          a = kn, l = Vh(), kn = !1, wi(t, e), kn && (e.flags |= 4);
          var u = e.memoizedProps, d = e.stateNode;
          t = wn(u, d), d = wn(n.memoizedProps, d);
          var v = qn(u.default, u.update);
          v === "none" ? t = !1 : (u = n.memoizedState, n.memoizedState = null, n = e.child, Nt = 0, t = qr(
            e,
            n,
            t,
            d,
            v,
            u,
            !0
          ), Nt !== (u === null ? 0 : u.length) && (e.flags |= 32)), (e.flags & 4) !== 0 && t ? (Vi(
            e,
            e.memoizedProps.onUpdate
          ), xn = l) : l !== null && (l.push.apply(l, xn), xn = l), kn = (e.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          wi(t, e);
      }
  }
  function An(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        $h(e, t.alternate, t), t = t.sibling;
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
          yt(n, n.return);
          var l = n.stateNode;
          typeof l.componentWillUnmount == "function" && Ih(
            n,
            n.return,
            l
          ), ba(
            n,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && ng(
            n.stateNode,
            n.type,
            n.memoizedProps
          );
        case 5:
          yt(n, n.return), n.tag !== 5 && n.tag !== 27 || ql(n), ba(
            n,
            a
          );
          break;
        case 6:
          ql(n);
          break;
        case 26:
          yt(n, n.return), l = n.stateNode, n.memoizedState !== null || l === null || Ie || l.parentNode.removeChild(l), ba(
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
          yt(n, n.return), ba(
            n,
            a
          );
          break;
        case 7:
          yt(n, n.return);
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
      var a = t.alternate, l = e, u = t, d = u.flags, v = (n & 1) !== 0;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          mn(
            l,
            u,
            n
          ), wl(4, u);
          break;
        case 1:
          if (mn(
            l,
            u,
            n
          ), a = u, l = a.stateNode, typeof l.componentDidMount == "function")
            try {
              l.componentDidMount();
            } catch (j) {
              He(a, a.return, j);
            }
          if (a = u, l = a.updateQueue, l !== null) {
            var _ = a.stateNode;
            try {
              var z = l.shared.hiddenCallbacks;
              if (z !== null)
                for (l.shared.hiddenCallbacks = null, l = 0; l < z.length; l++)
                  kd(z[l], _);
            } catch (j) {
              He(a, a.return, j);
            }
          }
          v && d & 64 && qh(u), Sn(u, u.return);
          break;
        case 27:
          (n & 2) !== 0 && Yh(u);
        case 5:
          u.tag !== 5 && u.tag !== 27 || Bh(u), mn(
            l,
            u,
            n
          ), v && a === null && d & 4 && zr(u), Sn(u, u.return);
          break;
        case 6:
          Bh(u);
          break;
        case 26:
          _ = u.stateNode, u.memoizedState !== null || _ === null || ft || Ao(
            Ql(_.ownerDocument),
            u.type,
            _
          ), mn(
            l,
            u,
            n
          ), v && a === null && d & 4 && zr(u), Sn(u, u.return);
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
          ), v && d & 4 && Ph(l, u);
          break;
        case 13:
          mn(
            l,
            u,
            n
          ), v && d & 4 && em(l, u);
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
  function Zr(e, t) {
    var n = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && Tl(n));
  }
  function Vr(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Tl(e));
  }
  function ln(e, t, n, a) {
    var l = (n & 335544064) === n;
    if (t.subtreeFlags & (l ? 10262 : 10256))
      for (t = t.child; t !== null; )
        im(
          e,
          t,
          n,
          a
        ), t = t.sibling;
    else l && Gh(t);
  }
  function im(e, t, n, a) {
    var l = (n & 335544064) === n;
    l && t.alternate === null && t.return !== null && t.return.alternate !== null && fu(t);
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
        ), u & 2048 && wl(9, t);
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
        ), l && Br && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), u & 2048 && (u = null, t.alternate !== null && (u = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== u && (t.refCount++, u != null && Tl(u)));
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
            var d = t.memoizedProps, v = d.id, _ = d.onPostCommit;
            typeof _ == "function" && _(
              v,
              t.alternate === null ? "mount" : "update",
              u.passiveEffectDuration,
              -0
            );
          } catch (z) {
            He(t, t.return, z);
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
        d = t.stateNode, v = t.alternate, t.memoizedState !== null ? (l && v !== null && v.memoizedState === null && fu(v), d._visibility & 2 ? ln(
          e,
          t,
          n,
          a
        ) : Bl(
          e,
          t
        )) : (l && v !== null && v.memoizedState !== null && fu(t), d._visibility & 2 ? ln(
          e,
          t,
          n,
          a
        ) : (d._visibility |= 2, qi(
          e,
          t,
          n,
          a,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), u & 2048 && Zr(v, t);
        break;
      case 24:
        ln(
          e,
          t,
          n,
          a
        ), u & 2048 && Vr(t.alternate, t);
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
  function qi(e, t, n, a, l) {
    for (l = l && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var u = e, d = t, v = n, _ = a, z = d.flags;
      switch (d.tag) {
        case 0:
        case 11:
        case 15:
          qi(
            u,
            d,
            v,
            _,
            l
          ), wl(8, d);
          break;
        case 23:
          break;
        case 22:
          var j = d.stateNode;
          d.memoizedState !== null ? j._visibility & 2 ? qi(
            u,
            d,
            v,
            _,
            l
          ) : Bl(
            u,
            d
          ) : (j._visibility |= 2, qi(
            u,
            d,
            v,
            _,
            l
          )), l && z & 2048 && Zr(
            d.alternate,
            d
          );
          break;
        case 24:
          qi(
            u,
            d,
            v,
            _,
            l
          ), l && z & 2048 && Vr(d.alternate, d);
          break;
        default:
          qi(
            u,
            d,
            v,
            _,
            l
          );
      }
      t = t.sibling;
    }
  }
  function Bl(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var n = e, a = t, l = a.flags;
        switch (a.tag) {
          case 22:
            Bl(n, a), l & 2048 && Zr(
              a.alternate,
              a
            );
            break;
          case 24:
            Bl(n, a), l & 2048 && Vr(a.alternate, a);
            break;
          default:
            Bl(n, a);
        }
        t = t.sibling;
      }
  }
  var Pa = 8192;
  function ei(e, t, n) {
    if (e.subtreeFlags & Pa)
      for (e = e.child; e !== null; )
        lm(
          e,
          t,
          n
        ), e = e.sibling;
  }
  function lm(e, t, n) {
    switch (e.tag) {
      case 26:
        ei(
          e,
          t,
          n
        ), e.flags & Pa && (e.memoizedState !== null ? lp(
          n,
          hn,
          e.memoizedState,
          e.memoizedProps
        ) : (e = e.stateNode, (t & 335544128) === t && dg(n, e)));
        break;
      case 5:
        ei(
          e,
          t,
          n
        ), e.flags & Pa && (e = e.stateNode, (t & 335544128) === t && dg(n, e));
        break;
      case 3:
      case 4:
        var a = hn;
        hn = Ql(e.stateNode.containerInfo), ei(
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
  function sm(e) {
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
          dt = a, cm(
            a,
            e
          );
        }
      sm(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        um(e), e = e.sibling;
  }
  function um(e) {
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
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, gu(e)) : Hl(e);
        break;
      default:
        Hl(e);
    }
  }
  function gu(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var n = 0; n < t.length; n++) {
          var a = t[n];
          dt = a, cm(
            a,
            e
          );
        }
      sm(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          pa(8, t, t.return), gu(t);
          break;
        case 22:
          n = t.stateNode, n._visibility & 2 && (n._visibility &= -3, gu(t));
          break;
        default:
          gu(t);
      }
      e = e.sibling;
    }
  }
  function cm(e, t) {
    for (; dt !== null; ) {
      var n = dt;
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
          Tl(n.memoizedState.cache);
      }
      if (a = n.child, a !== null) a.return = n, dt = a;
      else
        e: for (n = e; dt !== null; ) {
          a = dt;
          var l = a.sibling, u = a.return;
          if (Fh(a), a === n) {
            dt = null;
            break e;
          }
          if (l !== null) {
            l.return = u, dt = l;
            break e;
          }
          dt = u;
        }
    }
  }
  var e0 = {
    getCacheForType: function(e) {
      var t = mt(nt), n = t.data.get(e);
      return n === void 0 && (n = e(), t.data.set(e, n)), n;
    },
    cacheSignal: function() {
      return mt(nt).controller.signal;
    }
  }, t0 = typeof WeakMap == "function" ? WeakMap : Map, we = 0, Xe = null, xe = null, Ee = 0, Be = 0, Lt = null, _a = !1, Ii = !1, Xr = !1, Gn = 0, Pe = 0, Sa = 0, ti = 0, vu = 0, Gt = 0, Bi = 0, Yl = null, Rt = null, Lr = !1, yu = 0, rm = 0, pu = 1 / 0, bu = null, xa = null, Fe = 0, gn = null, ni = null, En = 0, Gr = 0, Qr = null, om = null, Hi = null, Yi = null, Zi = null, Zl = 0, _u = null;
  function Qt() {
    return (we & 2) !== 0 && Ee !== 0 ? Ee & -Ee : ee.T !== null ? ao() : hf();
  }
  function fm() {
    if (Gt === 0)
      if ((Ee & 536870912) === 0 || _e) {
        var e = ms;
        ms <<= 1, (ms & 3932160) === 0 && (ms = 262144), Gt = e;
      } else Gt = 536870912;
    return e = gt.current, e !== null && (e.flags |= 32), Gt;
  }
  function Vi(e, t) {
    if (t != null) {
      var n = e.stateNode, a = n.ref;
      a === null && (a = n.ref = Lm(
        wn(e.memoizedProps, n)
      )), Yi === null && (Yi = []), Yi.push(t.bind(null, a));
    }
  }
  function Dt(e, t, n) {
    (e === Xe && (Be === 2 || Be === 9) || e.cancelPendingCommit !== null) && (Xi(e, 0), Ta(
      e,
      Ee,
      Gt,
      !1
    )), rl(e, n), ((we & 2) === 0 || e !== Xe) && (e === Xe && ((we & 2) === 0 && (ti |= n), Pe === 4 && Ta(
      e,
      Ee,
      Gt,
      !1
    )), On(e));
  }
  function dm(e, t, n) {
    if ((we & 6) !== 0) throw Error(r(327));
    var a = !n && (t & 127) === 0 && (t & e.expiredLanes) === 0 || cl(e, t), l = a ? i0(e, t) : $r(e, t, !0), u = a;
    do {
      if (l === 0) {
        Ii && !a && Ta(e, t, 0, !1);
        break;
      } else {
        if (n = e.current.alternate, u && !n0(n)) {
          l = $r(e, t, !1), u = !1;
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
              var v = e;
              l = Yl;
              var _ = v.current.memoizedState.isDehydrated;
              if (_ && (Xi(v, d).flags |= 256), d = $r(
                v,
                d,
                !1
              ), d !== 2 && d !== 6) {
                if (Xr && !_) {
                  v.errorRecoveryDisabledLanes |= u, ti |= u, l = 4;
                  break e;
                }
                u = Rt, Rt = l, u !== null && (Rt === null ? Rt = u : Rt.push.apply(
                  Rt,
                  u
                ));
              }
              l = d;
            }
            if (u = !1, l !== 2) continue;
          }
        }
        if (l === 1) {
          Xi(e, 0), Ta(e, t, 0, !0);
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
              Rt = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(r(329));
          }
          if ((t & 62914560) === t && (l = yu + 300 - It(), 10 < l)) {
            if (Ta(
              a,
              t,
              Gt,
              !_a
            ), vs(a, 0, !0) !== 0) break e;
            En = t, a.timeoutHandle = go(
              hm.bind(
                null,
                a,
                n,
                Rt,
                bu,
                Lr,
                t,
                Gt,
                ti,
                Bi,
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
          hm(
            a,
            n,
            Rt,
            bu,
            Lr,
            t,
            Gt,
            ti,
            Bi,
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
  function hm(e, t, n, a, l, u, d, v, _, z, j, q, A, R) {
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
    }, Xt = null, lm(
      t,
      u,
      q
    ), P && (V = q, P = e.containerInfo, P = (P.nodeType === 9 ? P : P.ownerDocument).__reactViewTransition, P != null && (V.count++, V.waitingForViewTransition = !0, V = Jl.bind(V), P.finished.then(V, V))), V = (u & 62914560) === u ? yu - It() : (u & 4194048) === u ? rm - It() : 0, V = sp(
      q,
      V
    ), V !== null)) {
      En = u, e.cancelPendingCommit = V(
        Sm.bind(
          null,
          e,
          t,
          u,
          n,
          a,
          l,
          d,
          v,
          _,
          z,
          j,
          q,
          null,
          A,
          R
        )
      ), Ta(e, u, d, !z);
      return;
    }
    Sm(
      e,
      t,
      u,
      n,
      a,
      l,
      d,
      v,
      _,
      z,
      j,
      q
    );
  }
  function n0(e) {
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
    t = cf(e, t), t &= ~vu, t &= ~ti, e.suspendedLanes |= t, e.pingedLanes &= ~t, a && (e.warmLanes |= t), a = e.expirationTimes;
    for (var l = t; 0 < l; ) {
      var u = 31 - Ht(l), d = 1 << u;
      a[u] = -1, l &= ~d;
    }
    n !== 0 && of(e, n, t);
  }
  function Su() {
    return (we & 6) === 0 ? (Vl(0), !1) : !0;
  }
  function Kr() {
    if (xe !== null) {
      if (Be === 0)
        var e = xe.return;
      else
        e = xe, Hn = Va = null, nr(e), Ni = null, Al = 0, e = xe;
      for (; e !== null; )
        wh(e.alternate, e), e = e.return;
      xe = null;
    }
  }
  function Xi(e, t) {
    var n = e.timeoutHandle;
    return n !== -1 && (e.timeoutHandle = -1, A0(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), En = 0, Kr(), Xe = e, xe = n = In(e.current, null), Ee = t, Be = 0, Lt = null, _a = !1, Ii = cl(e, t), Xr = !1, Bi = Gt = vu = ti = Sa = Pe = 0, Rt = Yl = null, Lr = !1, Gn = cf(e, t), zs(), n;
  }
  function mm(e, t) {
    me = null, ee.H = eu, t === zi || t === Hs ? (t = Sd(), Be = 3) : t === Vc ? (t = Sd(), Be = 4) : Be = t === yr ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, Lt = t, xe === null && (Pe = 1, tu(
      e,
      en(t, e.current)
    ));
  }
  function gm() {
    var e = gt.current;
    return e === null ? !0 : (Ee & 4194048) === Ee ? _t === null : (Ee & 62914560) === Ee || (Ee & 536870912) !== 0 ? e === _t : !1;
  }
  function vm() {
    var e = ee.H;
    return ee.H = eu, e === null ? eu : e;
  }
  function ym() {
    var e = ee.A;
    return ee.A = e0, e;
  }
  function xu() {
    Pe = 4, _a || (Ee & 4194048) !== Ee && gt.current !== null || (Ii = !0), (Sa & 134217727) === 0 && (ti & 134217727) === 0 || Xe === null || Ta(
      Xe,
      Ee,
      Gt,
      !1
    );
  }
  function $r(e, t, n) {
    var a = we;
    we |= 2;
    var l = vm(), u = ym();
    (Xe !== e || Ee !== t) && (bu = null, Xi(e, t)), t = !1;
    var d = Pe;
    e: do
      try {
        if (Be !== 0 && xe !== null) {
          var v = xe, _ = Lt;
          switch (Be) {
            case 8:
              Kr(), d = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              gt.current === null && (t = !0);
              var z = Be;
              if (Be = 0, Lt = null, Li(e, v, _, z), n && Ii) {
                d = 0;
                break e;
              }
              break;
            default:
              z = Be, Be = 0, Lt = null, Li(e, v, _, z);
          }
        }
        a0(), d = Pe;
        break;
      } catch (j) {
        mm(e, j);
      }
    while (!0);
    return t && e.shellSuspendCounter++, Hn = Va = null, we = a, ee.H = l, ee.A = u, xe === null && (Xe = null, Ee = 0, zs()), d;
  }
  function a0() {
    for (; xe !== null; ) pm(xe);
  }
  function i0(e, t) {
    var n = we;
    we |= 2;
    var a = vm(), l = ym();
    Xe !== e || Ee !== t ? (bu = null, pu = It() + 500, Xi(e, t)) : Ii = cl(
      e,
      t
    );
    e: do
      try {
        if (Be !== 0 && xe !== null) {
          t = xe;
          var u = Lt;
          t: switch (Be) {
            case 1:
              Be = 0, Lt = null, Li(e, t, u, 1);
              break;
            case 2:
            case 9:
              if (bd(u)) {
                Be = 0, Lt = null, bm(t);
                break;
              }
              t = function() {
                Be !== 2 && Be !== 9 || Xe !== e || (Be = 7), On(e);
              }, u.then(t, t);
              break e;
            case 3:
              Be = 7;
              break e;
            case 4:
              Be = 5;
              break e;
            case 7:
              bd(u) ? (Be = 0, Lt = null, bm(t)) : (Be = 0, Lt = null, Li(e, t, u, 7));
              break;
            case 5:
              var d = null;
              switch (xe.tag) {
                case 26:
                  d = xe.memoizedState;
                case 5:
                case 27:
                  var v = xe;
                  if (d ? og(d) : v.stateNode.complete) {
                    Be = 0, Lt = null;
                    var _ = v.sibling;
                    if (_ !== null) xe = _;
                    else {
                      var z = v.return;
                      z !== null ? (xe = z, Tu(z)) : xe = null;
                    }
                    break t;
                  }
              }
              Be = 0, Lt = null, Li(e, t, u, 5);
              break;
            case 6:
              Be = 0, Lt = null, Li(e, t, u, 6);
              break;
            case 8:
              Kr(), Pe = 6;
              break e;
            default:
              throw Error(r(462));
          }
        }
        l0();
        break;
      } catch (j) {
        mm(e, j);
      }
    while (!0);
    return Hn = Va = null, ee.H = a, ee.A = l, we = n, xe !== null ? 0 : (Xe = null, Ee = 0, zs(), Pe);
  }
  function l0() {
    for (; xe !== null && !xv(); )
      pm(xe);
  }
  function pm(e) {
    var t = jh(e.alternate, e, Gn);
    e.memoizedProps = e.pendingProps, t === null ? Tu(e) : xe = t;
  }
  function bm(e) {
    var t = e, n = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = Eh(
          n,
          t,
          t.pendingProps,
          t.type,
          void 0,
          Ee
        );
        break;
      case 11:
        t = Eh(
          n,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          Ee
        );
        break;
      case 5:
        nr(t);
        var a = t;
        a === ot && (_e ? (Us(a), a.tag === 5 && a.stateNode != null && (Le = a.stateNode)) : (Us(a), _e = !0));
      default:
        wh(n, t), t = xe = cd(t, Gn), t = jh(n, t, Gn);
    }
    e.memoizedProps = e.pendingProps, t === null ? Tu(e) : xe = t;
  }
  function Li(e, t, n, a) {
    Hn = Va = null, nr(t), Ni = null, Al = 0;
    var l = t.return;
    try {
      if (Gy(
        e,
        l,
        t,
        n,
        Ee
      )) {
        Pe = 1, tu(
          e,
          en(n, e.current)
        ), xe = null;
        return;
      }
    } catch (u) {
      if (l !== null) throw xe = l, u;
      Pe = 1, tu(
        e,
        en(n, e.current)
      ), xe = null;
      return;
    }
    t.flags & 32768 ? (_e || a === 1 ? e = !0 : Ii || (Ee & 536870912) !== 0 ? e = !1 : (_a = e = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = gt.current, a !== null && a.tag === 13 && (a.flags |= 16384))), _m(t, e)) : Tu(t);
  }
  function Tu(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        _m(
          t,
          _a
        );
        return;
      }
      e = t.return;
      var n = Jy(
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
  function _m(e, t) {
    do {
      var n = Fy(e.alternate, e);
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
  function Sm(e, t, n, a, l, u, d, v, _, z, j, q) {
    e.cancelPendingCommit = null;
    do
      Mu();
    while (Fe !== 0);
    if ((we & 6) !== 0) throw Error(r(327));
    if (t !== null) {
      if (t === e.current) throw Error(r(177));
      e === Xe && (xe = Xe = null, Ee = 0), ni = t, gn = e, En = n, Qr = l, om = a, s0(
        e,
        t,
        n,
        d,
        v,
        _,
        q
      );
    }
  }
  function s0(e, t, n, a, l, u, d) {
    var v = t.lanes | t.childLanes;
    if (Gr = v, v |= Nc, Rv(
      e,
      n,
      v,
      a,
      l,
      u
    ), Yi = null, (n & 335544064) === n ? (Zi = jy(e), a = 10262) : (Zi = null, a = 10256), (t.subtreeFlags & a) !== 0 || (t.flags & a) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, d0(ds, function() {
      return Pr(), null;
    })) : (e.callbackNode = null, e.callbackPriority = 0), ru = !1, a = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || a) {
      a = ee.T, ee.T = null, l = ce.p, ce.p = 2, u = we, we |= 4;
      try {
        Wy(e, t, n);
      } finally {
        we = u, ce.p = l, ee.T = a;
      }
    }
    Fe = 1, ru ? Hi = R0(
      d,
      e.containerInfo,
      Zi,
      Jr,
      Fr,
      c0,
      Wr,
      Pr,
      u0
    ) : (Jr(), Fr(), Wr());
  }
  function u0(e) {
    if (Fe !== 0) {
      var t = gn.onRecoverableError;
      t(e, { componentStack: null });
    }
  }
  function c0() {
    Fe === 3 && (Fe = 0, am(ni, gn), Fe = 4);
  }
  function Jr() {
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
          Il = du = !1, tm(t, e, n), n = fo;
          var d = Wf(e.containerInfo), v = n.focusedElem, _ = n.selectionRange;
          if (d !== v && v && v.ownerDocument && Ff(
            v.ownerDocument.documentElement,
            v
          )) {
            if (_ !== null && kc(v)) {
              var z = _.start, j = _.end;
              if (j === void 0 && (j = z), "selectionStart" in v)
                v.selectionStart = z, v.selectionEnd = Math.min(
                  j,
                  v.value.length
                );
              else {
                var q = v.ownerDocument || document, A = q && q.defaultView || window;
                if (A.getSelection) {
                  var R = A.getSelection(), V = v.textContent.length, P = Math.min(_.start, V), ge = _.end === void 0 ? P : Math.min(_.end, V);
                  !R.extend && P > ge && (d = ge, ge = P, P = d);
                  var O = Jf(
                    v,
                    P
                  ), M = Jf(
                    v,
                    ge
                  );
                  if (O && M && (R.rangeCount !== 1 || R.anchorNode !== O.node || R.anchorOffset !== O.offset || R.focusNode !== M.node || R.focusOffset !== M.offset)) {
                    var C = q.createRange();
                    C.setStart(O.node, O.offset), R.removeAllRanges(), P > ge ? (R.addRange(C), R.extend(M.node, M.offset)) : (C.setEnd(M.node, M.offset), R.addRange(C));
                  }
                }
              }
            }
            for (q = [], R = v; R = R.parentNode; )
              R.nodeType === 1 && q.push({
                element: R,
                left: R.scrollLeft,
                top: R.scrollTop
              });
            for (typeof v.focus == "function" && v.focus(), v = 0; v < q.length; v++) {
              var w = q[v];
              w.element.scrollLeft = w.left, w.element.scrollTop = w.top;
            }
          }
          Pi = !!oo, fo = oo = null;
        } finally {
          we = u, ce.p = l, ee.T = a;
        }
      }
      e.current = t, Fe = 2;
    }
  }
  function Fr() {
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
          $h(e, t.alternate, t);
        } finally {
          we = l, ce.p = a, ee.T = n;
        }
      }
      Fe = 3;
    }
  }
  function Wr() {
    if (Fe === 4 || Fe === 3) {
      Fe = 0;
      var e = Hi;
      Hi = null, Tv();
      var t = gn, n = ni, a = En, l = om, u = (a & 335544064) === a ? 10262 : 10256;
      if ((n.subtreeFlags & u) !== 0 || (n.flags & u) !== 0 ? Fe = 5 : (Fe = 0, ni = gn = null, xm(t, t.pendingLanes)), u = t.pendingLanes, u === 0 && (xa = null), uc(a), n = n.stateNode, Bt && typeof Bt.onCommitFiberRoot == "function")
        try {
          Bt.onCommitFiberRoot(
            ul,
            n,
            void 0,
            (n.current.flags & 128) === 128
          );
        } catch {
        }
      if (l !== null) {
        n = ee.T, u = ce.p, ce.p = 2, ee.T = null;
        try {
          for (var d = t.onRecoverableError, v = 0; v < l.length; v++) {
            var _ = l[v];
            d(_.value, {
              componentStack: _.stack
            });
          }
        } finally {
          ee.T = n, ce.p = u;
        }
      }
      if (l = Yi, d = Zi, Zi = null, l !== null && (Yi = null, d === null && (d = []), e !== null))
        for (_ = 0; _ < l.length; _++)
          n = (0, l[_])(
            d
          ), n !== void 0 && e.finished.finally(n);
      (En & 3) !== 0 && Mu(), On(t), u = t.pendingLanes, (a & 261930) !== 0 && (u & 42) !== 0 ? t === _u ? Zl++ : (Zl = 0, _u = t) : (Zl = 0, _u = null), Vl(0);
    }
  }
  function xm(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, Tl(t)));
  }
  function Mu() {
    return Hi !== null && (Hi.skipTransition(), Hi = null), Jr(), Fr(), Wr(), Pr();
  }
  function Pr() {
    if (Fe !== 5) return !1;
    var e = gn, t = Gr;
    Gr = 0;
    var n = uc(En), a = ee.T, l = ce.p;
    try {
      ce.p = 32 > n ? 32 : n, ee.T = null, n = Qr, Qr = null;
      var u = gn, d = En;
      if (Fe = 0, ni = gn = null, En = 0, (we & 6) !== 0) throw Error(r(331));
      var v = we;
      if (we |= 4, um(u.current), im(
        u,
        u.current,
        d,
        n
      ), we = v, Vl(0, !1), Bt && typeof Bt.onPostCommitFiberRoot == "function")
        try {
          Bt.onPostCommitFiberRoot(ul, u);
        } catch {
        }
      return !0;
    } finally {
      ce.p = l, ee.T = a, xm(e, t);
    }
  }
  function Tm(e, t, n) {
    t = en(n, t), t = vr(e.stateNode, t, 2), e = ma(e, t, 2), e !== null && (rl(e, 2), On(e));
  }
  function He(e, t, n) {
    if (e.tag === 3)
      Tm(e, e, n);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          Tm(
            t,
            e,
            n
          );
          break;
        } else if (t.tag === 1) {
          var a = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (xa === null || !xa.has(a))) {
            e = en(n, e), n = bh(2), a = ma(t, n, 2), a !== null && (_h(
              n,
              a,
              t,
              e
            ), rl(a, 2), On(a));
            break;
          }
        }
        t = t.return;
      }
  }
  function eo(e, t, n) {
    var a = e.pingCache;
    if (a === null) {
      a = e.pingCache = new t0();
      var l = /* @__PURE__ */ new Set();
      a.set(t, l);
    } else
      l = a.get(t), l === void 0 && (l = /* @__PURE__ */ new Set(), a.set(t, l));
    l.has(n) || (Xr = !0, l.add(n), e = r0.bind(null, e, t, n), t.then(e, e));
  }
  function r0(e, t, n) {
    var a = e.pingCache;
    a !== null && a.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, Xe === e && (Ee & n) === n && ((Pe === 4 || Pe === 3 && (Ee & 62914560) === Ee && 300 > It() - yu) && (we & 2) === 0 ? Xi(e, 0) : vu |= n, Bi === Ee && (Bi = 0)), On(e);
  }
  function Mm(e, t) {
    t === 0 && (t = rf()), e = Ha(e, t), e !== null && (rl(e, t), On(e));
  }
  function o0(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), Mm(e, n);
  }
  function f0(e, t) {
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
    a !== null && a.delete(t), Mm(e, n);
  }
  function d0(e, t) {
    return ac(e, t);
  }
  var Gi = null, Qi = null, to = !1, ku = !1, no = !1, Ma = 0;
  function On(e) {
    e !== Qi && e.next === null && (Qi === null ? Gi = Qi = e : Qi = Qi.next = e), ku = !0, to || (to = !0, m0());
  }
  function Vl(e, t) {
    if (!no && ku) {
      no = !0;
      do
        for (var n = !1, a = Gi; a !== null; ) {
          if (e !== 0) {
            var l = a.pendingLanes;
            if (l === 0) var u = 0;
            else {
              var d = a.suspendedLanes, v = a.pingedLanes;
              u = (1 << 31 - Ht(42 | e) + 1) - 1, u &= l & ~(d & ~v), u = u & 201326741 ? u & 201326741 | 1 : u ? u | 2 : 0;
            }
            u !== 0 && (n = !0, Om(a, u));
          } else
            u = Ee, u = vs(
              a,
              a === Xe ? u : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (u & 3) === 0 || cl(a, u) || (n = !0, Om(a, u));
          a = a.next;
        }
      while (n);
      no = !1;
    }
  }
  function h0() {
    km();
  }
  function km() {
    ku = to = !1;
    var e = 0;
    Ma !== 0 && k0() && (e = Ma);
    for (var t = It(), n = null, a = Gi; a !== null; ) {
      var l = a.next, u = Am(a, t);
      u === 0 ? (a.next = null, n === null ? Gi = l : n.next = l, l === null && (Qi = n)) : (n = a, (e !== 0 || (u & 3) !== 0) && (ku = !0)), a = l;
    }
    Fe !== 0 && Fe !== 5 || Vl(e), Ma !== 0 && (Ma = 0);
  }
  function Am(e, t) {
    for (var n = e.suspendedLanes, a = e.pingedLanes, l = e.expirationTimes, u = e.pendingLanes & -62914561; 0 < u; ) {
      var d = 31 - Ht(u), v = 1 << d, _ = l[d];
      _ === -1 ? ((v & n) === 0 || (v & a) !== 0) && (l[d] = Cv(v, t)) : _ <= t && (e.expiredLanes |= v), u &= ~v;
    }
    if (t = Xe, n = Ee, n = vs(
      e,
      e === t ? n : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a = e.callbackNode, n === 0 || e === t && (Be === 2 || Be === 9) || e.cancelPendingCommit !== null)
      return a !== null && a !== null && ic(a), e.callbackNode = null, e.callbackPriority = 0;
    if ((n & 3) === 0 || cl(e, n)) {
      if (t = n & -n, t === e.callbackPriority) return t;
      switch (a !== null && ic(a), uc(n)) {
        case 2:
        case 8:
          n = sf;
          break;
        case 32:
          n = ds;
          break;
        case 268435456:
          n = uf;
          break;
        default:
          n = ds;
      }
      return a = Em.bind(null, e), n = ac(n, a), e.callbackPriority = t, e.callbackNode = n, t;
    }
    return a !== null && a !== null && ic(a), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function Em(e, t) {
    if (Fe !== 0 && Fe !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var n = e.callbackNode;
    if (Mu() && e.callbackNode !== n)
      return null;
    var a = Ee;
    return a = vs(
      e,
      e === Xe ? a : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a === 0 ? null : (dm(e, a, t), Am(e, It()), e.callbackNode != null && e.callbackNode === n ? Em.bind(null, e) : null);
  }
  function Om(e, t) {
    if (Mu()) return null;
    dm(e, t, !0);
  }
  function m0() {
    E0(function() {
      (we & 6) !== 0 ? ac(
        lf,
        h0
      ) : km();
    });
  }
  function ao() {
    if (Ma === 0) {
      var e = Ga;
      e === 0 && (e = hs, hs <<= 1, (hs & 261888) === 0 && (hs = 256)), Ma = e;
    }
    return Ma;
  }
  function zm(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : Ss(e);
  }
  function g0(e, t, n, a, l) {
    if (t === "submit" && n && n.stateNode === l) {
      var u = zm(
        (l[Ot] || null).action
      ), d = a.submitter;
      d && (t = (t = d[Ot] || null) ? zm(t.formAction) : d.getAttribute("formAction"), t !== null && (u = t, d = null));
      var v = new ks(
        "action",
        "action",
        null,
        a,
        l
      );
      e.push({
        event: v,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (Ma !== 0) {
                  var _ = new FormData(l, d);
                  fr(
                    n,
                    {
                      pending: !0,
                      data: _,
                      method: l.method,
                      action: u
                    },
                    null,
                    _
                  );
                }
              } else
                typeof u == "function" && (v.preventDefault(), _ = new FormData(l, d), fr(
                  n,
                  {
                    pending: !0,
                    data: _,
                    method: l.method,
                    action: u
                  },
                  u,
                  _
                ));
            },
            currentTarget: l
          }
        ]
      });
    }
  }
  for (var io = 0; io < zc.length; io++) {
    var lo = zc[io], v0 = lo.toLowerCase(), y0 = lo[0].toUpperCase() + lo.slice(1);
    fn(
      v0,
      "on" + y0
    );
  }
  fn(td, "onAnimationEnd"), fn(nd, "onAnimationIteration"), fn(ad, "onAnimationStart"), fn("dblclick", "onDoubleClick"), fn("focusin", "onFocus"), fn("focusout", "onBlur"), fn(Ay, "onTransitionRun"), fn(Ey, "onTransitionStart"), fn(Oy, "onTransitionCancel"), fn(id, "onTransitionEnd"), gi("onMouseEnter", ["mouseout", "mouseover"]), gi("onMouseLeave", ["mouseout", "mouseover"]), gi("onPointerEnter", ["pointerout", "pointerover"]), gi("onPointerLeave", ["pointerout", "pointerover"]), qa(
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
  var Xl = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), p0 = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Xl)
  );
  function Nm(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var a = e[n], l = a.event;
      a = a.listeners;
      e: {
        var u = void 0;
        if (t)
          for (var d = a.length - 1; 0 <= d; d--) {
            var v = a[d], _ = v.instance, z = v.currentTarget;
            if (v = v.listener, _ !== u && l.isPropagationStopped())
              break e;
            u = v, l.currentTarget = z;
            try {
              u(l);
            } catch (j) {
              Os(j);
            }
            l.currentTarget = null, u = _;
          }
        else
          for (d = 0; d < a.length; d++) {
            if (v = a[d], _ = v.instance, z = v.currentTarget, v = v.listener, _ !== u && l.isPropagationStopped())
              break e;
            u = v, l.currentTarget = z;
            try {
              u(l);
            } catch (j) {
              Os(j);
            }
            l.currentTarget = null, u = _;
          }
      }
    }
  }
  function Te(e, t) {
    var n = t[gf];
    n === void 0 && (n = t[gf] = /* @__PURE__ */ new Set());
    var a = e + "__bubble";
    n.has(a) || (Cm(t, e, 2, !1), n.add(a));
  }
  function so(e, t, n) {
    var a = 0;
    t && (a |= 4), Cm(
      n,
      e,
      a,
      t
    );
  }
  var Au = "_reactListening" + Math.random().toString(36).slice(2);
  function uo(e) {
    if (!e[Au]) {
      e[Au] = !0, pf.forEach(function(n) {
        n !== "selectionchange" && (p0.has(n) || so(n, !1, e), so(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Au] || (t[Au] = !0, so("selectionchange", !1, t));
    }
  }
  function Cm(e, t, n, a) {
    switch (_g(t)) {
      case 2:
        var l = op;
        break;
      case 8:
        l = fp;
        break;
      default:
        l = Oo;
    }
    n = l.bind(
      null,
      t,
      n,
      e
    ), l = void 0, !gc || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (l = !0), a ? l !== void 0 ? e.addEventListener(t, n, {
      capture: !0,
      passive: l
    }) : e.addEventListener(t, n, !0) : l !== void 0 ? e.addEventListener(t, n, {
      passive: l
    }) : e.addEventListener(t, n, !1);
  }
  function co(e, t, n, a, l) {
    var u = a;
    if ((t & 1) === 0 && (t & 2) === 0 && a !== null)
      e: for (; ; ) {
        if (a === null) return;
        var d = a.tag;
        if (d === 3 || d === 4) {
          var v = a.stateNode.containerInfo;
          if (v === l) break;
          if (d === 4)
            for (d = a.return; d !== null; ) {
              var _ = d.tag;
              if ((_ === 3 || _ === 4) && d.stateNode.containerInfo === l)
                return;
              d = d.return;
            }
          for (; v !== null; ) {
            if (d = wa(v), d === null) return;
            if (_ = d.tag, _ === 5 || _ === 6 || _ === 26 || _ === 27) {
              a = u = d;
              continue e;
            }
            v = v.parentNode;
          }
        }
        a = a.return;
      }
    Cf(function() {
      var z = u, j = hc(n), q = [];
      e: {
        var A = ld.get(e);
        if (A !== void 0) {
          var R = ks, V = e;
          switch (e) {
            case "keypress":
              if (Ts(n) === 0) break e;
            case "keydown":
            case "keyup":
              R = ny;
              break;
            case "focusin":
              V = "focus", R = bc;
              break;
            case "focusout":
              V = "blur", R = bc;
              break;
            case "beforeblur":
            case "afterblur":
              R = bc;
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
              R = jf;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              R = Xv;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              R = uy;
              break;
            case td:
            case nd:
            case ad:
              R = Qv;
              break;
            case id:
              R = ry;
              break;
            case "scroll":
            case "scrollend":
              R = Zv;
              break;
            case "wheel":
              R = fy;
              break;
            case "copy":
            case "cut":
            case "paste":
              R = $v;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              R = wf;
              break;
            case "submit":
              R = ly;
              break;
            case "toggle":
            case "beforetoggle":
              R = hy;
          }
          var P = (t & 4) !== 0, ge = !P && (e === "scroll" || e === "scrollend"), O = P ? A !== null ? A + "Capture" : null : A;
          P = [];
          for (var M = z, C; M !== null; ) {
            var w = M;
            if (C = w.stateNode, w = w.tag, w !== 5 && w !== 26 && w !== 27 || C === null || O === null || (w = dl(M, O), w != null && P.push(
              Ll(M, w, C)
            )), ge) break;
            M = M.return;
          }
          0 < P.length && (A = new R(
            A,
            V,
            null,
            n,
            j
          ), q.push({ event: A, listeners: P }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (R = e === "mouseover" || e === "pointerover", A = e === "mouseout" || e === "pointerout", R && n !== dc && (V = n.relatedTarget || n.fromElement) && (wa(V) || V[di]))
            break e;
          (A || R) && (V = j.window === j ? j : (R = j.ownerDocument) ? R.defaultView || R.parentWindow : window, A ? (R = n.relatedTarget || n.toElement, A = z, R = R ? wa(R) : null, R !== null && (ge = f(R), P = R.tag, R !== ge || P !== 5 && P !== 27 && P !== 6) && (R = null)) : (A = null, R = z), A !== R && (P = jf, w = "onMouseLeave", O = "onMouseEnter", M = "mouse", (e === "pointerout" || e === "pointerover") && (P = wf, w = "onPointerLeave", O = "onPointerEnter", M = "pointer"), ge = A == null ? V : fl(A), C = R == null ? V : fl(R), V = new P(
            w,
            M + "leave",
            A,
            n,
            j
          ), V.target = ge, V.relatedTarget = C, w = null, wa(j) === z && (P = new P(
            O,
            M + "enter",
            R,
            n,
            j
          ), P.target = C, P.relatedTarget = ge, w = P), ge = w, P = A && R ? he(
            A,
            R,
            b0
          ) : null, A !== null && Rm(
            q,
            V,
            A,
            P,
            !1
          ), R !== null && ge !== null && Rm(
            q,
            ge,
            R,
            P,
            !0
          )));
        }
        e: {
          if (A = z ? fl(z) : window, R = A.nodeName && A.nodeName.toLowerCase(), R === "select" || R === "input" && A.type === "file")
            var $ = Xf;
          else if (Zf(A))
            if (Lf)
              $ = Ty;
            else {
              $ = Sy;
              var Oe = _y;
            }
          else
            R = A.nodeName, !R || R.toLowerCase() !== "input" || A.type !== "checkbox" && A.type !== "radio" ? z && fc(z.elementType) && ($ = Xf) : $ = xy;
          if ($ && ($ = $(e, z))) {
            Vf(
              q,
              $,
              n,
              j
            );
            break e;
          }
          Oe && Oe(e, A, z);
        }
        switch (Oe = z ? fl(z) : window, e) {
          case "focusin":
            (Zf(Oe) || Oe.contentEditable === "true") && (Si = Oe, Ac = z, _l = null);
            break;
          case "focusout":
            _l = Ac = Si = null;
            break;
          case "mousedown":
            Ec = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Ec = !1, Pf(q, n, j);
            break;
          case "selectionchange":
            if (ky) break;
          case "keydown":
          case "keyup":
            Pf(q, n, j);
        }
        var le;
        if (Sc)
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
          _i ? Hf(e, n) && (se = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (se = "onCompositionStart");
        se && (qf && n.locale !== "ko" && (_i || se !== "onCompositionStart" ? se === "onCompositionEnd" && _i && (le = Rf()) : (la = j, vc = "value" in la ? la.value : la.textContent, _i = !0)), Oe = Eu(z, se), 0 < Oe.length && (se = new Uf(
          se,
          e,
          null,
          n,
          j
        ), q.push({ event: se, listeners: Oe }), le ? se.data = le : (le = Yf(n), le !== null && (se.data = le)))), (le = gy ? vy(e, n) : yy(e, n)) && (se = Eu(z, "onBeforeInput"), 0 < se.length && (Oe = new Uf(
          "onBeforeInput",
          "beforeinput",
          null,
          n,
          j
        ), q.push({
          event: Oe,
          listeners: se
        }), Oe.data = le)), g0(
          q,
          e,
          z,
          n,
          j
        );
      }
      Nm(q, t);
    });
  }
  function Ll(e, t, n) {
    return {
      instance: e,
      listener: t,
      currentTarget: n
    };
  }
  function Eu(e, t) {
    for (var n = t + "Capture", a = []; e !== null; ) {
      var l = e, u = l.stateNode;
      if (l = l.tag, l !== 5 && l !== 26 && l !== 27 || u === null || (l = dl(e, n), l != null && a.unshift(
        Ll(e, l, u)
      ), l = dl(e, t), l != null && a.push(
        Ll(e, l, u)
      )), e.tag === 3) return a;
      e = e.return;
    }
    return [];
  }
  function b0(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function Rm(e, t, n, a, l) {
    for (var u = t._reactName, d = []; n !== null && n !== a; ) {
      var v = n, _ = v.alternate, z = v.stateNode;
      if (v = v.tag, _ !== null && _ === a) break;
      v !== 5 && v !== 26 && v !== 27 || z === null || (_ = z, l ? (z = dl(n, u), z != null && d.unshift(
        Ll(n, z, _)
      )) : l || (z = dl(n, u), z != null && d.push(
        Ll(n, z, _)
      ))), n = n.return;
    }
    d.length !== 0 && e.push({ event: t, listeners: d });
  }
  var _0 = /\\r\\n?/g, S0 = /\\u0000|\\uFFFD/g;
  function Dm(e) {
    return (typeof e == "string" ? e : "" + e).replace(_0, \`
\`).replace(S0, "");
  }
  function jm(e, t) {
    return t = Dm(t), Dm(e) === t;
  }
  function Ye(e, t, n, a, l, u) {
    switch (n) {
      case "children":
        if (typeof a == "string")
          t === "body" || t === "textarea" && a === "" || yi(e, a);
        else if (typeof a == "number" || typeof a == "bigint")
          t !== "body" && yi(e, "" + a);
        else return;
        break;
      case "className":
        _s(e, "class", a);
        break;
      case "tabIndex":
        _s(e, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        _s(e, n, a);
        break;
      case "style":
        zf(e, a, u);
        return;
      case "data":
        if (t !== "object") {
          _s(e, "data", a);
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
        a = Ss(a), e.setAttribute(n, a);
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
        a = Ss(a), e.setAttribute(n, a);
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
        n = Ss(a), e.setAttributeNS(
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
        Te("beforetoggle", e), Te("toggle", e), bs(e, "popover", a);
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
        bs(e, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N")
          n = Hv.get(n) || n, bs(e, n, a);
        else return;
    }
    Ue = !0;
  }
  function ro(e, t, n, a, l, u) {
    switch (n) {
      case "style":
        zf(e, a, u);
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
        if (typeof a == "string") yi(e, a);
        else if (typeof a == "number" || typeof a == "bigint")
          yi(e, "" + a);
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
        if (!bf.hasOwnProperty(n))
          e: {
            if (n[0] === "o" && n[1] === "n" && (l = n.endsWith("Capture"), u = n.slice(2, l ? n.length - 7 : void 0), t = e[Ot] || null, t = t != null ? t[n] : null, typeof t == "function" && e.removeEventListener(u, t, l), typeof a == "function")) {
              typeof t != "function" && t !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(u, a, l);
              break e;
            }
            Ue = !0, n in e ? e[n] = a : a === !0 ? e.setAttribute(n, "") : bs(e, n, a);
          }
        return;
    }
    Ue = !0;
  }
  function pt(e, t, n) {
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
        var v = u = d = l = null, _ = null, z = null;
        for (a in n)
          if (n.hasOwnProperty(a)) {
            var j = n[a];
            if (j != null)
              switch (a) {
                case "name":
                  l = j;
                  break;
                case "type":
                  d = j;
                  break;
                case "checked":
                  _ = j;
                  break;
                case "defaultChecked":
                  z = j;
                  break;
                case "value":
                  u = j;
                  break;
                case "defaultValue":
                  v = j;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (j != null)
                    throw Error(r(137, t));
                  break;
                default:
                  Ye(e, t, a, j, n, null);
              }
          }
        kf(
          e,
          u,
          v,
          _,
          z,
          d,
          l,
          !1
        );
        return;
      case "select":
        Te("invalid", e), a = d = u = null;
        for (l in n)
          if (n.hasOwnProperty(l) && (v = n[l], v != null))
            switch (l) {
              case "value":
                u = v;
                break;
              case "defaultValue":
                d = v;
                break;
              case "multiple":
                a = v;
              default:
                Ye(e, t, l, v, n, null);
            }
        t = u, n = d, e.multiple = !!a, t != null ? vi(e, !!a, t, !1) : n != null && vi(e, !!a, n, !0);
        return;
      case "textarea":
        Te("invalid", e), u = l = a = null;
        for (d in n)
          if (n.hasOwnProperty(d) && (v = n[d], v != null))
            switch (d) {
              case "value":
                a = v;
                break;
              case "defaultValue":
                l = v;
                break;
              case "children":
                u = v;
                break;
              case "dangerouslySetInnerHTML":
                if (v != null) throw Error(r(91));
                break;
              default:
                Ye(e, t, d, v, n, null);
            }
        Ef(e, a, l, u);
        return;
      case "option":
        for (_ in n)
          n.hasOwnProperty(_) && (a = n[_], a != null) && (_ === "selected" ? e.selected = a && typeof a != "function" && typeof a != "symbol" : Ye(e, t, _, a, n, null));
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
        for (a = 0; a < Xl.length; a++)
          Te(Xl[a], e);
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
        if (fc(t)) {
          for (j in n)
            n.hasOwnProperty(j) && (a = n[j], a !== void 0 && ro(
              e,
              t,
              j,
              a,
              n,
              void 0
            ));
          return;
        }
    }
    for (v in n)
      n.hasOwnProperty(v) && (a = n[v], a != null && Ye(e, t, v, a, n, null));
  }
  var x0 = {};
  function T0(e, t, n, a) {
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
        var l = null, u = null, d = null, v = null, _ = null, z = null, j = null;
        for (R in n) {
          var q = n[R];
          if (n.hasOwnProperty(R) && q != null)
            switch (R) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                _ = q;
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
                R !== q && (Ue = !0), j = R;
                break;
              case "value":
                R !== q && (Ue = !0), d = R;
                break;
              case "defaultValue":
                R !== q && (Ue = !0), v = R;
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
        rc(
          e,
          d,
          v,
          _,
          z,
          j,
          u,
          l
        );
        return;
      case "select":
        R = d = v = A = null;
        for (u in n)
          if (_ = n[u], n.hasOwnProperty(u) && _ != null)
            switch (u) {
              case "value":
                break;
              case "multiple":
                R = _;
              default:
                a.hasOwnProperty(u) || Ye(
                  e,
                  t,
                  u,
                  null,
                  a,
                  _
                );
            }
        for (l in a)
          if (u = a[l], _ = n[l], a.hasOwnProperty(l) && (u != null || _ != null))
            switch (l) {
              case "value":
                u !== _ && (Ue = !0), A = u;
                break;
              case "defaultValue":
                u !== _ && (Ue = !0), v = u;
                break;
              case "multiple":
                u !== _ && (Ue = !0), d = u;
              default:
                u !== _ && Ye(
                  e,
                  t,
                  l,
                  u,
                  a,
                  _
                );
            }
        t = v, n = d, a = R, A != null ? vi(e, !!n, A, !1) : !!a != !!n && (t != null ? vi(e, !!n, t, !0) : vi(e, !!n, n ? [] : "", !1));
        return;
      case "textarea":
        R = A = null;
        for (v in n)
          if (l = n[v], n.hasOwnProperty(v) && l != null && !a.hasOwnProperty(v))
            switch (v) {
              case "value":
                break;
              case "children":
                break;
              default:
                Ye(e, t, v, null, a, l);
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
        for (_ in a)
          A = a[_], R = n[_], a.hasOwnProperty(_) && A !== R && (A != null || R != null) && (_ === "selected" ? (A !== R && (Ue = !0), e.selected = A && typeof A != "function" && typeof A != "symbol") : Ye(
            e,
            t,
            _,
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
        if (fc(t)) {
          for (var ge in n)
            A = n[ge], n.hasOwnProperty(ge) && A !== void 0 && !a.hasOwnProperty(ge) && ro(
              e,
              t,
              ge,
              void 0,
              a,
              A
            );
          for (j in a)
            A = a[j], R = n[j], !a.hasOwnProperty(j) || A === R || A === void 0 && R === void 0 || ro(
              e,
              t,
              j,
              A,
              a,
              R
            );
          return;
        }
    }
    for (var O in n)
      A = n[O], n.hasOwnProperty(O) && A != null && !a.hasOwnProperty(O) && Ye(e, t, O, null, a, A);
    for (q in a)
      A = a[q], R = n[q], !a.hasOwnProperty(q) || A === R || A == null && R == null || Ye(e, t, q, A, a, R);
  }
  function Um(e) {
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
  function M0() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), a = 0; a < n.length; a++) {
        var l = n[a], u = l.transferSize, d = l.initiatorType, v = l.duration;
        if (u && v && Um(d)) {
          for (d = 0, v = l.responseEnd, a += 1; a < n.length; a++) {
            var _ = n[a], z = _.startTime;
            if (z > v) break;
            var j = _.transferSize, q = _.initiatorType;
            j && Um(q) && (_ = _.responseEnd, d += j * (_ < v ? 1 : (v - z) / (_ - z)));
          }
          if (--a, t += 8 * (u + d) / (l.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var oo = null, fo = null;
  function Gl(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function wm(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function qm(e, t) {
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
  function Im(e, t, n, a) {
    return n = Gl(
      n
    ).createElement(e), n[ht] = a, n[Ot] = t, pt(n, e, t), rt(n), n;
  }
  function ho(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var mo = null;
  function k0() {
    var e = window.event;
    return e && e.type === "popstate" ? e === mo ? !1 : (mo = e, !0) : (mo = null, !1);
  }
  var go = typeof setTimeout == "function" ? setTimeout : void 0, A0 = typeof clearTimeout == "function" ? clearTimeout : void 0, Bm = typeof Promise == "function" ? Promise : void 0, Hm = typeof requestAnimationFrame == "function" ? requestAnimationFrame : go, E0 = typeof queueMicrotask == "function" ? queueMicrotask : typeof Bm < "u" ? function(e) {
    return Bm.resolve(null).then(e).catch(O0);
  } : go;
  function O0(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function ka(e) {
    return e === "head";
  }
  function Ym(e, t) {
    var n = t, a = 0;
    do {
      var l = n.nextSibling;
      if (e.removeChild(n), l && l.nodeType === 8)
        if (n = l.data, n === "/$" || n === "/&") {
          if (a === 0) {
            e.removeChild(l), el(t);
            return;
          }
          a--;
        } else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&")
          a++;
        else if (n === "html")
          To(
            e.ownerDocument.documentElement
          );
        else if (n === "head") {
          n = e.ownerDocument.head, To(n);
          for (var u = n.firstChild; u; ) {
            var d = u.nextSibling, v = u.nodeName;
            u[ol] || v === "SCRIPT" || v === "STYLE" || v === "LINK" && u.rel.toLowerCase() === "stylesheet" || n.removeChild(u), u = d;
          }
        } else
          n === "body" && To(e.ownerDocument.body);
      n = l;
    } while (n);
    el(t);
  }
  function Zm(e, t) {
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
  function Vm(e, t, n) {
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
  function Xm(e, t) {
    e = e.style, t = t.style;
    var n = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    e.viewTransitionName = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), n = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, e.viewTransitionClass = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (n = t.display, e.display = n == null || typeof n == "boolean" ? "" : n, n = t.margin, n != null ? e.margin = n : (n = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = n == null || typeof n == "boolean" ? "" : n, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function z0(e, t, n) {
    return n = n.ownerDocument.defaultView, {
      rect: e,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= e.bottom && 0 <= e.right && e.top <= n.innerHeight && e.left <= n.innerWidth
    };
  }
  function vo(e) {
    var t = e.getBoundingClientRect(), n = getComputedStyle(e);
    return z0(t, n, e);
  }
  function N0(e) {
    return e.documentElement.clientHeight;
  }
  function C0(e) {
    this.addEventListener("load", e), this.addEventListener("error", e);
  }
  function R0(e, t, n, a, l, u, d, v, _) {
    var z = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var j = z.startViewTransition({
        update: function() {
          var A = z.defaultView, R = A.navigation && A.navigation.transition, V = z.fonts.status;
          a();
          var P = [];
          if (V === "loaded" && (N0(z), z.fonts.status === "loading" && P.push(z.fonts.ready)), V = P.length, e !== null)
            for (var ge = e.suspenseyImages, O = 0, M = 0; M < ge.length; M++) {
              var C = ge[M];
              if (!C.complete) {
                var w = C.getBoundingClientRect();
                if (0 < w.bottom && 0 < w.right && w.top < A.innerHeight && w.left < A.innerWidth) {
                  if (O += fg(C), O > Nu) {
                    P.length = V;
                    break;
                  }
                  C = new Promise(
                    C0.bind(C)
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
      z.__reactViewTransition = j;
      var q = [];
      return j.ready.then(
        function() {
          for (var A = z.documentElement.getAnimations({
            subtree: !0
          }), R = 0; R < A.length; R++) {
            var V = A[R], P = V.effect, ge = P.pseudoElement;
            if (ge != null && ge.startsWith("::view-transition")) {
              q.push(V), V = P.getKeyframes();
              for (var O = ge = void 0, M = !0, C = 0; C < V.length; C++) {
                var w = V[C], $ = w.width;
                if (ge === void 0) ge = $;
                else if (ge !== $) {
                  M = !1;
                  break;
                }
                if ($ = w.height, O === void 0) O = $;
                else if (O !== $) {
                  M = !1;
                  break;
                }
                delete w.width, delete w.height, w.transform === "none" && delete w.transform;
              }
              M && ge !== void 0 && O !== void 0 && (P.setKeyframes(V), M = getComputedStyle(
                P.target,
                P.pseudoElement
              ), M.width !== ge || M.height !== O) && (M = V[0], M.width = ge, M.height = O, M = V[V.length - 1], M.width = ge, M.height = O, P.setKeyframes(V));
            }
          }
          d();
        },
        function(A) {
          z.__reactViewTransition === j && (z.__reactViewTransition = null);
          try {
            typeof A == "object" && A !== null && A.name === "InvalidStateError" && (A.message === "View transition was skipped because document visibility state is hidden." || A.message === "Skipping view transition because document visibility state has become hidden." || A.message === "Skipping view transition because viewport size changed." || A.message === "Transition was aborted because of invalid state") && (A = null), A !== null && _(A);
          } finally {
            a(), l(), d();
          }
        }
      ), j.finished.finally(function() {
        for (var A = 0; A < q.length; A++)
          q[A].cancel();
        z.__reactViewTransition === j && (z.__reactViewTransition = null), v();
      }), j;
    } catch {
      return a(), l(), d(), null;
    }
  }
  function ai(e, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
  }
  ai.prototype.animate = function(e, t) {
    return t = typeof t == "number" ? { duration: t } : Q({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
  }, ai.prototype.getAnimations = function() {
    for (var e = this._scope, t = this._selector, n = e.getAnimations({ subtree: !0 }), a = [], l = 0; l < n.length; l++) {
      var u = n[l].effect;
      u !== null && u.target === e && u.pseudoElement === t && a.push(n[l]);
    }
    return a;
  }, ai.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function Lm(e) {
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
      if (Qm(u, e, t, n) === -1) {
        var d = this, v = t;
        n != null && typeof n != "boolean" && n.once === !0 && (v = function(_) {
          d.removeEventListener(
            e,
            t,
            n
          ), typeof t == "function" ? t.call(this, _) : t.handleEvent(_);
        }), a !== null && (l = d.removeEventListener.bind(
          d,
          e,
          t,
          n
        ), a.addEventListener("abort", l, { once: !0 }), l = a.removeEventListener.bind(a, "abort", l)), a = Ki(n), u.push({
          type: e,
          listener: t,
          optionsOrUseCapture: n,
          attachedListener: v,
          cleanup: l
        }), g(
          this._fragmentFiber.child,
          !1,
          D0,
          e,
          v,
          a
        );
      }
      this._eventListeners = u;
    }
  };
  function D0(e, t, n, a) {
    return I(e).addEventListener(
      t,
      n,
      a
    ), !1;
  }
  Kt.prototype.removeEventListener = function(e, t, n) {
    var a = this._eventListeners;
    if (a !== null && (t = Qm(
      a,
      e,
      t,
      n
    ), t !== -1)) {
      var l = a[t];
      n = l.attachedListener;
      var u = l.cleanup;
      l = Ki(l.optionsOrUseCapture), g(
        this._fragmentFiber.child,
        !1,
        j0,
        e,
        n,
        l
      ), a.splice(t, 1), u !== null && u();
    }
  };
  function j0(e, t, n, a) {
    return I(e).removeEventListener(
      t,
      n,
      a
    ), !1;
  }
  function Ki(e) {
    return e != null && typeof e != "boolean" && (e.once === !0 || e.signal instanceof AbortSignal) ? { capture: e.capture, passive: e.passive } : e;
  }
  function Gm(e) {
    return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
  }
  function Qm(e, t, n, a) {
    if (e.length === 0) return -1;
    a = Gm(a);
    for (var l = 0; l < e.length; l++) {
      var u = e[l];
      if (u.type === t && u.listener === n && Gm(u.optionsOrUseCapture) === a)
        return l;
    }
    return -1;
  }
  Kt.prototype.dispatchEvent = function(e) {
    var t = x(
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
            Ki(u.optionsOrUseCapture)
          );
        }
      if (t.appendChild(a), e = a.dispatchEvent(e), n)
        for (l = 0; l < n.length; l++)
          u = n[l], a.removeEventListener(
            u.type,
            u.attachedListener,
            Ki(u.optionsOrUseCapture)
          );
      return t.removeChild(a), e;
    }
    return t.dispatchEvent(e);
  }, Kt.prototype.focus = function(e) {
    g(
      this._fragmentFiber.child,
      !0,
      Km,
      e,
      void 0,
      void 0
    );
  };
  function Km(e, t) {
    return e.tag === 6 ? !1 : (e = I(e), G0(e, t));
  }
  Kt.prototype.focusLast = function(e) {
    var t = [];
    g(
      this._fragmentFiber.child,
      !0,
      yo,
      t,
      void 0,
      void 0
    );
    for (var n = t.length - 1; 0 <= n && !Km(t[n], e); n--) ;
  };
  function yo(e, t) {
    return t.push(e), !1;
  }
  Kt.prototype.blur = function() {
    var e = x(
      this._fragmentFiber
    );
    e !== null && (e = I(e), e = Gl(e).activeElement, e !== null && g(
      this._fragmentFiber.child,
      !1,
      U0,
      e,
      void 0,
      void 0
    ));
  };
  function U0(e, t) {
    return e.tag === 6 ? !1 : (e = I(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
  }
  Kt.prototype.observeUsing = function(e) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), g(
      this._fragmentFiber.child,
      !1,
      w0,
      e,
      void 0,
      void 0
    );
  };
  function w0(e, t) {
    return e.tag === 6 || (e = I(e), t.observe(e)), !1;
  }
  Kt.prototype.unobserveUsing = function(e) {
    var t = this._observers;
    if (t !== null && t.has(e)) {
      t.delete(e), g(
        this._fragmentFiber.child,
        !1,
        q0,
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
  function q0(e, t) {
    return e.tag === 6 || (e = I(e), t.unobserve(e)), !1;
  }
  var vn = [], po = !1;
  function I0(e, t, n) {
    vn.push({
      fragmentInstance: e,
      observer: t,
      instance: n
    }), po || (po = !0, Q0(function() {
      po = !1;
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
    return g(
      this._fragmentFiber.child,
      !1,
      B0,
      e,
      void 0,
      void 0
    ), e;
  };
  function B0(e, t) {
    if (e.tag === 6) {
      e = e.stateNode;
      var n = e.ownerDocument.createRange();
      n.selectNodeContents(e), t.push.apply(t, n.getClientRects());
    } else
      e = I(e), t.push.apply(t, e.getClientRects());
    return !1;
  }
  Kt.prototype.getRootNode = function(e) {
    var t = x(
      this._fragmentFiber
    );
    return t === null ? this : I(t).getRootNode(e);
  }, Kt.prototype.compareDocumentPosition = function(e) {
    var t = x(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var n = [];
    g(
      this._fragmentFiber.child,
      !1,
      yo,
      n,
      void 0,
      void 0
    );
    var a = I(t);
    if (n.length === 0) {
      if (n = a, T(this._fragmentFiber)) {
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
      return n === e ? l = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (n = b(t)[1], n === null ? l = Node.DOCUMENT_POSITION_PRECEDING : (e = I(n).compareDocumentPosition(
        e
      ), l = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), l |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = I(n[0]), l = I(n[n.length - 1]);
    var u = T(this._fragmentFiber) ? t.parentElement : a;
    if (u == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = u.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, u = u.compareDocumentPosition(l) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var d = t.compareDocumentPosition(e), v = l.compareDocumentPosition(e), _ = d & Node.DOCUMENT_POSITION_CONTAINED_BY || v & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return v = a && u && d & Node.DOCUMENT_POSITION_FOLLOWING && v & Node.DOCUMENT_POSITION_PRECEDING, t = a && t === e || u && l === e || _ || v ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && t === e || !u && l === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : d, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || H0(
      t,
      this._fragmentFiber,
      n[0],
      n[n.length - 1],
      e
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function H0(e, t, n, a, l) {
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
        for (u = t, t = x(t); u !== null; ) {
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
    ), t === null ? t = !1 : (g(
      t,
      !0,
      U,
      u,
      n
    ), u = H, H = null, t = u !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!u) && !(t = u === a) && (t = he(
      a,
      u,
      de
    ), t === null ? t = !1 : (g(
      t,
      !0,
      ne,
      u,
      a
    ), u = H, X = H = null, t = u !== null)), t) : !1;
  }
  function $m(e, t) {
    var n = e.ownerDocument.createRange();
    n.selectNodeContents(e), e = n.getBoundingClientRect(), window.scrollTo(
      window.scrollX + e.left,
      t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight
    );
  }
  Kt.prototype.scrollIntoView = function(e) {
    if (typeof e == "object") throw Error(r(566));
    var t = [];
    g(
      this._fragmentFiber.child,
      !1,
      yo,
      t,
      void 0,
      void 0
    );
    var n = e !== !1;
    if (t.length === 0) {
      var a = b(
        this._fragmentFiber
      );
      if (a = n ? a[1] || a[0] || x(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        e = I(a), $m(e, n);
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
      l.tag === 6 ? (l = I(l), $m(l, n)) : I(l).scrollIntoView(e), a += n ? -1 : 1;
    }
  };
  function Y0(e, t) {
    return e = I(e), Jm(e, t), !1;
  }
  function Jm(e, t) {
    e.reactFragments == null && (e.reactFragments = /* @__PURE__ */ new Set()), e.reactFragments.add(t);
  }
  function Fm(e, t) {
    var n = t._eventListeners;
    if (n !== null)
      for (var a = 0; a < n.length; a++) {
        var l = n[a];
        e.addEventListener(
          l.type,
          l.attachedListener,
          Ki(l.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(u) {
      for (var d = 0, v = 0; v < vn.length; v++) {
        var _ = vn[v];
        (_.fragmentInstance !== t || _.observer !== u || _.instance !== e) && (vn[d++] = _);
      }
      vn.length = d, u.observe(e);
    }), Jm(e, t));
  }
  function Z0(e, t) {
    var n = t._eventListeners;
    if (n !== null)
      for (var a = 0; a < n.length; a++) {
        var l = n[a];
        e.removeEventListener(
          l.type,
          l.attachedListener,
          Ki(l.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(u) {
      typeof u.rootMargin == "string" ? I0(
        t,
        u,
        e
      ) : u.unobserve(e);
    }), e.reactFragments != null && e.reactFragments.delete(t));
  }
  function bo(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var n = t;
      switch (t = t.nextSibling, n.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          bo(n), ps(n);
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
  function V0(e, t, n, a) {
    for (; e.nodeType === 1; ) {
      var l = n;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!a && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (a) {
        if (!e[ol])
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
  function X0(e, t, n) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = sn(e.nextSibling), e === null)) return null;
    return e;
  }
  function Wm(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = sn(e.nextSibling), e === null)) return null;
    return e;
  }
  function _o(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function So(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function L0(e, t) {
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
  var xo = null;
  function Pm(e) {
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
  function eg(e) {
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
  function G0(e, t) {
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
  function Q0(e) {
    Hm(function() {
      Hm(function(t) {
        return e(t);
      });
    });
  }
  function tg(e, t, n) {
    switch (t = Gl(n), e) {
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
  function ng(e, t, n) {
    for (var a in n) {
      var l = n[a];
      n.hasOwnProperty(a) && l != null && Ye(e, t, a, null, x0, l);
    }
    n.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === pn && (e.onclick = null), ps(e);
  }
  function To(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    ps(e);
  }
  var un = /* @__PURE__ */ new Map(), ag = /* @__PURE__ */ new Set();
  function Ql(e) {
    if (typeof e.getRootNode == "function") {
      var t = e.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  var Qn = ce.d;
  ce.d = {
    f: K0,
    r: $0,
    D: J0,
    C: F0,
    L: W0,
    m: P0,
    X: tp,
    S: ep,
    M: np
  };
  function K0() {
    var e = Qn.f(), t = Su();
    return e || t;
  }
  function $0(e) {
    var t = hi(e);
    t !== null && t.tag === 5 && t.type === "form" ? lh(t) : Qn.r(e);
  }
  var $i = typeof document > "u" ? null : document;
  function ig(e, t, n) {
    var a = $i;
    if (a && typeof t == "string" && t) {
      var l = Wt(t);
      l = 'link[rel="' + e + '"][href="' + l + '"]', typeof n == "string" && (l += '[crossorigin="' + n + '"]'), ag.has(l) || (ag.add(l), e = { rel: e, crossOrigin: n, href: t }, a.querySelector(l) === null && (t = a.createElement("link"), pt(t, "link", e), rt(t), a.head.appendChild(t)));
    }
  }
  function J0(e) {
    Qn.D(e), ig("dns-prefetch", e, null);
  }
  function F0(e, t) {
    Qn.C(e, t), ig("preconnect", e, t);
  }
  function W0(e, t, n) {
    Qn.L(e, t, n);
    var a = $i;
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
          u = Ji(e);
          break;
        case "script":
          u = Fi(e);
      }
      if (!(un.has(u) || (e = Q(
        {
          rel: "preload",
          href: t === "image" && n && n.imageSrcSet ? void 0 : e,
          as: t
        },
        n
      ), un.set(u, e), a.querySelector(l) !== null || t === "style" && a.querySelector(Kl(u)) || t === "script" && a.querySelector($l(u))))) {
        var d = a.createElement("link");
        pt(d, "link", e), t === "style" && (d[ys] = !0, d.onload = d.onerror = function() {
          yf(d);
        }), rt(d), a.head.appendChild(d);
      }
    }
  }
  function P0(e, t) {
    Qn.m(e, t);
    var n = $i;
    if (n && e) {
      var a = t && typeof t.as == "string" ? t.as : "script", l = 'link[rel="modulepreload"][as="' + Wt(a) + '"][href="' + Wt(e) + '"]', u = l;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          u = Fi(e);
      }
      if (!un.has(u) && (e = Q({ rel: "modulepreload", href: e }, t), un.set(u, e), n.querySelector(l) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (n.querySelector($l(u)))
              return;
        }
        a = n.createElement("link"), pt(a, "link", e), rt(a), n.head.appendChild(a);
      }
    }
  }
  function ep(e, t, n) {
    Qn.S(e, t, n);
    var a = $i;
    if (a && e) {
      var l = mi(a).hoistableStyles, u = Ji(e);
      t = t || "default";
      var d = l.get(u);
      if (!d) {
        var v = { loading: 0, preload: null };
        if (d = a.querySelector(
          Kl(u)
        ))
          v.loading = 5;
        else {
          e = Q(
            { rel: "stylesheet", href: e, "data-precedence": t },
            n
          ), (n = un.get(u)) && Mo(e, n);
          var _ = d = a.createElement("link");
          rt(_), pt(_, "link", e), _._p = new Promise(function(z, j) {
            _.onload = z, _.onerror = j;
          }), _.addEventListener("load", function() {
            v.loading |= 1;
          }), _.addEventListener("error", function() {
            v.loading |= 2;
          }), v.loading |= 4, Ou(d, t, a);
        }
        d = {
          type: "stylesheet",
          instance: d,
          count: 1,
          state: v
        }, l.set(u, d);
      }
    }
  }
  function tp(e, t) {
    Qn.X(e, t);
    var n = $i;
    if (n && e) {
      var a = mi(n).hoistableScripts, l = Fi(e), u = a.get(l);
      u || (u = n.querySelector($l(l)), u || (e = Q({ src: e, async: !0 }, t), (t = un.get(l)) && ko(e, t), u = n.createElement("script"), rt(u), pt(u, "link", e), n.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, a.set(l, u));
    }
  }
  function np(e, t) {
    Qn.M(e, t);
    var n = $i;
    if (n && e) {
      var a = mi(n).hoistableScripts, l = Fi(e), u = a.get(l);
      u || (u = n.querySelector($l(l)), u || (e = Q({ src: e, async: !0, type: "module" }, t), (t = un.get(l)) && ko(e, t), u = n.createElement("script"), rt(u), pt(u, "link", e), n.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, a.set(l, u));
    }
  }
  function lg(e, t, n, a) {
    var l = (l = Rn.current) ? Ql(l) : null;
    if (!l) throw Error(r(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof n.precedence == "string" && typeof n.href == "string" ? (n = Ji(n.href), t = mi(
          l
        ).hoistableStyles, a = t.get(n), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(n, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
          e = Ji(n.href);
          var u = mi(
            l
          ).hoistableStyles, d = u.get(e);
          if (d || (l = l.ownerDocument || l, d = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, u.set(e, d), (u = l.querySelector(
            Kl(e)
          )) ? u._p || (d.instance = u, d.state.loading = 5) : (u = un.get(e), u || (u = {
            rel: "preload",
            as: "style",
            href: n.href,
            crossOrigin: n.crossOrigin,
            integrity: n.integrity,
            media: n.media,
            hrefLang: n.hrefLang,
            referrerPolicy: n.referrerPolicy
          }, un.set(e, u)), ap(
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
        return t = n.async, n = n.src, typeof n == "string" && t && typeof t != "function" && typeof t != "symbol" ? (n = Fi(n), t = mi(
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
  function Ji(e) {
    return 'href="' + Wt(e) + '"';
  }
  function Kl(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function sg(e) {
    return Q({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function ap(e, t, n, a) {
    if (t = e.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[ys] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      t = e.createElement("link"), t[ys] = !0, t.onload = t.onerror = yf.bind(null, t), pt(t, "link", n), rt(t), e.head.appendChild(t);
    a.preload = t, t.addEventListener("load", function() {
      return a.loading |= 1;
    }), t.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function Fi(e) {
    return '[src="' + Wt(e) + '"]';
  }
  function $l(e) {
    return "script[async]" + e;
  }
  function ug(e, t, n) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var a = e.querySelector(
            'style[data-href~="' + Wt(n.href) + '"]'
          );
          if (a)
            return t.instance = a, rt(a), a;
          var l = Q({}, n, {
            "data-href": n.href,
            "data-precedence": n.precedence,
            href: null,
            precedence: null
          });
          return a = (e.ownerDocument || e).createElement(
            "style"
          ), rt(a), pt(a, "style", l), Ou(a, n.precedence, e), t.instance = a;
        case "stylesheet":
          l = Ji(n.href);
          var u = e.querySelector(
            Kl(l)
          );
          if (u)
            return t.state.loading |= 4, t.instance = u, rt(u), u;
          a = sg(n), (l = un.get(l)) && Mo(a, l), u = (e.ownerDocument || e).createElement("link"), rt(u);
          var d = u;
          return d._p = new Promise(function(v, _) {
            d.onload = v, d.onerror = _;
          }), pt(u, "link", a), t.state.loading |= 4, Ou(u, n.precedence, e), t.instance = u;
        case "script":
          return u = Fi(n.src), (l = e.querySelector(
            $l(u)
          )) ? (t.instance = l, rt(l), l) : (a = n, (l = un.get(u)) && (a = Q({}, n), ko(a, l)), e = e.ownerDocument || e, l = e.createElement("script"), rt(l), pt(l, "link", a), e.head.appendChild(l), t.instance = l);
        case "void":
          return null;
        default:
          throw Error(r(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (a = t.instance, t.state.loading |= 4, Ou(a, n.precedence, e));
    return t.instance;
  }
  function Ou(e, t, n) {
    for (var a = n.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), l = a.length ? a[a.length - 1] : null, u = l, d = 0; d < a.length; d++) {
      var v = a[d];
      if (v.dataset.precedence === t) u = v;
      else if (u !== l) break;
    }
    u ? u.parentNode.insertBefore(e, u.nextSibling) : (t = n.nodeType === 9 ? n.head : n, t.insertBefore(e, t.firstChild));
  }
  function Mo(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function ko(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var zu = null;
  function cg(e, t, n) {
    if (zu === null) {
      var a = /* @__PURE__ */ new Map(), l = zu = /* @__PURE__ */ new Map();
      l.set(n, a);
    } else
      l = zu, a = l.get(n), a || (a = /* @__PURE__ */ new Map(), l.set(n, a));
    if (a.has(e)) return a;
    for (a.set(e, null), n = n.getElementsByTagName(e), l = 0; l < n.length; l++) {
      var u = n[l];
      if (!(u[ol] || u[ht] || e === "link" && u.getAttribute("rel") === "stylesheet") && u.namespaceURI !== "http://www.w3.org/2000/svg") {
        var d = u.getAttribute(t) || "";
        d = e + d;
        var v = a.get(d);
        v ? v.push(u) : a.set(d, [u]);
      }
    }
    return a;
  }
  function Ao(e, t, n) {
    e = e.ownerDocument || e, e.head.insertBefore(
      n,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function ip(e, t, n) {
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
  function rg(e, t) {
    return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function og(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function fg(e) {
    return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function dg(e, t) {
    typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += fg(t), e.suspenseyImages.push(t)), e = up.bind(e), t.decode().then(e, e));
  }
  function lp(e, t, n, a) {
    if (n.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (n.state.loading & 4) === 0) {
      if (n.instance === null) {
        var l = Ji(a.href), u = t.querySelector(
          Kl(l)
        );
        if (u) {
          t = u._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = Jl.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = u, rt(u);
          return;
        }
        u = t.ownerDocument || t, a = sg(a), (l = un.get(l)) && Mo(a, l), u = u.createElement("link"), rt(u);
        var d = u;
        d._p = new Promise(function(v, _) {
          d.onload = v, d.onerror = _;
        }), pt(u, "link", a), n.instance = u;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && (n.state.loading & 3) === 0 && (e.count++, n = Jl.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
    }
  }
  var Nu = 0;
  function sp(e, t) {
    return e.stylesheets && e.count === 0 && Ru(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
      var a = setTimeout(function() {
        if (e.stylesheets && Ru(e, e.stylesheets), e.unsuspend) {
          var u = e.unsuspend;
          e.unsuspend = null, u();
        }
      }, 6e4 + t);
      0 < e.imgBytes && Nu === 0 && (Nu = 62500 * M0());
      var l = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && Ru(e, e.stylesheets), e.unsuspend)) {
            var u = e.unsuspend;
            e.unsuspend = null, u();
          }
        },
        (e.imgBytes > Nu ? 50 : 800) + t
      );
      return e.unsuspend = n, function() {
        e.unsuspend = null, clearTimeout(a), clearTimeout(l);
      };
    } : null;
  }
  function hg(e) {
    if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
      if (e.stylesheets) Ru(e, e.stylesheets);
      else if (e.unsuspend) {
        var t = e.unsuspend;
        e.unsuspend = null, t();
      }
    }
  }
  function Jl() {
    this.count--, hg(this);
  }
  function up() {
    this.imgCount--, hg(this);
  }
  var Cu = null;
  function Ru(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, Cu = /* @__PURE__ */ new Map(), t.forEach(cp, e), Cu = null, Jl.call(e));
  }
  function cp(e, t) {
    if (!(t.state.loading & 4)) {
      var n = Cu.get(e);
      if (n) var a = n.get(null);
      else {
        n = /* @__PURE__ */ new Map(), Cu.set(e, n);
        for (var l = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), u = 0; u < l.length; u++) {
          var d = l[u];
          (d.nodeName === "LINK" || d.getAttribute("media") !== "not all") && (n.set(d.dataset.precedence, d), a = d);
        }
        a && n.set(null, a);
      }
      l = t.instance, d = l.getAttribute("data-precedence"), u = n.get(d) || a, u === a && n.set(null, l), n.set(d, l), this.count++, a = Jl.bind(this), l.addEventListener("load", a), l.addEventListener("error", a), u ? u.parentNode.insertBefore(l, u.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(l, e.firstChild)), t.state.loading |= 4;
    }
  }
  var Wi = {
    $$typeof: De,
    Provider: null,
    Consumer: null,
    _currentValue: on,
    _currentValue2: on,
    _threadCount: 0
  };
  function rp(e, t, n, a, l, u, d, v, _) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = lc(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = lc(0), this.hiddenUpdates = lc(null), this.identifierPrefix = a, this.onUncaughtError = l, this.onCaughtError = u, this.onRecoverableError = d, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = _, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function mg(e, t, n, a, l, u, d, v, _, z, j, q) {
    return e = new rp(
      e,
      t,
      n,
      d,
      _,
      z,
      j,
      q,
      v
    ), t = 1, u === !0 && (t |= 24), u = zt(3, null, null, t), e.current = u, u.stateNode = e, t = Hc(), t.refCount++, e.pooledCache = t, t.refCount++, u.memoizedState = {
      element: a,
      isDehydrated: n,
      cache: t
    }, Xc(u), e;
  }
  function gg(e) {
    return e ? (e = Mi, e) : Mi;
  }
  function vg(e, t, n, a, l, u) {
    l = gg(l), a.context === null ? a.context = l : a.pendingContext = l, a = ha(t), a.payload = { element: n }, u = u === void 0 ? null : u, u !== null && (a.callback = u), n = ma(e, a, t), n !== null && (Dt(n, e, t), El(n, e, t));
  }
  function yg(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function Eo(e, t) {
    yg(e, t), (e = e.alternate) && yg(e, t);
  }
  function pg(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Ha(e, 67108864);
      t !== null && Dt(t, e, 67108864), Eo(e, 67108864);
    }
  }
  function bg(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Qt();
      t = sc(t);
      var n = Ha(e, t);
      n !== null && Dt(n, e, t), Eo(e, t);
    }
  }
  var Pi = !0;
  function op(e, t, n, a) {
    var l = ee.T;
    ee.T = null;
    var u = ce.p;
    try {
      ce.p = 2, Oo(e, t, n, a);
    } finally {
      ce.p = u, ee.T = l;
    }
  }
  function fp(e, t, n, a) {
    var l = ee.T;
    ee.T = null;
    var u = ce.p;
    try {
      ce.p = 8, Oo(e, t, n, a);
    } finally {
      ce.p = u, ee.T = l;
    }
  }
  function Oo(e, t, n, a) {
    if (Pi) {
      var l = zo(a);
      if (l === null)
        co(
          e,
          t,
          a,
          Du,
          n
        ), Sg(e, a);
      else if (hp(
        l,
        e,
        t,
        n,
        a
      ))
        a.stopPropagation();
      else if (Sg(e, a), t & 4 && -1 < dp.indexOf(e)) {
        for (; l !== null; ) {
          var u = hi(l);
          if (u !== null)
            switch (u.tag) {
              case 3:
                if (u = u.stateNode, u.current.memoizedState.isDehydrated) {
                  var d = Ua(u.pendingLanes);
                  if (d !== 0) {
                    var v = u;
                    for (v.pendingLanes |= 2, v.entangledLanes |= 2; d; ) {
                      var _ = 1 << 31 - Ht(d);
                      v.entanglements[1] |= _, d &= ~_;
                    }
                    On(u), (we & 6) === 0 && (pu = It() + 500, Vl(0));
                  }
                }
                break;
              case 31:
              case 13:
                v = Ha(u, 2), v !== null && Dt(v, u, 2), Su(), Eo(u, 2);
            }
          if (u = zo(a), u === null && co(
            e,
            t,
            a,
            Du,
            n
          ), u === l) break;
          l = u;
        }
        l !== null && a.stopPropagation();
      } else
        co(
          e,
          t,
          a,
          null,
          n
        );
    }
  }
  function zo(e) {
    return e = hc(e), No(e);
  }
  var Du = null;
  function No(e) {
    if (Du = null, e = wa(e), e !== null) {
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
    return Du = e, null;
  }
  function _g(e) {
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
        switch (Mv()) {
          case lf:
            return 2;
          case sf:
            return 8;
          case ds:
          case kv:
            return 32;
          case uf:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Co = !1, Aa = null, Ea = null, Oa = null, Fl = /* @__PURE__ */ new Map(), Wl = /* @__PURE__ */ new Map(), za = [], dp = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Sg(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        Aa = null;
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
        Fl.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Wl.delete(t.pointerId);
    }
  }
  function Pl(e, t, n, a, l, u) {
    return e === null || e.nativeEvent !== u ? (e = {
      blockedOn: t,
      domEventName: n,
      eventSystemFlags: a,
      nativeEvent: u,
      targetContainers: [l]
    }, t !== null && (t = hi(t), t !== null && pg(t)), e) : (e.eventSystemFlags |= a, t = e.targetContainers, l !== null && t.indexOf(l) === -1 && t.push(l), e);
  }
  function hp(e, t, n, a, l) {
    switch (t) {
      case "focusin":
        return Aa = Pl(
          Aa,
          e,
          t,
          n,
          a,
          l
        ), !0;
      case "dragenter":
        return Ea = Pl(
          Ea,
          e,
          t,
          n,
          a,
          l
        ), !0;
      case "mouseover":
        return Oa = Pl(
          Oa,
          e,
          t,
          n,
          a,
          l
        ), !0;
      case "pointerover":
        var u = l.pointerId;
        return Fl.set(
          u,
          Pl(
            Fl.get(u) || null,
            e,
            t,
            n,
            a,
            l
          )
        ), !0;
      case "gotpointercapture":
        return u = l.pointerId, Wl.set(
          u,
          Pl(
            Wl.get(u) || null,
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
  function xg(e) {
    var t = wa(e.target);
    if (t !== null) {
      var n = f(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = h(n), t !== null) {
            e.blockedOn = t, mf(e.priority, function() {
              bg(n);
            });
            return;
          }
        } else if (t === 31) {
          if (t = m(n), t !== null) {
            e.blockedOn = t, mf(e.priority, function() {
              bg(n);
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
  function ju(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = zo(e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var a = new n.constructor(
          n.type,
          n
        );
        dc = a, n.target.dispatchEvent(a), dc = null;
      } else
        return t = hi(n), t !== null && pg(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function Tg(e, t, n) {
    ju(e) && n.delete(t);
  }
  function mp() {
    Co = !1, Aa !== null && ju(Aa) && (Aa = null), Ea !== null && ju(Ea) && (Ea = null), Oa !== null && ju(Oa) && (Oa = null), Fl.forEach(Tg), Wl.forEach(Tg);
  }
  function Uu(e, t) {
    e.blockedOn === t && (e.blockedOn = null, Co || (Co = !0, s.unstable_scheduleCallback(
      s.unstable_NormalPriority,
      mp
    )));
  }
  var wu = null;
  function Mg(e) {
    wu !== e && (wu = e, s.unstable_scheduleCallback(
      s.unstable_NormalPriority,
      function() {
        wu === e && (wu = null);
        for (var t = 0; t < e.length; t += 3) {
          var n = e[t], a = e[t + 1], l = e[t + 2];
          if (typeof a != "function") {
            if (No(a || n) === null)
              continue;
            break;
          }
          var u = hi(n);
          u !== null && (e.splice(t, 3), t -= 3, fr(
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
  function el(e) {
    function t(_) {
      return Uu(_, e);
    }
    Aa !== null && Uu(Aa, e), Ea !== null && Uu(Ea, e), Oa !== null && Uu(Oa, e), Fl.forEach(t), Wl.forEach(t);
    for (var n = 0; n < za.length; n++) {
      var a = za[n];
      a.blockedOn === e && (a.blockedOn = null);
    }
    for (; 0 < za.length && (n = za[0], n.blockedOn === null); )
      xg(n), n.blockedOn === null && za.shift();
    if (n = (e.ownerDocument || e).$$reactFormReplay, n != null)
      for (a = 0; a < n.length; a += 3) {
        var l = n[a], u = n[a + 1], d = l[Ot] || null;
        if (typeof u == "function")
          d || Mg(n);
        else if (d) {
          var v = null;
          if (u && u.hasAttribute("formAction")) {
            if (l = u, d = u[Ot] || null)
              v = d.formAction;
            else if (No(l) !== null) continue;
          } else v = d.action;
          typeof v == "function" ? n[a + 1] = v : (n.splice(a, 3), a -= 3), Mg(n);
        }
      }
  }
  function kg() {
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
  function Ro(e) {
    this._internalRoot = e;
  }
  qu.prototype.render = Ro.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(r(409));
    var n = t.current, a = Qt();
    vg(n, a, e, t, null, null);
  }, qu.prototype.unmount = Ro.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      vg(e.current, 2, null, e, null, null), Su(), t[di] = null;
    }
  };
  function qu(e) {
    this._internalRoot = e;
  }
  qu.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = hf();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < za.length && t !== 0 && t < za[n].priority; n++) ;
      za.splice(n, 0, e), n === 0 && xg(e);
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
    return e = y(t), e = e !== null ? S(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var gp = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: ee,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Iu = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Iu.isDisabled && Iu.supportsFiber)
      try {
        ul = Iu.inject(
          gp
        ), Bt = Iu;
      } catch {
      }
  }
  return ts.createRoot = function(e, t) {
    if (!o(e)) throw Error(r(299));
    var n = !1, a = "", l = gh, u = vh, d = yh;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (a = t.identifierPrefix), t.onUncaughtError !== void 0 && (l = t.onUncaughtError), t.onCaughtError !== void 0 && (u = t.onCaughtError), t.onRecoverableError !== void 0 && (d = t.onRecoverableError)), t = mg(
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
      kg
    ), e[di] = t.current, uo(e), new Ro(t);
  }, ts.hydrateRoot = function(e, t, n) {
    if (!o(e)) throw Error(r(299));
    var a = !1, l = "", u = gh, d = vh, v = yh, _ = null;
    return n != null && (n.unstable_strictMode === !0 && (a = !0), n.identifierPrefix !== void 0 && (l = n.identifierPrefix), n.onUncaughtError !== void 0 && (u = n.onUncaughtError), n.onCaughtError !== void 0 && (d = n.onCaughtError), n.onRecoverableError !== void 0 && (v = n.onRecoverableError), n.formState !== void 0 && (_ = n.formState)), t = mg(
      e,
      1,
      !0,
      t,
      n ?? null,
      a,
      l,
      _,
      u,
      d,
      v,
      kg
    ), t.context = gg(null), n = t.current, a = Qt(), a = sc(a), l = ha(a), l.callback = null, ma(n, l, a), n = a, t.current.lanes = n, rl(t, n), On(t), e[di] = t.current, uo(e), new qu(t);
  }, ts.version = "19.3.1", ts;
}
var wg;
function Ap() {
  if (wg) return jo.exports;
  wg = 1;
  function s() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s);
      } catch (i) {
        console.error(i);
      }
  }
  return s(), jo.exports = kp(), jo.exports;
}
var Ep = Ap();
const is = 1;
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
var qg;
(function(s) {
  s.mergeShapes = (i, c) => ({
    ...i,
    ...c
    // second overwrites first
  });
})(qg || (qg = {}));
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
          let m = r, p = 0;
          for (; p < h.path.length; ) {
            const y = h.path[p];
            p === h.path.length - 1 ? (m[y] = m[y] || { _errors: [] }, m[y]._errors.push(c(h))) : m[y] = m[y] || { _errors: [] }, m = m[y], p++;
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
const Vo = (s, i) => {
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
let Op = Vo;
function zp() {
  return Op;
}
const Np = (s) => {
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
  const p = r.filter((y) => !!y).slice().reverse();
  for (const y of p)
    m = y(h, { data: i, defaultError: m }).message;
  return {
    ...o,
    path: f,
    message: m
  };
};
function G(s, i) {
  const c = zp(), r = Np({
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
      c === Vo ? void 0 : Vo
      // then global default map
    ].filter((o) => !!o)
  });
  s.common.issues.push(r);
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
    return At.mergeObjectSync(i, r);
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
}), as = (s) => ({ status: "dirty", value: s }), rn = (s) => ({ status: "valid", value: s }), Ig = (s) => s.status === "aborted", Bg = (s) => s.status === "dirty", il = (s) => s.status === "valid", Zu = (s) => typeof Promise < "u" && s instanceof Promise;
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
const Hg = (s, i) => {
  if (il(i))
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
    const { message: p } = s;
    return h.code === "invalid_enum_value" ? { message: p ?? m.defaultError } : typeof m.data > "u" ? { message: p ?? r ?? m.defaultError } : h.code !== "invalid_type" ? { message: m.defaultError } : { message: p ?? c ?? m.defaultError };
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
      status: new At(),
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
    if (Zu(c))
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
    return Hg(r, o);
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
        return il(r) ? {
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
    return this._parseAsync({ data: i, path: [], parent: c }).then((r) => il(r) ? {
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
    }, o = this._parse({ data: i, path: r.path, parent: r }), f = await (Zu(o) ? o : Promise.resolve(o));
    return Hg(r, f);
  }
  refine(i, c) {
    const r = (o) => typeof c == "string" || typeof c > "u" ? { message: c } : typeof c == "function" ? c(o) : c;
    return this._refinement((o, f) => {
      const h = i(o), m = () => f.addIssue({
        code: Z.custom,
        ...r(o)
      });
      return typeof Promise < "u" && h instanceof Promise ? h.then((p) => p ? !0 : (m(), !1)) : h ? !0 : (m(), !1);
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
    return Ku.create(this, this._def);
  }
  or(i) {
    return Xu.create([this, i], this._def);
  }
  and(i) {
    return Lu.create(this, i, this._def);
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
    return new $u({
      ...ye(this._def),
      innerType: this,
      defaultValue: c,
      typeName: oe.ZodDefault
    });
  }
  brand() {
    return new dv({
      typeName: oe.ZodBranded,
      type: this,
      ...ye(this._def)
    });
  }
  catch(i) {
    const c = typeof i == "function" ? i : () => i;
    return new Ju({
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
    return nf.create(this, i);
  }
  readonly() {
    return Fu.create(this);
  }
  isOptional() {
    return this.safeParse(void 0).success;
  }
  isNullable() {
    return this.safeParse(null).success;
  }
}
const Cp = /^c[^\\s-]{8,}$/i, Rp = /^[0-9a-z]+$/, Dp = /^[0-9A-HJKMNP-TV-Z]{26}$/i, jp = /^[0-9a-fA-F]{8}\\b-[0-9a-fA-F]{4}\\b-[0-9a-fA-F]{4}\\b-[0-9a-fA-F]{4}\\b-[0-9a-fA-F]{12}$/i, Up = /^[a-z0-9_-]{21}$/i, wp = /^[A-Za-z0-9-_]+\\.[A-Za-z0-9-_]+\\.[A-Za-z0-9-_]*$/, qp = /^[-+]?P(?!$)(?:(?:[-+]?\\d+Y)|(?:[-+]?\\d+[.,]\\d+Y$))?(?:(?:[-+]?\\d+M)|(?:[-+]?\\d+[.,]\\d+M$))?(?:(?:[-+]?\\d+W)|(?:[-+]?\\d+[.,]\\d+W$))?(?:(?:[-+]?\\d+D)|(?:[-+]?\\d+[.,]\\d+D$))?(?:T(?=[\\d+-])(?:(?:[-+]?\\d+H)|(?:[-+]?\\d+[.,]\\d+H$))?(?:(?:[-+]?\\d+M)|(?:[-+]?\\d+[.,]\\d+M$))?(?:[-+]?\\d+(?:[.,]\\d+)?S)?)??$/, Ip = /^(?!\\.)(?!.*\\.\\.)([A-Z0-9_'+\\-\\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\\-]*\\.)+[A-Z]{2,}$/i, Bp = "^(\\\\p{Extended_Pictographic}|\\\\p{Emoji_Component})+$";
let Bo;
const Hp = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/, Yp = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\/(3[0-2]|[12]?[0-9])$/, Zp = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/, Vp = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/, Xp = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/, Lp = /^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/, rv = "((\\\\d\\\\d[2468][048]|\\\\d\\\\d[13579][26]|\\\\d\\\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\\\d|30)|(02)-(0[1-9]|1\\\\d|2[0-8])))", Gp = new RegExp(\`^\${rv}$\`);
function ov(s) {
  let i = "[0-5]\\\\d";
  s.precision ? i = \`\${i}\\\\.\\\\d{\${s.precision}}\` : s.precision == null && (i = \`\${i}(\\\\.\\\\d+)?\`);
  const c = s.precision ? "+" : "?";
  return \`([01]\\\\d|2[0-3]):[0-5]\\\\d(:\${i})\${c}\`;
}
function Qp(s) {
  return new RegExp(\`^\${ov(s)}$\`);
}
function Kp(s) {
  let i = \`\${rv}T\${ov(s)}\`;
  const c = [];
  return c.push(s.local ? "Z?" : "Z"), s.offset && c.push("([+-]\\\\d{2}:?\\\\d{2})"), i = \`\${i}(\${c.join("|")})\`, new RegExp(\`^\${i}$\`);
}
function $p(s, i) {
  return !!((i === "v4" || !i) && Hp.test(s) || (i === "v6" || !i) && Zp.test(s));
}
function Jp(s, i) {
  if (!wp.test(s))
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
function Fp(s, i) {
  return !!((i === "v4" || !i) && Yp.test(s) || (i === "v6" || !i) && Vp.test(s));
}
class Fn extends ze {
  _parse(i) {
    if (this._def.coerce && (i.data = String(i.data)), this._getType(i) !== J.string) {
      const f = this._getOrReturnCtx(i);
      return G(f, {
        code: Z.invalid_type,
        expected: J.string,
        received: f.parsedType
      }), re;
    }
    const r = new At();
    let o;
    for (const f of this._def.checks)
      if (f.kind === "min")
        i.data.length < f.value && (o = this._getOrReturnCtx(i, o), G(o, {
          code: Z.too_small,
          minimum: f.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: f.message
        }), r.dirty());
      else if (f.kind === "max")
        i.data.length > f.value && (o = this._getOrReturnCtx(i, o), G(o, {
          code: Z.too_big,
          maximum: f.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: f.message
        }), r.dirty());
      else if (f.kind === "length") {
        const h = i.data.length > f.value, m = i.data.length < f.value;
        (h || m) && (o = this._getOrReturnCtx(i, o), h ? G(o, {
          code: Z.too_big,
          maximum: f.value,
          type: "string",
          inclusive: !0,
          exact: !0,
          message: f.message
        }) : m && G(o, {
          code: Z.too_small,
          minimum: f.value,
          type: "string",
          inclusive: !0,
          exact: !0,
          message: f.message
        }), r.dirty());
      } else if (f.kind === "email")
        Ip.test(i.data) || (o = this._getOrReturnCtx(i, o), G(o, {
          validation: "email",
          code: Z.invalid_string,
          message: f.message
        }), r.dirty());
      else if (f.kind === "emoji")
        Bo || (Bo = new RegExp(Bp, "u")), Bo.test(i.data) || (o = this._getOrReturnCtx(i, o), G(o, {
          validation: "emoji",
          code: Z.invalid_string,
          message: f.message
        }), r.dirty());
      else if (f.kind === "uuid")
        jp.test(i.data) || (o = this._getOrReturnCtx(i, o), G(o, {
          validation: "uuid",
          code: Z.invalid_string,
          message: f.message
        }), r.dirty());
      else if (f.kind === "nanoid")
        Up.test(i.data) || (o = this._getOrReturnCtx(i, o), G(o, {
          validation: "nanoid",
          code: Z.invalid_string,
          message: f.message
        }), r.dirty());
      else if (f.kind === "cuid")
        Cp.test(i.data) || (o = this._getOrReturnCtx(i, o), G(o, {
          validation: "cuid",
          code: Z.invalid_string,
          message: f.message
        }), r.dirty());
      else if (f.kind === "cuid2")
        Rp.test(i.data) || (o = this._getOrReturnCtx(i, o), G(o, {
          validation: "cuid2",
          code: Z.invalid_string,
          message: f.message
        }), r.dirty());
      else if (f.kind === "ulid")
        Dp.test(i.data) || (o = this._getOrReturnCtx(i, o), G(o, {
          validation: "ulid",
          code: Z.invalid_string,
          message: f.message
        }), r.dirty());
      else if (f.kind === "url")
        try {
          new URL(i.data);
        } catch {
          o = this._getOrReturnCtx(i, o), G(o, {
            validation: "url",
            code: Z.invalid_string,
            message: f.message
          }), r.dirty();
        }
      else f.kind === "regex" ? (f.regex.lastIndex = 0, f.regex.test(i.data) || (o = this._getOrReturnCtx(i, o), G(o, {
        validation: "regex",
        code: Z.invalid_string,
        message: f.message
      }), r.dirty())) : f.kind === "trim" ? i.data = i.data.trim() : f.kind === "includes" ? i.data.includes(f.value, f.position) || (o = this._getOrReturnCtx(i, o), G(o, {
        code: Z.invalid_string,
        validation: { includes: f.value, position: f.position },
        message: f.message
      }), r.dirty()) : f.kind === "toLowerCase" ? i.data = i.data.toLowerCase() : f.kind === "toUpperCase" ? i.data = i.data.toUpperCase() : f.kind === "startsWith" ? i.data.startsWith(f.value) || (o = this._getOrReturnCtx(i, o), G(o, {
        code: Z.invalid_string,
        validation: { startsWith: f.value },
        message: f.message
      }), r.dirty()) : f.kind === "endsWith" ? i.data.endsWith(f.value) || (o = this._getOrReturnCtx(i, o), G(o, {
        code: Z.invalid_string,
        validation: { endsWith: f.value },
        message: f.message
      }), r.dirty()) : f.kind === "datetime" ? Kp(f).test(i.data) || (o = this._getOrReturnCtx(i, o), G(o, {
        code: Z.invalid_string,
        validation: "datetime",
        message: f.message
      }), r.dirty()) : f.kind === "date" ? Gp.test(i.data) || (o = this._getOrReturnCtx(i, o), G(o, {
        code: Z.invalid_string,
        validation: "date",
        message: f.message
      }), r.dirty()) : f.kind === "time" ? Qp(f).test(i.data) || (o = this._getOrReturnCtx(i, o), G(o, {
        code: Z.invalid_string,
        validation: "time",
        message: f.message
      }), r.dirty()) : f.kind === "duration" ? qp.test(i.data) || (o = this._getOrReturnCtx(i, o), G(o, {
        validation: "duration",
        code: Z.invalid_string,
        message: f.message
      }), r.dirty()) : f.kind === "ip" ? $p(i.data, f.version) || (o = this._getOrReturnCtx(i, o), G(o, {
        validation: "ip",
        code: Z.invalid_string,
        message: f.message
      }), r.dirty()) : f.kind === "jwt" ? Jp(i.data, f.alg) || (o = this._getOrReturnCtx(i, o), G(o, {
        validation: "jwt",
        code: Z.invalid_string,
        message: f.message
      }), r.dirty()) : f.kind === "cidr" ? Fp(i.data, f.version) || (o = this._getOrReturnCtx(i, o), G(o, {
        validation: "cidr",
        code: Z.invalid_string,
        message: f.message
      }), r.dirty()) : f.kind === "base64" ? Xp.test(i.data) || (o = this._getOrReturnCtx(i, o), G(o, {
        validation: "base64",
        code: Z.invalid_string,
        message: f.message
      }), r.dirty()) : f.kind === "base64url" ? Lp.test(i.data) || (o = this._getOrReturnCtx(i, o), G(o, {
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
function Wp(s, i) {
  const c = (s.toString().split(".")[1] || "").length, r = (i.toString().split(".")[1] || "").length, o = c > r ? c : r, f = Number.parseInt(s.toFixed(o).replace(".", "")), h = Number.parseInt(i.toFixed(o).replace(".", ""));
  return f % h / 10 ** o;
}
class ll extends ze {
  constructor() {
    super(...arguments), this.min = this.gte, this.max = this.lte, this.step = this.multipleOf;
  }
  _parse(i) {
    if (this._def.coerce && (i.data = Number(i.data)), this._getType(i) !== J.number) {
      const f = this._getOrReturnCtx(i);
      return G(f, {
        code: Z.invalid_type,
        expected: J.number,
        received: f.parsedType
      }), re;
    }
    let r;
    const o = new At();
    for (const f of this._def.checks)
      f.kind === "int" ? je.isInteger(i.data) || (r = this._getOrReturnCtx(i, r), G(r, {
        code: Z.invalid_type,
        expected: "integer",
        received: "float",
        message: f.message
      }), o.dirty()) : f.kind === "min" ? (f.inclusive ? i.data < f.value : i.data <= f.value) && (r = this._getOrReturnCtx(i, r), G(r, {
        code: Z.too_small,
        minimum: f.value,
        type: "number",
        inclusive: f.inclusive,
        exact: !1,
        message: f.message
      }), o.dirty()) : f.kind === "max" ? (f.inclusive ? i.data > f.value : i.data >= f.value) && (r = this._getOrReturnCtx(i, r), G(r, {
        code: Z.too_big,
        maximum: f.value,
        type: "number",
        inclusive: f.inclusive,
        exact: !1,
        message: f.message
      }), o.dirty()) : f.kind === "multipleOf" ? Wp(i.data, f.value) !== 0 && (r = this._getOrReturnCtx(i, r), G(r, {
        code: Z.not_multiple_of,
        multipleOf: f.value,
        message: f.message
      }), o.dirty()) : f.kind === "finite" ? Number.isFinite(i.data) || (r = this._getOrReturnCtx(i, r), G(r, {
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
    return new ll({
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
    return new ll({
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
ll.create = (s) => new ll({
  checks: [],
  typeName: oe.ZodNumber,
  coerce: s?.coerce || !1,
  ...ye(s)
});
class ss extends ze {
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
    const o = new At();
    for (const f of this._def.checks)
      f.kind === "min" ? (f.inclusive ? i.data < f.value : i.data <= f.value) && (r = this._getOrReturnCtx(i, r), G(r, {
        code: Z.too_small,
        type: "bigint",
        minimum: f.value,
        inclusive: f.inclusive,
        message: f.message
      }), o.dirty()) : f.kind === "max" ? (f.inclusive ? i.data > f.value : i.data >= f.value) && (r = this._getOrReturnCtx(i, r), G(r, {
        code: Z.too_big,
        type: "bigint",
        maximum: f.value,
        inclusive: f.inclusive,
        message: f.message
      }), o.dirty()) : f.kind === "multipleOf" ? i.data % f.value !== BigInt(0) && (r = this._getOrReturnCtx(i, r), G(r, {
        code: Z.not_multiple_of,
        multipleOf: f.value,
        message: f.message
      }), o.dirty()) : je.assertNever(f);
    return { status: o.value, value: i.data };
  }
  _getInvalidInput(i) {
    const c = this._getOrReturnCtx(i);
    return G(c, {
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
    return new ss({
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
    return new ss({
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
ss.create = (s) => new ss({
  checks: [],
  typeName: oe.ZodBigInt,
  coerce: s?.coerce ?? !1,
  ...ye(s)
});
class Xo extends ze {
  _parse(i) {
    if (this._def.coerce && (i.data = !!i.data), this._getType(i) !== J.boolean) {
      const r = this._getOrReturnCtx(i);
      return G(r, {
        code: Z.invalid_type,
        expected: J.boolean,
        received: r.parsedType
      }), re;
    }
    return rn(i.data);
  }
}
Xo.create = (s) => new Xo({
  typeName: oe.ZodBoolean,
  coerce: s?.coerce || !1,
  ...ye(s)
});
class Vu extends ze {
  _parse(i) {
    if (this._def.coerce && (i.data = new Date(i.data)), this._getType(i) !== J.date) {
      const f = this._getOrReturnCtx(i);
      return G(f, {
        code: Z.invalid_type,
        expected: J.date,
        received: f.parsedType
      }), re;
    }
    if (Number.isNaN(i.data.getTime())) {
      const f = this._getOrReturnCtx(i);
      return G(f, {
        code: Z.invalid_date
      }), re;
    }
    const r = new At();
    let o;
    for (const f of this._def.checks)
      f.kind === "min" ? i.data.getTime() < f.value && (o = this._getOrReturnCtx(i, o), G(o, {
        code: Z.too_small,
        message: f.message,
        inclusive: !0,
        exact: !1,
        minimum: f.value,
        type: "date"
      }), r.dirty()) : f.kind === "max" ? i.data.getTime() > f.value && (o = this._getOrReturnCtx(i, o), G(o, {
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
    return new Vu({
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
Vu.create = (s) => new Vu({
  checks: [],
  coerce: s?.coerce || !1,
  typeName: oe.ZodDate,
  ...ye(s)
});
class Yg extends ze {
  _parse(i) {
    if (this._getType(i) !== J.symbol) {
      const r = this._getOrReturnCtx(i);
      return G(r, {
        code: Z.invalid_type,
        expected: J.symbol,
        received: r.parsedType
      }), re;
    }
    return rn(i.data);
  }
}
Yg.create = (s) => new Yg({
  typeName: oe.ZodSymbol,
  ...ye(s)
});
class Lo extends ze {
  _parse(i) {
    if (this._getType(i) !== J.undefined) {
      const r = this._getOrReturnCtx(i);
      return G(r, {
        code: Z.invalid_type,
        expected: J.undefined,
        received: r.parsedType
      }), re;
    }
    return rn(i.data);
  }
}
Lo.create = (s) => new Lo({
  typeName: oe.ZodUndefined,
  ...ye(s)
});
class Go extends ze {
  _parse(i) {
    if (this._getType(i) !== J.null) {
      const r = this._getOrReturnCtx(i);
      return G(r, {
        code: Z.invalid_type,
        expected: J.null,
        received: r.parsedType
      }), re;
    }
    return rn(i.data);
  }
}
Go.create = (s) => new Go({
  typeName: oe.ZodNull,
  ...ye(s)
});
class Zg extends ze {
  constructor() {
    super(...arguments), this._any = !0;
  }
  _parse(i) {
    return rn(i.data);
  }
}
Zg.create = (s) => new Zg({
  typeName: oe.ZodAny,
  ...ye(s)
});
class Vg extends ze {
  constructor() {
    super(...arguments), this._unknown = !0;
  }
  _parse(i) {
    return rn(i.data);
  }
}
Vg.create = (s) => new Vg({
  typeName: oe.ZodUnknown,
  ...ye(s)
});
class Ra extends ze {
  _parse(i) {
    const c = this._getOrReturnCtx(i);
    return G(c, {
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
class Xg extends ze {
  _parse(i) {
    if (this._getType(i) !== J.undefined) {
      const r = this._getOrReturnCtx(i);
      return G(r, {
        code: Z.invalid_type,
        expected: J.void,
        received: r.parsedType
      }), re;
    }
    return rn(i.data);
  }
}
Xg.create = (s) => new Xg({
  typeName: oe.ZodVoid,
  ...ye(s)
});
class Nn extends ze {
  _parse(i) {
    const { ctx: c, status: r } = this._processInputParams(i), o = this._def;
    if (c.parsedType !== J.array)
      return G(c, {
        code: Z.invalid_type,
        expected: J.array,
        received: c.parsedType
      }), re;
    if (o.exactLength !== null) {
      const h = c.data.length > o.exactLength.value, m = c.data.length < o.exactLength.value;
      (h || m) && (G(c, {
        code: h ? Z.too_big : Z.too_small,
        minimum: m ? o.exactLength.value : void 0,
        maximum: h ? o.exactLength.value : void 0,
        type: "array",
        inclusive: !0,
        exact: !0,
        message: o.exactLength.message
      }), r.dirty());
    }
    if (o.minLength !== null && c.data.length < o.minLength.value && (G(c, {
      code: Z.too_small,
      minimum: o.minLength.value,
      type: "array",
      inclusive: !0,
      exact: !1,
      message: o.minLength.message
    }), r.dirty()), o.maxLength !== null && c.data.length > o.maxLength.value && (G(c, {
      code: Z.too_big,
      maximum: o.maxLength.value,
      type: "array",
      inclusive: !0,
      exact: !1,
      message: o.maxLength.message
    }), r.dirty()), c.common.async)
      return Promise.all([...c.data].map((h, m) => o.type._parseAsync(new Cn(c, h, c.path, m)))).then((h) => At.mergeArray(r, h));
    const f = [...c.data].map((h, m) => o.type._parseSync(new Cn(c, h, c.path, m)));
    return At.mergeArray(r, f);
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
function nl(s) {
  if (s instanceof st) {
    const i = {};
    for (const c in s.shape) {
      const r = s.shape[c];
      i[c] = Wn.create(nl(r));
    }
    return new st({
      ...s._def,
      shape: () => i
    });
  } else return s instanceof Nn ? new Nn({
    ...s._def,
    type: nl(s.element)
  }) : s instanceof Wn ? Wn.create(nl(s.unwrap())) : s instanceof ci ? ci.create(nl(s.unwrap())) : s instanceof li ? li.create(s.items.map((i) => nl(i))) : s;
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
      return G(y, {
        code: Z.invalid_type,
        expected: J.object,
        received: y.parsedType
      }), re;
    }
    const { status: r, ctx: o } = this._processInputParams(i), { shape: f, keys: h } = this._getCached(), m = [];
    if (!(this._def.catchall instanceof Ra && this._def.unknownKeys === "strip"))
      for (const y in o.data)
        h.includes(y) || m.push(y);
    const p = [];
    for (const y of h) {
      const S = f[y], g = o.data[y];
      p.push({
        key: { status: "valid", value: y },
        value: S._parse(new Cn(o, g, o.path, y)),
        alwaysSet: y in o.data
      });
    }
    if (this._def.catchall instanceof Ra) {
      const y = this._def.unknownKeys;
      if (y === "passthrough")
        for (const S of m)
          p.push({
            key: { status: "valid", value: S },
            value: { status: "valid", value: o.data[S] }
          });
      else if (y === "strict")
        m.length > 0 && (G(o, {
          code: Z.unrecognized_keys,
          keys: m
        }), r.dirty());
      else if (y !== "strip") throw new Error("Internal ZodObject error: invalid unknownKeys value.");
    } else {
      const y = this._def.catchall;
      for (const S of m) {
        const g = o.data[S];
        p.push({
          key: { status: "valid", value: S },
          value: y._parse(
            new Cn(o, g, o.path, S)
            //, ctx.child(key), value, getParsedType(value)
          ),
          alwaysSet: S in o.data
        });
      }
    }
    return o.common.async ? Promise.resolve().then(async () => {
      const y = [];
      for (const S of p) {
        const g = await S.key, x = await S.value;
        y.push({
          key: g,
          value: x,
          alwaysSet: S.alwaysSet
        });
      }
      return y;
    }).then((y) => At.mergeObjectSync(r, y)) : At.mergeObjectSync(r, p);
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
    return nl(this);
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
    return fv(je.objectKeys(this.shape));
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
class Xu extends ze {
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
      return G(c, {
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
      for (const p of r) {
        const y = {
          ...c,
          common: {
            ...c.common,
            issues: []
          },
          parent: null
        }, S = p._parseSync({
          data: c.data,
          path: c.path,
          parent: y
        });
        if (S.status === "valid")
          return S;
        S.status === "dirty" && !f && (f = { result: S, ctx: y }), y.common.issues.length && h.push(y.common.issues);
      }
      if (f)
        return c.common.issues.push(...f.ctx.common.issues), f.result;
      const m = h.map((p) => new Pn(p));
      return G(c, {
        code: Z.invalid_union,
        unionErrors: m
      }), re;
    }
  }
  get options() {
    return this._def.options;
  }
}
Xu.create = (s, i) => new Xu({
  options: s,
  typeName: oe.ZodUnion,
  ...ye(i)
});
const $n = (s) => s instanceof Ko ? $n(s.schema) : s instanceof ui ? $n(s.innerType()) : s instanceof Qu ? [s.value] : s instanceof si ? s.options : s instanceof $o ? je.objectValues(s.enum) : s instanceof $u ? $n(s._def.innerType) : s instanceof Lo ? [void 0] : s instanceof Go ? [null] : s instanceof Wn ? [void 0, ...$n(s.unwrap())] : s instanceof ci ? [null, ...$n(s.unwrap())] : s instanceof dv || s instanceof Fu ? $n(s.unwrap()) : s instanceof Ju ? $n(s._def.innerType) : [];
class tf extends ze {
  _parse(i) {
    const { ctx: c } = this._processInputParams(i);
    if (c.parsedType !== J.object)
      return G(c, {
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
    }) : (G(c, {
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
    return new tf({
      typeName: oe.ZodDiscriminatedUnion,
      discriminator: i,
      options: c,
      optionsMap: o,
      ...ye(r)
    });
  }
}
function Qo(s, i) {
  const c = Ca(s), r = Ca(i);
  if (s === i)
    return { valid: !0, data: s };
  if (c === J.object && r === J.object) {
    const o = je.objectKeys(i), f = je.objectKeys(s).filter((m) => o.indexOf(m) !== -1), h = { ...s, ...i };
    for (const m of f) {
      const p = Qo(s[m], i[m]);
      if (!p.valid)
        return { valid: !1 };
      h[m] = p.data;
    }
    return { valid: !0, data: h };
  } else if (c === J.array && r === J.array) {
    if (s.length !== i.length)
      return { valid: !1 };
    const o = [];
    for (let f = 0; f < s.length; f++) {
      const h = s[f], m = i[f], p = Qo(h, m);
      if (!p.valid)
        return { valid: !1 };
      o.push(p.data);
    }
    return { valid: !0, data: o };
  } else return c === J.date && r === J.date && +s == +i ? { valid: !0, data: s } : { valid: !1 };
}
class Lu extends ze {
  _parse(i) {
    const { status: c, ctx: r } = this._processInputParams(i), o = (f, h) => {
      if (Ig(f) || Ig(h))
        return re;
      const m = Qo(f.value, h.value);
      return m.valid ? ((Bg(f) || Bg(h)) && c.dirty(), { status: c.value, value: m.data }) : (G(r, {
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
Lu.create = (s, i, c) => new Lu({
  left: s,
  right: i,
  typeName: oe.ZodIntersection,
  ...ye(c)
});
class li extends ze {
  _parse(i) {
    const { status: c, ctx: r } = this._processInputParams(i);
    if (r.parsedType !== J.array)
      return G(r, {
        code: Z.invalid_type,
        expected: J.array,
        received: r.parsedType
      }), re;
    if (r.data.length < this._def.items.length)
      return G(r, {
        code: Z.too_small,
        minimum: this._def.items.length,
        inclusive: !0,
        exact: !1,
        type: "array"
      }), re;
    !this._def.rest && r.data.length > this._def.items.length && (G(r, {
      code: Z.too_big,
      maximum: this._def.items.length,
      inclusive: !0,
      exact: !1,
      type: "array"
    }), c.dirty());
    const f = [...r.data].map((h, m) => {
      const p = this._def.items[m] || this._def.rest;
      return p ? p._parse(new Cn(r, h, r.path, m)) : null;
    }).filter((h) => !!h);
    return r.common.async ? Promise.all(f).then((h) => At.mergeArray(c, h)) : At.mergeArray(c, f);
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
class Gu extends ze {
  get keySchema() {
    return this._def.keyType;
  }
  get valueSchema() {
    return this._def.valueType;
  }
  _parse(i) {
    const { status: c, ctx: r } = this._processInputParams(i);
    if (r.parsedType !== J.object)
      return G(r, {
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
    return r.common.async ? At.mergeObjectAsync(c, o) : At.mergeObjectSync(c, o);
  }
  get element() {
    return this._def.valueType;
  }
  static create(i, c, r) {
    return c instanceof ze ? new Gu({
      keyType: i,
      valueType: c,
      typeName: oe.ZodRecord,
      ...ye(r)
    }) : new Gu({
      keyType: Fn.create(),
      valueType: i,
      typeName: oe.ZodRecord,
      ...ye(c)
    });
  }
}
class Lg extends ze {
  get keySchema() {
    return this._def.keyType;
  }
  get valueSchema() {
    return this._def.valueType;
  }
  _parse(i) {
    const { status: c, ctx: r } = this._processInputParams(i);
    if (r.parsedType !== J.map)
      return G(r, {
        code: Z.invalid_type,
        expected: J.map,
        received: r.parsedType
      }), re;
    const o = this._def.keyType, f = this._def.valueType, h = [...r.data.entries()].map(([m, p], y) => ({
      key: o._parse(new Cn(r, m, r.path, [y, "key"])),
      value: f._parse(new Cn(r, p, r.path, [y, "value"]))
    }));
    if (r.common.async) {
      const m = /* @__PURE__ */ new Map();
      return Promise.resolve().then(async () => {
        for (const p of h) {
          const y = await p.key, S = await p.value;
          if (y.status === "aborted" || S.status === "aborted")
            return re;
          (y.status === "dirty" || S.status === "dirty") && c.dirty(), m.set(y.value, S.value);
        }
        return { status: c.value, value: m };
      });
    } else {
      const m = /* @__PURE__ */ new Map();
      for (const p of h) {
        const y = p.key, S = p.value;
        if (y.status === "aborted" || S.status === "aborted")
          return re;
        (y.status === "dirty" || S.status === "dirty") && c.dirty(), m.set(y.value, S.value);
      }
      return { status: c.value, value: m };
    }
  }
}
Lg.create = (s, i, c) => new Lg({
  valueType: i,
  keyType: s,
  typeName: oe.ZodMap,
  ...ye(c)
});
class us extends ze {
  _parse(i) {
    const { status: c, ctx: r } = this._processInputParams(i);
    if (r.parsedType !== J.set)
      return G(r, {
        code: Z.invalid_type,
        expected: J.set,
        received: r.parsedType
      }), re;
    const o = this._def;
    o.minSize !== null && r.data.size < o.minSize.value && (G(r, {
      code: Z.too_small,
      minimum: o.minSize.value,
      type: "set",
      inclusive: !0,
      exact: !1,
      message: o.minSize.message
    }), c.dirty()), o.maxSize !== null && r.data.size > o.maxSize.value && (G(r, {
      code: Z.too_big,
      maximum: o.maxSize.value,
      type: "set",
      inclusive: !0,
      exact: !1,
      message: o.maxSize.message
    }), c.dirty());
    const f = this._def.valueType;
    function h(p) {
      const y = /* @__PURE__ */ new Set();
      for (const S of p) {
        if (S.status === "aborted")
          return re;
        S.status === "dirty" && c.dirty(), y.add(S.value);
      }
      return { status: c.value, value: y };
    }
    const m = [...r.data.values()].map((p, y) => f._parse(new Cn(r, p, r.path, y)));
    return r.common.async ? Promise.all(m).then((p) => h(p)) : h(m);
  }
  min(i, c) {
    return new us({
      ...this._def,
      minSize: { value: i, message: te.toString(c) }
    });
  }
  max(i, c) {
    return new us({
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
us.create = (s, i) => new us({
  valueType: s,
  minSize: null,
  maxSize: null,
  typeName: oe.ZodSet,
  ...ye(i)
});
class Ko extends ze {
  get schema() {
    return this._def.getter();
  }
  _parse(i) {
    const { ctx: c } = this._processInputParams(i);
    return this._def.getter()._parse({ data: c.data, path: c.path, parent: c });
  }
}
Ko.create = (s, i) => new Ko({
  getter: s,
  typeName: oe.ZodLazy,
  ...ye(i)
});
class Qu extends ze {
  _parse(i) {
    if (i.data !== this._def.value) {
      const c = this._getOrReturnCtx(i);
      return G(c, {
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
Qu.create = (s, i) => new Qu({
  value: s,
  typeName: oe.ZodLiteral,
  ...ye(i)
});
function fv(s, i) {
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
      return G(c, {
        expected: je.joinValues(r),
        received: c.parsedType,
        code: Z.invalid_type
      }), re;
    }
    if (this._cache || (this._cache = new Set(this._def.values)), !this._cache.has(i.data)) {
      const c = this._getOrReturnCtx(i), r = this._def.values;
      return G(c, {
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
si.create = fv;
class $o extends ze {
  _parse(i) {
    const c = je.getValidEnumValues(this._def.values), r = this._getOrReturnCtx(i);
    if (r.parsedType !== J.string && r.parsedType !== J.number) {
      const o = je.objectValues(c);
      return G(r, {
        expected: je.joinValues(o),
        received: r.parsedType,
        code: Z.invalid_type
      }), re;
    }
    if (this._cache || (this._cache = new Set(je.getValidEnumValues(this._def.values))), !this._cache.has(i.data)) {
      const o = je.objectValues(c);
      return G(r, {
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
$o.create = (s, i) => new $o({
  values: s,
  typeName: oe.ZodNativeEnum,
  ...ye(i)
});
class Ku extends ze {
  unwrap() {
    return this._def.type;
  }
  _parse(i) {
    const { ctx: c } = this._processInputParams(i);
    if (c.parsedType !== J.promise && c.common.async === !1)
      return G(c, {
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
Ku.create = (s, i) => new Ku({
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
        G(r, h), h.fatal ? c.abort() : c.dirty();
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
          const p = await this._def.schema._parseAsync({
            data: m,
            path: r.path,
            parent: r
          });
          return p.status === "aborted" ? re : p.status === "dirty" || c.value === "dirty" ? as(p.value) : p;
        });
      {
        if (c.value === "aborted")
          return re;
        const m = this._def.schema._parseSync({
          data: h,
          path: r.path,
          parent: r
        });
        return m.status === "aborted" ? re : m.status === "dirty" || c.value === "dirty" ? as(m.value) : m;
      }
    }
    if (o.type === "refinement") {
      const h = (m) => {
        const p = o.refinement(m, f);
        if (r.common.async)
          return Promise.resolve(p);
        if (p instanceof Promise)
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
        if (!il(h))
          return re;
        const m = o.transform(h.value, f);
        if (m instanceof Promise)
          throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");
        return { status: c.value, value: m };
      } else
        return this._def.schema._parseAsync({ data: r.data, path: r.path, parent: r }).then((h) => il(h) ? Promise.resolve(o.transform(h.value, f)).then((m) => ({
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
class $u extends ze {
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
$u.create = (s, i) => new $u({
  innerType: s,
  typeName: oe.ZodDefault,
  defaultValue: typeof i.default == "function" ? i.default : () => i.default,
  ...ye(i)
});
class Ju extends ze {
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
    return Zu(o) ? o.then((f) => ({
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
Ju.create = (s, i) => new Ju({
  innerType: s,
  typeName: oe.ZodCatch,
  catchValue: typeof i.catch == "function" ? i.catch : () => i.catch,
  ...ye(i)
});
class Gg extends ze {
  _parse(i) {
    if (this._getType(i) !== J.nan) {
      const r = this._getOrReturnCtx(i);
      return G(r, {
        code: Z.invalid_type,
        expected: J.nan,
        received: r.parsedType
      }), re;
    }
    return { status: "valid", value: i.data };
  }
}
Gg.create = (s) => new Gg({
  typeName: oe.ZodNaN,
  ...ye(s)
});
class dv extends ze {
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
class nf extends ze {
  _parse(i) {
    const { status: c, ctx: r } = this._processInputParams(i);
    if (r.common.async)
      return (async () => {
        const f = await this._def.in._parseAsync({
          data: r.data,
          path: r.path,
          parent: r
        });
        return f.status === "aborted" ? re : f.status === "dirty" ? (c.dirty(), as(f.value)) : this._def.out._parseAsync({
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
    return new nf({
      in: i,
      out: c,
      typeName: oe.ZodPipeline
    });
  }
}
class Fu extends ze {
  _parse(i) {
    const c = this._def.innerType._parse(i), r = (o) => (il(o) && (o.value = Object.freeze(o.value)), o);
    return Zu(c) ? c.then((o) => r(o)) : r(c);
  }
  unwrap() {
    return this._def.innerType;
  }
}
Fu.create = (s, i) => new Fu({
  innerType: s,
  typeName: oe.ZodReadonly,
  ...ye(i)
});
var oe;
(function(s) {
  s.ZodString = "ZodString", s.ZodNumber = "ZodNumber", s.ZodNaN = "ZodNaN", s.ZodBigInt = "ZodBigInt", s.ZodBoolean = "ZodBoolean", s.ZodDate = "ZodDate", s.ZodSymbol = "ZodSymbol", s.ZodUndefined = "ZodUndefined", s.ZodNull = "ZodNull", s.ZodAny = "ZodAny", s.ZodUnknown = "ZodUnknown", s.ZodNever = "ZodNever", s.ZodVoid = "ZodVoid", s.ZodArray = "ZodArray", s.ZodObject = "ZodObject", s.ZodUnion = "ZodUnion", s.ZodDiscriminatedUnion = "ZodDiscriminatedUnion", s.ZodIntersection = "ZodIntersection", s.ZodTuple = "ZodTuple", s.ZodRecord = "ZodRecord", s.ZodMap = "ZodMap", s.ZodSet = "ZodSet", s.ZodFunction = "ZodFunction", s.ZodLazy = "ZodLazy", s.ZodLiteral = "ZodLiteral", s.ZodEnum = "ZodEnum", s.ZodEffects = "ZodEffects", s.ZodNativeEnum = "ZodNativeEnum", s.ZodOptional = "ZodOptional", s.ZodNullable = "ZodNullable", s.ZodDefault = "ZodDefault", s.ZodCatch = "ZodCatch", s.ZodPromise = "ZodPromise", s.ZodBranded = "ZodBranded", s.ZodPipeline = "ZodPipeline", s.ZodReadonly = "ZodReadonly";
})(oe || (oe = {}));
const Jn = Fn.create, cn = ll.create, cs = Xo.create;
Ra.create;
const ls = Nn.create, wt = st.create;
Xu.create;
const Jo = tf.create;
Lu.create;
li.create;
const jt = Gu.create, ii = Qu.create, Wu = si.create;
Ku.create;
Wn.create;
ci.create;
const rs = cn().int().nonnegative().finite(), Ho = wt({
  x: cn().finite(),
  y: cn().finite()
}), hv = wt({
  width: cn().positive().finite(),
  height: cn().positive().finite()
}), Bu = wt({
  startMs: rs,
  endMs: rs
}).refine((s) => s.endMs > s.startMs, {
  message: "TimeRange endMs must be strictly greater than startMs"
}), Pp = wt({
  position: Ho,
  size: hv,
  scale: Ho.optional(),
  rotationDeg: cn().finite(),
  flipX: cs(),
  flipY: cs(),
  anchor: Ho
}), e1 = wt({
  canvas: hv,
  frameRate: wt({
    numerator: cn().int().positive(),
    denominator: cn().int().positive()
  }),
  language: Jn().min(1),
  titleSafeGuides: cs()
}), Ut = Jn().min(1), kt = wt({ id: Ut }), Yu = kt.extend({ name: Jn() }), Pu = ls(Ut), t1 = Wu(["visual", "interactive", "audio"]), n1 = Yu.extend({
  duration: Jo("mode", [
    wt({ mode: ii("auto") }),
    wt({ mode: ii("fixed"), endMs: rs.gt(0) })
  ]),
  background: Jo("kind", [
    wt({ kind: ii("solid"), color: Jn() }),
    wt({ kind: ii("asset"), assetId: Ut, fit: Wu(["fit", "fill", "stretch"]) })
  ]),
  trackOrder: Pu,
  scheduledActionOrder: Pu,
  markers: ls(kt)
}), a1 = Jo("kind", [
  kt.extend({ kind: ii("visual"), trackId: Ut, objectId: Ut, range: Bu }),
  kt.extend({ kind: ii("interactive"), trackId: Ut, activityId: Ut, range: Bu }),
  kt.extend({
    kind: ii("audio"),
    trackId: Ut,
    assetId: Ut,
    range: Bu,
    settings: wt({
      sourceRange: Bu,
      playbackRate: cn().positive().finite(),
      volume: cn().finite(),
      muted: cs(),
      loop: cs(),
      fadeInMs: rs,
      fadeOutMs: rs
    })
  })
]), Qg = kt.extend({ mode: Wu(["sequence", "parallel"]), actionIds: Pu, wait: Wu(["none", "all"]) }), i1 = wt({
  schemaVersion: cn().int().positive(),
  id: Jn().min(1),
  revision: cn().int().nonnegative(),
  name: Jn().min(1).max(120),
  createdAt: Jn().min(1),
  updatedAt: Jn().min(1),
  settings: e1,
  sceneOrder: ls(Jn()),
  scenes: jt(n1),
  assets: jt(kt),
  artworks: jt(kt),
  poses: jt(kt),
  animations: jt(kt),
  objects: jt(Yu.extend({ sceneId: Ut, transform: Pp, kind: Ut })),
  tracks: jt(Yu.extend({ sceneId: Ut, kind: t1, clipOrder: Pu })),
  clips: jt(a1),
  activities: jt(kt),
  actions: jt(kt),
  rules: jt(Yu.extend({ sceneId: Ut, trigger: wt({ kind: Ut }), then: ls(Qg), otherwise: ls(Qg) })),
  variables: jt(kt),
  lists: jt(kt),
  timers: jt(kt)
});
function l1(s) {
  const i = [], c = i1.safeParse(s);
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
  s.schemaVersion > is && i.push({
    code: "UNSUPPORTED_FUTURE_SCHEMA",
    severity: "error",
    message: \`Schema version \${s.schemaVersion} is newer than supported version \${is}\`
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
      for (const p of m.clipOrder) {
        const y = s.clips[p];
        if (!y) {
          i.push({
            code: "MISSING_CLIP",
            severity: "error",
            message: \`Clip \${p} missing in track "\${m.name}"\`,
            entityId: p
          });
          continue;
        }
        y.kind !== m.kind && i.push({
          code: "TRACK_CLIP_KIND_MISMATCH",
          severity: "error",
          message: \`Clip \${p} (\${y.kind}) does not match track \${h} (\${m.kind})\`,
          entityId: p
        }), (!Number.isInteger(y.range.startMs) || !Number.isInteger(y.range.endMs) || y.range.endMs <= y.range.startMs) && i.push({
          code: "INVALID_CLIP_RANGE",
          severity: "error",
          message: \`Clip \${p} has invalid range [\${y.range.startMs}, \${y.range.endMs})\`,
          entityId: p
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
function s1(s) {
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
  if (c > is)
    return {
      ok: !1,
      diagnostics: [
        {
          code: "UNSUPPORTED_FUTURE_SCHEMA",
          severity: "error",
          message: \`Project schemaVersion \${c} is newer than supported \${is}\`
        }
      ]
    };
  c < 1 && (i.schemaVersion = 1, i.scenes = i.scenes ?? {}, i.assets = i.assets ?? {}, i.artworks = i.artworks ?? {}, i.poses = i.poses ?? {}, i.animations = i.animations ?? {}, i.objects = i.objects ?? {}, i.tracks = i.tracks ?? {}, i.clips = i.clips ?? {}, i.activities = i.activities ?? {}, i.actions = i.actions ?? {}, i.rules = i.rules ?? {}, i.variables = i.variables ?? {}, i.lists = i.lists ?? {}, i.timers = i.timers ?? {});
  const r = l1(i);
  return r.some((f) => f.severity === "error") ? { ok: !1, diagnostics: r } : {
    ok: !0,
    document: i,
    migratedFrom: c !== is ? c : void 0,
    diagnostics: r
  };
}
var Ne = ef();
const u1 = /* @__PURE__ */ yp(Ne);
function c1({ states: s, width: i, height: c, included: r }) {
  const o = Ne.useId();
  let f;
  for (const D of r) {
    const I = s[D];
    I?.highlight?.style === "spotlight" && I.visible && I.inClipLifetime && I.opacity > 0 && I.highlight.priority > (f?.highlight?.priority ?? -1) && (f = I);
  }
  if (!f?.highlight) return null;
  const { transform: h, highlight: m } = f, { x: p, y } = h.position, S = h.size.width, g = h.size.height, x = p + S / 2, T = y + g / 2, b = \`translate(\${f.offsetX} \${f.offsetY}) rotate(\${h.rotationDeg + f.offsetRotationDeg} \${x} \${T}) translate(\${x} \${T}) scale(\${f.squashX} \${f.squashY}) translate(\${-x} \${-T})\`;
  return /* @__PURE__ */ N.jsxs("g", { "data-highlight": "spotlight", pointerEvents: "none", "aria-hidden": "true", children: [
    /* @__PURE__ */ N.jsx("defs", { children: /* @__PURE__ */ N.jsxs("mask", { id: o, maskUnits: "userSpaceOnUse", x: 0, y: 0, width: i, height: c, children: [
      /* @__PURE__ */ N.jsx("rect", { width: i, height: c, fill: "white" }),
      /* @__PURE__ */ N.jsx(
        "rect",
        {
          x: p - m.width,
          y: y - m.width,
          width: S + 2 * m.width,
          height: g + 2 * m.width,
          rx: m.width,
          transform: b,
          fill: "black"
        }
      )
    ] }) }),
    /* @__PURE__ */ N.jsx("rect", { width: i, height: c, fill: m.color, opacity: m.intensity, mask: "url(#" + o + ")" })
  ] });
}
function r1({ effect: s, transform: i }) {
  const c = Ne.useId();
  if (s.style === "spotlight") return null;
  const { x: r, y: o } = i.position, { width: f, height: h } = i.size, m = Math.max(3, s.width), p = { x: r - m, y: o - m, width: f + 2 * m, height: h + 2 * m }, y = /* @__PURE__ */ N.jsx("rect", { ...p, rx: Math.min(m * 2, f / 4, h / 4) });
  return /* @__PURE__ */ N.jsx("g", { "data-highlight": s.style, pointerEvents: "none", "aria-hidden": "true", opacity: s.intensity, stroke: s.color, strokeWidth: s.width, fill: "none", children: s.style === "circle" ? /* @__PURE__ */ N.jsx("ellipse", { cx: r + f / 2, cy: o + h / 2, rx: f / 2 + m, ry: h / 2 + m }) : s.style === "underline" ? /* @__PURE__ */ N.jsx("path", { d: \`M \${r} \${o + h + m} h \${f}\`, strokeLinecap: "round" }) : s.style === "fill" ? /* @__PURE__ */ N.jsx("rect", { ...p, rx: m, stroke: "none", fill: s.color, fillOpacity: 0.38 }) : s.style === "glow" ? /* @__PURE__ */ N.jsxs(N.Fragment, { children: [
    /* @__PURE__ */ N.jsx("defs", { children: /* @__PURE__ */ N.jsx("filter", { id: c, x: "-60%", y: "-60%", width: "220%", height: "220%", children: /* @__PURE__ */ N.jsx("feGaussianBlur", { stdDeviation: m }) }) }),
    /* @__PURE__ */ N.jsx("g", { strokeWidth: s.width * 2, filter: "url(#" + c + ")", children: y }),
    y
  ] }) : s.style === "box" ? /* @__PURE__ */ N.jsx("rect", { ...p }) : y });
}
function o1({
  activity: s,
  run: i,
  region: c,
  submit: r
}) {
  const o = Ne.useRef(null), [f, h] = Ne.useState([]), { position: m, size: p } = c.transform, y = (x) => {
    const T = x.currentTarget.getScreenCTM();
    if (!T || !o.current) return;
    const b = new DOMPoint(x.clientX, x.clientY).matrixTransform(
      T.inverse()
    );
    o.current.push({
      x: Math.max(0, Math.min(p.width, b.x)),
      y: Math.max(0, Math.min(p.height, b.y)),
      timeMs: Math.round(x.timeStamp),
      pressure: x.pressure
    }), h([...o.current]);
  }, { color: S, width: g } = s.config.brush;
  return /* @__PURE__ */ N.jsxs("g", { transform: \`translate(\${m.x} \${m.y})\`, children: [
    [...i.strokes.map((x) => x.points), f].map((x, T) => /* @__PURE__ */ N.jsx(
      "polyline",
      {
        points: x.map((b) => b.x + "," + b.y).join(" "),
        fill: "none",
        stroke: S,
        strokeWidth: g,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        pointerEvents: "none"
      },
      T
    )),
    /* @__PURE__ */ N.jsx(
      "rect",
      {
        width: p.width,
        height: p.height,
        fill: "transparent",
        className: "cs-player__drawing-area",
        onPointerDown: (x) => {
          x.isPrimary && (o.current = [], x.currentTarget.setPointerCapture(x.pointerId), y(x));
        },
        onPointerMove: y,
        onPointerUp: (x) => {
          y(x), o.current?.length && r({ points: o.current }), o.current = null, h([]);
        },
        onPointerCancel: () => {
          o.current = null, h([]);
        }
      }
    )
  ] });
}
const f1 = Ne.createContext(null);
function mv(s) {
  const i = Ne.useContext(f1), [c, r] = Ne.useState();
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
function d1({
  item: s,
  asset: i,
  sceneTime: c,
  playing: r
}) {
  const o = mv(i.source.blobId), f = Ne.useRef(null), [h, m] = Ne.useState(""), [p, y] = Ne.useState(!1), { range: S, settings: g } = s.clip, x = c - S.startMs, T = S.endMs - c, b = g.sourceRange.endMs - g.sourceRange.startMs, D = x * g.playbackRate, I = r && x >= 0 && T > 0 && b > 0 && (g.loop || D < b) && !g.muted && !s.track.audio?.muted, H = (g.sourceRange.startMs + (g.loop ? D % b : D)) / 1e3, X = Math.min(
    1,
    Math.max(
      0,
      g.volume * Math.min(
        1,
        g.fadeInMs ? x / g.fadeInMs : 1,
        g.fadeOutMs ? T / g.fadeOutMs : 1
      )
    )
  );
  return Ne.useEffect(() => {
    const U = f.current;
    !U || !p || !I || (U.volume = X, U.playbackRate = g.playbackRate, (Math.abs(U.currentTime - H) > 0.12 || U.paused) && (U.currentTime = Math.max(0, H)));
  }, [p, I, H, X, g.playbackRate]), Ne.useEffect(() => {
    const U = f.current;
    if (!U || !p || !I) return;
    let ne = !1;
    return U.play().then(() => {
      ne || m("");
    }).catch(() => {
      ne || m("Audio unavailable: " + i.name);
    }), () => {
      ne = !0, U.pause();
    };
  }, [p, I, i.name, o]), /* @__PURE__ */ N.jsxs(N.Fragment, { children: [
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
    I && h && /* @__PURE__ */ N.jsx("span", { role: "status", children: h })
  ] });
}
const h1 = (s) => s.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), gv = (...s) => s.filter((i, c, r) => !!i && i.trim() !== "" && r.indexOf(i) === c).join(" ").trim();
var m1 = {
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
const g1 = Ne.forwardRef(
  ({
    color: s = "currentColor",
    size: i = 24,
    strokeWidth: c = 2,
    absoluteStrokeWidth: r,
    className: o = "",
    children: f,
    iconNode: h,
    ...m
  }, p) => Ne.createElement(
    "svg",
    {
      ref: p,
      ...m1,
      width: i,
      height: i,
      stroke: s,
      strokeWidth: r ? Number(c) * 24 / Number(i) : c,
      className: gv("lucide", o),
      ...m
    },
    [
      ...h.map(([y, S]) => Ne.createElement(y, S)),
      ...Array.isArray(f) ? f : [f]
    ]
  )
);
const fs = (s, i) => {
  const c = Ne.forwardRef(
    ({ className: r, ...o }, f) => Ne.createElement(g1, {
      ref: f,
      iconNode: i,
      className: gv(\`lucide-\${h1(s)}\`, r),
      ...o
    })
  );
  return c.displayName = \`\${s}\`, c;
};
const v1 = [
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
], y1 = fs("Bug", v1);
const p1 = [
  ["path", { d: "M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z", key: "131961" }],
  ["path", { d: "M19 10v2a7 7 0 0 1-14 0v-2", key: "1vc78b" }],
  ["line", { x1: "12", x2: "12", y1: "19", y2: "22", key: "x3vr5v" }]
], b1 = fs("Mic", p1);
const _1 = [
  ["rect", { x: "14", y: "4", width: "4", height: "16", rx: "1", key: "zuxfzm" }],
  ["rect", { x: "6", y: "4", width: "4", height: "16", rx: "1", key: "1okwgv" }]
], S1 = fs("Pause", _1);
const x1 = [["polygon", { points: "6 3 20 12 6 21 6 3", key: "1oa8hb" }]], T1 = fs("Play", x1);
const M1 = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
], Kg = fs("RotateCcw", M1), k1 = 12, A1 = 1e3;
function E1(s, i) {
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
function os(s, i, c) {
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
      return E1(c.activities[s.activityId], s.key);
  }
}
function al(s, i, c, r = 0) {
  if (r > k1)
    return { ok: !1, code: "limit-exceeded", message: "Condition nesting exceeds limit" };
  switch (s.kind) {
    case "not": {
      const o = al(s.child, i, c, r + 1);
      return o.ok ? { ok: !0, value: !o.value } : o;
    }
    case "all": {
      if (s.children.length === 0)
        return { ok: !1, code: "unsupported-operation", message: "Empty ALL condition group" };
      for (const o of s.children) {
        const f = al(o, i, c, r + 1);
        if (!f.ok) return f;
        if (!f.value) return { ok: !0, value: !1 };
      }
      return { ok: !0, value: !0 };
    }
    case "any": {
      if (s.children.length === 0)
        return { ok: !1, code: "unsupported-operation", message: "Empty ANY condition group" };
      for (const o of s.children) {
        const f = al(o, i, c, r + 1);
        if (!f.ok) return f;
        if (f.value) return { ok: !0, value: !0 };
      }
      return { ok: !0, value: !1 };
    }
    case "compare": {
      const o = os(s.left, i, c);
      if (!o.ok) return o;
      const f = os(s.right, i, c);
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
function O1(s, i, c) {
  switch (s.type) {
    case "modifyVariable": {
      const r = i.variables[s.variableId];
      if (!r) return { ok: !1, code: "missing-reference", message: \`Variable \${s.variableId} not found\` };
      const o = c.variables[s.variableId] ?? r.initial, f = os(s.value, i, c);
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
      let p = m;
      return r.min !== void 0 && (p = Math.max(r.min, p)), r.max !== void 0 && (p = Math.min(r.max, p)), c.variables[s.variableId] = p, {
        ok: !0,
        value: {
          changed: o !== p,
          dataId: s.variableId,
          previous: o,
          next: p,
          numericDelta: p - o,
          reason: o === p ? "same-value" : void 0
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
      const h = os(s.value, i, c);
      if (!h.ok) return h;
      const m = h.value;
      if (s.op === "append") {
        if (!r.allowDuplicates && o.includes(m))
          return { ok: !0, value: { changed: !1, dataId: s.listId, previous: f, next: o, reason: "duplicate-item" } };
        if (o.length >= A1)
          return { ok: !1, code: "limit-exceeded", message: "List item limit reached" };
        o.push(m);
      } else if (s.op === "removeValue") {
        const p = o.indexOf(m);
        if (p === -1)
          return { ok: !0, value: { changed: !1, dataId: s.listId, previous: f, next: o, reason: "missing-item" } };
        o.splice(p, 1);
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
function z1(s, i = "", c = "") {
  return s === void 0 ? \`\${i}—\${c}\` : Array.isArray(s) ? \`\${i}\${s.join(", ")}\${c}\` : \`\${i}\${String(s)}\${c}\`;
}
function $t(s) {
  if (typeof crypto < "u" && typeof crypto.randomUUID == "function")
    return \`\${s}_\${crypto.randomUUID().replace(/-/g, "").slice(0, 12)}\`;
  const i = Math.random().toString(36).slice(2, 10), c = Date.now().toString(36);
  return \`\${s}_\${c}\${i}\`;
}
const $g = 5e3;
function N1(s, i) {
  const c = s.scenes[i];
  if (!c) return $g;
  if (c.duration.mode === "fixed")
    return Math.max(33, Math.round(c.duration.endMs));
  let r = 0, o = !1;
  for (const f of c.trackOrder) {
    const h = s.tracks[f];
    if (!(!h || !h.enabled))
      for (const m of h.clipOrder) {
        const p = s.clips[m];
        p && (o = !0, p.range.endMs > r && (r = p.range.endMs));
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
  return o && r > 0 ? r : $g;
}
function vv(s, i) {
  const c = s.scenes[i];
  if (!c) return null;
  const r = N1(s, i), o = [], f = [], h = [], m = /* @__PURE__ */ new Set([0, r]), p = c.trackOrder.map((b) => s.tracks[b]).filter((b) => !!(b && b.kind === "visual" && b.enabled));
  let y = 0;
  for (let b = p.length - 1; b >= 0; b--) {
    const D = p[b];
    for (const I of D.clipOrder) {
      const H = s.clips[I];
      !H || H.kind !== "visual" || (o.push({
        objectId: H.objectId,
        clipId: H.id,
        trackId: D.id,
        range: { ...H.range },
        stackIndex: y++
      }), m.add(H.range.startMs), m.add(H.range.endMs));
    }
  }
  let S = 0;
  for (const b of c.trackOrder) {
    const D = s.tracks[b];
    if (!(!D || !D.enabled)) {
      if (D.kind === "interactive")
        for (const I of D.clipOrder) {
          const H = s.clips[I];
          if (!H || H.kind !== "interactive") continue;
          const X = s.activities[H.activityId];
          !X || !X.enabled || (h.push({
            clipId: H.id,
            trackId: D.id,
            activityId: X.id,
            activity: X,
            range: { ...H.range },
            orderIndex: S++
          }), m.add(H.range.startMs), m.add(H.range.endMs));
        }
      else if (D.kind === "audio")
        for (const I of D.clipOrder) {
          const H = s.clips[I];
          !H || H.kind !== "audio" || (f.push({ clipId: H.id, trackId: D.id, clip: H, track: D }), m.add(H.range.startMs), m.add(H.range.endMs));
        }
    }
  }
  const g = [];
  for (const b of c.scheduledActionOrder) {
    const D = s.actions[b];
    !D || !D.enabled || g.push(D);
  }
  const x = Object.values(s.rules).filter((b) => !!(b && b.sceneId === i && b.enabled)).sort((b, D) => D.priority !== b.priority ? D.priority - b.priority : b.id.localeCompare(D.id)), T = Array.from(m).filter((b) => b >= 0 && b <= r).sort((b, D) => b - D);
  return {
    id: i,
    durationMs: r,
    visualItems: o,
    audioItems: f,
    interactiveItems: h,
    scheduledActions: g,
    rules: x,
    boundaries: T
  };
}
function C1(s) {
  const i = {};
  for (const c of s.sceneOrder) {
    const r = vv(s, c);
    r && (i[c] = r);
  }
  return {
    projectId: s.id,
    revision: s.revision,
    sceneOrder: [...s.sceneOrder],
    scenes: i
  };
}
function Yo(s, i) {
  return Object.values(s.clips).find((c) => c?.kind === "visual" && c.objectId === i);
}
function zn(s, i, c) {
  return Math.max(i, Math.min(c, s));
}
function L(s, i, c) {
  return s + (i - s) * c;
}
function Fo(s) {
  let i = s + 1831565813 | 0;
  return i = Math.imul(i ^ i >>> 15, i | 1), i ^= i + Math.imul(i ^ i >>> 7, i | 61), ((i ^ i >>> 14) >>> 0) / 4294967296;
}
function Me(s, i) {
  const c = zn(i, 0, 1);
  if (s.length === 0) return 0;
  if (c <= s[0][0]) return s[0][1];
  for (let r = 1; r < s.length; r++) {
    const [o, f] = s[r - 1], [h, m] = s[r];
    if (c <= h) {
      const p = (c - o) / Math.max(1e-4, h - o), y = p * p * (3 - 2 * p);
      return L(f, m, y);
    }
  }
  return s[s.length - 1][1];
}
function R1(s, i) {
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
function D1(s, i, c) {
  const r = Array.from({ length: s }, (o, f) => f);
  if (i === "reverse") return r.reverse();
  if (i === "random")
    for (let o = r.length - 1; o > 0; o--) {
      const f = Math.floor(Fo(c + o * 31) * (o + 1)), h = r[o];
      r[o] = r[f], r[f] = h;
    }
  return r;
}
function j1(s, i, c, r, o) {
  switch (r.channel) {
    case "position": {
      const f = r.distance;
      if (r.mode === "custom")
        (r.axis === "x" || r.axis === "both") && (s.transform.position.x = L(r.startX, r.endX, o)), (r.axis === "y" || r.axis === "both") && (s.transform.position.y = L(r.startY, r.endY, o));
      else {
        const h = r.direction === "left" ? -f : r.direction === "right" ? f : 0, m = r.direction === "top" ? -f : r.direction === "bottom" ? f : 0, p = r.mode === "in" ? 1 - o : o;
        s.offsetX += h * p, s.offsetY += m * p;
      }
      break;
    }
    case "scale": {
      if (r.mode === "custom") {
        const f = L(r.startX / 100, r.endX / 100, o), h = L(r.startY / 100, r.endY / 100, o), m = i.scale?.x ?? 1, p = i.scale?.y ?? 1;
        s.transform.scale = {
          x: r.axis === "y" ? m : f,
          y: r.axis === "x" ? p : h
        };
      } else {
        const f = r.amountPct / 100, h = r.mode === "in" ? L(f, 1, o) : L(1, f, o);
        s.squashX *= h, s.squashY *= h;
      }
      break;
    }
    case "rotation": {
      if (r.mode === "custom")
        s.transform.rotationDeg = L(r.startDeg, r.endDeg, o);
      else {
        const f = r.direction === "ccw" ? -1 : 1, h = r.mode === "in" ? L(-f * r.amountDeg, 0, o) : L(0, f * r.amountDeg, o);
        s.offsetRotationDeg += h;
      }
      break;
    }
    case "size": {
      if (r.mode === "custom")
        s.transform.size = {
          width: r.axis === "y" ? i.size.width : Math.max(16, L(r.startW, r.endW, o)),
          height: r.axis === "x" ? i.size.height : Math.max(16, L(r.startH, r.endH, o))
        };
      else {
        const f = Math.max(0, r.amountPx), h = Math.max(16, i.size.width - f), m = Math.max(16, i.size.height - f);
        s.transform.size = {
          width: r.mode === "in" ? L(h, i.size.width, o) : L(i.size.width, h, o),
          height: r.mode === "in" ? L(m, i.size.height, o) : L(i.size.height, m, o)
        };
      }
      break;
    }
    case "opacity": {
      if (r.mode === "custom")
        s.opacity = zn(L(r.startPct / 100, r.endPct / 100, o), 0, 1);
      else {
        const f = zn(r.amountPct / 100, 0, 1), h = r.mode === "in" ? L(f, 1, o) : L(1, f, o);
        s.opacity = zn(c * h, 0, 1);
      }
      break;
    }
  }
}
function U1(s, i, c) {
  const r = i.distance ?? 200, o = i.amount ?? 1, f = i.presetId.split(".").pop() ?? "";
  if (i.category === "enter") {
    switch (f) {
      case "burst":
        s.squashX *= Me([[0, 0.35], [0.65, 1.15 * o], [1, 1]], c), s.squashY *= Me([[0, 0.35], [0.65, 1.15 * o], [1, 1]], c), s.opacity *= Me([[0, 0], [0.4, 1], [1, 1]], c);
        break;
      case "ignite":
        s.squashX *= Me([[0, 0.85], [0.5, 1.08 * o], [1, 1]], c), s.squashY *= Me([[0, 0.85], [0.5, 1.08 * o], [1, 1]], c), s.offsetRotationDeg += Math.sin(c * Math.PI * 3) * (1 - c) * 6 * o, s.opacity *= Me([[0, 0], [0.45, 0.65], [1, 1]], c);
        break;
      case "sweep":
        s.offsetX += L(-r, 0, c), s.opacity *= c;
        break;
      case "slam":
        s.offsetY += Me([[0, -r], [0.7, 0], [1, 0]], c), s.squashY *= Me([[0, 1], [0.7, 0.85], [1, 1]], c), s.squashX *= Me([[0, 1], [0.7, 1.1], [1, 1]], c);
        break;
      case "descend":
        s.offsetY += L(-r, 0, c), s.opacity *= c;
        break;
      case "magnify":
        s.squashX *= L(1.5 * o, 1, c), s.squashY *= L(1.5 * o, 1, c), s.opacity *= c;
        break;
      case "glide":
        s.offsetX += L(-r, 0, c), s.opacity *= c;
        break;
      case "drop":
        s.offsetY += Me([[0, -r], [0.6, 0], [0.8, -0.12 * r], [1, 0]], c);
        break;
      case "reveal":
        s.squashX *= L(0.95, 1, c), s.squashY *= L(0.95, 1, c), s.opacity *= c;
        break;
      case "rise":
        s.offsetY += L(r, 0, c), s.opacity *= c;
        break;
      case "tip":
        s.offsetRotationDeg += L(-25 * o, 0, c), s.opacity *= c;
        break;
      case "feather":
        s.offsetX += Me([[0, -0.2 * r], [0.5, 0.1 * r], [1, 0]], c), s.offsetY += Me([[0, -0.5 * r], [0.5, -0.2 * r], [1, 0]], c), s.offsetRotationDeg += Me([[0, -8], [0.5, 4], [1, 0]], c), s.opacity *= c;
        break;
    }
    return;
  }
  if (i.category === "cycle") {
    const h = Math.max(1, Math.round(i.repeatCount ?? 1)), m = c * h % 1 === 0 && c > 0 ? c >= 1 ? 1 : 0 : c * h % 1;
    switch (f) {
      case "crank":
        s.offsetRotationDeg += Me([[0, 0], [0.35, 20 * o], [0.7, -10 * o], [1, 0]], m);
        break;
      case "press":
        s.squashX *= Me([[0, 1], [0.5, 0.9], [1, 1]], m), s.squashY *= Me([[0, 1], [0.5, 0.85], [1, 1]], m);
        break;
      case "pop":
        s.squashX *= Me([[0, 1], [0.4, 1.2 * o], [0.75, 0.96], [1, 1]], m), s.squashY *= Me([[0, 1], [0.4, 1.2 * o], [0.75, 0.96], [1, 1]], m);
        break;
      case "scoot":
        s.offsetX += Me([[0, 0], [0.5, 0.25 * r], [1, 0]], m);
        break;
      case "spin":
        s.offsetRotationDeg += 360 * h * c;
        break;
      case "flip":
        s.squashX *= Me([[0, 1], [0.5, -1], [1, 1]], m);
        break;
      case "tick":
        s.offsetRotationDeg += Me([[0, 0], [0.25, 12 * o], [0.5, 0], [0.75, -12 * o], [1, 0]], m);
        break;
      case "creep":
        s.offsetX += Me([[0, 0], [0.4, 0.15 * r], [0.7, 0.2 * r], [1, 0]], m);
        break;
      case "float":
        s.offsetY += Me([[0, 0], [0.5, -0.25 * r], [1, 0]], m);
        break;
      case "orbit": {
        const p = 0.25 * r, y = m * Math.PI * 2;
        s.offsetX += Math.sin(y) * p, s.offsetY += (1 - Math.cos(y)) * p;
        break;
      }
      case "breathe": {
        const p = Me([[0, 1], [0.5, 1.06 * o], [1, 1]], m);
        s.squashX *= p, s.squashY *= p, s.opacity *= Me([[0, 1], [0.5, 0.85], [1, 1]], m);
        break;
      }
      case "pulse": {
        const p = Me([[0, 1], [0.5, 1.12 * o], [1, 1]], m);
        s.squashX *= p, s.squashY *= p;
        break;
      }
    }
    return;
  }
  if (i.category === "exit")
    switch (f) {
      case "launch":
        s.offsetY += L(0, -r, c), s.squashX *= L(1, 0.8, c), s.squashY *= L(1, 0.8, c), s.opacity *= 1 - c;
        break;
      case "vanish":
        s.opacity *= 1 - c;
        break;
      case "flick":
        s.offsetRotationDeg += Me([[0, 0], [0.35, -12], [1, 35]], c), s.offsetX += L(0, 0.5 * r, c), s.offsetY += L(0, -0.2 * r, c), s.opacity *= 1 - c;
        break;
      case "swipe":
        s.offsetX += L(0, r, c), s.opacity *= 1 - c;
        break;
      case "poof":
        s.squashX *= L(1, 1.3 * o, c), s.squashY *= L(1, 1.3 * o, c), s.opacity *= 1 - c;
        break;
      case "deflate":
        s.squashX *= L(1, 0.35, c), s.squashY *= L(1, 0.15, c), s.opacity *= 1 - c;
        break;
      case "fling":
        s.offsetX += L(0, r, c), s.offsetY += L(0, -0.5 * r, c), s.offsetRotationDeg += L(0, 90, c), s.opacity *= 1 - c;
        break;
      case "splat":
        s.squashX *= L(1, 1.25, c), s.squashY *= L(1, 0.15, c), s.opacity *= 1 - c;
        break;
      case "evaporate":
        s.offsetY += L(0, -0.3 * r, c), s.squashX *= L(1, 1.12, c), s.squashY *= L(1, 1.12, c), s.opacity *= 1 - c;
        break;
      case "recede":
        s.squashX *= L(1, 0.4, c), s.squashY *= L(1, 0.4, c), s.opacity *= 1 - c;
        break;
      case "sink":
        s.offsetY += L(0, r, c), s.opacity *= 1 - c;
        break;
      case "tumble":
        s.offsetX += L(0, 0.5 * r, c), s.offsetY += L(0, 0.5 * r, c), s.offsetRotationDeg += L(0, 180, c), s.opacity *= 1 - c;
        break;
    }
}
function w1(s, i, c, r) {
  const o = c.animateBy ?? "character", f = c.order ?? (c.category === "text-exit" ? "reverse" : "forward"), h = zn(c.stagger ?? 0.55, 0, 0.85), m = c.amount ?? 1, p = c.presetId.split(".").pop() ?? "", y = c.category === "text-exit", S = R1(s, o);
  if (S.length === 0) return [];
  const g = D1(S.length, f, c.seed), x = Math.max(1, S.length - 1), T = Math.max(10, i);
  return S.map((b, D) => {
    const I = g[D], H = S.length === 1 ? 0 : I / x * h, X = zn((r - H) / Math.max(0.01, 1 - h), 0, 1), U = y ? 1 - X : X, ne = Fo(c.seed + D * 97);
    let de = 0, he = 0, Q = 0, W = 1, Ce = U;
    switch (p) {
      case "typewriter":
      case "scritto":
        Ce = U >= 0.5 ? 1 : 0;
        break;
      case "magnify":
        W = L(1.6 * m, 1, U);
        break;
      case "rise":
        he = L(0.7 * T * m, 0, U);
        break;
      case "glitch-rise":
        he = L(0.7 * T * m, 0, U), de = U < 0.85 ? (ne - 0.5) * 0.4 * T * (1 - U) : 0, Ce = U < 0.3 && ne > 0.5 ? 0.2 : U;
        break;
      case "arc":
        de = Math.sin(U * Math.PI) * 0.5 * T * (1 - U), he = L(0.8 * T, 0, U), Q = L(-18, 0, U);
        break;
      case "cartoon":
        W = Me([[0, 0.4], [0.65, 1.2], [1, 1]], U), Q = L(-12, 0, U), Ce = zn(U * 2, 0, 1);
        break;
      case "error":
        de = Math.sin(U * Math.PI * 4) * 0.25 * T * (1 - U), Ce = U;
        break;
      case "focus":
      case "soft-focus":
      case "random-focus":
        W = L(0.9, 1, U);
        break;
      case "slide":
        de = L(-0.8 * T * m, 0, U);
        break;
      case "twist":
        Q = L(-65 * m, 0, U), W = L(0.7, 1, U);
        break;
      case "spring":
        he = Me([[0, 0.9 * T], [0.6, -0.15 * T], [0.85, 0.05 * T], [1, 0]], U);
        break;
      case "domino":
        Q = L(-80 * m, 0, U);
        break;
      case "domino-glide":
        Q = L(-80 * m, 0, U), de = L(-0.4 * T, 0, U);
        break;
      case "swoop":
        de = L(-1.2 * T, 0, U), he = Math.sin(U * Math.PI) * -0.5 * T;
        break;
      case "glitch":
        de = U < 0.9 ? (ne - 0.5) * 0.5 * T * (1 - U) : 0, he = U < 0.9 ? (Fo(c.seed + D * 53) - 0.5) * 0.3 * T * (1 - U) : 0;
        break;
      case "rain":
      case "random-rain":
        he = L(-1.5 * T * m, 0, U);
        break;
      case "word-spin":
      case "spin":
        Q = L(p === "word-spin" ? 180 : 360, 0, U);
        break;
      case "pivot":
        Q = L(-45, 0, U);
        break;
      case "popcorn":
        W = Me([[0, 0.2], [0.65, 1.3], [1, 1]], U);
        break;
      case "vortex":
        de = Math.cos(U * Math.PI * 2) * 0.8 * T * (1 - U), he = Math.sin(U * Math.PI * 2) * 0.8 * T * (1 - U), Q = L(240, 0, U);
        break;
      case "moonwalk":
        de = Me([[0, 0.8 * T], [0.7, -0.15 * T], [1, 0]], U);
        break;
      case "evaporate":
        he = L(0.5 * T, 0, U), W = L(1.15, 1, U);
        break;
      case "snap-zoom":
        W = Me([[0, 2], [0.7, 0.9], [1, 1]], U);
        break;
      case "typequake":
        he = Math.sin(U * Math.PI * 3) * 0.25 * T * (1 - U), Q = Math.cos(U * Math.PI * 3) * 10 * (1 - U);
        break;
      case "grand-finale":
        W = Me([[0, 0.3], [0.6, 1.25], [1, 1]], U), Q = L((ne - 0.5) * 40, 0, U);
        break;
      case "spotlight":
        W = Me([[0, 0.85], [0.5, 1.15], [1, 1]], U);
        break;
      case "pulse-train":
        W = Me([[0, 1], [0.5, 1.25], [1, 1]], U), Ce = 1;
        break;
      case "aftershock":
        de = Math.sin(U * Math.PI * 4) * 0.3 * T * (1 - U), he = Math.cos(U * Math.PI * 3) * 0.2 * T * (1 - U);
        break;
      case "scootch":
        de = Me([[0, -0.6 * T], [0.5, -0.2 * T], [1, 0]], U);
        break;
      case "fall":
        he = Me([[0, -1 * T], [0.75, 0.1 * T], [1, 0]], U);
        break;
    }
    return {
      text: b.text,
      lineIndex: b.lineIndex,
      offsetX: de,
      offsetY: he,
      rotationDeg: Q,
      scale: W,
      opacity: zn(Ce, 0, 1)
    };
  });
}
function q1(s, i, c, r, o, f, h, m, p = 24) {
  const y = r.kind === "preset" && r.category === "cycle" ? zn(o, 0, 1) : h(f, zn(o, 0, 1));
  if (r.kind === "basic") {
    j1(s, i, c, r, y);
    return;
  }
  if (r.category === "text-enter" || r.category === "text-exit") {
    m !== void 0 && (s.textUnits = w1(m, p, r, y));
    return;
  }
  U1(s, r, y);
}
const I1 = [
  { id: "easeIn", label: "Ease in", x1: 0.42, y1: 0, x2: 1, y2: 1 },
  { id: "easeOut", label: "Ease out", x1: 0, y1: 0, x2: 0.58, y2: 1 },
  { id: "easeInOut", label: "Ease in and out", x1: 0.42, y1: 0, x2: 0.58, y2: 1 },
  { id: "easeInBack", label: "Ease in back", x1: 0.36, y1: 0, x2: 0.66, y2: -0.56 },
  { id: "easeOutBack", label: "Ease out back", x1: 0.34, y1: 1.56, x2: 0.64, y2: 1 },
  { id: "easeInOutBack", label: "Ease in and out back", x1: 0.68, y1: -0.6, x2: 0.32, y2: 1.6 }
];
function yv(s) {
  if (!s) return { kind: "linear" };
  if (typeof s != "string") return s;
  if (s === "hold") return { kind: "hold" };
  if (s === "linear") return { kind: "linear" };
  const i = I1.find((c) => c.id === s);
  return i ? {
    kind: "bezier",
    x1: i.x1,
    y1: i.y1,
    x2: i.x2,
    y2: i.y2,
    presetId: i.id
  } : { kind: "linear" };
}
function B1(s, i, c, r, o) {
  const f = Math.max(0, Math.min(1, o));
  if (f === 0) return 0;
  if (f === 1) return 1;
  if (s === i && c === r) return f;
  const h = Math.max(0, Math.min(1, s)), m = Math.max(0, Math.min(1, c)), p = (b) => {
    const D = 1 - b;
    return 3 * D * D * b * h + 3 * D * b * b * m + b * b * b;
  }, y = (b) => {
    const D = 1 - b;
    return 3 * D * D * h + 6 * D * b * (m - h) + 3 * b * b * (1 - m);
  }, S = (b) => {
    const D = 1 - b;
    return 3 * D * D * b * i + 3 * D * b * b * r + b * b * b;
  };
  let g = f, x = 0, T = 1;
  for (let b = 0; b < 8; b++) {
    const I = p(g) - f;
    if (Math.abs(I) < 1e-6) return S(g);
    I < 0 ? x = g : T = g;
    const H = y(g);
    if (Math.abs(H) > 1e-5) {
      const X = g - I / H;
      if (X > x && X < T) {
        g = X;
        continue;
      }
    }
    g = 0.5 * (x + T);
  }
  for (let b = 0; b < 16; b++) {
    const I = p(g) - f;
    if (Math.abs(I) < 1e-6) break;
    I < 0 ? x = g : T = g, g = 0.5 * (x + T);
  }
  return S(g);
}
function Jg(s, i, c, r, o) {
  const f = Math.max(0.1, s), h = Math.max(1, i), m = Math.max(0, c), p = Number.isFinite(r) ? r : 0, y = Math.max(0, o);
  if (y === 0) return 0;
  const S = Math.sqrt(h / f), g = m / (2 * Math.sqrt(h * f)), x = -1;
  let T = 0;
  if (g < 1 - 1e-4) {
    const b = S * Math.sqrt(1 - g * g), D = x, I = (p + g * S * x) / b;
    T = Math.exp(-g * S * y) * (D * Math.cos(b * y) + I * Math.sin(b * y));
  } else if (Math.abs(g - 1) <= 1e-4) {
    const b = x, D = p + S * x;
    T = Math.exp(-S * y) * (b + D * y);
  } else {
    const b = Math.sqrt(g * g - 1), D = -S * (g - b), I = -S * (g + b), H = (p - D * x) / (I - D);
    T = (x - H) * Math.exp(D * y) + H * Math.exp(I * y);
  }
  return 1 + T;
}
function H1(s, i, c) {
  const r = Math.max(0, Math.min(1, i));
  if (r <= 0) return 0;
  if (r >= 1) return 1;
  const o = Math.max(1e-3, c), f = Jg(s.mass, s.stiffness, s.damping, s.initialVelocity, r * o), h = Jg(s.mass, s.stiffness, s.damping, s.initialVelocity, o), m = 3 * r * r - 2 * r * r * r, p = f + (1 - h) * m;
  return Number.isFinite(p) ? p : r;
}
function Y1(s, i, c = 1) {
  const r = Math.max(0, Math.min(1, i)), o = yv(s);
  switch (o.kind) {
    case "hold":
      return r >= 1 ? 1 : 0;
    case "linear":
      return r;
    case "bezier":
      return B1(o.x1, o.y1, o.x2, o.y2, r);
    case "spring":
      return H1(o, r, c);
  }
}
const Fg = {
  slow: 4,
  normal: 8,
  fast: 12
}, Z1 = {
  slow: 1,
  normal: 2,
  fast: 3
}, V1 = {
  slow: 3,
  normal: 6,
  fast: 9
};
function ri(s, i, c) {
  return Y1(s, i, c);
}
function ut(s, i, c) {
  return s + (i - s) * c;
}
function ns(s, i) {
  const c = s.filter((o) => typeof o.value == "number" && Number.isFinite(o.value)).sort((o, f) => o.timeMs - f.timeMs), r = c[0];
  if (!(!r || i < r.timeMs)) {
    if (i === r.timeMs) return Number(r.value);
    for (let o = 1; o < c.length; o++) {
      const f = c[o - 1], h = c[o];
      if (i <= h.timeMs) {
        const m = Math.max(1e-3, (h.timeMs - f.timeMs) / 1e3), p = ri(
          f.easingToNext,
          (i - f.timeMs) / Math.max(1, h.timeMs - f.timeMs),
          m
        );
        return ut(Number(f.value), Number(h.value), p);
      }
    }
    return Number(c[c.length - 1].value);
  }
}
function Wg(s, i) {
  const c = s.filter((o) => typeof o.value == "string" && o.value.startsWith("{")).sort((o, f) => o.timeMs - f.timeMs), r = c[0];
  if (!(!r || i < r.timeMs))
    try {
      if (i === r.timeMs) return JSON.parse(String(r.value));
      for (let o = 1; o < c.length; o++) {
        const f = c[o - 1], h = c[o];
        if (i <= h.timeMs) {
          if (yv(f.easingToNext).kind === "hold")
            return i >= h.timeMs ? JSON.parse(String(h.value)) : JSON.parse(String(f.value));
          const m = Math.max(1e-3, (h.timeMs - f.timeMs) / 1e3), p = ri(
            f.easingToNext,
            (i - f.timeMs) / Math.max(1, h.timeMs - f.timeMs),
            m
          ), y = JSON.parse(String(f.value)), S = JSON.parse(String(h.value));
          if (f.spatial?.outgoingSegmentMode === "cubic") {
            const g = f.spatial.outgoing ?? { x: 0, y: 0 }, x = h.spatial?.incoming ?? { x: 0, y: 0 }, T = { x: y.x + g.x, y: y.y + g.y }, b = { x: S.x + x.x, y: S.y + x.y }, D = 1 - p;
            return {
              x: D ** 3 * y.x + 3 * D ** 2 * p * T.x + 3 * D * p ** 2 * b.x + p ** 3 * S.x,
              y: D ** 3 * y.y + 3 * D ** 2 * p * T.y + 3 * D * p ** 2 * b.y + p ** 3 * S.y
            };
          }
          return { x: ut(y.x, S.x, p), y: ut(y.y, S.y, p) };
        }
      }
      return JSON.parse(String(c[c.length - 1].value));
    } catch {
      return;
    }
}
function X1(s, i, c) {
  return !/^#[0-9a-f]{6}$/i.test(s) || !/^#[0-9a-f]{6}$/i.test(i) ? c >= 1 ? i : s : "#" + [1, 3, 5].map(
    (r) => Math.round(ut(parseInt(s.slice(r, r + 2), 16), parseInt(i.slice(r, r + 2), 16), c)).toString(16).padStart(2, "0")
  ).join("").toUpperCase();
}
function Pg(s, i) {
  const c = s.filter((o) => typeof o.value == "string" && o.value.startsWith("{")).sort((o, f) => o.timeMs - f.timeMs), r = c[0];
  if (!(!r || i < r.timeMs))
    try {
      if (i === r.timeMs)
        return JSON.parse(String(r.value));
      for (let o = 1; o < c.length; o++) {
        const f = c[o - 1], h = c[o];
        if (i <= h.timeMs) {
          const m = Math.max(1e-3, (h.timeMs - f.timeMs) / 1e3), p = ri(
            f.easingToNext,
            (i - f.timeMs) / Math.max(1, h.timeMs - f.timeMs),
            m
          ), y = JSON.parse(String(f.value)), S = JSON.parse(String(h.value));
          return {
            color: X1(y.color, S.color, p),
            opacity: Math.max(0, Math.min(1, ut(y.opacity, S.opacity, p))),
            width: y.width !== void 0 && S.width !== void 0 ? Math.max(0, ut(y.width, S.width, p)) : y.width ?? S.width
          };
        }
      }
      return JSON.parse(String(c[c.length - 1].value));
    } catch {
      return;
    }
}
function L1(s, i) {
  const c = s.filter((o) => typeof o.value == "number" && Number.isFinite(o.value)).sort((o, f) => o.timeMs - f.timeMs), r = c[0];
  if (r) {
    if (i <= r.timeMs) return Number(r.value);
    for (let o = 1; o < c.length; o++) {
      const f = c[o], h = c[o - 1];
      if (i <= f.timeMs) return ut(Number(h.value), Number(f.value), ri(h.easingToNext, (i - h.timeMs) / Math.max(1, f.timeMs - h.timeMs), Math.max(1e-3, (f.timeMs - h.timeMs) / 1e3)));
    }
    return Number(c[c.length - 1].value);
  }
}
function Wo(s, i, c) {
  if (typeof s == "number" && typeof i == "number")
    return Number.isFinite(s) && Number.isFinite(i) ? ut(s, i, c) : c >= 1 ? i : s;
  if (Array.isArray(s) && Array.isArray(i))
    return s.map(
      (r, o) => o < i.length ? Wo(r, i[o], c) : r
    );
  if (s && i && typeof s == "object" && typeof i == "object") {
    const r = {}, o = s, f = i;
    for (const h of Object.keys(o))
      r[h] = h in f ? Wo(o[h], f[h], c) : o[h];
    return r;
  }
  return c >= 1 ? i : s;
}
function G1(s, i) {
  const c = s.filter((o) => typeof o.value == "string" && o.value.startsWith("{")).sort((o, f) => o.timeMs - f.timeMs), r = c[0];
  if (r)
    try {
      if (i <= r.timeMs) return JSON.parse(String(r.value));
      for (let o = 1; o < c.length; o++) {
        const f = c[o - 1], h = c[o];
        if (i <= h.timeMs) {
          const m = Math.max(1e-3, (h.timeMs - f.timeMs) / 1e3), p = ri(
            f.easingToNext,
            (i - f.timeMs) / Math.max(1, h.timeMs - f.timeMs),
            m
          ), y = JSON.parse(String(f.value)), S = JSON.parse(String(h.value));
          return Wo(y, S, p);
        }
      }
      return JSON.parse(String(c[c.length - 1].value));
    } catch {
      return;
    }
}
function Q1(s, i) {
  const c = s.filter((o) => typeof o.value == "string" && o.value.length > 0).sort((o, f) => o.timeMs - f.timeMs);
  let r;
  for (const o of c)
    if (o.timeMs <= i) r = String(o.value);
    else break;
  return r;
}
function K1(s, i) {
  const c = [];
  for (const T of s)
    if (T.command.kind === "M" || T.command.kind === "L")
      c.push(T.command.to);
    else if (T.command.kind === "Q") {
      const b = c[c.length - 1] ?? { x: 0, y: 0 }, D = T.command.control, I = T.command.to;
      for (let H = 1; H <= 8; H++) {
        const X = H / 8, U = 1 - X;
        c.push({
          x: U * U * b.x + 2 * U * X * D.x + X * X * I.x,
          y: U * U * b.y + 2 * U * X * D.y + X * X * I.y
        });
      }
    } else if (T.command.kind === "C") {
      const b = c[c.length - 1] ?? { x: 0, y: 0 }, { control1: D, control2: I, to: H } = T.command;
      for (let X = 1; X <= 12; X++) {
        const U = X / 12, ne = 1 - U;
        c.push({
          x: ne ** 3 * b.x + 3 * ne ** 2 * U * D.x + 3 * ne * U ** 2 * I.x + U ** 3 * H.x,
          y: ne ** 3 * b.y + 3 * ne ** 2 * U * D.y + 3 * ne * U ** 2 * I.y + U ** 3 * H.y
        });
      }
    }
  if (c.length === 0) return { point: { x: 0, y: 0 }, angleDeg: 0 };
  if (c.length === 1) return { point: c[0], angleDeg: 0 };
  const r = [0];
  let o = 0;
  for (let T = 1; T < c.length; T++)
    o += Math.hypot(c[T].x - c[T - 1].x, c[T].y - c[T - 1].y), r.push(o);
  if (o <= 0) return { point: c[0], angleDeg: 0 };
  const f = Math.max(0, Math.min(1, i)) * o;
  let h = 0;
  for (let T = 1; T < r.length; T++)
    if (r[T] >= f) {
      h = T - 1;
      break;
    }
  const m = c[h], p = c[Math.min(c.length - 1, h + 1)], y = r[h], S = Math.max(1e-4, r[Math.min(r.length - 1, h + 1)] - y), g = (f - y) / S, x = Math.atan2(p.y - m.y, p.x - m.x) * 180 / Math.PI;
  return {
    point: { x: ut(m.x, p.x, g), y: ut(m.y, p.y, g) },
    angleDeg: x
  };
}
function $1(s, i) {
  if (i >= 1) return s;
  if (i <= 0) return "";
  if (typeof Intl < "u" && "Segmenter" in Intl) {
    const r = new Intl.Segmenter(void 0, { granularity: "grapheme" }), o = Array.from(r.segment(s), (h) => h.segment), f = Math.floor(o.length * i);
    return o.slice(0, f).join("");
  }
  const c = Array.from(s);
  return c.slice(0, Math.floor(c.length * i)).join("");
}
function Hu(s, i, c, r, o, f, h, m) {
  const p = o > 0 ? Math.max(0, Math.min(1, r / o)) : 1, y = c.schedule.timing.kind === "range" ? c.schedule.timing.easing : "linear", S = ri(y, p, Math.max(1e-3, o / 1e3));
  if (!(f && c.endBehavior === "restore"))
    switch (c.category) {
      case "motion": {
        const g = c.spec;
        if (g.type === "move") {
          let x = s.transform.position.x, T = s.transform.position.y;
          if (g.destination.kind === "point")
            x = g.destination.position.x, T = g.destination.position.y;
          else if (g.destination.kind === "object") {
            const b = h.objects[g.destination.objectId];
            b && (x = b.transform.position.x + g.destination.offset.x, T = b.transform.position.y + g.destination.offset.y);
          } else if (g.destination.kind === "direction") {
            const b = g.destination.angleDeg * Math.PI / 180;
            x += Math.cos(b) * g.destination.distance, T += Math.sin(b) * g.destination.distance;
          }
          if (s.transform.position = {
            x: ut(s.transform.position.x, x, S),
            y: ut(s.transform.position.y, T, S)
          }, g.animationId && !f) {
            const b = h.animations[g.animationId];
            if (b && b.sequence.length >= 2) {
              const D = Math.floor(r * Fg[b.speed] / 1e3) % b.sequence.length;
              s.appearanceBlend = void 0, s.poseId = b.sequence[D];
            }
          }
        } else if (g.type === "rotate") {
          const x = g.direction === "ccw" ? -1 : 1, T = g.mode === "by" ? s.transform.rotationDeg + x * g.angleDeg : g.angleDeg;
          s.transform.rotationDeg = ut(s.transform.rotationDeg, T, S);
        } else if (g.type === "scale") {
          const x = g.mode === "by" ? s.transform.size.width * g.scaleX : i.size.width * g.scaleX, T = g.mode === "by" ? s.transform.size.height * g.scaleY : i.size.height * g.scaleY;
          s.transform.size = {
            width: ut(s.transform.size.width, x, S),
            height: ut(s.transform.size.height, T, S)
          };
        } else if (g.type === "flip")
          S >= 0.5 && (g.axis === "horizontal" ? s.transform.flipX = !s.transform.flipX : s.transform.flipY = !s.transform.flipY);
        else if (g.type === "returnToPosition") {
          const x = g.targetKind === "point" && g.point ? g.point : i.position;
          s.transform.position = {
            x: ut(s.transform.position.x, x.x, S),
            y: ut(s.transform.position.y, x.y, S)
          };
        } else if (g.type === "bounce" && !f) {
          const x = Z1[g.speed], T = r * x / 1e3;
          if (g.direction === "horizontal") {
            if (s.offsetX += Math.sin(2 * Math.PI * T) * g.distance, g.squashStretch) {
              const b = 1 - 0.12 * Math.cos(2 * Math.PI * T);
              s.squashX *= b, s.squashY *= 1 / b;
            }
          } else {
            const b = g.direction === "down" ? 1 : -1;
            if (s.offsetY += b * Math.abs(Math.sin(Math.PI * T)) * g.distance, g.squashStretch) {
              const D = 1 - 0.12 * Math.cos(2 * Math.PI * T);
              s.squashY *= D, s.squashX *= 1 / D;
            }
          }
        } else if (g.type === "shake" && !f) {
          const x = V1[g.speed], T = r * x / 1e3, b = Math.min(1, r / 50, Math.max(0, (o - r) / 100)), D = Math.sin(2 * Math.PI * T) * g.distance * b;
          (g.axis === "horizontal" || g.axis === "both") && (s.offsetX += D), (g.axis === "vertical" || g.axis === "both") && (s.offsetY += D), g.axis === "rotation" && (s.offsetRotationDeg += D * 0.5);
        } else if (g.type === "moveAlongPath") {
          const x = K1(g.segments, S);
          s.transform.position = x.point, g.orientToPath && (s.transform.rotationDeg = x.angleDeg);
        }
        break;
      }
      case "appearance": {
        const g = c.spec;
        if (g.type === "show" || g.type === "hide") {
          const x = g.type === "show", T = x ? S : 1 - S;
          if (s.visible = x || !f && g.transition.kind !== "instant", !f && g.transition.kind === "fade" && (s.opacity *= T), !f && (g.transition.kind === "scale" || g.transition.kind === "pop")) {
            const b = g.transition.kind === "pop" ? Math.max(0.01, T + Math.sin(T * Math.PI) * 0.38) : ut(0.05, 1, T);
            s.squashX *= b, s.squashY *= b;
          }
          if (!f && g.transition.kind === "slide") {
            const b = 1 - T, D = g.transition.direction;
            D === "left" || D === "right" ? s.offsetX += b * i.size.width * (D === "left" ? -1 : 1) : s.offsetY += b * i.size.height * (D === "up" ? -1 : 1);
          }
        } else if (g.type === "changeOpacity") {
          const x = c.channelTracks.find((D) => D.property === "opacity")?.keyframes, T = c.schedule.timing, b = x && L1(x, (T.kind === "range" ? T.range.startMs : T.atMs) + r);
          s.opacity = b === void 0 ? g.transition.kind === "instant" ? g.opacity : ut(s.opacity, g.opacity, S) : Math.max(0, Math.min(1, b));
        } else if (g.type === "changeColor") {
          const x = h.objects[s.objectId], T = x && (x.kind === "text" || x.kind === "shape") ? x.appearance.fills.find((D) => D.enabled)?.paint : void 0, b = s.overrideColor ?? (T?.kind === "solid" ? T.color : void 0);
          g.transition.kind === "fade" && !f && b && /^#[0-9a-f]{6}$/i.test(b) && /^#[0-9a-f]{6}$/i.test(g.color) ? s.overrideColor = "#" + [1, 3, 5].map((D) => Math.round(ut(parseInt(b.slice(D, D + 2), 16), parseInt(g.color.slice(D, D + 2), 16), S)).toString(16).padStart(2, "0")).join("") : (g.transition.kind === "instant" || S >= 0.5 || f) && (s.overrideColor = g.color);
        } else if (g.type === "changeImage") {
          const x = h.objects[s.objectId], T = s.overrideAssetId ?? (x?.kind === "image" ? x.assetId : void 0);
          g.transition.kind === "fade" && T && T !== g.assetId && !f ? (s.appearanceBlend = { kind: "image", from: T, progress: S }, s.overrideAssetId = g.assetId) : (g.transition.kind === "instant" || S >= 0.5 || f) && (s.appearanceBlend = void 0, s.overrideAssetId = g.assetId);
        } else if (g.type === "changePose") {
          const x = c.channelTracks.find((T) => T.property === "pose")?.keyframes;
          if (x && x.length > 0) {
            const T = c.schedule.timing, b = (T.kind === "range" ? T.range.startMs : T.atMs) + r, D = Q1(x, b);
            if (D)
              if (s.appearanceBlend = void 0, h.poses[D])
                s.poseId = D;
              else {
                const I = h.objects[s.objectId], H = I?.kind === "character" ? h.assets[I.assetId] : void 0;
                H?.kind === "character" && (s.poseId = H.defaultPoseId);
              }
          } else {
            const T = s.poseId;
            g.transition.kind === "fade" && T && T !== g.poseId && !f ? (s.appearanceBlend = { kind: "pose", from: T, progress: S }, s.poseId = g.poseId) : (g.transition.kind === "instant" || S >= 0.5 || f) && (s.appearanceBlend = void 0, s.poseId = g.poseId);
          }
        } else g.type === "changeText" ? s.overrideText = g.transition.kind === "reveal" ? $1(g.text, S) : g.text : g.type === "highlight" && !f && (s.highlight = {
          priority: m,
          style: g.style,
          color: g.color,
          intensity: g.intensity * (g.style === "pulse" ? 0.6 + 0.4 * Math.cos(2 * Math.PI * r / 800) : 1),
          width: g.width ?? 4
        });
        break;
      }
      case "character": {
        if (!f) {
          const g = h.animations[c.spec.animationId];
          if (g && g.sequence.length >= 2) {
            const x = Math.floor(r * Fg[g.speed] / 1e3) % g.sequence.length;
            s.appearanceBlend = void 0, s.poseId = g.sequence[x];
          }
        }
        break;
      }
      case "style": {
        const g = h.objects[s.objectId], x = g?.kind === "text" ? g.text : void 0, T = g?.kind === "text" ? g.style.fontSize : 24;
        q1(
          s,
          i,
          g?.opacity ?? 1,
          c.spec,
          p,
          y,
          ri,
          x,
          T
        );
        break;
      }
    }
}
function J1(s, i, c, r = 0, o = []) {
  const f = s.scenes[i];
  if (!f) return {};
  const h = {};
  for (const p of Object.values(s.objects)) {
    if (!p || p.sceneId !== i) continue;
    const y = Yo(s, p.id), S = y ? c >= y.range.startMs && c < y.range.endMs : !0;
    let g;
    if (p.kind === "character") {
      const x = s.assets[p.assetId];
      g = p.poseOverrideId ?? (x?.kind === "character" ? x.defaultPoseId : void 0);
    }
    h[p.id] = {
      objectId: p.id,
      visible: p.initiallyVisible && S,
      inClipLifetime: S,
      transform: structuredClone(p.transform),
      opacity: p.opacity,
      offsetX: 0,
      offsetY: 0,
      offsetRotationDeg: 0,
      squashX: 1,
      squashY: 1,
      poseId: g
    };
  }
  let m = 0;
  for (const p of f.scheduledActionOrder) {
    const y = s.actions[p];
    if (!y || !y.enabled || y.target.kind !== "object" || !y.name.startsWith("Property:")) continue;
    const S = y.target.objectId, g = h[S];
    if (!g || !g.inClipLifetime) continue;
    let x = c;
    if (y.schedule.kind === "objectTime") {
      const T = Yo(s, y.schedule.ownerObjectId);
      if (!T) continue;
      x = c - T.range.startMs;
    }
    for (const T of y.channelTracks)
      if (T.keyframes.length !== 0) {
        if (T.property === "position") {
          const b = Wg(T.keyframes, x);
          b && (g.transform.position = b);
        } else if (T.property === "scale") {
          const b = Wg(T.keyframes, x);
          b && (g.transform.scale = b);
        } else if (T.property === "rotation") {
          const b = ns(T.keyframes, x);
          b !== void 0 && (g.transform.rotationDeg = b);
        } else if (T.property === "width") {
          const b = ns(T.keyframes, x);
          b !== void 0 && (g.transform.size = { ...g.transform.size, width: Math.max(16, b) });
        } else if (T.property === "height") {
          const b = ns(T.keyframes, x);
          b !== void 0 && (g.transform.size = { ...g.transform.size, height: Math.max(16, b) });
        } else if (T.property === "opacity") {
          const b = ns(T.keyframes, x);
          b !== void 0 && (g.opacity = Math.max(0, Math.min(1, b)));
        } else if (T.property === "cornerRadius") {
          const b = ns(T.keyframes, x);
          b !== void 0 && (g.overrideCornerRadius = Math.max(0, b));
        } else if (T.property === "fill") {
          const b = Pg(T.keyframes, x);
          b && (g.overrideColor = b.color);
        } else if (T.property === "stroke") {
          const b = Pg(T.keyframes, x);
          b && (g.overrideStrokeColor = b.color, b.width !== void 0 && (g.overrideStrokeWidth = b.width));
        }
      }
  }
  for (const p of f.scheduledActionOrder) {
    const y = s.actions[p];
    if (!y || !y.enabled || y.target.kind !== "object" || y.name.startsWith("Property:")) continue;
    const S = y.target.objectId, g = h[S], x = s.objects[S];
    if (!g || !x || !g.inClipLifetime) continue;
    let T = c;
    if (y.schedule.kind === "objectTime") {
      const b = Yo(s, y.schedule.ownerObjectId);
      if (!b) continue;
      T = c - b.range.startMs;
    }
    if (y.schedule.timing.kind === "instant")
      T >= y.schedule.timing.atMs && Hu(g, x.transform, y, 1, 1, !0, s, ++m);
    else {
      const { startMs: b, endMs: D } = y.schedule.timing.range, I = y.category === "style" && (y.spec.kind === "basic" && y.spec.mode === "in" || y.spec.kind === "preset" && (y.spec.category === "enter" || y.spec.category === "text-enter"));
      if (T >= b) {
        const X = Math.min(T - b, D - b), U = Math.max(1, D - b), ne = T >= D;
        Hu(g, x.transform, y, X, U, ne, s, ++m);
      } else if (I) {
        const X = Math.max(1, D - b);
        Hu(g, x.transform, y, 0, X, !1, s, ++m);
      }
      const H = Math.max(b, T);
      for (const X of y.channelTracks) {
        if (!X.property.startsWith("effect:") || X.keyframes.length === 0) continue;
        const U = X.property.slice(7);
        if (!U) continue;
        const ne = G1(X.keyframes, H);
        ne && (g.effectParamOverrides ??= {}, g.effectParamOverrides[U] = ne);
      }
    }
  }
  for (const p of o) {
    const y = p.targetObjectId ?? (p.action.target.kind === "object" ? p.action.target.objectId : void 0);
    if (!y) continue;
    const S = h[y], g = s.objects[y];
    if (!S || !g) continue;
    const x = Math.max(0, r - p.startedAtFeedbackMs), T = Math.max(1, p.endAtFeedbackMs - p.startedAtFeedbackMs), b = r >= p.endAtFeedbackMs;
    Hu(S, g.transform, p.action, x, T, b, s, ++m);
  }
  return h;
}
const ev = 32, tv = 256;
function F1(s, i) {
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
function W1(s, i) {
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
  if (c.depth > ev)
    return r.onTrace?.({
      timestampMs: c.feedbackTimeMs,
      kind: "error",
      summary: \`Causal depth limit (\${ev}) reached for \${c.payload.kind}\`
    }), { blockingFeedbackPending: !1, admittedActions: 0 };
  r.onTrace?.({
    timestampMs: c.feedbackTimeMs,
    kind: "event",
    summary: \`Event \${c.payload.kind} (depth \${c.depth})\`
  });
  const o = Object.values(s.rules).filter((m) => !!(m && m.sceneId === c.sceneId && m.enabled)).sort((m, p) => p.priority !== m.priority ? p.priority - m.priority : m.id.localeCompare(p.id));
  let f = 0, h = !1;
  for (const m of o) {
    if (f >= tv) break;
    if (!F1(m.trigger, c.payload)) continue;
    const p = W1(m, c);
    if (p) {
      if (i.completedExecutionKeys.includes(p)) continue;
      i.completedExecutionKeys.push(p);
    }
    let y = !0;
    if (m.condition) {
      const g = al(m.condition, s, i);
      if (!g.ok) {
        r.onTrace?.({
          timestampMs: c.feedbackTimeMs,
          kind: "error",
          summary: \`Rule "\${m.name}" condition error: \${g.message}\`
        });
        continue;
      }
      y = g.value;
    }
    r.onTrace?.({
      timestampMs: c.feedbackTimeMs,
      kind: "rule",
      summary: \`Rule "\${m.name}" -> \${y ? "then" : "otherwise"}\`
    });
    const S = y ? m.then : m.otherwise;
    for (const g of S) {
      let x = 0;
      for (const T of g.actionIds) {
        if (f >= tv) break;
        const b = s.actions[T];
        if (!b || !b.enabled) continue;
        f += 1;
        const D = b.schedule.kind === "event" ? b.schedule.delayMs : 0, I = b.schedule.timing.kind === "range" ? b.schedule.timing.range.endMs - b.schedule.timing.range.startMs : 0, H = c.feedbackTimeMs + D + (g.mode === "sequence" ? x : 0), X = H + I;
        if (g.wait === "all" && I > 0 && (h = !0), g.mode === "sequence" && (x += D + I), b.category === "data") {
          const U = O1(b.spec, s, i);
          U.ok && U.value.changed && b.spec.type === "modifyVariable" && r.onVariableChanged?.(b.spec.variableId, c.sceneId, c.depth + 1);
        } else if (b.category === "audio")
          r.onAudioAction?.(b);
        else if (b.category === "navigation")
          r.onNavigationAction?.(b);
        else if (b.category === "activity")
          r.onActivityAction?.(b, c.activityId);
        else {
          const U = b.target.kind === "eventObject" ? c.objectId : b.target.kind === "object" ? b.target.objectId : void 0;
          r.onSpawnVisualAction?.(
            {
              action: b,
              targetObjectId: U,
              startedAtFeedbackMs: H,
              endAtFeedbackMs: X
            },
            g.wait
          );
        }
        r.onTrace?.({
          timestampMs: c.feedbackTimeMs,
          kind: "action",
          summary: \`Admitted \${b.category}:\${b.name}\`
        });
      }
    }
  }
  return { blockingFeedbackPending: h, admittedActions: f };
}
function nv(s, i) {
  const c = [...s];
  let r = i || 1;
  for (let o = c.length - 1; o > 0; o--) {
    r = r * 1664525 + 1013904223 >>> 0;
    const f = r % (o + 1), h = c[o];
    c[o] = c[f], c[f] = h;
  }
  return c;
}
function av(s, i) {
  let c = i.normalizeUnicode !== !1 ? s.normalize("NFC") : s;
  return i.ignoreWhitespace ? c = c.trim().replace(/\\s+/g, " ") : c = c.trim(), i.caseSensitive || (c = c.toLocaleLowerCase(i.language || void 0), i.normalizeUnicode !== !1 && (c = c.normalize("NFC"))), c;
}
function P1(s) {
  const i = s.trim();
  if (!/^-?[0-9]+(?:\\.[0-9]+)?$/u.test(i)) return null;
  const c = Number(i);
  return Number.isFinite(c) ? c : null;
}
function iv(s, i, c) {
  for (const r of i)
    if (r.kind === "number") {
      const o = P1(s);
      if (o !== null && Math.abs(o - r.value) <= r.tolerance) return !0;
    } else {
      const o = av(s, c), f = av(r.value, c);
      if (o === f) return !0;
    }
  return !1;
}
function pv(s, i) {
  const c = (s % 360 + 360) % 360, r = (i % 360 + 360) % 360, o = Math.abs(c - r);
  return Math.min(o, 360 - o);
}
function lv(s, i, c) {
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
        optionOrder: s.config.shuffle ? nv(o, i) : o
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
        currentOrder: s.config.shuffle ? nv(s.config.itemIds, i) : [...s.config.itemIds]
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
function eb(s, i, c) {
  const r = [];
  for (const m of i)
    for (const p of m.segments)
      p.command.to && r.push(p.command.to);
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
function tb(s, i, c) {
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
      const r = [...i.strokes, c.stroke], o = eb(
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
    ), f = pv(c.rotationDeg, r.targetRotationDeg), h = o <= s.config.snapDistance && f <= s.config.rotationToleranceDeg, m = h ? { ...r.targetPosition } : c.position, p = h ? r.targetRotationDeg : c.rotationDeg;
    return {
      ...i,
      placements: i.placements.map(
        (y) => y.objectId === c.objectId ? {
          ...y,
          position: m,
          rotationDeg: p,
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
function tl(s, i) {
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
        iv(f, o.acceptedAnswers, {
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
      const r = iv(c, s.config.acceptedAnswers, {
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
        ), h = pv(o.rotationDeg, r.targetRotationDeg);
        return f <= s.config.snapDistance && h <= s.config.rotationToleranceDeg;
      });
      return { grade: c ? "correct" : "incorrect", requiredSatisfied: c };
    }
    case "interactiveStory":
      return i.kind !== "interactiveStory" ? { grade: "incorrect", requiredSatisfied: !1 } : { grade: "ungraded", requiredSatisfied: i.selectedChoiceIds.length > 0 };
  }
}
function bv(s, i, c, r) {
  const o = c.activities[s.id], f = o?.kind === "interactiveStory" ? o.selectedChoiceIds : [];
  return s.config.choices.filter((h) => {
    if (!i.scenes[h.destinationSceneId] || h.destinationSceneId === r && !s.config.allowPreviousChoices || !s.config.allowPreviousChoices && f.includes(h.id)) return !1;
    if (h.condition) {
      const m = al(h.condition, i, c);
      if (!m.ok || !m.value) return !1;
    }
    return !0;
  });
}
const nb = 500, ab = 32;
class ib {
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
    this.onlyScene = !!(c.onlyScene || c.testActivityId), this.doc = structuredClone(i), this.compiled = C1(this.doc), this.onAudioCallback = c.onAudioAction;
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
    this.debugTrace.push(i), this.debugTrace.length > nb && this.debugTrace.shift();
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
    if (this.autoNavCount += 1, this.autoNavCount > ab) {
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
      const S = this.session.timers[y.id];
      S?.running && (S.elapsedMs += i);
    }
    if (this.pendingBarrier?.pendingCompletion && this.session.feedbackTimeMs >= this.pendingBarrier.requiredActionEndMs) {
      const y = this.pendingBarrier;
      if (o = Math.max(0, this.session.feedbackTimeMs - Math.max(r, y.requiredActionEndMs)), this.pendingBarrier = null, y.pendingCompletion) {
        const S = this.session.activities[y.activityId];
        if (S && (S.status = "completed"), this.activeBlockingActivityId = null, this.session.status = "playing", y.pendingNavigationSceneId === "finish") {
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
      const S = y - this.session.sceneTimeMs;
      this.session.sceneTimeMs = y;
      for (const g of Object.values(this.doc.timers)) {
        if (!g || g.clock !== "scene") continue;
        const x = this.session.timers[g.id];
        x?.running && (x.elapsedMs += S);
      }
    }, m = Math.min(f.durationMs, this.session.sceneTimeMs + o), p = f.boundaries.filter(
      (y) => y > this.session.sceneTimeMs && y <= m
    );
    for (const y of p)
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
        const g = this.doc.scenes[f.id]?.nextSceneId ?? this.doc.sceneOrder[this.doc.sceneOrder.indexOf(f.id) + 1];
        g && this.doc.scenes[g] ? this.requestNavigation(g) : this.finishLesson();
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
          const o = lv(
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
    if (!(!r || !o || r.sceneId !== this.session.sceneId || o.status !== "active") && !(this.activeBlockingActivityId && this.activeBlockingActivityId !== i) && !(r.kind === "interactiveStory" && c.kind === "chooseStory" && !bv(r, this.doc, this.session, r.sceneId).some((f) => f.id === c.choiceId)))
      if (this.autoNavCount = 0, c.kind !== "submit") {
        const f = tb(r, o, c);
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
          const m = r.config.choices.find((p) => p.id === c.choiceId);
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
      return tl(i, c).requiredSatisfied;
    if (i.kind === "dragDrop" && r.kind === "placeDraggable")
      return tl(i, c).grade !== "partial";
    if (i.kind === "matchPairs" && r.kind === "connectPair") {
      const o = tl(i, c);
      return o.grade === "correct" || o.grade === "incorrect";
    }
    return i.kind === "drawingTracing" && r.kind === "addStroke" || i.kind === "coloring" && r.kind === "colorRegion" ? tl(i, c).requiredSatisfied : !1;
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
    const f = tl(i, c);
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
    const p = this.activeEventActions.slice(h).filter((S) => S.wait === "all").reduce((S, g) => Math.max(S, g.endAtFeedbackMs), this.session.feedbackTimeMs);
    if (i.completion.kind === "submitted" || i.completion.kind === "correct" && (f.grade === "correct" || f.grade === "ungraded" && f.requiredSatisfied) || i.completion.kind === "allRequired" && f.requiredSatisfied || i.completion.kind === "manual" && f.requiredSatisfied || i.completion.kind === "condition" && (() => {
      const S = al(i.completion.condition, this.doc, this.session);
      return S.ok && S.value;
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
      const S = this.activeEventActions.slice(h).filter((g) => g.wait === "all").reduce((g, x) => Math.max(g, x.endAtFeedbackMs), p);
      this.activeBlockingActivityId === i.id && (i.feedbackBarrier === "manualContinue" || i.feedbackBarrier === "afterBlockingActions" && S > this.session.feedbackTimeMs) ? this.pendingBarrier = {
        activityId: i.id,
        requiredActionEndMs: S,
        pendingCompletion: i.feedbackBarrier !== "manualContinue",
        pendingNavigationSceneId: o
      } : (c.status = "completed", this.activeBlockingActivityId = null, this.session.status = "playing", o && this.requestNavigation(o));
    } else {
      const S = i.retries.maximumAttempts;
      if (i.retries.allowed && (S === void 0 || c.attempts < S)) {
        if (c.status = "active", c.attemptId = $t("att"), i.retries.resetSelection) {
          const g = lv(i, this.session.randomSeed, c.startedAtFeedbackMs);
          this.session.activities[i.id] = {
            ...g,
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
    return J1(
      this.doc,
      this.session.sceneId,
      this.session.sceneTimeMs,
      this.session.feedbackTimeMs,
      this.activeEventActions
    );
  }
}
function sv(s, i) {
  return s ? s.kind === "solid" ? s.color : "url(#" + i + ")" : "none";
}
function uv(s, i, c, r) {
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
const Po = ({
  artwork: s,
  onSelectNode: i,
  selectedNodeIds: c = [],
  opacity: r = 1
}) => {
  const o = u1.useId(), f = (h) => {
    const m = s.nodes[h];
    if (!m || !m.visible) return null;
    const p = o + "-fill-" + m.id, y = o + "-stroke-" + m.id, S = m.appearance.fills.find((pe) => pe.enabled), g = S ? sv(S.paint, p) : "none", x = S ? S.paint.opacity : 1, T = m.appearance.strokes.find(
      (pe) => pe.enabled !== !1
    ), b = T ? sv(T.paint, y) : "none", D = T ? T.width : 0, { x: I, y: H } = m.transform.position, { width: X, height: U } = m.transform.size, ne = I + X / 2, de = H + U / 2, he = m.transform.rotationDeg, Q = m.transform.flipX ? -1 : 1, W = m.transform.flipY ? -1 : 1, Ce = [];
    he && Ce.push(\`rotate(\${he} \${ne} \${de})\`), (Q !== 1 || W !== 1) && Ce.push(
      \`translate(\${ne} \${de}) scale(\${Q} \${W}) translate(\${-ne} \${-de})\`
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
            x: I,
            y: H,
            width: X,
            height: U,
            rx: pe.radius,
            fill: g,
            fillOpacity: x,
            stroke: b,
            strokeWidth: D
          }
        );
      else if (pe.kind === "ellipse")
        qe = /* @__PURE__ */ N.jsx(
          "ellipse",
          {
            cx: ne,
            cy: de,
            rx: X / 2,
            ry: U / 2,
            fill: g,
            fillOpacity: x,
            stroke: b,
            strokeWidth: D
          }
        );
      else if (pe.kind === "polygon") {
        const De = pe.points.map((E) => \`\${I + E.x},\${H + E.y}\`).join(" ");
        qe = /* @__PURE__ */ N.jsx(
          "polygon",
          {
            points: De,
            fill: g,
            fillOpacity: x,
            stroke: b,
            strokeWidth: D,
            strokeLinejoin: "round"
          }
        );
      } else if (pe.kind === "star") {
        const De = [], E = Math.max(3, pe.points), B = Math.min(X, U) / 2, F = B * pe.innerRatio;
        for (let be = 0; be < E * 2; be++) {
          const ve = be % 2 === 0 ? B : F, Ke = Math.PI / E * be - Math.PI / 2;
          De.push(\`\${ne + Math.cos(Ke) * ve},\${de + Math.sin(Ke) * ve}\`);
        }
        qe = /* @__PURE__ */ N.jsx(
          "polygon",
          {
            points: De.join(" "),
            fill: g,
            fillOpacity: x,
            stroke: b,
            strokeWidth: D,
            strokeLinejoin: "round"
          }
        );
      } else if (pe.kind === "line")
        qe = /* @__PURE__ */ N.jsx(
          "line",
          {
            x1: I + pe.from.x,
            y1: H + pe.from.y,
            x2: I + pe.to.x,
            y2: H + pe.to.y,
            stroke: b !== "none" ? b : g,
            strokeWidth: D || 4,
            strokeLinecap: "round"
          }
        );
      else if (pe.kind === "path") {
        const De = pe.segments.map((E) => {
          const B = E.command;
          return B.kind === "M" ? \`M \${I + B.to.x} \${H + B.to.y}\` : B.kind === "L" ? \`L \${I + B.to.x} \${H + B.to.y}\` : B.kind === "Q" ? \`Q \${I + B.control.x} \${H + B.control.y} \${I + B.to.x} \${H + B.to.y}\` : B.kind === "C" ? \`C \${I + B.control1.x} \${H + B.control1.y} \${I + B.control2.x} \${H + B.control2.y} \${I + B.to.x} \${H + B.to.y}\` : "Z";
        }).join(" ");
        qe = /* @__PURE__ */ N.jsx(
          "path",
          {
            d: De,
            fill: g,
            fillOpacity: x,
            fillRule: pe.fillRule,
            stroke: b,
            strokeWidth: D,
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
        fill: g,
        children: m.text.split(\`
\`).map((pe, De, E) => /* @__PURE__ */ N.jsx(
          "tspan",
          {
            x: ne,
            dy: De ? m.style.fontSize * m.style.lineHeight : -(E.length - 1) * m.style.fontSize * m.style.lineHeight / 2,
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
        strokeOpacity: T?.paint.opacity,
        onMouseDown: Qe,
        children: [
          (S?.paint.kind && S.paint.kind !== "solid" || T?.paint.kind && T.paint.kind !== "solid") && /* @__PURE__ */ N.jsxs("defs", { children: [
            uv(S?.paint, p, I, H),
            uv(T?.paint, y, I, H)
          ] }),
          qe,
          ue && /* @__PURE__ */ N.jsx(
            "rect",
            {
              x: I - 2,
              y: H - 2,
              width: X + 4,
              height: U + 4,
              fill: "none",
              stroke: "var(--cs-accent)",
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
function lb(s) {
  const { ev: i } = s, c = i?.appearanceBlend;
  if (!i || !c) return /* @__PURE__ */ N.jsx(Zo, { ...s });
  const r = c.kind === "pose" ? { ...i, poseId: c.from } : { ...i, overrideAssetId: c.from };
  return /* @__PURE__ */ N.jsxs("g", { "data-transition": "crossfade", children: [
    /* @__PURE__ */ N.jsx("g", { opacity: 1 - c.progress, children: /* @__PURE__ */ N.jsx(Zo, { ...s, ev: r }) }),
    /* @__PURE__ */ N.jsx("g", { opacity: c.progress, children: /* @__PURE__ */ N.jsx(Zo, { ...s }) })
  ] });
}
function Zo({ doc: s, obj: i, ev: c, transform: r, session: o }) {
  const f = i.kind === "image" ? s.assets[c?.overrideAssetId ?? i.assetId] : void 0, h = mv(
    f?.kind === "image" ? f.source.blobId : void 0
  ), { x: m, y: p } = r.position, { width: y, height: S } = r.size, g = m + y / 2, x = p + S / 2;
  let T = null;
  if (i.kind === "character") {
    const b = s.assets[i.assetId], D = c?.poseId ?? i.poseOverrideId ?? (b?.kind === "character" ? b.defaultPoseId : void 0), I = D ? s.poses[D] : void 0, H = I ? s.artworks[I.artworkId] : b?.kind === "character" ? s.artworks[b.originalArtworkId] : void 0;
    H && (T = /* @__PURE__ */ N.jsx(
      "svg",
      {
        "aria-label": I ? i.name + " · " + I.name : i.name,
        x: m,
        y: p,
        width: y,
        height: S,
        viewBox: \`0 0 \${H.artboard.width} \${H.artboard.height}\`,
        children: /* @__PURE__ */ N.jsx(Po, { artwork: H })
      }
    ));
  } else if (i.kind === "artwork") {
    const b = s.assets[c?.overrideAssetId ?? i.assetId], D = b?.kind === "artwork" ? s.artworks[b.artworkId] : void 0;
    D && (T = /* @__PURE__ */ N.jsx(
      "svg",
      {
        x: m,
        y: p,
        width: y,
        height: S,
        viewBox: \`0 0 \${D.artboard.width} \${D.artboard.height}\`,
        children: /* @__PURE__ */ N.jsx(Po, { artwork: D })
      }
    ));
  } else if (i.kind === "shape") {
    const b = i.appearance.fills[0], D = c?.overrideColor ?? (b && b.enabled && b.paint.kind === "solid" ? b.paint.color : "none"), I = i.appearance.strokes[0], H = c?.overrideStrokeColor ?? (I && I.enabled !== !1 && I.paint.kind === "solid" ? I.paint.color : "none"), X = c?.overrideStrokeWidth ?? (I && I.enabled !== !1 ? I.width : 0);
    if (i.geometry.kind === "ellipse")
      T = /* @__PURE__ */ N.jsx(
        "ellipse",
        {
          cx: g,
          cy: x,
          rx: y / 2,
          ry: S / 2,
          fill: D,
          stroke: H,
          strokeWidth: X
        }
      );
    else if (i.geometry.kind === "rectangle")
      T = /* @__PURE__ */ N.jsx(
        "rect",
        {
          x: m,
          y: p,
          width: y,
          height: S,
          rx: c?.overrideCornerRadius ?? i.geometry.radius,
          fill: D,
          stroke: H,
          strokeWidth: X
        }
      );
    else if (i.geometry.kind === "star") {
      const U = [], ne = i.geometry.points, de = Math.min(y, S) / 2, he = de * i.geometry.innerRatio;
      for (let Q = 0; Q < ne * 2; Q++) {
        const W = Q % 2 === 0 ? de : he, Ce = Math.PI / ne * Q - Math.PI / 2;
        U.push(\`\${g + Math.cos(Ce) * W},\${x + Math.sin(Ce) * W}\`);
      }
      T = /* @__PURE__ */ N.jsx(
        "polygon",
        {
          points: U.join(" "),
          fill: D,
          stroke: H,
          strokeWidth: X
        }
      );
    } else if (i.geometry.kind === "polygon") {
      const U = i.geometry.points.map((ne) => \`\${m + ne.x},\${p + ne.y}\`).join(" ");
      T = /* @__PURE__ */ N.jsx("polygon", { points: U, fill: D, stroke: H, strokeWidth: X });
    }
  } else if (i.kind === "text") {
    const b = c?.overrideColor ?? (i.appearance.fills[0]?.paint.kind === "solid" ? i.appearance.fills[0].paint.color : "#1E293B"), D = c?.overrideText ?? i.text, I = i.style.align === "left" ? m : i.style.align === "right" ? m + y : g, H = i.style.align === "left" ? "start" : i.style.align === "right" ? "end" : "middle";
    if (c?.textUnits && c.textUnits.length > 0 && !c.overrideText) {
      const X = D.split(\`
\`), U = i.style.fontSize * i.style.lineHeight, ne = x - (X.length - 1) * U / 2, de = i.style.fontSize * 0.56 + i.style.letterSpacing, he = /* @__PURE__ */ new Map();
      for (const Q of c.textUnits) {
        const W = he.get(Q.lineIndex) ?? [];
        W.push(Q), he.set(Q.lineIndex, W);
      }
      T = /* @__PURE__ */ N.jsx("g", { "aria-label": D, children: X.map((Q, W) => {
        const Ce = he.get(W) ?? [], K = Q.length * de;
        let ue = i.style.align === "left" ? m : i.style.align === "right" ? m + y - K : g - K / 2;
        const Qe = ne + W * U;
        return /* @__PURE__ */ N.jsx("g", { children: Ce.map((qe, pe) => {
          const De = qe.text.length * de, E = ue + De / 2;
          return ue += De, /* @__PURE__ */ N.jsx(
            "text",
            {
              x: E,
              y: Qe,
              textAnchor: "middle",
              dominantBaseline: "central",
              fontFamily: i.style.fontFamily,
              fontSize: i.style.fontSize,
              fontWeight: i.style.fontWeight,
              fontStyle: i.style.italic ? "italic" : "normal",
              textDecoration: i.style.underline ? "underline" : void 0,
              letterSpacing: i.style.letterSpacing || void 0,
              fill: b,
              opacity: qe.opacity,
              transform: \`translate(\${qe.offsetX} \${qe.offsetY}) rotate(\${qe.rotationDeg} \${E} \${Qe}) translate(\${E} \${Qe}) scale(\${qe.scale}) translate(\${-E} \${-Qe})\`,
              children: qe.text
            },
            pe
          );
        }) }, W);
      }) });
    } else
      T = /* @__PURE__ */ N.jsx(
        "text",
        {
          x: I,
          y: x,
          textAnchor: H,
          dominantBaseline: "central",
          fontFamily: i.style.fontFamily,
          fontSize: i.style.fontSize,
          fontWeight: i.style.fontWeight,
          fontStyle: i.style.italic ? "italic" : "normal",
          textDecoration: i.style.underline ? "underline" : void 0,
          letterSpacing: i.style.letterSpacing || void 0,
          fill: b,
          children: D.split(\`
\`).map((X, U, ne) => /* @__PURE__ */ N.jsx(
            "tspan",
            {
              x: I,
              dy: U ? i.style.fontSize * i.style.lineHeight : -(ne.length - 1) * i.style.fontSize * i.style.lineHeight / 2,
              children: X || " "
            },
            U
          ))
        }
      );
  } else if (i.kind === "dataDisplay") {
    const b = i.appearance.fills[0]?.paint.kind === "solid" ? i.appearance.fills[0].paint.color : "#312E81", D = o ? os(i.binding, s, o) : void 0, I = i.binding.kind === "variable" ? s.variables[i.binding.variableId]?.initial : void 0, H = z1(
      D?.ok ? D.value : I,
      i.format.prefix,
      i.format.suffix
    );
    T = /* @__PURE__ */ N.jsx(
      "text",
      {
        x: i.style.align === "right" ? m + y : i.style.align === "left" ? m : g,
        y: x,
        textAnchor: i.style.align === "right" ? "end" : i.style.align === "left" ? "start" : "middle",
        dominantBaseline: "central",
        fontFamily: i.style.fontFamily,
        fontSize: i.style.fontSize,
        fontWeight: i.style.fontWeight,
        fontStyle: i.style.italic ? "italic" : "normal",
        textDecoration: i.style.underline ? "underline" : void 0,
        letterSpacing: i.style.letterSpacing || void 0,
        fill: b,
        children: H
      }
    );
  } else i.kind === "image" && h && (T = /* @__PURE__ */ N.jsx(
    "image",
    {
      href: h,
      x: m,
      y: p,
      width: y,
      height: S,
      preserveAspectRatio: i.fit === "stretch" ? "none" : i.fit === "fill" ? "xMidYMid slice" : "xMidYMid meet"
    }
  ));
  return T;
}
function sb(s) {
  return s.kind === "shape" || s.kind === "text" || s.kind === "dataDisplay" ? s.appearance.effects : s.appearanceOverride?.effects ?? [];
}
function cv(s) {
  const i = (c) => Math.max(0, Math.min(255, Math.round(c))).toString(16).padStart(2, "0").toUpperCase();
  return \`#\${i(s.r)}\${i(s.g)}\${i(s.b)}\`;
}
function ub(s, i) {
  const c = sb(s), r = i?.effectParamOverrides;
  return r ? c.map((o) => {
    const f = r[o.id];
    return !f || !("params" in o) ? o : { ...o, params: f };
  }) : c;
}
function cb(s, i, c) {
  if (!s || s.enabled === !1) return;
  const { rotationX: r, rotationY: o, rotationZ: f, depth: h } = s.params;
  if (r === 0 && o === 0 && f === 0 && h === 0)
    return;
  const m = (K) => K * Math.PI / 180, p = Math.cos(m(r)), y = Math.sin(m(r)), S = Math.cos(m(o)), g = Math.sin(m(o)), x = Math.cos(m(f)), T = Math.sin(m(f)), b = x * S, D = x * g * y - T * p, I = T * S, H = T * g * y + x * p, X = 1e3, U = X / Math.max(100, X - h), ne = b * U, de = I * U, he = D * U, Q = H * U, W = i - ne * i - he * c, Ce = c - de * i - Q * c;
  return \`matrix(\${ne.toFixed(5)} \${de.toFixed(5)} \${he.toFixed(5)} \${Q.toFixed(5)} \${W.toFixed(3)} \${Ce.toFixed(3)})\`;
}
function _v(s) {
  return s.some(
    (i) => i.enabled !== !1 && (i.kind === "innerShadow" || i.kind === "dropShadow" || i.kind === "layerBlur" || i.kind === "noise" || i.kind === "texture")
  );
}
const rb = ({ filterId: s, effects: i }) => {
  const c = i.filter((h) => h.enabled !== !1);
  if (!_v(c)) return null;
  let r = 0, o = "SourceGraphic";
  const f = [];
  for (const h of c) {
    r += 1;
    const m = \`eff_\${r}\`;
    if (h.kind === "texture" && h.params.radius > 0) {
      const p = (0.04 / Math.max(0.1, h.params.size.x)).toFixed(4), y = (0.04 / Math.max(0.1, h.params.size.y)).toFixed(4), S = \`\${m}_tex\`, g = \`\${m}_disp\`;
      f.push(
        /* @__PURE__ */ N.jsx(
          "feTurbulence",
          {
            type: "turbulence",
            baseFrequency: \`\${p} \${y}\`,
            numOctaves: 2,
            seed: h.params.seed,
            result: S
          },
          \`\${m}_t\`
        ),
        /* @__PURE__ */ N.jsx(
          "feDisplacementMap",
          {
            in: o,
            in2: S,
            scale: h.params.radius * 2,
            xChannelSelector: "R",
            yChannelSelector: "G",
            result: h.params.clipToShape ? g : m
          },
          \`\${m}_d\`
        )
      ), h.params.clipToShape && f.push(
        /* @__PURE__ */ N.jsx(
          "feComposite",
          {
            in: g,
            in2: "SourceAlpha",
            operator: "in",
            result: m
          },
          \`\${m}_c\`
        )
      ), o = m;
    } else if (h.kind === "layerBlur") {
      const p = h.params.mode === "uniform" ? h.params.radius : (h.params.start + h.params.end) / 2;
      p > 0 && (f.push(
        /* @__PURE__ */ N.jsx(
          "feGaussianBlur",
          {
            in: o,
            stdDeviation: p / 2,
            result: m
          },
          m
        )
      ), o = m);
    } else if (h.kind === "noise" && h.params.density > 0) {
      const p = (0.35 / Math.max(0.1, h.params.size.x)).toFixed(4), y = (0.35 / Math.max(0.1, h.params.size.y)).toFixed(4), S = h.params.mode === "multi" ? h.params.opacity * h.params.density : h.params.monoColor.a * h.params.density, g = \`\${m}_n\`, x = \`\${m}_nc\`, T = \`\${m}_nm\`;
      if (f.push(
        /* @__PURE__ */ N.jsx(
          "feTurbulence",
          {
            type: "fractalNoise",
            baseFrequency: \`\${p} \${y}\`,
            numOctaves: 2,
            seed: h.params.seed,
            result: g
          },
          \`\${m}_t\`
        )
      ), h.params.mode === "multi")
        f.push(
          /* @__PURE__ */ N.jsx(
            "feColorMatrix",
            {
              in: g,
              type: "matrix",
              values: \`1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 \${S.toFixed(3)} 0\`,
              result: x
            },
            \`\${m}_m\`
          )
        );
      else {
        const b = h.params.monoColor, D = (b.r / 255).toFixed(3), I = (b.g / 255).toFixed(3), H = (b.b / 255).toFixed(3);
        f.push(
          /* @__PURE__ */ N.jsx(
            "feColorMatrix",
            {
              in: g,
              type: "matrix",
              values: \`0 0 0 0 \${D}  0 0 0 0 \${I}  0 0 0 0 \${H}  0 0 0 \${S.toFixed(3)} 0\`,
              result: x
            },
            \`\${m}_m\`
          )
        );
      }
      f.push(
        /* @__PURE__ */ N.jsx("feComposite", { in: x, in2: "SourceAlpha", operator: "in", result: T }, \`\${m}_clip\`),
        /* @__PURE__ */ N.jsxs("feMerge", { result: m, children: [
          /* @__PURE__ */ N.jsx("feMergeNode", { in: o }),
          /* @__PURE__ */ N.jsx("feMergeNode", { in: T })
        ] }, \`\${m}_merge\`)
      ), o = m;
    } else if (h.kind === "innerShadow") {
      const p = cv(h.params.color), y = \`\${m}_off\`, S = \`\${m}_blur\`, g = \`\${m}_inv\`, x = \`\${m}_flood\`, T = \`\${m}_col\`, b = \`\${m}_clip\`;
      f.push(
        /* @__PURE__ */ N.jsx("feOffset", { in: "SourceAlpha", dx: h.params.offset.x, dy: h.params.offset.y, result: y }, \`\${m}_o\`),
        /* @__PURE__ */ N.jsx("feGaussianBlur", { in: y, stdDeviation: h.params.blur / 2, result: S }, \`\${m}_b\`),
        /* @__PURE__ */ N.jsx("feComposite", { in: "SourceAlpha", in2: S, operator: "out", result: g }, \`\${m}_i\`),
        /* @__PURE__ */ N.jsx("feFlood", { floodColor: p, floodOpacity: h.params.color.a, result: x }, \`\${m}_f\`),
        /* @__PURE__ */ N.jsx("feComposite", { in: x, in2: g, operator: "in", result: T }, \`\${m}_ci\`),
        /* @__PURE__ */ N.jsx("feComposite", { in: T, in2: "SourceAlpha", operator: "in", result: b }, \`\${m}_ca\`),
        /* @__PURE__ */ N.jsxs("feMerge", { result: m, children: [
          /* @__PURE__ */ N.jsx("feMergeNode", { in: o }),
          /* @__PURE__ */ N.jsx("feMergeNode", { in: b })
        ] }, \`\${m}_m\`)
      ), o = m;
    } else if (h.kind === "dropShadow") {
      const p = cv(h.params.color), y = h.params.spread, S = y !== 0 ? \`\${m}_morph\` : "SourceAlpha";
      y !== 0 && f.push(
        /* @__PURE__ */ N.jsx(
          "feMorphology",
          {
            in: "SourceAlpha",
            operator: y > 0 ? "dilate" : "erode",
            radius: Math.abs(y),
            result: S
          },
          \`\${m}_sp\`
        )
      );
      const g = \`\${m}_off\`, x = \`\${m}_blur\`, T = \`\${m}_flood\`, b = \`\${m}_col\`, D = \`\${m}_mask\`;
      f.push(
        /* @__PURE__ */ N.jsx("feOffset", { in: S, dx: h.params.offset.x, dy: h.params.offset.y, result: g }, \`\${m}_o\`),
        /* @__PURE__ */ N.jsx("feGaussianBlur", { in: g, stdDeviation: h.params.blur / 2, result: x }, \`\${m}_b\`),
        /* @__PURE__ */ N.jsx("feFlood", { floodColor: p, floodOpacity: h.params.color.a, result: T }, \`\${m}_f\`),
        /* @__PURE__ */ N.jsx("feComposite", { in: T, in2: x, operator: "in", result: b }, \`\${m}_ci\`)
      );
      let I = b;
      h.params.showBehindTransparentAreas || (f.push(
        /* @__PURE__ */ N.jsx("feComposite", { in: b, in2: "SourceAlpha", operator: "out", result: D }, \`\${m}_out\`)
      ), I = D), f.push(
        /* @__PURE__ */ N.jsxs("feMerge", { result: m, children: [
          /* @__PURE__ */ N.jsx("feMergeNode", { in: I }),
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
}, ob = ({ x: s, y: i, width: c, height: r, effects: o }) => {
  const f = Ne.useRef(null), h = o.find(
    (p) => p.kind === "backgroundBlur" && p.enabled !== !1
  ), m = h ? h.params.mode === "uniform" ? h.params.radius : (h.params.start + h.params.end) / 2 : 0;
  return Ne.useLayoutEffect(() => {
    const p = f.current;
    p && p.style.setProperty("--cs-bg-blur", \`\${Math.max(0, m)}px\`);
  }, [m]), !h || m <= 0 ? null : /* @__PURE__ */ N.jsx("foreignObject", { x: s, y: i, width: c, height: r, className: "cs-backdrop-blur-fo", children: /* @__PURE__ */ N.jsx("div", { ref: f, className: "cs-backdrop-blur" }) });
};
function fb({ activity: s, run: i, submit: c, paused: r }) {
  const o = Ne.useRef(null), f = Ne.useRef(null), [h, m] = Ne.useState(""), p = () => {
    f.current && clearTimeout(f.current);
    const x = o.current;
    x && (o.current = null, x.onresult = null, x.onerror = null, x.onend = null, x.abort());
  };
  if (Ne.useEffect(() => (r && p(), p), [r, i.attemptId]), s.config.grading === "pronunciation") return /* @__PURE__ */ N.jsx("div", { className: "cs-activity-hud", role: "status", children: "This lesson requires a pronunciation assessment provider." });
  const y = (x) => {
    p(), c({ kind: "voicePhase", phase: "failed", errorReason: x });
  }, S = (x) => {
    x.trim() && (p(), c({ kind: "voicePhase", phase: "finished", transcript: x }), c({ kind: "submit" }));
  }, g = () => {
    if (o.current) {
      p(), c({ kind: "voicePhase", phase: "ready" });
      return;
    }
    const x = window, T = x.SpeechRecognition ?? x.webkitSpeechRecognition;
    if (!T) {
      y("Speech recognition is unavailable in this browser.");
      return;
    }
    const b = new T();
    o.current = b, b.lang = s.config.language, b.interimResults = !1, b.onresult = (D) => {
      if (o.current !== b) return;
      const I = Array.from(D.results).find((H) => H.isFinal);
      I?.[0].transcript.trim() && S(I[0].transcript);
    }, b.onerror = () => y("Could not recognize speech. Try again."), b.onend = () => y("No final transcript received.");
    try {
      b.start(), c({ kind: "voicePhase", phase: "listening" }), f.current = setTimeout(() => y("Listening timed out."), Math.max(1, Math.min(s.config.recordingLimitMs, s.config.recognitionTimeoutMs)));
    } catch {
      y("Microphone access is unavailable.");
    }
  };
  return /* @__PURE__ */ N.jsxs("div", { className: "cs-activity-hud", children: [
    /* @__PURE__ */ N.jsxs("button", { className: "cs-btn cs-btn--primary", disabled: r, onClick: g, children: [
      /* @__PURE__ */ N.jsx(b1, { size: 15 }),
      o.current ? "Stop listening" : "Speak answer"
    ] }),
    i.errorReason && /* @__PURE__ */ N.jsx("span", { role: "status", children: i.errorReason }),
    s.config.textFallback && /* @__PURE__ */ N.jsxs("form", { onSubmit: (x) => {
      x.preventDefault(), S(h);
    }, children: [
      /* @__PURE__ */ N.jsx("input", { "aria-label": "Typed answer", className: "cs-activity-hud__input", value: h, onChange: (x) => m(x.target.value) }),
      /* @__PURE__ */ N.jsx("button", { className: "cs-btn", disabled: r || !h.trim(), children: "Submit" })
    ] })
  ] });
}
const db = ({
  project: s,
  mode: i,
  startSceneId: c,
  testActivityId: r,
  onlyScene: o,
  showDiagnosticsToggle: f = !1
}) => {
  const h = Ne.useMemo(
    () => new ib(s, { mode: i, startSceneId: c, testActivityId: r, onlyScene: o }),
    [s, i, c, r, o]
  ), [, m] = Ne.useState(0), [p, y] = Ne.useState(!1), [S, g] = Ne.useState(null), [x, T] = Ne.useState(null), [b, D] = Ne.useState("#EF4444"), [I, H] = Ne.useState(!1), X = Ne.useRef(0);
  Ne.useEffect(() => {
    let E = performance.now();
    const B = (F) => {
      const be = Math.min(100, F - E);
      E = F, h.step(be), m((ve) => ve + 1), X.current = requestAnimationFrame(B);
    };
    return X.current = requestAnimationFrame(B), () => cancelAnimationFrame(X.current);
  }, [h]);
  const U = h.session, ne = s.scenes[U.sceneId], de = Ne.useMemo(() => vv(s, U.sceneId), [s, U.sceneId]), he = h.evaluateVisuals(), Q = s.settings.canvas.width, W = s.settings.canvas.height, Ce = h.activeInputActivityId, K = Ce ? s.activities[Ce] : void 0, ue = Ce ? U.activities[Ce] : void 0, Qe = ne?.background.kind === "asset" ? s.assets[ne.background.assetId] : void 0, qe = Qe?.kind === "artwork" ? s.artworks[Qe.artworkId] : void 0, pe = (de?.visualItems ?? []).map((E) => s.objects[E.objectId]).filter((E) => !!E), De = (E) => {
    const B = he[E.id];
    if (!B || !B.visible) return null;
    const F = ue?.kind === "puzzle" ? ue.placements.find((Je) => Je.objectId === E.id) : void 0, be = ue?.kind === "dragDrop" ? ue.placements.find((Je) => Je.sourceId === E.id) : void 0, ve = be && he[be.targetId]?.transform, Ke = F ? { ...B.transform, position: F.position, rotationDeg: F.rotationDeg } : ve ? { ...B.transform, position: { x: ve.position.x + (ve.size.width - B.transform.size.width) / 2, y: ve.position.y + (ve.size.height - B.transform.size.height) / 2 } } : B.transform, Et = K?.kind === "coloring" && K.config.regions.find((Je) => Je.objectId === E.id), yn = Et && ue?.kind === "coloring" ? ue.regionColors[Et.id] : void 0, k = () => {
      Et && K ? h.submitActivityInput(K.id, { kind: "colorRegion", regionId: Et.id, color: b }) : h.tapObject(E.id);
    }, { x: Y, y: ae } = Ke.position, { width: ie, height: ke } = Ke.size, Se = Y + ie / 2, Ae = ae + ke / 2, ee = Ke.rotationDeg + B.offsetRotationDeg, ce = (Ke.flipX ? -1 : 1) * (Ke.scale?.x ?? 1) * B.squashX, on = (Ke.flipY ? -1 : 1) * (Ke.scale?.y ?? 1) * B.squashY, ea = ub(E, B), ta = ea.find(
      (Je) => Je.kind === "transform3d"
    ), qt = cb(ta, Se, Ae), tt = \`cs-player-eff-\${E.id}\`, Ze = _v(ea), Jt = \`translate(\${B.offsetX} \${B.offsetY}) rotate(\${ee} \${Se} \${Ae}) translate(\${Se} \${Ae}) scale(\${ce} \${on}) translate(\${-Se} \${-Ae})\${qt ? \` \${qt}\` : ""}\`;
    return /* @__PURE__ */ N.jsxs(
      "g",
      {
        transform: Jt,
        opacity: B.opacity,
        className: "cs-player-obj",
        role: "button",
        "aria-label": E.name,
        tabIndex: 0,
        onKeyDown: (Je) => {
          (Je.key === "Enter" || Je.key === " ") && (Je.preventDefault(), k());
        },
        onPointerDown: (Je) => {
          if (!F || F.locked || !K) return;
          const na = Je.currentTarget.ownerSVGElement?.getScreenCTM();
          if (!na) return;
          const Da = new DOMPoint(Je.clientX, Je.clientY).matrixTransform(na.inverse()), Ft = Je.currentTarget;
          Ft.setPointerCapture(Je.pointerId);
          const oi = (fi) => {
            const sl = new DOMPoint(fi.clientX, fi.clientY).matrixTransform(na.inverse());
            h.submitActivityInput(K.id, { kind: "placePuzzlePiece", objectId: E.id, position: { x: F.position.x + sl.x - Da.x, y: F.position.y + sl.y - Da.y }, rotationDeg: F.rotationDeg }), Ft.removeEventListener("pointercancel", ja);
          }, ja = () => Ft.removeEventListener("pointerup", oi);
          Ft.addEventListener("pointerup", oi, { once: !0 }), Ft.addEventListener("pointercancel", ja, { once: !0 });
        },
        onClick: k,
        children: [
          /* @__PURE__ */ N.jsx(rb, { filterId: tt, effects: ea }),
          /* @__PURE__ */ N.jsx(ob, { x: Y, y: ae, width: ie, height: ke, effects: ea }),
          /* @__PURE__ */ N.jsx("g", { filter: Ze ? \`url(#\${tt})\` : void 0, children: /* @__PURE__ */ N.jsx(lb, { doc: s, obj: E, ev: yn ? { ...B, overrideColor: yn } : B, transform: Ke, session: U }) }),
          B.highlight && /* @__PURE__ */ N.jsx(r1, { effect: B.highlight, transform: Ke })
        ]
      },
      E.id
    );
  };
  return /* @__PURE__ */ N.jsxs("div", { className: "cs-player", children: [
    de?.audioItems.map((E) => {
      const B = s.assets[E.clip.assetId], F = de.audioItems.some((be) => be.track.audio?.solo);
      return B?.kind === "audio" && /* @__PURE__ */ N.jsx(
        d1,
        {
          item: E,
          asset: B,
          sceneTime: U.sceneTimeMs,
          playing: U.status === "playing" && (!F || !!E.track.audio?.solo)
        },
        E.clipId
      );
    }),
    /* @__PURE__ */ N.jsxs("div", { className: "cs-player__bar", children: [
      /* @__PURE__ */ N.jsxs("div", { className: "cs-player__controls", children: [
        /* @__PURE__ */ N.jsxs(
          "button",
          {
            type: "button",
            className: "cs-btn cs-btn--sm cs-btn--primary",
            onClick: () => U.status === "paused" ? h.resume() : h.pause(),
            children: [
              U.status === "paused" ? /* @__PURE__ */ N.jsx(T1, { size: 14 }) : /* @__PURE__ */ N.jsx(S1, { size: 14 }),
              /* @__PURE__ */ N.jsx("span", { children: U.status === "paused" ? "Resume" : "Pause" })
            ]
          }
        ),
        /* @__PURE__ */ N.jsxs("button", { type: "button", className: "cs-btn cs-btn--sm", onClick: () => h.restart(), children: [
          /* @__PURE__ */ N.jsx(Kg, { size: 14 }),
          /* @__PURE__ */ N.jsx("span", { children: "Restart" })
        ] }),
        /* @__PURE__ */ N.jsxs("span", { className: "cs-player__status", children: [
          ne?.name ?? "Ended",
          " · ",
          U.status
        ] })
      ] }),
      /* @__PURE__ */ N.jsxs("div", { className: "cs-player__controls", children: [
        /* @__PURE__ */ N.jsxs("span", { className: "cs-player__time tabular-nums", children: [
          "Scene ",
          (U.sceneTimeMs / 1e3).toFixed(1),
          "s / ",
          ((de?.durationMs ?? 0) / 1e3).toFixed(1),
          "s"
        ] }),
        f && /* @__PURE__ */ N.jsxs(
          "button",
          {
            type: "button",
            className: \`cs-btn cs-btn--sm \${p ? "cs-btn--primary" : ""}\`,
            onClick: () => y((E) => !E),
            children: [
              /* @__PURE__ */ N.jsx(y1, { size: 14 }),
              /* @__PURE__ */ N.jsx("span", { children: "Trace" })
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ N.jsxs("div", { className: "cs-player__stage-wrap", children: [
      /* @__PURE__ */ N.jsxs("svg", { className: "cs-player__svg", viewBox: \`0 0 \${Q} \${W}\`, children: [
        ne?.background.kind === "solid" ? /* @__PURE__ */ N.jsx("rect", { x: 0, y: 0, width: Q, height: W, fill: ne.background.color }) : qe ? /* @__PURE__ */ N.jsx("svg", { x: 0, y: 0, width: Q, height: W, viewBox: \`0 0 \${qe.artboard.width} \${qe.artboard.height}\`, preserveAspectRatio: "xMidYMid slice", children: /* @__PURE__ */ N.jsx(Po, { artwork: qe }) }) : /* @__PURE__ */ N.jsx("rect", { x: 0, y: 0, width: Q, height: W, fill: "#F8FAFC" }),
        pe.map((E) => De(E)),
        /* @__PURE__ */ N.jsx(c1, { states: he, width: Q, height: W, included: pe.map((E) => E.id) }),
        K?.kind === "drawingTracing" && ue?.kind === "drawingTracing" && s.objects[K.config.regionObjectId] && /* @__PURE__ */ N.jsx(
          o1,
          {
            activity: K,
            run: ue,
            region: s.objects[K.config.regionObjectId],
            submit: (E) => h.submitActivityInput(K.id, { kind: "addStroke", stroke: E })
          },
          ue.attemptId
        )
      ] }),
      K && ue && ue.status !== "completed" && /* @__PURE__ */ N.jsxs("div", { className: "cs-player__activity-overlay", children: [
        K.feedbackBarrier === "manualContinue" && ue.status === "feedback" && /* @__PURE__ */ N.jsx(
          "button",
          {
            className: "cs-btn cs-btn--primary",
            disabled: U.feedbackTimeMs < (h.pendingBarrier?.requiredActionEndMs ?? 0),
            onClick: () => h.continueAfterFeedback(),
            children: "Continue"
          }
        ),
        K.kind === "multipleChoice" && ue.kind === "multipleChoice" && /* @__PURE__ */ N.jsx("div", { className: "cs-activity-hud", children: ue.optionOrder.map((E) => {
          const B = K.config.options.find((F) => F.id === E);
          return B && /* @__PURE__ */ N.jsx(
            "button",
            {
              className: "cs-btn",
              "aria-pressed": ue.selectedOptionIds.includes(E),
              onClick: () => h.submitActivityInput(K.id, { kind: "selectOption", optionId: E }),
              children: s.objects[B.objectId]?.name
            },
            E
          );
        }) }),
        ue.kind === "counting" && /* @__PURE__ */ N.jsxs("output", { className: "cs-activity-hud", children: [
          "Count ",
          ue.count
        ] }),
        K.kind === "puzzle" && ue.kind === "puzzle" && K.config.allowRotation && /* @__PURE__ */ N.jsx("div", { className: "cs-activity-hud", children: ue.placements.map((E) => /* @__PURE__ */ N.jsxs(
          "button",
          {
            className: "cs-btn",
            disabled: E.locked,
            onClick: () => h.submitActivityInput(K.id, { ...E, kind: "placePuzzlePiece", rotationDeg: (E.rotationDeg + 15) % 360 }),
            children: [
              "Rotate ",
              s.objects[E.objectId]?.name
            ]
          },
          E.objectId
        )) }),
        K.submission.mode === "manual" && !["fillBlanks", "voiceAnswer", "arrangeOrder"].includes(K.kind) && /* @__PURE__ */ N.jsx("button", { className: "cs-btn cs-btn--primary", onClick: () => h.submitActivityInput(K.id, { kind: "submit" }), children: "Check answer" }),
        K.kind === "fillBlanks" && ue.kind === "fillBlanks" && /* @__PURE__ */ N.jsxs("div", { className: "cs-activity-hud", children: [
          K.config.blanks.map((E) => /* @__PURE__ */ N.jsx(
            "input",
            {
              type: "text",
              className: "cs-activity-hud__input",
              placeholder: E.placeholder || "Type answer…",
              value: ue.responses[E.id] ?? "",
              onCompositionStart: () => H(!0),
              onCompositionEnd: (B) => {
                H(!1), h.submitActivityInput(K.id, {
                  kind: "setBlank",
                  blankId: E.id,
                  value: B.target.value
                });
              },
              onChange: (B) => h.submitActivityInput(K.id, {
                kind: "setBlank",
                blankId: E.id,
                value: B.target.value
              }),
              onKeyDown: (B) => {
                B.key === "Enter" && !I && h.submitActivityInput(K.id, { kind: "submit" });
              }
            },
            E.id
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
          ue.currentOrder.map((E, B) => /* @__PURE__ */ N.jsxs(
            "button",
            {
              type: "button",
              className: "cs-btn",
              onClick: () => h.submitActivityInput(K.id, {
                kind: "reorderItem",
                fromIndex: B,
                toIndex: (B + 1) % ue.currentOrder.length
              }),
              children: [
                s.objects[E]?.name ?? E,
                " ↻"
              ]
            },
            E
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
          K.config.draggableIds.map((E) => /* @__PURE__ */ N.jsxs(
            "button",
            {
              type: "button",
              className: \`cs-btn \${x === E ? "cs-btn--primary" : ""}\`,
              onClick: () => T(E),
              children: [
                "Pick: ",
                s.objects[E]?.name ?? E
              ]
            },
            E
          )),
          x && K.config.targets.map((E) => /* @__PURE__ */ N.jsxs(
            "button",
            {
              type: "button",
              className: "cs-btn",
              onClick: () => {
                h.submitActivityInput(K.id, {
                  kind: "placeDraggable",
                  draggableId: x,
                  targetId: E.objectId
                }), T(null);
              },
              children: [
                "Drop on ",
                s.objects[E.objectId]?.name ?? E.objectId
              ]
            },
            E.objectId
          ))
        ] }),
        K.kind === "matchPairs" && ue.kind === "matchPairs" && /* @__PURE__ */ N.jsxs("div", { className: "cs-activity-hud", children: [
          K.config.sourceIds.map((E) => /* @__PURE__ */ N.jsx(
            "button",
            {
              type: "button",
              className: \`cs-btn \${S === E ? "cs-btn--primary" : ""}\`,
              onClick: () => g(E),
              children: s.objects[E]?.name ?? E
            },
            E
          )),
          S && K.config.targetIds.map((E) => /* @__PURE__ */ N.jsxs(
            "button",
            {
              type: "button",
              className: "cs-btn",
              onClick: () => {
                h.submitActivityInput(K.id, {
                  kind: "connectPair",
                  sourceId: S,
                  targetId: E
                }), g(null);
              },
              children: [
                "→ ",
                s.objects[E]?.name ?? E
              ]
            },
            E
          ))
        ] }),
        K.kind === "coloring" && ue.kind === "coloring" && /* @__PURE__ */ N.jsxs("div", { className: "cs-activity-hud", children: [
          K.config.palette.map((E) => /* @__PURE__ */ N.jsx(
            "button",
            {
              type: "button",
              className: \`cs-btn \${b === E ? "cs-btn--primary" : ""}\`,
              onClick: () => D(E),
              children: E
            },
            E
          )),
          K.config.regions.map((E) => /* @__PURE__ */ N.jsxs(
            "button",
            {
              type: "button",
              className: "cs-btn",
              onClick: () => h.submitActivityInput(K.id, {
                kind: "colorRegion",
                regionId: E.id,
                color: b
              }),
              children: [
                "Fill ",
                E.id
              ]
            },
            E.id
          ))
        ] }),
        K.kind === "voiceAnswer" && ue.kind === "voiceAnswer" && /* @__PURE__ */ N.jsx(
          fb,
          {
            activity: K,
            run: ue,
            paused: U.status === "paused",
            submit: (E) => h.submitActivityInput(K.id, E)
          },
          ue.attemptId
        ),
        K.kind === "interactiveStory" && /* @__PURE__ */ N.jsx("div", { className: "cs-activity-hud", children: bv(K, s, U, U.sceneId).map((E) => /* @__PURE__ */ N.jsx(
          "button",
          {
            type: "button",
            className: "cs-btn cs-btn--primary",
            onClick: () => h.submitActivityInput(K.id, {
              kind: "chooseStory",
              choiceId: E.id
            }),
            children: s.objects[E.objectId]?.name ?? E.id
          },
          E.id
        )) })
      ] }),
      U.status === "ended" && /* @__PURE__ */ N.jsxs("div", { className: "cs-player__ended", children: [
        /* @__PURE__ */ N.jsx("h3", { children: "Lesson Complete" }),
        /* @__PURE__ */ N.jsxs("button", { type: "button", className: "cs-btn cs-btn--primary", onClick: () => h.restart(), children: [
          /* @__PURE__ */ N.jsx(Kg, { size: 15 }),
          /* @__PURE__ */ N.jsx("span", { children: "Play Again" })
        ] })
      ] })
    ] }),
    p && /* @__PURE__ */ N.jsx("div", { className: "cs-player__debug", children: /* @__PURE__ */ N.jsxs("div", { className: "cs-player__debug-cols", children: [
      /* @__PURE__ */ N.jsxs("div", { children: [
        /* @__PURE__ */ N.jsx("strong", { children: "Variables:" }),
        " ",
        Object.entries(U.variables).map(([E, B]) => \`\${s.variables[E]?.name ?? E}=\${String(B)}\`).join(", ") || "none"
      ] }),
      /* @__PURE__ */ N.jsxs("div", { children: [
        /* @__PURE__ */ N.jsxs("strong", { children: [
          "Events (",
          h.debugTrace.length,
          "):"
        ] }),
        " ",
        h.debugTrace.slice(-5).map((E) => E.summary).join(" → ")
      ] })
    ] }) })
  ] });
};
async function hb() {
  const s = Ep.createRoot(document.getElementById("root"));
  try {
    const i = await fetch("./lesson.json");
    if (!i.ok) throw new Error("Could not load lesson.json.");
    const c = s1(await i.json());
    if (!c.ok || !c.document) throw new Error("The lesson is invalid.");
    const r = c.document;
    document.title = r.name, document.documentElement.lang = r.settings.language, s.render(/* @__PURE__ */ N.jsx(db, { project: r, mode: "player" }));
  } catch (i) {
    s.render(/* @__PURE__ */ N.jsx("p", { role: "alert", children: i instanceof Error ? i.message : "Could not open lesson." }));
  }
}
hb();
`,e=`.cs-backdrop-blur-fo{pointer-events:none;overflow:hidden}.cs-backdrop-blur{inline-size:100%;block-size:100%;backdrop-filter:blur(var(--cs-bg-blur, 0px));-webkit-backdrop-filter:blur(var(--cs-bg-blur, 0px))}.cs-player{display:flex;flex-direction:column;inline-size:100%;block-size:100%;background:var(--cs-bg-workspace)}.cs-player__bar{display:flex;align-items:center;justify-content:space-between;padding:var(--cs-space-2) var(--cs-space-4);background:var(--cs-bg-panel);border-block-end:1px solid var(--cs-border)}.cs-player__controls{display:flex;align-items:center;gap:var(--cs-space-2)}.cs-player__status{font-size:var(--cs-text-control);color:var(--cs-text-secondary)}.cs-player__time{font-size:var(--cs-text-control);color:var(--cs-accent-strong)}.cs-player__stage-wrap{flex:1;position:relative;display:flex;align-items:center;justify-content:center;padding:var(--cs-space-4);background:var(--cs-bg-canvas);overflow:hidden}.cs-player__svg{max-inline-size:100%;max-block-size:100%;aspect-ratio:16/9;border:1px solid var(--cs-border-strong);border-radius:var(--cs-radius-md);box-shadow:0 12px 36px #00000080}.cs-player__activity-overlay{position:absolute;inset-block-end:var(--cs-space-5);inset-inline:0;display:flex;justify-content:center;pointer-events:none}.cs-player__ended{position:absolute;padding:var(--cs-space-5);background:var(--cs-bg-panel);border:1px solid var(--cs-border-strong);border-radius:var(--cs-radius-lg);box-shadow:var(--cs-shadow-dialog);display:flex;flex-direction:column;align-items:center;gap:var(--cs-space-3)}.cs-player__ended h3{margin:0}.cs-player__debug{padding:var(--cs-space-2) var(--cs-space-4);background:var(--cs-bg-elevated);border-block-start:1px solid var(--cs-border);font-size:var(--cs-text-meta);color:var(--cs-text-secondary)}.cs-player__debug-cols{display:flex;flex-direction:column;gap:4px}.cs-player-obj{cursor:pointer}.cs-activity-hud{pointer-events:auto;display:flex;flex-wrap:wrap;align-items:center;gap:var(--cs-space-2);padding:var(--cs-space-2) var(--cs-space-3);background:var(--cs-bg-panel);border:1px solid var(--cs-accent);border-radius:var(--cs-radius-lg);box-shadow:var(--cs-shadow-popover)}.cs-activity-hud__input{block-size:36px;padding-inline:var(--cs-space-3);background:var(--cs-bg-input);border:1px solid var(--cs-border);border-radius:var(--cs-radius-md);color:var(--cs-text);font-size:15px}.cs-player__drawing-area,.cs-player-obj{touch-action:none}.cs-player__drawing-area{cursor:crosshair}.cs-activity-hud button[aria-pressed=true]{outline:2px solid var(--cs-accent)}:root{--cs-bg-workspace: #181818;--cs-bg-canvas: #181818;--cs-bg-panel: #222222;--cs-bg-elevated: #262626;--cs-bg-input: #303030;--cs-bg-hover: #383838;--cs-bg-selected: #3A3A3A;--cs-border: #383838;--cs-border-strong: #4A4A4A;--cs-accent: #8CB4DC;--cs-accent-hover: #9EC2E6;--cs-accent-strong: #A8C8EA;--cs-on-accent: #181818;--cs-primary-btn-bg: #E8E8E8;--cs-primary-btn-hover: #F5F5F5;--cs-primary-btn-text: #181818;--cs-text: #E8E8E8;--cs-text-secondary: #969696;--cs-text-muted: #707070;--cs-focus: #8CB4DC;--cs-success: #56B89D;--cs-warning: #E5B65D;--cs-danger: #E57373;--cs-info: #8CB4DC;--cs-clip-visual: #3A3A3A;--cs-clip-interactive: #4A4030;--cs-clip-audio: #2E4641;--cs-clip-label: #E8E8E8;--cs-playhead: #8CB4DC;--cs-canvas-dot: rgba(255, 255, 255, .08);--cs-backdrop: rgba(16, 16, 16, .72);color-scheme:dark}:root{--cs-space-1: 4px;--cs-space-2: 8px;--cs-space-3: 12px;--cs-space-4: 16px;--cs-space-5: 24px;--cs-space-6: 32px;--cs-radius-sm: 4px;--cs-radius-md: 6px;--cs-radius-lg: 8px;--cs-shadow-popover: 0 8px 24px rgba(0, 0, 0, .45);--cs-shadow-dialog: 0 16px 40px rgba(0, 0, 0, .55);--cs-transition-fast: .12s cubic-bezier(.2, 0, 0, 1);--cs-transition-panel: .18s cubic-bezier(.2, 0, 0, 1)}:root{--cs-font-sans: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans Tamil", "Kohinoor Tamil", system-ui, sans-serif;--cs-font-mono: ui-monospace, "SFMono-Regular", Menlo, Monaco, Consolas, monospace;--cs-text-project-title: 15px;--cs-text-panel-heading: 14px;--cs-text-section-heading: 13px;--cs-text-label: 13px;--cs-text-control: 12px;--cs-text-meta: 11px;--cs-text-dialog-title: 18px}:root{--cs-topbar-height: 52px;--cs-rail-width: 52px;--cs-design-rail-width: 48px;--cs-toolbar-height: 40px;--cs-panel-width: 320px;--cs-panel-min-width: 280px;--cs-panel-max-width: 420px;--cs-timeline-height: 260px;--cs-track-height: 36px;--cs-control-height: 32px;--cs-control-height-sm: 28px;--cs-control-height-lg: 36px}*,*:before,*:after{box-sizing:border-box}html,body,#root{margin:0;padding:0;inline-size:100%;block-size:100%;background-color:var(--cs-bg-workspace);color:var(--cs-text);font-family:var(--cs-font-sans);font-size:var(--cs-text-label);line-height:1.4;-webkit-font-smoothing:antialiased;overflow:hidden}button,input,select,textarea{font-family:inherit;color:inherit}button{cursor:pointer}.tabular-nums{font-variant-numeric:tabular-nums}@media(prefers-reduced-motion:reduce){:root{--cs-transition-fast: 0ms;--cs-transition-panel: 0ms}}:focus-visible{outline:2px solid var(--cs-focus);outline-offset:2px}.cs-sr-only{position:absolute;inline-size:1px;block-size:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}.cs-btn{display:inline-flex;align-items:center;justify-content:center;gap:var(--cs-space-1);block-size:var(--cs-control-height);padding-inline:var(--cs-space-3);border-radius:var(--cs-radius-md);border:1px solid var(--cs-border);background:var(--cs-bg-elevated);color:var(--cs-text);font-size:var(--cs-text-control);font-weight:500;white-space:nowrap}.cs-btn:hover:not(:disabled){background:var(--cs-bg-hover)}.cs-btn:disabled{opacity:.45;cursor:not-allowed}.cs-btn--sm{block-size:var(--cs-control-height-sm);padding-inline:var(--cs-space-2)}.cs-btn--primary{background:var(--cs-primary-btn-bg);border-color:var(--cs-primary-btn-bg);color:var(--cs-primary-btn-text);font-weight:600}.cs-btn--primary:hover:not(:disabled){background:var(--cs-primary-btn-hover);border-color:var(--cs-primary-btn-hover)}.cs-btn--danger{border-color:var(--cs-danger);color:var(--cs-danger)}.cs-tool-btn{display:inline-flex;align-items:center;justify-content:center;inline-size:28px;block-size:28px;border:1px solid transparent;border-radius:var(--cs-radius-sm);background:transparent;color:var(--cs-text-secondary)}.cs-tool-btn:hover{background:var(--cs-bg-hover);color:var(--cs-text)}.cs-tool-btn--active{background:var(--cs-bg-selected);border-color:var(--cs-border-strong);color:var(--cs-text)}.cs-tool-btn--danger:hover{color:var(--cs-danger)}.cs-route-loading{display:grid;place-items:center;min-height:48px;color:var(--cs-text-secondary)}.cs-modal-backdrop{position:fixed;inset:0;z-index:1000;display:flex;align-items:center;justify-content:center;background:var(--cs-backdrop);padding:var(--cs-space-4)}.cs-modal{display:flex;flex-direction:column;max-block-size:90vh;background:var(--cs-bg-panel);border:1px solid var(--cs-border-strong);border-radius:var(--cs-radius-lg);box-shadow:var(--cs-shadow-dialog);overflow:hidden}.cs-modal--sm{inline-size:min(420px,100%)}.cs-modal--md{inline-size:min(640px,100%)}.cs-modal--lg{inline-size:min(960px,100%)}.cs-modal--xl{inline-size:min(1200px,100%);block-size:min(820px,90vh)}.cs-modal__header{display:flex;align-items:center;justify-content:space-between;padding:var(--cs-space-3) var(--cs-space-4);border-block-end:1px solid var(--cs-border)}.cs-modal__title{margin:0;font-size:var(--cs-text-dialog-title);font-weight:600;color:var(--cs-text)}.cs-modal__close{display:inline-flex;align-items:center;justify-content:center;inline-size:28px;block-size:28px;border:none;border-radius:var(--cs-radius-sm);background:transparent;color:var(--cs-text-secondary)}.cs-modal__close:hover{background:var(--cs-bg-hover);color:var(--cs-text)}.cs-modal__body{flex:1;overflow:auto;padding:var(--cs-space-4)}.cs-modal__footer{display:flex;align-items:center;justify-content:flex-end;gap:var(--cs-space-2);padding:var(--cs-space-3) var(--cs-space-4);border-block-start:1px solid var(--cs-border)}
`;export{n as javascript,e as stylesheet};
