const n=`function lp(s) {
  return s && s.__esModule && Object.prototype.hasOwnProperty.call(s, "default") ? s.default : s;
}
var Oo = { exports: {} }, Gl = {};
var bg;
function up() {
  if (bg) return Gl;
  bg = 1;
  var s = /* @__PURE__ */ Symbol.for("react.transitional.element"), l = /* @__PURE__ */ Symbol.for("react.fragment");
  function c(r, o, d) {
    var m = null;
    if (d !== void 0 && (m = "" + d), o.key !== void 0 && (m = "" + o.key), "key" in o) {
      d = {};
      for (var g in o)
        g !== "key" && (d[g] = o[g]);
    } else d = o;
    return o = d.ref, {
      $$typeof: s,
      type: r,
      key: m,
      ref: o !== void 0 ? o : null,
      props: d
    };
  }
  return Gl.Fragment = l, Gl.jsx = c, Gl.jsxs = c, Gl;
}
var _g;
function sp() {
  return _g || (_g = 1, Oo.exports = up()), Oo.exports;
}
var D = sp(), Mo = { exports: {} }, Ql = {}, ko = { exports: {} }, zo = {};
var Sg;
function cp() {
  return Sg || (Sg = 1, (function(s) {
    function l(O, q) {
      var K = O.length;
      O.push(q);
      e: for (; 0 < K; ) {
        var ge = K - 1 >>> 1, he = O[ge];
        if (0 < o(he, q))
          O[ge] = q, O[K] = he, K = ge;
        else break e;
      }
    }
    function c(O) {
      return O.length === 0 ? null : O[0];
    }
    function r(O) {
      if (O.length === 0) return null;
      var q = O[0], K = O.pop();
      if (K !== q) {
        O[0] = K;
        e: for (var ge = 0, he = O.length, Ye = he >>> 1; ge < Ye; ) {
          var Et = 2 * (ge + 1) - 1, gn = O[Et], _ = Et + 1, I = O[_];
          if (0 > o(gn, K))
            _ < he && 0 > o(I, gn) ? (O[ge] = I, O[_] = K, ge = _) : (O[ge] = gn, O[Et] = K, ge = Et);
          else if (_ < he && 0 > o(I, K))
            O[ge] = I, O[_] = K, ge = _;
          else break e;
        }
      }
      return q;
    }
    function o(O, q) {
      var K = O.sortIndex - q.sortIndex;
      return K !== 0 ? K : O.id - q.id;
    }
    if (s.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var d = performance;
      s.unstable_now = function() {
        return d.now();
      };
    } else {
      var m = Date, g = m.now();
      s.unstable_now = function() {
        return m.now() - g;
      };
    }
    var S = [], p = [], M = 1, v = null, E = 3, R = !1, z = !1, w = !1, H = !1, Z = typeof setTimeout == "function" ? setTimeout : null, te = typeof clearTimeout == "function" ? clearTimeout : null, L = typeof setImmediate < "u" ? setImmediate : null;
    function de(O) {
      for (var q = c(p); q !== null; ) {
        if (q.callback === null) r(p);
        else if (q.startTime <= O)
          r(p), q.sortIndex = q.expirationTime, l(S, q);
        else break;
        q = c(p);
      }
    }
    function Ze(O) {
      if (w = !1, de(O), !z)
        if (c(S) !== null)
          z = !0, Ge || (Ge = !0, it());
        else {
          var q = c(p);
          q !== null && Ce(Ze, q.startTime - O);
        }
    }
    var Ge = !1, ne = -1, re = 5, Le = -1;
    function Q() {
      return H ? !0 : !(s.unstable_now() - Le < re);
    }
    function ce() {
      if (H = !1, Ge) {
        var O = s.unstable_now();
        Le = O;
        var q = !0;
        try {
          e: {
            z = !1, w && (w = !1, te(ne), ne = -1), R = !0;
            var K = E;
            try {
              t: {
                for (de(O), v = c(S); v !== null && !(v.expirationTime > O && Q()); ) {
                  var ge = v.callback;
                  if (typeof ge == "function") {
                    v.callback = null, E = v.priorityLevel;
                    var he = ge(
                      v.expirationTime <= O
                    );
                    if (O = s.unstable_now(), typeof he == "function") {
                      v.callback = he, de(O), q = !0;
                      break t;
                    }
                    v === c(S) && r(S), de(O);
                  } else r(S);
                  v = c(S);
                }
                if (v !== null) q = !0;
                else {
                  var Ye = c(p);
                  Ye !== null && Ce(
                    Ze,
                    Ye.startTime - O
                  ), q = !1;
                }
              }
              break e;
            } finally {
              v = null, E = K, R = !1;
            }
            q = void 0;
          }
        } finally {
          q ? it() : Ge = !1;
        }
      }
    }
    var it;
    if (typeof L == "function")
      it = function() {
        L(ce);
      };
    else if (typeof MessageChannel < "u") {
      var Qe = new MessageChannel(), ye = Qe.port2;
      Qe.port1.onmessage = ce, it = function() {
        ye.postMessage(null);
      };
    } else
      it = function() {
        Z(ce, 0);
      };
    function Ce(O, q) {
      ne = Z(function() {
        O(s.unstable_now());
      }, q);
    }
    s.unstable_IdlePriority = 5, s.unstable_ImmediatePriority = 1, s.unstable_LowPriority = 4, s.unstable_NormalPriority = 3, s.unstable_Profiling = null, s.unstable_UserBlockingPriority = 2, s.unstable_cancelCallback = function(O) {
      O.callback = null;
    }, s.unstable_forceFrameRate = function(O) {
      0 > O || 125 < O ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : re = 0 < O ? Math.floor(1e3 / O) : 5;
    }, s.unstable_getCurrentPriorityLevel = function() {
      return E;
    }, s.unstable_next = function(O) {
      switch (E) {
        case 1:
        case 2:
        case 3:
          var q = 3;
          break;
        default:
          q = E;
      }
      var K = E;
      E = q;
      try {
        return O();
      } finally {
        E = K;
      }
    }, s.unstable_requestPaint = function() {
      H = !0;
    }, s.unstable_runWithPriority = function(O, q) {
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
      var K = E;
      E = O;
      try {
        return q();
      } finally {
        E = K;
      }
    }, s.unstable_scheduleCallback = function(O, q, K) {
      var ge = s.unstable_now();
      switch (typeof K == "object" && K !== null ? (K = K.delay, K = typeof K == "number" && 0 < K ? ge + K : ge) : K = ge, O) {
        case 1:
          var he = -1;
          break;
        case 2:
          he = 250;
          break;
        case 5:
          he = 1073741823;
          break;
        case 4:
          he = 1e4;
          break;
        default:
          he = 5e3;
      }
      return he = K + he, O = {
        id: M++,
        callback: q,
        priorityLevel: O,
        startTime: K,
        expirationTime: he,
        sortIndex: -1
      }, K > ge ? (O.sortIndex = K, l(p, O), c(S) === null && O === c(p) && (w ? (te(ne), ne = -1) : w = !0, Ce(Ze, K - ge))) : (O.sortIndex = he, l(S, O), z || R || (z = !0, Ge || (Ge = !0, it()))), O;
    }, s.unstable_shouldYield = Q, s.unstable_wrapCallback = function(O) {
      var q = E;
      return function() {
        var K = E;
        E = q;
        try {
          return O.apply(this, arguments);
        } finally {
          E = K;
        }
      };
    };
  })(zo)), zo;
}
var Tg;
function rp() {
  return Tg || (Tg = 1, ko.exports = cp()), ko.exports;
}
var No = { exports: {} }, se = {};
var xg;
function op() {
  if (xg) return se;
  xg = 1;
  var s = /* @__PURE__ */ Symbol.for("react.transitional.element"), l = /* @__PURE__ */ Symbol.for("react.portal"), c = /* @__PURE__ */ Symbol.for("react.fragment"), r = /* @__PURE__ */ Symbol.for("react.strict_mode"), o = /* @__PURE__ */ Symbol.for("react.profiler"), d = /* @__PURE__ */ Symbol.for("react.consumer"), m = /* @__PURE__ */ Symbol.for("react.context"), g = /* @__PURE__ */ Symbol.for("react.forward_ref"), S = /* @__PURE__ */ Symbol.for("react.suspense"), p = /* @__PURE__ */ Symbol.for("react.memo"), M = /* @__PURE__ */ Symbol.for("react.lazy"), v = /* @__PURE__ */ Symbol.for("react.activity"), E = /* @__PURE__ */ Symbol.for("react.view_transition"), R = Symbol.iterator;
  function z(_) {
    return _ === null || typeof _ != "object" ? null : (_ = R && _[R] || _["@@iterator"], typeof _ == "function" ? _ : null);
  }
  var w = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, H = Object.assign, Z = {};
  function te(_, I, W) {
    this.props = _, this.context = I, this.refs = Z, this.updater = W || w;
  }
  te.prototype.isReactComponent = {}, te.prototype.setState = function(_, I) {
    if (typeof _ != "object" && typeof _ != "function" && _ != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, _, I, "setState");
  }, te.prototype.forceUpdate = function(_) {
    this.updater.enqueueForceUpdate(this, _, "forceUpdate");
  };
  function L() {
  }
  L.prototype = te.prototype;
  function de(_, I, W) {
    this.props = _, this.context = I, this.refs = Z, this.updater = W || w;
  }
  var Ze = de.prototype = new L();
  Ze.constructor = de, H(Ze, te.prototype), Ze.isPureReactComponent = !0;
  var Ge = Array.isArray;
  function ne() {
  }
  var re = { H: null, A: null, T: null, S: null }, Le = Object.prototype.hasOwnProperty;
  function Q(_, I, W) {
    var P = W.ref;
    return {
      $$typeof: s,
      type: _,
      key: I,
      ref: P !== void 0 ? P : null,
      props: W
    };
  }
  function ce(_, I) {
    return Q(_.type, I, _.props);
  }
  function it(_) {
    return typeof _ == "object" && _ !== null && _.$$typeof === s;
  }
  function Qe(_) {
    var I = { "=": "=0", ":": "=2" };
    return "$" + _.replace(/[=:]/g, function(W) {
      return I[W];
    });
  }
  var ye = /\\/+/g;
  function Ce(_, I) {
    return typeof _ == "object" && _ !== null && _.key != null ? Qe("" + _.key) : I.toString(36);
  }
  function O(_) {
    switch (_.status) {
      case "fulfilled":
        return _.value;
      case "rejected":
        throw _.reason;
      default:
        switch (typeof _.status == "string" ? _.then(ne, ne) : (_.status = "pending", _.then(
          function(I) {
            _.status === "pending" && (_.status = "fulfilled", _.value = I);
          },
          function(I) {
            _.status === "pending" && (_.status = "rejected", _.reason = I);
          }
        )), _.status) {
          case "fulfilled":
            return _.value;
          case "rejected":
            throw _.reason;
        }
    }
    throw _;
  }
  function q(_, I, W, P, Ae) {
    var _e = typeof _;
    (_e === "undefined" || _e === "boolean") && (_ = null);
    var Ee = !1;
    if (_ === null) Ee = !0;
    else
      switch (_e) {
        case "bigint":
        case "string":
        case "number":
          Ee = !0;
          break;
        case "object":
          switch (_.$$typeof) {
            case s:
            case l:
              Ee = !0;
              break;
            case M:
              return Ee = _._init, q(
                Ee(_._payload),
                I,
                W,
                P,
                Ae
              );
          }
      }
    if (Ee)
      return Ae = Ae(_), Ee = P === "" ? "." + Ce(_, 0) : P, Ge(Ae) ? (W = "", Ee != null && (W = Ee.replace(ye, "$&/") + "/"), q(Ae, I, W, "", function(un) {
        return un;
      })) : Ae != null && (it(Ae) && (Ae = ce(
        Ae,
        W + (Ae.key == null || _ && _.key === Ae.key ? "" : ("" + Ae.key).replace(
          ye,
          "$&/"
        ) + "/") + Ee
      )), I.push(Ae)), 1;
    Ee = 0;
    var $ = P === "" ? "." : P + ":";
    if (Ge(_))
      for (var ie = 0; ie < _.length; ie++)
        P = _[ie], _e = $ + Ce(P, ie), Ee += q(
          P,
          I,
          W,
          _e,
          Ae
        );
    else if (ie = z(_), typeof ie == "function")
      for (_ = ie.call(_), ie = 0; !(P = _.next()).done; )
        P = P.value, _e = $ + Ce(P, ie++), Ee += q(
          P,
          I,
          W,
          _e,
          Ae
        );
    else if (_e === "object") {
      if (typeof _.then == "function")
        return q(
          O(_),
          I,
          W,
          P,
          Ae
        );
      throw I = String(_), Error(
        "Objects are not valid as a React child (found: " + (I === "[object Object]" ? "object with keys {" + Object.keys(_).join(", ") + "}" : I) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return Ee;
  }
  function K(_, I, W) {
    if (_ == null) return _;
    var P = [], Ae = 0;
    return q(_, P, "", "", function(_e) {
      return I.call(W, _e, Ae++);
    }), P;
  }
  function ge(_) {
    if (_._status === -1) {
      var I = _._result, W = I();
      W.then(
        function(P) {
          (_._status === 0 || _._status === -1) && (_._status = 1, _._result = P, W.status === void 0 && (W.status = "fulfilled", W.value = P));
        },
        function(P) {
          (_._status === 0 || _._status === -1) && (_._status = 2, _._result = P, W.status === void 0 && (W.status = "rejected", W.reason = P));
        }
      ), _._status === -1 && (_._status = 0, _._result = W);
    }
    if (_._status === 1) return _._result.default;
    throw _._result;
  }
  var he = typeof reportError == "function" ? reportError : function(_) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var I = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof _ == "object" && _ !== null && typeof _.message == "string" ? String(_.message) : String(_),
        error: _
      });
      if (!window.dispatchEvent(I)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", _);
      return;
    }
    console.error(_);
  };
  function Ye(_) {
    var I = re.T, W = {};
    W.types = I !== null ? I.types : null, re.T = W;
    try {
      var P = _(), Ae = re.S;
      Ae !== null && Ae(W, P), typeof P == "object" && P !== null && typeof P.then == "function" && P.then(ne, he);
    } catch (_e) {
      he(_e);
    } finally {
      I !== null && W.types !== null && (I.types = W.types), re.T = I;
    }
  }
  function Et(_) {
    var I = re.T;
    if (I !== null) {
      var W = I.types;
      W === null ? I.types = [_] : W.indexOf(_) === -1 && W.push(_);
    } else Ye(Et.bind(null, _));
  }
  var gn = {
    map: K,
    forEach: function(_, I, W) {
      K(
        _,
        function() {
          I.apply(this, arguments);
        },
        W
      );
    },
    count: function(_) {
      var I = 0;
      return K(_, function() {
        I++;
      }), I;
    },
    toArray: function(_) {
      return K(_, function(I) {
        return I;
      }) || [];
    },
    only: function(_) {
      if (!it(_))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return _;
    }
  };
  return se.Activity = v, se.Children = gn, se.Component = te, se.Fragment = c, se.Profiler = o, se.PureComponent = de, se.StrictMode = r, se.Suspense = S, se.ViewTransition = E, se.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = re, se.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(_) {
      return re.H.useMemoCache(_);
    }
  }, se.addTransitionType = Et, se.cache = function(_) {
    return function() {
      return _.apply(null, arguments);
    };
  }, se.cacheSignal = function() {
    return null;
  }, se.cloneElement = function(_, I, W) {
    if (_ == null)
      throw Error(
        "The argument must be a React element, but you passed " + _ + "."
      );
    var P = H({}, _.props), Ae = _.key;
    if (I != null)
      for (_e in I.key !== void 0 && (Ae = "" + I.key), I)
        !Le.call(I, _e) || _e === "key" || _e === "__self" || _e === "__source" || _e === "ref" && I.ref === void 0 || (P[_e] = I[_e]);
    var _e = arguments.length - 2;
    if (_e === 1) P.children = W;
    else if (1 < _e) {
      for (var Ee = Array(_e), $ = 0; $ < _e; $++)
        Ee[$] = arguments[$ + 2];
      P.children = Ee;
    }
    return Q(_.type, Ae, P);
  }, se.createContext = function(_) {
    return _ = {
      $$typeof: m,
      _currentValue: _,
      _currentValue2: _,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, _.Provider = _, _.Consumer = {
      $$typeof: d,
      _context: _
    }, _;
  }, se.createElement = function(_, I, W) {
    var P, Ae = {}, _e = null;
    if (I != null)
      for (P in I.key !== void 0 && (_e = "" + I.key), I)
        Le.call(I, P) && P !== "key" && P !== "__self" && P !== "__source" && (Ae[P] = I[P]);
    var Ee = arguments.length - 2;
    if (Ee === 1) Ae.children = W;
    else if (1 < Ee) {
      for (var $ = Array(Ee), ie = 0; ie < Ee; ie++)
        $[ie] = arguments[ie + 2];
      Ae.children = $;
    }
    if (_ && _.defaultProps)
      for (P in Ee = _.defaultProps, Ee)
        Ae[P] === void 0 && (Ae[P] = Ee[P]);
    return Q(_, _e, Ae);
  }, se.createRef = function() {
    return { current: null };
  }, se.forwardRef = function(_) {
    return { $$typeof: g, render: _ };
  }, se.isValidElement = it, se.lazy = function(_) {
    return {
      $$typeof: M,
      _payload: { _status: -1, _result: _ },
      _init: ge
    };
  }, se.memo = function(_, I) {
    return {
      $$typeof: p,
      type: _,
      compare: I === void 0 ? null : I
    };
  }, se.startTransition = Ye, se.unstable_useCacheRefresh = function() {
    return re.H.useCacheRefresh();
  }, se.use = function(_) {
    return re.H.use(_);
  }, se.useActionState = function(_, I, W) {
    return re.H.useActionState(_, I, W);
  }, se.useCallback = function(_, I) {
    return re.H.useCallback(_, I);
  }, se.useContext = function(_) {
    return re.H.useContext(_);
  }, se.useDebugValue = function() {
  }, se.useDeferredValue = function(_, I) {
    return re.H.useDeferredValue(_, I);
  }, se.useEffect = function(_, I) {
    return re.H.useEffect(_, I);
  }, se.useEffectEvent = function(_) {
    return re.H.useEffectEvent(_);
  }, se.useId = function() {
    return re.H.useId();
  }, se.useImperativeHandle = function(_, I, W) {
    return re.H.useImperativeHandle(_, I, W);
  }, se.useInsertionEffect = function(_, I) {
    return re.H.useInsertionEffect(_, I);
  }, se.useLayoutEffect = function(_, I) {
    return re.H.useLayoutEffect(_, I);
  }, se.useMemo = function(_, I) {
    return re.H.useMemo(_, I);
  }, se.useOptimistic = function(_, I) {
    return re.H.useOptimistic(_, I);
  }, se.useReducer = function(_, I, W) {
    return re.H.useReducer(_, I, W);
  }, se.useRef = function(_) {
    return re.H.useRef(_);
  }, se.useState = function(_) {
    return re.H.useState(_);
  }, se.useSyncExternalStore = function(_, I, W) {
    return re.H.useSyncExternalStore(
      _,
      I,
      W
    );
  }, se.useTransition = function() {
    return re.H.useTransition();
  }, se.version = "19.3.1", se;
}
var Ag;
function Xo() {
  return Ag || (Ag = 1, No.exports = op()), No.exports;
}
var Co = { exports: {} }, vt = {};
var Eg;
function fp() {
  if (Eg) return vt;
  Eg = 1;
  var s = Xo();
  function l(M) {
    var v = "https://react.dev/errors/" + M;
    if (1 < arguments.length) {
      v += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var E = 2; E < arguments.length; E++)
        v += "&args[]=" + encodeURIComponent(arguments[E]);
    }
    return "Minified React error #" + M + "; visit " + v + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function c() {
  }
  var r = {
    d: {
      f: c,
      r: function() {
        throw Error(l(522));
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
  function g(M, v, E) {
    var R = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: o,
      key: R == null ? null : R === m ? m : "" + R,
      children: M,
      containerInfo: v,
      implementation: E
    };
  }
  var S = s.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function p(M, v) {
    if (M === "font") return "";
    if (typeof v == "string")
      return v === "use-credentials" ? v : "";
  }
  return vt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = r, vt.browser = function(M) {
    return { $$typeof: d, _reason: M };
  }, vt.createPortal = function(M, v) {
    var E = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!v || v.nodeType !== 1 && v.nodeType !== 9 && v.nodeType !== 11)
      throw Error(l(299));
    return g(M, v, null, E);
  }, vt.flushSync = function(M) {
    var v = S.T, E = r.p;
    try {
      if (S.T = null, r.p = 2, M) return M();
    } finally {
      S.T = v, r.p = E, r.d.f();
    }
  }, vt.preconnect = function(M, v) {
    typeof M == "string" && (v ? (v = v.crossOrigin, v = typeof v == "string" ? v === "use-credentials" ? v : "" : void 0) : v = null, r.d.C(M, v));
  }, vt.prefetchDNS = function(M) {
    typeof M == "string" && r.d.D(M);
  }, vt.preinit = function(M, v) {
    if (typeof M == "string" && v && typeof v.as == "string") {
      var E = v.as, R = p(E, v.crossOrigin), z = typeof v.integrity == "string" ? v.integrity : void 0, w = typeof v.fetchPriority == "string" ? v.fetchPriority : void 0;
      E === "style" ? r.d.S(
        M,
        typeof v.precedence == "string" ? v.precedence : void 0,
        {
          crossOrigin: R,
          integrity: z,
          fetchPriority: w
        }
      ) : E === "script" && r.d.X(M, {
        crossOrigin: R,
        integrity: z,
        fetchPriority: w,
        nonce: typeof v.nonce == "string" ? v.nonce : void 0
      });
    }
  }, vt.preinitModule = function(M, v) {
    if (typeof M == "string")
      if (typeof v == "object" && v !== null) {
        if (v.as == null || v.as === "script") {
          var E = p(
            v.as,
            v.crossOrigin
          );
          r.d.M(M, {
            crossOrigin: E,
            integrity: typeof v.integrity == "string" ? v.integrity : void 0,
            nonce: typeof v.nonce == "string" ? v.nonce : void 0,
            fetchPriority: typeof v.fetchPriority == "string" ? v.fetchPriority : void 0
          });
        }
      } else v == null && r.d.M(M);
  }, vt.preload = function(M, v) {
    if (typeof M == "string" && typeof v == "object" && v !== null && typeof v.as == "string") {
      var E = v.as, R = p(E, v.crossOrigin);
      r.d.L(M, E, {
        crossOrigin: R,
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
  }, vt.preloadModule = function(M, v) {
    if (typeof M == "string")
      if (v) {
        var E = p(v.as, v.crossOrigin);
        r.d.m(M, {
          as: typeof v.as == "string" && v.as !== "script" ? v.as : void 0,
          crossOrigin: E,
          integrity: typeof v.integrity == "string" ? v.integrity : void 0,
          nonce: typeof v.nonce == "string" ? v.nonce : void 0,
          fetchPriority: typeof v.fetchPriority == "string" ? v.fetchPriority : void 0
        });
      } else r.d.m(M);
  }, vt.requestFormReset = function(M) {
    r.d.r(M);
  }, vt.unstable_batchedUpdates = function(M, v) {
    return M(v);
  }, vt.useFormState = function(M, v, E) {
    return S.H.useFormState(M, v, E);
  }, vt.useFormStatus = function() {
    return S.H.useHostTransitionStatus();
  }, vt.version = "19.3.1", vt;
}
var Og;
function dp() {
  if (Og) return Co.exports;
  Og = 1;
  function s() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s);
      } catch (l) {
        console.error(l);
      }
  }
  return s(), Co.exports = fp(), Co.exports;
}
var Mg;
function hp() {
  if (Mg) return Ql;
  Mg = 1;
  var s = rp(), l = Xo(), c = dp();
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
  function S(e) {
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
      var i = n.return;
      if (i === null) break;
      var u = i.alternate;
      if (u === null) {
        if (a = i.return, a !== null) {
          n = a;
          continue;
        }
        break;
      }
      if (i.child === u.child) {
        for (u = i.child; u; ) {
          if (u === n) return S(i), e;
          if (u === a) return S(i), t;
          u = u.sibling;
        }
        throw Error(r(188));
      }
      if (n.return !== a.return) n = i, a = u;
      else {
        for (var f = !1, h = i.child; h; ) {
          if (h === n) {
            f = !0, n = i, a = u;
            break;
          }
          if (h === a) {
            f = !0, a = i, n = u;
            break;
          }
          h = h.sibling;
        }
        if (!f) {
          for (h = u.child; h; ) {
            if (h === n) {
              f = !0, n = u, a = i;
              break;
            }
            if (h === a) {
              f = !0, a = u, n = i;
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
  function M(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null; ) {
      if (t = M(e), t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  function v(e, t, n, a, i, u) {
    for (; e !== null; ) {
      if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && n(e, a, i, u) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && v(
        e.child,
        t,
        n,
        a,
        i,
        u
      ))
        return !0;
      e = e.sibling;
    }
    return !1;
  }
  function E(e) {
    for (e = e.return; e !== null; ) {
      if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
      e = e.return;
    }
    return null;
  }
  function R(e) {
    var t = !1;
    for (e = e.return; e !== null && (e.tag === 4 && (t = !0), !(e.tag === 3 || e.tag === 5 || e.tag === 27)); )
      e = e.return;
    return t;
  }
  function z(e) {
    var t = [null, null], n = E(e);
    return n === null || w(
      t,
      e,
      n.child,
      { foundSelf: !1 }
    ), t;
  }
  function w(e, t, n, a) {
    for (; n !== null; ) {
      if (n === t) a.foundSelf = !0;
      else if (n.tag === 5 || n.tag === 27 || n.tag === 6) {
        if (a.foundSelf) return e[1] = n, !0;
        e[0] = n;
      } else if ((n.tag !== 22 || n.memoizedState === null) && w(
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
  var Z = null, te = null;
  function L(e, t, n) {
    return e === n ? !0 : e === t ? (Z = e, !0) : !1;
  }
  function de(e, t, n) {
    return e === n ? (te = e, !1) : e === t ? (te !== null && (Z = e), !0) : !1;
  }
  function Ze(e) {
    if (e === null) return null;
    do
      e = e === null ? null : e.return;
    while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
    return e || null;
  }
  function Ge(e, t, n) {
    for (var a = 0, i = e; i; i = n(i)) a++;
    i = 0;
    for (var u = t; u; u = n(u)) i++;
    for (; 0 < a - i; ) e = n(e), a--;
    for (; 0 < i - a; ) t = n(t), i--;
    for (; a--; ) {
      if (e === t || t !== null && e === t.alternate)
        return e;
      e = n(e), t = n(t);
    }
    return null;
  }
  var ne = Object.assign, re = /* @__PURE__ */ Symbol.for("react.element"), Le = /* @__PURE__ */ Symbol.for("react.transitional.element"), Q = /* @__PURE__ */ Symbol.for("react.portal"), ce = /* @__PURE__ */ Symbol.for("react.fragment"), it = /* @__PURE__ */ Symbol.for("react.strict_mode"), Qe = /* @__PURE__ */ Symbol.for("react.profiler"), ye = /* @__PURE__ */ Symbol.for("react.consumer"), Ce = /* @__PURE__ */ Symbol.for("react.context"), O = /* @__PURE__ */ Symbol.for("react.forward_ref"), q = /* @__PURE__ */ Symbol.for("react.suspense"), K = /* @__PURE__ */ Symbol.for("react.suspense_list"), ge = /* @__PURE__ */ Symbol.for("react.memo"), he = /* @__PURE__ */ Symbol.for("react.lazy"), Ye = /* @__PURE__ */ Symbol.for("react.activity"), Et = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), gn = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), _ = /* @__PURE__ */ Symbol.for("react.view_transition"), I = /* @__PURE__ */ Symbol.for("react.recoverable"), W = Symbol.iterator;
  function P(e) {
    return e === null || typeof e != "object" ? null : (e = W && e[W] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var Ae = /* @__PURE__ */ Symbol.for("react.client.reference");
  function _e(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === Ae ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case ce:
        return "Fragment";
      case Qe:
        return "Profiler";
      case it:
        return "StrictMode";
      case q:
        return "Suspense";
      case K:
        return "SuspenseList";
      case Ye:
        return "Activity";
      case _:
        return "ViewTransition";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case Q:
          return "Portal";
        case Ce:
          return e.displayName || "Context";
        case ye:
          return (e._context.displayName || "Context") + ".Consumer";
        case O:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case ge:
          return t = e.displayName || null, t !== null ? t : _e(e.type) || "Memo";
        case he:
          t = e._payload, e = e._init;
          try {
            return _e(e(t));
          } catch {
          }
      }
    return null;
  }
  var Ee = Array.isArray, $ = l.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ie = c.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, un = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Wi = [], Ke = -1;
  function sn(e) {
    return { current: e };
  }
  function Fe(e) {
    0 > Ke || (e.current = Wi[Ke], Wi[Ke] = null, Ke--);
  }
  function De(e, t) {
    Ke++, Wi[Ke] = e.current, e.current = t;
  }
  var yt = sn(null), $n = sn(null), cn = sn(null), Ma = sn(null);
  function ka(e, t) {
    switch (De(cn, t), De($n, e), De(yt, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? km(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = km(t), e = zm(t, e);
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
    Fe(yt), De(yt, e);
  }
  function ai() {
    Fe(yt), Fe($n), Fe(cn);
  }
  function Xs(e) {
    var t = e.memoizedState;
    t !== null && (Li._currentValue = t.memoizedState, De(Ma, e)), t = yt.current;
    var n = zm(t, e.type);
    t !== n && (De($n, e), De(yt, n));
  }
  function au(e) {
    $n.current === e && (Fe(yt), Fe($n)), Ma.current === e && (Fe(Ma), Li._currentValue = un);
  }
  var Gs, Ko;
  function Fn(e) {
    if (Gs === void 0)
      try {
        throw Error();
      } catch (n) {
        var t = n.stack.trim().match(/\\n( *(at )?)/);
        Gs = t && t[1] || "", Ko = -1 < n.stack.indexOf(\`
    at\`) ? " (<anonymous>)" : -1 < n.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return \`
\` + Gs + e + Ko;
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
              var U = function() {
                throw Error();
              };
              if (Object.defineProperty(U.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(U, []);
                } catch (Y) {
                  var T = Y;
                }
                Reflect.construct(e, [], U);
              } else {
                try {
                  U.call();
                } catch (Y) {
                  T = Y;
                }
                U = !1;
                try {
                  var N = Object.getOwnPropertyDescriptor(
                    e.prototype,
                    "props"
                  );
                  Object.defineProperty(e.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), U = !0, new e();
                } finally {
                  U && (N !== void 0 ? Object.defineProperty(e.prototype, "props", N) : delete e.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (Y) {
                T = Y;
              }
              (U = e()) && typeof U.catch == "function" && U.catch(function() {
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
      var i = Object.getOwnPropertyDescriptor(
        a.DetermineComponentFrameRoot,
        "name"
      );
      i && i.configurable && Object.defineProperty(
        a.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var u = a.DetermineComponentFrameRoot(), f = u[0], h = u[1];
      if (f && h) {
        var y = f.split(\`
\`), A = h.split(\`
\`);
        for (i = a = 0; a < y.length && !y[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; i < A.length && !A[i].includes(
          "DetermineComponentFrameRoot"
        ); )
          i++;
        if (a === y.length || i === A.length)
          for (a = y.length - 1, i = A.length - 1; 1 <= a && 0 <= i && y[a] !== A[i]; )
            i--;
        for (; 1 <= a && 0 <= i; a--, i--)
          if (y[a] !== A[i]) {
            if (a !== 1 || i !== 1)
              do
                if (a--, i--, 0 > i || y[a] !== A[i]) {
                  var C = \`
\` + y[a].replace(" at new ", " at ");
                  return e.displayName && C.includes("<anonymous>") && (C = C.replace("<anonymous>", e.displayName)), C;
                }
              while (1 <= a && 0 <= i);
            break;
          }
      }
    } finally {
      Qs = !1, Error.prepareStackTrace = n;
    }
    return (n = e ? e.displayName || e.name : "") ? Fn(n) : "";
  }
  function rv(e, t) {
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
  function Jo(e) {
    try {
      var t = "", n = null;
      do
        t += rv(e, n), n = e, e = e.return;
      while (e);
      return t;
    } catch (a) {
      return \`
Error generating stack: \` + a.message + \`
\` + a.stack;
    }
  }
  var Js = Object.prototype.hasOwnProperty, $s = s.unstable_scheduleCallback, Fs = s.unstable_cancelCallback, ov = s.unstable_shouldYield, fv = s.unstable_requestPaint, Ut = s.unstable_now, dv = s.unstable_getCurrentPriorityLevel, $o = s.unstable_ImmediatePriority, Fo = s.unstable_UserBlockingPriority, iu = s.unstable_NormalPriority, hv = s.unstable_LowPriority, Wo = s.unstable_IdlePriority, mv = s.log, gv = s.unstable_setDisableYieldValue, Pi = null, wt = null;
  function Wn(e) {
    if (typeof mv == "function" && gv(e), wt && typeof wt.setStrictMode == "function")
      try {
        wt.setStrictMode(Pi, e);
      } catch {
      }
  }
  var qt = Math.clz32 ? Math.clz32 : pv, vv = Math.log, yv = Math.LN2;
  function pv(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (vv(e) / yv | 0) | 0;
  }
  var lu = 256, uu = 262144, su = 4194304;
  function za(e) {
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
    var i = 0, u = e.suspendedLanes, f = e.pingedLanes;
    e = e.warmLanes;
    var h = a & 134217727;
    return h !== 0 ? (a = h & ~u, a !== 0 ? i = za(a) : (f &= h, f !== 0 ? i = za(f) : n || (n = h & ~e, n !== 0 && (i = za(n))))) : (h = a & ~u, h !== 0 ? i = za(h) : f !== 0 ? i = za(f) : n || (n = a & ~e, n !== 0 && (i = za(n)))), i === 0 ? 0 : t !== 0 && t !== i && (t & u) === 0 && (u = i & -i, n = t & -t, u >= n || u === 32 && (n & 4194048) !== 0) ? t : i;
  }
  function el(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function Po(e, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var n = e.entangledLanes;
    if (n !== 0)
      for (e = e.entanglements, n &= t; 0 < n; ) {
        var a = 31 - qt(n), i = 1 << a;
        t |= e[a], n &= ~i;
      }
    return t;
  }
  function bv(e, t) {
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
  function ef() {
    var e = su;
    return su <<= 1, (su & 62914560) === 0 && (su = 4194304), e;
  }
  function Ws(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function tl(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function _v(e, t, n, a, i, u) {
    var f = e.pendingLanes;
    e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
    var h = e.entanglements, y = e.expirationTimes, A = e.hiddenUpdates;
    for (n = f & ~n; 0 < n; ) {
      var C = 31 - qt(n), U = 1 << C;
      h[C] = 0, y[C] = -1;
      var T = A[C];
      if (T !== null)
        for (A[C] = null, C = 0; C < T.length; C++) {
          var N = T[C];
          N !== null && (N.lane &= -536870913);
        }
      n &= ~U;
    }
    a !== 0 && tf(e, a, 0), u !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= u & ~(f & ~t));
  }
  function tf(e, t, n) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var a = 31 - qt(t);
    e.entangledLanes |= t, e.entanglements[a] = e.entanglements[a] | 1073741824 | n & 261930;
  }
  function nf(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var a = 31 - qt(n), i = 1 << a;
      i & t | e[a] & t && (e[a] |= t), n &= ~i;
    }
  }
  function af(e, t) {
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
  function lf() {
    var e = ie.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : dg(e.type));
  }
  function uf(e, t) {
    var n = ie.p;
    try {
      return ie.p = e, t();
    } finally {
      ie.p = n;
    }
  }
  var zn = Math.random().toString(36).slice(2), ot = "__reactFiber$" + zn, Ot = "__reactProps$" + zn, ii = "__reactContainer$" + zn, sf = "__reactEvents$" + zn, Sv = "__reactListeners$" + zn, Tv = "__reactHandles$" + zn, cf = "__reactResources$" + zn, nl = "__reactMarker$" + zn, ru = "__reactLoad$" + zn;
  function ou(e) {
    delete e[ot], delete e[Ot], delete e[Sv], delete e[Tv];
  }
  function Na(e) {
    var t;
    if (t = e[ot]) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[ii] || n[ot]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null)
          for (e = Gm(e); e !== null; ) {
            if (n = e[ot]) return n;
            e = Gm(e);
          }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function li(e) {
    if (e = e[ot] || e[ii]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function al(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(r(33));
  }
  function ui(e) {
    var t = e[cf];
    return t || (t = e[cf] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function ut(e) {
    e[nl] = !0;
  }
  function rf(e) {
    e[ru] = void 0;
  }
  var of = /* @__PURE__ */ new Set(), ff = {};
  function Ca(e, t) {
    si(e, t), si(e + "Capture", t);
  }
  function si(e, t) {
    for (ff[e] = t, e = 0; e < t.length; e++)
      of.add(t[e]);
  }
  var xv = RegExp(
    "^[:A-Z_a-z\\\\u00C0-\\\\u00D6\\\\u00D8-\\\\u00F6\\\\u00F8-\\\\u02FF\\\\u0370-\\\\u037D\\\\u037F-\\\\u1FFF\\\\u200C-\\\\u200D\\\\u2070-\\\\u218F\\\\u2C00-\\\\u2FEF\\\\u3001-\\\\uD7FF\\\\uF900-\\\\uFDCF\\\\uFDF0-\\\\uFFFD][:A-Z_a-z\\\\u00C0-\\\\u00D6\\\\u00D8-\\\\u00F6\\\\u00F8-\\\\u02FF\\\\u0370-\\\\u037D\\\\u037F-\\\\u1FFF\\\\u200C-\\\\u200D\\\\u2070-\\\\u218F\\\\u2C00-\\\\u2FEF\\\\u3001-\\\\uD7FF\\\\uF900-\\\\uFDCF\\\\uFDF0-\\\\uFFFD\\\\-.0-9\\\\u00B7\\\\u0300-\\\\u036F\\\\u203F-\\\\u2040]*$"
  ), df = {}, hf = {};
  function Av(e) {
    return Js.call(hf, e) ? !0 : Js.call(df, e) ? !1 : xv.test(e) ? hf[e] = !0 : (df[e] = !0, !1);
  }
  var ze = !1;
  function mf() {
    var e = ze;
    return ze = !1, e;
  }
  function fu(e, t, n) {
    if (Av(t))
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
  function Nn(e, t, n, a) {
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
  function It(e) {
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
  function gf(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function Ev(e, t, n) {
    var a = Object.getOwnPropertyDescriptor(
      e.constructor.prototype,
      t
    );
    if (!e.hasOwnProperty(t) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
      var i = a.get, u = a.set;
      return Object.defineProperty(e, t, {
        configurable: !0,
        get: function() {
          return i.call(this);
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
      var t = gf(e) ? "checked" : "value";
      e._valueTracker = Ev(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function vf(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(), a = "";
    return e && (a = gf(e) ? e.checked ? "true" : "false" : e.value), e = a, e !== n ? (t.setValue(e), !0) : !1;
  }
  var Ov = /[\\n"\\\\]/g;
  function Kt(e) {
    return e.replace(
      Ov,
      function(t) {
        return "\\\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function nc(e, t, n, a, i, u, f, h) {
    e.name = "", f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" ? e.type = f : e.removeAttribute("type"), t != null ? f === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + It(t)) : e.value !== "" + It(t) && (e.value = "" + It(t)) : f !== "submit" && f !== "reset" || e.removeAttribute("value"), t != null ? f === "number" && e.value == t ? ac(e, It(e.value)) : ac(e, It(t)) : n != null ? ac(e, It(n)) : a != null && e.removeAttribute("value"), i == null && u != null && (e.defaultChecked = !!u), i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"), h != null && typeof h != "function" && typeof h != "symbol" && typeof h != "boolean" ? e.name = "" + It(h) : e.removeAttribute("name");
  }
  function yf(e, t, n, a, i, u, f, h) {
    if (u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (e.type = u), t != null || n != null) {
      if (!(u !== "submit" && u !== "reset" || t != null)) {
        tc(e);
        return;
      }
      n = n != null ? "" + It(n) : "", t = t != null ? "" + It(t) : n, h || t === e.value || (e.value = t), e.defaultValue = t;
    }
    a = a ?? i, a = typeof a != "function" && typeof a != "symbol" && !!a, e.checked = h ? e.checked : !!a, e.defaultChecked = !!a, f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" && (e.name = f), tc(e);
  }
  function ac(e, t) {
    e.defaultValue !== "" + t && (e.defaultValue = "" + t);
  }
  function ci(e, t, n, a) {
    if (e = e.options, t) {
      t = {};
      for (var i = 0; i < n.length; i++)
        t["$" + n[i]] = !0;
      for (n = 0; n < e.length; n++)
        i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && a && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + It(n), t = null, i = 0; i < e.length; i++) {
        if (e[i].value === n) {
          e[i].selected = !0, a && (e[i].defaultSelected = !0);
          return;
        }
        t !== null || e[i].disabled || (t = e[i]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function pf(e, t, n) {
    if (t != null && (t = "" + It(t), t !== e.value && (e.value = t), n == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = n != null ? "" + It(n) : "";
  }
  function bf(e, t, n, a) {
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
    n = It(t), e.defaultValue = n, a = e.textContent, a === n && a !== "" && a !== null && (e.value = a), tc(e);
  }
  function ri(e, t) {
    if (t) {
      var n = e.firstChild;
      if (n && n === e.lastChild && n.nodeType === 3) {
        n.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var Mv = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function _f(e, t, n) {
    var a = t.indexOf("--") === 0;
    n == null || typeof n == "boolean" || n === "" ? a ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : a ? e.setProperty(t, n) : typeof n != "number" || n === 0 || Mv.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
  }
  function Sf(e, t, n) {
    if (t != null && typeof t != "object")
      throw Error(r(62));
    if (e = e.style, n != null) {
      for (var a in n)
        !n.hasOwnProperty(a) || t != null && t.hasOwnProperty(a) || (a.indexOf("--") === 0 ? e.setProperty(a, "") : a === "float" ? e.cssFloat = "" : e[a] = "", ze = !0);
      for (var i in t)
        a = t[i], t.hasOwnProperty(i) && n[i] !== a && (_f(e, i, a), ze = !0);
    } else
      for (var u in t)
        t.hasOwnProperty(u) && _f(e, u, t[u]);
  }
  function ic(e) {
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
  var kv = /* @__PURE__ */ new Map([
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
  ]), zv = /^[\\u0000-\\u001F ]*j[\\r\\n\\t]*a[\\r\\n\\t]*v[\\r\\n\\t]*a[\\r\\n\\t]*s[\\r\\n\\t]*c[\\r\\n\\t]*r[\\r\\n\\t]*i[\\r\\n\\t]*p[\\r\\n\\t]*t[\\r\\n\\t]*:/i;
  function hu(e) {
    return zv.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function vn() {
  }
  var lc = null;
  function uc(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var oi = null, fi = null;
  function Tf(e) {
    var t = li(e);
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
              'input[name="' + Kt(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < n.length; t++) {
              var a = n[t];
              if (a !== e && a.form === e.form) {
                var i = a[Ot] || null;
                if (!i) throw Error(r(90));
                nc(
                  a,
                  i.value,
                  i.defaultValue,
                  i.defaultValue,
                  i.checked,
                  i.defaultChecked,
                  i.type,
                  i.name
                );
              }
            }
            for (t = 0; t < n.length; t++)
              a = n[t], a.form === e.form && vf(a);
          }
          break e;
        case "textarea":
          pf(e, n.value, n.defaultValue);
          break e;
        case "select":
          t = n.value, t != null && ci(e, !!n.multiple, t, !1);
      }
    }
  }
  var sc = !1;
  function xf(e, t, n) {
    if (sc) return e(t, n);
    sc = !0;
    try {
      var a = e(t);
      return a;
    } finally {
      if (sc = !1, (oi !== null || fi !== null) && (hs(), oi && (t = oi, e = fi, fi = oi = null, Tf(t), e)))
        for (t = 0; t < e.length; t++) Tf(e[t]);
    }
  }
  function il(e, t) {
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
  var Cn = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), cc = !1;
  if (Cn)
    try {
      var ll = {};
      Object.defineProperty(ll, "passive", {
        get: function() {
          cc = !0;
        }
      }), window.addEventListener("test", ll, ll), window.removeEventListener("test", ll, ll);
    } catch {
      cc = !1;
    }
  var Pn = null, rc = null, mu = null;
  function Af() {
    if (mu) return mu;
    var e, t = rc, n = t.length, a, i = "value" in Pn ? Pn.value : Pn.textContent, u = i.length;
    for (e = 0; e < n && t[e] === i[e]; e++) ;
    var f = n - e;
    for (a = 1; a <= f && t[n - a] === i[u - a]; a++) ;
    return mu = i.slice(e, 1 < a ? 1 - a : void 0);
  }
  function gu(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function vu() {
    return !0;
  }
  function Ef() {
    return !1;
  }
  function bt(e) {
    function t(n, a, i, u, f) {
      this._reactName = n, this._targetInst = i, this.type = a, this.nativeEvent = u, this.target = f, this.currentTarget = null;
      for (var h in e)
        e.hasOwnProperty(h) && (n = e[h], this[h] = n ? n(u) : u[h]);
      return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? vu : Ef, this.isPropagationStopped = Ef, this;
    }
    return ne(t.prototype, {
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
  }, yu = bt(ea), ul = ne({}, ea, { view: 0, detail: 0 }), Nv = bt(ul), oc, fc, sl, pu = ne({}, ul, {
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
      return "movementX" in e ? e.movementX : (e !== sl && (sl && e.type === "mousemove" ? (oc = e.screenX - sl.screenX, fc = e.screenY - sl.screenY) : fc = oc = 0, sl = e), oc);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : fc;
    }
  }), Of = bt(pu), Cv = ne({}, pu, { dataTransfer: 0 }), Rv = bt(Cv), Dv = ne({}, ul, { relatedTarget: 0 }), dc = bt(Dv), jv = ne({}, ea, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Uv = bt(jv), wv = ne({}, ea, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), qv = bt(wv), Iv = ne({}, ea, { data: 0 }), Mf = bt(Iv), Hv = {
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
  }, Bv = {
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
  }, Zv = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function Yv(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = Zv[e]) ? !!t[e] : !1;
  }
  function hc() {
    return Yv;
  }
  var Vv = ne({}, ul, {
    key: function(e) {
      if (e.key) {
        var t = Hv[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = gu(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Bv[e.keyCode] || "Unidentified" : "";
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
  }), Lv = bt(Vv), Xv = ne({}, pu, {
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
  }), kf = bt(Xv), Gv = ne({}, ea, { submitter: 0 }), Qv = bt(Gv), Kv = ne({}, ul, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: hc
  }), Jv = bt(Kv), $v = ne({}, ea, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Fv = bt($v), Wv = ne({}, pu, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Pv = bt(Wv), ey = ne({}, ea, {
    newState: 0,
    oldState: 0,
    source: 0
  }), ty = bt(ey), ny = [9, 13, 27, 32], mc = Cn && "CompositionEvent" in window, cl = null;
  Cn && "documentMode" in document && (cl = document.documentMode);
  var ay = Cn && "TextEvent" in window && !cl, zf = Cn && (!mc || cl && 8 < cl && 11 >= cl), Nf = " ", Cf = !1;
  function Rf(e, t) {
    switch (e) {
      case "keyup":
        return ny.indexOf(t.keyCode) !== -1;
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
  function Df(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var di = !1;
  function iy(e, t) {
    switch (e) {
      case "compositionend":
        return Df(t);
      case "keypress":
        return t.which !== 32 ? null : (Cf = !0, Nf);
      case "textInput":
        return e = t.data, e === Nf && Cf ? null : e;
      default:
        return null;
    }
  }
  function ly(e, t) {
    if (di)
      return e === "compositionend" || !mc && Rf(e, t) ? (e = Af(), mu = rc = Pn = null, di = !1, e) : null;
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
        return zf && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var uy = {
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
  function jf(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!uy[e.type] : t === "textarea";
  }
  function Uf(e, t, n, a) {
    oi ? fi ? fi.push(a) : fi = [a] : oi = a, t = bs(t, "onChange"), 0 < t.length && (n = new yu(
      "onChange",
      "change",
      null,
      n,
      a
    ), e.push({ event: n, listeners: t }));
  }
  var rl = null, ol = null;
  function sy(e) {
    Tm(e, 0);
  }
  function bu(e) {
    var t = al(e);
    if (vf(t)) return e;
  }
  function wf(e, t) {
    if (e === "change") return t;
  }
  var qf = !1;
  if (Cn) {
    var gc;
    if (Cn) {
      var vc = "oninput" in document;
      if (!vc) {
        var If = document.createElement("div");
        If.setAttribute("oninput", "return;"), vc = typeof If.oninput == "function";
      }
      gc = vc;
    } else gc = !1;
    qf = gc && (!document.documentMode || 9 < document.documentMode);
  }
  function Hf() {
    rl && (rl.detachEvent("onpropertychange", Bf), ol = rl = null);
  }
  function Bf(e) {
    if (e.propertyName === "value" && bu(ol)) {
      var t = [];
      Uf(
        t,
        ol,
        e,
        uc(e)
      ), xf(sy, t);
    }
  }
  function cy(e, t, n) {
    e === "focusin" ? (Hf(), rl = t, ol = n, rl.attachEvent("onpropertychange", Bf)) : e === "focusout" && Hf();
  }
  function ry(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return bu(ol);
  }
  function oy(e, t) {
    if (e === "click") return bu(t);
  }
  function fy(e, t) {
    if (e === "input" || e === "change")
      return bu(t);
  }
  function dy(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var Ht = typeof Object.is == "function" ? Object.is : dy;
  function fl(e, t) {
    if (Ht(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var n = Object.keys(e), a = Object.keys(t);
    if (n.length !== a.length) return !1;
    for (a = 0; a < n.length; a++) {
      var i = n[a];
      if (!Js.call(t, i) || !Ht(e[i], t[i]))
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
  function Zf(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Yf(e, t) {
    var n = Zf(e);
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
      n = Zf(n);
    }
  }
  function Vf(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Vf(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Lf(e) {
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
  var hy = Cn && "documentMode" in document && 11 >= document.documentMode, hi = null, bc = null, dl = null, _c = !1;
  function Xf(e, t, n) {
    var a = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    _c || hi == null || hi !== yc(a) || (a = hi, "selectionStart" in a && pc(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), dl && fl(dl, a) || (dl = a, a = bs(bc, "onSelect"), 0 < a.length && (t = new yu(
      "onSelect",
      "select",
      null,
      t,
      n
    ), e.push({ event: t, listeners: a }), t.target = hi)));
  }
  function Ra(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var mi = {
    animationend: Ra("Animation", "AnimationEnd"),
    animationiteration: Ra("Animation", "AnimationIteration"),
    animationstart: Ra("Animation", "AnimationStart"),
    transitionrun: Ra("Transition", "TransitionRun"),
    transitionstart: Ra("Transition", "TransitionStart"),
    transitioncancel: Ra("Transition", "TransitionCancel"),
    transitionend: Ra("Transition", "TransitionEnd")
  }, Sc = {}, Gf = {};
  Cn && (Gf = document.createElement("div").style, "AnimationEvent" in window || (delete mi.animationend.animation, delete mi.animationiteration.animation, delete mi.animationstart.animation), "TransitionEvent" in window || delete mi.transitionend.transition);
  function Da(e) {
    if (Sc[e]) return Sc[e];
    if (!mi[e]) return e;
    var t = mi[e], n;
    for (n in t)
      if (t.hasOwnProperty(n) && n in Gf)
        return Sc[e] = t[n];
    return e;
  }
  var Qf = Da("animationend"), Kf = Da("animationiteration"), Jf = Da("animationstart"), my = Da("transitionrun"), gy = Da("transitionstart"), vy = Da("transitioncancel"), $f = Da("transitionend"), Ff = /* @__PURE__ */ new Map(), Tc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Tc.push("scrollEnd");
  function rn(e, t) {
    Ff.set(e, t), Ca(t, [e]);
  }
  var yy = 0;
  function Rn(e, t) {
    if (e.name != null && e.name !== "auto") return e.name;
    if (t.autoName !== null) return t.autoName;
    e = hn.identifierPrefix;
    var n = yy++;
    return e = "_" + e + "t_" + n.toString(32) + "_", t.autoName = e;
  }
  function Wf(e) {
    if (e == null || typeof e == "string")
      return e;
    var t = null, n = ji;
    if (n !== null)
      for (var a = 0; a < n.length; a++) {
        var i = e[n[a]];
        if (i != null) {
          if (i === "none") return "none";
          t = t == null ? i : t + (" " + i);
        }
      }
    return t ?? e.default;
  }
  function Dn(e, t) {
    return e = Wf(e), t = Wf(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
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
  }, Jt = [], gi = 0, xc = 0;
  function Su() {
    for (var e = gi, t = xc = gi = 0; t < e; ) {
      var n = Jt[t];
      Jt[t++] = null;
      var a = Jt[t];
      Jt[t++] = null;
      var i = Jt[t];
      Jt[t++] = null;
      var u = Jt[t];
      if (Jt[t++] = null, a !== null && i !== null) {
        var f = a.pending;
        f === null ? i.next = i : (i.next = f.next, f.next = i), a.pending = i;
      }
      u !== 0 && Pf(n, i, u);
    }
  }
  function Tu(e, t, n, a) {
    Jt[gi++] = e, Jt[gi++] = t, Jt[gi++] = n, Jt[gi++] = a, xc |= a, e.lanes |= a, e = e.alternate, e !== null && (e.lanes |= a);
  }
  function Ac(e, t, n, a) {
    return Tu(e, t, n, a), xu(e);
  }
  function ja(e, t) {
    return Tu(e, null, null, t), xu(e);
  }
  function Pf(e, t, n) {
    e.lanes |= n;
    var a = e.alternate;
    a !== null && (a.lanes |= n);
    for (var i = !1, u = e.return; u !== null; )
      u.childLanes |= n, a = u.alternate, a !== null && (a.childLanes |= n), u.tag === 22 && (e = u.stateNode, e === null || e._visibility & 1 || (i = !0)), e = u, u = u.return;
    return e.tag === 3 ? (u = e.stateNode, i && t !== null && (i = 31 - qt(n), e = u.hiddenUpdates, a = e[i], a === null ? e[i] = [t] : a.push(t), t.lane = n | 536870912), u) : null;
  }
  function xu(e) {
    if (50 < jl)
      throw jl = 0, ds = null, Error(r(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var vi = {};
  function py(e, t, n, a) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Mt(e, t, n, a) {
    return new py(e, t, n, a);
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
  function ed(e, t) {
    e.flags &= 1206910978;
    var n = e.alternate;
    return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function Au(e, t, n, a, i, u) {
    var f = 0;
    if (a = e, typeof a == "function") Ec(a) && (f = 1);
    else if (typeof a == "string")
      f = G0(
        e,
        n,
        yt.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (a) {
        case Ye:
          return e = Mt(31, n, t, i), e.elementType = Ye, e.lanes = u, e;
        case ce:
          return Ua(n.children, i, u, t);
        case it:
          f = 8, i |= 24;
          break;
        case Qe:
          return e = Mt(12, n, t, i | 2), e.elementType = Qe, e.lanes = u, e;
        case q:
          return e = Mt(13, n, t, i), e.elementType = q, e.lanes = u, e;
        case K:
          return e = Mt(19, n, t, i), e.elementType = K, e.lanes = u, e;
        case Et:
        case _:
          return e = i | 32, e = Mt(30, n, t, e), e.elementType = _, e.lanes = u, e.stateNode = {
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
              case ye:
                f = 9;
                break e;
              case O:
                f = 11;
                break e;
              case ge:
                f = 14;
                break e;
              case he:
                f = 16, a = null;
                break e;
            }
          f = 29, n = Error(
            r(130, e === null ? "null" : typeof e, "")
          ), a = null;
      }
    return t = Mt(f, n, t, i), t.elementType = e, t.type = a, t.lanes = u, t;
  }
  function Ua(e, t, n, a) {
    return e = Mt(7, e, a, t), e.lanes = n, e;
  }
  function Oc(e, t, n) {
    return e = Mt(6, e, null, t), e.lanes = n, e;
  }
  function td(e) {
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
  var nd = /* @__PURE__ */ new WeakMap();
  function $t(e, t) {
    if (typeof e == "object" && e !== null) {
      var n = nd.get(e);
      return n !== void 0 ? n : (t = {
        value: e,
        source: t,
        stack: Jo(t)
      }, nd.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: Jo(t)
    };
  }
  var yi = [], pi = 0, Eu = null, hl = 0, Ft = [], Wt = 0, ta = null, yn = 1, pn = "";
  function Un(e, t) {
    yi[pi++] = hl, yi[pi++] = Eu, Eu = e, hl = t;
  }
  function ad(e, t, n) {
    Ft[Wt++] = yn, Ft[Wt++] = pn, Ft[Wt++] = ta, ta = e;
    var a = yn;
    e = pn;
    var i = 32 - qt(a) - 1;
    a &= ~(1 << i), n += 1;
    var u = 32 - qt(t) + i;
    if (30 < u) {
      var f = i - i % 5;
      u = (a & (1 << f) - 1).toString(32), a >>= f, i -= f, yn = 1 << 32 - qt(t) + i | n << i | a, pn = u + e;
    } else
      yn = 1 << u | n << i | a, pn = e;
  }
  function Ou(e) {
    e.return !== null && (Un(e, 1), ad(e, 1, 0));
  }
  function kc(e) {
    for (; e === Eu; )
      Eu = yi[--pi], yi[pi] = null, hl = yi[--pi], yi[pi] = null;
    for (; e === ta; )
      ta = Ft[--Wt], Ft[Wt] = null, pn = Ft[--Wt], Ft[Wt] = null, yn = Ft[--Wt], Ft[Wt] = null;
  }
  function id(e, t) {
    Ft[Wt++] = yn, Ft[Wt++] = pn, Ft[Wt++] = ta, yn = t.id, pn = t.overflow, ta = e;
  }
  var st = null, He = null, ve = !1, na = null, Pt = !1, zc = Error(r(519));
  function aa(e) {
    var t = Error(
      r(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw ml($t(t, e)), zc;
  }
  function ld(e) {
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
        for (n = 0; n < wl.length; n++)
          be(wl[n], t);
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
        be("invalid", t), yf(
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
        be("invalid", t), bf(t, a.value, a.defaultValue, a.children);
    }
    n = a.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || a.suppressHydrationWarning === !0 || Om(t.textContent, n) ? (a.popover != null && (be("beforetoggle", t), be("toggle", t)), a.onScroll != null && be("scroll", t), a.onScrollEnd != null && be("scrollend", t), a.onClick != null && (t.onclick = vn), t = !0) : t = !1, t || aa(e, !0);
  }
  function Mu(e) {
    for (st = e.return; st; )
      switch (st.tag) {
        case 5:
        case 31:
        case 13:
          Pt = !1;
          return;
        case 27:
        case 3:
          Pt = !0;
          return;
        default:
          st = st.return;
      }
  }
  function bi(e) {
    if (e !== st) return !1;
    if (!ve) return Mu(e), ve = !0, !1;
    var t = e.tag, n;
    if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = !(n !== "form" && n !== "button") || lo(e.type, e.memoizedProps)), n = !n), n && He && aa(e), Mu(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(317));
      He = Xm(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(317));
      He = Xm(e);
    } else
      t === 27 ? (t = He, ba(e.type) ? (e = go, go = null, He = e) : He = t) : He = st ? tn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function wa() {
    He = st = null, ve = !1;
  }
  function Nc() {
    var e = na;
    return e !== null && (Nt === null ? Nt = e : Nt.push.apply(
      Nt,
      e
    ), na = null), e;
  }
  function ml(e) {
    na === null ? na = [e] : na.push(e);
  }
  var Cc = sn(null), qa = null, wn = null;
  function ia(e, t, n) {
    De(Cc, t._currentValue), t._currentValue = n;
  }
  function qn(e) {
    e._currentValue = Cc.current, Fe(Cc);
  }
  function ku(e, t, n) {
    for (; e !== null; ) {
      var a = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, a !== null && (a.childLanes |= t)) : a !== null && (a.childLanes & t) !== t && (a.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function Rc(e, t, n, a) {
    var i = e.child;
    for (i !== null && (i.return = e); i !== null; ) {
      var u = i.dependencies;
      if (u !== null) {
        var f = i.child;
        u = u.firstContext;
        e: for (; u !== null; ) {
          var h = u;
          u = i;
          for (var y = 0; y < t.length; y++)
            if (h.context === t[y]) {
              u.lanes |= n, h = u.alternate, h !== null && (h.lanes |= n), ku(
                u.return,
                n,
                e
              ), a || (f = null);
              break e;
            }
          u = h.next;
        }
      } else if (i.tag === 18) {
        if (f = i.return, f === null) throw Error(r(341));
        f.lanes |= n, u = f.alternate, u !== null && (u.lanes |= n), ku(f, n, e), f = null;
      } else
        i.tag === 13 && i.memoizedState !== null && i.memoizedState.dehydrated === null ? (i.lanes |= n, f = i.alternate, f !== null && (f.lanes |= n), ku(
          i.return,
          n,
          e
        ), f = i.child, f = f !== null ? f.sibling : null) : f = i.child;
      if (f !== null) f.return = i;
      else
        for (f = i; f !== null; ) {
          if (f === e) {
            f = null;
            break;
          }
          if (i = f.sibling, i !== null) {
            i.return = f.return, f = i;
            break;
          }
          f = f.return;
        }
      i = f;
    }
  }
  function Ia(e, t, n, a) {
    e = null;
    for (var i = t, u = !1; i !== null; ) {
      if (!u) {
        if ((i.flags & 524288) !== 0) u = !0;
        else if ((i.flags & 262144) !== 0) break;
      }
      if (i.tag === 10) {
        var f = i.alternate;
        if (f === null) throw Error(r(387));
        if (f = f.memoizedProps, f !== null) {
          var h = i.type;
          Ht(i.pendingProps.value, f.value) || (e !== null ? e.push(h) : e = [h]);
        }
      } else if (i === Ma.current) {
        if (f = i.alternate, f === null) throw Error(r(387));
        f.memoizedState.memoizedState !== i.memoizedState.memoizedState && (e !== null ? e.push(Li) : e = [Li]);
      }
      i = i.return;
    }
    return e !== null && Rc(
      t,
      e,
      n,
      a
    ), t.flags |= 262144, e !== null;
  }
  function zu(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!Ht(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function Ha(e) {
    qa = e, wn = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function ft(e) {
    return ud(qa, e);
  }
  function Nu(e, t) {
    return qa === null && Ha(e), ud(e, t);
  }
  function ud(e, t) {
    var n = t._currentValue;
    if (t = { context: t, memoizedValue: n, next: null }, wn === null) {
      if (e === null) throw Error(r(308));
      wn = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else wn = wn.next = t;
    return n;
  }
  var by = typeof AbortController < "u" ? AbortController : function() {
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
  }, _y = s.unstable_scheduleCallback, Sy = s.unstable_NormalPriority, Pe = {
    $$typeof: Ce,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Dc() {
    return {
      controller: new by(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function gl(e) {
    e.refCount--, e.refCount === 0 && _y(Sy, function() {
      e.controller.abort();
    });
  }
  function sd(e, t) {
    if ((e.pendingLanes & 4194048) !== 0) {
      var n = e.transitionTypes;
      for (n === null && (n = e.transitionTypes = []), e = 0; e < t.length; e++) {
        var a = t[e];
        n.indexOf(a) === -1 && n.push(a);
      }
    }
  }
  var vl = null;
  function Ty(e) {
    var t = e.transitionTypes;
    return e.transitionTypes = null, t;
  }
  var yl = null, jc = 0, Ba = 0, _i = null;
  function xy(e, t) {
    if (yl === null) {
      var n = yl = [];
      jc = 0, Ba = $r(), _i = {
        status: "pending",
        value: void 0,
        then: function(a) {
          n.push(a);
        }
      };
    }
    return jc++, t.then(cd, cd), t;
  }
  function cd() {
    if (--jc === 0 && (vl = null, yl !== null)) {
      _i !== null && (_i.status = "fulfilled");
      var e = yl;
      yl = null, Ba = 0, _i = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function Ay(e, t) {
    var n = [], a = {
      status: "pending",
      value: null,
      reason: null,
      then: function(i) {
        n.push(i);
      }
    };
    return e.then(
      function() {
        a.status = "fulfilled", a.value = t;
        for (var i = 0; i < n.length; i++) (0, n[i])(t);
      },
      function(i) {
        for (a.status = "rejected", a.reason = i, i = 0; i < n.length; i++)
          (0, n[i])(void 0);
      }
    ), a;
  }
  var rd = $.S;
  $.S = function(e, t) {
    if (tm = Ut(), typeof t == "object" && t !== null && typeof t.then == "function" && xy(e, t), vl !== null)
      for (var n = Ii; n !== null; )
        sd(n, vl), n = n.next;
    if (n = e.types, n !== null) {
      for (var a = Ii; a !== null; )
        sd(a, n), a = a.next;
      if (Ba !== 0) {
        a = vl, a === null && (a = vl = []);
        for (var i = 0; i < n.length; i++) {
          var u = n[i];
          a.indexOf(u) === -1 && a.push(u);
        }
      }
    }
    rd !== null && rd(e, t);
  };
  var Za = sn(null);
  function Uc() {
    var e = Za.current;
    return e !== null ? e : Ie.pooledCache;
  }
  function Cu(e, t) {
    t === null ? De(Za, Za.current) : De(Za, t.pool);
  }
  function od() {
    var e = Uc();
    return e === null ? null : { parent: Pe._currentValue, pool: e };
  }
  var Si = Error(r(460)), wc = Error(r(474)), Ru = Error(r(542)), Du = { then: function() {
  } };
  function fd(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function dd(e, t, n) {
    switch (n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then(vn, vn), t = n), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, md(e), e === void 0 && !("reason" in t) ? Error(r(600)) : e;
      default:
        if (typeof t.status == "string") t.then(vn, vn);
        else {
          if (e = Ie, e !== null && 100 < e.shellSuspendCounter)
            throw Error(r(482));
          e = t, e.status = "pending", e.then(
            function(a) {
              if (t.status === "pending") {
                var i = t;
                i.status = "fulfilled", i.value = a;
              }
            },
            function(a) {
              if (t.status === "pending") {
                var i = t;
                i.status = "rejected", i.reason = a;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw e = t.reason, md(e), e;
        }
        throw Va = t, Si;
    }
  }
  function Ya(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (n) {
      throw n !== null && typeof n == "object" && typeof n.then == "function" ? (Va = n, Si) : n;
    }
  }
  var Va = null;
  function hd() {
    if (Va === null) throw Error(r(459));
    var e = Va;
    return Va = null, e;
  }
  function md(e) {
    if (e === Si || e === Ru)
      throw Error(r(483));
  }
  var Ti = null, pl = 0;
  function ju(e) {
    var t = pl;
    return pl += 1, Ti === null && (Ti = []), dd(Ti, e, t);
  }
  function la(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function Uu(e, t) {
    throw t.$$typeof === re ? Error(r(525)) : (e = Object.prototype.toString.call(t), Error(
      r(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function gd(e) {
    function t(x, b) {
      if (e) {
        var k = x.deletions;
        k === null ? (x.deletions = [b], x.flags |= 16) : k.push(b);
      }
    }
    function n(x, b) {
      if (!e) return null;
      for (; b !== null; )
        t(x, b), b = b.sibling;
      return null;
    }
    function a(x) {
      for (var b = /* @__PURE__ */ new Map(); x !== null; )
        x.key === null ? b.set(x.index, x) : b.set(x.key, x), x = x.sibling;
      return b;
    }
    function i(x, b) {
      return x = jn(x, b), x.index = 0, x.sibling = null, x;
    }
    function u(x, b, k) {
      return x.index = k, e ? (k = x.alternate, k !== null ? (k = k.index, k < b ? (x.flags |= 2, b) : k) : (x.flags |= 134217730, b)) : (x.flags |= 1048576, b);
    }
    function f(x) {
      return e && x.alternate === null && (x.flags |= 134217730), x;
    }
    function h(x, b, k, j) {
      return b === null || b.tag !== 6 ? (b = Oc(k, x.mode, j), b.return = x, b) : (b = i(b, k), b.return = x, b);
    }
    function y(x, b, k, j) {
      var X = k.type;
      return X === ce ? (x = C(
        x,
        b,
        k.props.children,
        j,
        k.key
      ), la(x, k), x) : b !== null && (b.elementType === X || typeof X == "object" && X !== null && X.$$typeof === he && Ya(X) === b.type) ? (b = i(b, k.props), la(b, k), b.return = x, b) : (b = Au(
        k.type,
        k.key,
        k.props,
        null,
        x.mode,
        j
      ), la(b, k), b.return = x, b);
    }
    function A(x, b, k, j) {
      return b === null || b.tag !== 4 || b.stateNode.containerInfo !== k.containerInfo || b.stateNode.implementation !== k.implementation ? (b = Mc(k, x.mode, j), b.return = x, b) : (b = i(b, k.children || []), b.return = x, b);
    }
    function C(x, b, k, j, X) {
      return b === null || b.tag !== 7 ? (b = Ua(
        k,
        x.mode,
        j,
        X
      ), b.return = x, b) : (b = i(b, k), b.return = x, b);
    }
    function U(x, b, k) {
      if (typeof b == "string" && b !== "" || typeof b == "number" || typeof b == "bigint")
        return b = Oc(
          "" + b,
          x.mode,
          k
        ), b.return = x, b;
      if (typeof b == "object" && b !== null) {
        switch (b.$$typeof) {
          case Le:
            return k = Au(
              b.type,
              b.key,
              b.props,
              null,
              x.mode,
              k
            ), la(k, b), k.return = x, k;
          case Q:
            return b = Mc(
              b,
              x.mode,
              k
            ), b.return = x, b;
          case he:
            return b = Ya(b), U(x, b, k);
        }
        if (Ee(b) || P(b))
          return b = Ua(
            b,
            x.mode,
            k,
            null
          ), b.return = x, b;
        if (typeof b.then == "function")
          return U(x, ju(b), k);
        if (b.$$typeof === Ce)
          return U(
            x,
            Nu(x, b),
            k
          );
        Uu(x, b);
      }
      return null;
    }
    function T(x, b, k, j) {
      var X = b !== null ? b.key : null;
      if (typeof k == "string" && k !== "" || typeof k == "number" || typeof k == "bigint")
        return X !== null ? null : h(x, b, "" + k, j);
      if (typeof k == "object" && k !== null) {
        switch (k.$$typeof) {
          case Le:
            return k.key === X ? y(x, b, k, j) : null;
          case Q:
            return k.key === X ? A(x, b, k, j) : null;
          case he:
            return k = Ya(k), T(x, b, k, j);
        }
        if (Ee(k) || P(k))
          return X !== null ? null : C(x, b, k, j, null);
        if (typeof k.then == "function")
          return T(
            x,
            b,
            ju(k),
            j
          );
        if (k.$$typeof === Ce)
          return T(
            x,
            b,
            Nu(x, k),
            j
          );
        Uu(x, k);
      }
      return null;
    }
    function N(x, b, k, j, X) {
      if (typeof j == "string" && j !== "" || typeof j == "number" || typeof j == "bigint")
        return x = x.get(k) || null, h(b, x, "" + j, X);
      if (typeof j == "object" && j !== null) {
        switch (j.$$typeof) {
          case Le:
            return x = x.get(
              j.key === null ? k : j.key
            ) || null, y(b, x, j, X);
          case Q:
            return x = x.get(
              j.key === null ? k : j.key
            ) || null, A(b, x, j, X);
          case he:
            return j = Ya(j), N(
              x,
              b,
              k,
              j,
              X
            );
        }
        if (Ee(j) || P(j))
          return x = x.get(k) || null, C(b, x, j, X, null);
        if (typeof j.then == "function")
          return N(
            x,
            b,
            k,
            ju(j),
            X
          );
        if (j.$$typeof === Ce)
          return N(
            x,
            b,
            k,
            Nu(b, j),
            X
          );
        Uu(b, j);
      }
      return null;
    }
    function Y(x, b, k, j) {
      for (var X = null, Te = null, ee = b, ae = b = 0, nt = null; ee !== null && ae < k.length; ae++) {
        ee.index > ae ? (nt = ee, ee = null) : nt = ee.sibling;
        var Oe = T(
          x,
          ee,
          k[ae],
          j
        );
        if (Oe === null) {
          ee === null && (ee = nt);
          break;
        }
        e && ee && Oe.alternate === null && t(x, ee), b = u(Oe, b, ae), Te === null ? X = Oe : Te.sibling = Oe, Te = Oe, ee = nt;
      }
      if (ae === k.length)
        return n(x, ee), ve && Un(x, ae), X;
      if (ee === null) {
        for (; ae < k.length; ae++)
          ee = U(x, k[ae], j), ee !== null && (b = u(
            ee,
            b,
            ae
          ), Te === null ? X = ee : Te.sibling = ee, Te = ee);
        return ve && Un(x, ae), X;
      }
      for (ee = a(ee); ae < k.length; ae++)
        nt = N(
          ee,
          x,
          ae,
          k[ae],
          j
        ), nt !== null && (e && (Oe = nt.alternate, Oe !== null && ee.delete(Oe.key === null ? ae : Oe.key)), b = u(
          nt,
          b,
          ae
        ), Te === null ? X = nt : Te.sibling = nt, Te = nt);
      return e && ee.forEach(function(Aa) {
        return t(x, Aa);
      }), ve && Un(x, ae), X;
    }
    function J(x, b, k, j) {
      if (k == null) throw Error(r(151));
      for (var X = null, Te = null, ee = b, ae = b = 0, nt = null, Oe = k.next(); ee !== null && !Oe.done; ae++, Oe = k.next()) {
        ee.index > ae ? (nt = ee, ee = null) : nt = ee.sibling;
        var Aa = T(x, ee, Oe.value, j);
        if (Aa === null) {
          ee === null && (ee = nt);
          break;
        }
        e && ee && Aa.alternate === null && t(x, ee), b = u(Aa, b, ae), Te === null ? X = Aa : Te.sibling = Aa, Te = Aa, ee = nt;
      }
      if (Oe.done)
        return n(x, ee), ve && Un(x, ae), X;
      if (ee === null) {
        for (; !Oe.done; ae++, Oe = k.next())
          Oe = U(x, Oe.value, j), Oe !== null && (b = u(Oe, b, ae), Te === null ? X = Oe : Te.sibling = Oe, Te = Oe);
        return ve && Un(x, ae), X;
      }
      for (ee = a(ee); !Oe.done; ae++, Oe = k.next())
        Oe = N(ee, x, ae, Oe.value, j), Oe !== null && (e && (nt = Oe.alternate, nt !== null && ee.delete(
          nt.key === null ? ae : nt.key
        )), b = u(Oe, b, ae), Te === null ? X = Oe : Te.sibling = Oe, Te = Oe);
      return e && ee.forEach(function(ip) {
        return t(x, ip);
      }), ve && Un(x, ae), X;
    }
    function fe(x, b, k, j) {
      if (typeof k == "object" && k !== null && k.type === ce && k.key === null && k.props.ref === void 0 && (k = k.props.children), typeof k == "object" && k !== null) {
        switch (k.$$typeof) {
          case Le:
            e: {
              for (var X = k.key; b !== null; ) {
                if (b.key === X) {
                  if (X = k.type, X === ce) {
                    if (b.tag === 7) {
                      n(
                        x,
                        b.sibling
                      ), j = i(
                        b,
                        k.props.children
                      ), la(j, k), j.return = x, x = j;
                      break e;
                    }
                  } else if (b.elementType === X || typeof X == "object" && X !== null && X.$$typeof === he && Ya(X) === b.type) {
                    n(
                      x,
                      b.sibling
                    ), j = i(b, k.props), la(j, k), j.return = x, x = j;
                    break e;
                  }
                  n(x, b);
                  break;
                } else t(x, b);
                b = b.sibling;
              }
              k.type === ce ? (j = Ua(
                k.props.children,
                x.mode,
                j,
                k.key
              ), la(j, k), j.return = x, x = j) : (j = Au(
                k.type,
                k.key,
                k.props,
                null,
                x.mode,
                j
              ), la(j, k), j.return = x, x = j);
            }
            return f(x);
          case Q:
            e: {
              for (X = k.key; b !== null; ) {
                if (b.key === X)
                  if (b.tag === 4 && b.stateNode.containerInfo === k.containerInfo && b.stateNode.implementation === k.implementation) {
                    n(
                      x,
                      b.sibling
                    ), j = i(b, k.children || []), j.return = x, x = j;
                    break e;
                  } else {
                    n(x, b);
                    break;
                  }
                else t(x, b);
                b = b.sibling;
              }
              j = Mc(k, x.mode, j), j.return = x, x = j;
            }
            return f(x);
          case he:
            return k = Ya(k), fe(
              x,
              b,
              k,
              j
            );
        }
        if (Ee(k))
          return Y(
            x,
            b,
            k,
            j
          );
        if (P(k)) {
          if (X = P(k), typeof X != "function") throw Error(r(150));
          return k = X.call(k), J(
            x,
            b,
            k,
            j
          );
        }
        if (typeof k.then == "function")
          return fe(
            x,
            b,
            ju(k),
            j
          );
        if (k.$$typeof === Ce)
          return fe(
            x,
            b,
            Nu(x, k),
            j
          );
        Uu(x, k);
      }
      return typeof k == "string" && k !== "" || typeof k == "number" || typeof k == "bigint" ? (k = "" + k, b !== null && b.tag === 6 ? (n(x, b.sibling), j = i(b, k), j.return = x, x = j) : (n(x, b), j = Oc(k, x.mode, j), j.return = x, x = j), f(x)) : n(x, b);
    }
    return function(x, b, k, j) {
      try {
        pl = 0;
        var X = fe(
          x,
          b,
          k,
          j
        );
        return Ti = null, X;
      } catch (ee) {
        if (ee === Si || ee === Ru) throw ee;
        var Te = Mt(29, ee, null, x.mode);
        return Te.lanes = j, Te.return = x, Te;
      }
    };
  }
  var La = gd(!0), vd = gd(!1), ua = !1;
  function qc(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Ic(e, t) {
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
      var i = a.pending;
      return i === null ? t.next = t : (t.next = i.next, i.next = t), a.pending = t, t = xu(e), Pf(e, null, n), t;
    }
    return Tu(e, a, t, n), xu(e);
  }
  function bl(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194048) !== 0)) {
      var a = t.lanes;
      a &= e.pendingLanes, n |= a, t.lanes = n, nf(e, n);
    }
  }
  function Hc(e, t) {
    var n = e.updateQueue, a = e.alternate;
    if (a !== null && (a = a.updateQueue, n === a)) {
      var i = null, u = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var f = {
            lane: n.lane,
            tag: n.tag,
            payload: n.payload,
            callback: null,
            next: null
          };
          u === null ? i = u = f : u = u.next = f, n = n.next;
        } while (n !== null);
        u === null ? i = u = t : u = u.next = t;
      } else i = u = t;
      n = {
        baseState: a.baseState,
        firstBaseUpdate: i,
        lastBaseUpdate: u,
        shared: a.shared,
        callbacks: a.callbacks
      }, e.updateQueue = n;
      return;
    }
    e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
  }
  var Bc = !1;
  function _l() {
    if (Bc) {
      var e = _i;
      if (e !== null) throw e;
    }
  }
  function Sl(e, t, n, a) {
    Bc = !1;
    var i = e.updateQueue;
    ua = !1;
    var u = i.firstBaseUpdate, f = i.lastBaseUpdate, h = i.shared.pending;
    if (h !== null) {
      i.shared.pending = null;
      var y = h, A = y.next;
      y.next = null, f === null ? u = A : f.next = A, f = y;
      var C = e.alternate;
      C !== null && (C = C.updateQueue, h = C.lastBaseUpdate, h !== f && (h === null ? C.firstBaseUpdate = A : h.next = A, C.lastBaseUpdate = y));
    }
    if (u !== null) {
      var U = i.baseState;
      f = 0, C = A = y = null, h = u;
      do {
        var T = h.lane & -536870913, N = T !== h.lane;
        if (N ? (Se & T) === T : (a & T) === T) {
          T !== 0 && T === Ba && (Bc = !0), C !== null && (C = C.next = {
            lane: 0,
            tag: h.tag,
            payload: h.payload,
            callback: null,
            next: null
          });
          e: {
            var Y = e, J = h;
            T = t;
            var fe = n;
            switch (J.tag) {
              case 1:
                if (Y = J.payload, typeof Y == "function") {
                  U = Y.call(fe, U, T);
                  break e;
                }
                U = Y;
                break e;
              case 3:
                Y.flags = Y.flags & -65537 | 128;
              case 0:
                if (Y = J.payload, T = typeof Y == "function" ? Y.call(fe, U, T) : Y, T == null) break e;
                U = ne({}, U, T);
                break e;
              case 2:
                ua = !0;
            }
          }
          T = h.callback, T !== null && (e.flags |= 64, N && (e.flags |= 8192), N = i.callbacks, N === null ? i.callbacks = [T] : N.push(T));
        } else
          N = {
            lane: T,
            tag: h.tag,
            payload: h.payload,
            callback: h.callback,
            next: null
          }, C === null ? (A = C = N, y = U) : C = C.next = N, f |= T;
        if (h = h.next, h === null) {
          if (h = i.shared.pending, h === null)
            break;
          N = h, h = N.next, N.next = null, i.lastBaseUpdate = N, i.shared.pending = null;
        }
      } while (!0);
      C === null && (y = U), i.baseState = y, i.firstBaseUpdate = A, i.lastBaseUpdate = C, u === null && (i.shared.lanes = 0), ga |= f, e.lanes = f, e.memoizedState = U;
    }
  }
  function yd(e, t) {
    if (typeof e != "function")
      throw Error(r(191, e));
    e.call(t);
  }
  function pd(e, t) {
    var n = e.callbacks;
    if (n !== null)
      for (e.callbacks = null, e = 0; e < n.length; e++)
        yd(n[e], t);
  }
  var ra = sn(null), wu = sn(0);
  function bd(e, t) {
    e = Yn, De(wu, e), De(ra, t), Yn = e | t.baseLanes;
  }
  function Zc() {
    De(wu, Yn), De(ra, ra.current);
  }
  function Yc() {
    Yn = wu.current, Fe(ra), Fe(wu);
  }
  var dt = sn(null), pt = null;
  function oa(e) {
    var t = e.alternate;
    De(ht, ht.current & 1), De(dt, e), pt === null && (t === null || ra.current !== null || t.memoizedState !== null) && (pt = e);
  }
  function Vc(e) {
    De(ht, ht.current), De(dt, e), pt === null && (pt = e);
  }
  function _d(e) {
    e.tag === 22 ? (De(ht, ht.current), De(dt, e), pt === null && (pt = e)) : fa();
  }
  function fa() {
    De(ht, ht.current), De(dt, dt.current);
  }
  function Bt(e) {
    Fe(dt), pt === e && (pt = null), Fe(ht);
  }
  var ht = sn(0);
  function Tl(e, t) {
    De(dt, dt.current), De(ht, t);
  }
  function Lc(e) {
    Fe(ht), Fe(dt), pt === e && (pt = null);
  }
  function qu(e) {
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
  var In = 0, oe = null, qe = null, et = null, Iu = !1, xi = !1, Xa = !1, Hu = 0, xl = 0, Ai = null, Ey = 0;
  function Je() {
    throw Error(r(321));
  }
  function Xc(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++)
      if (!Ht(e[n], t[n])) return !1;
    return !0;
  }
  function Gc(e, t, n, a, i, u) {
    return In = u, oe = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, $.H = e === null || e.memoizedState === null ? ah : ih, Xa = !1, u = n(a, i), Xa = !1, xi && (u = Td(
      t,
      n,
      a,
      i
    )), Sd(e), u;
  }
  function Sd(e) {
    $.H = Gu;
    var t = qe !== null && qe.next !== null;
    if (In = 0, et = qe = oe = null, Iu = !1, xl = 0, Ai = null, t) throw Error(r(300));
    e === null || tt || (e = e.dependencies, e !== null && zu(e) && (tt = !0));
  }
  function Td(e, t, n, a) {
    oe = e;
    var i = 0;
    do {
      if (xi && (Ai = null), xl = 0, xi = !1, 25 <= i) throw Error(r(301));
      if (i += 1, et = qe = null, e.updateQueue != null) {
        var u = e.updateQueue;
        u.lastEffect = null, u.events = null, u.stores = null, u.memoCache != null && (u.memoCache.index = 0);
      }
      $.H = Dy, u = t(n, a);
    } while (xi);
    return u;
  }
  function Oy() {
    var e = $.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? Al(t) : t, e = e.useState()[0], (qe !== null ? qe.memoizedState : null) !== e && (oe.flags |= 1024), t;
  }
  function Qc() {
    var e = Hu !== 0;
    return Hu = 0, e;
  }
  function Kc(e, t, n) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
  }
  function Jc(e) {
    if (Iu) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      Iu = !1;
    }
    In = 0, et = qe = oe = null, xi = !1, xl = Hu = 0, Ai = null;
  }
  function _t() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return et === null ? oe.memoizedState = et = e : et = et.next = e, et;
  }
  function We() {
    if (qe === null) {
      var e = oe.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = qe.next;
    var t = et === null ? oe.memoizedState : et.next;
    if (t !== null)
      et = t, qe = e;
    else {
      if (e === null)
        throw oe.alternate === null ? Error(r(467)) : Error(r(310));
      qe = e, e = {
        memoizedState: qe.memoizedState,
        baseState: qe.baseState,
        baseQueue: qe.baseQueue,
        queue: qe.queue,
        next: null
      }, et === null ? oe.memoizedState = et = e : et = et.next = e;
    }
    return et;
  }
  function Bu() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Al(e) {
    var t = xl;
    return xl += 1, Ai === null && (Ai = []), e = dd(Ai, e, t), t = oe, (et === null ? t.memoizedState : et.next) === null && (t = t.alternate, $.H = t === null || t.memoizedState === null ? ah : ih), e;
  }
  function Zu(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return Al(e);
      if (e.$$typeof === I) return;
      if (e.$$typeof === Ce) return ft(e);
    }
    throw Error(r(438, String(e)));
  }
  function $c(e) {
    var t = null, n = oe.updateQueue;
    if (n !== null && (t = n.memoCache), t == null) {
      var a = oe.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (t = {
        data: a.data.map(function(i) {
          return i.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), n === null && (n = Bu(), oe.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0)
      for (n = t.data[t.index] = Array(e), a = 0; a < e; a++)
        n[a] = gn;
    return t.index++, n;
  }
  function Hn(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Yu(e) {
    var t = We();
    return Fc(t, qe, e);
  }
  function Fc(e, t, n) {
    var a = e.queue;
    if (a === null) throw Error(r(311));
    a.lastRenderedReducer = n;
    var i = e.baseQueue, u = a.pending;
    if (u !== null) {
      if (i !== null) {
        var f = i.next;
        i.next = u.next, u.next = f;
      }
      t.baseQueue = i = u, a.pending = null;
    }
    if (u = e.baseState, i === null) e.memoizedState = u;
    else {
      t = i.next;
      var h = f = null, y = null, A = t, C = !1;
      do {
        var U = A.lane & -536870913;
        if (U !== A.lane ? (Se & U) === U : (In & U) === U) {
          var T = A.revertLane;
          if (T === 0)
            y !== null && (y = y.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: A.action,
              hasEagerState: A.hasEagerState,
              eagerState: A.eagerState,
              next: null
            }), U === Ba && (C = !0);
          else if ((In & T) === T) {
            A = A.next, T === Ba && (C = !0);
            continue;
          } else
            U = {
              lane: 0,
              revertLane: A.revertLane,
              gesture: null,
              action: A.action,
              hasEagerState: A.hasEagerState,
              eagerState: A.eagerState,
              next: null
            }, y === null ? (h = y = U, f = u) : y = y.next = U, oe.lanes |= T, ga |= T;
          U = A.action, Xa && n(u, U), u = A.hasEagerState ? A.eagerState : n(u, U);
        } else
          T = {
            lane: U,
            revertLane: A.revertLane,
            gesture: A.gesture,
            action: A.action,
            hasEagerState: A.hasEagerState,
            eagerState: A.eagerState,
            next: null
          }, y === null ? (h = y = T, f = u) : y = y.next = T, oe.lanes |= U, ga |= U;
        A = A.next;
      } while (A !== null && A !== t);
      if (y === null ? f = u : y.next = h, !Ht(u, e.memoizedState) && (tt = !0, C && (n = _i, n !== null)))
        throw n;
      e.memoizedState = u, e.baseState = f, e.baseQueue = y, a.lastRenderedState = u;
    }
    return i === null && (a.lanes = 0), [e.memoizedState, a.dispatch];
  }
  function Wc(e) {
    var t = We(), n = t.queue;
    if (n === null) throw Error(r(311));
    n.lastRenderedReducer = e;
    var a = n.dispatch, i = n.pending, u = t.memoizedState;
    if (i !== null) {
      n.pending = null;
      var f = i = i.next;
      do
        u = e(u, f.action), f = f.next;
      while (f !== i);
      Ht(u, t.memoizedState) || (tt = !0), t.memoizedState = u, t.baseQueue === null && (t.baseState = u), n.lastRenderedState = u;
    }
    return [u, a];
  }
  function xd(e, t, n) {
    var a = oe, i = We(), u = ve;
    if (u) {
      if (n === void 0) throw Error(r(407));
      n = n();
    } else n = t();
    var f = !Ht(
      (qe || i).memoizedState,
      n
    );
    if (f && (i.memoizedState = n, tt = !0), i = i.queue, tr(Od.bind(null, a, i, e), [
      e
    ]), e = i.getSnapshot !== t || f || et !== null && (et.memoizedState.tag & 1) !== 0, Ei(
      e ? 9 : 8,
      { destroy: void 0 },
      Ed.bind(null, a, i, n, t),
      null
    ), e) {
      if (a.flags |= 2048, Ie === null) throw Error(r(349));
      u || (In & 127) !== 0 || Ad(a, t, n);
    }
    return n;
  }
  function Ad(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = oe.updateQueue, t === null ? (t = Bu(), oe.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function Ed(e, t, n, a) {
    t.value = n, t.getSnapshot = a, Md(t) && kd(e);
  }
  function Od(e, t, n) {
    return n(function() {
      Md(t) && kd(e);
    });
  }
  function Md(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !Ht(e, n);
    } catch {
      return !0;
    }
  }
  function kd(e) {
    var t = ja(e, 2);
    t !== null && Ct(t, e, 2);
  }
  function Pc(e) {
    var t = _t();
    if (typeof e == "function") {
      var n = e;
      if (e = n(), Xa) {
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
      lastRenderedReducer: Hn,
      lastRenderedState: e
    }, t;
  }
  function zd(e, t, n, a) {
    return e.baseState = n, Fc(
      e,
      qe,
      typeof a == "function" ? a : Hn
    );
  }
  function My(e, t, n, a, i) {
    if (Xu(e)) throw Error(r(485));
    if (e = t.action, e !== null) {
      var u = {
        payload: i,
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
      $.T !== null ? n(!0) : u.isTransition = !1, a(u), n = t.pending, n === null ? (u.next = t.pending = u, Nd(t, u)) : (u.next = n.next, t.pending = n.next = u);
    }
  }
  function Nd(e, t) {
    var n = t.action, a = t.payload, i = e.state;
    if (t.isTransition) {
      var u = $.T, f = {};
      f.types = u !== null ? u.types : null, $.T = f;
      try {
        var h = n(i, a), y = $.S;
        y !== null && y(f, h), Cd(e, t, h);
      } catch (A) {
        er(e, t, A);
      } finally {
        u !== null && f.types !== null && (u.types = f.types), $.T = u;
      }
    } else
      try {
        u = n(i, a), Cd(e, t, u);
      } catch (A) {
        er(e, t, A);
      }
  }
  function Cd(e, t, n) {
    n !== null && typeof n == "object" && typeof n.then == "function" ? n.then(
      function(a) {
        Rd(e, t, a);
      },
      function(a) {
        return er(e, t, a);
      }
    ) : Rd(e, t, n);
  }
  function Rd(e, t, n) {
    t.status = "fulfilled", t.value = n, Dd(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, Nd(e, n)));
  }
  function er(e, t, n) {
    var a = e.pending;
    if (e.pending = null, a !== null) {
      a = a.next;
      do
        t.status = "rejected", t.reason = n, Dd(t), t = t.next;
      while (t !== a);
    }
    e.action = null;
  }
  function Dd(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function jd(e, t) {
    return t;
  }
  function Ud(e, t) {
    if (ve) {
      var n = Ie.formState;
      if (n !== null) {
        e: {
          var a = oe;
          if (ve) {
            if (He) {
              t: {
                for (var i = He, u = Pt; i.nodeType !== 8; ) {
                  if (!u) {
                    i = null;
                    break t;
                  }
                  if (i = tn(
                    i.nextSibling
                  ), i === null) {
                    i = null;
                    break t;
                  }
                }
                u = i.data, i = u === "F!" || u === "F" ? i : null;
              }
              if (i) {
                He = tn(
                  i.nextSibling
                ), a = i.data === "F!";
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
      lastRenderedReducer: jd,
      lastRenderedState: t
    }, n.queue = a, n = eh.bind(
      null,
      oe,
      a
    ), a.dispatch = n, a = Pc(!1), u = ur.bind(
      null,
      oe,
      !1,
      a.queue
    ), a = _t(), i = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, a.queue = i, n = My.bind(
      null,
      oe,
      i,
      u,
      n
    ), i.dispatch = n, a.memoizedState = e, [t, n, !1];
  }
  function wd(e) {
    var t = We();
    return qd(t, qe, e);
  }
  function qd(e, t, n) {
    if (t = Fc(
      e,
      t,
      jd
    )[0], e = Yu(Hn)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var a = Al(t);
      } catch (f) {
        throw f === Si ? Ru : f;
      }
    else a = t;
    t = We();
    var i = t.queue, u = i.dispatch;
    return n !== t.memoizedState && (oe.flags |= 2048, Ei(
      9,
      { destroy: void 0 },
      ky.bind(null, i, n),
      null
    )), [a, u, e];
  }
  function ky(e, t) {
    e.action = t;
  }
  function Id(e) {
    var t = We(), n = qe;
    if (n !== null)
      return qd(t, n, e);
    We(), t = t.memoizedState, n = We();
    var a = n.queue.dispatch;
    return n.memoizedState = e, [t, a, !1];
  }
  function Ei(e, t, n, a) {
    return e = { tag: e, create: n, deps: a, inst: t, next: null }, t = oe.updateQueue, t === null && (t = Bu(), oe.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (a = n.next, n.next = e, e.next = a, t.lastEffect = e), e;
  }
  function Hd() {
    return We().memoizedState;
  }
  function Vu(e, t, n, a) {
    var i = _t();
    oe.flags |= e, i.memoizedState = Ei(
      1 | t,
      { destroy: void 0 },
      n,
      a === void 0 ? null : a
    );
  }
  function Lu(e, t, n, a) {
    var i = We();
    a = a === void 0 ? null : a;
    var u = i.memoizedState.inst;
    qe !== null && a !== null && Xc(a, qe.memoizedState.deps) ? i.memoizedState = Ei(t, u, n, a) : (oe.flags |= e, i.memoizedState = Ei(
      1 | t,
      u,
      n,
      a
    ));
  }
  function Bd(e, t) {
    Vu(8390656, 8, e, t);
  }
  function tr(e, t) {
    Lu(2048, 8, e, t);
  }
  function zy(e) {
    oe.flags |= 4;
    var t = oe.updateQueue;
    if (t === null)
      t = Bu(), oe.updateQueue = t, t.events = [e];
    else {
      var n = t.events;
      n === null ? t.events = [e] : n.push(e);
    }
  }
  function Zd(e) {
    var t = We().memoizedState;
    return zy({ ref: t, nextImpl: e }), function() {
      if ((Ne & 2) !== 0) throw Error(r(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function Yd(e, t) {
    return Lu(4, 2, e, t);
  }
  function Vd(e, t) {
    return Lu(4, 4, e, t);
  }
  function Ld(e, t) {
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
  function Xd(e, t, n) {
    n = n != null ? n.concat([e]) : null, Lu(4, 4, Ld.bind(null, t, e), n);
  }
  function nr() {
  }
  function Gd(e, t) {
    var n = We();
    t = t === void 0 ? null : t;
    var a = n.memoizedState;
    return t !== null && Xc(t, a[1]) ? a[0] : (n.memoizedState = [e, t], e);
  }
  function Qd(e, t) {
    var n = We();
    t = t === void 0 ? null : t;
    var a = n.memoizedState;
    if (t !== null && Xc(t, a[1]))
      return a[0];
    if (a = e(), Xa) {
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
    return n === void 0 || (In & 1073741824) !== 0 && (Se & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = n, e = am(), oe.lanes |= e, ga |= e, n);
  }
  function Kd(e, t, n, a) {
    return Ht(n, t) ? n : ra.current !== null ? (e = ar(e, n, a), Ht(e, t) || (tt = !0), e) : (In & 106) === 0 || (In & 1073741824) !== 0 && (Se & 261930) === 0 ? (tt = !0, e.memoizedState = n) : (e = am(), oe.lanes |= e, ga |= e, t);
  }
  function Jd(e, t, n, a, i) {
    var u = ie.p;
    ie.p = u !== 0 && 8 > u ? u : 8;
    var f = $.T, h = {};
    h.types = f !== null ? f.types : null, $.T = h, ur(e, !1, t, n);
    try {
      var y = i(), A = $.S;
      if (A !== null && A(h, y), y !== null && typeof y == "object" && typeof y.then == "function") {
        var C = Ay(
          y,
          a
        );
        El(
          e,
          t,
          C,
          Lt(e)
        );
      } else
        El(
          e,
          t,
          a,
          Lt(e)
        );
    } catch (U) {
      El(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: U },
        Lt()
      );
    } finally {
      ie.p = u, f !== null && h.types !== null && (f.types = h.types), $.T = f;
    }
  }
  function Ny() {
  }
  function ir(e, t, n, a) {
    if (e.tag !== 5) throw Error(r(476));
    var i = $d(e).queue;
    Jd(
      e,
      i,
      t,
      un,
      n === null ? Ny : function() {
        return Fd(e), n(a);
      }
    );
  }
  function $d(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: un,
      baseState: un,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Hn,
        lastRenderedState: un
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
        lastRenderedReducer: Hn,
        lastRenderedState: n
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function Fd(e) {
    var t = $d(e);
    t.next === null && (t = e.alternate.memoizedState), El(
      e,
      t.next.queue,
      {},
      Lt()
    );
  }
  function lr() {
    return ft(Li);
  }
  function Wd() {
    return We().memoizedState;
  }
  function Pd() {
    return We().memoizedState;
  }
  function Cy(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var n = Lt();
          e = sa(n);
          var a = ca(t, e, n);
          a !== null && (Ct(a, t, n), bl(a, t, n)), t = { cache: Dc() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function Ry(e, t, n) {
    var a = Lt();
    n = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Xu(e) ? th(t, n) : (n = Ac(e, t, n, a), n !== null && (Ct(n, e, a), nh(n, t, a)));
  }
  function eh(e, t, n) {
    var a = Lt();
    El(e, t, n, a);
  }
  function El(e, t, n, a) {
    var i = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (Xu(e)) th(t, i);
    else {
      var u = e.alternate;
      if (e.lanes === 0 && (u === null || u.lanes === 0) && (u = t.lastRenderedReducer, u !== null))
        try {
          var f = t.lastRenderedState, h = u(f, n);
          if (i.hasEagerState = !0, i.eagerState = h, Ht(h, f))
            return Tu(e, t, i, 0), Ie === null && Su(), !1;
        } catch {
        }
      if (n = Ac(e, t, i, a), n !== null)
        return Ct(n, e, a), nh(n, t, a), !0;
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
    }, Xu(e)) {
      if (t) throw Error(r(479));
    } else
      t = Ac(
        e,
        n,
        a,
        2
      ), t !== null && Ct(t, e, 2);
  }
  function Xu(e) {
    var t = e.alternate;
    return e === oe || t !== null && t === oe;
  }
  function th(e, t) {
    xi = Iu = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function nh(e, t, n) {
    if ((n & 4194048) !== 0) {
      var a = t.lanes;
      a &= e.pendingLanes, n |= a, t.lanes = n, nf(e, n);
    }
  }
  var Gu = {
    readContext: ft,
    use: Zu,
    useCallback: Je,
    useContext: Je,
    useEffect: Je,
    useImperativeHandle: Je,
    useLayoutEffect: Je,
    useInsertionEffect: Je,
    useMemo: Je,
    useReducer: Je,
    useRef: Je,
    useState: Je,
    useDebugValue: Je,
    useDeferredValue: Je,
    useTransition: Je,
    useSyncExternalStore: Je,
    useId: Je,
    useHostTransitionStatus: Je,
    useFormState: Je,
    useActionState: Je,
    useOptimistic: Je,
    useMemoCache: Je,
    useCacheRefresh: Je,
    useEffectEvent: Je
  }, ah = {
    readContext: ft,
    use: Zu,
    useCallback: function(e, t) {
      return _t().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: ft,
    useEffect: Bd,
    useImperativeHandle: function(e, t, n) {
      n = n != null ? n.concat([e]) : null, Vu(
        4194308,
        4,
        Ld.bind(null, t, e),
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
      if (Xa) {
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
        var i = n(t);
        if (Xa) {
          Wn(!0);
          try {
            n(t);
          } finally {
            Wn(!1);
          }
        }
      } else i = t;
      return a.memoizedState = a.baseState = i, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: i
      }, a.queue = e, e = e.dispatch = Ry.bind(
        null,
        oe,
        e
      ), [a.memoizedState, e];
    },
    useRef: function(e) {
      var t = _t();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = Pc(e);
      var t = e.queue, n = eh.bind(null, oe, t);
      return t.dispatch = n, [e.memoizedState, n];
    },
    useDebugValue: nr,
    useDeferredValue: function(e, t) {
      var n = _t();
      return ar(n, e, t);
    },
    useTransition: function() {
      var e = Pc(!1);
      return e = Jd.bind(
        null,
        oe,
        e.queue,
        !0,
        !1
      ), _t().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, n) {
      var a = oe, i = _t();
      if (ve) {
        if (n === void 0)
          throw Error(r(407));
        n = n();
      } else {
        if (n = t(), Ie === null)
          throw Error(r(349));
        (Se & 127) !== 0 || Ad(a, t, n);
      }
      i.memoizedState = n;
      var u = { value: n, getSnapshot: t };
      return i.queue = u, Bd(Od.bind(null, a, u, e), [
        e
      ]), a.flags |= 2048, Ei(
        9,
        { destroy: void 0 },
        Ed.bind(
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
      var e = _t(), t = Ie.identifierPrefix;
      if (ve) {
        var n = pn, a = yn;
        n = (a & ~(1 << 32 - qt(a) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = Hu++, 0 < n && (t += "H" + n.toString(32)), t += "_";
      } else
        n = Ey++, t = "_" + t + "r_" + n.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: lr,
    useFormState: Ud,
    useActionState: Ud,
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
        oe,
        !0,
        n
      ), n.dispatch = t, [e, t];
    },
    useMemoCache: $c,
    useCacheRefresh: function() {
      return _t().memoizedState = Cy.bind(
        null,
        oe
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
  }, ih = {
    readContext: ft,
    use: Zu,
    useCallback: Gd,
    useContext: ft,
    useEffect: tr,
    useImperativeHandle: Xd,
    useInsertionEffect: Yd,
    useLayoutEffect: Vd,
    useMemo: Qd,
    useReducer: Yu,
    useRef: Hd,
    useState: function() {
      return Yu(Hn);
    },
    useDebugValue: nr,
    useDeferredValue: function(e, t) {
      var n = We();
      return Kd(
        n,
        qe.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Yu(Hn)[0], t = We().memoizedState;
      return [
        typeof e == "boolean" ? e : Al(e),
        t
      ];
    },
    useSyncExternalStore: xd,
    useId: Wd,
    useHostTransitionStatus: lr,
    useFormState: wd,
    useActionState: wd,
    useOptimistic: function(e, t) {
      var n = We();
      return zd(n, qe, e, t);
    },
    useMemoCache: $c,
    useCacheRefresh: Pd,
    useEffectEvent: Zd
  }, Dy = {
    readContext: ft,
    use: Zu,
    useCallback: Gd,
    useContext: ft,
    useEffect: tr,
    useImperativeHandle: Xd,
    useInsertionEffect: Yd,
    useLayoutEffect: Vd,
    useMemo: Qd,
    useReducer: Wc,
    useRef: Hd,
    useState: function() {
      return Wc(Hn);
    },
    useDebugValue: nr,
    useDeferredValue: function(e, t) {
      var n = We();
      return qe === null ? ar(n, e, t) : Kd(
        n,
        qe.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Wc(Hn)[0], t = We().memoizedState;
      return [
        typeof e == "boolean" ? e : Al(e),
        t
      ];
    },
    useSyncExternalStore: xd,
    useId: Wd,
    useHostTransitionStatus: lr,
    useFormState: Id,
    useActionState: Id,
    useOptimistic: function(e, t) {
      var n = We();
      return qe !== null ? zd(n, qe, e, t) : (n.baseState = e, [e, n.queue.dispatch]);
    },
    useMemoCache: $c,
    useCacheRefresh: Pd,
    useEffectEvent: Zd
  };
  function sr(e, t, n, a) {
    t = e.memoizedState, n = n(a, t), n = n == null ? t : ne({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var cr = {
    enqueueSetState: function(e, t, n) {
      e = e._reactInternals;
      var a = Lt(), i = sa(a);
      i.payload = t, n != null && (i.callback = n), t = ca(e, i, a), t !== null && (Ct(t, e, a), bl(t, e, a));
    },
    enqueueReplaceState: function(e, t, n) {
      e = e._reactInternals;
      var a = Lt(), i = sa(a);
      i.tag = 1, i.payload = t, n != null && (i.callback = n), t = ca(e, i, a), t !== null && (Ct(t, e, a), bl(t, e, a));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var n = Lt(), a = sa(n);
      a.tag = 2, t != null && (a.callback = t), t = ca(e, a, n), t !== null && (Ct(t, e, n), bl(t, e, n));
    }
  };
  function lh(e, t, n, a, i, u, f) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(a, u, f) : t.prototype && t.prototype.isPureReactComponent ? !fl(n, a) || !fl(i, u) : !0;
  }
  function uh(e, t, n, a) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, a), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, a), t.state !== e && cr.enqueueReplaceState(t, t.state, null);
  }
  function Ga(e, t) {
    var n = t;
    if ("ref" in t) {
      n = {};
      for (var a in t)
        a !== "ref" && (n[a] = t[a]);
    }
    if (e = e.defaultProps) {
      n === t && (n = ne({}, n));
      for (var i in e)
        n[i] === void 0 && (n[i] = e[i]);
    }
    return n;
  }
  function sh(e) {
    _u(e);
  }
  function ch(e) {
    console.error(e);
  }
  function rh(e) {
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
  function oh(e, t, n) {
    try {
      var a = e.onCaughtError;
      a(n.value, {
        componentStack: n.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (i) {
      setTimeout(function() {
        throw i;
      });
    }
  }
  function rr(e, t, n) {
    return n = sa(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
      Qu(e, t);
    }, n;
  }
  function fh(e) {
    return e = sa(e), e.tag = 3, e;
  }
  function dh(e, t, n, a) {
    var i = n.type.getDerivedStateFromError;
    if (typeof i == "function") {
      var u = a.value;
      e.payload = function() {
        return i(u);
      }, e.callback = function() {
        oh(t, n, a);
      };
    }
    var f = n.stateNode;
    f !== null && typeof f.componentDidCatch == "function" && (e.callback = function() {
      oh(t, n, a), typeof i != "function" && (va === null ? va = /* @__PURE__ */ new Set([this]) : va.add(this));
      var h = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: h !== null ? h : ""
      });
    });
  }
  function jy(e, t, n, a, i) {
    if (n.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (t = n.alternate, t !== null && Ia(
        t,
        n,
        i,
        !0
      ), n = dt.current, n !== null) {
        switch (n.tag) {
          case 31:
          case 13:
          case 19:
            return pt === null ? ms() : n.alternate === null && $e === 0 && ($e = 3), n.flags &= -257, n.flags |= 65536, n.lanes = i, a === Du ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = /* @__PURE__ */ new Set([a]) : t.add(a), Qr(e, a, i)), !1;
          case 22:
            return n.flags |= 65536, a === Du ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = /* @__PURE__ */ new Set([a]) : n.add(a)), Qr(e, a, i)), !1;
        }
        throw Error(r(435, n.tag));
      }
      return Qr(e, a, i), ms(), !1;
    }
    if (ve)
      return t = dt.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = i, a !== zc && (e = Error(r(422), { cause: a }), ml($t(e, n)))) : (a !== zc && (t = Error(r(423), {
        cause: a
      }), ml(
        $t(t, n)
      )), e = e.current.alternate, e.flags |= 65536, i &= -i, e.lanes |= i, a = $t(a, n), i = rr(
        e.stateNode,
        a,
        i
      ), Hc(e, i), $e !== 4 && ($e = 2)), !1;
    var u = Error(r(520), { cause: a });
    if (u = $t(u, n), Dl === null ? Dl = [u] : Dl.push(u), $e !== 4 && ($e = 2), t === null) return !0;
    a = $t(a, n), n = t;
    do {
      switch (n.tag) {
        case 3:
          return n.flags |= 65536, e = i & -i, n.lanes |= e, e = rr(n.stateNode, a, e), Hc(n, e), !1;
        case 1:
          if (t = n.type, u = n.stateNode, (n.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || u !== null && typeof u.componentDidCatch == "function" && (va === null || !va.has(u))))
            return n.flags |= 65536, i &= -i, n.lanes |= i, i = fh(i), dh(
              i,
              e,
              n,
              a
            ), Hc(n, i), !1;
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
  function lt(e, t, n, a) {
    t.child = e === null ? vd(t, null, n, a) : La(
      t,
      e.child,
      n,
      a
    );
  }
  function hh(e, t, n, a, i) {
    n = n.render;
    var u = t.ref;
    if ("ref" in a) {
      var f = {};
      for (var h in a)
        h !== "ref" && (f[h] = a[h]);
    } else f = a;
    return Ha(t), a = Gc(
      e,
      t,
      n,
      f,
      u,
      i
    ), h = Qc(), e !== null && !tt ? (Kc(e, t, i), Bn(e, t, i)) : (ve && h && Ou(t), t.flags |= 1, lt(e, t, a, i), t.child);
  }
  function mh(e, t, n, a, i) {
    if (e === null) {
      var u = n.type;
      return typeof u == "function" && !Ec(u) && u.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = u, gh(
        e,
        t,
        u,
        a,
        i
      )) : (e = Au(
        n.type,
        null,
        a,
        t,
        t.mode,
        i
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (u = e.child, !pr(e, i)) {
      var f = u.memoizedProps;
      if (n = n.compare, n = n !== null ? n : fl, n(f, a) && e.ref === t.ref)
        return Bn(e, t, i);
    }
    return t.flags |= 1, e = jn(u, a), e.ref = t.ref, e.return = t, t.child = e;
  }
  function gh(e, t, n, a, i) {
    if (e !== null) {
      var u = e.memoizedProps;
      if (fl(u, a) && e.ref === t.ref)
        if (tt = !1, t.pendingProps = a = u, pr(e, i))
          (e.flags & 131072) !== 0 && (tt = !0);
        else
          return t.lanes = e.lanes, Bn(e, t, i);
    }
    return fr(
      e,
      t,
      n,
      a,
      i
    );
  }
  function vh(e, t, n, a) {
    var i = a.children, u = e !== null ? e.memoizedState : null;
    if (e === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), a.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (u = u !== null ? u.baseLanes | n : n, e !== null) {
          for (a = t.child = e.child, i = 0; a !== null; )
            i = i | a.lanes | a.childLanes, a = a.sibling;
          a = i & ~u;
        } else a = 0, t.child = null;
        return yh(
          e,
          t,
          u,
          n,
          a
        );
      }
      if ((n & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && Cu(
          t,
          u !== null ? u.cachePool : null
        ), u !== null ? bd(t, u) : Zc(), _d(t);
      else
        return a = t.lanes = 536870912, yh(
          e,
          t,
          u !== null ? u.baseLanes | n : n,
          n,
          a
        );
    } else
      u !== null ? (Cu(t, u.cachePool), bd(t, u), fa(), t.memoizedState = null) : (e !== null && Cu(t, null), Zc(), fa());
    return lt(e, t, i, n), t.child;
  }
  function Ol(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function yh(e, t, n, a, i) {
    var u = Uc();
    return u = u === null ? null : { parent: Pe._currentValue, pool: u }, t.memoizedState = {
      baseLanes: n,
      cachePool: u
    }, e !== null && Cu(t, null), Zc(), _d(t), e !== null && Ia(e, t, a, !0), t.childLanes = i, null;
  }
  function Ku(e, t) {
    return t = Ju(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function ph(e, t, n) {
    return La(t, e.child, null, n), e = Ku(t, t.pendingProps), e.flags |= 2, Bt(t), t.memoizedState = null, e;
  }
  function Uy(e, t, n) {
    var a = t.pendingProps, i = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (ve) {
        if (a.mode === "hidden")
          return e = Ku(t, a), t.lanes = 536870912, e.memoizedState = { baseLanes: 0, cachePool: null }, Ol(null, e);
        if (Vc(t), (e = He) ? (e = Lm(
          e,
          Pt
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: ta !== null ? { id: yn, overflow: pn } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = td(e), n.return = t, t.child = n, st = t, He = null)) : e = null, e === null) throw aa(t);
        return t.lanes = 536870912, null;
      }
      return Ku(t, a);
    }
    var u = e.memoizedState;
    if (u !== null) {
      var f = u.dehydrated;
      if (Vc(t), i)
        if (t.flags & 256)
          t.flags &= -257, t = ph(
            e,
            t,
            n
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(r(558));
      else if (tt || Ia(e, t, n, !1), i = (n & e.childLanes) !== 0, tt || i) {
        if (ra.current === null) {
          if (a = Ie, a !== null && (f = af(a, n), f !== 0 && f !== u.retryLane))
            throw u.retryLane = f, ja(e, f), Ct(a, e, f), or;
          ms();
        }
        t = ph(
          e,
          t,
          n
        );
      } else
        e = u.treeContext, He = tn(f.nextSibling), st = t, ve = !0, na = null, Pt = !1, e !== null && id(t, e), t = Ku(t, a), t.flags |= 134221824;
      return t;
    }
    return e = jn(e.child, {
      mode: a.mode,
      children: a.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function Oi(e, t) {
    var n = t.ref;
    if (n === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof n != "function" && typeof n != "object")
        throw Error(r(284));
      (e === null || e.ref !== n) && (t.flags |= 4194816);
    }
  }
  function fr(e, t, n, a, i) {
    return Ha(t), n = Gc(
      e,
      t,
      n,
      a,
      void 0,
      i
    ), a = Qc(), e !== null && !tt ? (Kc(e, t, i), Bn(e, t, i)) : (ve && a && Ou(t), t.flags |= 1, lt(e, t, n, i), t.child);
  }
  function bh(e, t, n, a, i, u) {
    return Ha(t), t.updateQueue = null, n = Td(
      t,
      a,
      n,
      i
    ), Sd(e), a = Qc(), e !== null && !tt ? (Kc(e, t, u), Bn(e, t, u)) : (ve && a && Ou(t), t.flags |= 1, lt(e, t, n, u), t.child);
  }
  function _h(e, t, n, a, i) {
    if (Ha(t), t.stateNode === null) {
      var u = vi, f = n.contextType;
      typeof f == "object" && f !== null && (u = ft(f)), u = new n(a, u), t.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, u.updater = cr, t.stateNode = u, u._reactInternals = t, u = t.stateNode, u.props = a, u.state = t.memoizedState, u.refs = {}, qc(t), f = n.contextType, u.context = typeof f == "object" && f !== null ? ft(f) : vi, u.state = t.memoizedState, f = n.getDerivedStateFromProps, typeof f == "function" && (sr(
        t,
        n,
        f,
        a
      ), u.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (f = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), f !== u.state && cr.enqueueReplaceState(u, u.state, null), Sl(t, a, u, i), _l(), u.state = t.memoizedState), typeof u.componentDidMount == "function" && (t.flags |= 4194308), a = !0;
    } else if (e === null) {
      u = t.stateNode;
      var h = t.memoizedProps, y = Ga(n, h);
      u.props = y;
      var A = u.context, C = n.contextType;
      f = vi, typeof C == "object" && C !== null && (f = ft(C));
      var U = n.getDerivedStateFromProps;
      C = typeof U == "function" || typeof u.getSnapshotBeforeUpdate == "function", h = t.pendingProps !== h, C || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (h || A !== f) && uh(
        t,
        u,
        a,
        f
      ), ua = !1;
      var T = t.memoizedState;
      u.state = T, Sl(t, a, u, i), _l(), A = t.memoizedState, h || T !== A || ua ? (typeof U == "function" && (sr(
        t,
        n,
        U,
        a
      ), A = t.memoizedState), (y = ua || lh(
        t,
        n,
        y,
        a,
        T,
        A,
        f
      )) ? (C || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = a, t.memoizedState = A), u.props = a, u.state = A, u.context = f, a = y) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), a = !1);
    } else {
      u = t.stateNode, Ic(e, t), f = t.memoizedProps, C = Ga(n, f), u.props = C, U = t.pendingProps, T = u.context, A = n.contextType, y = vi, typeof A == "object" && A !== null && (y = ft(A)), h = n.getDerivedStateFromProps, (A = typeof h == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (f !== U || T !== y) && uh(
        t,
        u,
        a,
        y
      ), ua = !1, T = t.memoizedState, u.state = T, Sl(t, a, u, i), _l();
      var N = t.memoizedState;
      f !== U || T !== N || ua || e !== null && e.dependencies !== null && zu(e.dependencies) ? (typeof h == "function" && (sr(
        t,
        n,
        h,
        a
      ), N = t.memoizedState), (C = ua || lh(
        t,
        n,
        C,
        a,
        T,
        N,
        y
      ) || e !== null && e.dependencies !== null && zu(e.dependencies)) ? (A || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(a, N, y), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(
        a,
        N,
        y
      )), typeof u.componentDidUpdate == "function" && (t.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || f === e.memoizedProps && T === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || f === e.memoizedProps && T === e.memoizedState || (t.flags |= 1024), t.memoizedProps = a, t.memoizedState = N), u.props = a, u.state = N, u.context = y, a = C) : (typeof u.componentDidUpdate != "function" || f === e.memoizedProps && T === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || f === e.memoizedProps && T === e.memoizedState || (t.flags |= 1024), a = !1);
    }
    return u = a, Oi(e, t), a = (t.flags & 128) !== 0, u || a ? (u = t.stateNode, n = a && typeof n.getDerivedStateFromError != "function" ? null : u.render(), t.flags |= 1, e !== null && a ? (t.child = La(
      t,
      e.child,
      null,
      i
    ), t.child = La(
      t,
      null,
      n,
      i
    )) : lt(e, t, n, i), t.memoizedState = u.state, e = t.child) : e = Bn(
      e,
      t,
      i
    ), e;
  }
  function Sh(e, t, n, a) {
    return wa(), t.flags |= 256, lt(e, t, n, a), t.child;
  }
  var dr = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function hr(e) {
    return { baseLanes: e, cachePool: od() };
  }
  function mr(e, t, n) {
    return e = e !== null ? e.childLanes & ~n : 0, t && (e |= Vt), e;
  }
  function Th(e, t, n) {
    var a = t.pendingProps, i = !1, u = (t.flags & 128) !== 0, f;
    if ((f = u) || (f = e !== null && e.memoizedState === null ? !1 : (ht.current & 2) !== 0), f && (i = !0, t.flags &= -129), f = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (ve) {
        if (i ? oa(t) : fa(), (e = He) ? (e = Lm(
          e,
          Pt
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: ta !== null ? { id: yn, overflow: pn } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = td(e), n.return = t, t.child = n, st = t, He = null)) : e = null, e === null) throw aa(t);
        return mo(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return u = a.children, a = a.fallback, i ? (fa(), i = t.mode, u = Ju(
        { mode: "hidden", children: u },
        i
      ), a = Ua(
        a,
        i,
        n,
        null
      ), u.return = t, a.return = t, u.sibling = a, t.child = u, a = t.child, a.memoizedState = hr(n), a.childLanes = mr(
        e,
        f,
        n
      ), t.memoizedState = dr, Ol(null, a)) : (oa(t), gr(t, u));
    }
    var h = e.memoizedState;
    if (h !== null) {
      var y = h.dehydrated;
      if (y !== null)
        return wy(
          e,
          t,
          u,
          f,
          a,
          y,
          h,
          n
        );
    }
    return i ? (fa(), i = a.fallback, u = t.mode, h = e.child, y = h.sibling, a = jn(h, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = h.subtreeFlags & 1206910976, y !== null ? i = jn(y, i) : (i = Ua(
      i,
      u,
      n,
      null
    ), i.flags |= 2), i.return = t, a.return = t, a.sibling = i, t.child = a, Ol(null, a), a = t.child, i = e.child.memoizedState, i === null ? i = hr(n) : (u = i.cachePool, u !== null ? (h = Pe._currentValue, u = u.parent !== h ? { parent: h, pool: h } : u) : u = od(), i = {
      baseLanes: i.baseLanes | n,
      cachePool: u
    }), a.memoizedState = i, a.childLanes = mr(
      e,
      f,
      n
    ), t.memoizedState = dr, Ol(e.child, a)) : (oa(t), n = e.child, e = n.sibling, n = jn(n, {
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
  function wy(e, t, n, a, i, u, f, h) {
    if (n)
      return t.flags & 256 ? (oa(t), t.flags &= -257, $u(
        e,
        t,
        h
      )) : t.memoizedState !== null ? (fa(), t.child = e.child, t.flags |= 128, null) : (fa(), u = i.fallback, f = t.mode, i = Ju(
        { mode: "visible", children: i.children },
        f
      ), u = Ua(
        u,
        f,
        h,
        null
      ), u.flags |= 2, i.return = t, u.return = t, i.sibling = u, t.child = i, La(t, e.child, null, h), i = t.child, i.memoizedState = hr(h), i.childLanes = mr(
        e,
        a,
        h
      ), t.memoizedState = dr, Ol(null, i));
    if (oa(t), mo(u)) {
      if (a = u.nextSibling && u.nextSibling.dataset, a) var y = a.dgst;
      return a = y, a !== "" && (i = Error(r(419)), i.stack = "", i.digest = a, ml({ value: i, source: null, stack: null })), $u(
        e,
        t,
        h
      );
    }
    if (tt || Ia(e, t, h, !1), a = (h & e.childLanes) !== 0, tt || a) {
      if (ra.current !== null)
        return $u(
          e,
          t,
          h
        );
      if (a = Ie, a !== null && (i = af(
        a,
        h
      ), i !== 0 && i !== f.retryLane))
        throw f.retryLane = i, ja(e, i), Ct(a, e, i), or;
      return ho(u) || ms(), $u(
        e,
        t,
        h
      );
    }
    return ho(u) ? (t.flags |= 192, t.child = e.child, null) : (e = f.treeContext, He = tn(u.nextSibling), st = t, ve = !0, na = null, Pt = !1, e !== null && id(t, e), t = gr(
      t,
      i.children
    ), t.flags |= 134221824, t);
  }
  function xh(e, t, n) {
    e.lanes |= t;
    var a = e.alternate;
    a !== null && (a.lanes |= t), ku(e.return, t, n);
  }
  function Ah(e) {
    for (var t = null; e !== null; ) {
      var n = e.alternate;
      n !== null && qu(n) === null && (t = e), e = e.sibling;
    }
    return t;
  }
  function Fu(e, t, n, a, i, u) {
    var f = e.memoizedState;
    f === null ? e.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: n,
      tailMode: i,
      treeForkCount: u
    } : (f.isBackwards = t, f.rendering = null, f.renderingStartTime = 0, f.last = a, f.tail = n, f.tailMode = i, f.treeForkCount = u);
  }
  function vr(e) {
    var t = e.child;
    for (e.child = null; t !== null; ) {
      var n = t.sibling;
      t.sibling = e.child, e.child = t, t = n;
    }
  }
  function yr(e, t, n) {
    var a = t.pendingProps, i = a.revealOrder, u = a.tail;
    a = a.children;
    var f = ht.current;
    if (t.flags & 128)
      return Tl(t, f), null;
    var h = (f & 2) !== 0;
    if (h ? (f = f & 1 | 2, t.flags |= 128) : f &= 1, Tl(t, f), i === "backwards" && e !== null ? (vr(e), lt(e, t, a, n), vr(e)) : lt(e, t, a, n), a = ve ? hl : 0, !h && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && xh(e, n, t);
        else if (e.tag === 19)
          xh(e, n, t);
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
    switch (i) {
      case "backwards":
        n = Ah(t.child), n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null, vr(t)), Fu(
          t,
          !0,
          i,
          null,
          u,
          a
        );
        break;
      case "unstable_legacy-backwards":
        for (n = null, i = t.child, t.child = null; i !== null; ) {
          if (e = i.alternate, e !== null && qu(e) === null) {
            t.child = i;
            break;
          }
          e = i.sibling, i.sibling = n, n = i, i = e;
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
        n = Ah(t.child), n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), Fu(
          t,
          !1,
          i,
          n,
          u,
          a
        );
    }
    return t.child;
  }
  function Eh(e, t, n) {
    var a = t.pendingProps;
    return ia(t, t.type, a.value), lt(e, t, a.children, n), t.child;
  }
  function Bn(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), ga |= t.lanes, (n & t.childLanes) === 0)
      if (e !== null) {
        if (Ia(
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
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && zu(e)));
  }
  function qy(e, t, n) {
    switch (t.tag) {
      case 3:
        ka(t, t.stateNode.containerInfo), ia(t, Pe, e.memoizedState.cache), wa();
        break;
      case 27:
      case 5:
        Xs(t);
        break;
      case 4:
        ka(t, t.stateNode.containerInfo);
        break;
      case 10:
        ia(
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
          a = Ia(
            e,
            t,
            n,
            !1
          );
          var i = t.child.childLanes;
          return a || (n & i) !== 0 ? Th(e, t, n) : (oa(t), e = Bn(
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
        if (i = (e.flags & 128) !== 0, a = (n & t.childLanes) !== 0, a || (Ia(
          e,
          t,
          n,
          !1
        ), a = (n & t.childLanes) !== 0), i) {
          if (a)
            return yr(
              e,
              t,
              n
            );
          t.flags |= 128;
        }
        if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), Tl(t, ht.current), a) break;
        return null;
      case 22:
        return t.lanes = 0, vh(
          e,
          t,
          n,
          t.pendingProps
        );
      case 24:
        ia(t, Pe, e.memoizedState.cache);
    }
    return Bn(e, t, n);
  }
  function Oh(e, t, n) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        tt = !0;
      else {
        if (!pr(e, n) && (t.flags & 128) === 0)
          return tt = !1, qy(
            e,
            t,
            n
          );
        tt = (e.flags & 131072) !== 0;
      }
    else
      tt = !1, ve && (t.flags & 1048576) !== 0 && ad(t, hl, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var a = t.pendingProps;
          if (e = Ya(t.elementType), t.type = e, typeof e == "function")
            Ec(e) ? (a = Ga(e, a), t.tag = 1, t = _h(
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
              var i = e.$$typeof;
              if (i === O) {
                t.tag = 11, t = hh(
                  null,
                  t,
                  e,
                  a,
                  n
                );
                break e;
              } else if (i === ge) {
                t.tag = 14, t = mh(
                  null,
                  t,
                  e,
                  a,
                  n
                );
                break e;
              } else if (i === Ce) {
                t.tag = 10, t.type = e, t = Eh(
                  null,
                  t,
                  n
                );
                break e;
              }
            }
            throw t = _e(e) || e, Error(r(306, t, ""));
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
        return a = t.type, i = Ga(
          a,
          t.pendingProps
        ), _h(
          e,
          t,
          a,
          i,
          n
        );
      case 3:
        e: {
          if (ka(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(r(387));
          a = t.pendingProps;
          var u = t.memoizedState;
          i = u.element, Ic(e, t), Sl(t, a, null, n);
          var f = t.memoizedState;
          if (a = f.cache, ia(t, Pe, a), a !== u.cache && Rc(
            t,
            [Pe],
            n,
            !0
          ), _l(), a = f.element, u.isDehydrated)
            if (u = {
              element: a,
              isDehydrated: !1,
              cache: f.cache
            }, t.updateQueue.baseState = u, t.memoizedState = u, t.flags & 256) {
              t = Sh(
                e,
                t,
                a,
                n
              );
              break e;
            } else if (a !== i) {
              i = $t(
                Error(r(424)),
                t
              ), ml(i), t = Sh(
                e,
                t,
                a,
                n
              );
              break e;
            } else
              for (e = t.stateNode.containerInfo, e.nodeType === 9 ? e = e.body : e = e.nodeName === "HTML" ? e.ownerDocument.body : e, He = tn(e.firstChild), st = t, ve = !0, na = null, Pt = !0, n = vd(
                t,
                null,
                a,
                n
              ), t.child = n; n; )
                n.flags = n.flags & -3 | 134221824, n = n.sibling;
          else {
            if (wa(), a === i) {
              t = Bn(
                e,
                t,
                n
              );
              break e;
            }
            lt(e, t, a, n);
          }
          t = t.child;
        }
        return t;
      case 26:
        return Oi(e, t), e === null ? (n = Fm(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = n : ve || (t.stateNode = Nm(
          t.type,
          t.pendingProps,
          cn.current,
          t
        )) : t.memoizedState = Fm(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return Xs(t), e === null && ve && (a = t.stateNode = Qm(
          t.type,
          t.pendingProps,
          cn.current
        ), st = t, Pt = !0, i = He, ba(t.type) ? (go = i, He = tn(a.firstChild)) : He = i), lt(
          e,
          t,
          t.pendingProps.children,
          n
        ), Oi(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && ve && ((i = a = He) && (a = C0(
          a,
          t.type,
          t.pendingProps,
          Pt
        ), a !== null ? (t.stateNode = a, st = t, He = tn(a.firstChild), Pt = !1, i = !0) : i = !1), i || aa(t)), Xs(t), i = t.type, u = t.pendingProps, f = e !== null ? e.memoizedProps : null, a = u.children, lo(i, u) ? a = null : f !== null && lo(i, f) && (t.flags |= 32), t.memoizedState !== null && (i = Gc(
          e,
          t,
          Oy,
          null,
          null,
          n
        ), Li._currentValue = i), Oi(e, t), lt(e, t, a, n), t.child;
      case 6:
        return e === null && ve && ((e = n = He) && (n = R0(
          n,
          t.pendingProps,
          Pt
        ), n !== null ? (t.stateNode = n, st = t, He = null, e = !0) : e = !1), e || aa(t)), null;
      case 13:
        return Th(e, t, n);
      case 4:
        return ka(
          t,
          t.stateNode.containerInfo
        ), a = t.pendingProps, e === null ? t.child = La(
          t,
          null,
          a,
          n
        ) : lt(e, t, a, n), t.child;
      case 11:
        return hh(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 7:
        return a = t.pendingProps, Oi(e, t), lt(e, t, a, n), t.child;
      case 8:
        return lt(
          e,
          t,
          t.pendingProps.children,
          n
        ), t.child;
      case 12:
        return lt(
          e,
          t,
          t.pendingProps.children,
          n
        ), t.child;
      case 10:
        return Eh(e, t, n);
      case 9:
        return i = t.type._context, a = t.pendingProps.children, Ha(t), i = ft(i), a = a(i), t.flags |= 1, lt(e, t, a, n), t.child;
      case 14:
        return mh(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 15:
        return gh(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 19:
        return yr(e, t, n);
      case 31:
        return Uy(e, t, n);
      case 22:
        return vh(
          e,
          t,
          n,
          t.pendingProps
        );
      case 24:
        return Ha(t), a = ft(Pe), e === null ? (i = Uc(), i === null && (i = Ie, u = Dc(), i.pooledCache = u, u.refCount++, u !== null && (i.pooledCacheLanes |= n), i = u), t.memoizedState = { parent: a, cache: i }, qc(t), ia(t, Pe, i)) : ((e.lanes & n) !== 0 && (Ic(e, t), Sl(t, null, null, n), _l()), i = e.memoizedState, u = t.memoizedState, i.parent !== a ? (i = { parent: a, cache: a }, t.memoizedState = i, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = i), ia(t, Pe, a)) : (a = u.cache, ia(t, Pe, a), a !== i.cache && Rc(
          t,
          [Pe],
          n,
          !0
        ))), lt(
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
        }), a = t.pendingProps, a.name != null && a.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : ve && Ou(t), e !== null && e.memoizedProps.name !== a.name ? t.flags |= 4194816 : Oi(e, t), lt(e, t, a.children, n), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(r(156, t.tag));
  }
  function Zn(e) {
    e.flags |= 4;
  }
  function br(e, t, n, a, i) {
    var u;
    if ((u = (e.mode & 32) !== 0) && (u = n === null ? tg(t, a) : tg(t, a) && (a.src !== n.src || a.srcSet !== n.srcSet)), u) {
      if (e.flags |= 16777216, (i & 335544128) === i)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (sm()) e.flags |= 8192;
        else
          throw Va = Du, wc;
    } else e.flags &= -16777217;
  }
  function Mh(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !ng(t))
      if (sm()) e.flags |= 8192;
      else
        throw Va = Du, wc;
  }
  function Wu(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? ef() : 536870912, e.lanes |= t, Ci |= t);
  }
  function Ml(e, t) {
    if (!ve)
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
  function Be(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, n = 0, a = 0;
    if (t)
      for (var i = e.child; i !== null; )
        n |= i.lanes | i.childLanes, a |= i.subtreeFlags & 1206910976, a |= i.flags & 1206910976, i.return = e, i = i.sibling;
    else
      for (i = e.child; i !== null; )
        n |= i.lanes | i.childLanes, a |= i.subtreeFlags, a |= i.flags, i.return = e, i = i.sibling;
    return e.subtreeFlags |= a, e.childLanes = n, t;
  }
  function Iy(e, t, n) {
    var a = t.pendingProps;
    switch (kc(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Be(t), null;
      case 1:
        return Be(t), null;
      case 3:
        return n = t.stateNode, a = null, e !== null && (a = e.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), qn(Pe), ai(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (bi(t) ? Zn(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Nc())), Be(t), null;
      case 26:
        var i = t.type, u = t.memoizedState;
        return e === null ? (Zn(t), u !== null ? (Be(t), Mh(t, u)) : (Be(t), br(
          t,
          i,
          null,
          a,
          n
        ))) : u ? u !== e.memoizedState ? (Zn(t), Be(t), Mh(t, u)) : (Be(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== a && Zn(t), Be(t), br(
          t,
          i,
          e,
          a,
          n
        )), null;
      case 27:
        if (au(t), n = cn.current, i = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && Zn(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(r(166));
            return Be(t), t.subtreeFlags &= -33554433, null;
          }
          e = yt.current, bi(t) ? ld(t) : (e = Qm(i, a, n), t.stateNode = e, Zn(t));
        }
        return Be(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (au(t), i = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && Zn(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(r(166));
            return Be(t), t.subtreeFlags &= -33554433, null;
          }
          if (u = yt.current, bi(t))
            ld(t);
          else {
            var f = Il(
              cn.current
            );
            switch (u) {
              case 1:
                u = f.createElementNS(
                  "http://www.w3.org/2000/svg",
                  i
                );
                break;
              case 2:
                u = f.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  i
                );
                break;
              default:
                switch (i) {
                  case "svg":
                    u = f.createElementNS(
                      "http://www.w3.org/2000/svg",
                      i
                    );
                    break;
                  case "math":
                    u = f.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      i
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
                    u = typeof a.is == "string" ? f.createElement(i, { is: a.is }) : f.createElement(i);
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
            e: switch (gt(u, i, a), i) {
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
        return Be(t), t.subtreeFlags &= -33554433, br(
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
          if (e = cn.current, bi(t)) {
            if (e = t.stateNode, n = t.memoizedProps, a = null, i = st, i !== null)
              switch (i.tag) {
                case 27:
                case 5:
                  a = i.memoizedProps;
              }
            e[ot] = t, e = !!(e.nodeValue === n || a !== null && a.suppressHydrationWarning === !0 || Om(e.nodeValue, n)), e || aa(t, !0);
          } else
            e = Il(e).createTextNode(
              a
            ), e[ot] = t, t.stateNode = e;
        }
        return Be(t), null;
      case 31:
        if (n = t.memoizedState, e === null || e.memoizedState !== null) {
          if (a = bi(t), n !== null) {
            if (e === null) {
              if (!a) throw Error(r(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(557));
              e[ot] = t;
            } else
              wa(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Be(t), e = !1;
          } else
            n = Nc(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
          if (!e)
            return t.flags & 256 ? (Bt(t), t) : (Bt(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(r(558));
        }
        return Be(t), null;
      case 13:
        if (a = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (i = bi(t), a !== null && a.dehydrated !== null) {
            if (e === null) {
              if (!i) throw Error(r(318));
              if (i = t.memoizedState, i = i !== null ? i.dehydrated : null, !i) throw Error(r(317));
              i[ot] = t;
            } else
              wa(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Be(t), i = !1;
          } else
            i = Nc(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = i), i = !0;
          if (!i)
            return t.flags & 256 ? (Bt(t), t) : (Bt(t), null);
        }
        return Bt(t), (t.flags & 128) !== 0 ? (t.lanes = n, t) : (n = a !== null, e = e !== null && e.memoizedState !== null, n && (a = t.child, i = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (i = a.alternate.memoizedState.cachePool.pool), u = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (u = a.memoizedState.cachePool.pool), u !== i && (a.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), Wu(t, t.updateQueue), Be(t), null);
      case 4:
        return ai(), e === null && eo(t.stateNode.containerInfo), t.flags |= 67108864, Be(t), null;
      case 10:
        return qn(t.type), Be(t), null;
      case 19:
        if (Lc(t), a = t.memoizedState, a === null) return Be(t), null;
        if (i = (t.flags & 128) !== 0, u = a.rendering, u === null)
          if (i) Ml(a, !1);
          else {
            if ($e !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (u = qu(e), u !== null) {
                  for (t.flags |= 128, Ml(a, !1), e = u.updateQueue, t.updateQueue = e, Wu(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null; )
                    ed(n, e), n = n.sibling;
                  return Tl(
                    t,
                    ht.current & 1 | 2
                  ), ve && Un(t, a.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            a.tail !== null && Ut() > os && (t.flags |= 128, i = !0, Ml(a, !1), t.lanes = 4194304);
          }
        else {
          if (!i)
            if (e = qu(u), e !== null) {
              if (t.flags |= 128, i = !0, e = e.updateQueue, t.updateQueue = e, Wu(t, e), Ml(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !u.alternate && !ve)
                return Be(t), null;
            } else
              2 * Ut() - a.renderingStartTime > os && n !== 536870912 && (t.flags |= 128, i = !0, Ml(a, !1), t.lanes = 4194304);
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
          return a.rendering = e, a.tail = e.sibling, a.renderingStartTime = Ut(), e.sibling = null, u = ht.current, u = i ? u & 1 | 2 : u & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !n || ve ? Tl(t, u) : (n = u, De(dt, t), De(ht, n), pt === null && (pt = t)), ve && Un(t, a.treeForkCount), e;
        }
        return Be(t), null;
      case 22:
      case 23:
        return Bt(t), Yc(), a = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== a && (t.flags |= 8192) : a && (t.flags |= 8192), a ? (n & 536870912) !== 0 && (t.flags & 128) === 0 && (Be(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Be(t), n = t.updateQueue, n !== null && Wu(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), a = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), a !== n && (t.flags |= 2048), e !== null && Fe(Za), null;
      case 24:
        return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), qn(Pe), Be(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, Be(t), null;
    }
    throw Error(r(156, t.tag));
  }
  function Hy(e, t) {
    switch (kc(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return qn(Pe), ai(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return au(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (Bt(t), t.alternate === null)
            throw Error(r(340));
          wa();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (Bt(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(r(340));
          wa();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return Lc(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
      case 4:
        return ai(), null;
      case 10:
        return qn(t.type), null;
      case 22:
      case 23:
        return Bt(t), Yc(), e !== null && Fe(Za), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return qn(Pe), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function kh(e, t) {
    switch (kc(t), t.tag) {
      case 3:
        qn(Pe), ai();
        break;
      case 26:
      case 27:
      case 5:
        au(t);
        break;
      case 4:
        ai();
        break;
      case 31:
        t.memoizedState !== null && Bt(t);
        break;
      case 13:
        Bt(t);
        break;
      case 19:
        Lc(t);
        break;
      case 10:
        qn(t.type);
        break;
      case 22:
      case 23:
        Bt(t), Yc(), e !== null && Fe(Za);
        break;
      case 24:
        qn(Pe);
    }
  }
  function kl(e, t) {
    try {
      var n = t.updateQueue, a = n !== null ? n.lastEffect : null;
      if (a !== null) {
        var i = a.next;
        n = i;
        do {
          if ((n.tag & e) === e) {
            a = void 0;
            var u = n.create, f = n.inst;
            a = u(), f.destroy = a;
          }
          n = n.next;
        } while (n !== i);
      }
    } catch (h) {
      Ue(t, t.return, h);
    }
  }
  function da(e, t, n) {
    try {
      var a = t.updateQueue, i = a !== null ? a.lastEffect : null;
      if (i !== null) {
        var u = i.next;
        a = u;
        do {
          if ((a.tag & e) === e) {
            var f = a.inst, h = f.destroy;
            if (h !== void 0) {
              f.destroy = void 0, i = t;
              var y = n, A = h;
              try {
                A();
              } catch (C) {
                Ue(
                  i,
                  y,
                  C
                );
              }
            }
          }
          a = a.next;
        } while (a !== u);
      }
    } catch (C) {
      Ue(t, t.return, C);
    }
  }
  function zh(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var n = e.stateNode;
      try {
        pd(t, n);
      } catch (a) {
        Ue(e, e.return, a);
      }
    }
  }
  function Nh(e, t, n) {
    n.props = Ga(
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
            var i = e.stateNode, u = Rn(e.memoizedProps, i);
            (i.ref === null || i.ref.name !== u) && (i.ref = qm(u)), a = i.ref;
            break;
          case 7:
            if (e.stateNode === null) {
              var f = new Xt(e);
              v(
                e.child,
                !1,
                z0,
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
        } catch (i) {
          Ue(e, t, i);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof n == "function")
        try {
          n(null);
        } catch (i) {
          Ue(e, t, i);
        }
      else n.current = null;
  }
  function Pu(e, t) {
    if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null)
      for (var n = 0; n < t.length; n++)
        Vm(
          e.stateNode,
          t[n]
        );
  }
  function Ch(e) {
    for (var t = e.return; t !== null && (Sr(t) && Vm(e.stateNode, t.stateNode), !_r(t)); )
      t = t.return;
  }
  function zl(e) {
    for (var t = e.return; t !== null && (Sr(t) && N0(e.stateNode, t.stateNode), !_r(t)); )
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
    } catch (i) {
      Ue(e, e.return, i);
    }
  }
  function xr(e, t, n) {
    try {
      var a = e.stateNode;
      f0(a, e.type, n, t), a[Ot] = t;
    } catch (i) {
      Ue(e, e.return, i);
    }
  }
  function Rh(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && ba(e.type) || e.tag === 4;
  }
  function Ar(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || Rh(e.return)) return null;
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
    var i = e.tag;
    if (i === 5 || i === 6)
      i = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(i, t) : (t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, t.appendChild(i), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = vn)), Pu(e, a), ze = !0;
    else if (i !== 4 && (i === 27 && (Pu(e, a), a = null, ba(e.type) && (n = e.stateNode, t = null)), e = e.child, e !== null))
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
    var i = e.tag;
    if (i === 5 || i === 6)
      i = e.stateNode, t ? n.insertBefore(i, t) : n.appendChild(i), Pu(e, a), ze = !0;
    else if (i !== 4 && (i === 27 && (Pu(e, a), a = null, ba(e.type) && (n = e.stateNode)), e = e.child, e !== null))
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
  function Dh(e) {
    var t = e.stateNode, n = e.memoizedProps;
    try {
      for (var a = e.type, i = t.attributes; i.length; )
        t.removeAttributeNode(i[0]);
      gt(t, a, n), t[ot] = e, t[Ot] = n;
    } catch (u) {
      Ue(e, e.return, u);
    }
  }
  var ts = !1, Zt = null;
  function jh(e) {
    (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) && (ts = !0);
  }
  var _n = null;
  function Uh() {
    var e = _n;
    return _n = null, e;
  }
  var kt = 0;
  function Mi(e, t, n, a, i) {
    return kt = 0, wh(
      e.child,
      t,
      n,
      a,
      i
    );
  }
  function wh(e, t, n, a, i) {
    for (var u = !1; e !== null; ) {
      if (e.tag === 5) {
        var f = e.stateNode;
        if (a !== null) {
          var h = co(f);
          a.push(h), h.view && (u = !0);
        } else
          u || co(f).view && (u = !0);
        ts = !0, Um(
          f,
          kt === 0 ? t : t + "_" + kt,
          n
        ), kt++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && i || wh(
        e.child,
        t,
        n,
        a,
        i
      ) && (u = !0));
      e = e.sibling;
    }
    return u;
  }
  function Sn(e, t) {
    for (; e !== null; )
      e.tag === 5 ? wm(e.stateNode, e.memoizedProps) : (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && t || Sn(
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
          t = Dn(t.default, t.share), t !== "none" && (Mi(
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
      var n = e.stateNode, a = e.memoizedProps, i = Rn(a, n), u = Dn(
        a.default,
        n.paired ? a.share : a.enter
      );
      u !== "none" ? Mi(e, i, u, null, !1) ? (ns(e), n.paired || t || Ui(e, a.onEnter)) : Sn(e.child, !1) : ns(e);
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
                var i = t.get(a);
                if (i !== void 0) {
                  var u = Dn(
                    n.default,
                    n.share
                  );
                  if (u !== "none" && (Mi(
                    e,
                    a,
                    u,
                    null,
                    !1
                  ) ? (u = e.stateNode, i.paired = u, u.paired = i, Ui(e, n.onShare)) : Sn(e.child, !1)), t.delete(a), t.size === 0) break;
                }
              }
            }
            Mr(e);
          }
          e = e.sibling;
        }
    }
  }
  function kr(e) {
    if (e.tag === 30) {
      var t = e.memoizedProps, n = Rn(t, e.stateNode), a = Zt !== null ? Zt.get(n) : void 0, i = Dn(
        t.default,
        a !== void 0 ? t.share : t.exit
      );
      i !== "none" && (Mi(e, n, i, null, !1) ? a !== void 0 ? (i = e.stateNode, a.paired = i, i.paired = a, Zt.delete(n), Ui(e, t.onShare)) : Ui(e, t.onExit) : Sn(e.child, !1)), Zt !== null && Mr(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        kr(e), e = e.sibling;
    else
      Zt !== null && Mr(e);
  }
  function qh(e) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var t = e.memoizedProps, n = Rn(t, e.stateNode);
        t = Dn(t.default, t.update), e.flags &= -5, t !== "none" && Mi(
          e,
          n,
          t,
          e.memoizedState = [],
          !1
        );
      } else
        (e.subtreeFlags & 33554432) !== 0 && qh(e);
      e = e.sibling;
    }
  }
  function zr(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if (e.tag !== 22 || e.memoizedState === null) {
          if (e.tag === 30 && (e.flags & 18874368) !== 0) {
            var t = e.stateNode;
            t.paired !== null && (t.paired = null, Sn(e.child, !1));
          }
          zr(e);
        }
        e = e.sibling;
      }
  }
  function as(e) {
    if (e.tag === 30)
      e.stateNode.paired = null, Sn(e.child, !1), zr(e);
    else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        as(e), e = e.sibling;
    else zr(e);
  }
  function Ih(e) {
    for (e = e.child; e !== null; )
      e.tag === 30 ? Sn(e.child, !1) : (e.subtreeFlags & 33554432) !== 0 && Ih(e), e = e.sibling;
  }
  function Nr(e, t, n, a, i, u, f) {
    for (var h = !1; t !== null; ) {
      if (t.tag === 5) {
        var y = t.stateNode;
        if (u !== null && kt < u.length) {
          var A = u[kt], C = co(y);
          (A.view || C.view) && (h = !0);
          var U;
          if (U = (e.flags & 4) === 0)
            if (C.clip) U = !0;
            else {
              U = A.rect;
              var T = C.rect;
              U = U.y !== T.y || U.x !== T.x || U.height !== T.height || U.width !== T.width;
            }
          U && (e.flags |= 4), C.abs ? C = !A.abs : (A = A.rect, C = C.rect, C = A.height !== C.height || A.width !== C.width), C && (e.flags |= 32);
        } else e.flags |= 32;
        (e.flags & 4) !== 0 && Um(
          y,
          kt === 0 ? n : n + "_" + kt,
          i
        ), h && (e.flags & 4) !== 0 || (_n === null && (_n = []), _n.push(
          y,
          kt === 0 ? a : a + "_" + kt,
          t.memoizedProps
        )), kt++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && f ? e.flags |= t.flags & 32 : Nr(
        e,
        t.child,
        n,
        a,
        i,
        u,
        f
      ) && (h = !0));
      t = t.sibling;
    }
    return h;
  }
  function Hh(e, t) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var n = e.memoizedProps, a = e.stateNode, i = Rn(n, a), u = Dn(n.default, n.update), f;
        f = e.memoizedState, e.memoizedState = null, a = e;
        var h = e.child;
        kt = 0, i = Nr(
          a,
          h,
          i,
          i,
          u,
          f,
          !1
        ), (e.flags & 4) !== 0 && i && Ui(e, n.onUpdate);
      } else
        (e.subtreeFlags & 33554432) !== 0 && Hh(e);
      e = e.sibling;
    }
  }
  var ct = !1, Re = !1, Tn = !1, Cr = !1, Bh = typeof WeakSet == "function" ? WeakSet : Set, rt = null, xn = !1, Nl = !1, is = !1, Rr = !1;
  function By(e, t, n) {
    if (e = e.containerInfo, ao = Xi, e = Lf(e), pc(e)) {
      if ("selectionStart" in e)
        var a = {
          start: e.selectionStart,
          end: e.selectionEnd
        };
      else
        e: {
          a = (a = e.ownerDocument) && a.defaultView || window;
          var i = a.getSelection && a.getSelection();
          if (i && i.rangeCount !== 0) {
            a = i.anchorNode;
            var u = i.anchorOffset, f = i.focusNode;
            i = i.focusOffset;
            try {
              a.nodeType, f.nodeType;
            } catch {
              a = null;
              break e;
            }
            var h = 0, y = -1, A = -1, C = 0, U = 0, T = e, N = null;
            t: for (; ; ) {
              for (var Y; T !== a || u !== 0 && T.nodeType !== 3 || (y = h + u), T !== f || i !== 0 && T.nodeType !== 3 || (A = h + i), T.nodeType === 3 && (h += T.nodeValue.length), (Y = T.firstChild) !== null; )
                N = T, T = Y;
              for (; ; ) {
                if (T === e) break t;
                if (N === a && ++C === u && (y = h), N === f && ++U === i && (A = h), (Y = T.nextSibling) !== null) break;
                T = N, N = T.parentNode;
              }
              T = Y;
            }
            a = y === -1 || A === -1 ? null : { start: y, end: A };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (io = { focusedElem: e, selectionRange: a }, Xi = !1, n = (n & 335544064) === n, rt = t, t = n ? 9270 : 1024; rt !== null; ) {
      if (e = rt, n && (a = e.deletions, a !== null))
        for (u = 0; u < a.length; u++)
          n && kr(a[u]);
      if (e.alternate === null && (e.flags & 2) !== 0)
        n && jh(e), ls(n);
      else {
        if (e.tag === 22) {
          if (a = e.alternate, e.memoizedState !== null) {
            a !== null && a.memoizedState === null && n && kr(a), ls(n);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            n && jh(e), ls(n);
            continue;
          }
        }
        a = e.child, (e.subtreeFlags & t) !== 0 && a !== null ? (a.return = e, rt = a) : (n && qh(e), ls(n));
      }
    }
    Zt = null;
  }
  function ls(e) {
    for (; rt !== null; ) {
      var t = rt, n = e, a = t.alternate, i = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((i & 1024) !== 0 && a !== null) {
            n = void 0, i = a.memoizedProps, a = a.memoizedState;
            var u = t.stateNode;
            try {
              var f = Ga(
                t.type,
                i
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
          if ((i & 1024) !== 0) {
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
          ), i = t.memoizedProps, i = Dn(i.default, i.update), i !== "none" && Mi(
            a,
            n,
            i,
            a.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((i & 1024) !== 0) throw Error(r(163));
      }
      if (a = t.sibling, a !== null) {
        a.return = t.return, rt = a;
        break;
      }
      rt = t.return;
    }
  }
  function Zh(e, t, n) {
    var a = n.flags;
    switch (n.tag) {
      case 0:
      case 11:
      case 15:
        An(e, n), a & 4 && kl(5, n);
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
            var i = Ga(
              n.type,
              t.memoizedProps
            );
            t = t.memoizedState;
            try {
              e.componentDidUpdate(
                i,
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
        a & 64 && zh(n), a & 512 && bn(n, n.return);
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
            pd(e, t);
          } catch (f) {
            Ue(n, n.return, f);
          }
        }
        break;
      case 27:
        t === null && a & 4 && Dh(n);
      case 26:
      case 5:
        An(e, n), t === null && a & 4 && Tr(n), a & 512 && bn(n, n.return);
        break;
      case 12:
        An(e, n);
        break;
      case 31:
        An(e, n), a & 4 && Xh(e, n);
        break;
      case 13:
        An(e, n), a & 4 && Gh(e, n), a & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (n = Wy.bind(
          null,
          n
        ), D0(e, n))));
        break;
      case 22:
        if (a = n.memoizedState !== null || ct, !a) {
          var u = t !== null && t.memoizedState !== null || Re;
          t = ct, i = Re, ct = a, (Re = u) && !i ? (a = 2, (n.subtreeFlags & 8772) !== 0 && (a |= 1), dn(
            e,
            n,
            a
          )) : An(e, n), ct = t, Re = i;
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
      Yh(e, t), e = e.sibling;
  }
  function Yh(e, t) {
    switch (e.tag) {
      case 5:
      case 26:
        try {
          var n = e.stateNode;
          if (t) {
            var a = n.style;
            typeof a.setProperty == "function" ? a.setProperty("display", "none", "important") : a.display = "none";
          } else {
            var i = e.stateNode, u = e.memoizedProps.style, f = u != null && u.hasOwnProperty("display") ? u.display : null;
            i.style.display = f == null || typeof f == "boolean" ? "" : ("" + f).trim();
          }
        } catch (y) {
          Ue(e, e.return, y);
        }
        jr(e, t);
        break;
      case 6:
        try {
          e.stateNode.nodeValue = t ? "" : e.memoizedProps, ze = !0;
        } catch (y) {
          Ue(e, e.return, y);
        }
        break;
      case 18:
        try {
          var h = e.stateNode;
          t ? jm(h, !0) : jm(e.stateNode, !1);
        } catch (y) {
          Ue(e, e.return, y);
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
              Yh(n, a);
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
  function Vh(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, Vh(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && ou(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var Ve = null, zt = !1;
  function on(e, t, n) {
    for (n = n.child; n !== null; )
      Lh(e, t, n), n = n.sibling;
  }
  function Lh(e, t, n) {
    if (wt && typeof wt.onCommitFiberUnmount == "function")
      try {
        wt.onCommitFiberUnmount(Pi, n);
      } catch {
      }
    switch (n.tag) {
      case 26:
        Re || mt(n, t), on(
          e,
          t,
          n
        ), n.memoizedState ? n.memoizedState.count-- : n.stateNode && !Re && (n = n.stateNode, n.parentNode.removeChild(n));
        break;
      case 27:
        Re || mt(n, t), zl(n);
        var a = Ve, i = zt;
        ba(n.type) && (Ve = n.stateNode, zt = !1), on(
          e,
          t,
          n
        ), Km(
          n.stateNode,
          n.type,
          n.memoizedProps
        ), Ve = a, zt = i;
        break;
      case 5:
        Re || mt(n, t), zl(n);
      case 6:
        if (n.tag === 6 && zl(n), a = Ve, i = zt, Ve = null, on(
          e,
          t,
          n
        ), Ve = a, zt = i, Ve !== null)
          if (zt)
            try {
              (Ve.nodeType === 9 ? Ve.body : Ve.nodeName === "HTML" ? Ve.ownerDocument.body : Ve).removeChild(n.stateNode), ze = !0;
            } catch (u) {
              Ue(
                n,
                t,
                u
              );
            }
          else
            try {
              Ve.removeChild(n.stateNode), ze = !0;
            } catch (u) {
              Ue(
                n,
                t,
                u
              );
            }
        break;
      case 18:
        Ve !== null && (zt ? (e = Ve, Dm(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          n.stateNode
        ), Gi(e)) : Dm(Ve, n.stateNode));
        break;
      case 4:
        a = Ve, i = zt, Ve = n.stateNode.containerInfo, zt = !0, on(
          e,
          t,
          n
        ), Ve = a, zt = i;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        da(2, n, t), Re || da(4, n, t), on(
          e,
          t,
          n
        );
        break;
      case 1:
        Re || (mt(n, t), a = n.stateNode, typeof a.componentWillUnmount == "function" && Nh(
          n,
          t,
          a
        )), on(
          e,
          t,
          n
        );
        break;
      case 21:
        on(
          e,
          t,
          n
        );
        break;
      case 22:
        Re = (a = Re) || n.memoizedState !== null, on(
          e,
          t,
          n
        ), Re = a;
        break;
      case 30:
        mt(n, t), on(
          e,
          t,
          n
        );
        break;
      case 7:
        Re || mt(n, t), on(
          e,
          t,
          n
        );
        break;
      default:
        on(
          e,
          t,
          n
        );
    }
  }
  function Xh(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        Gi(e);
      } catch (n) {
        Ue(t, t.return, n);
      }
    }
  }
  function Gh(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        Gi(e);
      } catch (n) {
        Ue(t, t.return, n);
      }
  }
  function Zy(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new Bh()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new Bh()), t;
      default:
        throw Error(r(435, e.tag));
    }
  }
  function us(e, t) {
    var n = Zy(e);
    t.forEach(function(a) {
      if (!n.has(a)) {
        n.add(a);
        var i = Py.bind(null, e, a);
        a.then(i, i);
      }
    });
  }
  function St(e, t, n) {
    var a = t.deletions;
    if (a !== null)
      for (var i = 0; i < a.length; i++) {
        var u = a[i], f = e, h = t, y = h;
        e: for (; y !== null; ) {
          switch (y.tag) {
            case 27:
              if (ba(y.type)) {
                Ve = y.stateNode, zt = !1;
                break e;
              }
              break;
            case 5:
              Ve = y.stateNode, zt = !1;
              break e;
            case 3:
            case 4:
              Ve = y.stateNode.containerInfo, zt = !0;
              break e;
          }
          y = y.return;
        }
        if (Ve === null) throw Error(r(160));
        Lh(f, h, u), Ve = null, zt = !1, f = u.alternate, f !== null && (f.return = null), u.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        Qh(t, e, n), t = t.sibling;
  }
  var fn = null;
  function Qh(e, t, n) {
    var a = e.alternate, i = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (i & 4 && (a = e.updateQueue, a = a !== null ? a.events : null, a !== null))
          for (var u = 0; u < a.length; u++) {
            var f = a[u];
            f.ref.impl = f.nextImpl;
          }
        St(t, e, n), Tt(e), i & 4 && (da(3, e, e.return), kl(3, e), da(5, e, e.return));
        break;
      case 1:
        St(t, e, n), Tt(e), i & 512 && (Re || a === null || mt(a, a.return)), i & 64 && ct && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? t : n.concat(t))));
        break;
      case 26:
        if (u = fn, St(t, e, n), Tt(e), i & 512 && (Re || a === null || mt(a, a.return)), i & 4)
          if (i = a !== null ? a.memoizedState : null, n = e.memoizedState, a === null)
            if (n === null)
              if (e.stateNode === null)
                if (ct)
                  e.stateNode = Nm(
                    e.type,
                    e.memoizedProps,
                    t.containerInfo,
                    e
                  );
                else {
                  e: {
                    t = e.type, n = e.memoizedProps, i = u.ownerDocument || u;
                    t: switch (t) {
                      case "title":
                        a = i.getElementsByTagName("title")[0], (!a || a[nl] || a[ot] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = i.createElement(t), i.head.insertBefore(
                          a,
                          i.querySelector("head > title")
                        )), gt(a, t, n), a[ot] = e, ut(a), t = a;
                        break e;
                      case "link":
                        if (u = eg(
                          "link",
                          "href",
                          i
                        ).get(t + (n.href || ""))) {
                          for (f = 0; f < u.length; f++)
                            if (a = u[f], a.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && a.getAttribute("rel") === (n.rel == null ? null : n.rel) && a.getAttribute("title") === (n.title == null ? null : n.title) && a.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
                              u.splice(f, 1);
                              break t;
                            }
                        }
                        a = i.createElement(t), gt(a, t, n), i.head.appendChild(a);
                        break;
                      case "meta":
                        if (u = eg(
                          "meta",
                          "content",
                          i
                        ).get(t + (n.content || ""))) {
                          for (f = 0; f < u.length; f++)
                            if (a = u[f], a.getAttribute("content") === (n.content == null ? null : "" + n.content) && a.getAttribute("name") === (n.name == null ? null : n.name) && a.getAttribute("property") === (n.property == null ? null : n.property) && a.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && a.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
                              u.splice(f, 1);
                              break t;
                            }
                        }
                        a = i.createElement(t), gt(a, t, n), i.head.appendChild(a);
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
              e.stateNode = Pm(
                u,
                n,
                e.memoizedProps
              );
          else
            i !== n ? (i === null ? (t = a.stateNode, t === null || Re || t.parentNode.removeChild(t)) : i.count--, n === null ? ct || bo(u, e.type, e.stateNode) : Pm(u, n, e.memoizedProps)) : n === null && e.stateNode !== null && xr(
              e,
              e.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        St(t, e, n), Tt(e), i & 512 && (Re || a === null || mt(a, a.return)), a !== null && i & 4 && xr(
          e,
          e.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (u = Tn, Tn = !1, St(t, e, n), Tn = u, Tt(e), i & 512 && (Re || a === null || mt(a, a.return)), e.flags & 32) {
          t = e.stateNode;
          try {
            ri(t, ""), ze = !0;
          } catch (C) {
            Ue(e, e.return, C);
          }
        }
        i & 4 && e.stateNode != null && (t = e.memoizedProps, xr(
          e,
          t,
          a !== null ? a.memoizedProps : t
        )), i & 1024 && (Cr = !0);
        break;
      case 6:
        if (St(t, e, n), Tt(e), i & 4) {
          if (e.stateNode === null)
            throw Error(r(162));
          t = e.memoizedProps, n = e.stateNode;
          try {
            n.nodeValue = t, ze = !0;
          } catch (C) {
            Ue(e, e.return, C);
          }
        }
        break;
      case 3:
        if (ze = !1, Ss = null, u = fn, fn = Hl(t.containerInfo), St(t, e, n), fn = u, Tt(e), i & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            Gi(t.containerInfo);
          } catch (C) {
            Ue(e, e.return, C);
          }
        Cr && (Cr = !1, Kh(e)), ze = !1;
        break;
      case 4:
        i = Tn, Tn = ct, a = mf(), u = fn, fn = Hl(
          e.stateNode.containerInfo
        ), St(t, e, n), Tt(e), fn = u, ze && Nl && (is = !0), ze = a, Tn = i;
        break;
      case 12:
        St(t, e, n), Tt(e);
        break;
      case 31:
        St(t, e, n), Tt(e), i & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, us(e, t)));
        break;
      case 13:
        St(t, e, n), Tt(e), e.child.flags & 8192 && e.memoizedState !== null != (a !== null && a.memoizedState !== null) && (rs = Ut()), i & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, us(e, t)));
        break;
      case 22:
        u = e.memoizedState !== null, f = a !== null && a.memoizedState !== null;
        var h = ct, y = Re, A = Tn;
        ct = h || u, Tn = A || u, Re = y || f, St(t, e, n), Re = y, Tn = A, ct = h, Tt(e), i & 8192 && (t = e.stateNode, t._visibility = u ? t._visibility & -2 : t._visibility | 1, !u || a === null || f || ct || Re || (t = f || Re, n = ct, a = Re, ct = u || ct, Re = t, ha(e, 2), ct = n, Re = a), !u && Tn || Dr(e, u)), i & 4 && (t = e.updateQueue, t !== null && (n = t.retryQueue, n !== null && (t.retryQueue = null, us(e, n))));
        break;
      case 19:
        St(t, e, n), Tt(e), i & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, us(e, t)));
        break;
      case 30:
        i & 512 && (Re || a === null || mt(a, a.return)), i = mf(), u = Nl, f = (n & 335544064) === n, h = e.memoizedProps, Nl = f && Dn(
          h.default,
          h.update
        ) !== "none", St(t, e, n), Tt(e), f && a !== null && ze && (e.flags |= 4), Nl = u, ze = i;
        break;
      case 21:
        break;
      case 7:
        i & 512 && (Re || a === null || mt(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = e);
      default:
        St(t, e, n), Tt(e);
    }
  }
  function Tt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var n, a = e.return; a !== null; ) {
          if (Rh(a)) {
            n = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var i = e.return; i !== null; ) {
          if (Sr(i)) {
            var u = i.stateNode;
            a === null ? a = [u] : a.push(u);
          }
          if (_r(i)) break;
          i = i.return;
        }
        var f = a;
        if (n == null) throw Error(r(160));
        switch (n.tag) {
          case 27:
            var h = n.stateNode, y = Ar(e);
            es(
              e,
              y,
              h,
              f
            );
            break;
          case 5:
            var A = n.stateNode;
            n.flags & 32 && (ri(A, ""), n.flags &= -33);
            var C = Ar(e);
            es(
              e,
              C,
              A,
              f
            );
            break;
          case 3:
          case 4:
            var U = n.stateNode.containerInfo, T = Ar(e);
            Er(
              e,
              T,
              U,
              f
            );
            break;
          default:
            throw Error(r(161));
        }
      } catch (N) {
        Ue(e, e.return, N);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function Kh(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        Kh(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, Xi = !0, t.reset(), Xi = !1), e = e.sibling;
      }
  }
  function ki(e, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        Jh(t, e), t = t.sibling;
    else Hh(t);
  }
  function Jh(e, t) {
    var n = e.alternate;
    if (n === null) Or(e, !1);
    else
      switch (e.tag) {
        case 3:
          if (Rr = xn = !1, Uh(), ki(t, e), !xn && !is) {
            if (e = _n, e !== null)
              for (var a = 0; a < e.length; a += 3) {
                n = e[a];
                var i = e[a + 1];
                wm(n, e[a + 2]), n = n.ownerDocument.documentElement, n !== null && n.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + i + ")"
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
          ki(t, e);
          break;
        case 4:
          a = xn, xn = !1, ki(t, e), xn && (is = !0), xn = a;
          break;
        case 22:
          e.memoizedState === null && (n.memoizedState !== null ? Or(e, !1) : ki(t, e));
          break;
        case 30:
          a = xn, i = Uh(), xn = !1, ki(t, e), xn && (e.flags |= 4);
          var u = e.memoizedProps, f = e.stateNode;
          t = Rn(u, f), f = Rn(n.memoizedProps, f);
          var h = Dn(u.default, u.update);
          h === "none" ? t = !1 : (u = n.memoizedState, n.memoizedState = null, n = e.child, kt = 0, t = Nr(
            e,
            n,
            t,
            f,
            h,
            u,
            !0
          ), kt !== (u === null ? 0 : u.length) && (e.flags |= 32)), (e.flags & 4) !== 0 && t ? (Ui(
            e,
            e.memoizedProps.onUpdate
          ), _n = i) : i !== null && (i.push.apply(i, _n), _n = i), xn = (e.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          ki(t, e);
      }
  }
  function An(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        Zh(e, t.alternate, t), t = t.sibling;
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
          var i = n.stateNode;
          typeof i.componentWillUnmount == "function" && Nh(
            n,
            n.return,
            i
          ), ha(
            n,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && Km(
            n.stateNode,
            n.type,
            n.memoizedProps
          );
        case 5:
          mt(n, n.return), n.tag !== 5 && n.tag !== 27 || zl(n), ha(
            n,
            a
          );
          break;
        case 6:
          zl(n);
          break;
        case 26:
          mt(n, n.return), i = n.stateNode, n.memoizedState !== null || i === null || Re || i.parentNode.removeChild(i), ha(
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
  function dn(e, t, n) {
    for (n = (t.subtreeFlags & 8772) !== 0 ? n : n & -2, t = t.child; t !== null; ) {
      var a = t.alternate, i = e, u = t, f = u.flags, h = (n & 1) !== 0;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          dn(
            i,
            u,
            n
          ), kl(4, u);
          break;
        case 1:
          if (dn(
            i,
            u,
            n
          ), a = u, i = a.stateNode, typeof i.componentDidMount == "function")
            try {
              i.componentDidMount();
            } catch (C) {
              Ue(a, a.return, C);
            }
          if (a = u, i = a.updateQueue, i !== null) {
            var y = a.stateNode;
            try {
              var A = i.shared.hiddenCallbacks;
              if (A !== null)
                for (i.shared.hiddenCallbacks = null, i = 0; i < A.length; i++)
                  yd(A[i], y);
            } catch (C) {
              Ue(a, a.return, C);
            }
          }
          h && f & 64 && zh(u), bn(u, u.return);
          break;
        case 27:
          (n & 2) !== 0 && Dh(u);
        case 5:
          u.tag !== 5 && u.tag !== 27 || Ch(u), dn(
            i,
            u,
            n
          ), h && a === null && f & 4 && Tr(u), bn(u, u.return);
          break;
        case 6:
          Ch(u);
          break;
        case 26:
          y = u.stateNode, u.memoizedState !== null || y === null || ct || bo(
            Hl(y.ownerDocument),
            u.type,
            y
          ), dn(
            i,
            u,
            n
          ), h && a === null && f & 4 && Tr(u), bn(u, u.return);
          break;
        case 12:
          dn(
            i,
            u,
            n
          );
          break;
        case 31:
          dn(
            i,
            u,
            n
          ), h && f & 4 && Xh(i, u);
          break;
        case 13:
          dn(
            i,
            u,
            n
          ), h && f & 4 && Gh(i, u);
          break;
        case 22:
          u.memoizedState === null && dn(
            i,
            u,
            n
          ), bn(u, u.return);
          break;
        case 30:
          dn(
            i,
            u,
            n
          ), bn(u, u.return);
          break;
        case 7:
          bn(u, u.return);
        default:
          dn(
            i,
            u,
            n
          );
      }
      t = t.sibling;
    }
  }
  function Ur(e, t) {
    var n = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && gl(n));
  }
  function wr(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && gl(e));
  }
  function en(e, t, n, a) {
    var i = (n & 335544064) === n;
    if (t.subtreeFlags & (i ? 10262 : 10256))
      for (t = t.child; t !== null; )
        $h(
          e,
          t,
          n,
          a
        ), t = t.sibling;
    else i && Ih(t);
  }
  function $h(e, t, n, a) {
    var i = (n & 335544064) === n;
    i && t.alternate === null && t.return !== null && t.return.alternate !== null && as(t);
    var u = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        en(
          e,
          t,
          n,
          a
        ), u & 2048 && kl(9, t);
        break;
      case 1:
        en(
          e,
          t,
          n,
          a
        );
        break;
      case 3:
        en(
          e,
          t,
          n,
          a
        ), i && Rr && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), u & 2048 && (u = null, t.alternate !== null && (u = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== u && (t.refCount++, u != null && gl(u)));
        break;
      case 12:
        if (u & 2048) {
          en(
            e,
            t,
            n,
            a
          ), u = t.stateNode;
          try {
            var f = t.memoizedProps, h = f.id, y = f.onPostCommit;
            typeof y == "function" && y(
              h,
              t.alternate === null ? "mount" : "update",
              u.passiveEffectDuration,
              -0
            );
          } catch (A) {
            Ue(t, t.return, A);
          }
        } else
          en(
            e,
            t,
            n,
            a
          );
        break;
      case 31:
        en(
          e,
          t,
          n,
          a
        );
        break;
      case 13:
        en(
          e,
          t,
          n,
          a
        );
        break;
      case 23:
        break;
      case 22:
        f = t.stateNode, h = t.alternate, t.memoizedState !== null ? (i && h !== null && h.memoizedState === null && as(h), f._visibility & 2 ? en(
          e,
          t,
          n,
          a
        ) : Cl(
          e,
          t
        )) : (i && h !== null && h.memoizedState !== null && as(t), f._visibility & 2 ? en(
          e,
          t,
          n,
          a
        ) : (f._visibility |= 2, zi(
          e,
          t,
          n,
          a,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), u & 2048 && Ur(h, t);
        break;
      case 24:
        en(
          e,
          t,
          n,
          a
        ), u & 2048 && wr(t.alternate, t);
        break;
      case 30:
        i && (u = t.alternate, u !== null && (Sn(u.child, !0), Sn(t.child, !0))), en(
          e,
          t,
          n,
          a
        );
        break;
      default:
        en(
          e,
          t,
          n,
          a
        );
    }
  }
  function zi(e, t, n, a, i) {
    for (i = i && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var u = e, f = t, h = n, y = a, A = f.flags;
      switch (f.tag) {
        case 0:
        case 11:
        case 15:
          zi(
            u,
            f,
            h,
            y,
            i
          ), kl(8, f);
          break;
        case 23:
          break;
        case 22:
          var C = f.stateNode;
          f.memoizedState !== null ? C._visibility & 2 ? zi(
            u,
            f,
            h,
            y,
            i
          ) : Cl(
            u,
            f
          ) : (C._visibility |= 2, zi(
            u,
            f,
            h,
            y,
            i
          )), i && A & 2048 && Ur(
            f.alternate,
            f
          );
          break;
        case 24:
          zi(
            u,
            f,
            h,
            y,
            i
          ), i && A & 2048 && wr(f.alternate, f);
          break;
        default:
          zi(
            u,
            f,
            h,
            y,
            i
          );
      }
      t = t.sibling;
    }
  }
  function Cl(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var n = e, a = t, i = a.flags;
        switch (a.tag) {
          case 22:
            Cl(n, a), i & 2048 && Ur(
              a.alternate,
              a
            );
            break;
          case 24:
            Cl(n, a), i & 2048 && wr(a.alternate, a);
            break;
          default:
            Cl(n, a);
        }
        t = t.sibling;
      }
  }
  var Qa = 8192;
  function Ka(e, t, n) {
    if (e.subtreeFlags & Qa)
      for (e = e.child; e !== null; )
        Fh(
          e,
          t,
          n
        ), e = e.sibling;
  }
  function Fh(e, t, n) {
    switch (e.tag) {
      case 26:
        Ka(
          e,
          t,
          n
        ), e.flags & Qa && (e.memoizedState !== null ? Q0(
          n,
          fn,
          e.memoizedState,
          e.memoizedProps
        ) : (e = e.stateNode, (t & 335544128) === t && ig(n, e)));
        break;
      case 5:
        Ka(
          e,
          t,
          n
        ), e.flags & Qa && (e = e.stateNode, (t & 335544128) === t && ig(n, e));
        break;
      case 3:
      case 4:
        var a = fn;
        fn = Hl(e.stateNode.containerInfo), Ka(
          e,
          t,
          n
        ), fn = a;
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
          var i = e.stateNode;
          i.paired = null, Zt === null && (Zt = /* @__PURE__ */ new Map()), Zt.set(a, i);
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
  function Wh(e) {
    var t = e.alternate;
    if (t !== null && (e = t.child, e !== null)) {
      t.child = null;
      do
        t = e.sibling, e.sibling = null, e = t;
      while (e !== null);
    }
  }
  function Rl(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var n = 0; n < t.length; n++) {
          var a = t[n];
          rt = a, em(
            a,
            e
          );
        }
      Wh(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        Ph(e), e = e.sibling;
  }
  function Ph(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        Rl(e), e.flags & 2048 && da(9, e, e.return);
        break;
      case 3:
        Rl(e);
        break;
      case 12:
        Rl(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, ss(e)) : Rl(e);
        break;
      default:
        Rl(e);
    }
  }
  function ss(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var n = 0; n < t.length; n++) {
          var a = t[n];
          rt = a, em(
            a,
            e
          );
        }
      Wh(e);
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
  function em(e, t) {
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
          gl(n.memoizedState.cache);
      }
      if (a = n.child, a !== null) a.return = n, rt = a;
      else
        e: for (n = e; rt !== null; ) {
          a = rt;
          var i = a.sibling, u = a.return;
          if (Vh(a), a === n) {
            rt = null;
            break e;
          }
          if (i !== null) {
            i.return = u, rt = i;
            break e;
          }
          rt = u;
        }
    }
  }
  var Yy = {
    getCacheForType: function(e) {
      var t = ft(Pe), n = t.data.get(e);
      return n === void 0 && (n = e(), t.data.set(e, n)), n;
    },
    cacheSignal: function() {
      return ft(Pe).controller.signal;
    }
  }, Vy = typeof WeakMap == "function" ? WeakMap : Map, Ne = 0, Ie = null, pe = null, Se = 0, je = 0, Yt = null, ma = !1, Ni = !1, qr = !1, Yn = 0, $e = 0, ga = 0, Ja = 0, cs = 0, Vt = 0, Ci = 0, Dl = null, Nt = null, Ir = !1, rs = 0, tm = 0, os = 1 / 0, fs = null, va = null, Xe = 0, hn = null, $a = null, En = 0, Hr = 0, Br = null, nm = null, Ri = null, Di = null, ji = null, jl = 0, ds = null;
  function Lt() {
    return (Ne & 2) !== 0 && Se !== 0 ? Se & -Se : $.T !== null ? $r() : lf();
  }
  function am() {
    if (Vt === 0)
      if ((Se & 536870912) === 0 || ve) {
        var e = uu;
        uu <<= 1, (uu & 3932160) === 0 && (uu = 262144), Vt = e;
      } else Vt = 536870912;
    return e = dt.current, e !== null && (e.flags |= 32), Vt;
  }
  function Ui(e, t) {
    if (t != null) {
      var n = e.stateNode, a = n.ref;
      a === null && (a = n.ref = qm(
        Rn(e.memoizedProps, n)
      )), Di === null && (Di = []), Di.push(t.bind(null, a));
    }
  }
  function Ct(e, t, n) {
    (e === Ie && (je === 2 || je === 9) || e.cancelPendingCommit !== null) && (wi(e, 0), ya(
      e,
      Se,
      Vt,
      !1
    )), tl(e, n), ((Ne & 2) === 0 || e !== Ie) && (e === Ie && ((Ne & 2) === 0 && (Ja |= n), $e === 4 && ya(
      e,
      Se,
      Vt,
      !1
    )), On(e));
  }
  function im(e, t, n) {
    if ((Ne & 6) !== 0) throw Error(r(327));
    var a = !n && (t & 127) === 0 && (t & e.expiredLanes) === 0 || el(e, t), i = a ? Gy(e, t) : Yr(e, t, !0), u = a;
    do {
      if (i === 0) {
        Ni && !a && ya(e, t, 0, !1);
        break;
      } else {
        if (n = e.current.alternate, u && !Ly(n)) {
          i = Yr(e, t, !1), u = !1;
          continue;
        }
        if (i === 2) {
          if (u = t, e.errorRecoveryDisabledLanes & u)
            var f = 0;
          else
            f = e.pendingLanes & -536870913, f = f !== 0 ? f : f & 536870912 ? 536870912 : 0;
          if (f !== 0) {
            t = f;
            e: {
              var h = e;
              i = Dl;
              var y = h.current.memoizedState.isDehydrated;
              if (y && (wi(h, f).flags |= 256), f = Yr(
                h,
                f,
                !1
              ), f !== 2 && f !== 6) {
                if (qr && !y) {
                  h.errorRecoveryDisabledLanes |= u, Ja |= u, i = 4;
                  break e;
                }
                u = Nt, Nt = i, u !== null && (Nt === null ? Nt = u : Nt.push.apply(
                  Nt,
                  u
                ));
              }
              i = f;
            }
            if (u = !1, i !== 2) continue;
          }
        }
        if (i === 1) {
          wi(e, 0), ya(e, t, 0, !0);
          break;
        }
        e: {
          switch (a = e, u = i, u) {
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
              Nt = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(r(329));
          }
          if ((t & 62914560) === t && (i = rs + 300 - Ut(), 10 < i)) {
            if (ya(
              a,
              t,
              Vt,
              !ma
            ), cu(a, 0, !0) !== 0) break e;
            En = t, a.timeoutHandle = so(
              lm.bind(
                null,
                a,
                n,
                Nt,
                fs,
                Ir,
                t,
                Vt,
                Ja,
                Ci,
                ma,
                u,
                "Throttled",
                -0,
                0
              ),
              i
            );
            break e;
          }
          lm(
            a,
            n,
            Nt,
            fs,
            Ir,
            t,
            Vt,
            Ja,
            Ci,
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
  function lm(e, t, n, a, i, u, f, h, y, A, C, U, T, N) {
    e.timeoutHandle = -1;
    var Y = t.subtreeFlags, J = (u & 335544064) === u;
    if (U = null, (J || Y & 8192 || (Y & 16785408) === 16785408) && (U = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: vn
    }, Zt = null, Fh(
      t,
      u,
      U
    ), J && (Y = U, J = e.containerInfo, J = (J.nodeType === 9 ? J : J.ownerDocument).__reactViewTransition, J != null && (Y.count++, Y.waitingForViewTransition = !0, Y = Yl.bind(Y), J.finished.then(Y, Y))), Y = (u & 62914560) === u ? rs - Ut() : (u & 4194048) === u ? tm - Ut() : 0, Y = K0(
      U,
      Y
    ), Y !== null)) {
      En = u, e.cancelPendingCommit = Y(
        hm.bind(
          null,
          e,
          t,
          u,
          n,
          a,
          i,
          f,
          h,
          y,
          A,
          C,
          U,
          null,
          T,
          N
        )
      ), ya(e, u, f, !A);
      return;
    }
    hm(
      e,
      t,
      u,
      n,
      a,
      i,
      f,
      h,
      y,
      A,
      C,
      U
    );
  }
  function Ly(e) {
    for (var t = e; ; ) {
      var n = t.tag;
      if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null)))
        for (var a = 0; a < n.length; a++) {
          var i = n[a], u = i.getSnapshot;
          i = i.value;
          try {
            if (!Ht(u(), i)) return !1;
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
    t = Po(e, t), t &= ~cs, t &= ~Ja, e.suspendedLanes |= t, e.pingedLanes &= ~t, a && (e.warmLanes |= t), a = e.expirationTimes;
    for (var i = t; 0 < i; ) {
      var u = 31 - qt(i), f = 1 << u;
      a[u] = -1, i &= ~f;
    }
    n !== 0 && tf(e, n, t);
  }
  function hs() {
    return (Ne & 6) === 0 ? (Ul(0), !1) : !0;
  }
  function Zr() {
    if (pe !== null) {
      if (je === 0)
        var e = pe.return;
      else
        e = pe, wn = qa = null, Jc(e), Ti = null, pl = 0, e = pe;
      for (; e !== null; )
        kh(e.alternate, e), e = e.return;
      pe = null;
    }
  }
  function wi(e, t) {
    var n = e.timeoutHandle;
    return n !== -1 && (e.timeoutHandle = -1, m0(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), En = 0, Zr(), Ie = e, pe = n = jn(e.current, null), Se = t, je = 0, Yt = null, ma = !1, Ni = el(e, t), qr = !1, Ci = Vt = cs = Ja = ga = $e = 0, Nt = Dl = null, Ir = !1, Yn = Po(e, t), Su(), n;
  }
  function um(e, t) {
    oe = null, $.H = Gu, t === Si || t === Ru ? (t = hd(), je = 3) : t === wc ? (t = hd(), je = 4) : je = t === or ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, Yt = t, pe === null && ($e = 1, Qu(
      e,
      $t(t, e.current)
    ));
  }
  function sm() {
    var e = dt.current;
    return e === null ? !0 : (Se & 4194048) === Se ? pt === null : (Se & 62914560) === Se || (Se & 536870912) !== 0 ? e === pt : !1;
  }
  function cm() {
    var e = $.H;
    return $.H = Gu, e === null ? Gu : e;
  }
  function rm() {
    var e = $.A;
    return $.A = Yy, e;
  }
  function ms() {
    $e = 4, ma || (Se & 4194048) !== Se && dt.current !== null || (Ni = !0), (ga & 134217727) === 0 && (Ja & 134217727) === 0 || Ie === null || ya(
      Ie,
      Se,
      Vt,
      !1
    );
  }
  function Yr(e, t, n) {
    var a = Ne;
    Ne |= 2;
    var i = cm(), u = rm();
    (Ie !== e || Se !== t) && (fs = null, wi(e, t)), t = !1;
    var f = $e;
    e: do
      try {
        if (je !== 0 && pe !== null) {
          var h = pe, y = Yt;
          switch (je) {
            case 8:
              Zr(), f = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              dt.current === null && (t = !0);
              var A = je;
              if (je = 0, Yt = null, qi(e, h, y, A), n && Ni) {
                f = 0;
                break e;
              }
              break;
            default:
              A = je, je = 0, Yt = null, qi(e, h, y, A);
          }
        }
        Xy(), f = $e;
        break;
      } catch (C) {
        um(e, C);
      }
    while (!0);
    return t && e.shellSuspendCounter++, wn = qa = null, Ne = a, $.H = i, $.A = u, pe === null && (Ie = null, Se = 0, Su()), f;
  }
  function Xy() {
    for (; pe !== null; ) om(pe);
  }
  function Gy(e, t) {
    var n = Ne;
    Ne |= 2;
    var a = cm(), i = rm();
    Ie !== e || Se !== t ? (fs = null, os = Ut() + 500, wi(e, t)) : Ni = el(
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
              je = 0, Yt = null, qi(e, t, u, 1);
              break;
            case 2:
            case 9:
              if (fd(u)) {
                je = 0, Yt = null, fm(t);
                break;
              }
              t = function() {
                je !== 2 && je !== 9 || Ie !== e || (je = 7), On(e);
              }, u.then(t, t);
              break e;
            case 3:
              je = 7;
              break e;
            case 4:
              je = 5;
              break e;
            case 7:
              fd(u) ? (je = 0, Yt = null, fm(t)) : (je = 0, Yt = null, qi(e, t, u, 7));
              break;
            case 5:
              var f = null;
              switch (pe.tag) {
                case 26:
                  f = pe.memoizedState;
                case 5:
                case 27:
                  var h = pe;
                  if (f ? ng(f) : h.stateNode.complete) {
                    je = 0, Yt = null;
                    var y = h.sibling;
                    if (y !== null) pe = y;
                    else {
                      var A = h.return;
                      A !== null ? (pe = A, gs(A)) : pe = null;
                    }
                    break t;
                  }
              }
              je = 0, Yt = null, qi(e, t, u, 5);
              break;
            case 6:
              je = 0, Yt = null, qi(e, t, u, 6);
              break;
            case 8:
              Zr(), $e = 6;
              break e;
            default:
              throw Error(r(462));
          }
        }
        Qy();
        break;
      } catch (C) {
        um(e, C);
      }
    while (!0);
    return wn = qa = null, $.H = a, $.A = i, Ne = n, pe !== null ? 0 : (Ie = null, Se = 0, Su(), $e);
  }
  function Qy() {
    for (; pe !== null && !ov(); )
      om(pe);
  }
  function om(e) {
    var t = Oh(e.alternate, e, Yn);
    e.memoizedProps = e.pendingProps, t === null ? gs(e) : pe = t;
  }
  function fm(e) {
    var t = e, n = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = bh(
          n,
          t,
          t.pendingProps,
          t.type,
          void 0,
          Se
        );
        break;
      case 11:
        t = bh(
          n,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          Se
        );
        break;
      case 5:
        Jc(t);
        var a = t;
        a === st && (ve ? (Mu(a), a.tag === 5 && a.stateNode != null && (He = a.stateNode)) : (Mu(a), ve = !0));
      default:
        kh(n, t), t = pe = ed(t, Yn), t = Oh(n, t, Yn);
    }
    e.memoizedProps = e.pendingProps, t === null ? gs(e) : pe = t;
  }
  function qi(e, t, n, a) {
    wn = qa = null, Jc(t), Ti = null, pl = 0;
    var i = t.return;
    try {
      if (jy(
        e,
        i,
        t,
        n,
        Se
      )) {
        $e = 1, Qu(
          e,
          $t(n, e.current)
        ), pe = null;
        return;
      }
    } catch (u) {
      if (i !== null) throw pe = i, u;
      $e = 1, Qu(
        e,
        $t(n, e.current)
      ), pe = null;
      return;
    }
    t.flags & 32768 ? (ve || a === 1 ? e = !0 : Ni || (Se & 536870912) !== 0 ? e = !1 : (ma = e = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = dt.current, a !== null && a.tag === 13 && (a.flags |= 16384))), dm(t, e)) : gs(t);
  }
  function gs(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        dm(
          t,
          ma
        );
        return;
      }
      e = t.return;
      var n = Iy(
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
    $e === 0 && ($e = 5);
  }
  function dm(e, t) {
    do {
      var n = Hy(e.alternate, e);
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
    $e = 6, pe = null;
  }
  function hm(e, t, n, a, i, u, f, h, y, A, C, U) {
    e.cancelPendingCommit = null;
    do
      vs();
    while (Xe !== 0);
    if ((Ne & 6) !== 0) throw Error(r(327));
    if (t !== null) {
      if (t === e.current) throw Error(r(177));
      e === Ie && (pe = Ie = null, Se = 0), $a = t, hn = e, En = n, Br = i, nm = a, Ky(
        e,
        t,
        n,
        f,
        h,
        y,
        U
      );
    }
  }
  function Ky(e, t, n, a, i, u, f) {
    var h = t.lanes | t.childLanes;
    if (Hr = h, h |= xc, _v(
      e,
      n,
      h,
      a,
      i,
      u
    ), Di = null, (n & 335544064) === n ? (ji = Ty(e), a = 10262) : (ji = null, a = 10256), (t.subtreeFlags & a) !== 0 || (t.flags & a) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, e0(iu, function() {
      return Gr(), null;
    })) : (e.callbackNode = null, e.callbackPriority = 0), ts = !1, a = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || a) {
      a = $.T, $.T = null, i = ie.p, ie.p = 2, u = Ne, Ne |= 4;
      try {
        By(e, t, n);
      } finally {
        Ne = u, ie.p = i, $.T = a;
      }
    }
    Xe = 1, ts ? Ri = _0(
      f,
      e.containerInfo,
      ji,
      Vr,
      Lr,
      $y,
      Xr,
      Gr,
      Jy
    ) : (Vr(), Lr(), Xr());
  }
  function Jy(e) {
    if (Xe !== 0) {
      var t = hn.onRecoverableError;
      t(e, { componentStack: null });
    }
  }
  function $y() {
    Xe === 3 && (Xe = 0, Jh($a, hn), Xe = 4);
  }
  function Vr() {
    if (Xe === 1) {
      Xe = 0;
      var e = hn, t = $a, n = En, a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        a = $.T, $.T = null;
        var i = ie.p;
        ie.p = 2;
        var u = Ne;
        Ne |= 4;
        try {
          Nl = is = !1, Qh(t, e, n), n = io;
          var f = Lf(e.containerInfo), h = n.focusedElem, y = n.selectionRange;
          if (f !== h && h && h.ownerDocument && Vf(
            h.ownerDocument.documentElement,
            h
          )) {
            if (y !== null && pc(h)) {
              var A = y.start, C = y.end;
              if (C === void 0 && (C = A), "selectionStart" in h)
                h.selectionStart = A, h.selectionEnd = Math.min(
                  C,
                  h.value.length
                );
              else {
                var U = h.ownerDocument || document, T = U && U.defaultView || window;
                if (T.getSelection) {
                  var N = T.getSelection(), Y = h.textContent.length, J = Math.min(y.start, Y), fe = y.end === void 0 ? J : Math.min(y.end, Y);
                  !N.extend && J > fe && (f = fe, fe = J, J = f);
                  var x = Yf(
                    h,
                    J
                  ), b = Yf(
                    h,
                    fe
                  );
                  if (x && b && (N.rangeCount !== 1 || N.anchorNode !== x.node || N.anchorOffset !== x.offset || N.focusNode !== b.node || N.focusOffset !== b.offset)) {
                    var k = U.createRange();
                    k.setStart(x.node, x.offset), N.removeAllRanges(), J > fe ? (N.addRange(k), N.extend(b.node, b.offset)) : (k.setEnd(b.node, b.offset), N.addRange(k));
                  }
                }
              }
            }
            for (U = [], N = h; N = N.parentNode; )
              N.nodeType === 1 && U.push({
                element: N,
                left: N.scrollLeft,
                top: N.scrollTop
              });
            for (typeof h.focus == "function" && h.focus(), h = 0; h < U.length; h++) {
              var j = U[h];
              j.element.scrollLeft = j.left, j.element.scrollTop = j.top;
            }
          }
          Xi = !!ao, io = ao = null;
        } finally {
          Ne = u, ie.p = i, $.T = a;
        }
      }
      e.current = t, Xe = 2;
    }
  }
  function Lr() {
    if (Xe === 2) {
      Xe = 0;
      var e = hn, t = $a, n = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || n) {
        n = $.T, $.T = null;
        var a = ie.p;
        ie.p = 2;
        var i = Ne;
        Ne |= 4;
        try {
          Zh(e, t.alternate, t);
        } finally {
          Ne = i, ie.p = a, $.T = n;
        }
      }
      Xe = 3;
    }
  }
  function Xr() {
    if (Xe === 4 || Xe === 3) {
      Xe = 0;
      var e = Ri;
      Ri = null, fv();
      var t = hn, n = $a, a = En, i = nm, u = (a & 335544064) === a ? 10262 : 10256;
      if ((n.subtreeFlags & u) !== 0 || (n.flags & u) !== 0 ? Xe = 5 : (Xe = 0, $a = hn = null, mm(t, t.pendingLanes)), u = t.pendingLanes, u === 0 && (va = null), ec(a), n = n.stateNode, wt && typeof wt.onCommitFiberRoot == "function")
        try {
          wt.onCommitFiberRoot(
            Pi,
            n,
            void 0,
            (n.current.flags & 128) === 128
          );
        } catch {
        }
      if (i !== null) {
        n = $.T, u = ie.p, ie.p = 2, $.T = null;
        try {
          for (var f = t.onRecoverableError, h = 0; h < i.length; h++) {
            var y = i[h];
            f(y.value, {
              componentStack: y.stack
            });
          }
        } finally {
          $.T = n, ie.p = u;
        }
      }
      if (i = Di, f = ji, ji = null, i !== null && (Di = null, f === null && (f = []), e !== null))
        for (y = 0; y < i.length; y++)
          n = (0, i[y])(
            f
          ), n !== void 0 && e.finished.finally(n);
      (En & 3) !== 0 && vs(), On(t), u = t.pendingLanes, (a & 261930) !== 0 && (u & 42) !== 0 ? t === ds ? jl++ : (jl = 0, ds = t) : (jl = 0, ds = null), Ul(0);
    }
  }
  function mm(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, gl(t)));
  }
  function vs() {
    return Ri !== null && (Ri.skipTransition(), Ri = null), Vr(), Lr(), Xr(), Gr();
  }
  function Gr() {
    if (Xe !== 5) return !1;
    var e = hn, t = Hr;
    Hr = 0;
    var n = ec(En), a = $.T, i = ie.p;
    try {
      ie.p = 32 > n ? 32 : n, $.T = null, n = Br, Br = null;
      var u = hn, f = En;
      if (Xe = 0, $a = hn = null, En = 0, (Ne & 6) !== 0) throw Error(r(331));
      var h = Ne;
      if (Ne |= 4, Ph(u.current), $h(
        u,
        u.current,
        f,
        n
      ), Ne = h, Ul(0, !1), wt && typeof wt.onPostCommitFiberRoot == "function")
        try {
          wt.onPostCommitFiberRoot(Pi, u);
        } catch {
        }
      return !0;
    } finally {
      ie.p = i, $.T = a, mm(e, t);
    }
  }
  function gm(e, t, n) {
    t = $t(n, t), t = rr(e.stateNode, t, 2), e = ca(e, t, 2), e !== null && (tl(e, 2), On(e));
  }
  function Ue(e, t, n) {
    if (e.tag === 3)
      gm(e, e, n);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          gm(
            t,
            e,
            n
          );
          break;
        } else if (t.tag === 1) {
          var a = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (va === null || !va.has(a))) {
            e = $t(n, e), n = fh(2), a = ca(t, n, 2), a !== null && (dh(
              n,
              a,
              t,
              e
            ), tl(a, 2), On(a));
            break;
          }
        }
        t = t.return;
      }
  }
  function Qr(e, t, n) {
    var a = e.pingCache;
    if (a === null) {
      a = e.pingCache = new Vy();
      var i = /* @__PURE__ */ new Set();
      a.set(t, i);
    } else
      i = a.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), a.set(t, i));
    i.has(n) || (qr = !0, i.add(n), e = Fy.bind(null, e, t, n), t.then(e, e));
  }
  function Fy(e, t, n) {
    var a = e.pingCache;
    a !== null && a.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, Ie === e && (Se & n) === n && (($e === 4 || $e === 3 && (Se & 62914560) === Se && 300 > Ut() - rs) && (Ne & 2) === 0 ? wi(e, 0) : cs |= n, Ci === Se && (Ci = 0)), On(e);
  }
  function vm(e, t) {
    t === 0 && (t = ef()), e = ja(e, t), e !== null && (tl(e, t), On(e));
  }
  function Wy(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), vm(e, n);
  }
  function Py(e, t) {
    var n = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var a = e.stateNode, i = e.memoizedState;
        i !== null && (n = i.retryLane);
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
    a !== null && a.delete(t), vm(e, n);
  }
  function e0(e, t) {
    return $s(e, t);
  }
  var Ii = null, Hi = null, Kr = !1, ys = !1, Jr = !1, pa = 0;
  function On(e) {
    e !== Hi && e.next === null && (Hi === null ? Ii = Hi = e : Hi = Hi.next = e), ys = !0, Kr || (Kr = !0, n0());
  }
  function Ul(e, t) {
    if (!Jr && ys) {
      Jr = !0;
      do
        for (var n = !1, a = Ii; a !== null; ) {
          if (e !== 0) {
            var i = a.pendingLanes;
            if (i === 0) var u = 0;
            else {
              var f = a.suspendedLanes, h = a.pingedLanes;
              u = (1 << 31 - qt(42 | e) + 1) - 1, u &= i & ~(f & ~h), u = u & 201326741 ? u & 201326741 | 1 : u ? u | 2 : 0;
            }
            u !== 0 && (n = !0, _m(a, u));
          } else
            u = Se, u = cu(
              a,
              a === Ie ? u : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (u & 3) === 0 || el(a, u) || (n = !0, _m(a, u));
          a = a.next;
        }
      while (n);
      Jr = !1;
    }
  }
  function t0() {
    ym();
  }
  function ym() {
    ys = Kr = !1;
    var e = 0;
    pa !== 0 && h0() && (e = pa);
    for (var t = Ut(), n = null, a = Ii; a !== null; ) {
      var i = a.next, u = pm(a, t);
      u === 0 ? (a.next = null, n === null ? Ii = i : n.next = i, i === null && (Hi = n)) : (n = a, (e !== 0 || (u & 3) !== 0) && (ys = !0)), a = i;
    }
    Xe !== 0 && Xe !== 5 || Ul(e), pa !== 0 && (pa = 0);
  }
  function pm(e, t) {
    for (var n = e.suspendedLanes, a = e.pingedLanes, i = e.expirationTimes, u = e.pendingLanes & -62914561; 0 < u; ) {
      var f = 31 - qt(u), h = 1 << f, y = i[f];
      y === -1 ? ((h & n) === 0 || (h & a) !== 0) && (i[f] = bv(h, t)) : y <= t && (e.expiredLanes |= h), u &= ~h;
    }
    if (t = Ie, n = Se, n = cu(
      e,
      e === t ? n : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a = e.callbackNode, n === 0 || e === t && (je === 2 || je === 9) || e.cancelPendingCommit !== null)
      return a !== null && a !== null && Fs(a), e.callbackNode = null, e.callbackPriority = 0;
    if ((n & 3) === 0 || el(e, n)) {
      if (t = n & -n, t === e.callbackPriority) return t;
      switch (a !== null && Fs(a), ec(n)) {
        case 2:
        case 8:
          n = Fo;
          break;
        case 32:
          n = iu;
          break;
        case 268435456:
          n = Wo;
          break;
        default:
          n = iu;
      }
      return a = bm.bind(null, e), n = $s(n, a), e.callbackPriority = t, e.callbackNode = n, t;
    }
    return a !== null && a !== null && Fs(a), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function bm(e, t) {
    if (Xe !== 0 && Xe !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var n = e.callbackNode;
    if (vs() && e.callbackNode !== n)
      return null;
    var a = Se;
    return a = cu(
      e,
      e === Ie ? a : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a === 0 ? null : (im(e, a, t), pm(e, Ut()), e.callbackNode != null && e.callbackNode === n ? bm.bind(null, e) : null);
  }
  function _m(e, t) {
    if (vs()) return null;
    im(e, t, !0);
  }
  function n0() {
    g0(function() {
      (Ne & 6) !== 0 ? $s(
        $o,
        t0
      ) : ym();
    });
  }
  function $r() {
    if (pa === 0) {
      var e = Ba;
      e === 0 && (e = lu, lu <<= 1, (lu & 261888) === 0 && (lu = 256)), pa = e;
    }
    return pa;
  }
  function Sm(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : hu(e);
  }
  function a0(e, t, n, a, i) {
    if (t === "submit" && n && n.stateNode === i) {
      var u = Sm(
        (i[Ot] || null).action
      ), f = a.submitter;
      f && (t = (t = f[Ot] || null) ? Sm(t.formAction) : f.getAttribute("formAction"), t !== null && (u = t, f = null));
      var h = new yu(
        "action",
        "action",
        null,
        a,
        i
      );
      e.push({
        event: h,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (pa !== 0) {
                  var y = new FormData(i, f);
                  ir(
                    n,
                    {
                      pending: !0,
                      data: y,
                      method: i.method,
                      action: u
                    },
                    null,
                    y
                  );
                }
              } else
                typeof u == "function" && (h.preventDefault(), y = new FormData(i, f), ir(
                  n,
                  {
                    pending: !0,
                    data: y,
                    method: i.method,
                    action: u
                  },
                  u,
                  y
                ));
            },
            currentTarget: i
          }
        ]
      });
    }
  }
  for (var Fr = 0; Fr < Tc.length; Fr++) {
    var Wr = Tc[Fr], i0 = Wr.toLowerCase(), l0 = Wr[0].toUpperCase() + Wr.slice(1);
    rn(
      i0,
      "on" + l0
    );
  }
  rn(Qf, "onAnimationEnd"), rn(Kf, "onAnimationIteration"), rn(Jf, "onAnimationStart"), rn("dblclick", "onDoubleClick"), rn("focusin", "onFocus"), rn("focusout", "onBlur"), rn(my, "onTransitionRun"), rn(gy, "onTransitionStart"), rn(vy, "onTransitionCancel"), rn($f, "onTransitionEnd"), si("onMouseEnter", ["mouseout", "mouseover"]), si("onMouseLeave", ["mouseout", "mouseover"]), si("onPointerEnter", ["pointerout", "pointerover"]), si("onPointerLeave", ["pointerout", "pointerover"]), Ca(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), Ca(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), Ca("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), Ca(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), Ca(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), Ca(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var wl = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), u0 = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(wl)
  );
  function Tm(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var a = e[n], i = a.event;
      a = a.listeners;
      e: {
        var u = void 0;
        if (t)
          for (var f = a.length - 1; 0 <= f; f--) {
            var h = a[f], y = h.instance, A = h.currentTarget;
            if (h = h.listener, y !== u && i.isPropagationStopped())
              break e;
            u = h, i.currentTarget = A;
            try {
              u(i);
            } catch (C) {
              _u(C);
            }
            i.currentTarget = null, u = y;
          }
        else
          for (f = 0; f < a.length; f++) {
            if (h = a[f], y = h.instance, A = h.currentTarget, h = h.listener, y !== u && i.isPropagationStopped())
              break e;
            u = h, i.currentTarget = A;
            try {
              u(i);
            } catch (C) {
              _u(C);
            }
            i.currentTarget = null, u = y;
          }
      }
    }
  }
  function be(e, t) {
    var n = t[sf];
    n === void 0 && (n = t[sf] = /* @__PURE__ */ new Set());
    var a = e + "__bubble";
    n.has(a) || (xm(t, e, 2, !1), n.add(a));
  }
  function Pr(e, t, n) {
    var a = 0;
    t && (a |= 4), xm(
      n,
      e,
      a,
      t
    );
  }
  var ps = "_reactListening" + Math.random().toString(36).slice(2);
  function eo(e) {
    if (!e[ps]) {
      e[ps] = !0, of.forEach(function(n) {
        n !== "selectionchange" && (u0.has(n) || Pr(n, !1, e), Pr(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[ps] || (t[ps] = !0, Pr("selectionchange", !1, t));
    }
  }
  function xm(e, t, n, a) {
    switch (dg(t)) {
      case 2:
        var i = W0;
        break;
      case 8:
        i = P0;
        break;
      default:
        i = So;
    }
    n = i.bind(
      null,
      t,
      n,
      e
    ), i = void 0, !cc || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), a ? i !== void 0 ? e.addEventListener(t, n, {
      capture: !0,
      passive: i
    }) : e.addEventListener(t, n, !0) : i !== void 0 ? e.addEventListener(t, n, {
      passive: i
    }) : e.addEventListener(t, n, !1);
  }
  function to(e, t, n, a, i) {
    var u = a;
    if ((t & 1) === 0 && (t & 2) === 0 && a !== null)
      e: for (; ; ) {
        if (a === null) return;
        var f = a.tag;
        if (f === 3 || f === 4) {
          var h = a.stateNode.containerInfo;
          if (h === i) break;
          if (f === 4)
            for (f = a.return; f !== null; ) {
              var y = f.tag;
              if ((y === 3 || y === 4) && f.stateNode.containerInfo === i)
                return;
              f = f.return;
            }
          for (; h !== null; ) {
            if (f = Na(h), f === null) return;
            if (y = f.tag, y === 5 || y === 6 || y === 26 || y === 27) {
              a = u = f;
              continue e;
            }
            h = h.parentNode;
          }
        }
        a = a.return;
      }
    xf(function() {
      var A = u, C = uc(n), U = [];
      e: {
        var T = Ff.get(e);
        if (T !== void 0) {
          var N = yu, Y = e;
          switch (e) {
            case "keypress":
              if (gu(n) === 0) break e;
            case "keydown":
            case "keyup":
              N = Lv;
              break;
            case "focusin":
              Y = "focus", N = dc;
              break;
            case "focusout":
              Y = "blur", N = dc;
              break;
            case "beforeblur":
            case "afterblur":
              N = dc;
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
              N = Of;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              N = Rv;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              N = Jv;
              break;
            case Qf:
            case Kf:
            case Jf:
              N = Uv;
              break;
            case $f:
              N = Fv;
              break;
            case "scroll":
            case "scrollend":
              N = Nv;
              break;
            case "wheel":
              N = Pv;
              break;
            case "copy":
            case "cut":
            case "paste":
              N = qv;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              N = kf;
              break;
            case "submit":
              N = Qv;
              break;
            case "toggle":
            case "beforetoggle":
              N = ty;
          }
          var J = (t & 4) !== 0, fe = !J && (e === "scroll" || e === "scrollend"), x = J ? T !== null ? T + "Capture" : null : T;
          J = [];
          for (var b = A, k; b !== null; ) {
            var j = b;
            if (k = j.stateNode, j = j.tag, j !== 5 && j !== 26 && j !== 27 || k === null || x === null || (j = il(b, x), j != null && J.push(
              ql(b, j, k)
            )), fe) break;
            b = b.return;
          }
          0 < J.length && (T = new N(
            T,
            Y,
            null,
            n,
            C
          ), U.push({ event: T, listeners: J }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (N = e === "mouseover" || e === "pointerover", T = e === "mouseout" || e === "pointerout", N && n !== lc && (Y = n.relatedTarget || n.fromElement) && (Na(Y) || Y[ii]))
            break e;
          (T || N) && (Y = C.window === C ? C : (N = C.ownerDocument) ? N.defaultView || N.parentWindow : window, T ? (N = n.relatedTarget || n.toElement, T = A, N = N ? Na(N) : null, N !== null && (fe = d(N), J = N.tag, N !== fe || J !== 5 && J !== 27 && J !== 6) && (N = null)) : (T = null, N = A), T !== N && (J = Of, j = "onMouseLeave", x = "onMouseEnter", b = "mouse", (e === "pointerout" || e === "pointerover") && (J = kf, j = "onPointerLeave", x = "onPointerEnter", b = "pointer"), fe = T == null ? Y : al(T), k = N == null ? Y : al(N), Y = new J(
            j,
            b + "leave",
            T,
            n,
            C
          ), Y.target = fe, Y.relatedTarget = k, j = null, Na(C) === A && (J = new J(
            x,
            b + "enter",
            N,
            n,
            C
          ), J.target = k, J.relatedTarget = fe, j = J), fe = j, J = T && N ? Ge(
            T,
            N,
            s0
          ) : null, T !== null && Am(
            U,
            Y,
            T,
            J,
            !1
          ), N !== null && fe !== null && Am(
            U,
            fe,
            N,
            J,
            !0
          )));
        }
        e: {
          if (T = A ? al(A) : window, N = T.nodeName && T.nodeName.toLowerCase(), N === "select" || N === "input" && T.type === "file")
            var X = wf;
          else if (jf(T))
            if (qf)
              X = fy;
            else {
              X = ry;
              var Te = cy;
            }
          else
            N = T.nodeName, !N || N.toLowerCase() !== "input" || T.type !== "checkbox" && T.type !== "radio" ? A && ic(A.elementType) && (X = wf) : X = oy;
          if (X && (X = X(e, A))) {
            Uf(
              U,
              X,
              n,
              C
            );
            break e;
          }
          Te && Te(e, T, A);
        }
        switch (Te = A ? al(A) : window, e) {
          case "focusin":
            (jf(Te) || Te.contentEditable === "true") && (hi = Te, bc = A, dl = null);
            break;
          case "focusout":
            dl = bc = hi = null;
            break;
          case "mousedown":
            _c = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            _c = !1, Xf(U, n, C);
            break;
          case "selectionchange":
            if (hy) break;
          case "keydown":
          case "keyup":
            Xf(U, n, C);
        }
        var ee;
        if (mc)
          e: {
            switch (e) {
              case "compositionstart":
                var ae = "onCompositionStart";
                break e;
              case "compositionend":
                ae = "onCompositionEnd";
                break e;
              case "compositionupdate":
                ae = "onCompositionUpdate";
                break e;
            }
            ae = void 0;
          }
        else
          di ? Rf(e, n) && (ae = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (ae = "onCompositionStart");
        ae && (zf && n.locale !== "ko" && (di || ae !== "onCompositionStart" ? ae === "onCompositionEnd" && di && (ee = Af()) : (Pn = C, rc = "value" in Pn ? Pn.value : Pn.textContent, di = !0)), Te = bs(A, ae), 0 < Te.length && (ae = new Mf(
          ae,
          e,
          null,
          n,
          C
        ), U.push({ event: ae, listeners: Te }), ee ? ae.data = ee : (ee = Df(n), ee !== null && (ae.data = ee)))), (ee = ay ? iy(e, n) : ly(e, n)) && (ae = bs(A, "onBeforeInput"), 0 < ae.length && (Te = new Mf(
          "onBeforeInput",
          "beforeinput",
          null,
          n,
          C
        ), U.push({
          event: Te,
          listeners: ae
        }), Te.data = ee)), a0(
          U,
          e,
          A,
          n,
          C
        );
      }
      Tm(U, t);
    });
  }
  function ql(e, t, n) {
    return {
      instance: e,
      listener: t,
      currentTarget: n
    };
  }
  function bs(e, t) {
    for (var n = t + "Capture", a = []; e !== null; ) {
      var i = e, u = i.stateNode;
      if (i = i.tag, i !== 5 && i !== 26 && i !== 27 || u === null || (i = il(e, n), i != null && a.unshift(
        ql(e, i, u)
      ), i = il(e, t), i != null && a.push(
        ql(e, i, u)
      )), e.tag === 3) return a;
      e = e.return;
    }
    return [];
  }
  function s0(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function Am(e, t, n, a, i) {
    for (var u = t._reactName, f = []; n !== null && n !== a; ) {
      var h = n, y = h.alternate, A = h.stateNode;
      if (h = h.tag, y !== null && y === a) break;
      h !== 5 && h !== 26 && h !== 27 || A === null || (y = A, i ? (A = il(n, u), A != null && f.unshift(
        ql(n, A, y)
      )) : i || (A = il(n, u), A != null && f.push(
        ql(n, A, y)
      ))), n = n.return;
    }
    f.length !== 0 && e.push({ event: t, listeners: f });
  }
  var c0 = /\\r\\n?/g, r0 = /\\u0000|\\uFFFD/g;
  function Em(e) {
    return (typeof e == "string" ? e : "" + e).replace(c0, \`
\`).replace(r0, "");
  }
  function Om(e, t) {
    return t = Em(t), Em(e) === t;
  }
  function we(e, t, n, a, i, u) {
    switch (n) {
      case "children":
        if (typeof a == "string")
          t === "body" || t === "textarea" && a === "" || ri(e, a);
        else if (typeof a == "number" || typeof a == "bigint")
          t !== "body" && ri(e, "" + a);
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
        Sf(e, a, u);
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
          typeof u == "function" && (n === "formAction" ? (t !== "input" && we(e, t, "name", i.name, i, null), we(
            e,
            t,
            "formEncType",
            i.formEncType,
            i,
            null
          ), we(
            e,
            t,
            "formMethod",
            i.formMethod,
            i,
            null
          ), we(
            e,
            t,
            "formTarget",
            i.formTarget,
            i,
            null
          )) : (we(e, t, "encType", i.encType, i, null), we(e, t, "method", i.method, i, null), we(e, t, "target", i.target, i, null)));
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
            if (i.children != null) throw Error(r(60));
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
        Nn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        Nn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        Nn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        Nn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        Nn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        Nn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        Nn(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        Nn(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        Nn(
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
          n = kv.get(n) || n, fu(e, n, a);
        else return;
    }
    ze = !0;
  }
  function no(e, t, n, a, i, u) {
    switch (n) {
      case "style":
        Sf(e, a, u);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(r(61));
          if (n = a.__html, n != null) {
            if (i.children != null) throw Error(r(60));
            u?.__html !== n && (e.innerHTML = n);
          }
        }
        break;
      case "children":
        if (typeof a == "string") ri(e, a);
        else if (typeof a == "number" || typeof a == "bigint")
          ri(e, "" + a);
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
        if (!ff.hasOwnProperty(n))
          e: {
            if (n[0] === "o" && n[1] === "n" && (i = n.endsWith("Capture"), u = n.slice(2, i ? n.length - 7 : void 0), t = e[Ot] || null, t = t != null ? t[n] : null, typeof t == "function" && e.removeEventListener(u, t, i), typeof a == "function")) {
              typeof t != "function" && t !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(u, a, i);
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
        var a = !1, i = !1, u;
        for (u in n)
          if (n.hasOwnProperty(u)) {
            var f = n[u];
            if (f != null)
              switch (u) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  i = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(r(137, t));
                default:
                  we(e, t, u, f, n, null);
              }
          }
        i && we(e, t, "srcSet", n.srcSet, n, null), a && we(e, t, "src", n.src, n, null);
        return;
      case "input":
        be("invalid", e);
        var h = u = f = i = null, y = null, A = null;
        for (a in n)
          if (n.hasOwnProperty(a)) {
            var C = n[a];
            if (C != null)
              switch (a) {
                case "name":
                  i = C;
                  break;
                case "type":
                  f = C;
                  break;
                case "checked":
                  y = C;
                  break;
                case "defaultChecked":
                  A = C;
                  break;
                case "value":
                  u = C;
                  break;
                case "defaultValue":
                  h = C;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (C != null)
                    throw Error(r(137, t));
                  break;
                default:
                  we(e, t, a, C, n, null);
              }
          }
        yf(
          e,
          u,
          h,
          y,
          A,
          f,
          i,
          !1
        );
        return;
      case "select":
        be("invalid", e), a = f = u = null;
        for (i in n)
          if (n.hasOwnProperty(i) && (h = n[i], h != null))
            switch (i) {
              case "value":
                u = h;
                break;
              case "defaultValue":
                f = h;
                break;
              case "multiple":
                a = h;
              default:
                we(e, t, i, h, n, null);
            }
        t = u, n = f, e.multiple = !!a, t != null ? ci(e, !!a, t, !1) : n != null && ci(e, !!a, n, !0);
        return;
      case "textarea":
        be("invalid", e), u = i = a = null;
        for (f in n)
          if (n.hasOwnProperty(f) && (h = n[f], h != null))
            switch (f) {
              case "value":
                a = h;
                break;
              case "defaultValue":
                i = h;
                break;
              case "children":
                u = h;
                break;
              case "dangerouslySetInnerHTML":
                if (h != null) throw Error(r(91));
                break;
              default:
                we(e, t, f, h, n, null);
            }
        bf(e, a, i, u);
        return;
      case "option":
        for (y in n)
          n.hasOwnProperty(y) && (a = n[y], a != null) && (y === "selected" ? e.selected = a && typeof a != "function" && typeof a != "symbol" : we(e, t, y, a, n, null));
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
        for (a = 0; a < wl.length; a++)
          be(wl[a], e);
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
        for (A in n)
          if (n.hasOwnProperty(A) && (a = n[A], a != null))
            switch (A) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(r(137, t));
              default:
                we(e, t, A, a, n, null);
            }
        return;
      default:
        if (ic(t)) {
          for (C in n)
            n.hasOwnProperty(C) && (a = n[C], a !== void 0 && no(
              e,
              t,
              C,
              a,
              n,
              void 0
            ));
          return;
        }
    }
    for (h in n)
      n.hasOwnProperty(h) && (a = n[h], a != null && we(e, t, h, a, n, null));
  }
  var o0 = {};
  function f0(e, t, n, a) {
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
        var i = null, u = null, f = null, h = null, y = null, A = null, C = null;
        for (N in n) {
          var U = n[N];
          if (n.hasOwnProperty(N) && U != null)
            switch (N) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                y = U;
              default:
                a.hasOwnProperty(N) || we(e, t, N, null, a, U);
            }
        }
        for (var T in a) {
          var N = a[T];
          if (U = n[T], a.hasOwnProperty(T) && (N != null || U != null))
            switch (T) {
              case "type":
                N !== U && (ze = !0), u = N;
                break;
              case "name":
                N !== U && (ze = !0), i = N;
                break;
              case "checked":
                N !== U && (ze = !0), A = N;
                break;
              case "defaultChecked":
                N !== U && (ze = !0), C = N;
                break;
              case "value":
                N !== U && (ze = !0), f = N;
                break;
              case "defaultValue":
                N !== U && (ze = !0), h = N;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (N != null)
                  throw Error(r(137, t));
                break;
              default:
                N !== U && we(
                  e,
                  t,
                  T,
                  N,
                  a,
                  U
                );
            }
        }
        nc(
          e,
          f,
          h,
          y,
          A,
          C,
          u,
          i
        );
        return;
      case "select":
        N = f = h = T = null;
        for (u in n)
          if (y = n[u], n.hasOwnProperty(u) && y != null)
            switch (u) {
              case "value":
                break;
              case "multiple":
                N = y;
              default:
                a.hasOwnProperty(u) || we(
                  e,
                  t,
                  u,
                  null,
                  a,
                  y
                );
            }
        for (i in a)
          if (u = a[i], y = n[i], a.hasOwnProperty(i) && (u != null || y != null))
            switch (i) {
              case "value":
                u !== y && (ze = !0), T = u;
                break;
              case "defaultValue":
                u !== y && (ze = !0), h = u;
                break;
              case "multiple":
                u !== y && (ze = !0), f = u;
              default:
                u !== y && we(
                  e,
                  t,
                  i,
                  u,
                  a,
                  y
                );
            }
        t = h, n = f, a = N, T != null ? ci(e, !!n, T, !1) : !!a != !!n && (t != null ? ci(e, !!n, t, !0) : ci(e, !!n, n ? [] : "", !1));
        return;
      case "textarea":
        N = T = null;
        for (h in n)
          if (i = n[h], n.hasOwnProperty(h) && i != null && !a.hasOwnProperty(h))
            switch (h) {
              case "value":
                break;
              case "children":
                break;
              default:
                we(e, t, h, null, a, i);
            }
        for (f in a)
          if (i = a[f], u = n[f], a.hasOwnProperty(f) && (i != null || u != null))
            switch (f) {
              case "value":
                i !== u && (ze = !0), T = i;
                break;
              case "defaultValue":
                i !== u && (ze = !0), N = i;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (i != null) throw Error(r(91));
                break;
              default:
                i !== u && we(e, t, f, i, a, u);
            }
        pf(e, T, N);
        return;
      case "option":
        for (var Y in n)
          T = n[Y], n.hasOwnProperty(Y) && T != null && !a.hasOwnProperty(Y) && (Y === "selected" ? e.selected = !1 : we(
            e,
            t,
            Y,
            null,
            a,
            T
          ));
        for (y in a)
          T = a[y], N = n[y], a.hasOwnProperty(y) && T !== N && (T != null || N != null) && (y === "selected" ? (T !== N && (ze = !0), e.selected = T && typeof T != "function" && typeof T != "symbol") : we(
            e,
            t,
            y,
            T,
            a,
            N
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
          T = n[J], n.hasOwnProperty(J) && T != null && !a.hasOwnProperty(J) && we(e, t, J, null, a, T);
        for (A in a)
          if (T = a[A], N = n[A], a.hasOwnProperty(A) && T !== N && (T != null || N != null))
            switch (A) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (T != null)
                  throw Error(r(137, t));
                break;
              default:
                we(
                  e,
                  t,
                  A,
                  T,
                  a,
                  N
                );
            }
        return;
      default:
        if (ic(t)) {
          for (var fe in n)
            T = n[fe], n.hasOwnProperty(fe) && T !== void 0 && !a.hasOwnProperty(fe) && no(
              e,
              t,
              fe,
              void 0,
              a,
              T
            );
          for (C in a)
            T = a[C], N = n[C], !a.hasOwnProperty(C) || T === N || T === void 0 && N === void 0 || no(
              e,
              t,
              C,
              T,
              a,
              N
            );
          return;
        }
    }
    for (var x in n)
      T = n[x], n.hasOwnProperty(x) && T != null && !a.hasOwnProperty(x) && we(e, t, x, null, a, T);
    for (U in a)
      T = a[U], N = n[U], !a.hasOwnProperty(U) || T === N || T == null && N == null || we(e, t, U, T, a, N);
  }
  function Mm(e) {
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
  function d0() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), a = 0; a < n.length; a++) {
        var i = n[a], u = i.transferSize, f = i.initiatorType, h = i.duration;
        if (u && h && Mm(f)) {
          for (f = 0, h = i.responseEnd, a += 1; a < n.length; a++) {
            var y = n[a], A = y.startTime;
            if (A > h) break;
            var C = y.transferSize, U = y.initiatorType;
            C && Mm(U) && (y = y.responseEnd, f += C * (y < h ? 1 : (h - A) / (y - A)));
          }
          if (--a, t += 8 * (u + f) / (i.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var ao = null, io = null;
  function Il(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function km(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function zm(e, t) {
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
  function Nm(e, t, n, a) {
    return n = Il(
      n
    ).createElement(e), n[ot] = a, n[Ot] = t, gt(n, e, t), ut(n), n;
  }
  function lo(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var uo = null;
  function h0() {
    var e = window.event;
    return e && e.type === "popstate" ? e === uo ? !1 : (uo = e, !0) : (uo = null, !1);
  }
  var so = typeof setTimeout == "function" ? setTimeout : void 0, m0 = typeof clearTimeout == "function" ? clearTimeout : void 0, Cm = typeof Promise == "function" ? Promise : void 0, Rm = typeof requestAnimationFrame == "function" ? requestAnimationFrame : so, g0 = typeof queueMicrotask == "function" ? queueMicrotask : typeof Cm < "u" ? function(e) {
    return Cm.resolve(null).then(e).catch(v0);
  } : so;
  function v0(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function ba(e) {
    return e === "head";
  }
  function Dm(e, t) {
    var n = t, a = 0;
    do {
      var i = n.nextSibling;
      if (e.removeChild(n), i && i.nodeType === 8)
        if (n = i.data, n === "/$" || n === "/&") {
          if (a === 0) {
            e.removeChild(i), Gi(t);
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
            u[nl] || h === "SCRIPT" || h === "STYLE" || h === "LINK" && u.rel.toLowerCase() === "stylesheet" || n.removeChild(u), u = f;
          }
        } else
          n === "body" && vo(e.ownerDocument.body);
      n = i;
    } while (n);
    Gi(t);
  }
  function jm(e, t) {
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
  function Um(e, t, n) {
    if (t = CSS.escape(t) !== t ? "r-" + btoa(t).replace(/=/g, "") : t, e.style.viewTransitionName = t, n != null && (e.style.viewTransitionClass = n), n = getComputedStyle(e), n.display === "inline") {
      if (t = e.getClientRects(), t.length === 1) var a = 1;
      else
        for (var i = a = 0; i < t.length; i++) {
          var u = t[i];
          0 < u.width && 0 < u.height && a++;
        }
      a === 1 && (e = e.style, e.display = t.length === 1 ? "inline-block" : "block", e.marginTop = "-" + n.paddingTop, e.marginBottom = "-" + n.paddingBottom);
    }
  }
  function wm(e, t) {
    e = e.style, t = t.style;
    var n = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    e.viewTransitionName = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), n = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, e.viewTransitionClass = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (n = t.display, e.display = n == null || typeof n == "boolean" ? "" : n, n = t.margin, n != null ? e.margin = n : (n = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = n == null || typeof n == "boolean" ? "" : n, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function y0(e, t, n) {
    return n = n.ownerDocument.defaultView, {
      rect: e,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= e.bottom && 0 <= e.right && e.top <= n.innerHeight && e.left <= n.innerWidth
    };
  }
  function co(e) {
    var t = e.getBoundingClientRect(), n = getComputedStyle(e);
    return y0(t, n, e);
  }
  function p0(e) {
    return e.documentElement.clientHeight;
  }
  function b0(e) {
    this.addEventListener("load", e), this.addEventListener("error", e);
  }
  function _0(e, t, n, a, i, u, f, h, y) {
    var A = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var C = A.startViewTransition({
        update: function() {
          var T = A.defaultView, N = T.navigation && T.navigation.transition, Y = A.fonts.status;
          a();
          var J = [];
          if (Y === "loaded" && (p0(A), A.fonts.status === "loading" && J.push(A.fonts.ready)), Y = J.length, e !== null)
            for (var fe = e.suspenseyImages, x = 0, b = 0; b < fe.length; b++) {
              var k = fe[b];
              if (!k.complete) {
                var j = k.getBoundingClientRect();
                if (0 < j.bottom && 0 < j.right && j.top < T.innerHeight && j.left < T.innerWidth) {
                  if (x += ag(k), x > Ts) {
                    J.length = Y;
                    break;
                  }
                  k = new Promise(
                    b0.bind(k)
                  ), J.push(k);
                }
              }
            }
          if (0 < J.length)
            return T = Promise.race([
              Promise.all(J),
              new Promise(function(X) {
                return setTimeout(X, 500);
              })
            ]).then(i, i), (N ? Promise.allSettled([N.finished, T]) : T).then(u, u);
          if (i(), N)
            return N.finished.then(
              u,
              u
            );
          u();
        },
        types: n
      });
      A.__reactViewTransition = C;
      var U = [];
      return C.ready.then(
        function() {
          for (var T = A.documentElement.getAnimations({
            subtree: !0
          }), N = 0; N < T.length; N++) {
            var Y = T[N], J = Y.effect, fe = J.pseudoElement;
            if (fe != null && fe.startsWith("::view-transition")) {
              U.push(Y), Y = J.getKeyframes();
              for (var x = fe = void 0, b = !0, k = 0; k < Y.length; k++) {
                var j = Y[k], X = j.width;
                if (fe === void 0) fe = X;
                else if (fe !== X) {
                  b = !1;
                  break;
                }
                if (X = j.height, x === void 0) x = X;
                else if (x !== X) {
                  b = !1;
                  break;
                }
                delete j.width, delete j.height, j.transform === "none" && delete j.transform;
              }
              b && fe !== void 0 && x !== void 0 && (J.setKeyframes(Y), b = getComputedStyle(
                J.target,
                J.pseudoElement
              ), b.width !== fe || b.height !== x) && (b = Y[0], b.width = fe, b.height = x, b = Y[Y.length - 1], b.width = fe, b.height = x, J.setKeyframes(Y));
            }
          }
          f();
        },
        function(T) {
          A.__reactViewTransition === C && (A.__reactViewTransition = null);
          try {
            typeof T == "object" && T !== null && T.name === "InvalidStateError" && (T.message === "View transition was skipped because document visibility state is hidden." || T.message === "Skipping view transition because document visibility state has become hidden." || T.message === "Skipping view transition because viewport size changed." || T.message === "Transition was aborted because of invalid state") && (T = null), T !== null && y(T);
          } finally {
            a(), i(), f();
          }
        }
      ), C.finished.finally(function() {
        for (var T = 0; T < U.length; T++)
          U[T].cancel();
        A.__reactViewTransition === C && (A.__reactViewTransition = null), h();
      }), C;
    } catch {
      return a(), i(), f(), null;
    }
  }
  function Fa(e, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
  }
  Fa.prototype.animate = function(e, t) {
    return t = typeof t == "number" ? { duration: t } : ne({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
  }, Fa.prototype.getAnimations = function() {
    for (var e = this._scope, t = this._selector, n = e.getAnimations({ subtree: !0 }), a = [], i = 0; i < n.length; i++) {
      var u = n[i].effect;
      u !== null && u.target === e && u.pseudoElement === t && a.push(n[i]);
    }
    return a;
  }, Fa.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function qm(e) {
    return {
      name: e,
      group: new Fa("group", e),
      imagePair: new Fa("image-pair", e),
      old: new Fa("old", e),
      new: new Fa("new", e)
    };
  }
  function Xt(e) {
    this._fragmentFiber = e, this._observers = this._eventListeners = null;
  }
  Xt.prototype.addEventListener = function(e, t, n) {
    var a = null, i = null;
    if (!(n != null && typeof n != "boolean" && (a = n.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var u = this._eventListeners;
      if (Hm(u, e, t, n) === -1) {
        var f = this, h = t;
        n != null && typeof n != "boolean" && n.once === !0 && (h = function(y) {
          f.removeEventListener(
            e,
            t,
            n
          ), typeof t == "function" ? t.call(this, y) : t.handleEvent(y);
        }), a !== null && (i = f.removeEventListener.bind(
          f,
          e,
          t,
          n
        ), a.addEventListener("abort", i, { once: !0 }), i = a.removeEventListener.bind(a, "abort", i)), a = Bi(n), u.push({
          type: e,
          listener: t,
          optionsOrUseCapture: n,
          attachedListener: h,
          cleanup: i
        }), v(
          this._fragmentFiber.child,
          !1,
          S0,
          e,
          h,
          a
        );
      }
      this._eventListeners = u;
    }
  };
  function S0(e, t, n, a) {
    return H(e).addEventListener(
      t,
      n,
      a
    ), !1;
  }
  Xt.prototype.removeEventListener = function(e, t, n) {
    var a = this._eventListeners;
    if (a !== null && (t = Hm(
      a,
      e,
      t,
      n
    ), t !== -1)) {
      var i = a[t];
      n = i.attachedListener;
      var u = i.cleanup;
      i = Bi(i.optionsOrUseCapture), v(
        this._fragmentFiber.child,
        !1,
        T0,
        e,
        n,
        i
      ), a.splice(t, 1), u !== null && u();
    }
  };
  function T0(e, t, n, a) {
    return H(e).removeEventListener(
      t,
      n,
      a
    ), !1;
  }
  function Bi(e) {
    return e != null && typeof e != "boolean" && (e.once === !0 || e.signal instanceof AbortSignal) ? { capture: e.capture, passive: e.passive } : e;
  }
  function Im(e) {
    return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
  }
  function Hm(e, t, n, a) {
    if (e.length === 0) return -1;
    a = Im(a);
    for (var i = 0; i < e.length; i++) {
      var u = e[i];
      if (u.type === t && u.listener === n && Im(u.optionsOrUseCapture) === a)
        return i;
    }
    return -1;
  }
  Xt.prototype.dispatchEvent = function(e) {
    var t = E(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = H(t);
    var n = this._eventListeners;
    if (n !== null && 0 < n.length || !e.bubbles) {
      var a = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (n)
        for (var i = 0; i < n.length; i++) {
          var u = n[i];
          a.addEventListener(
            u.type,
            u.attachedListener,
            Bi(u.optionsOrUseCapture)
          );
        }
      if (t.appendChild(a), e = a.dispatchEvent(e), n)
        for (i = 0; i < n.length; i++)
          u = n[i], a.removeEventListener(
            u.type,
            u.attachedListener,
            Bi(u.optionsOrUseCapture)
          );
      return t.removeChild(a), e;
    }
    return t.dispatchEvent(e);
  }, Xt.prototype.focus = function(e) {
    v(
      this._fragmentFiber.child,
      !0,
      Bm,
      e,
      void 0,
      void 0
    );
  };
  function Bm(e, t) {
    return e.tag === 6 ? !1 : (e = H(e), j0(e, t));
  }
  Xt.prototype.focusLast = function(e) {
    var t = [];
    v(
      this._fragmentFiber.child,
      !0,
      ro,
      t,
      void 0,
      void 0
    );
    for (var n = t.length - 1; 0 <= n && !Bm(t[n], e); n--) ;
  };
  function ro(e, t) {
    return t.push(e), !1;
  }
  Xt.prototype.blur = function() {
    var e = E(
      this._fragmentFiber
    );
    e !== null && (e = H(e), e = Il(e).activeElement, e !== null && v(
      this._fragmentFiber.child,
      !1,
      x0,
      e,
      void 0,
      void 0
    ));
  };
  function x0(e, t) {
    return e.tag === 6 ? !1 : (e = H(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
  }
  Xt.prototype.observeUsing = function(e) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), v(
      this._fragmentFiber.child,
      !1,
      A0,
      e,
      void 0,
      void 0
    );
  };
  function A0(e, t) {
    return e.tag === 6 || (e = H(e), t.observe(e)), !1;
  }
  Xt.prototype.unobserveUsing = function(e) {
    var t = this._observers;
    if (t !== null && t.has(e)) {
      t.delete(e), v(
        this._fragmentFiber.child,
        !1,
        E0,
        e,
        void 0,
        void 0
      );
      for (var n = t = 0; n < mn.length; n++) {
        var a = mn[n];
        a.fragmentInstance === this && a.observer === e ? e.unobserve(a.instance) : mn[t++] = a;
      }
      mn.length = t;
    }
  };
  function E0(e, t) {
    return e.tag === 6 || (e = H(e), t.unobserve(e)), !1;
  }
  var mn = [], oo = !1;
  function O0(e, t, n) {
    mn.push({
      fragmentInstance: e,
      observer: t,
      instance: n
    }), oo || (oo = !0, U0(function() {
      oo = !1;
      var a = mn;
      mn = [];
      for (var i = 0; i < a.length; i++) {
        var u = a[i];
        u.observer.unobserve(u.instance);
      }
    }));
  }
  Xt.prototype.getClientRects = function() {
    var e = [];
    return v(
      this._fragmentFiber.child,
      !1,
      M0,
      e,
      void 0,
      void 0
    ), e;
  };
  function M0(e, t) {
    if (e.tag === 6) {
      e = e.stateNode;
      var n = e.ownerDocument.createRange();
      n.selectNodeContents(e), t.push.apply(t, n.getClientRects());
    } else
      e = H(e), t.push.apply(t, e.getClientRects());
    return !1;
  }
  Xt.prototype.getRootNode = function(e) {
    var t = E(
      this._fragmentFiber
    );
    return t === null ? this : H(t).getRootNode(e);
  }, Xt.prototype.compareDocumentPosition = function(e) {
    var t = E(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var n = [];
    v(
      this._fragmentFiber.child,
      !1,
      ro,
      n,
      void 0,
      void 0
    );
    var a = H(t);
    if (n.length === 0) {
      if (n = a, R(this._fragmentFiber)) {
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
      var i = a = n.compareDocumentPosition(e);
      return n === e ? i = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (n = z(t)[1], n === null ? i = Node.DOCUMENT_POSITION_PRECEDING : (e = H(n).compareDocumentPosition(
        e
      ), i = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), i |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = H(n[0]), i = H(n[n.length - 1]);
    var u = R(this._fragmentFiber) ? t.parentElement : a;
    if (u == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = u.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, u = u.compareDocumentPosition(i) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var f = t.compareDocumentPosition(e), h = i.compareDocumentPosition(e), y = f & Node.DOCUMENT_POSITION_CONTAINED_BY || h & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return h = a && u && f & Node.DOCUMENT_POSITION_FOLLOWING && h & Node.DOCUMENT_POSITION_PRECEDING, t = a && t === e || u && i === e || y || h ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && t === e || !u && i === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : f, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || k0(
      t,
      this._fragmentFiber,
      n[0],
      n[n.length - 1],
      e
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function k0(e, t, n, a, i) {
    var u = Na(i);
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
        return u = i.ownerDocument, i === u || i === u.documentElement || i === u.body;
      e: {
        for (u = t, t = E(t); u !== null; ) {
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
    return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!u) && !(t = u === n) && (t = Ge(
      n,
      u,
      Ze
    ), t === null ? t = !1 : (v(
      t,
      !0,
      L,
      u,
      n
    ), u = Z, Z = null, t = u !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!u) && !(t = u === a) && (t = Ge(
      a,
      u,
      Ze
    ), t === null ? t = !1 : (v(
      t,
      !0,
      de,
      u,
      a
    ), u = Z, te = Z = null, t = u !== null)), t) : !1;
  }
  function Zm(e, t) {
    var n = e.ownerDocument.createRange();
    n.selectNodeContents(e), e = n.getBoundingClientRect(), window.scrollTo(
      window.scrollX + e.left,
      t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight
    );
  }
  Xt.prototype.scrollIntoView = function(e) {
    if (typeof e == "object") throw Error(r(566));
    var t = [];
    v(
      this._fragmentFiber.child,
      !1,
      ro,
      t,
      void 0,
      void 0
    );
    var n = e !== !1;
    if (t.length === 0) {
      var a = z(
        this._fragmentFiber
      );
      if (a = n ? a[1] || a[0] || E(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        e = H(a), Zm(e, n);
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
      var i = t[a];
      i.tag === 6 ? (i = H(i), Zm(i, n)) : H(i).scrollIntoView(e), a += n ? -1 : 1;
    }
  };
  function z0(e, t) {
    return e = H(e), Ym(e, t), !1;
  }
  function Ym(e, t) {
    e.reactFragments == null && (e.reactFragments = /* @__PURE__ */ new Set()), e.reactFragments.add(t);
  }
  function Vm(e, t) {
    var n = t._eventListeners;
    if (n !== null)
      for (var a = 0; a < n.length; a++) {
        var i = n[a];
        e.addEventListener(
          i.type,
          i.attachedListener,
          Bi(i.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(u) {
      for (var f = 0, h = 0; h < mn.length; h++) {
        var y = mn[h];
        (y.fragmentInstance !== t || y.observer !== u || y.instance !== e) && (mn[f++] = y);
      }
      mn.length = f, u.observe(e);
    }), Ym(e, t));
  }
  function N0(e, t) {
    var n = t._eventListeners;
    if (n !== null)
      for (var a = 0; a < n.length; a++) {
        var i = n[a];
        e.removeEventListener(
          i.type,
          i.attachedListener,
          Bi(i.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(u) {
      typeof u.rootMargin == "string" ? O0(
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
  function C0(e, t, n, a) {
    for (; e.nodeType === 1; ) {
      var i = n;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!a && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (a) {
        if (!e[nl])
          switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (u = e.getAttribute("rel"), u === "stylesheet" && e.hasAttribute("data-precedence"))
                break;
              if (u !== i.rel || e.getAttribute("href") !== (i.href == null || i.href === "" ? null : i.href) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin) || e.getAttribute("title") !== (i.title == null ? null : i.title))
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (u = e.getAttribute("src"), (u !== (i.src == null ? null : i.src) || e.getAttribute("type") !== (i.type == null ? null : i.type) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin)) && u && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var u = i.name == null ? null : "" + i.name;
        if (i.type === "hidden" && e.getAttribute("name") === u)
          return e;
      } else return e;
      if (e = tn(e.nextSibling), e === null) break;
    }
    return null;
  }
  function R0(e, t, n) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = tn(e.nextSibling), e === null)) return null;
    return e;
  }
  function Lm(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = tn(e.nextSibling), e === null)) return null;
    return e;
  }
  function ho(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function mo(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function D0(e, t) {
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
  function tn(e) {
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
  function Xm(e) {
    e = e.nextSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var n = e.data;
        if (n === "/$" || n === "/&") {
          if (t === 0)
            return tn(e.nextSibling);
          t--;
        } else
          n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function Gm(e) {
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
  function j0(e, t) {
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
  function U0(e) {
    Rm(function() {
      Rm(function(t) {
        return e(t);
      });
    });
  }
  function Qm(e, t, n) {
    switch (t = Il(n), e) {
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
  function Km(e, t, n) {
    for (var a in n) {
      var i = n[a];
      n.hasOwnProperty(a) && i != null && we(e, t, a, null, o0, i);
    }
    n.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === vn && (e.onclick = null), ou(e);
  }
  function vo(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    ou(e);
  }
  var nn = /* @__PURE__ */ new Map(), Jm = /* @__PURE__ */ new Set();
  function Hl(e) {
    if (typeof e.getRootNode == "function") {
      var t = e.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  var Vn = ie.d;
  ie.d = {
    f: w0,
    r: q0,
    D: I0,
    C: H0,
    L: B0,
    m: Z0,
    X: V0,
    S: Y0,
    M: L0
  };
  function w0() {
    var e = Vn.f(), t = hs();
    return e || t;
  }
  function q0(e) {
    var t = li(e);
    t !== null && t.tag === 5 && t.type === "form" ? Fd(t) : Vn.r(e);
  }
  var Zi = typeof document > "u" ? null : document;
  function $m(e, t, n) {
    var a = Zi;
    if (a && typeof t == "string" && t) {
      var i = Kt(t);
      i = 'link[rel="' + e + '"][href="' + i + '"]', typeof n == "string" && (i += '[crossorigin="' + n + '"]'), Jm.has(i) || (Jm.add(i), e = { rel: e, crossOrigin: n, href: t }, a.querySelector(i) === null && (t = a.createElement("link"), gt(t, "link", e), ut(t), a.head.appendChild(t)));
    }
  }
  function I0(e) {
    Vn.D(e), $m("dns-prefetch", e, null);
  }
  function H0(e, t) {
    Vn.C(e, t), $m("preconnect", e, t);
  }
  function B0(e, t, n) {
    Vn.L(e, t, n);
    var a = Zi;
    if (a && e && t) {
      var i = 'link[rel="preload"][as="' + Kt(t) + '"]';
      t === "image" && n && n.imageSrcSet ? (i += '[imagesrcset="' + Kt(
        n.imageSrcSet
      ) + '"]', typeof n.imageSizes == "string" && (i += '[imagesizes="' + Kt(
        n.imageSizes
      ) + '"]')) : i += '[href="' + Kt(e) + '"]';
      var u = i;
      switch (t) {
        case "style":
          u = Yi(e);
          break;
        case "script":
          u = Vi(e);
      }
      if (!(nn.has(u) || (e = ne(
        {
          rel: "preload",
          href: t === "image" && n && n.imageSrcSet ? void 0 : e,
          as: t
        },
        n
      ), nn.set(u, e), a.querySelector(i) !== null || t === "style" && a.querySelector(Bl(u)) || t === "script" && a.querySelector(Zl(u))))) {
        var f = a.createElement("link");
        gt(f, "link", e), t === "style" && (f[ru] = !0, f.onload = f.onerror = function() {
          rf(f);
        }), ut(f), a.head.appendChild(f);
      }
    }
  }
  function Z0(e, t) {
    Vn.m(e, t);
    var n = Zi;
    if (n && e) {
      var a = t && typeof t.as == "string" ? t.as : "script", i = 'link[rel="modulepreload"][as="' + Kt(a) + '"][href="' + Kt(e) + '"]', u = i;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          u = Vi(e);
      }
      if (!nn.has(u) && (e = ne({ rel: "modulepreload", href: e }, t), nn.set(u, e), n.querySelector(i) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (n.querySelector(Zl(u)))
              return;
        }
        a = n.createElement("link"), gt(a, "link", e), ut(a), n.head.appendChild(a);
      }
    }
  }
  function Y0(e, t, n) {
    Vn.S(e, t, n);
    var a = Zi;
    if (a && e) {
      var i = ui(a).hoistableStyles, u = Yi(e);
      t = t || "default";
      var f = i.get(u);
      if (!f) {
        var h = { loading: 0, preload: null };
        if (f = a.querySelector(
          Bl(u)
        ))
          h.loading = 5;
        else {
          e = ne(
            { rel: "stylesheet", href: e, "data-precedence": t },
            n
          ), (n = nn.get(u)) && yo(e, n);
          var y = f = a.createElement("link");
          ut(y), gt(y, "link", e), y._p = new Promise(function(A, C) {
            y.onload = A, y.onerror = C;
          }), y.addEventListener("load", function() {
            h.loading |= 1;
          }), y.addEventListener("error", function() {
            h.loading |= 2;
          }), h.loading |= 4, _s(f, t, a);
        }
        f = {
          type: "stylesheet",
          instance: f,
          count: 1,
          state: h
        }, i.set(u, f);
      }
    }
  }
  function V0(e, t) {
    Vn.X(e, t);
    var n = Zi;
    if (n && e) {
      var a = ui(n).hoistableScripts, i = Vi(e), u = a.get(i);
      u || (u = n.querySelector(Zl(i)), u || (e = ne({ src: e, async: !0 }, t), (t = nn.get(i)) && po(e, t), u = n.createElement("script"), ut(u), gt(u, "link", e), n.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, a.set(i, u));
    }
  }
  function L0(e, t) {
    Vn.M(e, t);
    var n = Zi;
    if (n && e) {
      var a = ui(n).hoistableScripts, i = Vi(e), u = a.get(i);
      u || (u = n.querySelector(Zl(i)), u || (e = ne({ src: e, async: !0, type: "module" }, t), (t = nn.get(i)) && po(e, t), u = n.createElement("script"), ut(u), gt(u, "link", e), n.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, a.set(i, u));
    }
  }
  function Fm(e, t, n, a) {
    var i = (i = cn.current) ? Hl(i) : null;
    if (!i) throw Error(r(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof n.precedence == "string" && typeof n.href == "string" ? (n = Yi(n.href), t = ui(
          i
        ).hoistableStyles, a = t.get(n), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(n, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
          e = Yi(n.href);
          var u = ui(
            i
          ).hoistableStyles, f = u.get(e);
          if (f || (i = i.ownerDocument || i, f = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, u.set(e, f), (u = i.querySelector(
            Bl(e)
          )) ? u._p || (f.instance = u, f.state.loading = 5) : (u = nn.get(e), u || (u = {
            rel: "preload",
            as: "style",
            href: n.href,
            crossOrigin: n.crossOrigin,
            integrity: n.integrity,
            media: n.media,
            hrefLang: n.hrefLang,
            referrerPolicy: n.referrerPolicy
          }, nn.set(e, u)), X0(
            i,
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
        return t = n.async, n = n.src, typeof n == "string" && t && typeof t != "function" && typeof t != "symbol" ? (n = Vi(n), t = ui(
          i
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
  function Yi(e) {
    return 'href="' + Kt(e) + '"';
  }
  function Bl(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function Wm(e) {
    return ne({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function X0(e, t, n, a) {
    if (t = e.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[ru] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      t = e.createElement("link"), t[ru] = !0, t.onload = t.onerror = rf.bind(null, t), gt(t, "link", n), ut(t), e.head.appendChild(t);
    a.preload = t, t.addEventListener("load", function() {
      return a.loading |= 1;
    }), t.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function Vi(e) {
    return '[src="' + Kt(e) + '"]';
  }
  function Zl(e) {
    return "script[async]" + e;
  }
  function Pm(e, t, n) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var a = e.querySelector(
            'style[data-href~="' + Kt(n.href) + '"]'
          );
          if (a)
            return t.instance = a, ut(a), a;
          var i = ne({}, n, {
            "data-href": n.href,
            "data-precedence": n.precedence,
            href: null,
            precedence: null
          });
          return a = (e.ownerDocument || e).createElement(
            "style"
          ), ut(a), gt(a, "style", i), _s(a, n.precedence, e), t.instance = a;
        case "stylesheet":
          i = Yi(n.href);
          var u = e.querySelector(
            Bl(i)
          );
          if (u)
            return t.state.loading |= 4, t.instance = u, ut(u), u;
          a = Wm(n), (i = nn.get(i)) && yo(a, i), u = (e.ownerDocument || e).createElement("link"), ut(u);
          var f = u;
          return f._p = new Promise(function(h, y) {
            f.onload = h, f.onerror = y;
          }), gt(u, "link", a), t.state.loading |= 4, _s(u, n.precedence, e), t.instance = u;
        case "script":
          return u = Vi(n.src), (i = e.querySelector(
            Zl(u)
          )) ? (t.instance = i, ut(i), i) : (a = n, (i = nn.get(u)) && (a = ne({}, n), po(a, i)), e = e.ownerDocument || e, i = e.createElement("script"), ut(i), gt(i, "link", a), e.head.appendChild(i), t.instance = i);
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
    ), i = a.length ? a[a.length - 1] : null, u = i, f = 0; f < a.length; f++) {
      var h = a[f];
      if (h.dataset.precedence === t) u = h;
      else if (u !== i) break;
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
  function eg(e, t, n) {
    if (Ss === null) {
      var a = /* @__PURE__ */ new Map(), i = Ss = /* @__PURE__ */ new Map();
      i.set(n, a);
    } else
      i = Ss, a = i.get(n), a || (a = /* @__PURE__ */ new Map(), i.set(n, a));
    if (a.has(e)) return a;
    for (a.set(e, null), n = n.getElementsByTagName(e), i = 0; i < n.length; i++) {
      var u = n[i];
      if (!(u[nl] || u[ot] || e === "link" && u.getAttribute("rel") === "stylesheet") && u.namespaceURI !== "http://www.w3.org/2000/svg") {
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
  function G0(e, t, n) {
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
  function tg(e, t) {
    return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function ng(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function ag(e) {
    return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function ig(e, t) {
    typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += ag(t), e.suspenseyImages.push(t)), e = J0.bind(e), t.decode().then(e, e));
  }
  function Q0(e, t, n, a) {
    if (n.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (n.state.loading & 4) === 0) {
      if (n.instance === null) {
        var i = Yi(a.href), u = t.querySelector(
          Bl(i)
        );
        if (u) {
          t = u._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = Yl.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = u, ut(u);
          return;
        }
        u = t.ownerDocument || t, a = Wm(a), (i = nn.get(i)) && yo(a, i), u = u.createElement("link"), ut(u);
        var f = u;
        f._p = new Promise(function(h, y) {
          f.onload = h, f.onerror = y;
        }), gt(u, "link", a), n.instance = u;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && (n.state.loading & 3) === 0 && (e.count++, n = Yl.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
    }
  }
  var Ts = 0;
  function K0(e, t) {
    return e.stylesheets && e.count === 0 && As(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
      var a = setTimeout(function() {
        if (e.stylesheets && As(e, e.stylesheets), e.unsuspend) {
          var u = e.unsuspend;
          e.unsuspend = null, u();
        }
      }, 6e4 + t);
      0 < e.imgBytes && Ts === 0 && (Ts = 62500 * d0());
      var i = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && As(e, e.stylesheets), e.unsuspend)) {
            var u = e.unsuspend;
            e.unsuspend = null, u();
          }
        },
        (e.imgBytes > Ts ? 50 : 800) + t
      );
      return e.unsuspend = n, function() {
        e.unsuspend = null, clearTimeout(a), clearTimeout(i);
      };
    } : null;
  }
  function lg(e) {
    if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
      if (e.stylesheets) As(e, e.stylesheets);
      else if (e.unsuspend) {
        var t = e.unsuspend;
        e.unsuspend = null, t();
      }
    }
  }
  function Yl() {
    this.count--, lg(this);
  }
  function J0() {
    this.imgCount--, lg(this);
  }
  var xs = null;
  function As(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, xs = /* @__PURE__ */ new Map(), t.forEach($0, e), xs = null, Yl.call(e));
  }
  function $0(e, t) {
    if (!(t.state.loading & 4)) {
      var n = xs.get(e);
      if (n) var a = n.get(null);
      else {
        n = /* @__PURE__ */ new Map(), xs.set(e, n);
        for (var i = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), u = 0; u < i.length; u++) {
          var f = i[u];
          (f.nodeName === "LINK" || f.getAttribute("media") !== "not all") && (n.set(f.dataset.precedence, f), a = f);
        }
        a && n.set(null, a);
      }
      i = t.instance, f = i.getAttribute("data-precedence"), u = n.get(f) || a, u === a && n.set(null, i), n.set(f, i), this.count++, a = Yl.bind(this), i.addEventListener("load", a), i.addEventListener("error", a), u ? u.parentNode.insertBefore(i, u.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(i, e.firstChild)), t.state.loading |= 4;
    }
  }
  var Li = {
    $$typeof: Ce,
    Provider: null,
    Consumer: null,
    _currentValue: un,
    _currentValue2: un,
    _threadCount: 0
  };
  function F0(e, t, n, a, i, u, f, h, y) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Ws(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Ws(0), this.hiddenUpdates = Ws(null), this.identifierPrefix = a, this.onUncaughtError = i, this.onCaughtError = u, this.onRecoverableError = f, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = y, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function ug(e, t, n, a, i, u, f, h, y, A, C, U) {
    return e = new F0(
      e,
      t,
      n,
      f,
      y,
      A,
      C,
      U,
      h
    ), t = 1, u === !0 && (t |= 24), u = Mt(3, null, null, t), e.current = u, u.stateNode = e, t = Dc(), t.refCount++, e.pooledCache = t, t.refCount++, u.memoizedState = {
      element: a,
      isDehydrated: n,
      cache: t
    }, qc(u), e;
  }
  function sg(e) {
    return e ? (e = vi, e) : vi;
  }
  function cg(e, t, n, a, i, u) {
    i = sg(i), a.context === null ? a.context = i : a.pendingContext = i, a = sa(t), a.payload = { element: n }, u = u === void 0 ? null : u, u !== null && (a.callback = u), n = ca(e, a, t), n !== null && (Ct(n, e, t), bl(n, e, t));
  }
  function rg(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function _o(e, t) {
    rg(e, t), (e = e.alternate) && rg(e, t);
  }
  function og(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = ja(e, 67108864);
      t !== null && Ct(t, e, 67108864), _o(e, 67108864);
    }
  }
  function fg(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Lt();
      t = Ps(t);
      var n = ja(e, t);
      n !== null && Ct(n, e, t), _o(e, t);
    }
  }
  var Xi = !0;
  function W0(e, t, n, a) {
    var i = $.T;
    $.T = null;
    var u = ie.p;
    try {
      ie.p = 2, So(e, t, n, a);
    } finally {
      ie.p = u, $.T = i;
    }
  }
  function P0(e, t, n, a) {
    var i = $.T;
    $.T = null;
    var u = ie.p;
    try {
      ie.p = 8, So(e, t, n, a);
    } finally {
      ie.p = u, $.T = i;
    }
  }
  function So(e, t, n, a) {
    if (Xi) {
      var i = To(a);
      if (i === null)
        to(
          e,
          t,
          a,
          Es,
          n
        ), hg(e, a);
      else if (tp(
        i,
        e,
        t,
        n,
        a
      ))
        a.stopPropagation();
      else if (hg(e, a), t & 4 && -1 < ep.indexOf(e)) {
        for (; i !== null; ) {
          var u = li(i);
          if (u !== null)
            switch (u.tag) {
              case 3:
                if (u = u.stateNode, u.current.memoizedState.isDehydrated) {
                  var f = za(u.pendingLanes);
                  if (f !== 0) {
                    var h = u;
                    for (h.pendingLanes |= 2, h.entangledLanes |= 2; f; ) {
                      var y = 1 << 31 - qt(f);
                      h.entanglements[1] |= y, f &= ~y;
                    }
                    On(u), (Ne & 6) === 0 && (os = Ut() + 500, Ul(0));
                  }
                }
                break;
              case 31:
              case 13:
                h = ja(u, 2), h !== null && Ct(h, u, 2), hs(), _o(u, 2);
            }
          if (u = To(a), u === null && to(
            e,
            t,
            a,
            Es,
            n
          ), u === i) break;
          i = u;
        }
        i !== null && a.stopPropagation();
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
    if (Es = null, e = Na(e), e !== null) {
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
    return Es = e, null;
  }
  function dg(e) {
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
        switch (dv()) {
          case $o:
            return 2;
          case Fo:
            return 8;
          case iu:
          case hv:
            return 32;
          case Wo:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Ao = !1, _a = null, Sa = null, Ta = null, Vl = /* @__PURE__ */ new Map(), Ll = /* @__PURE__ */ new Map(), xa = [], ep = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function hg(e, t) {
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
        Vl.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Ll.delete(t.pointerId);
    }
  }
  function Xl(e, t, n, a, i, u) {
    return e === null || e.nativeEvent !== u ? (e = {
      blockedOn: t,
      domEventName: n,
      eventSystemFlags: a,
      nativeEvent: u,
      targetContainers: [i]
    }, t !== null && (t = li(t), t !== null && og(t)), e) : (e.eventSystemFlags |= a, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
  }
  function tp(e, t, n, a, i) {
    switch (t) {
      case "focusin":
        return _a = Xl(
          _a,
          e,
          t,
          n,
          a,
          i
        ), !0;
      case "dragenter":
        return Sa = Xl(
          Sa,
          e,
          t,
          n,
          a,
          i
        ), !0;
      case "mouseover":
        return Ta = Xl(
          Ta,
          e,
          t,
          n,
          a,
          i
        ), !0;
      case "pointerover":
        var u = i.pointerId;
        return Vl.set(
          u,
          Xl(
            Vl.get(u) || null,
            e,
            t,
            n,
            a,
            i
          )
        ), !0;
      case "gotpointercapture":
        return u = i.pointerId, Ll.set(
          u,
          Xl(
            Ll.get(u) || null,
            e,
            t,
            n,
            a,
            i
          )
        ), !0;
    }
    return !1;
  }
  function mg(e) {
    var t = Na(e.target);
    if (t !== null) {
      var n = d(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = m(n), t !== null) {
            e.blockedOn = t, uf(e.priority, function() {
              fg(n);
            });
            return;
          }
        } else if (t === 31) {
          if (t = g(n), t !== null) {
            e.blockedOn = t, uf(e.priority, function() {
              fg(n);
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
        lc = a, n.target.dispatchEvent(a), lc = null;
      } else
        return t = li(n), t !== null && og(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function gg(e, t, n) {
    Os(e) && n.delete(t);
  }
  function np() {
    Ao = !1, _a !== null && Os(_a) && (_a = null), Sa !== null && Os(Sa) && (Sa = null), Ta !== null && Os(Ta) && (Ta = null), Vl.forEach(gg), Ll.forEach(gg);
  }
  function Ms(e, t) {
    e.blockedOn === t && (e.blockedOn = null, Ao || (Ao = !0, s.unstable_scheduleCallback(
      s.unstable_NormalPriority,
      np
    )));
  }
  var ks = null;
  function vg(e) {
    ks !== e && (ks = e, s.unstable_scheduleCallback(
      s.unstable_NormalPriority,
      function() {
        ks === e && (ks = null);
        for (var t = 0; t < e.length; t += 3) {
          var n = e[t], a = e[t + 1], i = e[t + 2];
          if (typeof a != "function") {
            if (xo(a || n) === null)
              continue;
            break;
          }
          var u = li(n);
          u !== null && (e.splice(t, 3), t -= 3, ir(
            u,
            {
              pending: !0,
              data: i,
              method: n.method,
              action: a
            },
            a,
            i
          ));
        }
      }
    ));
  }
  function Gi(e) {
    function t(y) {
      return Ms(y, e);
    }
    _a !== null && Ms(_a, e), Sa !== null && Ms(Sa, e), Ta !== null && Ms(Ta, e), Vl.forEach(t), Ll.forEach(t);
    for (var n = 0; n < xa.length; n++) {
      var a = xa[n];
      a.blockedOn === e && (a.blockedOn = null);
    }
    for (; 0 < xa.length && (n = xa[0], n.blockedOn === null); )
      mg(n), n.blockedOn === null && xa.shift();
    if (n = (e.ownerDocument || e).$$reactFormReplay, n != null)
      for (a = 0; a < n.length; a += 3) {
        var i = n[a], u = n[a + 1], f = i[Ot] || null;
        if (typeof u == "function")
          f || vg(n);
        else if (f) {
          var h = null;
          if (u && u.hasAttribute("formAction")) {
            if (i = u, f = u[Ot] || null)
              h = f.formAction;
            else if (xo(i) !== null) continue;
          } else h = f.action;
          typeof h == "function" ? n[a + 1] = h : (n.splice(a, 3), a -= 3), vg(n);
        }
      }
  }
  function yg() {
    function e(u) {
      u.canIntercept && u.info === "react-transition" && u.intercept({
        handler: function() {
          return new Promise(function(f) {
            return i = f;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function t() {
      i !== null && (i(), i = null), a || setTimeout(n, 20);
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
      var a = !1, i = null;
      return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(n, 100), function() {
        a = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), i !== null && (i(), i = null);
      };
    }
  }
  function Eo(e) {
    this._internalRoot = e;
  }
  zs.prototype.render = Eo.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(r(409));
    var n = t.current, a = Lt();
    cg(n, a, e, t, null, null);
  }, zs.prototype.unmount = Eo.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      cg(e.current, 2, null, e, null, null), hs(), t[ii] = null;
    }
  };
  function zs(e) {
    this._internalRoot = e;
  }
  zs.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = lf();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < xa.length && t !== 0 && t < xa[n].priority; n++) ;
      xa.splice(n, 0, e), n === 0 && mg(e);
    }
  };
  var pg = l.version;
  if (pg !== "19.3.1")
    throw Error(
      r(
        527,
        pg,
        "19.3.1"
      )
    );
  ie.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(r(188)) : (e = Object.keys(e).join(","), Error(r(268, e)));
    return e = p(t), e = e !== null ? M(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var ap = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: $,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Ns = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Ns.isDisabled && Ns.supportsFiber)
      try {
        Pi = Ns.inject(
          ap
        ), wt = Ns;
      } catch {
      }
  }
  return Ql.createRoot = function(e, t) {
    if (!o(e)) throw Error(r(299));
    var n = !1, a = "", i = sh, u = ch, f = rh;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (a = t.identifierPrefix), t.onUncaughtError !== void 0 && (i = t.onUncaughtError), t.onCaughtError !== void 0 && (u = t.onCaughtError), t.onRecoverableError !== void 0 && (f = t.onRecoverableError)), t = ug(
      e,
      1,
      !1,
      null,
      null,
      n,
      a,
      null,
      i,
      u,
      f,
      yg
    ), e[ii] = t.current, eo(e), new Eo(t);
  }, Ql.hydrateRoot = function(e, t, n) {
    if (!o(e)) throw Error(r(299));
    var a = !1, i = "", u = sh, f = ch, h = rh, y = null;
    return n != null && (n.unstable_strictMode === !0 && (a = !0), n.identifierPrefix !== void 0 && (i = n.identifierPrefix), n.onUncaughtError !== void 0 && (u = n.onUncaughtError), n.onCaughtError !== void 0 && (f = n.onCaughtError), n.onRecoverableError !== void 0 && (h = n.onRecoverableError), n.formState !== void 0 && (y = n.formState)), t = ug(
      e,
      1,
      !0,
      t,
      n ?? null,
      a,
      i,
      y,
      u,
      f,
      h,
      yg
    ), t.context = sg(null), n = t.current, a = Lt(), a = Ps(a), i = sa(a), i.callback = null, ca(n, i, a), n = a, t.current.lanes = n, tl(t, n), On(t), e[ii] = t.current, eo(e), new zs(t);
  }, Ql.version = "19.3.1", Ql;
}
var kg;
function mp() {
  if (kg) return Mo.exports;
  kg = 1;
  function s() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s);
      } catch (l) {
        console.error(l);
      }
  }
  return s(), Mo.exports = hp(), Mo.exports;
}
var gp = mp();
const Jl = 1;
var ke;
(function(s) {
  s.assertEqual = (o) => {
  };
  function l(o) {
  }
  s.assertIs = l;
  function c(o) {
    throw new Error();
  }
  s.assertNever = c, s.arrayToEnum = (o) => {
    const d = {};
    for (const m of o)
      d[m] = m;
    return d;
  }, s.getValidEnumValues = (o) => {
    const d = s.objectKeys(o).filter((g) => typeof o[o[g]] != "number"), m = {};
    for (const g of d)
      m[g] = o[g];
    return s.objectValues(m);
  }, s.objectValues = (o) => s.objectKeys(o).map(function(d) {
    return o[d];
  }), s.objectKeys = typeof Object.keys == "function" ? (o) => Object.keys(o) : (o) => {
    const d = [];
    for (const m in o)
      Object.prototype.hasOwnProperty.call(o, m) && d.push(m);
    return d;
  }, s.find = (o, d) => {
    for (const m of o)
      if (d(m))
        return m;
  }, s.isInteger = typeof Number.isInteger == "function" ? (o) => Number.isInteger(o) : (o) => typeof o == "number" && Number.isFinite(o) && Math.floor(o) === o;
  function r(o, d = " | ") {
    return o.map((m) => typeof m == "string" ? \`'\${m}'\` : m).join(d);
  }
  s.joinValues = r, s.jsonStringifyReplacer = (o, d) => typeof d == "bigint" ? d.toString() : d;
})(ke || (ke = {}));
var zg;
(function(s) {
  s.mergeShapes = (l, c) => ({
    ...l,
    ...c
    // second overwrites first
  });
})(zg || (zg = {}));
const G = ke.arrayToEnum([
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
]), Ea = (s) => {
  switch (typeof s) {
    case "undefined":
      return G.undefined;
    case "string":
      return G.string;
    case "number":
      return Number.isNaN(s) ? G.nan : G.number;
    case "boolean":
      return G.boolean;
    case "function":
      return G.function;
    case "bigint":
      return G.bigint;
    case "symbol":
      return G.symbol;
    case "object":
      return Array.isArray(s) ? G.array : s === null ? G.null : s.then && typeof s.then == "function" && s.catch && typeof s.catch == "function" ? G.promise : typeof Map < "u" && s instanceof Map ? G.map : typeof Set < "u" && s instanceof Set ? G.set : typeof Date < "u" && s instanceof Date ? G.date : G.object;
    default:
      return G.unknown;
  }
}, B = ke.arrayToEnum([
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
  constructor(l) {
    super(), this.issues = [], this.addIssue = (r) => {
      this.issues = [...this.issues, r];
    }, this.addIssues = (r = []) => {
      this.issues = [...this.issues, ...r];
    };
    const c = new.target.prototype;
    Object.setPrototypeOf ? Object.setPrototypeOf(this, c) : this.__proto__ = c, this.name = "ZodError", this.issues = l;
  }
  format(l) {
    const c = l || function(d) {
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
          let g = r, S = 0;
          for (; S < m.path.length; ) {
            const p = m.path[S];
            S === m.path.length - 1 ? (g[p] = g[p] || { _errors: [] }, g[p]._errors.push(c(m))) : g[p] = g[p] || { _errors: [] }, g = g[p], S++;
          }
        }
    };
    return o(this), r;
  }
  static assert(l) {
    if (!(l instanceof Jn))
      throw new Error(\`Not a ZodError: \${l}\`);
  }
  toString() {
    return this.message;
  }
  get message() {
    return JSON.stringify(this.issues, ke.jsonStringifyReplacer, 2);
  }
  get isEmpty() {
    return this.issues.length === 0;
  }
  flatten(l = (c) => c.message) {
    const c = {}, r = [];
    for (const o of this.issues)
      if (o.path.length > 0) {
        const d = o.path[0];
        c[d] = c[d] || [], c[d].push(l(o));
      } else
        r.push(l(o));
    return { formErrors: r, fieldErrors: c };
  }
  get formErrors() {
    return this.flatten();
  }
}
Jn.create = (s) => new Jn(s);
const wo = (s, l) => {
  let c;
  switch (s.code) {
    case B.invalid_type:
      s.received === G.undefined ? c = "Required" : c = \`Expected \${s.expected}, received \${s.received}\`;
      break;
    case B.invalid_literal:
      c = \`Invalid literal value, expected \${JSON.stringify(s.expected, ke.jsonStringifyReplacer)}\`;
      break;
    case B.unrecognized_keys:
      c = \`Unrecognized key(s) in object: \${ke.joinValues(s.keys, ", ")}\`;
      break;
    case B.invalid_union:
      c = "Invalid input";
      break;
    case B.invalid_union_discriminator:
      c = \`Invalid discriminator value. Expected \${ke.joinValues(s.options)}\`;
      break;
    case B.invalid_enum_value:
      c = \`Invalid enum value. Expected \${ke.joinValues(s.options)}, received '\${s.received}'\`;
      break;
    case B.invalid_arguments:
      c = "Invalid function arguments";
      break;
    case B.invalid_return_type:
      c = "Invalid function return type";
      break;
    case B.invalid_date:
      c = "Invalid date";
      break;
    case B.invalid_string:
      typeof s.validation == "object" ? "includes" in s.validation ? (c = \`Invalid input: must include "\${s.validation.includes}"\`, typeof s.validation.position == "number" && (c = \`\${c} at one or more positions greater than or equal to \${s.validation.position}\`)) : "startsWith" in s.validation ? c = \`Invalid input: must start with "\${s.validation.startsWith}"\` : "endsWith" in s.validation ? c = \`Invalid input: must end with "\${s.validation.endsWith}"\` : ke.assertNever(s.validation) : s.validation !== "regex" ? c = \`Invalid \${s.validation}\` : c = "Invalid";
      break;
    case B.too_small:
      s.type === "array" ? c = \`Array must contain \${s.exact ? "exactly" : s.inclusive ? "at least" : "more than"} \${s.minimum} element(s)\` : s.type === "string" ? c = \`String must contain \${s.exact ? "exactly" : s.inclusive ? "at least" : "over"} \${s.minimum} character(s)\` : s.type === "number" ? c = \`Number must be \${s.exact ? "exactly equal to " : s.inclusive ? "greater than or equal to " : "greater than "}\${s.minimum}\` : s.type === "bigint" ? c = \`Number must be \${s.exact ? "exactly equal to " : s.inclusive ? "greater than or equal to " : "greater than "}\${s.minimum}\` : s.type === "date" ? c = \`Date must be \${s.exact ? "exactly equal to " : s.inclusive ? "greater than or equal to " : "greater than "}\${new Date(Number(s.minimum))}\` : c = "Invalid input";
      break;
    case B.too_big:
      s.type === "array" ? c = \`Array must contain \${s.exact ? "exactly" : s.inclusive ? "at most" : "less than"} \${s.maximum} element(s)\` : s.type === "string" ? c = \`String must contain \${s.exact ? "exactly" : s.inclusive ? "at most" : "under"} \${s.maximum} character(s)\` : s.type === "number" ? c = \`Number must be \${s.exact ? "exactly" : s.inclusive ? "less than or equal to" : "less than"} \${s.maximum}\` : s.type === "bigint" ? c = \`BigInt must be \${s.exact ? "exactly" : s.inclusive ? "less than or equal to" : "less than"} \${s.maximum}\` : s.type === "date" ? c = \`Date must be \${s.exact ? "exactly" : s.inclusive ? "smaller than or equal to" : "smaller than"} \${new Date(Number(s.maximum))}\` : c = "Invalid input";
      break;
    case B.custom:
      c = "Invalid input";
      break;
    case B.invalid_intersection_types:
      c = "Intersection results could not be merged";
      break;
    case B.not_multiple_of:
      c = \`Number must be a multiple of \${s.multipleOf}\`;
      break;
    case B.not_finite:
      c = "Number must be finite";
      break;
    default:
      c = l.defaultError, ke.assertNever(s);
  }
  return { message: c };
};
let vp = wo;
function yp() {
  return vp;
}
const pp = (s) => {
  const { data: l, path: c, errorMaps: r, issueData: o } = s, d = [...c, ...o.path || []], m = {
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
  const S = r.filter((p) => !!p).slice().reverse();
  for (const p of S)
    g = p(m, { data: l, defaultError: g }).message;
  return {
    ...o,
    path: d,
    message: g
  };
};
function V(s, l) {
  const c = yp(), r = pp({
    issueData: l,
    data: s.data,
    path: s.path,
    errorMaps: [
      s.common.contextualErrorMap,
      // contextual error map is first priority
      s.schemaErrorMap,
      // then schema-bound map if available
      c,
      // then global override map
      c === wo ? void 0 : wo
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
  static mergeArray(l, c) {
    const r = [];
    for (const o of c) {
      if (o.status === "aborted")
        return le;
      o.status === "dirty" && l.dirty(), r.push(o.value);
    }
    return { status: l.value, value: r };
  }
  static async mergeObjectAsync(l, c) {
    const r = [];
    for (const o of c) {
      const d = await o.key, m = await o.value;
      r.push({
        key: d,
        value: m
      });
    }
    return At.mergeObjectSync(l, r);
  }
  static mergeObjectSync(l, c) {
    const r = {};
    for (const o of c) {
      const { key: d, value: m } = o;
      if (d.status === "aborted" || m.status === "aborted")
        return le;
      d.status === "dirty" && l.dirty(), m.status === "dirty" && l.dirty(), d.value !== "__proto__" && (typeof m.value < "u" || o.alwaysSet) && (r[d.value] = m.value);
    }
    return { status: l.value, value: r };
  }
}
const le = Object.freeze({
  status: "aborted"
}), Kl = (s) => ({ status: "dirty", value: s }), ln = (s) => ({ status: "valid", value: s }), Ng = (s) => s.status === "aborted", Cg = (s) => s.status === "dirty", $i = (s) => s.status === "valid", Ds = (s) => typeof Promise < "u" && s instanceof Promise;
var F;
(function(s) {
  s.errToObj = (l) => typeof l == "string" ? { message: l } : l || {}, s.toString = (l) => typeof l == "string" ? l : l?.message;
})(F || (F = {}));
class kn {
  constructor(l, c, r, o) {
    this._cachedPath = [], this.parent = l, this.data = c, this._path = r, this._key = o;
  }
  get path() {
    return this._cachedPath.length || (Array.isArray(this._key) ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath;
  }
}
const Rg = (s, l) => {
  if ($i(l))
    return { success: !0, data: l.value };
  if (!s.common.issues.length)
    throw new Error("Validation failed but no issues detected.");
  return {
    success: !1,
    get error() {
      if (this._error)
        return this._error;
      const c = new Jn(s.common.issues);
      return this._error = c, this._error;
    }
  };
};
function me(s) {
  if (!s)
    return {};
  const { errorMap: l, invalid_type_error: c, required_error: r, description: o } = s;
  if (l && (c || r))
    throw new Error(\`Can't use "invalid_type_error" or "required_error" in conjunction with custom error map.\`);
  return l ? { errorMap: l, description: o } : { errorMap: (m, g) => {
    const { message: S } = s;
    return m.code === "invalid_enum_value" ? { message: S ?? g.defaultError } : typeof g.data > "u" ? { message: S ?? r ?? g.defaultError } : m.code !== "invalid_type" ? { message: g.defaultError } : { message: S ?? c ?? g.defaultError };
  }, description: o };
}
class xe {
  get description() {
    return this._def.description;
  }
  _getType(l) {
    return Ea(l.data);
  }
  _getOrReturnCtx(l, c) {
    return c || {
      common: l.parent.common,
      data: l.data,
      parsedType: Ea(l.data),
      schemaErrorMap: this._def.errorMap,
      path: l.path,
      parent: l.parent
    };
  }
  _processInputParams(l) {
    return {
      status: new At(),
      ctx: {
        common: l.parent.common,
        data: l.data,
        parsedType: Ea(l.data),
        schemaErrorMap: this._def.errorMap,
        path: l.path,
        parent: l.parent
      }
    };
  }
  _parseSync(l) {
    const c = this._parse(l);
    if (Ds(c))
      throw new Error("Synchronous parse encountered promise.");
    return c;
  }
  _parseAsync(l) {
    const c = this._parse(l);
    return Promise.resolve(c);
  }
  parse(l, c) {
    const r = this.safeParse(l, c);
    if (r.success)
      return r.data;
    throw r.error;
  }
  safeParse(l, c) {
    const r = {
      common: {
        issues: [],
        async: c?.async ?? !1,
        contextualErrorMap: c?.errorMap
      },
      path: c?.path || [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data: l,
      parsedType: Ea(l)
    }, o = this._parseSync({ data: l, path: r.path, parent: r });
    return Rg(r, o);
  }
  "~validate"(l) {
    const c = {
      common: {
        issues: [],
        async: !!this["~standard"].async
      },
      path: [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data: l,
      parsedType: Ea(l)
    };
    if (!this["~standard"].async)
      try {
        const r = this._parseSync({ data: l, path: [], parent: c });
        return $i(r) ? {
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
    return this._parseAsync({ data: l, path: [], parent: c }).then((r) => $i(r) ? {
      value: r.value
    } : {
      issues: c.common.issues
    });
  }
  async parseAsync(l, c) {
    const r = await this.safeParseAsync(l, c);
    if (r.success)
      return r.data;
    throw r.error;
  }
  async safeParseAsync(l, c) {
    const r = {
      common: {
        issues: [],
        contextualErrorMap: c?.errorMap,
        async: !0
      },
      path: c?.path || [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data: l,
      parsedType: Ea(l)
    }, o = this._parse({ data: l, path: r.path, parent: r }), d = await (Ds(o) ? o : Promise.resolve(o));
    return Rg(r, d);
  }
  refine(l, c) {
    const r = (o) => typeof c == "string" || typeof c > "u" ? { message: c } : typeof c == "function" ? c(o) : c;
    return this._refinement((o, d) => {
      const m = l(o), g = () => d.addIssue({
        code: B.custom,
        ...r(o)
      });
      return typeof Promise < "u" && m instanceof Promise ? m.then((S) => S ? !0 : (g(), !1)) : m ? !0 : (g(), !1);
    });
  }
  refinement(l, c) {
    return this._refinement((r, o) => l(r) ? !0 : (o.addIssue(typeof c == "function" ? c(r, o) : c), !1));
  }
  _refinement(l) {
    return new ti({
      schema: this,
      typeName: ue.ZodEffects,
      effect: { type: "refinement", refinement: l }
    });
  }
  superRefine(l) {
    return this._refinement(l);
  }
  constructor(l) {
    this.spa = this.safeParseAsync, this._def = l, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine = this.refine.bind(this), this.refinement = this.refinement.bind(this), this.superRefine = this.superRefine.bind(this), this.optional = this.optional.bind(this), this.nullable = this.nullable.bind(this), this.nullish = this.nullish.bind(this), this.array = this.array.bind(this), this.promise = this.promise.bind(this), this.or = this.or.bind(this), this.and = this.and.bind(this), this.transform = this.transform.bind(this), this.brand = this.brand.bind(this), this.default = this.default.bind(this), this.catch = this.catch.bind(this), this.describe = this.describe.bind(this), this.pipe = this.pipe.bind(this), this.readonly = this.readonly.bind(this), this.isNullable = this.isNullable.bind(this), this.isOptional = this.isOptional.bind(this), this["~standard"] = {
      version: 1,
      vendor: "zod",
      validate: (c) => this["~validate"](c)
    };
  }
  optional() {
    return Kn.create(this, this._def);
  }
  nullable() {
    return ni.create(this, this._def);
  }
  nullish() {
    return this.nullable().optional();
  }
  array() {
    return Mn.create(this);
  }
  promise() {
    return Hs.create(this, this._def);
  }
  or(l) {
    return Us.create([this, l], this._def);
  }
  and(l) {
    return ws.create(this, l, this._def);
  }
  transform(l) {
    return new ti({
      ...me(this._def),
      schema: this,
      typeName: ue.ZodEffects,
      effect: { type: "transform", transform: l }
    });
  }
  default(l) {
    const c = typeof l == "function" ? l : () => l;
    return new Bs({
      ...me(this._def),
      innerType: this,
      defaultValue: c,
      typeName: ue.ZodDefault
    });
  }
  brand() {
    return new tv({
      typeName: ue.ZodBranded,
      type: this,
      ...me(this._def)
    });
  }
  catch(l) {
    const c = typeof l == "function" ? l : () => l;
    return new Zs({
      ...me(this._def),
      innerType: this,
      catchValue: c,
      typeName: ue.ZodCatch
    });
  }
  describe(l) {
    const c = this.constructor;
    return new c({
      ...this._def,
      description: l
    });
  }
  pipe(l) {
    return Qo.create(this, l);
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
const bp = /^c[^\\s-]{8,}$/i, _p = /^[0-9a-z]+$/, Sp = /^[0-9A-HJKMNP-TV-Z]{26}$/i, Tp = /^[0-9a-fA-F]{8}\\b-[0-9a-fA-F]{4}\\b-[0-9a-fA-F]{4}\\b-[0-9a-fA-F]{4}\\b-[0-9a-fA-F]{12}$/i, xp = /^[a-z0-9_-]{21}$/i, Ap = /^[A-Za-z0-9-_]+\\.[A-Za-z0-9-_]+\\.[A-Za-z0-9-_]*$/, Ep = /^[-+]?P(?!$)(?:(?:[-+]?\\d+Y)|(?:[-+]?\\d+[.,]\\d+Y$))?(?:(?:[-+]?\\d+M)|(?:[-+]?\\d+[.,]\\d+M$))?(?:(?:[-+]?\\d+W)|(?:[-+]?\\d+[.,]\\d+W$))?(?:(?:[-+]?\\d+D)|(?:[-+]?\\d+[.,]\\d+D$))?(?:T(?=[\\d+-])(?:(?:[-+]?\\d+H)|(?:[-+]?\\d+[.,]\\d+H$))?(?:(?:[-+]?\\d+M)|(?:[-+]?\\d+[.,]\\d+M$))?(?:[-+]?\\d+(?:[.,]\\d+)?S)?)??$/, Op = /^(?!\\.)(?!.*\\.\\.)([A-Z0-9_'+\\-\\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\\-]*\\.)+[A-Z]{2,}$/i, Mp = "^(\\\\p{Extended_Pictographic}|\\\\p{Emoji_Component})+$";
let Ro;
const kp = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/, zp = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\/(3[0-2]|[12]?[0-9])$/, Np = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/, Cp = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/, Rp = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/, Dp = /^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/, Wg = "((\\\\d\\\\d[2468][048]|\\\\d\\\\d[13579][26]|\\\\d\\\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\\\d|30)|(02)-(0[1-9]|1\\\\d|2[0-8])))", jp = new RegExp(\`^\${Wg}$\`);
function Pg(s) {
  let l = "[0-5]\\\\d";
  s.precision ? l = \`\${l}\\\\.\\\\d{\${s.precision}}\` : s.precision == null && (l = \`\${l}(\\\\.\\\\d+)?\`);
  const c = s.precision ? "+" : "?";
  return \`([01]\\\\d|2[0-3]):[0-5]\\\\d(:\${l})\${c}\`;
}
function Up(s) {
  return new RegExp(\`^\${Pg(s)}$\`);
}
function wp(s) {
  let l = \`\${Wg}T\${Pg(s)}\`;
  const c = [];
  return c.push(s.local ? "Z?" : "Z"), s.offset && c.push("([+-]\\\\d{2}:?\\\\d{2})"), l = \`\${l}(\${c.join("|")})\`, new RegExp(\`^\${l}$\`);
}
function qp(s, l) {
  return !!((l === "v4" || !l) && kp.test(s) || (l === "v6" || !l) && Np.test(s));
}
function Ip(s, l) {
  if (!Ap.test(s))
    return !1;
  try {
    const [c] = s.split(".");
    if (!c)
      return !1;
    const r = c.replace(/-/g, "+").replace(/_/g, "/").padEnd(c.length + (4 - c.length % 4) % 4, "="), o = JSON.parse(atob(r));
    return !(typeof o != "object" || o === null || "typ" in o && o?.typ !== "JWT" || !o.alg || l && o.alg !== l);
  } catch {
    return !1;
  }
}
function Hp(s, l) {
  return !!((l === "v4" || !l) && zp.test(s) || (l === "v6" || !l) && Cp.test(s));
}
class Qn extends xe {
  _parse(l) {
    if (this._def.coerce && (l.data = String(l.data)), this._getType(l) !== G.string) {
      const d = this._getOrReturnCtx(l);
      return V(d, {
        code: B.invalid_type,
        expected: G.string,
        received: d.parsedType
      }), le;
    }
    const r = new At();
    let o;
    for (const d of this._def.checks)
      if (d.kind === "min")
        l.data.length < d.value && (o = this._getOrReturnCtx(l, o), V(o, {
          code: B.too_small,
          minimum: d.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: d.message
        }), r.dirty());
      else if (d.kind === "max")
        l.data.length > d.value && (o = this._getOrReturnCtx(l, o), V(o, {
          code: B.too_big,
          maximum: d.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: d.message
        }), r.dirty());
      else if (d.kind === "length") {
        const m = l.data.length > d.value, g = l.data.length < d.value;
        (m || g) && (o = this._getOrReturnCtx(l, o), m ? V(o, {
          code: B.too_big,
          maximum: d.value,
          type: "string",
          inclusive: !0,
          exact: !0,
          message: d.message
        }) : g && V(o, {
          code: B.too_small,
          minimum: d.value,
          type: "string",
          inclusive: !0,
          exact: !0,
          message: d.message
        }), r.dirty());
      } else if (d.kind === "email")
        Op.test(l.data) || (o = this._getOrReturnCtx(l, o), V(o, {
          validation: "email",
          code: B.invalid_string,
          message: d.message
        }), r.dirty());
      else if (d.kind === "emoji")
        Ro || (Ro = new RegExp(Mp, "u")), Ro.test(l.data) || (o = this._getOrReturnCtx(l, o), V(o, {
          validation: "emoji",
          code: B.invalid_string,
          message: d.message
        }), r.dirty());
      else if (d.kind === "uuid")
        Tp.test(l.data) || (o = this._getOrReturnCtx(l, o), V(o, {
          validation: "uuid",
          code: B.invalid_string,
          message: d.message
        }), r.dirty());
      else if (d.kind === "nanoid")
        xp.test(l.data) || (o = this._getOrReturnCtx(l, o), V(o, {
          validation: "nanoid",
          code: B.invalid_string,
          message: d.message
        }), r.dirty());
      else if (d.kind === "cuid")
        bp.test(l.data) || (o = this._getOrReturnCtx(l, o), V(o, {
          validation: "cuid",
          code: B.invalid_string,
          message: d.message
        }), r.dirty());
      else if (d.kind === "cuid2")
        _p.test(l.data) || (o = this._getOrReturnCtx(l, o), V(o, {
          validation: "cuid2",
          code: B.invalid_string,
          message: d.message
        }), r.dirty());
      else if (d.kind === "ulid")
        Sp.test(l.data) || (o = this._getOrReturnCtx(l, o), V(o, {
          validation: "ulid",
          code: B.invalid_string,
          message: d.message
        }), r.dirty());
      else if (d.kind === "url")
        try {
          new URL(l.data);
        } catch {
          o = this._getOrReturnCtx(l, o), V(o, {
            validation: "url",
            code: B.invalid_string,
            message: d.message
          }), r.dirty();
        }
      else d.kind === "regex" ? (d.regex.lastIndex = 0, d.regex.test(l.data) || (o = this._getOrReturnCtx(l, o), V(o, {
        validation: "regex",
        code: B.invalid_string,
        message: d.message
      }), r.dirty())) : d.kind === "trim" ? l.data = l.data.trim() : d.kind === "includes" ? l.data.includes(d.value, d.position) || (o = this._getOrReturnCtx(l, o), V(o, {
        code: B.invalid_string,
        validation: { includes: d.value, position: d.position },
        message: d.message
      }), r.dirty()) : d.kind === "toLowerCase" ? l.data = l.data.toLowerCase() : d.kind === "toUpperCase" ? l.data = l.data.toUpperCase() : d.kind === "startsWith" ? l.data.startsWith(d.value) || (o = this._getOrReturnCtx(l, o), V(o, {
        code: B.invalid_string,
        validation: { startsWith: d.value },
        message: d.message
      }), r.dirty()) : d.kind === "endsWith" ? l.data.endsWith(d.value) || (o = this._getOrReturnCtx(l, o), V(o, {
        code: B.invalid_string,
        validation: { endsWith: d.value },
        message: d.message
      }), r.dirty()) : d.kind === "datetime" ? wp(d).test(l.data) || (o = this._getOrReturnCtx(l, o), V(o, {
        code: B.invalid_string,
        validation: "datetime",
        message: d.message
      }), r.dirty()) : d.kind === "date" ? jp.test(l.data) || (o = this._getOrReturnCtx(l, o), V(o, {
        code: B.invalid_string,
        validation: "date",
        message: d.message
      }), r.dirty()) : d.kind === "time" ? Up(d).test(l.data) || (o = this._getOrReturnCtx(l, o), V(o, {
        code: B.invalid_string,
        validation: "time",
        message: d.message
      }), r.dirty()) : d.kind === "duration" ? Ep.test(l.data) || (o = this._getOrReturnCtx(l, o), V(o, {
        validation: "duration",
        code: B.invalid_string,
        message: d.message
      }), r.dirty()) : d.kind === "ip" ? qp(l.data, d.version) || (o = this._getOrReturnCtx(l, o), V(o, {
        validation: "ip",
        code: B.invalid_string,
        message: d.message
      }), r.dirty()) : d.kind === "jwt" ? Ip(l.data, d.alg) || (o = this._getOrReturnCtx(l, o), V(o, {
        validation: "jwt",
        code: B.invalid_string,
        message: d.message
      }), r.dirty()) : d.kind === "cidr" ? Hp(l.data, d.version) || (o = this._getOrReturnCtx(l, o), V(o, {
        validation: "cidr",
        code: B.invalid_string,
        message: d.message
      }), r.dirty()) : d.kind === "base64" ? Rp.test(l.data) || (o = this._getOrReturnCtx(l, o), V(o, {
        validation: "base64",
        code: B.invalid_string,
        message: d.message
      }), r.dirty()) : d.kind === "base64url" ? Dp.test(l.data) || (o = this._getOrReturnCtx(l, o), V(o, {
        validation: "base64url",
        code: B.invalid_string,
        message: d.message
      }), r.dirty()) : ke.assertNever(d);
    return { status: r.value, value: l.data };
  }
  _regex(l, c, r) {
    return this.refinement((o) => l.test(o), {
      validation: c,
      code: B.invalid_string,
      ...F.errToObj(r)
    });
  }
  _addCheck(l) {
    return new Qn({
      ...this._def,
      checks: [...this._def.checks, l]
    });
  }
  email(l) {
    return this._addCheck({ kind: "email", ...F.errToObj(l) });
  }
  url(l) {
    return this._addCheck({ kind: "url", ...F.errToObj(l) });
  }
  emoji(l) {
    return this._addCheck({ kind: "emoji", ...F.errToObj(l) });
  }
  uuid(l) {
    return this._addCheck({ kind: "uuid", ...F.errToObj(l) });
  }
  nanoid(l) {
    return this._addCheck({ kind: "nanoid", ...F.errToObj(l) });
  }
  cuid(l) {
    return this._addCheck({ kind: "cuid", ...F.errToObj(l) });
  }
  cuid2(l) {
    return this._addCheck({ kind: "cuid2", ...F.errToObj(l) });
  }
  ulid(l) {
    return this._addCheck({ kind: "ulid", ...F.errToObj(l) });
  }
  base64(l) {
    return this._addCheck({ kind: "base64", ...F.errToObj(l) });
  }
  base64url(l) {
    return this._addCheck({
      kind: "base64url",
      ...F.errToObj(l)
    });
  }
  jwt(l) {
    return this._addCheck({ kind: "jwt", ...F.errToObj(l) });
  }
  ip(l) {
    return this._addCheck({ kind: "ip", ...F.errToObj(l) });
  }
  cidr(l) {
    return this._addCheck({ kind: "cidr", ...F.errToObj(l) });
  }
  datetime(l) {
    return typeof l == "string" ? this._addCheck({
      kind: "datetime",
      precision: null,
      offset: !1,
      local: !1,
      message: l
    }) : this._addCheck({
      kind: "datetime",
      precision: typeof l?.precision > "u" ? null : l?.precision,
      offset: l?.offset ?? !1,
      local: l?.local ?? !1,
      ...F.errToObj(l?.message)
    });
  }
  date(l) {
    return this._addCheck({ kind: "date", message: l });
  }
  time(l) {
    return typeof l == "string" ? this._addCheck({
      kind: "time",
      precision: null,
      message: l
    }) : this._addCheck({
      kind: "time",
      precision: typeof l?.precision > "u" ? null : l?.precision,
      ...F.errToObj(l?.message)
    });
  }
  duration(l) {
    return this._addCheck({ kind: "duration", ...F.errToObj(l) });
  }
  regex(l, c) {
    return this._addCheck({
      kind: "regex",
      regex: l,
      ...F.errToObj(c)
    });
  }
  includes(l, c) {
    return this._addCheck({
      kind: "includes",
      value: l,
      position: c?.position,
      ...F.errToObj(c?.message)
    });
  }
  startsWith(l, c) {
    return this._addCheck({
      kind: "startsWith",
      value: l,
      ...F.errToObj(c)
    });
  }
  endsWith(l, c) {
    return this._addCheck({
      kind: "endsWith",
      value: l,
      ...F.errToObj(c)
    });
  }
  min(l, c) {
    return this._addCheck({
      kind: "min",
      value: l,
      ...F.errToObj(c)
    });
  }
  max(l, c) {
    return this._addCheck({
      kind: "max",
      value: l,
      ...F.errToObj(c)
    });
  }
  length(l, c) {
    return this._addCheck({
      kind: "length",
      value: l,
      ...F.errToObj(c)
    });
  }
  /**
   * Equivalent to \`.min(1)\`
   */
  nonempty(l) {
    return this.min(1, F.errToObj(l));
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
    return !!this._def.checks.find((l) => l.kind === "datetime");
  }
  get isDate() {
    return !!this._def.checks.find((l) => l.kind === "date");
  }
  get isTime() {
    return !!this._def.checks.find((l) => l.kind === "time");
  }
  get isDuration() {
    return !!this._def.checks.find((l) => l.kind === "duration");
  }
  get isEmail() {
    return !!this._def.checks.find((l) => l.kind === "email");
  }
  get isURL() {
    return !!this._def.checks.find((l) => l.kind === "url");
  }
  get isEmoji() {
    return !!this._def.checks.find((l) => l.kind === "emoji");
  }
  get isUUID() {
    return !!this._def.checks.find((l) => l.kind === "uuid");
  }
  get isNANOID() {
    return !!this._def.checks.find((l) => l.kind === "nanoid");
  }
  get isCUID() {
    return !!this._def.checks.find((l) => l.kind === "cuid");
  }
  get isCUID2() {
    return !!this._def.checks.find((l) => l.kind === "cuid2");
  }
  get isULID() {
    return !!this._def.checks.find((l) => l.kind === "ulid");
  }
  get isIP() {
    return !!this._def.checks.find((l) => l.kind === "ip");
  }
  get isCIDR() {
    return !!this._def.checks.find((l) => l.kind === "cidr");
  }
  get isBase64() {
    return !!this._def.checks.find((l) => l.kind === "base64");
  }
  get isBase64url() {
    return !!this._def.checks.find((l) => l.kind === "base64url");
  }
  get minLength() {
    let l = null;
    for (const c of this._def.checks)
      c.kind === "min" && (l === null || c.value > l) && (l = c.value);
    return l;
  }
  get maxLength() {
    let l = null;
    for (const c of this._def.checks)
      c.kind === "max" && (l === null || c.value < l) && (l = c.value);
    return l;
  }
}
Qn.create = (s) => new Qn({
  checks: [],
  typeName: ue.ZodString,
  coerce: s?.coerce ?? !1,
  ...me(s)
});
function Bp(s, l) {
  const c = (s.toString().split(".")[1] || "").length, r = (l.toString().split(".")[1] || "").length, o = c > r ? c : r, d = Number.parseInt(s.toFixed(o).replace(".", "")), m = Number.parseInt(l.toFixed(o).replace(".", ""));
  return d % m / 10 ** o;
}
class Fi extends xe {
  constructor() {
    super(...arguments), this.min = this.gte, this.max = this.lte, this.step = this.multipleOf;
  }
  _parse(l) {
    if (this._def.coerce && (l.data = Number(l.data)), this._getType(l) !== G.number) {
      const d = this._getOrReturnCtx(l);
      return V(d, {
        code: B.invalid_type,
        expected: G.number,
        received: d.parsedType
      }), le;
    }
    let r;
    const o = new At();
    for (const d of this._def.checks)
      d.kind === "int" ? ke.isInteger(l.data) || (r = this._getOrReturnCtx(l, r), V(r, {
        code: B.invalid_type,
        expected: "integer",
        received: "float",
        message: d.message
      }), o.dirty()) : d.kind === "min" ? (d.inclusive ? l.data < d.value : l.data <= d.value) && (r = this._getOrReturnCtx(l, r), V(r, {
        code: B.too_small,
        minimum: d.value,
        type: "number",
        inclusive: d.inclusive,
        exact: !1,
        message: d.message
      }), o.dirty()) : d.kind === "max" ? (d.inclusive ? l.data > d.value : l.data >= d.value) && (r = this._getOrReturnCtx(l, r), V(r, {
        code: B.too_big,
        maximum: d.value,
        type: "number",
        inclusive: d.inclusive,
        exact: !1,
        message: d.message
      }), o.dirty()) : d.kind === "multipleOf" ? Bp(l.data, d.value) !== 0 && (r = this._getOrReturnCtx(l, r), V(r, {
        code: B.not_multiple_of,
        multipleOf: d.value,
        message: d.message
      }), o.dirty()) : d.kind === "finite" ? Number.isFinite(l.data) || (r = this._getOrReturnCtx(l, r), V(r, {
        code: B.not_finite,
        message: d.message
      }), o.dirty()) : ke.assertNever(d);
    return { status: o.value, value: l.data };
  }
  gte(l, c) {
    return this.setLimit("min", l, !0, F.toString(c));
  }
  gt(l, c) {
    return this.setLimit("min", l, !1, F.toString(c));
  }
  lte(l, c) {
    return this.setLimit("max", l, !0, F.toString(c));
  }
  lt(l, c) {
    return this.setLimit("max", l, !1, F.toString(c));
  }
  setLimit(l, c, r, o) {
    return new Fi({
      ...this._def,
      checks: [
        ...this._def.checks,
        {
          kind: l,
          value: c,
          inclusive: r,
          message: F.toString(o)
        }
      ]
    });
  }
  _addCheck(l) {
    return new Fi({
      ...this._def,
      checks: [...this._def.checks, l]
    });
  }
  int(l) {
    return this._addCheck({
      kind: "int",
      message: F.toString(l)
    });
  }
  positive(l) {
    return this._addCheck({
      kind: "min",
      value: 0,
      inclusive: !1,
      message: F.toString(l)
    });
  }
  negative(l) {
    return this._addCheck({
      kind: "max",
      value: 0,
      inclusive: !1,
      message: F.toString(l)
    });
  }
  nonpositive(l) {
    return this._addCheck({
      kind: "max",
      value: 0,
      inclusive: !0,
      message: F.toString(l)
    });
  }
  nonnegative(l) {
    return this._addCheck({
      kind: "min",
      value: 0,
      inclusive: !0,
      message: F.toString(l)
    });
  }
  multipleOf(l, c) {
    return this._addCheck({
      kind: "multipleOf",
      value: l,
      message: F.toString(c)
    });
  }
  finite(l) {
    return this._addCheck({
      kind: "finite",
      message: F.toString(l)
    });
  }
  safe(l) {
    return this._addCheck({
      kind: "min",
      inclusive: !0,
      value: Number.MIN_SAFE_INTEGER,
      message: F.toString(l)
    })._addCheck({
      kind: "max",
      inclusive: !0,
      value: Number.MAX_SAFE_INTEGER,
      message: F.toString(l)
    });
  }
  get minValue() {
    let l = null;
    for (const c of this._def.checks)
      c.kind === "min" && (l === null || c.value > l) && (l = c.value);
    return l;
  }
  get maxValue() {
    let l = null;
    for (const c of this._def.checks)
      c.kind === "max" && (l === null || c.value < l) && (l = c.value);
    return l;
  }
  get isInt() {
    return !!this._def.checks.find((l) => l.kind === "int" || l.kind === "multipleOf" && ke.isInteger(l.value));
  }
  get isFinite() {
    let l = null, c = null;
    for (const r of this._def.checks) {
      if (r.kind === "finite" || r.kind === "int" || r.kind === "multipleOf")
        return !0;
      r.kind === "min" ? (c === null || r.value > c) && (c = r.value) : r.kind === "max" && (l === null || r.value < l) && (l = r.value);
    }
    return Number.isFinite(c) && Number.isFinite(l);
  }
}
Fi.create = (s) => new Fi({
  checks: [],
  typeName: ue.ZodNumber,
  coerce: s?.coerce || !1,
  ...me(s)
});
class Fl extends xe {
  constructor() {
    super(...arguments), this.min = this.gte, this.max = this.lte;
  }
  _parse(l) {
    if (this._def.coerce)
      try {
        l.data = BigInt(l.data);
      } catch {
        return this._getInvalidInput(l);
      }
    if (this._getType(l) !== G.bigint)
      return this._getInvalidInput(l);
    let r;
    const o = new At();
    for (const d of this._def.checks)
      d.kind === "min" ? (d.inclusive ? l.data < d.value : l.data <= d.value) && (r = this._getOrReturnCtx(l, r), V(r, {
        code: B.too_small,
        type: "bigint",
        minimum: d.value,
        inclusive: d.inclusive,
        message: d.message
      }), o.dirty()) : d.kind === "max" ? (d.inclusive ? l.data > d.value : l.data >= d.value) && (r = this._getOrReturnCtx(l, r), V(r, {
        code: B.too_big,
        type: "bigint",
        maximum: d.value,
        inclusive: d.inclusive,
        message: d.message
      }), o.dirty()) : d.kind === "multipleOf" ? l.data % d.value !== BigInt(0) && (r = this._getOrReturnCtx(l, r), V(r, {
        code: B.not_multiple_of,
        multipleOf: d.value,
        message: d.message
      }), o.dirty()) : ke.assertNever(d);
    return { status: o.value, value: l.data };
  }
  _getInvalidInput(l) {
    const c = this._getOrReturnCtx(l);
    return V(c, {
      code: B.invalid_type,
      expected: G.bigint,
      received: c.parsedType
    }), le;
  }
  gte(l, c) {
    return this.setLimit("min", l, !0, F.toString(c));
  }
  gt(l, c) {
    return this.setLimit("min", l, !1, F.toString(c));
  }
  lte(l, c) {
    return this.setLimit("max", l, !0, F.toString(c));
  }
  lt(l, c) {
    return this.setLimit("max", l, !1, F.toString(c));
  }
  setLimit(l, c, r, o) {
    return new Fl({
      ...this._def,
      checks: [
        ...this._def.checks,
        {
          kind: l,
          value: c,
          inclusive: r,
          message: F.toString(o)
        }
      ]
    });
  }
  _addCheck(l) {
    return new Fl({
      ...this._def,
      checks: [...this._def.checks, l]
    });
  }
  positive(l) {
    return this._addCheck({
      kind: "min",
      value: BigInt(0),
      inclusive: !1,
      message: F.toString(l)
    });
  }
  negative(l) {
    return this._addCheck({
      kind: "max",
      value: BigInt(0),
      inclusive: !1,
      message: F.toString(l)
    });
  }
  nonpositive(l) {
    return this._addCheck({
      kind: "max",
      value: BigInt(0),
      inclusive: !0,
      message: F.toString(l)
    });
  }
  nonnegative(l) {
    return this._addCheck({
      kind: "min",
      value: BigInt(0),
      inclusive: !0,
      message: F.toString(l)
    });
  }
  multipleOf(l, c) {
    return this._addCheck({
      kind: "multipleOf",
      value: l,
      message: F.toString(c)
    });
  }
  get minValue() {
    let l = null;
    for (const c of this._def.checks)
      c.kind === "min" && (l === null || c.value > l) && (l = c.value);
    return l;
  }
  get maxValue() {
    let l = null;
    for (const c of this._def.checks)
      c.kind === "max" && (l === null || c.value < l) && (l = c.value);
    return l;
  }
}
Fl.create = (s) => new Fl({
  checks: [],
  typeName: ue.ZodBigInt,
  coerce: s?.coerce ?? !1,
  ...me(s)
});
class qo extends xe {
  _parse(l) {
    if (this._def.coerce && (l.data = !!l.data), this._getType(l) !== G.boolean) {
      const r = this._getOrReturnCtx(l);
      return V(r, {
        code: B.invalid_type,
        expected: G.boolean,
        received: r.parsedType
      }), le;
    }
    return ln(l.data);
  }
}
qo.create = (s) => new qo({
  typeName: ue.ZodBoolean,
  coerce: s?.coerce || !1,
  ...me(s)
});
class js extends xe {
  _parse(l) {
    if (this._def.coerce && (l.data = new Date(l.data)), this._getType(l) !== G.date) {
      const d = this._getOrReturnCtx(l);
      return V(d, {
        code: B.invalid_type,
        expected: G.date,
        received: d.parsedType
      }), le;
    }
    if (Number.isNaN(l.data.getTime())) {
      const d = this._getOrReturnCtx(l);
      return V(d, {
        code: B.invalid_date
      }), le;
    }
    const r = new At();
    let o;
    for (const d of this._def.checks)
      d.kind === "min" ? l.data.getTime() < d.value && (o = this._getOrReturnCtx(l, o), V(o, {
        code: B.too_small,
        message: d.message,
        inclusive: !0,
        exact: !1,
        minimum: d.value,
        type: "date"
      }), r.dirty()) : d.kind === "max" ? l.data.getTime() > d.value && (o = this._getOrReturnCtx(l, o), V(o, {
        code: B.too_big,
        message: d.message,
        inclusive: !0,
        exact: !1,
        maximum: d.value,
        type: "date"
      }), r.dirty()) : ke.assertNever(d);
    return {
      status: r.value,
      value: new Date(l.data.getTime())
    };
  }
  _addCheck(l) {
    return new js({
      ...this._def,
      checks: [...this._def.checks, l]
    });
  }
  min(l, c) {
    return this._addCheck({
      kind: "min",
      value: l.getTime(),
      message: F.toString(c)
    });
  }
  max(l, c) {
    return this._addCheck({
      kind: "max",
      value: l.getTime(),
      message: F.toString(c)
    });
  }
  get minDate() {
    let l = null;
    for (const c of this._def.checks)
      c.kind === "min" && (l === null || c.value > l) && (l = c.value);
    return l != null ? new Date(l) : null;
  }
  get maxDate() {
    let l = null;
    for (const c of this._def.checks)
      c.kind === "max" && (l === null || c.value < l) && (l = c.value);
    return l != null ? new Date(l) : null;
  }
}
js.create = (s) => new js({
  checks: [],
  coerce: s?.coerce || !1,
  typeName: ue.ZodDate,
  ...me(s)
});
class Dg extends xe {
  _parse(l) {
    if (this._getType(l) !== G.symbol) {
      const r = this._getOrReturnCtx(l);
      return V(r, {
        code: B.invalid_type,
        expected: G.symbol,
        received: r.parsedType
      }), le;
    }
    return ln(l.data);
  }
}
Dg.create = (s) => new Dg({
  typeName: ue.ZodSymbol,
  ...me(s)
});
class Io extends xe {
  _parse(l) {
    if (this._getType(l) !== G.undefined) {
      const r = this._getOrReturnCtx(l);
      return V(r, {
        code: B.invalid_type,
        expected: G.undefined,
        received: r.parsedType
      }), le;
    }
    return ln(l.data);
  }
}
Io.create = (s) => new Io({
  typeName: ue.ZodUndefined,
  ...me(s)
});
class Ho extends xe {
  _parse(l) {
    if (this._getType(l) !== G.null) {
      const r = this._getOrReturnCtx(l);
      return V(r, {
        code: B.invalid_type,
        expected: G.null,
        received: r.parsedType
      }), le;
    }
    return ln(l.data);
  }
}
Ho.create = (s) => new Ho({
  typeName: ue.ZodNull,
  ...me(s)
});
class jg extends xe {
  constructor() {
    super(...arguments), this._any = !0;
  }
  _parse(l) {
    return ln(l.data);
  }
}
jg.create = (s) => new jg({
  typeName: ue.ZodAny,
  ...me(s)
});
class Ug extends xe {
  constructor() {
    super(...arguments), this._unknown = !0;
  }
  _parse(l) {
    return ln(l.data);
  }
}
Ug.create = (s) => new Ug({
  typeName: ue.ZodUnknown,
  ...me(s)
});
class Oa extends xe {
  _parse(l) {
    const c = this._getOrReturnCtx(l);
    return V(c, {
      code: B.invalid_type,
      expected: G.never,
      received: c.parsedType
    }), le;
  }
}
Oa.create = (s) => new Oa({
  typeName: ue.ZodNever,
  ...me(s)
});
class wg extends xe {
  _parse(l) {
    if (this._getType(l) !== G.undefined) {
      const r = this._getOrReturnCtx(l);
      return V(r, {
        code: B.invalid_type,
        expected: G.void,
        received: r.parsedType
      }), le;
    }
    return ln(l.data);
  }
}
wg.create = (s) => new wg({
  typeName: ue.ZodVoid,
  ...me(s)
});
class Mn extends xe {
  _parse(l) {
    const { ctx: c, status: r } = this._processInputParams(l), o = this._def;
    if (c.parsedType !== G.array)
      return V(c, {
        code: B.invalid_type,
        expected: G.array,
        received: c.parsedType
      }), le;
    if (o.exactLength !== null) {
      const m = c.data.length > o.exactLength.value, g = c.data.length < o.exactLength.value;
      (m || g) && (V(c, {
        code: m ? B.too_big : B.too_small,
        minimum: g ? o.exactLength.value : void 0,
        maximum: m ? o.exactLength.value : void 0,
        type: "array",
        inclusive: !0,
        exact: !0,
        message: o.exactLength.message
      }), r.dirty());
    }
    if (o.minLength !== null && c.data.length < o.minLength.value && (V(c, {
      code: B.too_small,
      minimum: o.minLength.value,
      type: "array",
      inclusive: !0,
      exact: !1,
      message: o.minLength.message
    }), r.dirty()), o.maxLength !== null && c.data.length > o.maxLength.value && (V(c, {
      code: B.too_big,
      maximum: o.maxLength.value,
      type: "array",
      inclusive: !0,
      exact: !1,
      message: o.maxLength.message
    }), r.dirty()), c.common.async)
      return Promise.all([...c.data].map((m, g) => o.type._parseAsync(new kn(c, m, c.path, g)))).then((m) => At.mergeArray(r, m));
    const d = [...c.data].map((m, g) => o.type._parseSync(new kn(c, m, c.path, g)));
    return At.mergeArray(r, d);
  }
  get element() {
    return this._def.type;
  }
  min(l, c) {
    return new Mn({
      ...this._def,
      minLength: { value: l, message: F.toString(c) }
    });
  }
  max(l, c) {
    return new Mn({
      ...this._def,
      maxLength: { value: l, message: F.toString(c) }
    });
  }
  length(l, c) {
    return new Mn({
      ...this._def,
      exactLength: { value: l, message: F.toString(c) }
    });
  }
  nonempty(l) {
    return this.min(1, l);
  }
}
Mn.create = (s, l) => new Mn({
  type: s,
  minLength: null,
  maxLength: null,
  exactLength: null,
  typeName: ue.ZodArray,
  ...me(l)
});
function Ki(s) {
  if (s instanceof at) {
    const l = {};
    for (const c in s.shape) {
      const r = s.shape[c];
      l[c] = Kn.create(Ki(r));
    }
    return new at({
      ...s._def,
      shape: () => l
    });
  } else return s instanceof Mn ? new Mn({
    ...s._def,
    type: Ki(s.element)
  }) : s instanceof Kn ? Kn.create(Ki(s.unwrap())) : s instanceof ni ? ni.create(Ki(s.unwrap())) : s instanceof Pa ? Pa.create(s.items.map((l) => Ki(l))) : s;
}
class at extends xe {
  constructor() {
    super(...arguments), this._cached = null, this.nonstrict = this.passthrough, this.augment = this.extend;
  }
  _getCached() {
    if (this._cached !== null)
      return this._cached;
    const l = this._def.shape(), c = ke.objectKeys(l);
    return this._cached = { shape: l, keys: c }, this._cached;
  }
  _parse(l) {
    if (this._getType(l) !== G.object) {
      const p = this._getOrReturnCtx(l);
      return V(p, {
        code: B.invalid_type,
        expected: G.object,
        received: p.parsedType
      }), le;
    }
    const { status: r, ctx: o } = this._processInputParams(l), { shape: d, keys: m } = this._getCached(), g = [];
    if (!(this._def.catchall instanceof Oa && this._def.unknownKeys === "strip"))
      for (const p in o.data)
        m.includes(p) || g.push(p);
    const S = [];
    for (const p of m) {
      const M = d[p], v = o.data[p];
      S.push({
        key: { status: "valid", value: p },
        value: M._parse(new kn(o, v, o.path, p)),
        alwaysSet: p in o.data
      });
    }
    if (this._def.catchall instanceof Oa) {
      const p = this._def.unknownKeys;
      if (p === "passthrough")
        for (const M of g)
          S.push({
            key: { status: "valid", value: M },
            value: { status: "valid", value: o.data[M] }
          });
      else if (p === "strict")
        g.length > 0 && (V(o, {
          code: B.unrecognized_keys,
          keys: g
        }), r.dirty());
      else if (p !== "strip") throw new Error("Internal ZodObject error: invalid unknownKeys value.");
    } else {
      const p = this._def.catchall;
      for (const M of g) {
        const v = o.data[M];
        S.push({
          key: { status: "valid", value: M },
          value: p._parse(
            new kn(o, v, o.path, M)
            //, ctx.child(key), value, getParsedType(value)
          ),
          alwaysSet: M in o.data
        });
      }
    }
    return o.common.async ? Promise.resolve().then(async () => {
      const p = [];
      for (const M of S) {
        const v = await M.key, E = await M.value;
        p.push({
          key: v,
          value: E,
          alwaysSet: M.alwaysSet
        });
      }
      return p;
    }).then((p) => At.mergeObjectSync(r, p)) : At.mergeObjectSync(r, S);
  }
  get shape() {
    return this._def.shape();
  }
  strict(l) {
    return F.errToObj, new at({
      ...this._def,
      unknownKeys: "strict",
      ...l !== void 0 ? {
        errorMap: (c, r) => {
          const o = this._def.errorMap?.(c, r).message ?? r.defaultError;
          return c.code === "unrecognized_keys" ? {
            message: F.errToObj(l).message ?? o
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
  extend(l) {
    return new at({
      ...this._def,
      shape: () => ({
        ...this._def.shape(),
        ...l
      })
    });
  }
  /**
   * Prior to zod@1.0.12 there was a bug in the
   * inferred type of merged objects. Please
   * upgrade if you are experiencing issues.
   */
  merge(l) {
    return new at({
      unknownKeys: l._def.unknownKeys,
      catchall: l._def.catchall,
      shape: () => ({
        ...this._def.shape(),
        ...l._def.shape()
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
  setKey(l, c) {
    return this.augment({ [l]: c });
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
  catchall(l) {
    return new at({
      ...this._def,
      catchall: l
    });
  }
  pick(l) {
    const c = {};
    for (const r of ke.objectKeys(l))
      l[r] && this.shape[r] && (c[r] = this.shape[r]);
    return new at({
      ...this._def,
      shape: () => c
    });
  }
  omit(l) {
    const c = {};
    for (const r of ke.objectKeys(this.shape))
      l[r] || (c[r] = this.shape[r]);
    return new at({
      ...this._def,
      shape: () => c
    });
  }
  /**
   * @deprecated
   */
  deepPartial() {
    return Ki(this);
  }
  partial(l) {
    const c = {};
    for (const r of ke.objectKeys(this.shape)) {
      const o = this.shape[r];
      l && !l[r] ? c[r] = o : c[r] = o.optional();
    }
    return new at({
      ...this._def,
      shape: () => c
    });
  }
  required(l) {
    const c = {};
    for (const r of ke.objectKeys(this.shape))
      if (l && !l[r])
        c[r] = this.shape[r];
      else {
        let d = this.shape[r];
        for (; d instanceof Kn; )
          d = d._def.innerType;
        c[r] = d;
      }
    return new at({
      ...this._def,
      shape: () => c
    });
  }
  keyof() {
    return ev(ke.objectKeys(this.shape));
  }
}
at.create = (s, l) => new at({
  shape: () => s,
  unknownKeys: "strip",
  catchall: Oa.create(),
  typeName: ue.ZodObject,
  ...me(l)
});
at.strictCreate = (s, l) => new at({
  shape: () => s,
  unknownKeys: "strict",
  catchall: Oa.create(),
  typeName: ue.ZodObject,
  ...me(l)
});
at.lazycreate = (s, l) => new at({
  shape: s,
  unknownKeys: "strip",
  catchall: Oa.create(),
  typeName: ue.ZodObject,
  ...me(l)
});
class Us extends xe {
  _parse(l) {
    const { ctx: c } = this._processInputParams(l), r = this._def.options;
    function o(d) {
      for (const g of d)
        if (g.result.status === "valid")
          return g.result;
      for (const g of d)
        if (g.result.status === "dirty")
          return c.common.issues.push(...g.ctx.common.issues), g.result;
      const m = d.map((g) => new Jn(g.ctx.common.issues));
      return V(c, {
        code: B.invalid_union,
        unionErrors: m
      }), le;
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
      for (const S of r) {
        const p = {
          ...c,
          common: {
            ...c.common,
            issues: []
          },
          parent: null
        }, M = S._parseSync({
          data: c.data,
          path: c.path,
          parent: p
        });
        if (M.status === "valid")
          return M;
        M.status === "dirty" && !d && (d = { result: M, ctx: p }), p.common.issues.length && m.push(p.common.issues);
      }
      if (d)
        return c.common.issues.push(...d.ctx.common.issues), d.result;
      const g = m.map((S) => new Jn(S));
      return V(c, {
        code: B.invalid_union,
        unionErrors: g
      }), le;
    }
  }
  get options() {
    return this._def.options;
  }
}
Us.create = (s, l) => new Us({
  options: s,
  typeName: ue.ZodUnion,
  ...me(l)
});
const Xn = (s) => s instanceof Zo ? Xn(s.schema) : s instanceof ti ? Xn(s.innerType()) : s instanceof Is ? [s.value] : s instanceof ei ? s.options : s instanceof Yo ? ke.objectValues(s.enum) : s instanceof Bs ? Xn(s._def.innerType) : s instanceof Io ? [void 0] : s instanceof Ho ? [null] : s instanceof Kn ? [void 0, ...Xn(s.unwrap())] : s instanceof ni ? [null, ...Xn(s.unwrap())] : s instanceof tv || s instanceof Ys ? Xn(s.unwrap()) : s instanceof Zs ? Xn(s._def.innerType) : [];
class Go extends xe {
  _parse(l) {
    const { ctx: c } = this._processInputParams(l);
    if (c.parsedType !== G.object)
      return V(c, {
        code: B.invalid_type,
        expected: G.object,
        received: c.parsedType
      }), le;
    const r = this.discriminator, o = c.data[r], d = this.optionsMap.get(o);
    return d ? c.common.async ? d._parseAsync({
      data: c.data,
      path: c.path,
      parent: c
    }) : d._parseSync({
      data: c.data,
      path: c.path,
      parent: c
    }) : (V(c, {
      code: B.invalid_union_discriminator,
      options: Array.from(this.optionsMap.keys()),
      path: [r]
    }), le);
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
  static create(l, c, r) {
    const o = /* @__PURE__ */ new Map();
    for (const d of c) {
      const m = Xn(d.shape[l]);
      if (!m.length)
        throw new Error(\`A discriminator value for key \\\`\${l}\\\` could not be extracted from all schema options\`);
      for (const g of m) {
        if (o.has(g))
          throw new Error(\`Discriminator property \${String(l)} has duplicate value \${String(g)}\`);
        o.set(g, d);
      }
    }
    return new Go({
      typeName: ue.ZodDiscriminatedUnion,
      discriminator: l,
      options: c,
      optionsMap: o,
      ...me(r)
    });
  }
}
function Bo(s, l) {
  const c = Ea(s), r = Ea(l);
  if (s === l)
    return { valid: !0, data: s };
  if (c === G.object && r === G.object) {
    const o = ke.objectKeys(l), d = ke.objectKeys(s).filter((g) => o.indexOf(g) !== -1), m = { ...s, ...l };
    for (const g of d) {
      const S = Bo(s[g], l[g]);
      if (!S.valid)
        return { valid: !1 };
      m[g] = S.data;
    }
    return { valid: !0, data: m };
  } else if (c === G.array && r === G.array) {
    if (s.length !== l.length)
      return { valid: !1 };
    const o = [];
    for (let d = 0; d < s.length; d++) {
      const m = s[d], g = l[d], S = Bo(m, g);
      if (!S.valid)
        return { valid: !1 };
      o.push(S.data);
    }
    return { valid: !0, data: o };
  } else return c === G.date && r === G.date && +s == +l ? { valid: !0, data: s } : { valid: !1 };
}
class ws extends xe {
  _parse(l) {
    const { status: c, ctx: r } = this._processInputParams(l), o = (d, m) => {
      if (Ng(d) || Ng(m))
        return le;
      const g = Bo(d.value, m.value);
      return g.valid ? ((Cg(d) || Cg(m)) && c.dirty(), { status: c.value, value: g.data }) : (V(r, {
        code: B.invalid_intersection_types
      }), le);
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
ws.create = (s, l, c) => new ws({
  left: s,
  right: l,
  typeName: ue.ZodIntersection,
  ...me(c)
});
class Pa extends xe {
  _parse(l) {
    const { status: c, ctx: r } = this._processInputParams(l);
    if (r.parsedType !== G.array)
      return V(r, {
        code: B.invalid_type,
        expected: G.array,
        received: r.parsedType
      }), le;
    if (r.data.length < this._def.items.length)
      return V(r, {
        code: B.too_small,
        minimum: this._def.items.length,
        inclusive: !0,
        exact: !1,
        type: "array"
      }), le;
    !this._def.rest && r.data.length > this._def.items.length && (V(r, {
      code: B.too_big,
      maximum: this._def.items.length,
      inclusive: !0,
      exact: !1,
      type: "array"
    }), c.dirty());
    const d = [...r.data].map((m, g) => {
      const S = this._def.items[g] || this._def.rest;
      return S ? S._parse(new kn(r, m, r.path, g)) : null;
    }).filter((m) => !!m);
    return r.common.async ? Promise.all(d).then((m) => At.mergeArray(c, m)) : At.mergeArray(c, d);
  }
  get items() {
    return this._def.items;
  }
  rest(l) {
    return new Pa({
      ...this._def,
      rest: l
    });
  }
}
Pa.create = (s, l) => {
  if (!Array.isArray(s))
    throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
  return new Pa({
    items: s,
    typeName: ue.ZodTuple,
    rest: null,
    ...me(l)
  });
};
class qs extends xe {
  get keySchema() {
    return this._def.keyType;
  }
  get valueSchema() {
    return this._def.valueType;
  }
  _parse(l) {
    const { status: c, ctx: r } = this._processInputParams(l);
    if (r.parsedType !== G.object)
      return V(r, {
        code: B.invalid_type,
        expected: G.object,
        received: r.parsedType
      }), le;
    const o = [], d = this._def.keyType, m = this._def.valueType;
    for (const g in r.data)
      o.push({
        key: d._parse(new kn(r, g, r.path, g)),
        value: m._parse(new kn(r, r.data[g], r.path, g)),
        alwaysSet: g in r.data
      });
    return r.common.async ? At.mergeObjectAsync(c, o) : At.mergeObjectSync(c, o);
  }
  get element() {
    return this._def.valueType;
  }
  static create(l, c, r) {
    return c instanceof xe ? new qs({
      keyType: l,
      valueType: c,
      typeName: ue.ZodRecord,
      ...me(r)
    }) : new qs({
      keyType: Qn.create(),
      valueType: l,
      typeName: ue.ZodRecord,
      ...me(c)
    });
  }
}
class qg extends xe {
  get keySchema() {
    return this._def.keyType;
  }
  get valueSchema() {
    return this._def.valueType;
  }
  _parse(l) {
    const { status: c, ctx: r } = this._processInputParams(l);
    if (r.parsedType !== G.map)
      return V(r, {
        code: B.invalid_type,
        expected: G.map,
        received: r.parsedType
      }), le;
    const o = this._def.keyType, d = this._def.valueType, m = [...r.data.entries()].map(([g, S], p) => ({
      key: o._parse(new kn(r, g, r.path, [p, "key"])),
      value: d._parse(new kn(r, S, r.path, [p, "value"]))
    }));
    if (r.common.async) {
      const g = /* @__PURE__ */ new Map();
      return Promise.resolve().then(async () => {
        for (const S of m) {
          const p = await S.key, M = await S.value;
          if (p.status === "aborted" || M.status === "aborted")
            return le;
          (p.status === "dirty" || M.status === "dirty") && c.dirty(), g.set(p.value, M.value);
        }
        return { status: c.value, value: g };
      });
    } else {
      const g = /* @__PURE__ */ new Map();
      for (const S of m) {
        const p = S.key, M = S.value;
        if (p.status === "aborted" || M.status === "aborted")
          return le;
        (p.status === "dirty" || M.status === "dirty") && c.dirty(), g.set(p.value, M.value);
      }
      return { status: c.value, value: g };
    }
  }
}
qg.create = (s, l, c) => new qg({
  valueType: l,
  keyType: s,
  typeName: ue.ZodMap,
  ...me(c)
});
class Wl extends xe {
  _parse(l) {
    const { status: c, ctx: r } = this._processInputParams(l);
    if (r.parsedType !== G.set)
      return V(r, {
        code: B.invalid_type,
        expected: G.set,
        received: r.parsedType
      }), le;
    const o = this._def;
    o.minSize !== null && r.data.size < o.minSize.value && (V(r, {
      code: B.too_small,
      minimum: o.minSize.value,
      type: "set",
      inclusive: !0,
      exact: !1,
      message: o.minSize.message
    }), c.dirty()), o.maxSize !== null && r.data.size > o.maxSize.value && (V(r, {
      code: B.too_big,
      maximum: o.maxSize.value,
      type: "set",
      inclusive: !0,
      exact: !1,
      message: o.maxSize.message
    }), c.dirty());
    const d = this._def.valueType;
    function m(S) {
      const p = /* @__PURE__ */ new Set();
      for (const M of S) {
        if (M.status === "aborted")
          return le;
        M.status === "dirty" && c.dirty(), p.add(M.value);
      }
      return { status: c.value, value: p };
    }
    const g = [...r.data.values()].map((S, p) => d._parse(new kn(r, S, r.path, p)));
    return r.common.async ? Promise.all(g).then((S) => m(S)) : m(g);
  }
  min(l, c) {
    return new Wl({
      ...this._def,
      minSize: { value: l, message: F.toString(c) }
    });
  }
  max(l, c) {
    return new Wl({
      ...this._def,
      maxSize: { value: l, message: F.toString(c) }
    });
  }
  size(l, c) {
    return this.min(l, c).max(l, c);
  }
  nonempty(l) {
    return this.min(1, l);
  }
}
Wl.create = (s, l) => new Wl({
  valueType: s,
  minSize: null,
  maxSize: null,
  typeName: ue.ZodSet,
  ...me(l)
});
class Zo extends xe {
  get schema() {
    return this._def.getter();
  }
  _parse(l) {
    const { ctx: c } = this._processInputParams(l);
    return this._def.getter()._parse({ data: c.data, path: c.path, parent: c });
  }
}
Zo.create = (s, l) => new Zo({
  getter: s,
  typeName: ue.ZodLazy,
  ...me(l)
});
class Is extends xe {
  _parse(l) {
    if (l.data !== this._def.value) {
      const c = this._getOrReturnCtx(l);
      return V(c, {
        received: c.data,
        code: B.invalid_literal,
        expected: this._def.value
      }), le;
    }
    return { status: "valid", value: l.data };
  }
  get value() {
    return this._def.value;
  }
}
Is.create = (s, l) => new Is({
  value: s,
  typeName: ue.ZodLiteral,
  ...me(l)
});
function ev(s, l) {
  return new ei({
    values: s,
    typeName: ue.ZodEnum,
    ...me(l)
  });
}
class ei extends xe {
  _parse(l) {
    if (typeof l.data != "string") {
      const c = this._getOrReturnCtx(l), r = this._def.values;
      return V(c, {
        expected: ke.joinValues(r),
        received: c.parsedType,
        code: B.invalid_type
      }), le;
    }
    if (this._cache || (this._cache = new Set(this._def.values)), !this._cache.has(l.data)) {
      const c = this._getOrReturnCtx(l), r = this._def.values;
      return V(c, {
        received: c.data,
        code: B.invalid_enum_value,
        options: r
      }), le;
    }
    return ln(l.data);
  }
  get options() {
    return this._def.values;
  }
  get enum() {
    const l = {};
    for (const c of this._def.values)
      l[c] = c;
    return l;
  }
  get Values() {
    const l = {};
    for (const c of this._def.values)
      l[c] = c;
    return l;
  }
  get Enum() {
    const l = {};
    for (const c of this._def.values)
      l[c] = c;
    return l;
  }
  extract(l, c = this._def) {
    return ei.create(l, {
      ...this._def,
      ...c
    });
  }
  exclude(l, c = this._def) {
    return ei.create(this.options.filter((r) => !l.includes(r)), {
      ...this._def,
      ...c
    });
  }
}
ei.create = ev;
class Yo extends xe {
  _parse(l) {
    const c = ke.getValidEnumValues(this._def.values), r = this._getOrReturnCtx(l);
    if (r.parsedType !== G.string && r.parsedType !== G.number) {
      const o = ke.objectValues(c);
      return V(r, {
        expected: ke.joinValues(o),
        received: r.parsedType,
        code: B.invalid_type
      }), le;
    }
    if (this._cache || (this._cache = new Set(ke.getValidEnumValues(this._def.values))), !this._cache.has(l.data)) {
      const o = ke.objectValues(c);
      return V(r, {
        received: r.data,
        code: B.invalid_enum_value,
        options: o
      }), le;
    }
    return ln(l.data);
  }
  get enum() {
    return this._def.values;
  }
}
Yo.create = (s, l) => new Yo({
  values: s,
  typeName: ue.ZodNativeEnum,
  ...me(l)
});
class Hs extends xe {
  unwrap() {
    return this._def.type;
  }
  _parse(l) {
    const { ctx: c } = this._processInputParams(l);
    if (c.parsedType !== G.promise && c.common.async === !1)
      return V(c, {
        code: B.invalid_type,
        expected: G.promise,
        received: c.parsedType
      }), le;
    const r = c.parsedType === G.promise ? c.data : Promise.resolve(c.data);
    return ln(r.then((o) => this._def.type.parseAsync(o, {
      path: c.path,
      errorMap: c.common.contextualErrorMap
    })));
  }
}
Hs.create = (s, l) => new Hs({
  type: s,
  typeName: ue.ZodPromise,
  ...me(l)
});
class ti extends xe {
  innerType() {
    return this._def.schema;
  }
  sourceType() {
    return this._def.schema._def.typeName === ue.ZodEffects ? this._def.schema.sourceType() : this._def.schema;
  }
  _parse(l) {
    const { status: c, ctx: r } = this._processInputParams(l), o = this._def.effect || null, d = {
      addIssue: (m) => {
        V(r, m), m.fatal ? c.abort() : c.dirty();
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
            return le;
          const S = await this._def.schema._parseAsync({
            data: g,
            path: r.path,
            parent: r
          });
          return S.status === "aborted" ? le : S.status === "dirty" || c.value === "dirty" ? Kl(S.value) : S;
        });
      {
        if (c.value === "aborted")
          return le;
        const g = this._def.schema._parseSync({
          data: m,
          path: r.path,
          parent: r
        });
        return g.status === "aborted" ? le : g.status === "dirty" || c.value === "dirty" ? Kl(g.value) : g;
      }
    }
    if (o.type === "refinement") {
      const m = (g) => {
        const S = o.refinement(g, d);
        if (r.common.async)
          return Promise.resolve(S);
        if (S instanceof Promise)
          throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
        return g;
      };
      if (r.common.async === !1) {
        const g = this._def.schema._parseSync({
          data: r.data,
          path: r.path,
          parent: r
        });
        return g.status === "aborted" ? le : (g.status === "dirty" && c.dirty(), m(g.value), { status: c.value, value: g.value });
      } else
        return this._def.schema._parseAsync({ data: r.data, path: r.path, parent: r }).then((g) => g.status === "aborted" ? le : (g.status === "dirty" && c.dirty(), m(g.value).then(() => ({ status: c.value, value: g.value }))));
    }
    if (o.type === "transform")
      if (r.common.async === !1) {
        const m = this._def.schema._parseSync({
          data: r.data,
          path: r.path,
          parent: r
        });
        if (!$i(m))
          return le;
        const g = o.transform(m.value, d);
        if (g instanceof Promise)
          throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");
        return { status: c.value, value: g };
      } else
        return this._def.schema._parseAsync({ data: r.data, path: r.path, parent: r }).then((m) => $i(m) ? Promise.resolve(o.transform(m.value, d)).then((g) => ({
          status: c.value,
          value: g
        })) : le);
    ke.assertNever(o);
  }
}
ti.create = (s, l, c) => new ti({
  schema: s,
  typeName: ue.ZodEffects,
  effect: l,
  ...me(c)
});
ti.createWithPreprocess = (s, l, c) => new ti({
  schema: l,
  effect: { type: "preprocess", transform: s },
  typeName: ue.ZodEffects,
  ...me(c)
});
class Kn extends xe {
  _parse(l) {
    return this._getType(l) === G.undefined ? ln(void 0) : this._def.innerType._parse(l);
  }
  unwrap() {
    return this._def.innerType;
  }
}
Kn.create = (s, l) => new Kn({
  innerType: s,
  typeName: ue.ZodOptional,
  ...me(l)
});
class ni extends xe {
  _parse(l) {
    return this._getType(l) === G.null ? ln(null) : this._def.innerType._parse(l);
  }
  unwrap() {
    return this._def.innerType;
  }
}
ni.create = (s, l) => new ni({
  innerType: s,
  typeName: ue.ZodNullable,
  ...me(l)
});
class Bs extends xe {
  _parse(l) {
    const { ctx: c } = this._processInputParams(l);
    let r = c.data;
    return c.parsedType === G.undefined && (r = this._def.defaultValue()), this._def.innerType._parse({
      data: r,
      path: c.path,
      parent: c
    });
  }
  removeDefault() {
    return this._def.innerType;
  }
}
Bs.create = (s, l) => new Bs({
  innerType: s,
  typeName: ue.ZodDefault,
  defaultValue: typeof l.default == "function" ? l.default : () => l.default,
  ...me(l)
});
class Zs extends xe {
  _parse(l) {
    const { ctx: c } = this._processInputParams(l), r = {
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
Zs.create = (s, l) => new Zs({
  innerType: s,
  typeName: ue.ZodCatch,
  catchValue: typeof l.catch == "function" ? l.catch : () => l.catch,
  ...me(l)
});
class Ig extends xe {
  _parse(l) {
    if (this._getType(l) !== G.nan) {
      const r = this._getOrReturnCtx(l);
      return V(r, {
        code: B.invalid_type,
        expected: G.nan,
        received: r.parsedType
      }), le;
    }
    return { status: "valid", value: l.data };
  }
}
Ig.create = (s) => new Ig({
  typeName: ue.ZodNaN,
  ...me(s)
});
class tv extends xe {
  _parse(l) {
    const { ctx: c } = this._processInputParams(l), r = c.data;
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
class Qo extends xe {
  _parse(l) {
    const { status: c, ctx: r } = this._processInputParams(l);
    if (r.common.async)
      return (async () => {
        const d = await this._def.in._parseAsync({
          data: r.data,
          path: r.path,
          parent: r
        });
        return d.status === "aborted" ? le : d.status === "dirty" ? (c.dirty(), Kl(d.value)) : this._def.out._parseAsync({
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
      return o.status === "aborted" ? le : o.status === "dirty" ? (c.dirty(), {
        status: "dirty",
        value: o.value
      }) : this._def.out._parseSync({
        data: o.value,
        path: r.path,
        parent: r
      });
    }
  }
  static create(l, c) {
    return new Qo({
      in: l,
      out: c,
      typeName: ue.ZodPipeline
    });
  }
}
class Ys extends xe {
  _parse(l) {
    const c = this._def.innerType._parse(l), r = (o) => ($i(o) && (o.value = Object.freeze(o.value)), o);
    return Ds(c) ? c.then((o) => r(o)) : r(c);
  }
  unwrap() {
    return this._def.innerType;
  }
}
Ys.create = (s, l) => new Ys({
  innerType: s,
  typeName: ue.ZodReadonly,
  ...me(l)
});
var ue;
(function(s) {
  s.ZodString = "ZodString", s.ZodNumber = "ZodNumber", s.ZodNaN = "ZodNaN", s.ZodBigInt = "ZodBigInt", s.ZodBoolean = "ZodBoolean", s.ZodDate = "ZodDate", s.ZodSymbol = "ZodSymbol", s.ZodUndefined = "ZodUndefined", s.ZodNull = "ZodNull", s.ZodAny = "ZodAny", s.ZodUnknown = "ZodUnknown", s.ZodNever = "ZodNever", s.ZodVoid = "ZodVoid", s.ZodArray = "ZodArray", s.ZodObject = "ZodObject", s.ZodUnion = "ZodUnion", s.ZodDiscriminatedUnion = "ZodDiscriminatedUnion", s.ZodIntersection = "ZodIntersection", s.ZodTuple = "ZodTuple", s.ZodRecord = "ZodRecord", s.ZodMap = "ZodMap", s.ZodSet = "ZodSet", s.ZodFunction = "ZodFunction", s.ZodLazy = "ZodLazy", s.ZodLiteral = "ZodLiteral", s.ZodEnum = "ZodEnum", s.ZodEffects = "ZodEffects", s.ZodNativeEnum = "ZodNativeEnum", s.ZodOptional = "ZodOptional", s.ZodNullable = "ZodNullable", s.ZodDefault = "ZodDefault", s.ZodCatch = "ZodCatch", s.ZodPromise = "ZodPromise", s.ZodBranded = "ZodBranded", s.ZodPipeline = "ZodPipeline", s.ZodReadonly = "ZodReadonly";
})(ue || (ue = {}));
const Gn = Qn.create, an = Fi.create, Pl = qo.create;
Oa.create;
const $l = Mn.create, jt = at.create;
Us.create;
const Vo = Go.create;
ws.create;
Pa.create;
const Rt = qs.create, Wa = Is.create, Vs = ei.create;
Hs.create;
Kn.create;
ni.create;
const eu = an().int().nonnegative().finite(), Do = jt({
  x: an().finite(),
  y: an().finite()
}), nv = jt({
  width: an().positive().finite(),
  height: an().positive().finite()
}), Cs = jt({
  startMs: eu,
  endMs: eu
}).refine((s) => s.endMs > s.startMs, {
  message: "TimeRange endMs must be strictly greater than startMs"
}), Zp = jt({
  position: Do,
  size: nv,
  scale: Do.optional(),
  rotationDeg: an().finite(),
  flipX: Pl(),
  flipY: Pl(),
  anchor: Do
}), Yp = jt({
  canvas: nv,
  frameRate: jt({
    numerator: an().int().positive(),
    denominator: an().int().positive()
  }),
  language: Gn().min(1),
  titleSafeGuides: Pl()
}), Dt = Gn().min(1), xt = jt({ id: Dt }), Rs = xt.extend({ name: Gn() }), Ls = $l(Dt), Vp = Vs(["visual", "interactive", "audio"]), Lp = Rs.extend({
  duration: Vo("mode", [
    jt({ mode: Wa("auto") }),
    jt({ mode: Wa("fixed"), endMs: eu.gt(0) })
  ]),
  background: Vo("kind", [
    jt({ kind: Wa("solid"), color: Gn() }),
    jt({ kind: Wa("asset"), assetId: Dt, fit: Vs(["fit", "fill", "stretch"]) })
  ]),
  trackOrder: Ls,
  scheduledActionOrder: Ls,
  markers: $l(xt)
}), Xp = Vo("kind", [
  xt.extend({ kind: Wa("visual"), trackId: Dt, objectId: Dt, range: Cs }),
  xt.extend({ kind: Wa("interactive"), trackId: Dt, activityId: Dt, range: Cs }),
  xt.extend({
    kind: Wa("audio"),
    trackId: Dt,
    assetId: Dt,
    range: Cs,
    settings: jt({
      sourceRange: Cs,
      playbackRate: an().positive().finite(),
      volume: an().finite(),
      muted: Pl(),
      loop: Pl(),
      fadeInMs: eu,
      fadeOutMs: eu
    })
  })
]), Hg = xt.extend({ mode: Vs(["sequence", "parallel"]), actionIds: Ls, wait: Vs(["none", "all"]) }), Gp = jt({
  schemaVersion: an().int().positive(),
  id: Gn().min(1),
  revision: an().int().nonnegative(),
  name: Gn().min(1).max(120),
  createdAt: Gn().min(1),
  updatedAt: Gn().min(1),
  settings: Yp,
  sceneOrder: $l(Gn()),
  scenes: Rt(Lp),
  assets: Rt(xt),
  artworks: Rt(xt),
  poses: Rt(xt),
  animations: Rt(xt),
  objects: Rt(Rs.extend({ sceneId: Dt, transform: Zp, kind: Dt })),
  tracks: Rt(Rs.extend({ sceneId: Dt, kind: Vp, clipOrder: Ls })),
  clips: Rt(Xp),
  activities: Rt(xt),
  actions: Rt(xt),
  rules: Rt(Rs.extend({ sceneId: Dt, trigger: jt({ kind: Dt }), then: $l(Hg), otherwise: $l(Hg) })),
  variables: Rt(xt),
  lists: Rt(xt),
  timers: Rt(xt)
});
function Qp(s) {
  const l = [], c = Gp.safeParse(s);
  if (!c.success) {
    for (const o of c.error.issues)
      l.push({
        code: "SCHEMA_ENVELOPE_INVALID",
        severity: "error",
        message: o.message,
        fieldPath: o.path.join(".")
      });
    return l;
  }
  s.schemaVersion > Jl && l.push({
    code: "UNSUPPORTED_FUTURE_SCHEMA",
    severity: "error",
    message: \`Schema version \${s.schemaVersion} is newer than supported version \${Jl}\`
  });
  for (const o of s.sceneOrder) {
    const d = s.scenes[o];
    if (!d) {
      l.push({
        code: "MISSING_SCENE",
        severity: "error",
        message: \`Scene \${o} in sceneOrder does not exist in scenes map\`,
        entityId: o
      });
      continue;
    }
    d.duration.mode === "fixed" && (!Number.isInteger(d.duration.endMs) || d.duration.endMs <= 0) && l.push({
      code: "INVALID_SCENE_DURATION",
      severity: "error",
      message: \`Scene "\${d.name}" has invalid fixed duration\`,
      entityId: o
    });
    for (const m of d.trackOrder) {
      const g = s.tracks[m];
      if (!g) {
        l.push({
          code: "MISSING_TRACK",
          severity: "error",
          message: \`Track \${m} missing in scene "\${d.name}"\`,
          entityId: m
        });
        continue;
      }
      for (const S of g.clipOrder) {
        const p = s.clips[S];
        if (!p) {
          l.push({
            code: "MISSING_CLIP",
            severity: "error",
            message: \`Clip \${S} missing in track "\${g.name}"\`,
            entityId: S
          });
          continue;
        }
        p.kind !== g.kind && l.push({
          code: "TRACK_CLIP_KIND_MISMATCH",
          severity: "error",
          message: \`Clip \${S} (\${p.kind}) does not match track \${m} (\${g.kind})\`,
          entityId: S
        }), (!Number.isInteger(p.range.startMs) || !Number.isInteger(p.range.endMs) || p.range.endMs <= p.range.startMs) && l.push({
          code: "INVALID_CLIP_RANGE",
          severity: "error",
          message: \`Clip \${S} has invalid range [\${p.range.startMs}, \${p.range.endMs})\`,
          entityId: S
        });
      }
    }
  }
  const r = (o, d) => {
    for (const [m, g] of Object.entries(o))
      g && g.id !== m && l.push({
        code: "ENTITY_KEY_MISMATCH",
        severity: "error",
        message: \`\${d} key \${m} does not match record id \${g.id}\`,
        entityId: m
      });
  };
  return r(s.scenes, "Scene"), r(s.assets, "Asset"), r(s.artworks, "Artwork"), r(s.poses, "Pose"), r(s.animations, "Animation"), r(s.objects, "Object"), r(s.tracks, "Track"), r(s.clips, "Clip"), r(s.activities, "Activity"), r(s.actions, "Action"), r(s.rules, "Rule"), r(s.variables, "Variable"), r(s.lists, "List"), r(s.timers, "Timer"), l;
}
function Kp(s) {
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
  const l = structuredClone(s), c = typeof l.schemaVersion == "number" ? l.schemaVersion : 0;
  if (c > Jl)
    return {
      ok: !1,
      diagnostics: [
        {
          code: "UNSUPPORTED_FUTURE_SCHEMA",
          severity: "error",
          message: \`Project schemaVersion \${c} is newer than supported \${Jl}\`
        }
      ]
    };
  c < 1 && (l.schemaVersion = 1, l.scenes = l.scenes ?? {}, l.assets = l.assets ?? {}, l.artworks = l.artworks ?? {}, l.poses = l.poses ?? {}, l.animations = l.animations ?? {}, l.objects = l.objects ?? {}, l.tracks = l.tracks ?? {}, l.clips = l.clips ?? {}, l.activities = l.activities ?? {}, l.actions = l.actions ?? {}, l.rules = l.rules ?? {}, l.variables = l.variables ?? {}, l.lists = l.lists ?? {}, l.timers = l.timers ?? {});
  const r = Qp(l);
  return r.some((d) => d.severity === "error") ? { ok: !1, diagnostics: r } : {
    ok: !0,
    document: l,
    migratedFrom: c !== Jl ? c : void 0,
    diagnostics: r
  };
}
var Me = Xo();
const Jp = /* @__PURE__ */ lp(Me);
function $p({ states: s, width: l, height: c, included: r }) {
  const o = Me.useId();
  let d;
  for (const w of r) {
    const H = s[w];
    H?.highlight?.style === "spotlight" && H.visible && H.inClipLifetime && H.opacity > 0 && H.highlight.priority > (d?.highlight?.priority ?? -1) && (d = H);
  }
  if (!d?.highlight) return null;
  const { transform: m, highlight: g } = d, { x: S, y: p } = m.position, M = m.size.width, v = m.size.height, E = S + M / 2, R = p + v / 2, z = \`translate(\${d.offsetX} \${d.offsetY}) rotate(\${m.rotationDeg + d.offsetRotationDeg} \${E} \${R}) translate(\${E} \${R}) scale(\${d.squashX} \${d.squashY}) translate(\${-E} \${-R})\`;
  return /* @__PURE__ */ D.jsxs("g", { "data-highlight": "spotlight", pointerEvents: "none", "aria-hidden": "true", children: [
    /* @__PURE__ */ D.jsx("defs", { children: /* @__PURE__ */ D.jsxs("mask", { id: o, maskUnits: "userSpaceOnUse", x: 0, y: 0, width: l, height: c, children: [
      /* @__PURE__ */ D.jsx("rect", { width: l, height: c, fill: "white" }),
      /* @__PURE__ */ D.jsx(
        "rect",
        {
          x: S - g.width,
          y: p - g.width,
          width: M + 2 * g.width,
          height: v + 2 * g.width,
          rx: g.width,
          transform: z,
          fill: "black"
        }
      )
    ] }) }),
    /* @__PURE__ */ D.jsx("rect", { width: l, height: c, fill: g.color, opacity: g.intensity, mask: "url(#" + o + ")" })
  ] });
}
function Fp({ effect: s, transform: l }) {
  const c = Me.useId();
  if (s.style === "spotlight") return null;
  const { x: r, y: o } = l.position, { width: d, height: m } = l.size, g = Math.max(3, s.width), S = { x: r - g, y: o - g, width: d + 2 * g, height: m + 2 * g }, p = /* @__PURE__ */ D.jsx("rect", { ...S, rx: Math.min(g * 2, d / 4, m / 4) });
  return /* @__PURE__ */ D.jsx("g", { "data-highlight": s.style, pointerEvents: "none", "aria-hidden": "true", opacity: s.intensity, stroke: s.color, strokeWidth: s.width, fill: "none", children: s.style === "circle" ? /* @__PURE__ */ D.jsx("ellipse", { cx: r + d / 2, cy: o + m / 2, rx: d / 2 + g, ry: m / 2 + g }) : s.style === "underline" ? /* @__PURE__ */ D.jsx("path", { d: \`M \${r} \${o + m + g} h \${d}\`, strokeLinecap: "round" }) : s.style === "fill" ? /* @__PURE__ */ D.jsx("rect", { ...S, rx: g, stroke: "none", fill: s.color, fillOpacity: 0.38 }) : s.style === "glow" ? /* @__PURE__ */ D.jsxs(D.Fragment, { children: [
    /* @__PURE__ */ D.jsx("defs", { children: /* @__PURE__ */ D.jsx("filter", { id: c, x: "-60%", y: "-60%", width: "220%", height: "220%", children: /* @__PURE__ */ D.jsx("feGaussianBlur", { stdDeviation: g }) }) }),
    /* @__PURE__ */ D.jsx("g", { strokeWidth: s.width * 2, filter: "url(#" + c + ")", children: p }),
    p
  ] }) : s.style === "box" ? /* @__PURE__ */ D.jsx("rect", { ...S }) : p });
}
function Wp({
  activity: s,
  run: l,
  region: c,
  submit: r
}) {
  const o = Me.useRef(null), [d, m] = Me.useState([]), { position: g, size: S } = c.transform, p = (E) => {
    const R = E.currentTarget.getScreenCTM();
    if (!R || !o.current) return;
    const z = new DOMPoint(E.clientX, E.clientY).matrixTransform(
      R.inverse()
    );
    o.current.push({
      x: Math.max(0, Math.min(S.width, z.x)),
      y: Math.max(0, Math.min(S.height, z.y)),
      timeMs: Math.round(E.timeStamp),
      pressure: E.pressure
    }), m([...o.current]);
  }, { color: M, width: v } = s.config.brush;
  return /* @__PURE__ */ D.jsxs("g", { transform: \`translate(\${g.x} \${g.y})\`, children: [
    [...l.strokes.map((E) => E.points), d].map((E, R) => /* @__PURE__ */ D.jsx(
      "polyline",
      {
        points: E.map((z) => z.x + "," + z.y).join(" "),
        fill: "none",
        stroke: M,
        strokeWidth: v,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        pointerEvents: "none"
      },
      R
    )),
    /* @__PURE__ */ D.jsx(
      "rect",
      {
        width: S.width,
        height: S.height,
        fill: "transparent",
        className: "cs-player__drawing-area",
        onPointerDown: (E) => {
          E.isPrimary && (o.current = [], E.currentTarget.setPointerCapture(E.pointerId), p(E));
        },
        onPointerMove: p,
        onPointerUp: (E) => {
          p(E), o.current?.length && r({ points: o.current }), o.current = null, m([]);
        },
        onPointerCancel: () => {
          o.current = null, m([]);
        }
      }
    )
  ] });
}
const Pp = Me.createContext(null);
function av(s) {
  const l = Me.useContext(Pp), [c, r] = Me.useState();
  return Me.useEffect(() => {
    if (!s || !l) return;
    let o = !1, d;
    return l.get(s).then((m) => {
      m && !o && (d = URL.createObjectURL(m), r({ id: s, url: d }));
    }).catch(() => r(void 0)), () => {
      o = !0, d && URL.revokeObjectURL(d);
    };
  }, [s, l]), !l && s ? "./assets/" + encodeURIComponent(s) : c && c.id === s ? c.url : void 0;
}
function e1({
  item: s,
  asset: l,
  sceneTime: c,
  playing: r
}) {
  const o = av(l.source.blobId), d = Me.useRef(null), [m, g] = Me.useState(""), [S, p] = Me.useState(!1), { range: M, settings: v } = s.clip, E = c - M.startMs, R = M.endMs - c, z = v.sourceRange.endMs - v.sourceRange.startMs, w = E * v.playbackRate, H = r && E >= 0 && R > 0 && z > 0 && (v.loop || w < z) && !v.muted && !s.track.audio?.muted, Z = (v.sourceRange.startMs + (v.loop ? w % z : w)) / 1e3, te = Math.min(
    1,
    Math.max(
      0,
      v.volume * Math.min(
        1,
        v.fadeInMs ? E / v.fadeInMs : 1,
        v.fadeOutMs ? R / v.fadeOutMs : 1
      )
    )
  );
  return Me.useEffect(() => {
    const L = d.current;
    !L || !S || !H || (L.volume = te, L.playbackRate = v.playbackRate, (Math.abs(L.currentTime - Z) > 0.12 || L.paused) && (L.currentTime = Math.max(0, Z)));
  }, [S, H, Z, te, v.playbackRate]), Me.useEffect(() => {
    const L = d.current;
    if (!L || !S || !H) return;
    let de = !1;
    return L.play().then(() => {
      de || g("");
    }).catch(() => {
      de || g("Audio unavailable: " + l.name);
    }), () => {
      de = !0, L.pause();
    };
  }, [S, H, l.name, o]), /* @__PURE__ */ D.jsxs(D.Fragment, { children: [
    /* @__PURE__ */ D.jsx(
      "audio",
      {
        ref: d,
        src: o,
        preload: "auto",
        onLoadedData: () => p(!0),
        onEmptied: () => p(!1),
        onError: () => g("Could not load " + l.name)
      }
    ),
    H && m && /* @__PURE__ */ D.jsx("span", { role: "status", children: m })
  ] });
}
const t1 = (s) => s.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), iv = (...s) => s.filter((l, c, r) => !!l && l.trim() !== "" && r.indexOf(l) === c).join(" ").trim();
var n1 = {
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
const a1 = Me.forwardRef(
  ({
    color: s = "currentColor",
    size: l = 24,
    strokeWidth: c = 2,
    absoluteStrokeWidth: r,
    className: o = "",
    children: d,
    iconNode: m,
    ...g
  }, S) => Me.createElement(
    "svg",
    {
      ref: S,
      ...n1,
      width: l,
      height: l,
      stroke: s,
      strokeWidth: r ? Number(c) * 24 / Number(l) : c,
      className: iv("lucide", o),
      ...g
    },
    [
      ...m.map(([p, M]) => Me.createElement(p, M)),
      ...Array.isArray(d) ? d : [d]
    ]
  )
);
const nu = (s, l) => {
  const c = Me.forwardRef(
    ({ className: r, ...o }, d) => Me.createElement(a1, {
      ref: d,
      iconNode: l,
      className: iv(\`lucide-\${t1(s)}\`, r),
      ...o
    })
  );
  return c.displayName = \`\${s}\`, c;
};
const i1 = [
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
], l1 = nu("Bug", i1);
const u1 = [
  ["path", { d: "M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z", key: "131961" }],
  ["path", { d: "M19 10v2a7 7 0 0 1-14 0v-2", key: "1vc78b" }],
  ["line", { x1: "12", x2: "12", y1: "19", y2: "22", key: "x3vr5v" }]
], s1 = nu("Mic", u1);
const c1 = [
  ["rect", { x: "14", y: "4", width: "4", height: "16", rx: "1", key: "zuxfzm" }],
  ["rect", { x: "6", y: "4", width: "4", height: "16", rx: "1", key: "1okwgv" }]
], r1 = nu("Pause", c1);
const o1 = [["polygon", { points: "6 3 20 12 6 21 6 3", key: "1oa8hb" }]], f1 = nu("Play", o1);
const d1 = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
], Bg = nu("RotateCcw", d1), h1 = 12, m1 = 1e3;
function g1(s, l) {
  if (!s)
    return { ok: !1, code: "unavailable", message: \`Activity run not initialized for built-in key \${l}\` };
  switch (l) {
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
function tu(s, l, c) {
  switch (s.kind) {
    case "literal":
      return { ok: !0, value: s.value };
    case "variable": {
      const r = l.variables[s.variableId];
      return r ? { ok: !0, value: c.variables[s.variableId] ?? r.initial } : { ok: !1, code: "missing-reference", message: \`Variable \${s.variableId} missing\` };
    }
    case "list": {
      const r = l.lists[s.listId];
      if (!r) return { ok: !1, code: "missing-reference", message: \`List \${s.listId} missing\` };
      const o = c.lists[s.listId] ?? r.initial;
      return { ok: !0, value: s.read === "length" ? o.length : o };
    }
    case "timer": {
      const r = l.timers[s.timerId];
      if (!r) return { ok: !1, code: "missing-reference", message: \`Timer \${s.timerId} missing\` };
      const o = c.timers[s.timerId] ?? { running: !1, elapsedMs: 0 };
      if (s.read === "running") return { ok: !0, value: o.running };
      if (s.read === "elapsed") return { ok: !0, value: o.elapsedMs };
      const d = r.endMs ?? r.initialMs;
      return { ok: !0, value: Math.max(0, d - o.elapsedMs) };
    }
    case "builtIn":
      return g1(c.activities[s.activityId], s.key);
  }
}
function Ji(s, l, c, r = 0) {
  if (r > h1)
    return { ok: !1, code: "limit-exceeded", message: "Condition nesting exceeds limit" };
  switch (s.kind) {
    case "not": {
      const o = Ji(s.child, l, c, r + 1);
      return o.ok ? { ok: !0, value: !o.value } : o;
    }
    case "all": {
      if (s.children.length === 0)
        return { ok: !1, code: "unsupported-operation", message: "Empty ALL condition group" };
      for (const o of s.children) {
        const d = Ji(o, l, c, r + 1);
        if (!d.ok) return d;
        if (!d.value) return { ok: !0, value: !1 };
      }
      return { ok: !0, value: !0 };
    }
    case "any": {
      if (s.children.length === 0)
        return { ok: !1, code: "unsupported-operation", message: "Empty ANY condition group" };
      for (const o of s.children) {
        const d = Ji(o, l, c, r + 1);
        if (!d.ok) return d;
        if (d.value) return { ok: !0, value: !0 };
      }
      return { ok: !0, value: !1 };
    }
    case "compare": {
      const o = tu(s.left, l, c);
      if (!o.ok) return o;
      const d = tu(s.right, l, c);
      if (!d.ok) return d;
      const m = o.value, g = d.value;
      if (s.op === "contains")
        return Array.isArray(m) ? { ok: !0, value: m.includes(g) } : typeof m == "string" && typeof g == "string" ? { ok: !0, value: m.includes(g) } : { ok: !1, code: "type-mismatch", message: "contains requires list or string" };
      if (typeof m != typeof g)
        return { ok: !1, code: "type-mismatch", message: \`Cannot compare \${typeof m} with \${typeof g}\` };
      switch (s.op) {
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
function v1(s, l, c) {
  switch (s.type) {
    case "modifyVariable": {
      const r = l.variables[s.variableId];
      if (!r) return { ok: !1, code: "missing-reference", message: \`Variable \${s.variableId} not found\` };
      const o = c.variables[s.variableId] ?? r.initial, d = tu(s.value, l, c);
      if (!d.ok) return d;
      const m = d.value;
      if (s.op === "set") {
        if (typeof m != typeof r.initial)
          return { ok: !1, code: "type-mismatch", message: "Operand type mismatch" };
        let p = m;
        if (r.valueType === "number" && typeof p == "number") {
          if (!Number.isFinite(p)) return { ok: !1, code: "invalid-number", message: "Non-finite number" };
          r.min !== void 0 && (p = Math.max(r.min, p)), r.max !== void 0 && (p = Math.min(r.max, p));
        }
        return c.variables[s.variableId] = p, {
          ok: !0,
          value: {
            changed: o !== p,
            dataId: s.variableId,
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
      if (s.op === "increase") g = o + m;
      else if (s.op === "decrease") g = o - m;
      else if (s.op === "multiply") g = o * m;
      else if (s.op === "divide") {
        if (m === 0) return { ok: !1, code: "division-by-zero", message: "Cannot divide by zero" };
        g = o / m;
      }
      if (!Number.isFinite(g) || Math.abs(g) > 1e12)
        return { ok: !1, code: "invalid-number", message: "Numeric overflow" };
      let S = g;
      return r.min !== void 0 && (S = Math.max(r.min, S)), r.max !== void 0 && (S = Math.min(r.max, S)), c.variables[s.variableId] = S, {
        ok: !0,
        value: {
          changed: o !== S,
          dataId: s.variableId,
          previous: o,
          next: S,
          numericDelta: S - o,
          reason: o === S ? "same-value" : void 0
        }
      };
    }
    case "resetVariable": {
      const r = l.variables[s.variableId];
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
      const r = l.variables[s.variableId];
      if (!r || r.valueType !== "boolean")
        return { ok: !1, code: "type-mismatch", message: "Toggle requires boolean variable" };
      const o = !!(c.variables[s.variableId] ?? r.initial), d = !o;
      return c.variables[s.variableId] = d, { ok: !0, value: { changed: !0, dataId: s.variableId, previous: o, next: d } };
    }
    case "modifyList": {
      const r = l.lists[s.listId];
      if (!r) return { ok: !1, code: "missing-reference", message: "List not found" };
      const o = [...c.lists[s.listId] ?? r.initial], d = [...o];
      if (s.op === "removeAt")
        return s.index < 0 || s.index >= o.length ? { ok: !1, code: "invalid-index", message: "List index out of bounds" } : (o.splice(s.index, 1), c.lists[s.listId] = o, { ok: !0, value: { changed: !0, dataId: s.listId, previous: d, next: o } });
      const m = tu(s.value, l, c);
      if (!m.ok) return m;
      const g = m.value;
      if (s.op === "append") {
        if (!r.allowDuplicates && o.includes(g))
          return { ok: !0, value: { changed: !1, dataId: s.listId, previous: d, next: o, reason: "duplicate-item" } };
        if (o.length >= m1)
          return { ok: !1, code: "limit-exceeded", message: "List item limit reached" };
        o.push(g);
      } else if (s.op === "removeValue") {
        const S = o.indexOf(g);
        if (S === -1)
          return { ok: !0, value: { changed: !1, dataId: s.listId, previous: d, next: o, reason: "missing-item" } };
        o.splice(S, 1);
      } else if (s.op === "insert") {
        if (s.index < 0 || s.index > o.length)
          return { ok: !1, code: "invalid-index", message: "Insert index out of bounds" };
        if (!r.allowDuplicates && o.includes(g))
          return { ok: !0, value: { changed: !1, dataId: s.listId, previous: d, next: o, reason: "duplicate-item" } };
        o.splice(s.index, 0, g);
      } else if (s.op === "replace") {
        if (s.index < 0 || s.index >= o.length)
          return { ok: !1, code: "invalid-index", message: "Replace index out of bounds" };
        o[s.index] = g;
      }
      return c.lists[s.listId] = o, { ok: !0, value: { changed: !0, dataId: s.listId, previous: d, next: o } };
    }
    case "clearList": {
      const r = l.lists[s.listId];
      if (!r) return { ok: !1, code: "missing-reference", message: "List not found" };
      const o = c.lists[s.listId] ?? r.initial;
      return c.lists[s.listId] = [], { ok: !0, value: { changed: o.length > 0, dataId: s.listId, previous: o, next: [] } };
    }
    case "resetList": {
      const r = l.lists[s.listId];
      if (!r) return { ok: !1, code: "missing-reference", message: "List not found" };
      const o = c.lists[s.listId] ?? r.initial;
      return c.lists[s.listId] = [...r.initial], { ok: !0, value: { changed: !0, dataId: s.listId, previous: o, next: [...r.initial] } };
    }
    case "timerControl": {
      if (!l.timers[s.timerId]) return { ok: !1, code: "missing-reference", message: "Timer not found" };
      const o = c.timers[s.timerId] ?? { running: !1, elapsedMs: 0 }, d = { ...o };
      return s.op === "start" || s.op === "resume" ? o.running = !0 : s.op === "pause" || s.op === "stop" ? o.running = !1 : s.op === "reset" && (o.running = !1, o.elapsedMs = 0), c.timers[s.timerId] = o, { ok: !0, value: { changed: !0, dataId: s.timerId, previous: d, next: { ...o } } };
    }
  }
}
function y1(s, l = "", c = "") {
  return s === void 0 ? \`\${l}—\${c}\` : Array.isArray(s) ? \`\${l}\${s.join(", ")}\${c}\` : \`\${l}\${String(s)}\${c}\`;
}
function Gt(s) {
  if (typeof crypto < "u" && typeof crypto.randomUUID == "function")
    return \`\${s}_\${crypto.randomUUID().replace(/-/g, "").slice(0, 12)}\`;
  const l = Math.random().toString(36).slice(2, 10), c = Date.now().toString(36);
  return \`\${s}_\${c}\${l}\`;
}
const Zg = 5e3;
function p1(s, l) {
  const c = s.scenes[l];
  if (!c) return Zg;
  if (c.duration.mode === "fixed")
    return Math.max(33, Math.round(c.duration.endMs));
  let r = 0, o = !1;
  for (const d of c.trackOrder) {
    const m = s.tracks[d];
    if (!(!m || !m.enabled))
      for (const g of m.clipOrder) {
        const S = s.clips[g];
        S && (o = !0, S.range.endMs > r && (r = S.range.endMs));
      }
  }
  for (const d of c.scheduledActionOrder) {
    const m = s.actions[d];
    if (!(!m || !m.enabled) && m.schedule.kind === "sceneTime") {
      o = !0;
      const g = m.schedule.timing.kind === "range" ? m.schedule.timing.range.endMs : m.schedule.timing.atMs;
      g > r && (r = g);
    }
  }
  return o && r > 0 ? r : Zg;
}
function lv(s, l) {
  const c = s.scenes[l];
  if (!c) return null;
  const r = p1(s, l), o = [], d = [], m = [], g = /* @__PURE__ */ new Set([0, r]), S = c.trackOrder.map((z) => s.tracks[z]).filter((z) => !!(z && z.kind === "visual" && z.enabled));
  let p = 0;
  for (let z = S.length - 1; z >= 0; z--) {
    const w = S[z];
    for (const H of w.clipOrder) {
      const Z = s.clips[H];
      !Z || Z.kind !== "visual" || (o.push({
        objectId: Z.objectId,
        clipId: Z.id,
        trackId: w.id,
        range: { ...Z.range },
        stackIndex: p++
      }), g.add(Z.range.startMs), g.add(Z.range.endMs));
    }
  }
  let M = 0;
  for (const z of c.trackOrder) {
    const w = s.tracks[z];
    if (!(!w || !w.enabled)) {
      if (w.kind === "interactive")
        for (const H of w.clipOrder) {
          const Z = s.clips[H];
          if (!Z || Z.kind !== "interactive") continue;
          const te = s.activities[Z.activityId];
          !te || !te.enabled || (m.push({
            clipId: Z.id,
            trackId: w.id,
            activityId: te.id,
            activity: te,
            range: { ...Z.range },
            orderIndex: M++
          }), g.add(Z.range.startMs), g.add(Z.range.endMs));
        }
      else if (w.kind === "audio")
        for (const H of w.clipOrder) {
          const Z = s.clips[H];
          !Z || Z.kind !== "audio" || (d.push({ clipId: Z.id, trackId: w.id, clip: Z, track: w }), g.add(Z.range.startMs), g.add(Z.range.endMs));
        }
    }
  }
  const v = [];
  for (const z of c.scheduledActionOrder) {
    const w = s.actions[z];
    !w || !w.enabled || v.push(w);
  }
  const E = Object.values(s.rules).filter((z) => !!(z && z.sceneId === l && z.enabled)).sort((z, w) => w.priority !== z.priority ? w.priority - z.priority : z.id.localeCompare(w.id)), R = Array.from(g).filter((z) => z >= 0 && z <= r).sort((z, w) => z - w);
  return {
    id: l,
    durationMs: r,
    visualItems: o,
    audioItems: d,
    interactiveItems: m,
    scheduledActions: v,
    rules: E,
    boundaries: R
  };
}
function b1(s) {
  const l = {};
  for (const c of s.sceneOrder) {
    const r = lv(s, c);
    r && (l[c] = r);
  }
  return {
    projectId: s.id,
    revision: s.revision,
    sceneOrder: [...s.sceneOrder],
    scenes: l
  };
}
function Yg(s, l) {
  return Object.values(s.clips).find((c) => c?.kind === "visual" && c.objectId === l);
}
const Vg = {
  slow: 4,
  normal: 8,
  fast: 12
}, _1 = {
  slow: 1,
  normal: 2,
  fast: 3
}, S1 = {
  slow: 3,
  normal: 6,
  fast: 9
};
function uv(s, l) {
  const c = Math.max(0, Math.min(1, l));
  if (c === 0 || c === 1 || s === "linear") return c;
  if (s === "hold") return c >= 1 ? 1 : 0;
  const [r, o, d, m] = s === "easeIn" ? [0.42, 0, 1, 1] : s === "easeOut" ? [0, 0, 0.58, 1] : [0.42, 0, 0.58, 1];
  let g = 0, S = 1;
  for (let v = 0; v < 16; v++) {
    const E = (g + S) * 0.5, R = 1 - E;
    3 * R * R * E * r + 3 * R * E * E * d + E * E * E < c ? g = E : S = E;
  }
  const p = (g + S) * 0.5, M = 1 - p;
  return 3 * M * M * p * o + 3 * M * p * p * m + p * p * p;
}
function Qt(s, l, c) {
  return s + (l - s) * c;
}
function T1(s, l) {
  const c = s.filter((o) => typeof o.value == "number" && Number.isFinite(o.value)).sort((o, d) => o.timeMs - d.timeMs), r = c[0];
  if (r) {
    if (l <= r.timeMs) return Number(r.value);
    for (let o = 1; o < c.length; o++) {
      const d = c[o], m = c[o - 1];
      if (l <= d.timeMs) return Qt(Number(m.value), Number(d.value), uv(m.easingToNext, (l - m.timeMs) / Math.max(1, d.timeMs - m.timeMs)));
    }
    return Number(c[c.length - 1].value);
  }
}
function x1(s, l) {
  const c = s.filter((o) => typeof o.value == "string" && o.value.length > 0).sort((o, d) => o.timeMs - d.timeMs);
  let r;
  for (const o of c)
    if (o.timeMs <= l) r = String(o.value);
    else break;
  return r;
}
function A1(s, l) {
  const c = [];
  for (const R of s)
    if (R.command.kind === "M" || R.command.kind === "L")
      c.push(R.command.to);
    else if (R.command.kind === "Q") {
      const z = c[c.length - 1] ?? { x: 0, y: 0 }, w = R.command.control, H = R.command.to;
      for (let Z = 1; Z <= 8; Z++) {
        const te = Z / 8, L = 1 - te;
        c.push({
          x: L * L * z.x + 2 * L * te * w.x + te * te * H.x,
          y: L * L * z.y + 2 * L * te * w.y + te * te * H.y
        });
      }
    } else if (R.command.kind === "C") {
      const z = c[c.length - 1] ?? { x: 0, y: 0 }, { control1: w, control2: H, to: Z } = R.command;
      for (let te = 1; te <= 12; te++) {
        const L = te / 12, de = 1 - L;
        c.push({
          x: de ** 3 * z.x + 3 * de ** 2 * L * w.x + 3 * de * L ** 2 * H.x + L ** 3 * Z.x,
          y: de ** 3 * z.y + 3 * de ** 2 * L * w.y + 3 * de * L ** 2 * H.y + L ** 3 * Z.y
        });
      }
    }
  if (c.length === 0) return { point: { x: 0, y: 0 }, angleDeg: 0 };
  if (c.length === 1) return { point: c[0], angleDeg: 0 };
  const r = [0];
  let o = 0;
  for (let R = 1; R < c.length; R++)
    o += Math.hypot(c[R].x - c[R - 1].x, c[R].y - c[R - 1].y), r.push(o);
  if (o <= 0) return { point: c[0], angleDeg: 0 };
  const d = Math.max(0, Math.min(1, l)) * o;
  let m = 0;
  for (let R = 1; R < r.length; R++)
    if (r[R] >= d) {
      m = R - 1;
      break;
    }
  const g = c[m], S = c[Math.min(c.length - 1, m + 1)], p = r[m], M = Math.max(1e-4, r[Math.min(r.length - 1, m + 1)] - p), v = (d - p) / M, E = Math.atan2(S.y - g.y, S.x - g.x) * 180 / Math.PI;
  return {
    point: { x: Qt(g.x, S.x, v), y: Qt(g.y, S.y, v) },
    angleDeg: E
  };
}
function E1(s, l) {
  if (l >= 1) return s;
  if (l <= 0) return "";
  if (typeof Intl < "u" && "Segmenter" in Intl) {
    const r = new Intl.Segmenter(void 0, { granularity: "grapheme" }), o = Array.from(r.segment(s), (m) => m.segment), d = Math.floor(o.length * l);
    return o.slice(0, d).join("");
  }
  const c = Array.from(s);
  return c.slice(0, Math.floor(c.length * l)).join("");
}
function jo(s, l, c, r, o, d, m, g) {
  const S = o > 0 ? Math.max(0, Math.min(1, r / o)) : 1, p = c.schedule.timing.kind === "range" ? c.schedule.timing.easing : "linear", M = uv(p, S);
  if (!(d && c.endBehavior === "restore"))
    switch (c.category) {
      case "motion": {
        const v = c.spec;
        if (v.type === "move") {
          let E = s.transform.position.x, R = s.transform.position.y;
          if (v.destination.kind === "point")
            E = v.destination.position.x, R = v.destination.position.y;
          else if (v.destination.kind === "object") {
            const z = m.objects[v.destination.objectId];
            z && (E = z.transform.position.x + v.destination.offset.x, R = z.transform.position.y + v.destination.offset.y);
          } else if (v.destination.kind === "direction") {
            const z = v.destination.angleDeg * Math.PI / 180;
            E += Math.cos(z) * v.destination.distance, R += Math.sin(z) * v.destination.distance;
          }
          if (s.transform.position = {
            x: Qt(s.transform.position.x, E, M),
            y: Qt(s.transform.position.y, R, M)
          }, v.animationId && !d) {
            const z = m.animations[v.animationId];
            if (z && z.sequence.length >= 2) {
              const w = Math.floor(r * Vg[z.speed] / 1e3) % z.sequence.length;
              s.appearanceBlend = void 0, s.poseId = z.sequence[w];
            }
          }
        } else if (v.type === "rotate") {
          const E = v.direction === "ccw" ? -1 : 1, R = v.mode === "by" ? s.transform.rotationDeg + E * v.angleDeg : v.angleDeg;
          s.transform.rotationDeg = Qt(s.transform.rotationDeg, R, M);
        } else if (v.type === "scale") {
          const E = v.mode === "by" ? s.transform.size.width * v.scaleX : l.size.width * v.scaleX, R = v.mode === "by" ? s.transform.size.height * v.scaleY : l.size.height * v.scaleY;
          s.transform.size = {
            width: Qt(s.transform.size.width, E, M),
            height: Qt(s.transform.size.height, R, M)
          };
        } else if (v.type === "flip")
          M >= 0.5 && (v.axis === "horizontal" ? s.transform.flipX = !s.transform.flipX : s.transform.flipY = !s.transform.flipY);
        else if (v.type === "returnToPosition") {
          const E = v.targetKind === "point" && v.point ? v.point : l.position;
          s.transform.position = {
            x: Qt(s.transform.position.x, E.x, M),
            y: Qt(s.transform.position.y, E.y, M)
          };
        } else if (v.type === "bounce" && !d) {
          const E = _1[v.speed], R = r * E / 1e3;
          if (v.direction === "horizontal") {
            if (s.offsetX += Math.sin(2 * Math.PI * R) * v.distance, v.squashStretch) {
              const z = 1 - 0.12 * Math.cos(2 * Math.PI * R);
              s.squashX *= z, s.squashY *= 1 / z;
            }
          } else {
            const z = v.direction === "down" ? 1 : -1;
            if (s.offsetY += z * Math.abs(Math.sin(Math.PI * R)) * v.distance, v.squashStretch) {
              const w = 1 - 0.12 * Math.cos(2 * Math.PI * R);
              s.squashY *= w, s.squashX *= 1 / w;
            }
          }
        } else if (v.type === "shake" && !d) {
          const E = S1[v.speed], R = r * E / 1e3, z = Math.min(1, r / 50, Math.max(0, (o - r) / 100)), w = Math.sin(2 * Math.PI * R) * v.distance * z;
          (v.axis === "horizontal" || v.axis === "both") && (s.offsetX += w), (v.axis === "vertical" || v.axis === "both") && (s.offsetY += w), v.axis === "rotation" && (s.offsetRotationDeg += w * 0.5);
        } else if (v.type === "moveAlongPath") {
          const E = A1(v.segments, M);
          s.transform.position = E.point, v.orientToPath && (s.transform.rotationDeg = E.angleDeg);
        }
        break;
      }
      case "appearance": {
        const v = c.spec;
        if (v.type === "show" || v.type === "hide") {
          const E = v.type === "show", R = E ? M : 1 - M;
          if (s.visible = E || !d && v.transition.kind !== "instant", !d && v.transition.kind === "fade" && (s.opacity *= R), !d && (v.transition.kind === "scale" || v.transition.kind === "pop")) {
            const z = v.transition.kind === "pop" ? Math.max(0.01, R + Math.sin(R * Math.PI) * 0.38) : Qt(0.05, 1, R);
            s.squashX *= z, s.squashY *= z;
          }
          if (!d && v.transition.kind === "slide") {
            const z = 1 - R, w = v.transition.direction;
            w === "left" || w === "right" ? s.offsetX += z * l.size.width * (w === "left" ? -1 : 1) : s.offsetY += z * l.size.height * (w === "up" ? -1 : 1);
          }
        } else if (v.type === "changeOpacity") {
          const E = c.channelTracks.find((w) => w.property === "opacity")?.keyframes, R = c.schedule.timing, z = E && T1(E, (R.kind === "range" ? R.range.startMs : R.atMs) + r);
          s.opacity = z === void 0 ? v.transition.kind === "instant" ? v.opacity : Qt(s.opacity, v.opacity, M) : Math.max(0, Math.min(1, z));
        } else if (v.type === "changeColor") {
          const E = m.objects[s.objectId], R = E && (E.kind === "text" || E.kind === "shape") ? E.appearance.fills.find((w) => w.enabled)?.paint : void 0, z = s.overrideColor ?? (R?.kind === "solid" ? R.color : void 0);
          v.transition.kind === "fade" && !d && z && /^#[0-9a-f]{6}$/i.test(z) && /^#[0-9a-f]{6}$/i.test(v.color) ? s.overrideColor = "#" + [1, 3, 5].map((w) => Math.round(Qt(parseInt(z.slice(w, w + 2), 16), parseInt(v.color.slice(w, w + 2), 16), M)).toString(16).padStart(2, "0")).join("") : (v.transition.kind === "instant" || M >= 0.5 || d) && (s.overrideColor = v.color);
        } else if (v.type === "changeImage") {
          const E = m.objects[s.objectId], R = s.overrideAssetId ?? (E?.kind === "image" ? E.assetId : void 0);
          v.transition.kind === "fade" && R && R !== v.assetId && !d ? (s.appearanceBlend = { kind: "image", from: R, progress: M }, s.overrideAssetId = v.assetId) : (v.transition.kind === "instant" || M >= 0.5 || d) && (s.appearanceBlend = void 0, s.overrideAssetId = v.assetId);
        } else if (v.type === "changePose") {
          const E = c.channelTracks.find((R) => R.property === "pose")?.keyframes;
          if (E && E.length > 0) {
            const R = c.schedule.timing, z = (R.kind === "range" ? R.range.startMs : R.atMs) + r, w = x1(E, z);
            if (w)
              if (s.appearanceBlend = void 0, m.poses[w])
                s.poseId = w;
              else {
                const H = m.objects[s.objectId], Z = H?.kind === "character" ? m.assets[H.assetId] : void 0;
                Z?.kind === "character" && (s.poseId = Z.defaultPoseId);
              }
          } else {
            const R = s.poseId;
            v.transition.kind === "fade" && R && R !== v.poseId && !d ? (s.appearanceBlend = { kind: "pose", from: R, progress: M }, s.poseId = v.poseId) : (v.transition.kind === "instant" || M >= 0.5 || d) && (s.appearanceBlend = void 0, s.poseId = v.poseId);
          }
        } else v.type === "changeText" ? s.overrideText = v.transition.kind === "reveal" ? E1(v.text, M) : v.text : v.type === "highlight" && !d && (s.highlight = {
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
            const E = Math.floor(r * Vg[v.speed] / 1e3) % v.sequence.length;
            s.appearanceBlend = void 0, s.poseId = v.sequence[E];
          }
        }
        break;
      }
    }
}
function O1(s, l, c, r = 0, o = []) {
  const d = s.scenes[l];
  if (!d) return {};
  const m = {};
  for (const S of Object.values(s.objects)) {
    if (!S || S.sceneId !== l) continue;
    const p = Yg(s, S.id), M = p ? c >= p.range.startMs && c < p.range.endMs : !0;
    let v;
    if (S.kind === "character") {
      const E = s.assets[S.assetId];
      v = S.poseOverrideId ?? (E?.kind === "character" ? E.defaultPoseId : void 0);
    }
    m[S.id] = {
      objectId: S.id,
      visible: S.initiallyVisible && M,
      inClipLifetime: M,
      transform: structuredClone(S.transform),
      opacity: S.opacity,
      offsetX: 0,
      offsetY: 0,
      offsetRotationDeg: 0,
      squashX: 1,
      squashY: 1,
      poseId: v
    };
  }
  let g = 0;
  for (const S of d.scheduledActionOrder) {
    const p = s.actions[S];
    if (!p || !p.enabled || p.target.kind !== "object") continue;
    const M = p.target.objectId, v = m[M], E = s.objects[M];
    if (!v || !E || !v.inClipLifetime) continue;
    let R = c;
    if (p.schedule.kind === "objectTime") {
      const z = Yg(s, p.schedule.ownerObjectId);
      if (!z) continue;
      R = c - z.range.startMs;
    }
    if (p.schedule.timing.kind === "instant")
      R >= p.schedule.timing.atMs && jo(v, E.transform, p, 1, 1, !0, s, ++g);
    else {
      const { startMs: z, endMs: w } = p.schedule.timing.range;
      if (R >= z) {
        const H = Math.min(R - z, w - z), Z = Math.max(1, w - z), te = R >= w;
        jo(v, E.transform, p, H, Z, te, s, ++g);
      }
    }
  }
  for (const S of o) {
    const p = S.targetObjectId ?? (S.action.target.kind === "object" ? S.action.target.objectId : void 0);
    if (!p) continue;
    const M = m[p], v = s.objects[p];
    if (!M || !v) continue;
    const E = Math.max(0, r - S.startedAtFeedbackMs), R = Math.max(1, S.endAtFeedbackMs - S.startedAtFeedbackMs), z = r >= S.endAtFeedbackMs;
    jo(M, v.transform, S.action, E, R, z, s, ++g);
  }
  return m;
}
const Lg = 32, Xg = 256;
function M1(s, l) {
  if (s.kind !== l.kind) return !1;
  switch (s.kind) {
    case "sceneStarted":
    case "sceneEnded":
      return !0;
    case "objectTapped":
      return l.kind === "objectTapped" && s.objectId === l.objectId;
    case "activityActivated":
    case "answerSubmitted":
    case "activityCompleted":
    case "hintRequested":
    case "activityReset":
    case "activityRetried":
      return "activityId" in l && s.activityId === l.activityId;
    case "validationResult":
      return l.kind === "validationResult" && s.activityId === l.activityId && s.result === l.result;
    case "activityInput":
      return l.kind === "activityInput" && s.activityId === l.activityId && s.event === l.event;
    case "timerElapsed":
      return l.kind === "timerElapsed" && s.timerId === l.timerId;
    case "variableChanged":
      return l.kind === "variableChanged" && s.variableId === l.variableId;
  }
}
function k1(s, l) {
  switch (s.execution) {
    case "everyEvent":
      return null;
    case "oncePerAttempt":
      return \`attempt:\${s.id}:\${l.attemptId ?? l.activationId ?? l.sceneId}\`;
    case "oncePerActivation":
      return \`activation:\${s.id}:\${l.activationId ?? l.sceneId}\`;
    case "oncePerSession":
      return \`session:\${s.id}\`;
  }
}
function Ln(s, l, c, r = {}) {
  if (c.generation !== l.generation)
    return { blockingFeedbackPending: !1, admittedActions: 0 };
  if (c.depth > Lg)
    return r.onTrace?.({
      timestampMs: c.feedbackTimeMs,
      kind: "error",
      summary: \`Causal depth limit (\${Lg}) reached for \${c.payload.kind}\`
    }), { blockingFeedbackPending: !1, admittedActions: 0 };
  r.onTrace?.({
    timestampMs: c.feedbackTimeMs,
    kind: "event",
    summary: \`Event \${c.payload.kind} (depth \${c.depth})\`
  });
  const o = Object.values(s.rules).filter((g) => !!(g && g.sceneId === c.sceneId && g.enabled)).sort((g, S) => S.priority !== g.priority ? S.priority - g.priority : g.id.localeCompare(S.id));
  let d = 0, m = !1;
  for (const g of o) {
    if (d >= Xg) break;
    if (!M1(g.trigger, c.payload)) continue;
    const S = k1(g, c);
    if (S) {
      if (l.completedExecutionKeys.includes(S)) continue;
      l.completedExecutionKeys.push(S);
    }
    let p = !0;
    if (g.condition) {
      const v = Ji(g.condition, s, l);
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
    const M = p ? g.then : g.otherwise;
    for (const v of M) {
      let E = 0;
      for (const R of v.actionIds) {
        if (d >= Xg) break;
        const z = s.actions[R];
        if (!z || !z.enabled) continue;
        d += 1;
        const w = z.schedule.kind === "event" ? z.schedule.delayMs : 0, H = z.schedule.timing.kind === "range" ? z.schedule.timing.range.endMs - z.schedule.timing.range.startMs : 0, Z = c.feedbackTimeMs + w + (v.mode === "sequence" ? E : 0), te = Z + H;
        if (v.wait === "all" && H > 0 && (m = !0), v.mode === "sequence" && (E += w + H), z.category === "data") {
          const L = v1(z.spec, s, l);
          L.ok && L.value.changed && z.spec.type === "modifyVariable" && r.onVariableChanged?.(z.spec.variableId, c.sceneId, c.depth + 1);
        } else if (z.category === "audio")
          r.onAudioAction?.(z);
        else if (z.category === "navigation")
          r.onNavigationAction?.(z);
        else if (z.category === "activity")
          r.onActivityAction?.(z, c.activityId);
        else {
          const L = z.target.kind === "eventObject" ? c.objectId : z.target.kind === "object" ? z.target.objectId : void 0;
          r.onSpawnVisualAction?.(
            {
              action: z,
              targetObjectId: L,
              startedAtFeedbackMs: Z,
              endAtFeedbackMs: te
            },
            v.wait
          );
        }
        r.onTrace?.({
          timestampMs: c.feedbackTimeMs,
          kind: "action",
          summary: \`Admitted \${z.category}:\${z.name}\`
        });
      }
    }
  }
  return { blockingFeedbackPending: m, admittedActions: d };
}
function Gg(s, l) {
  const c = [...s];
  let r = l || 1;
  for (let o = c.length - 1; o > 0; o--) {
    r = r * 1664525 + 1013904223 >>> 0;
    const d = r % (o + 1), m = c[o];
    c[o] = c[d], c[d] = m;
  }
  return c;
}
function Qg(s, l) {
  let c = l.normalizeUnicode !== !1 ? s.normalize("NFC") : s;
  return l.ignoreWhitespace ? c = c.trim().replace(/\\s+/g, " ") : c = c.trim(), l.caseSensitive || (c = c.toLocaleLowerCase(l.language || void 0), l.normalizeUnicode !== !1 && (c = c.normalize("NFC"))), c;
}
function z1(s) {
  const l = s.trim();
  if (!/^-?[0-9]+(?:\\.[0-9]+)?$/u.test(l)) return null;
  const c = Number(l);
  return Number.isFinite(c) ? c : null;
}
function Kg(s, l, c) {
  for (const r of l)
    if (r.kind === "number") {
      const o = z1(s);
      if (o !== null && Math.abs(o - r.value) <= r.tolerance) return !0;
    } else {
      const o = Qg(s, c), d = Qg(r.value, c);
      if (o === d) return !0;
    }
  return !1;
}
function sv(s, l) {
  const c = (s % 360 + 360) % 360, r = (l % 360 + 360) % 360, o = Math.abs(c - r);
  return Math.min(o, 360 - o);
}
function Jg(s, l, c) {
  const r = {
    activityId: s.id,
    activationId: Gt("actv"),
    attemptId: Gt("att"),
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
      const o = s.config.options.map((d) => d.id);
      return {
        ...r,
        kind: "multipleChoice",
        selectedOptionIds: [],
        optionOrder: s.config.shuffle ? Gg(o, l) : o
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
        currentOrder: s.config.shuffle ? Gg(s.config.itemIds, l) : [...s.config.itemIds]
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
        placements: s.config.pieces.map((o, d) => ({
          objectId: o.objectId,
          position: s.config.shuffle ? { x: 240 + d % 4 * 220, y: 740 } : { x: o.targetPosition.x - 160, y: o.targetPosition.y },
          rotationDeg: 0,
          locked: !1
        }))
      };
    case "interactiveStory":
      return { ...r, kind: "interactiveStory", selectedChoiceIds: [] };
  }
}
function N1(s, l, c) {
  const r = [];
  for (const g of l)
    for (const S of g.segments)
      S.command.to && r.push(S.command.to);
  const o = s.flatMap((g) => g.points);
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
function C1(s, l, c) {
  if (l.status !== "active" && l.status !== "feedback") return l;
  if (s.kind === "tapClick" && l.kind === "tapClick" && c.kind === "tapObject") {
    if (!s.config.objectIds.includes(c.objectId)) return l;
    const r = [...l.tapHistory, c.objectId], o = l.exploredIds.includes(c.objectId) ? l.exploredIds : [...l.exploredIds, c.objectId];
    let d = [...l.selectedIds];
    if (s.config.selection.mode === "single")
      d = s.config.selection.allowDeselect && d.includes(c.objectId) ? [] : [c.objectId];
    else if (s.config.selection.mode === "multiple") {
      if (d.includes(c.objectId) && s.config.selection.allowDeselect)
        d = d.filter((m) => m !== c.objectId);
      else if (!d.includes(c.objectId)) {
        const m = s.config.selection.limit;
        (!m || d.length < m) && d.push(c.objectId);
      }
    }
    return { ...l, selectedIds: d, tapHistory: r, exploredIds: o, lastAnswer: c.objectId };
  }
  if (s.kind === "multipleChoice" && l.kind === "multipleChoice" && c.kind === "selectOption") {
    if (!s.config.options.some((d) => d.id === c.optionId)) return l;
    let o = [...l.selectedOptionIds];
    if (s.config.selection.mode === "single")
      o = s.config.selection.allowDeselect && o.includes(c.optionId) ? [] : [c.optionId];
    else if (o.includes(c.optionId) && s.config.selection.allowDeselect)
      o = o.filter((d) => d !== c.optionId);
    else if (!o.includes(c.optionId)) {
      const d = s.config.selection.limit;
      (!d || o.length < d) && o.push(c.optionId);
    }
    return { ...l, selectedOptionIds: o, lastAnswer: c.optionId };
  }
  if (s.kind === "dragDrop" && l.kind === "dragDrop") {
    if (c.kind === "placeDraggable") {
      if (!s.config.draggableIds.includes(c.draggableId)) return l;
      const r = s.config.targets.find((m) => m.objectId === c.targetId);
      if (!r) return l;
      const o = l.placements.filter((m) => m.targetId === c.targetId);
      if (r.capacity !== void 0 && o.length >= r.capacity)
        return l;
      const d = l.placements.filter((m) => m.sourceId !== c.draggableId);
      return {
        ...l,
        placements: [...d, { sourceId: c.draggableId, targetId: c.targetId }],
        lastAnswer: \`\${c.draggableId}->\${c.targetId}\`
      };
    }
    if (c.kind === "removePlacement")
      return {
        ...l,
        placements: l.placements.filter((r) => r.sourceId !== c.draggableId)
      };
  }
  if (s.kind === "matchPairs" && l.kind === "matchPairs") {
    if (c.kind === "connectPair") {
      if (!s.config.sourceIds.includes(c.sourceId) || !s.config.targetIds.includes(c.targetId) || l.connections.some(
        (d) => d.sourceId === c.sourceId && d.targetId === c.targetId
      )) return l;
      let o = [...l.connections];
      return s.config.allowMultiplePerSource || (o = o.filter((d) => d.sourceId !== c.sourceId)), s.config.allowMultiplePerTarget || (o = o.filter((d) => d.targetId !== c.targetId)), o.push({ sourceId: c.sourceId, targetId: c.targetId }), { ...l, connections: o };
    }
    if (c.kind === "removePair" && s.config.allowRemove)
      return {
        ...l,
        connections: l.connections.filter(
          (r) => !(r.sourceId === c.sourceId && r.targetId === c.targetId)
        )
      };
  }
  if (s.kind === "arrangeOrder" && l.kind === "arrangeOrder" && c.kind === "reorderItem") {
    const r = [...l.currentOrder];
    if (c.fromIndex < 0 || c.fromIndex >= r.length || c.toIndex < 0 || c.toIndex >= r.length)
      return l;
    const [o] = r.splice(c.fromIndex, 1);
    return o && r.splice(c.toIndex, 0, o), { ...l, currentOrder: r };
  }
  if (s.kind === "fillBlanks" && l.kind === "fillBlanks" && c.kind === "setBlank")
    return {
      ...l,
      responses: { ...l.responses, [c.blankId]: c.value },
      lastAnswer: c.value
    };
  if (s.kind === "counting" && l.kind === "counting") {
    if (c.kind === "countTap") {
      if (!s.config.countableIds.includes(c.objectId) || s.config.preventDuplicates && l.countedIds.includes(c.objectId))
        return l;
      const r = l.count + s.config.step;
      return s.config.max !== void 0 && r > s.config.max ? l : {
        ...l,
        count: r,
        countedIds: l.countedIds.includes(c.objectId) ? l.countedIds : [...l.countedIds, c.objectId],
        lastAnswer: r
      };
    }
    if (c.kind === "countDelta") {
      const r = l.count + c.delta;
      return r < s.config.min || s.config.max !== void 0 && r > s.config.max ? l : { ...l, count: r, lastAnswer: r };
    }
  }
  if (s.kind === "drawingTracing" && l.kind === "drawingTracing") {
    if (c.kind === "addStroke") {
      const r = [...l.strokes, c.stroke], o = N1(
        r,
        s.config.referenceStrokes,
        s.config.tolerancePx
      );
      return { ...l, strokes: r, ...o };
    }
    if (c.kind === "clearStrokes")
      return { ...l, strokes: [], coverage: 0, accuracy: 0 };
  }
  if (s.kind === "coloring" && l.kind === "coloring" && c.kind === "colorRegion")
    return {
      ...l,
      regionColors: { ...l.regionColors, [c.regionId]: c.color.toUpperCase() },
      lastAnswer: c.color.toUpperCase()
    };
  if (s.kind === "voiceAnswer" && l.kind === "voiceAnswer" && c.kind === "voicePhase")
    return {
      ...l,
      phase: c.phase,
      transcript: c.transcript ?? l.transcript,
      errorReason: c.errorReason,
      lastAnswer: c.transcript ?? l.lastAnswer
    };
  if (s.kind === "puzzle" && l.kind === "puzzle" && c.kind === "placePuzzlePiece") {
    const r = s.config.pieces.find((p) => p.objectId === c.objectId);
    if (!r || l.placements.some((p) => p.objectId === c.objectId && p.locked)) return l;
    const o = Math.hypot(
      c.position.x - r.targetPosition.x,
      c.position.y - r.targetPosition.y
    ), d = sv(c.rotationDeg, r.targetRotationDeg), m = o <= s.config.snapDistance && d <= s.config.rotationToleranceDeg, g = m ? { ...r.targetPosition } : c.position, S = m ? r.targetRotationDeg : c.rotationDeg;
    return {
      ...l,
      placements: l.placements.map(
        (p) => p.objectId === c.objectId ? {
          ...p,
          position: g,
          rotationDeg: S,
          locked: s.config.lockCompleted && m
        } : p
      )
    };
  }
  return s.kind === "interactiveStory" && l.kind === "interactiveStory" && c.kind === "chooseStory" ? {
    ...l,
    selectedChoiceIds: [c.choiceId],
    lastAnswer: c.choiceId
  } : l;
}
function Qi(s, l) {
  switch (s.kind) {
    case "tapClick": {
      if (l.kind !== "tapClick") return { grade: "incorrect", requiredSatisfied: !1 };
      const c = s.config.validation;
      if (c.kind === "none") {
        const r = s.config.requiredObjectIds;
        return { grade: "ungraded", requiredSatisfied: r ? r.every((d) => l.exploredIds.includes(d)) : !0 };
      }
      if (c.kind === "correctObjects") {
        if (c.match === "any") {
          const g = l.selectedIds.length === 1 && c.correctObjectIds.includes(l.selectedIds[0]);
          return { grade: g ? "correct" : "incorrect", requiredSatisfied: g };
        }
        const r = new Set(c.correctObjectIds), o = new Set(l.selectedIds), d = l.selectedIds.some((g) => !r.has(g));
        return r.size === o.size && !d ? { grade: "correct", requiredSatisfied: !0 } : !d && o.size > 0 ? { grade: "partial", requiredSatisfied: !1 } : { grade: "incorrect", requiredSatisfied: !1 };
      }
      if (c.kind === "sequence") {
        const r = c.objectIds, o = l.tapHistory;
        if (o.length === 0) return { grade: "incorrect", requiredSatisfied: !1 };
        for (let d = 0; d < o.length; d++)
          if (o[d] !== r[d]) return { grade: "incorrect", requiredSatisfied: !1 };
        return o.length === r.length ? { grade: "correct", requiredSatisfied: !0 } : { grade: "partial", requiredSatisfied: !1 };
      }
      if (c.kind === "tapCount") {
        const o = (c.unique ? l.exploredIds.length : l.tapHistory.length) >= c.requiredCount;
        return { grade: o ? "correct" : "incorrect", requiredSatisfied: o };
      }
      return { grade: "ungraded", requiredSatisfied: !0 };
    }
    case "multipleChoice": {
      if (l.kind !== "multipleChoice") return { grade: "incorrect", requiredSatisfied: !1 };
      if (s.config.grading.kind === "ungraded")
        return { grade: "ungraded", requiredSatisfied: l.selectedOptionIds.length > 0 };
      const c = new Set(s.config.grading.correctOptionIds), r = new Set(l.selectedOptionIds), o = l.selectedOptionIds.some((d) => !c.has(d));
      return !o && r.size === c.size ? { grade: "correct", requiredSatisfied: !0 } : !o && r.size > 0 && r.size < c.size ? { grade: "partial", requiredSatisfied: !1 } : { grade: "incorrect", requiredSatisfied: !1 };
    }
    case "dragDrop": {
      if (l.kind !== "dragDrop") return { grade: "incorrect", requiredSatisfied: !1 };
      if (s.config.grading === "free") {
        const o = l.placements.length >= s.config.requiredPlacements;
        return { grade: o ? "ungraded" : "partial", requiredSatisfied: o };
      }
      let c = 0, r = 0;
      for (const o of l.placements) {
        const d = s.config.targets.find((m) => m.objectId === o.targetId);
        d && d.acceptedObjectIds.includes(o.sourceId) ? c++ : r++;
      }
      return r === 0 && c >= s.config.requiredPlacements ? { grade: "correct", requiredSatisfied: !0 } : r > 0 ? { grade: "incorrect", requiredSatisfied: !1 } : { grade: "partial", requiredSatisfied: !1 };
    }
    case "matchPairs": {
      if (l.kind !== "matchPairs") return { grade: "incorrect", requiredSatisfied: !1 };
      const c = (d) => s.config.correctPairs.some(
        (m) => m.sourceId === d.sourceId && m.targetId === d.targetId
      );
      if (l.connections.some((d) => !c(d))) return { grade: "incorrect", requiredSatisfied: !1 };
      const o = l.connections.length >= s.config.requiredPairs;
      return { grade: o ? "correct" : "partial", requiredSatisfied: o };
    }
    case "arrangeOrder": {
      if (l.kind !== "arrangeOrder") return { grade: "incorrect", requiredSatisfied: !1 };
      const c = s.config.correctOrder, r = l.currentOrder;
      if (c.length === r.length && c.every((m, g) => r[g] === m)) return { grade: "correct", requiredSatisfied: !0 };
      const d = r.filter((m, g) => c[g] === m).length;
      return s.config.partialCorrectness && d > 0 ? { grade: "partial", requiredSatisfied: !1 } : { grade: "incorrect", requiredSatisfied: !1 };
    }
    case "fillBlanks": {
      if (l.kind !== "fillBlanks") return { grade: "incorrect", requiredSatisfied: !1 };
      if (!s.config.graded)
        return { grade: "ungraded", requiredSatisfied: s.config.blanks.every((d) => (l.responses[d.id] ?? "").trim().length > 0) };
      let c = !0, r = !1;
      for (const o of s.config.blanks) {
        const d = l.responses[o.id] ?? "";
        Kg(d, o.acceptedAnswers, {
          caseSensitive: s.config.caseSensitive,
          ignoreWhitespace: s.config.ignoreWhitespace,
          normalizeUnicode: s.config.normalizeUnicode,
          language: s.config.language
        }) ? r = !0 : c = !1;
      }
      return c ? { grade: "correct", requiredSatisfied: !0 } : r ? { grade: "partial", requiredSatisfied: !1 } : { grade: "incorrect", requiredSatisfied: !1 };
    }
    case "counting": {
      if (l.kind !== "counting") return { grade: "incorrect", requiredSatisfied: !1 };
      const c = l.count === s.config.targetCount;
      return { grade: c ? "correct" : "incorrect", requiredSatisfied: c };
    }
    case "drawingTracing": {
      if (l.kind !== "drawingTracing") return { grade: "incorrect", requiredSatisfied: !1 };
      if (s.config.mode === "free")
        return { grade: "ungraded", requiredSatisfied: l.strokes.length > 0 };
      const c = l.coverage >= s.config.requiredCoverage, r = s.config.requiredAccuracy === void 0 || l.accuracy >= s.config.requiredAccuracy, o = c && r;
      return { grade: o ? "correct" : "incorrect", requiredSatisfied: o };
    }
    case "coloring": {
      if (l.kind !== "coloring") return { grade: "incorrect", requiredSatisfied: !1 };
      if (s.config.mode === "free")
        return { grade: "ungraded", requiredSatisfied: Object.keys(l.regionColors).length > 0 };
      const c = s.config.regions.every((r) => {
        const o = l.regionColors[r.id];
        return o ? r.expectedColors.map((d) => d.toUpperCase()).includes(o.toUpperCase()) : !1;
      });
      return { grade: c ? "correct" : "incorrect", requiredSatisfied: c };
    }
    case "voiceAnswer": {
      if (l.kind !== "voiceAnswer") return { grade: "incorrect", requiredSatisfied: !1 };
      if (s.config.grading === "pronunciation") return { grade: "ungraded", requiredSatisfied: !1, reasonCode: "assessment-unavailable" };
      if (s.config.grading === "ungraded")
        return { grade: "ungraded", requiredSatisfied: !!l.transcript?.trim() };
      const c = l.transcript ?? "";
      if (!c.trim()) return { grade: "incorrect", requiredSatisfied: !1 };
      const r = Kg(c, s.config.acceptedAnswers, {
        caseSensitive: !1,
        ignoreWhitespace: !0,
        normalizeUnicode: !0,
        language: s.config.language
      });
      return { grade: r ? "correct" : "incorrect", requiredSatisfied: r };
    }
    case "puzzle": {
      if (l.kind !== "puzzle") return { grade: "incorrect", requiredSatisfied: !1 };
      const c = s.config.pieces.every((r) => {
        const o = l.placements.find((g) => g.objectId === r.objectId);
        if (!o) return !1;
        const d = Math.hypot(
          o.position.x - r.targetPosition.x,
          o.position.y - r.targetPosition.y
        ), m = sv(o.rotationDeg, r.targetRotationDeg);
        return d <= s.config.snapDistance && m <= s.config.rotationToleranceDeg;
      });
      return { grade: c ? "correct" : "incorrect", requiredSatisfied: c };
    }
    case "interactiveStory":
      return l.kind !== "interactiveStory" ? { grade: "incorrect", requiredSatisfied: !1 } : { grade: "ungraded", requiredSatisfied: l.selectedChoiceIds.length > 0 };
  }
}
function cv(s, l, c, r) {
  const o = c.activities[s.id], d = o?.kind === "interactiveStory" ? o.selectedChoiceIds : [];
  return s.config.choices.filter((m) => {
    if (!l.scenes[m.destinationSceneId] || m.destinationSceneId === r && !s.config.allowPreviousChoices || !s.config.allowPreviousChoices && d.includes(m.id)) return !1;
    if (m.condition) {
      const g = Ji(m.condition, l, c);
      if (!g.ok || !g.value) return !1;
    }
    return !0;
  });
}
const R1 = 500, D1 = 32;
class j1 {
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
  constructor(l, c = {}) {
    this.onlyScene = !!(c.onlyScene || c.testActivityId), this.doc = structuredClone(l), this.compiled = b1(this.doc), this.onAudioCallback = c.onAudioAction;
    const r = c.startSceneId && this.doc.scenes[c.startSceneId] ? c.startSceneId : this.doc.sceneOrder[0] ?? "";
    this.firstScene = r, this.testActivity = c.mode === "test" ? c.testActivityId : void 0, this.session = {
      id: Gt("sess"),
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
  initScopeData(l, c) {
    for (const r of Object.values(this.doc.variables))
      r && (l === "session" || r.reset === "sceneEntry" && r.scope.kind === "scene" && r.scope.sceneId === c) && (this.session.variables[r.id] = r.initial);
    for (const r of Object.values(this.doc.lists))
      r && (l === "session" || r.reset === "sceneEntry" && r.scope.kind === "scene" && r.scope.sceneId === c) && (this.session.lists[r.id] = [...r.initial]);
    for (const r of Object.values(this.doc.timers))
      r && (l === "session" || r.reset === "sceneEntry" && r.scope.kind === "scene" && r.scope.sceneId === c) && (this.session.timers[r.id] = { running: !1, elapsedMs: 0 });
  }
  pushTrace(l) {
    this.debugTrace.push(l), this.debugTrace.length > R1 && this.debugTrace.shift();
  }
  getEventHooks() {
    return {
      onSpawnVisualAction: (l, c) => {
        this.activeEventActions.push({ ...l, wait: c });
      },
      onAudioAction: (l) => {
        this.onAudioCallback?.(l);
      },
      onNavigationAction: (l) => {
        if (l.category === "navigation")
          if (l.spec.type === "goToScene")
            this.requestNavigation(l.spec.sceneId);
          else if (l.spec.type === "nextScene") {
            const c = this.doc.sceneOrder.indexOf(this.session.sceneId), r = this.doc.sceneOrder[c + 1];
            r ? this.requestNavigation(r) : this.finishLesson();
          } else if (l.spec.type === "previousScene") {
            const c = this.session.sceneHistory[this.session.sceneHistory.length - 2];
            c && this.requestNavigation(c);
          } else l.spec.type === "finishLesson" && this.finishLesson();
      },
      onVariableChanged: (l, c, r) => {
        Ln(
          this.doc,
          this.session,
          {
            id: Gt("evt"),
            sessionId: this.session.id,
            generation: this.session.generation,
            sceneId: c,
            sceneTimeMs: this.session.sceneTimeMs,
            feedbackTimeMs: this.session.feedbackTimeMs,
            payload: { kind: "variableChanged", variableId: l },
            depth: r
          },
          this.getEventHooks()
        );
      },
      onTrace: (l) => this.pushTrace(l)
    };
  }
  enterScene(l) {
    for (const r of Object.values(this.session.activities))
      r && r.status !== "completed" && (r.status = "cancelled");
    this.session.generation += 1, this.session.sceneId = l, this.session.sceneTimeMs = 0, this.session.status = "playing", this.activatedClipIds.clear(), this.activeBlockingActivityId = null, this.pendingBarrier = null, this.activeEventActions = [], this.sceneEndedEmitted = !1, this.initScopeData("sceneEntry", l), Ln(
      this.doc,
      this.session,
      {
        id: Gt("evt"),
        sessionId: this.session.id,
        generation: this.session.generation,
        sceneId: l,
        feedbackTimeMs: this.session.feedbackTimeMs,
        payload: { kind: "sceneStarted" },
        depth: 0
      },
      this.getEventHooks()
    );
    const c = this.testActivity && this.compiled.scenes[l]?.interactiveItems.find((r) => r.activityId === this.testActivity);
    this.session.sceneTimeMs = c ? c.range.startMs : 0, this.processBoundariesAt(this.session.sceneTimeMs);
  }
  finishLesson() {
    this.session.status = "ended", this.activeBlockingActivityId = null, this.pendingBarrier = null;
  }
  requestNavigation(l) {
    if (this.onlyScene) {
      this.finishLesson();
      return;
    }
    if (!this.doc.scenes[l]) {
      this.pushTrace({
        timestampMs: this.session.feedbackTimeMs,
        kind: "error",
        summary: \`Invalid navigation target \${l}\`
      });
      return;
    }
    if (this.autoNavCount += 1, this.autoNavCount > D1) {
      this.session.status = "error", this.pushTrace({
        timestampMs: this.session.feedbackTimeMs,
        kind: "error",
        summary: "Navigation loop budget exceeded"
      });
      return;
    }
    this.session.sceneHistory.push(l), this.enterScene(l);
  }
  get activeInputActivityId() {
    return this.activeBlockingActivityId ? this.activeBlockingActivityId : this.getCompiledScene()?.interactiveItems.filter((c) => c.activity.activation === "nonBlocking" && this.session.activities[c.activityId]?.status === "active" && this.session.sceneTimeMs >= c.range.startMs && this.session.sceneTimeMs < c.range.endMs)?.[0]?.activityId ?? null;
  }
  continueAfterFeedback() {
    const l = this.pendingBarrier;
    !l || this.session.status !== "waitingForActivity" || this.session.feedbackTimeMs < l.requiredActionEndMs || this.doc.activities[l.activityId]?.feedbackBarrier === "manualContinue" && (l.pendingCompletion = !0);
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
    const l = this.firstScene;
    this.session.activities = {}, this.session.feedbackTimeMs = 0, this.debugTrace = [], this.autoNavCount = 0, this.session.completedExecutionKeys = [], this.session.sceneHistory = l ? [l] : [], this.initScopeData("session"), l && this.enterScene(l);
  }
  step(l) {
    if (l <= 0) return;
    const c = this.session.status;
    if (c === "paused" || c === "ended" || c === "error" || c === "disposed")
      return;
    const r = this.session.feedbackTimeMs;
    this.session.feedbackTimeMs += l;
    let o = l;
    for (const p of Object.values(this.doc.timers)) {
      if (!p || p.clock !== "feedback") continue;
      const M = this.session.timers[p.id];
      M?.running && (M.elapsedMs += l);
    }
    if (this.pendingBarrier?.pendingCompletion && this.session.feedbackTimeMs >= this.pendingBarrier.requiredActionEndMs) {
      const p = this.pendingBarrier;
      if (o = Math.max(0, this.session.feedbackTimeMs - Math.max(r, p.requiredActionEndMs)), this.pendingBarrier = null, p.pendingCompletion) {
        const M = this.session.activities[p.activityId];
        if (M && (M.status = "completed"), this.activeBlockingActivityId = null, this.session.status = "playing", p.pendingNavigationSceneId === "finish") {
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
      const M = p - this.session.sceneTimeMs;
      this.session.sceneTimeMs = p;
      for (const v of Object.values(this.doc.timers)) {
        if (!v || v.clock !== "scene") continue;
        const E = this.session.timers[v.id];
        E?.running && (E.elapsedMs += M);
      }
    }, g = Math.min(d.durationMs, this.session.sceneTimeMs + o), S = d.boundaries.filter(
      (p) => p > this.session.sceneTimeMs && p <= g
    );
    for (const p of S)
      if (m(p), this.processBoundariesAt(p), this.session.status !== "playing")
        return;
    if (m(g), this.session.sceneTimeMs >= d.durationMs && !this.sceneEndedEmitted) {
      this.sceneEndedEmitted = !0;
      const p = this.session.generation;
      if (Ln(
        this.doc,
        this.session,
        {
          id: Gt("evt"),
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
  processBoundariesAt(l) {
    const c = this.getCompiledScene();
    if (c)
      for (const r of c.interactiveItems) {
        if (r.range.endMs === l && r.activity.activation === "nonBlocking") {
          const o = this.session.activities[r.activityId];
          o?.status === "active" && (o.status = "cancelled");
        }
        if (!(this.testActivity && r.activityId !== this.testActivity) && r.range.startMs === l && !this.activatedClipIds.has(r.clipId)) {
          this.activatedClipIds.add(r.clipId);
          const o = Jg(
            r.activity,
            this.session.randomSeed + r.orderIndex,
            this.session.feedbackTimeMs
          );
          if (this.session.activities[r.activityId] = o, (r.activity.activation === "blocking" || this.testActivity === r.activityId) && (this.activeBlockingActivityId = r.activityId, this.session.status = "waitingForActivity"), Ln(
            this.doc,
            this.session,
            {
              id: Gt("evt"),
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
  submitActivityInput(l, c) {
    if (this.session.status === "paused" || this.session.status === "ended") return;
    const r = this.doc.activities[l], o = this.session.activities[l];
    if (!(!r || !o || r.sceneId !== this.session.sceneId || o.status !== "active") && !(this.activeBlockingActivityId && this.activeBlockingActivityId !== l) && !(r.kind === "interactiveStory" && c.kind === "chooseStory" && !cv(r, this.doc, this.session, r.sceneId).some((d) => d.id === c.choiceId)))
      if (this.autoNavCount = 0, c.kind !== "submit") {
        const d = C1(r, o, c);
        if (d === o) return;
        this.session.activities[l] = d;
        const m = c.kind === "placeDraggable" ? "drop" : c.kind === "connectPair" ? "connect" : c.kind === "addStroke" ? "stroke" : c.kind === "countTap" || c.kind === "countDelta" ? "count" : "tap";
        if (Ln(
          this.doc,
          this.session,
          {
            id: Gt("evt"),
            sessionId: this.session.id,
            generation: this.session.generation,
            sceneId: this.session.sceneId,
            sceneTimeMs: this.session.sceneTimeMs,
            feedbackTimeMs: this.session.feedbackTimeMs,
            payload: { kind: "activityInput", activityId: l, event: m },
            activityId: l,
            activationId: d.activationId,
            attemptId: d.attemptId,
            objectId: "objectId" in c ? c.objectId : void 0,
            depth: 0
          },
          this.getEventHooks()
        ), r.kind === "interactiveStory" && c.kind === "chooseStory") {
          const g = r.config.choices.find((S) => S.id === c.choiceId);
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
  shouldAutoValidateOnInstant(l, c, r) {
    if (l.kind === "tapClick") return !0;
    if (l.kind === "multipleChoice") return l.config.selection.mode === "single";
    if (l.kind === "counting" && c.kind === "counting")
      return c.count >= l.config.targetCount;
    if (l.kind === "puzzle" && c.kind === "puzzle")
      return Qi(l, c).requiredSatisfied;
    if (l.kind === "dragDrop" && r.kind === "placeDraggable")
      return Qi(l, c).grade !== "partial";
    if (l.kind === "matchPairs" && r.kind === "connectPair") {
      const o = Qi(l, c);
      return o.grade === "correct" || o.grade === "incorrect";
    }
    return l.kind === "drawingTracing" && r.kind === "addStroke" || l.kind === "coloring" && r.kind === "colorRegion" ? Qi(l, c).requiredSatisfied : !1;
  }
  validateAndComplete(l, c, r, o) {
    c.status = "validating", c.attempts += 1, Ln(
      this.doc,
      this.session,
      {
        id: Gt("evt"),
        sessionId: this.session.id,
        generation: this.session.generation,
        sceneId: this.session.sceneId,
        sceneTimeMs: this.session.sceneTimeMs,
        feedbackTimeMs: this.session.feedbackTimeMs,
        payload: { kind: "answerSubmitted", activityId: l.id },
        activityId: l.id,
        activationId: c.activationId,
        attemptId: c.attemptId,
        objectId: r,
        depth: 0
      },
      this.getEventHooks()
    );
    const d = Qi(l, c);
    c.lastResult = d.grade, d.grade === "correct" ? c.correctCount += 1 : d.grade === "incorrect" && (c.incorrectCount += 1);
    const m = this.activeEventActions.length;
    Ln(
      this.doc,
      this.session,
      {
        id: Gt("evt"),
        sessionId: this.session.id,
        generation: this.session.generation,
        sceneId: this.session.sceneId,
        sceneTimeMs: this.session.sceneTimeMs,
        feedbackTimeMs: this.session.feedbackTimeMs,
        payload: { kind: "validationResult", activityId: l.id, result: d.grade },
        activityId: l.id,
        activationId: c.activationId,
        attemptId: c.attemptId,
        objectId: r,
        depth: 0
      },
      this.getEventHooks()
    );
    const S = this.activeEventActions.slice(m).filter((M) => M.wait === "all").reduce((M, v) => Math.max(M, v.endAtFeedbackMs), this.session.feedbackTimeMs);
    if (l.completion.kind === "submitted" || l.completion.kind === "correct" && (d.grade === "correct" || d.grade === "ungraded" && d.requiredSatisfied) || l.completion.kind === "allRequired" && d.requiredSatisfied || l.completion.kind === "manual" && d.requiredSatisfied || l.completion.kind === "condition" && (() => {
      const M = Ji(l.completion.condition, this.doc, this.session);
      return M.ok && M.value;
    })()) {
      c.status = "feedback", Ln(
        this.doc,
        this.session,
        {
          id: Gt("evt"),
          sessionId: this.session.id,
          generation: this.session.generation,
          sceneId: this.session.sceneId,
          sceneTimeMs: this.session.sceneTimeMs,
          feedbackTimeMs: this.session.feedbackTimeMs,
          payload: { kind: "activityCompleted", activityId: l.id },
          activityId: l.id,
          activationId: c.activationId,
          attemptId: c.attemptId,
          depth: 0
        },
        this.getEventHooks()
      );
      const M = this.activeEventActions.slice(m).filter((v) => v.wait === "all").reduce((v, E) => Math.max(v, E.endAtFeedbackMs), S);
      this.activeBlockingActivityId === l.id && (l.feedbackBarrier === "manualContinue" || l.feedbackBarrier === "afterBlockingActions" && M > this.session.feedbackTimeMs) ? this.pendingBarrier = {
        activityId: l.id,
        requiredActionEndMs: M,
        pendingCompletion: l.feedbackBarrier !== "manualContinue",
        pendingNavigationSceneId: o
      } : (c.status = "completed", this.activeBlockingActivityId = null, this.session.status = "playing", o && this.requestNavigation(o));
    } else {
      const M = l.retries.maximumAttempts;
      if (l.retries.allowed && (M === void 0 || c.attempts < M)) {
        if (c.status = "active", c.attemptId = Gt("att"), l.retries.resetSelection) {
          const v = Jg(l, this.session.randomSeed, c.startedAtFeedbackMs);
          this.session.activities[l.id] = {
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
  tapObject(l) {
    if (this.session.status === "paused" || this.session.status === "ended") return;
    this.autoNavCount = 0, Ln(
      this.doc,
      this.session,
      {
        id: Gt("evt"),
        sessionId: this.session.id,
        generation: this.session.generation,
        sceneId: this.session.sceneId,
        sceneTimeMs: this.session.sceneTimeMs,
        feedbackTimeMs: this.session.feedbackTimeMs,
        payload: { kind: "objectTapped", objectId: l },
        objectId: l,
        depth: 0
      },
      this.getEventHooks()
    );
    const c = this.activeInputActivityId;
    if (c) {
      const r = this.doc.activities[c];
      if (r?.kind === "tapClick")
        this.submitActivityInput(r.id, { kind: "tapObject", objectId: l });
      else if (r?.kind === "counting")
        this.submitActivityInput(r.id, { kind: "countTap", objectId: l });
      else if (r?.kind === "multipleChoice") {
        const o = r.config.options.find((d) => d.objectId === l);
        o && this.submitActivityInput(r.id, { kind: "selectOption", optionId: o.id });
      } else if (r?.kind === "interactiveStory") {
        const o = r.config.choices.find((d) => d.objectId === l);
        o && this.submitActivityInput(r.id, { kind: "chooseStory", choiceId: o.id });
      }
    }
  }
  evaluateVisuals() {
    return O1(
      this.doc,
      this.session.sceneId,
      this.session.sceneTimeMs,
      this.session.feedbackTimeMs,
      this.activeEventActions
    );
  }
}
function $g(s, l) {
  return s ? s.kind === "solid" ? s.color : "url(#" + l + ")" : "none";
}
function Fg(s, l, c, r) {
  if (!s || s.kind === "solid") return null;
  const o = [...s.stops].sort((d, m) => d.offset - m.offset).map((d) => /* @__PURE__ */ D.jsx(
    "stop",
    {
      offset: d.offset,
      stopColor: d.color,
      stopOpacity: d.opacity
    },
    d.id
  ));
  return s.kind === "linearGradient" ? /* @__PURE__ */ D.jsx(
    "linearGradient",
    {
      id: l,
      gradientUnits: "userSpaceOnUse",
      x1: c + s.start.x,
      y1: r + s.start.y,
      x2: c + s.end.x,
      y2: r + s.end.y,
      children: o
    }
  ) : /* @__PURE__ */ D.jsx(
    "radialGradient",
    {
      id: l,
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
const Lo = ({
  artwork: s,
  onSelectNode: l,
  selectedNodeIds: c = [],
  opacity: r = 1
}) => {
  const o = Jp.useId(), d = (m) => {
    const g = s.nodes[m];
    if (!g || !g.visible) return null;
    const S = o + "-fill-" + g.id, p = o + "-stroke-" + g.id, M = g.appearance.fills.find((ye) => ye.enabled), v = M ? $g(M.paint, S) : "none", E = M ? M.paint.opacity : 1, R = g.appearance.strokes.find(
      (ye) => ye.enabled !== !1
    ), z = R ? $g(R.paint, p) : "none", w = R ? R.width : 0, { x: H, y: Z } = g.transform.position, { width: te, height: L } = g.transform.size, de = H + te / 2, Ze = Z + L / 2, Ge = g.transform.rotationDeg, ne = g.transform.flipX ? -1 : 1, re = g.transform.flipY ? -1 : 1, Le = [];
    Ge && Le.push(\`rotate(\${Ge} \${de} \${Ze})\`), (ne !== 1 || re !== 1) && Le.push(
      \`translate(\${de} \${Ze}) scale(\${ne} \${re}) translate(\${-de} \${-Ze})\`
    );
    const Q = Le.length > 0 ? Le.join(" ") : void 0, ce = c.includes(g.id), it = l ? (ye) => {
      ye.stopPropagation(), l(g.id, ye);
    } : void 0;
    if (g.kind === "group")
      return /* @__PURE__ */ D.jsx(
        "g",
        {
          transform: Q,
          opacity: g.appearance.opacity,
          onMouseDown: it,
          children: g.childIds.map((ye) => d(ye))
        },
        g.id
      );
    let Qe = null;
    if (g.kind === "shape") {
      const ye = g.geometry;
      if (ye.kind === "rectangle")
        Qe = /* @__PURE__ */ D.jsx(
          "rect",
          {
            x: H,
            y: Z,
            width: te,
            height: L,
            rx: ye.radius,
            fill: v,
            fillOpacity: E,
            stroke: z,
            strokeWidth: w
          }
        );
      else if (ye.kind === "ellipse")
        Qe = /* @__PURE__ */ D.jsx(
          "ellipse",
          {
            cx: de,
            cy: Ze,
            rx: te / 2,
            ry: L / 2,
            fill: v,
            fillOpacity: E,
            stroke: z,
            strokeWidth: w
          }
        );
      else if (ye.kind === "polygon") {
        const Ce = ye.points.map((O) => \`\${H + O.x},\${Z + O.y}\`).join(" ");
        Qe = /* @__PURE__ */ D.jsx(
          "polygon",
          {
            points: Ce,
            fill: v,
            fillOpacity: E,
            stroke: z,
            strokeWidth: w,
            strokeLinejoin: "round"
          }
        );
      } else if (ye.kind === "star") {
        const Ce = [], O = Math.max(3, ye.points), q = Math.min(te, L) / 2, K = q * ye.innerRatio;
        for (let ge = 0; ge < O * 2; ge++) {
          const he = ge % 2 === 0 ? q : K, Ye = Math.PI / O * ge - Math.PI / 2;
          Ce.push(\`\${de + Math.cos(Ye) * he},\${Ze + Math.sin(Ye) * he}\`);
        }
        Qe = /* @__PURE__ */ D.jsx(
          "polygon",
          {
            points: Ce.join(" "),
            fill: v,
            fillOpacity: E,
            stroke: z,
            strokeWidth: w,
            strokeLinejoin: "round"
          }
        );
      } else if (ye.kind === "line")
        Qe = /* @__PURE__ */ D.jsx(
          "line",
          {
            x1: H + ye.from.x,
            y1: Z + ye.from.y,
            x2: H + ye.to.x,
            y2: Z + ye.to.y,
            stroke: z !== "none" ? z : v,
            strokeWidth: w || 4,
            strokeLinecap: "round"
          }
        );
      else if (ye.kind === "path") {
        const Ce = ye.segments.map((O) => {
          const q = O.command;
          return q.kind === "M" ? \`M \${H + q.to.x} \${Z + q.to.y}\` : q.kind === "L" ? \`L \${H + q.to.x} \${Z + q.to.y}\` : q.kind === "Q" ? \`Q \${H + q.control.x} \${Z + q.control.y} \${H + q.to.x} \${Z + q.to.y}\` : q.kind === "C" ? \`C \${H + q.control1.x} \${Z + q.control1.y} \${H + q.control2.x} \${Z + q.control2.y} \${H + q.to.x} \${Z + q.to.y}\` : "Z";
        }).join(" ");
        Qe = /* @__PURE__ */ D.jsx(
          "path",
          {
            d: Ce,
            fill: v,
            fillOpacity: E,
            fillRule: ye.fillRule,
            stroke: z,
            strokeWidth: w,
            strokeLinecap: "round",
            strokeLinejoin: "round"
          }
        );
      }
    } else g.kind === "text" && (Qe = /* @__PURE__ */ D.jsx(
      "text",
      {
        x: de,
        y: Ze,
        textAnchor: "middle",
        dominantBaseline: "central",
        fontFamily: g.style.fontFamily,
        fontSize: g.style.fontSize,
        fontWeight: g.style.fontWeight,
        fill: v,
        children: g.text.split(\`
\`).map((ye, Ce, O) => /* @__PURE__ */ D.jsx(
          "tspan",
          {
            x: de,
            dy: Ce ? g.style.fontSize * g.style.lineHeight : -(O.length - 1) * g.style.fontSize * g.style.lineHeight / 2,
            children: ye || " "
          },
          Ce
        ))
      }
    ));
    return /* @__PURE__ */ D.jsxs(
      "g",
      {
        transform: Q,
        opacity: g.appearance.opacity * r,
        strokeOpacity: R?.paint.opacity,
        onMouseDown: it,
        children: [
          (M?.paint.kind && M.paint.kind !== "solid" || R?.paint.kind && R.paint.kind !== "solid") && /* @__PURE__ */ D.jsxs("defs", { children: [
            Fg(M?.paint, S, H, Z),
            Fg(R?.paint, p, H, Z)
          ] }),
          Qe,
          ce && /* @__PURE__ */ D.jsx(
            "rect",
            {
              x: H - 2,
              y: Z - 2,
              width: te + 4,
              height: L + 4,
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
  return /* @__PURE__ */ D.jsx("g", { children: s.rootNodeIds.map((m) => d(m)) });
};
function U1(s) {
  const { ev: l } = s, c = l?.appearanceBlend;
  if (!l || !c) return /* @__PURE__ */ D.jsx(Uo, { ...s });
  const r = c.kind === "pose" ? { ...l, poseId: c.from } : { ...l, overrideAssetId: c.from };
  return /* @__PURE__ */ D.jsxs("g", { "data-transition": "crossfade", children: [
    /* @__PURE__ */ D.jsx("g", { opacity: 1 - c.progress, children: /* @__PURE__ */ D.jsx(Uo, { ...s, ev: r }) }),
    /* @__PURE__ */ D.jsx("g", { opacity: c.progress, children: /* @__PURE__ */ D.jsx(Uo, { ...s }) })
  ] });
}
function Uo({ doc: s, obj: l, ev: c, transform: r, session: o }) {
  const d = l.kind === "image" ? s.assets[c?.overrideAssetId ?? l.assetId] : void 0, m = av(
    d?.kind === "image" ? d.source.blobId : void 0
  ), { x: g, y: S } = r.position, { width: p, height: M } = r.size, v = g + p / 2, E = S + M / 2;
  let R = null;
  if (l.kind === "character") {
    const z = s.assets[l.assetId], w = c?.poseId ?? l.poseOverrideId ?? (z?.kind === "character" ? z.defaultPoseId : void 0), H = w ? s.poses[w] : void 0, Z = H ? s.artworks[H.artworkId] : z?.kind === "character" ? s.artworks[z.originalArtworkId] : void 0;
    Z && (R = /* @__PURE__ */ D.jsx(
      "svg",
      {
        "aria-label": H ? l.name + " · " + H.name : l.name,
        x: g,
        y: S,
        width: p,
        height: M,
        viewBox: \`0 0 \${Z.artboard.width} \${Z.artboard.height}\`,
        children: /* @__PURE__ */ D.jsx(Lo, { artwork: Z })
      }
    ));
  } else if (l.kind === "artwork") {
    const z = s.assets[c?.overrideAssetId ?? l.assetId], w = z?.kind === "artwork" ? s.artworks[z.artworkId] : void 0;
    w && (R = /* @__PURE__ */ D.jsx(
      "svg",
      {
        x: g,
        y: S,
        width: p,
        height: M,
        viewBox: \`0 0 \${w.artboard.width} \${w.artboard.height}\`,
        children: /* @__PURE__ */ D.jsx(Lo, { artwork: w })
      }
    ));
  } else if (l.kind === "shape") {
    const z = l.appearance.fills[0], w = c?.overrideColor ?? (z && z.enabled && z.paint.kind === "solid" ? z.paint.color : "none"), H = l.appearance.strokes[0], Z = H && H.enabled !== !1 && H.paint.kind === "solid" ? H.paint.color : "none", te = H && H.enabled !== !1 ? H.width : 0;
    if (l.geometry.kind === "ellipse")
      R = /* @__PURE__ */ D.jsx(
        "ellipse",
        {
          cx: v,
          cy: E,
          rx: p / 2,
          ry: M / 2,
          fill: w,
          stroke: Z,
          strokeWidth: te
        }
      );
    else if (l.geometry.kind === "rectangle")
      R = /* @__PURE__ */ D.jsx(
        "rect",
        {
          x: g,
          y: S,
          width: p,
          height: M,
          rx: l.geometry.radius,
          fill: w,
          stroke: Z,
          strokeWidth: te
        }
      );
    else if (l.geometry.kind === "star") {
      const L = [], de = l.geometry.points, Ze = Math.min(p, M) / 2, Ge = Ze * l.geometry.innerRatio;
      for (let ne = 0; ne < de * 2; ne++) {
        const re = ne % 2 === 0 ? Ze : Ge, Le = Math.PI / de * ne - Math.PI / 2;
        L.push(\`\${v + Math.cos(Le) * re},\${E + Math.sin(Le) * re}\`);
      }
      R = /* @__PURE__ */ D.jsx(
        "polygon",
        {
          points: L.join(" "),
          fill: w,
          stroke: Z,
          strokeWidth: te
        }
      );
    } else if (l.geometry.kind === "polygon") {
      const L = l.geometry.points.map((de) => \`\${g + de.x},\${S + de.y}\`).join(" ");
      R = /* @__PURE__ */ D.jsx("polygon", { points: L, fill: w, stroke: Z, strokeWidth: te });
    }
  } else if (l.kind === "text") {
    const z = c?.overrideColor ?? (l.appearance.fills[0]?.paint.kind === "solid" ? l.appearance.fills[0].paint.color : "#1E293B"), w = c?.overrideText ?? l.text;
    R = /* @__PURE__ */ D.jsx(
      "text",
      {
        x: l.style.align === "left" ? g : l.style.align === "right" ? g + p : v,
        y: E,
        textAnchor: l.style.align === "left" ? "start" : l.style.align === "right" ? "end" : "middle",
        dominantBaseline: "central",
        fontFamily: l.style.fontFamily,
        fontSize: l.style.fontSize,
        fontWeight: l.style.fontWeight,
        fontStyle: l.style.italic ? "italic" : "normal",
        textDecoration: l.style.underline ? "underline" : void 0,
        letterSpacing: l.style.letterSpacing || void 0,
        fill: z,
        children: w.split(\`
\`).map((H, Z, te) => /* @__PURE__ */ D.jsx(
          "tspan",
          {
            x: l.style.align === "left" ? g : l.style.align === "right" ? g + p : v,
            dy: Z ? l.style.fontSize * l.style.lineHeight : -(te.length - 1) * l.style.fontSize * l.style.lineHeight / 2,
            children: H || " "
          },
          Z
        ))
      }
    );
  } else if (l.kind === "dataDisplay") {
    const z = l.appearance.fills[0]?.paint.kind === "solid" ? l.appearance.fills[0].paint.color : "#312E81", w = o ? tu(l.binding, s, o) : void 0, H = l.binding.kind === "variable" ? s.variables[l.binding.variableId]?.initial : void 0, Z = y1(
      w?.ok ? w.value : H,
      l.format.prefix,
      l.format.suffix
    );
    R = /* @__PURE__ */ D.jsx(
      "text",
      {
        x: l.style.align === "right" ? g + p : l.style.align === "left" ? g : v,
        y: E,
        textAnchor: l.style.align === "right" ? "end" : l.style.align === "left" ? "start" : "middle",
        dominantBaseline: "central",
        fontFamily: l.style.fontFamily,
        fontSize: l.style.fontSize,
        fontWeight: l.style.fontWeight,
        fontStyle: l.style.italic ? "italic" : "normal",
        textDecoration: l.style.underline ? "underline" : void 0,
        letterSpacing: l.style.letterSpacing || void 0,
        fill: z,
        children: Z
      }
    );
  } else l.kind === "image" && m && (R = /* @__PURE__ */ D.jsx(
    "image",
    {
      href: m,
      x: g,
      y: S,
      width: p,
      height: M,
      preserveAspectRatio: l.fit === "stretch" ? "none" : l.fit === "fill" ? "xMidYMid slice" : "xMidYMid meet"
    }
  ));
  return R;
}
function w1({ activity: s, run: l, submit: c, paused: r }) {
  const o = Me.useRef(null), d = Me.useRef(null), [m, g] = Me.useState(""), S = () => {
    d.current && clearTimeout(d.current);
    const E = o.current;
    E && (o.current = null, E.onresult = null, E.onerror = null, E.onend = null, E.abort());
  };
  if (Me.useEffect(() => (r && S(), S), [r, l.attemptId]), s.config.grading === "pronunciation") return /* @__PURE__ */ D.jsx("div", { className: "cs-activity-hud", role: "status", children: "This lesson requires a pronunciation assessment provider." });
  const p = (E) => {
    S(), c({ kind: "voicePhase", phase: "failed", errorReason: E });
  }, M = (E) => {
    E.trim() && (S(), c({ kind: "voicePhase", phase: "finished", transcript: E }), c({ kind: "submit" }));
  }, v = () => {
    if (o.current) {
      S(), c({ kind: "voicePhase", phase: "ready" });
      return;
    }
    const E = window, R = E.SpeechRecognition ?? E.webkitSpeechRecognition;
    if (!R) {
      p("Speech recognition is unavailable in this browser.");
      return;
    }
    const z = new R();
    o.current = z, z.lang = s.config.language, z.interimResults = !1, z.onresult = (w) => {
      if (o.current !== z) return;
      const H = Array.from(w.results).find((Z) => Z.isFinal);
      H?.[0].transcript.trim() && M(H[0].transcript);
    }, z.onerror = () => p("Could not recognize speech. Try again."), z.onend = () => p("No final transcript received.");
    try {
      z.start(), c({ kind: "voicePhase", phase: "listening" }), d.current = setTimeout(() => p("Listening timed out."), Math.max(1, Math.min(s.config.recordingLimitMs, s.config.recognitionTimeoutMs)));
    } catch {
      p("Microphone access is unavailable.");
    }
  };
  return /* @__PURE__ */ D.jsxs("div", { className: "cs-activity-hud", children: [
    /* @__PURE__ */ D.jsxs("button", { className: "cs-btn cs-btn--primary", disabled: r, onClick: v, children: [
      /* @__PURE__ */ D.jsx(s1, { size: 15 }),
      o.current ? "Stop listening" : "Speak answer"
    ] }),
    l.errorReason && /* @__PURE__ */ D.jsx("span", { role: "status", children: l.errorReason }),
    s.config.textFallback && /* @__PURE__ */ D.jsxs("form", { onSubmit: (E) => {
      E.preventDefault(), M(m);
    }, children: [
      /* @__PURE__ */ D.jsx("input", { "aria-label": "Typed answer", className: "cs-activity-hud__input", value: m, onChange: (E) => g(E.target.value) }),
      /* @__PURE__ */ D.jsx("button", { className: "cs-btn", disabled: r || !m.trim(), children: "Submit" })
    ] })
  ] });
}
const q1 = ({
  project: s,
  mode: l,
  startSceneId: c,
  testActivityId: r,
  onlyScene: o,
  showDiagnosticsToggle: d = !1
}) => {
  const m = Me.useMemo(
    () => new j1(s, { mode: l, startSceneId: c, testActivityId: r, onlyScene: o }),
    [s, l, c, r, o]
  ), [, g] = Me.useState(0), [S, p] = Me.useState(!1), [M, v] = Me.useState(null), [E, R] = Me.useState(null), [z, w] = Me.useState("#EF4444"), [H, Z] = Me.useState(!1), te = Me.useRef(0);
  Me.useEffect(() => {
    let O = performance.now();
    const q = (K) => {
      const ge = Math.min(100, K - O);
      O = K, m.step(ge), g((he) => he + 1), te.current = requestAnimationFrame(q);
    };
    return te.current = requestAnimationFrame(q), () => cancelAnimationFrame(te.current);
  }, [m]);
  const L = m.session, de = s.scenes[L.sceneId], Ze = Me.useMemo(() => lv(s, L.sceneId), [s, L.sceneId]), Ge = m.evaluateVisuals(), ne = s.settings.canvas.width, re = s.settings.canvas.height, Le = m.activeInputActivityId, Q = Le ? s.activities[Le] : void 0, ce = Le ? L.activities[Le] : void 0, it = de?.background.kind === "asset" ? s.assets[de.background.assetId] : void 0, Qe = it?.kind === "artwork" ? s.artworks[it.artworkId] : void 0, ye = (Ze?.visualItems ?? []).map((O) => s.objects[O.objectId]).filter((O) => !!O), Ce = (O) => {
    const q = Ge[O.id];
    if (!q || !q.visible) return null;
    const K = ce?.kind === "puzzle" ? ce.placements.find((Ke) => Ke.objectId === O.id) : void 0, ge = ce?.kind === "dragDrop" ? ce.placements.find((Ke) => Ke.sourceId === O.id) : void 0, he = ge && Ge[ge.targetId]?.transform, Ye = K ? { ...q.transform, position: K.position, rotationDeg: K.rotationDeg } : he ? { ...q.transform, position: { x: he.position.x + (he.size.width - q.transform.size.width) / 2, y: he.position.y + (he.size.height - q.transform.size.height) / 2 } } : q.transform, Et = Q?.kind === "coloring" && Q.config.regions.find((Ke) => Ke.objectId === O.id), gn = Et && ce?.kind === "coloring" ? ce.regionColors[Et.id] : void 0, _ = () => {
      Et && Q ? m.submitActivityInput(Q.id, { kind: "colorRegion", regionId: Et.id, color: z }) : m.tapObject(O.id);
    }, { x: I, y: W } = Ye.position, { width: P, height: Ae } = Ye.size, _e = I + P / 2, Ee = W + Ae / 2, $ = Ye.rotationDeg + q.offsetRotationDeg, ie = (Ye.flipX ? -1 : 1) * (Ye.scale?.x ?? 1) * q.squashX, un = (Ye.flipY ? -1 : 1) * (Ye.scale?.y ?? 1) * q.squashY, Wi = \`translate(\${q.offsetX} \${q.offsetY}) rotate(\${$} \${_e} \${Ee}) translate(\${_e} \${Ee}) scale(\${ie} \${un}) translate(\${-_e} \${-Ee})\`;
    return /* @__PURE__ */ D.jsxs(
      "g",
      {
        transform: Wi,
        opacity: q.opacity,
        className: "cs-player-obj",
        role: "button",
        "aria-label": O.name,
        tabIndex: 0,
        onKeyDown: (Ke) => {
          (Ke.key === "Enter" || Ke.key === " ") && (Ke.preventDefault(), _());
        },
        onPointerDown: (Ke) => {
          if (!K || K.locked || !Q) return;
          const Fe = Ke.currentTarget.ownerSVGElement?.getScreenCTM();
          if (!Fe) return;
          const De = new DOMPoint(Ke.clientX, Ke.clientY).matrixTransform(Fe.inverse()), yt = Ke.currentTarget;
          yt.setPointerCapture(Ke.pointerId);
          const $n = (Ma) => {
            const ka = new DOMPoint(Ma.clientX, Ma.clientY).matrixTransform(Fe.inverse());
            m.submitActivityInput(Q.id, { kind: "placePuzzlePiece", objectId: O.id, position: { x: K.position.x + ka.x - De.x, y: K.position.y + ka.y - De.y }, rotationDeg: K.rotationDeg }), yt.removeEventListener("pointercancel", cn);
          }, cn = () => yt.removeEventListener("pointerup", $n);
          yt.addEventListener("pointerup", $n, { once: !0 }), yt.addEventListener("pointercancel", cn, { once: !0 });
        },
        onClick: _,
        children: [
          /* @__PURE__ */ D.jsx(U1, { doc: s, obj: O, ev: gn ? { ...q, overrideColor: gn } : q, transform: Ye, session: L }),
          q.highlight && /* @__PURE__ */ D.jsx(Fp, { effect: q.highlight, transform: Ye })
        ]
      },
      O.id
    );
  };
  return /* @__PURE__ */ D.jsxs("div", { className: "cs-player", children: [
    Ze?.audioItems.map((O) => {
      const q = s.assets[O.clip.assetId], K = Ze.audioItems.some((ge) => ge.track.audio?.solo);
      return q?.kind === "audio" && /* @__PURE__ */ D.jsx(
        e1,
        {
          item: O,
          asset: q,
          sceneTime: L.sceneTimeMs,
          playing: L.status === "playing" && (!K || !!O.track.audio?.solo)
        },
        O.clipId
      );
    }),
    /* @__PURE__ */ D.jsxs("div", { className: "cs-player__bar", children: [
      /* @__PURE__ */ D.jsxs("div", { className: "cs-player__controls", children: [
        /* @__PURE__ */ D.jsxs(
          "button",
          {
            type: "button",
            className: "cs-btn cs-btn--sm cs-btn--primary",
            onClick: () => L.status === "paused" ? m.resume() : m.pause(),
            children: [
              L.status === "paused" ? /* @__PURE__ */ D.jsx(f1, { size: 14 }) : /* @__PURE__ */ D.jsx(r1, { size: 14 }),
              /* @__PURE__ */ D.jsx("span", { children: L.status === "paused" ? "Resume" : "Pause" })
            ]
          }
        ),
        /* @__PURE__ */ D.jsxs("button", { type: "button", className: "cs-btn cs-btn--sm", onClick: () => m.restart(), children: [
          /* @__PURE__ */ D.jsx(Bg, { size: 14 }),
          /* @__PURE__ */ D.jsx("span", { children: "Restart" })
        ] }),
        /* @__PURE__ */ D.jsxs("span", { className: "cs-player__status", children: [
          de?.name ?? "Ended",
          " · ",
          L.status
        ] })
      ] }),
      /* @__PURE__ */ D.jsxs("div", { className: "cs-player__controls", children: [
        /* @__PURE__ */ D.jsxs("span", { className: "cs-player__time tabular-nums", children: [
          "Scene ",
          (L.sceneTimeMs / 1e3).toFixed(1),
          "s / ",
          ((Ze?.durationMs ?? 0) / 1e3).toFixed(1),
          "s"
        ] }),
        d && /* @__PURE__ */ D.jsxs(
          "button",
          {
            type: "button",
            className: \`cs-btn cs-btn--sm \${S ? "cs-btn--primary" : ""}\`,
            onClick: () => p((O) => !O),
            children: [
              /* @__PURE__ */ D.jsx(l1, { size: 14 }),
              /* @__PURE__ */ D.jsx("span", { children: "Trace" })
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ D.jsxs("div", { className: "cs-player__stage-wrap", children: [
      /* @__PURE__ */ D.jsxs("svg", { className: "cs-player__svg", viewBox: \`0 0 \${ne} \${re}\`, children: [
        de?.background.kind === "solid" ? /* @__PURE__ */ D.jsx("rect", { x: 0, y: 0, width: ne, height: re, fill: de.background.color }) : Qe ? /* @__PURE__ */ D.jsx("svg", { x: 0, y: 0, width: ne, height: re, viewBox: \`0 0 \${Qe.artboard.width} \${Qe.artboard.height}\`, preserveAspectRatio: "xMidYMid slice", children: /* @__PURE__ */ D.jsx(Lo, { artwork: Qe }) }) : /* @__PURE__ */ D.jsx("rect", { x: 0, y: 0, width: ne, height: re, fill: "#F8FAFC" }),
        ye.map((O) => Ce(O)),
        /* @__PURE__ */ D.jsx($p, { states: Ge, width: ne, height: re, included: ye.map((O) => O.id) }),
        Q?.kind === "drawingTracing" && ce?.kind === "drawingTracing" && s.objects[Q.config.regionObjectId] && /* @__PURE__ */ D.jsx(
          Wp,
          {
            activity: Q,
            run: ce,
            region: s.objects[Q.config.regionObjectId],
            submit: (O) => m.submitActivityInput(Q.id, { kind: "addStroke", stroke: O })
          },
          ce.attemptId
        )
      ] }),
      Q && ce && ce.status !== "completed" && /* @__PURE__ */ D.jsxs("div", { className: "cs-player__activity-overlay", children: [
        Q.feedbackBarrier === "manualContinue" && ce.status === "feedback" && /* @__PURE__ */ D.jsx(
          "button",
          {
            className: "cs-btn cs-btn--primary",
            disabled: L.feedbackTimeMs < (m.pendingBarrier?.requiredActionEndMs ?? 0),
            onClick: () => m.continueAfterFeedback(),
            children: "Continue"
          }
        ),
        Q.kind === "multipleChoice" && ce.kind === "multipleChoice" && /* @__PURE__ */ D.jsx("div", { className: "cs-activity-hud", children: ce.optionOrder.map((O) => {
          const q = Q.config.options.find((K) => K.id === O);
          return q && /* @__PURE__ */ D.jsx(
            "button",
            {
              className: "cs-btn",
              "aria-pressed": ce.selectedOptionIds.includes(O),
              onClick: () => m.submitActivityInput(Q.id, { kind: "selectOption", optionId: O }),
              children: s.objects[q.objectId]?.name
            },
            O
          );
        }) }),
        ce.kind === "counting" && /* @__PURE__ */ D.jsxs("output", { className: "cs-activity-hud", children: [
          "Count ",
          ce.count
        ] }),
        Q.kind === "puzzle" && ce.kind === "puzzle" && Q.config.allowRotation && /* @__PURE__ */ D.jsx("div", { className: "cs-activity-hud", children: ce.placements.map((O) => /* @__PURE__ */ D.jsxs(
          "button",
          {
            className: "cs-btn",
            disabled: O.locked,
            onClick: () => m.submitActivityInput(Q.id, { ...O, kind: "placePuzzlePiece", rotationDeg: (O.rotationDeg + 15) % 360 }),
            children: [
              "Rotate ",
              s.objects[O.objectId]?.name
            ]
          },
          O.objectId
        )) }),
        Q.submission.mode === "manual" && !["fillBlanks", "voiceAnswer", "arrangeOrder"].includes(Q.kind) && /* @__PURE__ */ D.jsx("button", { className: "cs-btn cs-btn--primary", onClick: () => m.submitActivityInput(Q.id, { kind: "submit" }), children: "Check answer" }),
        Q.kind === "fillBlanks" && ce.kind === "fillBlanks" && /* @__PURE__ */ D.jsxs("div", { className: "cs-activity-hud", children: [
          Q.config.blanks.map((O) => /* @__PURE__ */ D.jsx(
            "input",
            {
              type: "text",
              className: "cs-activity-hud__input",
              placeholder: O.placeholder || "Type answer…",
              value: ce.responses[O.id] ?? "",
              onCompositionStart: () => Z(!0),
              onCompositionEnd: (q) => {
                Z(!1), m.submitActivityInput(Q.id, {
                  kind: "setBlank",
                  blankId: O.id,
                  value: q.target.value
                });
              },
              onChange: (q) => m.submitActivityInput(Q.id, {
                kind: "setBlank",
                blankId: O.id,
                value: q.target.value
              }),
              onKeyDown: (q) => {
                q.key === "Enter" && !H && m.submitActivityInput(Q.id, { kind: "submit" });
              }
            },
            O.id
          )),
          /* @__PURE__ */ D.jsx(
            "button",
            {
              type: "button",
              className: "cs-btn cs-btn--primary",
              onClick: () => m.submitActivityInput(Q.id, { kind: "submit" }),
              children: "Check Answer"
            }
          )
        ] }),
        Q.kind === "arrangeOrder" && ce.kind === "arrangeOrder" && /* @__PURE__ */ D.jsxs("div", { className: "cs-activity-hud", children: [
          ce.currentOrder.map((O, q) => /* @__PURE__ */ D.jsxs(
            "button",
            {
              type: "button",
              className: "cs-btn",
              onClick: () => m.submitActivityInput(Q.id, {
                kind: "reorderItem",
                fromIndex: q,
                toIndex: (q + 1) % ce.currentOrder.length
              }),
              children: [
                s.objects[O]?.name ?? O,
                " ↻"
              ]
            },
            O
          )),
          /* @__PURE__ */ D.jsx(
            "button",
            {
              type: "button",
              className: "cs-btn cs-btn--primary",
              onClick: () => m.submitActivityInput(Q.id, { kind: "submit" }),
              children: "Submit Order"
            }
          )
        ] }),
        Q.kind === "dragDrop" && ce.kind === "dragDrop" && /* @__PURE__ */ D.jsxs("div", { className: "cs-activity-hud", children: [
          Q.config.draggableIds.map((O) => /* @__PURE__ */ D.jsxs(
            "button",
            {
              type: "button",
              className: \`cs-btn \${E === O ? "cs-btn--primary" : ""}\`,
              onClick: () => R(O),
              children: [
                "Pick: ",
                s.objects[O]?.name ?? O
              ]
            },
            O
          )),
          E && Q.config.targets.map((O) => /* @__PURE__ */ D.jsxs(
            "button",
            {
              type: "button",
              className: "cs-btn",
              onClick: () => {
                m.submitActivityInput(Q.id, {
                  kind: "placeDraggable",
                  draggableId: E,
                  targetId: O.objectId
                }), R(null);
              },
              children: [
                "Drop on ",
                s.objects[O.objectId]?.name ?? O.objectId
              ]
            },
            O.objectId
          ))
        ] }),
        Q.kind === "matchPairs" && ce.kind === "matchPairs" && /* @__PURE__ */ D.jsxs("div", { className: "cs-activity-hud", children: [
          Q.config.sourceIds.map((O) => /* @__PURE__ */ D.jsx(
            "button",
            {
              type: "button",
              className: \`cs-btn \${M === O ? "cs-btn--primary" : ""}\`,
              onClick: () => v(O),
              children: s.objects[O]?.name ?? O
            },
            O
          )),
          M && Q.config.targetIds.map((O) => /* @__PURE__ */ D.jsxs(
            "button",
            {
              type: "button",
              className: "cs-btn",
              onClick: () => {
                m.submitActivityInput(Q.id, {
                  kind: "connectPair",
                  sourceId: M,
                  targetId: O
                }), v(null);
              },
              children: [
                "→ ",
                s.objects[O]?.name ?? O
              ]
            },
            O
          ))
        ] }),
        Q.kind === "coloring" && ce.kind === "coloring" && /* @__PURE__ */ D.jsxs("div", { className: "cs-activity-hud", children: [
          Q.config.palette.map((O) => /* @__PURE__ */ D.jsx(
            "button",
            {
              type: "button",
              className: \`cs-btn \${z === O ? "cs-btn--primary" : ""}\`,
              onClick: () => w(O),
              children: O
            },
            O
          )),
          Q.config.regions.map((O) => /* @__PURE__ */ D.jsxs(
            "button",
            {
              type: "button",
              className: "cs-btn",
              onClick: () => m.submitActivityInput(Q.id, {
                kind: "colorRegion",
                regionId: O.id,
                color: z
              }),
              children: [
                "Fill ",
                O.id
              ]
            },
            O.id
          ))
        ] }),
        Q.kind === "voiceAnswer" && ce.kind === "voiceAnswer" && /* @__PURE__ */ D.jsx(
          w1,
          {
            activity: Q,
            run: ce,
            paused: L.status === "paused",
            submit: (O) => m.submitActivityInput(Q.id, O)
          },
          ce.attemptId
        ),
        Q.kind === "interactiveStory" && /* @__PURE__ */ D.jsx("div", { className: "cs-activity-hud", children: cv(Q, s, L, L.sceneId).map((O) => /* @__PURE__ */ D.jsx(
          "button",
          {
            type: "button",
            className: "cs-btn cs-btn--primary",
            onClick: () => m.submitActivityInput(Q.id, {
              kind: "chooseStory",
              choiceId: O.id
            }),
            children: s.objects[O.objectId]?.name ?? O.id
          },
          O.id
        )) })
      ] }),
      L.status === "ended" && /* @__PURE__ */ D.jsxs("div", { className: "cs-player__ended", children: [
        /* @__PURE__ */ D.jsx("h3", { children: "Lesson Complete" }),
        /* @__PURE__ */ D.jsxs("button", { type: "button", className: "cs-btn cs-btn--primary", onClick: () => m.restart(), children: [
          /* @__PURE__ */ D.jsx(Bg, { size: 15 }),
          /* @__PURE__ */ D.jsx("span", { children: "Play Again" })
        ] })
      ] })
    ] }),
    S && /* @__PURE__ */ D.jsx("div", { className: "cs-player__debug", children: /* @__PURE__ */ D.jsxs("div", { className: "cs-player__debug-cols", children: [
      /* @__PURE__ */ D.jsxs("div", { children: [
        /* @__PURE__ */ D.jsx("strong", { children: "Variables:" }),
        " ",
        Object.entries(L.variables).map(([O, q]) => \`\${s.variables[O]?.name ?? O}=\${String(q)}\`).join(", ") || "none"
      ] }),
      /* @__PURE__ */ D.jsxs("div", { children: [
        /* @__PURE__ */ D.jsxs("strong", { children: [
          "Events (",
          m.debugTrace.length,
          "):"
        ] }),
        " ",
        m.debugTrace.slice(-5).map((O) => O.summary).join(" → ")
      ] })
    ] }) })
  ] });
};
async function I1() {
  const s = gp.createRoot(document.getElementById("root"));
  try {
    const l = await fetch("./lesson.json");
    if (!l.ok) throw new Error("Could not load lesson.json.");
    const c = Kp(await l.json());
    if (!c.ok || !c.document) throw new Error("The lesson is invalid.");
    const r = c.document;
    document.title = r.name, document.documentElement.lang = r.settings.language, s.render(/* @__PURE__ */ D.jsx(q1, { project: r, mode: "player" }));
  } catch (l) {
    s.render(/* @__PURE__ */ D.jsx("p", { role: "alert", children: l instanceof Error ? l.message : "Could not open lesson." }));
  }
}
I1();
`,e=`.cs-player{display:flex;flex-direction:column;inline-size:100%;block-size:100%;background:var(--cs-bg-workspace)}.cs-player__bar{display:flex;align-items:center;justify-content:space-between;padding:var(--cs-space-2) var(--cs-space-4);background:var(--cs-bg-panel);border-block-end:1px solid var(--cs-border)}.cs-player__controls{display:flex;align-items:center;gap:var(--cs-space-2)}.cs-player__status{font-size:var(--cs-text-control);color:var(--cs-text-secondary)}.cs-player__time{font-size:var(--cs-text-control);color:var(--cs-accent-strong)}.cs-player__stage-wrap{flex:1;position:relative;display:flex;align-items:center;justify-content:center;padding:var(--cs-space-4);background:var(--cs-bg-canvas);overflow:hidden}.cs-player__svg{max-inline-size:100%;max-block-size:100%;aspect-ratio:16/9;border:1px solid var(--cs-border-strong);border-radius:var(--cs-radius-md);box-shadow:0 12px 36px #00000080}.cs-player__activity-overlay{position:absolute;inset-block-end:var(--cs-space-5);inset-inline:0;display:flex;justify-content:center;pointer-events:none}.cs-player__ended{position:absolute;padding:var(--cs-space-5);background:var(--cs-bg-panel);border:1px solid var(--cs-border-strong);border-radius:var(--cs-radius-lg);box-shadow:var(--cs-shadow-dialog);display:flex;flex-direction:column;align-items:center;gap:var(--cs-space-3)}.cs-player__ended h3{margin:0}.cs-player__debug{padding:var(--cs-space-2) var(--cs-space-4);background:var(--cs-bg-elevated);border-block-start:1px solid var(--cs-border);font-size:var(--cs-text-meta);color:var(--cs-text-secondary)}.cs-player__debug-cols{display:flex;flex-direction:column;gap:4px}.cs-player-obj{cursor:pointer}.cs-activity-hud{pointer-events:auto;display:flex;flex-wrap:wrap;align-items:center;gap:var(--cs-space-2);padding:var(--cs-space-2) var(--cs-space-3);background:var(--cs-bg-panel);border:1px solid var(--cs-accent);border-radius:var(--cs-radius-lg);box-shadow:var(--cs-shadow-popover)}.cs-activity-hud__input{block-size:36px;padding-inline:var(--cs-space-3);background:var(--cs-bg-input);border:1px solid var(--cs-border);border-radius:var(--cs-radius-md);color:var(--cs-text);font-size:15px}.cs-player__drawing-area,.cs-player-obj{touch-action:none}.cs-player__drawing-area{cursor:crosshair}.cs-activity-hud button[aria-pressed=true]{outline:2px solid var(--cs-accent)}:root{--cs-bg-workspace: #14141C;--cs-bg-canvas: #101017;--cs-bg-panel: #1C1C26;--cs-bg-elevated: #242430;--cs-bg-input: #181820;--cs-bg-hover: #2C2C3A;--cs-bg-selected: #3D3459;--cs-border: #343440;--cs-border-strong: #505063;--cs-accent: #8B7CF6;--cs-accent-hover: #A192FF;--cs-accent-strong: #B6A5FF;--cs-on-accent: #14141C;--cs-text: #F2F2F5;--cs-text-secondary: #9B9BAA;--cs-text-muted: #6F6F80;--cs-focus: #B6A5FF;--cs-success: #56B89D;--cs-warning: #E5B65D;--cs-danger: #E57373;--cs-info: #91B7F8;--cs-clip-visual: #51447C;--cs-clip-interactive: #66532E;--cs-clip-audio: #305B54;--cs-clip-label: #F2F2F5;--cs-playhead: #B6A5FF;color-scheme:dark}:root{--cs-space-1: 4px;--cs-space-2: 8px;--cs-space-3: 12px;--cs-space-4: 16px;--cs-space-5: 24px;--cs-space-6: 32px;--cs-radius-sm: 4px;--cs-radius-md: 6px;--cs-radius-lg: 8px;--cs-shadow-popover: 0 8px 24px rgba(0, 0, 0, .45);--cs-shadow-dialog: 0 16px 40px rgba(0, 0, 0, .55);--cs-transition-fast: .12s cubic-bezier(.2, 0, 0, 1);--cs-transition-panel: .18s cubic-bezier(.2, 0, 0, 1)}:root{--cs-font-sans: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans Tamil", "Kohinoor Tamil", system-ui, sans-serif;--cs-font-mono: ui-monospace, "SFMono-Regular", Menlo, Monaco, Consolas, monospace;--cs-text-project-title: 15px;--cs-text-panel-heading: 14px;--cs-text-section-heading: 13px;--cs-text-label: 13px;--cs-text-control: 12px;--cs-text-meta: 11px;--cs-text-dialog-title: 18px}:root{--cs-topbar-height: 52px;--cs-rail-width: 52px;--cs-design-rail-width: 48px;--cs-toolbar-height: 40px;--cs-panel-width: 320px;--cs-panel-min-width: 280px;--cs-panel-max-width: 420px;--cs-timeline-height: 260px;--cs-track-height: 36px;--cs-control-height: 32px;--cs-control-height-sm: 28px;--cs-control-height-lg: 36px}*,*:before,*:after{box-sizing:border-box}html,body,#root{margin:0;padding:0;inline-size:100%;block-size:100%;background-color:var(--cs-bg-workspace);color:var(--cs-text);font-family:var(--cs-font-sans);font-size:var(--cs-text-label);line-height:1.4;-webkit-font-smoothing:antialiased;overflow:hidden}button,input,select,textarea{font-family:inherit;color:inherit}button{cursor:pointer}.tabular-nums{font-variant-numeric:tabular-nums}@media(prefers-reduced-motion:reduce){:root{--cs-transition-fast: 0ms;--cs-transition-panel: 0ms}}:focus-visible{outline:2px solid var(--cs-focus);outline-offset:2px}.cs-sr-only{position:absolute;inline-size:1px;block-size:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}.cs-btn{display:inline-flex;align-items:center;justify-content:center;gap:var(--cs-space-1);block-size:var(--cs-control-height);padding-inline:var(--cs-space-3);border-radius:var(--cs-radius-md);border:1px solid var(--cs-border);background:var(--cs-bg-elevated);color:var(--cs-text);font-size:var(--cs-text-control);font-weight:500;white-space:nowrap}.cs-btn:hover:not(:disabled){background:var(--cs-bg-hover)}.cs-btn:disabled{opacity:.45;cursor:not-allowed}.cs-btn--sm{block-size:var(--cs-control-height-sm);padding-inline:var(--cs-space-2)}.cs-btn--primary{background:var(--cs-accent);border-color:var(--cs-accent);color:var(--cs-on-accent);font-weight:600}.cs-btn--primary:hover:not(:disabled){background:var(--cs-accent-hover)}.cs-btn--danger{border-color:var(--cs-danger);color:var(--cs-danger)}.cs-tool-btn{display:inline-flex;align-items:center;justify-content:center;inline-size:28px;block-size:28px;border:1px solid transparent;border-radius:var(--cs-radius-sm);background:transparent;color:var(--cs-text-secondary)}.cs-tool-btn:hover{background:var(--cs-bg-hover);color:var(--cs-text)}.cs-tool-btn--active{background:var(--cs-bg-selected);border-color:var(--cs-accent);color:var(--cs-accent-strong)}.cs-tool-btn--danger:hover{color:var(--cs-danger)}.cs-route-loading{display:grid;place-items:center;min-height:48px;color:var(--cs-text-secondary)}.cs-modal-backdrop{position:fixed;inset:0;z-index:1000;display:flex;align-items:center;justify-content:center;background:#0a0a10b8;padding:var(--cs-space-4)}.cs-modal{display:flex;flex-direction:column;max-block-size:90vh;background:var(--cs-bg-panel);border:1px solid var(--cs-border-strong);border-radius:var(--cs-radius-lg);box-shadow:var(--cs-shadow-dialog);overflow:hidden}.cs-modal--sm{inline-size:min(420px,100%)}.cs-modal--md{inline-size:min(640px,100%)}.cs-modal--lg{inline-size:min(960px,100%)}.cs-modal--xl{inline-size:min(1200px,100%);block-size:min(820px,90vh)}.cs-modal__header{display:flex;align-items:center;justify-content:space-between;padding:var(--cs-space-3) var(--cs-space-4);border-block-end:1px solid var(--cs-border)}.cs-modal__title{margin:0;font-size:var(--cs-text-dialog-title);font-weight:600;color:var(--cs-text)}.cs-modal__close{display:inline-flex;align-items:center;justify-content:center;inline-size:28px;block-size:28px;border:none;border-radius:var(--cs-radius-sm);background:transparent;color:var(--cs-text-secondary)}.cs-modal__close:hover{background:var(--cs-bg-hover);color:var(--cs-text)}.cs-modal__body{flex:1;overflow:auto;padding:var(--cs-space-4)}.cs-modal__footer{display:flex;align-items:center;justify-content:flex-end;gap:var(--cs-space-2);padding:var(--cs-space-3) var(--cs-space-4);border-block-start:1px solid var(--cs-border)}
`;export{n as javascript,e as stylesheet};
