const n=`var Vb = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function zy(r) {
  return r && r.__esModule && Object.prototype.hasOwnProperty.call(r, "default") ? r.default : r;
}
var Ih = { exports: {} }, mo = {};
var Rg;
function Kb() {
  if (Rg) return mo;
  Rg = 1;
  var r = /* @__PURE__ */ Symbol.for("react.transitional.element"), a = /* @__PURE__ */ Symbol.for("react.fragment");
  function s(u, d, m) {
    var v = null;
    if (m !== void 0 && (v = "" + m), d.key !== void 0 && (v = "" + d.key), "key" in d) {
      m = {};
      for (var y in d)
        y !== "key" && (m[y] = d[y]);
    } else m = d;
    return d = m.ref, {
      $$typeof: r,
      type: u,
      key: v,
      ref: d !== void 0 ? d : null,
      props: m
    };
  }
  return mo.Fragment = a, mo.jsx = s, mo.jsxs = s, mo;
}
var Dg;
function Gb() {
  return Dg || (Dg = 1, Ih.exports = Kb()), Ih.exports;
}
var K = Gb(), Rh = { exports: {} }, po = {}, Dh = { exports: {} }, Nh = {};
var Ng;
function Xb() {
  return Ng || (Ng = 1, (function(r) {
    function a(ve, Ie) {
      var pe = ve.length;
      ve.push(Ie);
      e: for (; 0 < pe; ) {
        var X = pe - 1 >>> 1, ge = ve[X];
        if (0 < d(ge, Ie))
          ve[X] = Ie, ve[pe] = ge, pe = X;
        else break e;
      }
    }
    function s(ve) {
      return ve.length === 0 ? null : ve[0];
    }
    function u(ve) {
      if (ve.length === 0) return null;
      var Ie = ve[0], pe = ve.pop();
      if (pe !== Ie) {
        ve[0] = pe;
        e: for (var X = 0, ge = ve.length, Fe = ge >>> 1; X < Fe; ) {
          var rn = 2 * (X + 1) - 1, Ut = ve[rn], z = rn + 1, fe = ve[z];
          if (0 > d(Ut, pe))
            z < ge && 0 > d(fe, Ut) ? (ve[X] = fe, ve[z] = pe, X = z) : (ve[X] = Ut, ve[rn] = pe, X = rn);
          else if (z < ge && 0 > d(fe, pe))
            ve[X] = fe, ve[z] = pe, X = z;
          else break e;
        }
      }
      return Ie;
    }
    function d(ve, Ie) {
      var pe = ve.sortIndex - Ie.sortIndex;
      return pe !== 0 ? pe : ve.id - Ie.id;
    }
    if (r.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var m = performance;
      r.unstable_now = function() {
        return m.now();
      };
    } else {
      var v = Date, y = v.now();
      r.unstable_now = function() {
        return v.now() - y;
      };
    }
    var x = [], A = [], I = 1, _ = null, C = 3, D = !1, w = !1, L = !1, re = !1, he = typeof setTimeout == "function" ? setTimeout : null, ce = typeof clearTimeout == "function" ? clearTimeout : null, $ = typeof setImmediate < "u" ? setImmediate : null;
    function me(ve) {
      for (var Ie = s(A); Ie !== null; ) {
        if (Ie.callback === null) u(A);
        else if (Ie.startTime <= ve)
          u(A), Ie.sortIndex = Ie.expirationTime, a(x, Ie);
        else break;
        Ie = s(A);
      }
    }
    function ke(ve) {
      if (L = !1, me(ve), !w)
        if (s(x) !== null)
          w = !0, Be || (Be = !0, Re());
        else {
          var Ie = s(A);
          Ie !== null && Tt(ke, Ie.startTime - ve);
        }
    }
    var Be = !1, Te = -1, ye = 5, Ue = -1;
    function $e() {
      return re ? !0 : !(r.unstable_now() - Ue < ye);
    }
    function Me() {
      if (re = !1, Be) {
        var ve = r.unstable_now();
        Ue = ve;
        var Ie = !0;
        try {
          e: {
            w = !1, L && (L = !1, ce(Te), Te = -1), D = !0;
            var pe = C;
            try {
              t: {
                for (me(ve), _ = s(x); _ !== null && !(_.expirationTime > ve && $e()); ) {
                  var X = _.callback;
                  if (typeof X == "function") {
                    _.callback = null, C = _.priorityLevel;
                    var ge = X(
                      _.expirationTime <= ve
                    );
                    if (ve = r.unstable_now(), typeof ge == "function") {
                      _.callback = ge, me(ve), Ie = !0;
                      break t;
                    }
                    _ === s(x) && u(x), me(ve);
                  } else u(x);
                  _ = s(x);
                }
                if (_ !== null) Ie = !0;
                else {
                  var Fe = s(A);
                  Fe !== null && Tt(
                    ke,
                    Fe.startTime - ve
                  ), Ie = !1;
                }
              }
              break e;
            } finally {
              _ = null, C = pe, D = !1;
            }
            Ie = void 0;
          }
        } finally {
          Ie ? Re() : Be = !1;
        }
      }
    }
    var Re;
    if (typeof $ == "function")
      Re = function() {
        $(Me);
      };
    else if (typeof MessageChannel < "u") {
      var ut = new MessageChannel(), Rt = ut.port2;
      ut.port1.onmessage = Me, Re = function() {
        Rt.postMessage(null);
      };
    } else
      Re = function() {
        he(Me, 0);
      };
    function Tt(ve, Ie) {
      Te = he(function() {
        ve(r.unstable_now());
      }, Ie);
    }
    r.unstable_IdlePriority = 5, r.unstable_ImmediatePriority = 1, r.unstable_LowPriority = 4, r.unstable_NormalPriority = 3, r.unstable_Profiling = null, r.unstable_UserBlockingPriority = 2, r.unstable_cancelCallback = function(ve) {
      ve.callback = null;
    }, r.unstable_forceFrameRate = function(ve) {
      0 > ve || 125 < ve ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : ye = 0 < ve ? Math.floor(1e3 / ve) : 5;
    }, r.unstable_getCurrentPriorityLevel = function() {
      return C;
    }, r.unstable_next = function(ve) {
      switch (C) {
        case 1:
        case 2:
        case 3:
          var Ie = 3;
          break;
        default:
          Ie = C;
      }
      var pe = C;
      C = Ie;
      try {
        return ve();
      } finally {
        C = pe;
      }
    }, r.unstable_requestPaint = function() {
      re = !0;
    }, r.unstable_runWithPriority = function(ve, Ie) {
      switch (ve) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          ve = 3;
      }
      var pe = C;
      C = ve;
      try {
        return Ie();
      } finally {
        C = pe;
      }
    }, r.unstable_scheduleCallback = function(ve, Ie, pe) {
      var X = r.unstable_now();
      switch (typeof pe == "object" && pe !== null ? (pe = pe.delay, pe = typeof pe == "number" && 0 < pe ? X + pe : X) : pe = X, ve) {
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
      return ge = pe + ge, ve = {
        id: I++,
        callback: Ie,
        priorityLevel: ve,
        startTime: pe,
        expirationTime: ge,
        sortIndex: -1
      }, pe > X ? (ve.sortIndex = pe, a(A, ve), s(x) === null && ve === s(A) && (L ? (ce(Te), Te = -1) : L = !0, Tt(ke, pe - X))) : (ve.sortIndex = ge, a(x, ve), w || D || (w = !0, Be || (Be = !0, Re()))), ve;
    }, r.unstable_shouldYield = $e, r.unstable_wrapCallback = function(ve) {
      var Ie = C;
      return function() {
        var pe = C;
        C = Ie;
        try {
          return ve.apply(this, arguments);
        } finally {
          C = pe;
        }
      };
    };
  })(Nh)), Nh;
}
var zg;
function Zb() {
  return zg || (zg = 1, Dh.exports = Xb()), Dh.exports;
}
var zh = { exports: {} }, dt = {};
var jg;
function Qb() {
  if (jg) return dt;
  jg = 1;
  var r = /* @__PURE__ */ Symbol.for("react.transitional.element"), a = /* @__PURE__ */ Symbol.for("react.portal"), s = /* @__PURE__ */ Symbol.for("react.fragment"), u = /* @__PURE__ */ Symbol.for("react.strict_mode"), d = /* @__PURE__ */ Symbol.for("react.profiler"), m = /* @__PURE__ */ Symbol.for("react.consumer"), v = /* @__PURE__ */ Symbol.for("react.context"), y = /* @__PURE__ */ Symbol.for("react.forward_ref"), x = /* @__PURE__ */ Symbol.for("react.suspense"), A = /* @__PURE__ */ Symbol.for("react.memo"), I = /* @__PURE__ */ Symbol.for("react.lazy"), _ = /* @__PURE__ */ Symbol.for("react.activity"), C = /* @__PURE__ */ Symbol.for("react.view_transition"), D = Symbol.iterator;
  function w(z) {
    return z === null || typeof z != "object" ? null : (z = D && z[D] || z["@@iterator"], typeof z == "function" ? z : null);
  }
  var L = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, re = Object.assign, he = {};
  function ce(z, fe, Ke) {
    this.props = z, this.context = fe, this.refs = he, this.updater = Ke || L;
  }
  ce.prototype.isReactComponent = {}, ce.prototype.setState = function(z, fe) {
    if (typeof z != "object" && typeof z != "function" && z != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, z, fe, "setState");
  }, ce.prototype.forceUpdate = function(z) {
    this.updater.enqueueForceUpdate(this, z, "forceUpdate");
  };
  function $() {
  }
  $.prototype = ce.prototype;
  function me(z, fe, Ke) {
    this.props = z, this.context = fe, this.refs = he, this.updater = Ke || L;
  }
  var ke = me.prototype = new $();
  ke.constructor = me, re(ke, ce.prototype), ke.isPureReactComponent = !0;
  var Be = Array.isArray;
  function Te() {
  }
  var ye = { H: null, A: null, T: null, S: null }, Ue = Object.prototype.hasOwnProperty;
  function $e(z, fe, Ke) {
    var Le = Ke.ref;
    return {
      $$typeof: r,
      type: z,
      key: fe,
      ref: Le !== void 0 ? Le : null,
      props: Ke
    };
  }
  function Me(z, fe) {
    return $e(z.type, fe, z.props);
  }
  function Re(z) {
    return typeof z == "object" && z !== null && z.$$typeof === r;
  }
  function ut(z) {
    var fe = { "=": "=0", ":": "=2" };
    return "$" + z.replace(/[=:]/g, function(Ke) {
      return fe[Ke];
    });
  }
  var Rt = /\\/+/g;
  function Tt(z, fe) {
    return typeof z == "object" && z !== null && z.key != null ? ut("" + z.key) : fe.toString(36);
  }
  function ve(z) {
    switch (z.status) {
      case "fulfilled":
        return z.value;
      case "rejected":
        throw z.reason;
      default:
        switch (typeof z.status == "string" ? z.then(Te, Te) : (z.status = "pending", z.then(
          function(fe) {
            z.status === "pending" && (z.status = "fulfilled", z.value = fe);
          },
          function(fe) {
            z.status === "pending" && (z.status = "rejected", z.reason = fe);
          }
        )), z.status) {
          case "fulfilled":
            return z.value;
          case "rejected":
            throw z.reason;
        }
    }
    throw z;
  }
  function Ie(z, fe, Ke, Le, pt) {
    var Je = typeof z;
    (Je === "undefined" || Je === "boolean") && (z = null);
    var _t = !1;
    if (z === null) _t = !0;
    else
      switch (Je) {
        case "bigint":
        case "string":
        case "number":
          _t = !0;
          break;
        case "object":
          switch (z.$$typeof) {
            case r:
            case a:
              _t = !0;
              break;
            case I:
              return _t = z._init, Ie(
                _t(z._payload),
                fe,
                Ke,
                Le,
                pt
              );
          }
      }
    if (_t)
      return pt = pt(z), _t = Le === "" ? "." + Tt(z, 0) : Le, Be(pt) ? (Ke = "", _t != null && (Ke = _t.replace(Rt, "$&/") + "/"), Ie(pt, fe, Ke, "", function(cn) {
        return cn;
      })) : pt != null && (Re(pt) && (pt = Me(
        pt,
        Ke + (pt.key == null || z && z.key === pt.key ? "" : ("" + pt.key).replace(
          Rt,
          "$&/"
        ) + "/") + _t
      )), fe.push(pt)), 1;
    _t = 0;
    var Ye = Le === "" ? "." : Le + ":";
    if (Be(z))
      for (var it = 0; it < z.length; it++)
        Le = z[it], Je = Ye + Tt(Le, it), _t += Ie(
          Le,
          fe,
          Ke,
          Je,
          pt
        );
    else if (it = w(z), typeof it == "function")
      for (z = it.call(z), it = 0; !(Le = z.next()).done; )
        Le = Le.value, Je = Ye + Tt(Le, it++), _t += Ie(
          Le,
          fe,
          Ke,
          Je,
          pt
        );
    else if (Je === "object") {
      if (typeof z.then == "function")
        return Ie(
          ve(z),
          fe,
          Ke,
          Le,
          pt
        );
      throw fe = String(z), Error(
        "Objects are not valid as a React child (found: " + (fe === "[object Object]" ? "object with keys {" + Object.keys(z).join(", ") + "}" : fe) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return _t;
  }
  function pe(z, fe, Ke) {
    if (z == null) return z;
    var Le = [], pt = 0;
    return Ie(z, Le, "", "", function(Je) {
      return fe.call(Ke, Je, pt++);
    }), Le;
  }
  function X(z) {
    if (z._status === -1) {
      var fe = z._result, Ke = fe();
      Ke.then(
        function(Le) {
          (z._status === 0 || z._status === -1) && (z._status = 1, z._result = Le, Ke.status === void 0 && (Ke.status = "fulfilled", Ke.value = Le));
        },
        function(Le) {
          (z._status === 0 || z._status === -1) && (z._status = 2, z._result = Le, Ke.status === void 0 && (Ke.status = "rejected", Ke.reason = Le));
        }
      ), z._status === -1 && (z._status = 0, z._result = Ke);
    }
    if (z._status === 1) return z._result.default;
    throw z._result;
  }
  var ge = typeof reportError == "function" ? reportError : function(z) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var fe = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof z == "object" && z !== null && typeof z.message == "string" ? String(z.message) : String(z),
        error: z
      });
      if (!window.dispatchEvent(fe)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", z);
      return;
    }
    console.error(z);
  };
  function Fe(z) {
    var fe = ye.T, Ke = {};
    Ke.types = fe !== null ? fe.types : null, ye.T = Ke;
    try {
      var Le = z(), pt = ye.S;
      pt !== null && pt(Ke, Le), typeof Le == "object" && Le !== null && typeof Le.then == "function" && Le.then(Te, ge);
    } catch (Je) {
      ge(Je);
    } finally {
      fe !== null && Ke.types !== null && (fe.types = Ke.types), ye.T = fe;
    }
  }
  function rn(z) {
    var fe = ye.T;
    if (fe !== null) {
      var Ke = fe.types;
      Ke === null ? fe.types = [z] : Ke.indexOf(z) === -1 && Ke.push(z);
    } else Fe(rn.bind(null, z));
  }
  var Ut = {
    map: pe,
    forEach: function(z, fe, Ke) {
      pe(
        z,
        function() {
          fe.apply(this, arguments);
        },
        Ke
      );
    },
    count: function(z) {
      var fe = 0;
      return pe(z, function() {
        fe++;
      }), fe;
    },
    toArray: function(z) {
      return pe(z, function(fe) {
        return fe;
      }) || [];
    },
    only: function(z) {
      if (!Re(z))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return z;
    }
  };
  return dt.Activity = _, dt.Children = Ut, dt.Component = ce, dt.Fragment = s, dt.Profiler = d, dt.PureComponent = me, dt.StrictMode = u, dt.Suspense = x, dt.ViewTransition = C, dt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = ye, dt.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(z) {
      return ye.H.useMemoCache(z);
    }
  }, dt.addTransitionType = rn, dt.cache = function(z) {
    return function() {
      return z.apply(null, arguments);
    };
  }, dt.cacheSignal = function() {
    return null;
  }, dt.cloneElement = function(z, fe, Ke) {
    if (z == null)
      throw Error(
        "The argument must be a React element, but you passed " + z + "."
      );
    var Le = re({}, z.props), pt = z.key;
    if (fe != null)
      for (Je in fe.key !== void 0 && (pt = "" + fe.key), fe)
        !Ue.call(fe, Je) || Je === "key" || Je === "__self" || Je === "__source" || Je === "ref" && fe.ref === void 0 || (Le[Je] = fe[Je]);
    var Je = arguments.length - 2;
    if (Je === 1) Le.children = Ke;
    else if (1 < Je) {
      for (var _t = Array(Je), Ye = 0; Ye < Je; Ye++)
        _t[Ye] = arguments[Ye + 2];
      Le.children = _t;
    }
    return $e(z.type, pt, Le);
  }, dt.createContext = function(z) {
    return z = {
      $$typeof: v,
      _currentValue: z,
      _currentValue2: z,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, z.Provider = z, z.Consumer = {
      $$typeof: m,
      _context: z
    }, z;
  }, dt.createElement = function(z, fe, Ke) {
    var Le, pt = {}, Je = null;
    if (fe != null)
      for (Le in fe.key !== void 0 && (Je = "" + fe.key), fe)
        Ue.call(fe, Le) && Le !== "key" && Le !== "__self" && Le !== "__source" && (pt[Le] = fe[Le]);
    var _t = arguments.length - 2;
    if (_t === 1) pt.children = Ke;
    else if (1 < _t) {
      for (var Ye = Array(_t), it = 0; it < _t; it++)
        Ye[it] = arguments[it + 2];
      pt.children = Ye;
    }
    if (z && z.defaultProps)
      for (Le in _t = z.defaultProps, _t)
        pt[Le] === void 0 && (pt[Le] = _t[Le]);
    return $e(z, Je, pt);
  }, dt.createRef = function() {
    return { current: null };
  }, dt.forwardRef = function(z) {
    return { $$typeof: y, render: z };
  }, dt.isValidElement = Re, dt.lazy = function(z) {
    return {
      $$typeof: I,
      _payload: { _status: -1, _result: z },
      _init: X
    };
  }, dt.memo = function(z, fe) {
    return {
      $$typeof: A,
      type: z,
      compare: fe === void 0 ? null : fe
    };
  }, dt.startTransition = Fe, dt.unstable_useCacheRefresh = function() {
    return ye.H.useCacheRefresh();
  }, dt.use = function(z) {
    return ye.H.use(z);
  }, dt.useActionState = function(z, fe, Ke) {
    return ye.H.useActionState(z, fe, Ke);
  }, dt.useCallback = function(z, fe) {
    return ye.H.useCallback(z, fe);
  }, dt.useContext = function(z) {
    return ye.H.useContext(z);
  }, dt.useDebugValue = function() {
  }, dt.useDeferredValue = function(z, fe) {
    return ye.H.useDeferredValue(z, fe);
  }, dt.useEffect = function(z, fe) {
    return ye.H.useEffect(z, fe);
  }, dt.useEffectEvent = function(z) {
    return ye.H.useEffectEvent(z);
  }, dt.useId = function() {
    return ye.H.useId();
  }, dt.useImperativeHandle = function(z, fe, Ke) {
    return ye.H.useImperativeHandle(z, fe, Ke);
  }, dt.useInsertionEffect = function(z, fe) {
    return ye.H.useInsertionEffect(z, fe);
  }, dt.useLayoutEffect = function(z, fe) {
    return ye.H.useLayoutEffect(z, fe);
  }, dt.useMemo = function(z, fe) {
    return ye.H.useMemo(z, fe);
  }, dt.useOptimistic = function(z, fe) {
    return ye.H.useOptimistic(z, fe);
  }, dt.useReducer = function(z, fe, Ke) {
    return ye.H.useReducer(z, fe, Ke);
  }, dt.useRef = function(z) {
    return ye.H.useRef(z);
  }, dt.useState = function(z) {
    return ye.H.useState(z);
  }, dt.useSyncExternalStore = function(z, fe, Ke) {
    return ye.H.useSyncExternalStore(
      z,
      fe,
      Ke
    );
  }, dt.useTransition = function() {
    return ye.H.useTransition();
  }, dt.version = "19.3.1", dt;
}
var Bg;
function mm() {
  return Bg || (Bg = 1, zh.exports = Qb()), zh.exports;
}
var jh = { exports: {} }, ei = {};
var Ug;
function $b() {
  if (Ug) return ei;
  Ug = 1;
  var r = mm();
  function a(I) {
    var _ = "https://react.dev/errors/" + I;
    if (1 < arguments.length) {
      _ += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var C = 2; C < arguments.length; C++)
        _ += "&args[]=" + encodeURIComponent(arguments[C]);
    }
    return "Minified React error #" + I + "; visit " + _ + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function s() {
  }
  var u = {
    d: {
      f: s,
      r: function() {
        throw Error(a(522));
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
  }, d = /* @__PURE__ */ Symbol.for("react.portal"), m = /* @__PURE__ */ Symbol.for("react.recoverable"), v = /* @__PURE__ */ Symbol.for("react.optimistic_key");
  function y(I, _, C) {
    var D = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: d,
      key: D == null ? null : D === v ? v : "" + D,
      children: I,
      containerInfo: _,
      implementation: C
    };
  }
  var x = r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function A(I, _) {
    if (I === "font") return "";
    if (typeof _ == "string")
      return _ === "use-credentials" ? _ : "";
  }
  return ei.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = u, ei.browser = function(I) {
    return { $$typeof: m, _reason: I };
  }, ei.createPortal = function(I, _) {
    var C = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!_ || _.nodeType !== 1 && _.nodeType !== 9 && _.nodeType !== 11)
      throw Error(a(299));
    return y(I, _, null, C);
  }, ei.flushSync = function(I) {
    var _ = x.T, C = u.p;
    try {
      if (x.T = null, u.p = 2, I) return I();
    } finally {
      x.T = _, u.p = C, u.d.f();
    }
  }, ei.preconnect = function(I, _) {
    typeof I == "string" && (_ ? (_ = _.crossOrigin, _ = typeof _ == "string" ? _ === "use-credentials" ? _ : "" : void 0) : _ = null, u.d.C(I, _));
  }, ei.prefetchDNS = function(I) {
    typeof I == "string" && u.d.D(I);
  }, ei.preinit = function(I, _) {
    if (typeof I == "string" && _ && typeof _.as == "string") {
      var C = _.as, D = A(C, _.crossOrigin), w = typeof _.integrity == "string" ? _.integrity : void 0, L = typeof _.fetchPriority == "string" ? _.fetchPriority : void 0;
      C === "style" ? u.d.S(
        I,
        typeof _.precedence == "string" ? _.precedence : void 0,
        {
          crossOrigin: D,
          integrity: w,
          fetchPriority: L
        }
      ) : C === "script" && u.d.X(I, {
        crossOrigin: D,
        integrity: w,
        fetchPriority: L,
        nonce: typeof _.nonce == "string" ? _.nonce : void 0
      });
    }
  }, ei.preinitModule = function(I, _) {
    if (typeof I == "string")
      if (typeof _ == "object" && _ !== null) {
        if (_.as == null || _.as === "script") {
          var C = A(
            _.as,
            _.crossOrigin
          );
          u.d.M(I, {
            crossOrigin: C,
            integrity: typeof _.integrity == "string" ? _.integrity : void 0,
            nonce: typeof _.nonce == "string" ? _.nonce : void 0,
            fetchPriority: typeof _.fetchPriority == "string" ? _.fetchPriority : void 0
          });
        }
      } else _ == null && u.d.M(I);
  }, ei.preload = function(I, _) {
    if (typeof I == "string" && typeof _ == "object" && _ !== null && typeof _.as == "string") {
      var C = _.as, D = A(C, _.crossOrigin);
      u.d.L(I, C, {
        crossOrigin: D,
        integrity: typeof _.integrity == "string" ? _.integrity : void 0,
        nonce: typeof _.nonce == "string" ? _.nonce : void 0,
        type: typeof _.type == "string" ? _.type : void 0,
        fetchPriority: typeof _.fetchPriority == "string" ? _.fetchPriority : void 0,
        referrerPolicy: typeof _.referrerPolicy == "string" ? _.referrerPolicy : void 0,
        imageSrcSet: typeof _.imageSrcSet == "string" ? _.imageSrcSet : void 0,
        imageSizes: typeof _.imageSizes == "string" ? _.imageSizes : void 0,
        media: typeof _.media == "string" ? _.media : void 0
      });
    }
  }, ei.preloadModule = function(I, _) {
    if (typeof I == "string")
      if (_) {
        var C = A(_.as, _.crossOrigin);
        u.d.m(I, {
          as: typeof _.as == "string" && _.as !== "script" ? _.as : void 0,
          crossOrigin: C,
          integrity: typeof _.integrity == "string" ? _.integrity : void 0,
          nonce: typeof _.nonce == "string" ? _.nonce : void 0,
          fetchPriority: typeof _.fetchPriority == "string" ? _.fetchPriority : void 0
        });
      } else u.d.m(I);
  }, ei.requestFormReset = function(I) {
    u.d.r(I);
  }, ei.unstable_batchedUpdates = function(I, _) {
    return I(_);
  }, ei.useFormState = function(I, _, C) {
    return x.H.useFormState(I, _, C);
  }, ei.useFormStatus = function() {
    return x.H.useHostTransitionStatus();
  }, ei.version = "19.3.1", ei;
}
var Lg;
function Fb() {
  if (Lg) return jh.exports;
  Lg = 1;
  function r() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r);
      } catch (a) {
        console.error(a);
      }
  }
  return r(), jh.exports = $b(), jh.exports;
}
var Hg;
function Pb() {
  if (Hg) return po;
  Hg = 1;
  var r = Zb(), a = mm(), s = Fb();
  function u(e) {
    var t = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var n = 2; n < arguments.length; n++)
        t += "&args[]=" + encodeURIComponent(arguments[n]);
    }
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function d(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function m(e) {
    for (var t = e, n = t; n && !n.alternate; )
      t = n, (t.flags & 4098) !== 0 && (e = t.return), n = t.return;
    for (; t.return; ) t = t.return;
    return t.tag === 3 ? e : null;
  }
  function v(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function y(e) {
    if (e.tag === 31) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function x(e) {
    if (m(e) !== e)
      throw Error(u(188));
  }
  function A(e) {
    var t = e.alternate;
    if (!t) {
      if (t = m(e), t === null) throw Error(u(188));
      return t !== e ? null : e;
    }
    for (var n = e, i = t; ; ) {
      var l = n.return;
      if (l === null) break;
      var o = l.alternate;
      if (o === null) {
        if (i = l.return, i !== null) {
          n = i;
          continue;
        }
        break;
      }
      if (l.child === o.child) {
        for (o = l.child; o; ) {
          if (o === n) return x(l), e;
          if (o === i) return x(l), t;
          o = o.sibling;
        }
        throw Error(u(188));
      }
      if (n.return !== i.return) n = l, i = o;
      else {
        for (var g = !1, T = l.child; T; ) {
          if (T === n) {
            g = !0, n = l, i = o;
            break;
          }
          if (T === i) {
            g = !0, i = l, n = o;
            break;
          }
          T = T.sibling;
        }
        if (!g) {
          for (T = o.child; T; ) {
            if (T === n) {
              g = !0, n = o, i = l;
              break;
            }
            if (T === i) {
              g = !0, i = o, n = l;
              break;
            }
            T = T.sibling;
          }
          if (!g) throw Error(u(189));
        }
      }
      if (n.alternate !== i) throw Error(u(190));
    }
    if (n.tag !== 3) throw Error(u(188));
    return n.stateNode.current === n ? e : t;
  }
  function I(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null; ) {
      if (t = I(e), t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  function _(e, t, n, i, l, o) {
    for (; e !== null; ) {
      if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && n(e, i, l, o) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && _(
        e.child,
        t,
        n,
        i,
        l,
        o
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
  function D(e) {
    var t = !1;
    for (e = e.return; e !== null && (e.tag === 4 && (t = !0), !(e.tag === 3 || e.tag === 5 || e.tag === 27)); )
      e = e.return;
    return t;
  }
  function w(e) {
    var t = [null, null], n = C(e);
    return n === null || L(
      t,
      e,
      n.child,
      { foundSelf: !1 }
    ), t;
  }
  function L(e, t, n, i) {
    for (; n !== null; ) {
      if (n === t) i.foundSelf = !0;
      else if (n.tag === 5 || n.tag === 27 || n.tag === 6) {
        if (i.foundSelf) return e[1] = n, !0;
        e[0] = n;
      } else if ((n.tag !== 22 || n.memoizedState === null) && L(
        e,
        t,
        n.child,
        i
      ))
        return !0;
      n = n.sibling;
    }
    return !1;
  }
  function re(e) {
    switch (e.tag) {
      case 5:
      case 27:
      case 6:
        return e.stateNode;
      case 3:
        return e.stateNode.containerInfo;
      default:
        throw Error(u(559));
    }
  }
  var he = null, ce = null;
  function $(e, t, n) {
    return e === n ? !0 : e === t ? (he = e, !0) : !1;
  }
  function me(e, t, n) {
    return e === n ? (ce = e, !1) : e === t ? (ce !== null && (he = e), !0) : !1;
  }
  function ke(e) {
    if (e === null) return null;
    do
      e = e === null ? null : e.return;
    while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
    return e || null;
  }
  function Be(e, t, n) {
    for (var i = 0, l = e; l; l = n(l)) i++;
    l = 0;
    for (var o = t; o; o = n(o)) l++;
    for (; 0 < i - l; ) e = n(e), i--;
    for (; 0 < l - i; ) t = n(t), l--;
    for (; i--; ) {
      if (e === t || t !== null && e === t.alternate)
        return e;
      e = n(e), t = n(t);
    }
    return null;
  }
  var Te = Object.assign, ye = /* @__PURE__ */ Symbol.for("react.element"), Ue = /* @__PURE__ */ Symbol.for("react.transitional.element"), $e = /* @__PURE__ */ Symbol.for("react.portal"), Me = /* @__PURE__ */ Symbol.for("react.fragment"), Re = /* @__PURE__ */ Symbol.for("react.strict_mode"), ut = /* @__PURE__ */ Symbol.for("react.profiler"), Rt = /* @__PURE__ */ Symbol.for("react.consumer"), Tt = /* @__PURE__ */ Symbol.for("react.context"), ve = /* @__PURE__ */ Symbol.for("react.forward_ref"), Ie = /* @__PURE__ */ Symbol.for("react.suspense"), pe = /* @__PURE__ */ Symbol.for("react.suspense_list"), X = /* @__PURE__ */ Symbol.for("react.memo"), ge = /* @__PURE__ */ Symbol.for("react.lazy"), Fe = /* @__PURE__ */ Symbol.for("react.activity"), rn = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), Ut = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), z = /* @__PURE__ */ Symbol.for("react.view_transition"), fe = /* @__PURE__ */ Symbol.for("react.recoverable"), Ke = Symbol.iterator;
  function Le(e) {
    return e === null || typeof e != "object" ? null : (e = Ke && e[Ke] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var pt = /* @__PURE__ */ Symbol.for("react.client.reference");
  function Je(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === pt ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case Me:
        return "Fragment";
      case ut:
        return "Profiler";
      case Re:
        return "StrictMode";
      case Ie:
        return "Suspense";
      case pe:
        return "SuspenseList";
      case Fe:
        return "Activity";
      case z:
        return "ViewTransition";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case $e:
          return "Portal";
        case Tt:
          return e.displayName || "Context";
        case Rt:
          return (e._context.displayName || "Context") + ".Consumer";
        case ve:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case X:
          return t = e.displayName || null, t !== null ? t : Je(e.type) || "Memo";
        case ge:
          t = e._payload, e = e._init;
          try {
            return Je(e(t));
          } catch {
          }
      }
    return null;
  }
  var _t = Array.isArray, Ye = a.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, it = s.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, cn = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Ua = [], fi = -1;
  function yn(e) {
    return { current: e };
  }
  function Xt(e) {
    0 > fi || (e.current = Ua[fi], Ua[fi] = null, fi--);
  }
  function Nt(e, t) {
    fi++, Ua[fi] = e.current, e.current = t;
  }
  var be = yn(null), di = yn(null), At = yn(null), hi = yn(null);
  function Ge(e, t) {
    switch (Nt(At, t), Nt(di, e), Nt(be, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? qv(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = qv(t), e = Yv(t, e);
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
    Xt(be), Nt(be, e);
  }
  function hn() {
    Xt(be), Xt(di), Xt(At);
  }
  function ta(e) {
    var t = e.memoizedState;
    t !== null && (eu._currentValue = t.memoizedState, Nt(hi, e)), t = be.current;
    var n = Yv(t, e.type);
    t !== n && (Nt(di, e), Nt(be, n));
  }
  function sn(e) {
    di.current === e && (Xt(be), Xt(di)), hi.current === e && (Xt(hi), eu._currentValue = cn);
  }
  var Ai, _a;
  function ii(e) {
    if (Ai === void 0)
      try {
        throw Error();
      } catch (n) {
        var t = n.stack.trim().match(/\\n( *(at )?)/);
        Ai = t && t[1] || "", _a = -1 < n.stack.indexOf(\`
    at\`) ? " (<anonymous>)" : -1 < n.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return \`
\` + Ai + e + _a;
  }
  var na = !1;
  function En(e, t) {
    if (!e || na) return "";
    na = !0;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var i = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var ue = function() {
                throw Error();
              };
              if (Object.defineProperty(ue.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(ue, []);
                } catch (Ce) {
                  var U = Ce;
                }
                Reflect.construct(e, [], ue);
              } else {
                try {
                  ue.call();
                } catch (Ce) {
                  U = Ce;
                }
                ue = !1;
                try {
                  var Q = Object.getOwnPropertyDescriptor(
                    e.prototype,
                    "props"
                  );
                  Object.defineProperty(e.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), ue = !0, new e();
                } finally {
                  ue && (Q !== void 0 ? Object.defineProperty(e.prototype, "props", Q) : delete e.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (Ce) {
                U = Ce;
              }
              (ue = e()) && typeof ue.catch == "function" && ue.catch(function() {
              });
            }
          } catch (Ce) {
            if (Ce && U && typeof Ce.stack == "string")
              return [Ce.stack, U.stack];
          }
          return [null, null];
        }
      };
      i.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var l = Object.getOwnPropertyDescriptor(
        i.DetermineComponentFrameRoot,
        "name"
      );
      l && l.configurable && Object.defineProperty(
        i.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var o = i.DetermineComponentFrameRoot(), g = o[0], T = o[1];
      if (g && T) {
        var R = g.split(\`
\`), q = T.split(\`
\`);
        for (l = i = 0; i < R.length && !R[i].includes("DetermineComponentFrameRoot"); )
          i++;
        for (; l < q.length && !q[l].includes(
          "DetermineComponentFrameRoot"
        ); )
          l++;
        if (i === R.length || l === q.length)
          for (i = R.length - 1, l = q.length - 1; 1 <= i && 0 <= l && R[i] !== q[l]; )
            l--;
        for (; 1 <= i && 0 <= l; i--, l--)
          if (R[i] !== q[l]) {
            if (i !== 1 || l !== 1)
              do
                if (i--, l--, 0 > l || R[i] !== q[l]) {
                  var J = \`
\` + R[i].replace(" at new ", " at ");
                  return e.displayName && J.includes("<anonymous>") && (J = J.replace("<anonymous>", e.displayName)), J;
                }
              while (1 <= i && 0 <= l);
            break;
          }
      }
    } finally {
      na = !1, Error.prepareStackTrace = n;
    }
    return (n = e ? e.displayName || e.name : "") ? ii(n) : "";
  }
  function kn(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return ii(e.type);
      case 16:
        return ii("Lazy");
      case 13:
        return e.child !== t && t !== null ? ii("Suspense Fallback") : ii("Suspense");
      case 19:
        return ii("SuspenseList");
      case 0:
      case 15:
        return En(e.type, !1);
      case 11:
        return En(e.type.render, !1);
      case 1:
        return En(e.type, !0);
      case 31:
        return ii("Activity");
      case 30:
        return ii("ViewTransition");
      default:
        return "";
    }
  }
  function qi(e) {
    try {
      var t = "", n = null;
      do
        t += kn(e, n), n = e, e = e.return;
      while (e);
      return t;
    } catch (i) {
      return \`
Error generating stack: \` + i.message + \`
\` + i.stack;
    }
  }
  var Ei = Object.prototype.hasOwnProperty, Sa = r.unstable_scheduleCallback, ia = r.unstable_cancelCallback, jr = r.unstable_shouldYield, xa = r.unstable_requestPaint, Mn = r.unstable_now, Ts = r.unstable_getCurrentPriorityLevel, Yi = r.unstable_ImmediatePriority, rr = r.unstable_UserBlockingPriority, sr = r.unstable_NormalPriority, Ta = r.unstable_LowPriority, La = r.unstable_IdlePriority, ai = r.log, Gn = r.unstable_setDisableYieldValue, Xn = null, Jt = null;
  function bn(e) {
    if (typeof ai == "function" && Gn(e), Jt && typeof Jt.setStrictMode == "function")
      try {
        Jt.setStrictMode(Xn, e);
      } catch {
      }
  }
  var De = Math.clz32 ? Math.clz32 : lr, Ha = Math.log, aa = Math.LN2;
  function lr(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (Ha(e) / aa | 0) | 0;
  }
  var Ee = 256, Vi = 262144, qn = 4194304;
  function Zn(e) {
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
  function ra(e, t, n) {
    var i = e.pendingLanes;
    if (i === 0) return 0;
    var l = 0, o = e.suspendedLanes, g = e.pingedLanes;
    e = e.warmLanes;
    var T = i & 134217727;
    return T !== 0 ? (i = T & ~o, i !== 0 ? l = Zn(i) : (g &= T, g !== 0 ? l = Zn(g) : n || (n = T & ~e, n !== 0 && (l = Zn(n))))) : (T = i & ~o, T !== 0 ? l = Zn(T) : g !== 0 ? l = Zn(g) : n || (n = i & ~e, n !== 0 && (l = Zn(n)))), l === 0 ? 0 : t !== 0 && t !== l && (t & o) === 0 && (o = l & -l, n = t & -t, o >= n || o === 32 && (n & 4194048) !== 0) ? t : l;
  }
  function Aa(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function Br(e, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var n = e.entangledLanes;
    if (n !== 0)
      for (e = e.entanglements, n &= t; 0 < n; ) {
        var i = 31 - De(n), l = 1 << i;
        t |= e[i], n &= ~l;
      }
    return t;
  }
  function cu(e, t) {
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
  function Ur() {
    var e = qn;
    return qn <<= 1, (qn & 62914560) === 0 && (qn = 4194304), e;
  }
  function sa(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function ri(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function As(e, t, n, i, l, o) {
    var g = e.pendingLanes;
    e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
    var T = e.entanglements, R = e.expirationTimes, q = e.hiddenUpdates;
    for (n = g & ~n; 0 < n; ) {
      var J = 31 - De(n), ue = 1 << J;
      T[J] = 0, R[J] = -1;
      var U = q[J];
      if (U !== null)
        for (q[J] = null, J = 0; J < U.length; J++) {
          var Q = U[J];
          Q !== null && (Q.lane &= -536870913);
        }
      n &= ~ue;
    }
    i !== 0 && ol(e, i, 0), o !== 0 && l === 0 && e.tag !== 0 && (e.suspendedLanes |= o & ~(g & ~t));
  }
  function ol(e, t, n) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var i = 31 - De(t);
    e.entangledLanes |= t, e.entanglements[i] = e.entanglements[i] | 1073741824 | n & 261930;
  }
  function Ea(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var i = 31 - De(n), l = 1 << i;
      l & t | e[i] & t && (e[i] |= t), n &= ~l;
    }
  }
  function cl(e, t) {
    var n = t & -t;
    return n = (n & 42) !== 0 ? 1 : qa(n), (n & (e.suspendedLanes | t)) !== 0 ? 0 : n;
  }
  function qa(e) {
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
  function rt(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Qt() {
    var e = it.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : Eg(e.type));
  }
  function ur(e, t) {
    var n = it.p;
    try {
      return it.p = e, t();
    } finally {
      it.p = n;
    }
  }
  var si = Math.random().toString(36).slice(2), Wt = "__reactFiber$" + si, ln = "__reactProps$" + si, ka = "__reactContainer$" + si, ki = "__reactEvents$" + si, Ya = "__reactListeners$" + si, la = "__reactHandles$" + si, or = "__reactResources$" + si, cr = "__reactMarker$" + si, mi = "__reactLoad$" + si;
  function li(e) {
    delete e[Wt], delete e[ln], delete e[Ya], delete e[la];
  }
  function ua(e) {
    var t;
    if (t = e[Wt]) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[ka] || n[Wt]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null)
          for (e = rg(e); e !== null; ) {
            if (n = e[Wt]) return n;
            e = rg(e);
          }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function _n(e) {
    if (e = e[Wt] || e[ka]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function oa(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(u(33));
  }
  function Mi(e) {
    var t = e[or];
    return t || (t = e[or] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function mt(e) {
    e[cr] = !0;
  }
  function Va(e) {
    e[mi] = void 0;
  }
  var Es = /* @__PURE__ */ new Set(), Ki = {};
  function pi(e, t) {
    jn(e, t), jn(e + "Capture", t);
  }
  function jn(e, t) {
    for (Ki[e] = t, e = 0; e < t.length; e++)
      Es.add(t[e]);
  }
  var fl = RegExp(
    "^[:A-Z_a-z\\\\u00C0-\\\\u00D6\\\\u00D8-\\\\u00F6\\\\u00F8-\\\\u02FF\\\\u0370-\\\\u037D\\\\u037F-\\\\u1FFF\\\\u200C-\\\\u200D\\\\u2070-\\\\u218F\\\\u2C00-\\\\u2FEF\\\\u3001-\\\\uD7FF\\\\uF900-\\\\uFDCF\\\\uFDF0-\\\\uFFFD][:A-Z_a-z\\\\u00C0-\\\\u00D6\\\\u00D8-\\\\u00F6\\\\u00F8-\\\\u02FF\\\\u0370-\\\\u037D\\\\u037F-\\\\u1FFF\\\\u200C-\\\\u200D\\\\u2070-\\\\u218F\\\\u2C00-\\\\u2FEF\\\\u3001-\\\\uD7FF\\\\uF900-\\\\uFDCF\\\\uFDF0-\\\\uFFFD\\\\-.0-9\\\\u00B7\\\\u0300-\\\\u036F\\\\u203F-\\\\u2040]*$"
  ), ks = {}, fr = {};
  function Lr(e) {
    return Ei.call(fr, e) ? !0 : Ei.call(ks, e) ? !1 : fl.test(e) ? fr[e] = !0 : (ks[e] = !0, !1);
  }
  var St = !1;
  function ca() {
    var e = St;
    return St = !1, e;
  }
  function Ka(e, t, n) {
    if (Lr(t))
      if (n === null) e.removeAttribute(t);
      else {
        switch (typeof n) {
          case "undefined":
          case "function":
          case "symbol":
            e.removeAttribute(t);
            return;
          case "boolean":
            var i = t.toLowerCase().slice(0, 5);
            if (i !== "data-" && i !== "aria-") {
              e.removeAttribute(t);
              return;
            }
        }
        e.setAttribute(t, n);
      }
  }
  function Oi(e, t, n) {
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
  function Qn(e, t, n, i) {
    if (i === null) e.removeAttribute(n);
    else {
      switch (typeof i) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(n);
          return;
      }
      e.setAttributeNS(t, n, i);
    }
  }
  function at(e) {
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
  function dl(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function fu(e, t, n) {
    var i = Object.getOwnPropertyDescriptor(
      e.constructor.prototype,
      t
    );
    if (!e.hasOwnProperty(t) && typeof i < "u" && typeof i.get == "function" && typeof i.set == "function") {
      var l = i.get, o = i.set;
      return Object.defineProperty(e, t, {
        configurable: !0,
        get: function() {
          return l.call(this);
        },
        set: function(g) {
          n = "" + g, o.call(this, g);
        }
      }), Object.defineProperty(e, t, {
        enumerable: i.enumerable
      }), {
        getValue: function() {
          return n;
        },
        setValue: function(g) {
          n = "" + g;
        },
        stopTracking: function() {
          e._valueTracker = null, delete e[t];
        }
      };
    }
  }
  function Hr(e) {
    if (!e._valueTracker) {
      var t = dl(e) ? "checked" : "value";
      e._valueTracker = fu(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function dr(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(), i = "";
    return e && (i = dl(e) ? e.checked ? "true" : "false" : e.value), e = i, e !== n ? (t.setValue(e), !0) : !1;
  }
  var Ma = /[\\n"\\\\]/g;
  function Sn(e) {
    return e.replace(
      Ma,
      function(t) {
        return "\\\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function Gi(e, t, n, i, l, o, g, T) {
    e.name = "", g != null && typeof g != "function" && typeof g != "symbol" && typeof g != "boolean" ? e.type = g : e.removeAttribute("type"), t != null ? g === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + at(t)) : e.value !== "" + at(t) && (e.value = "" + at(t)) : g !== "submit" && g !== "reset" || e.removeAttribute("value"), t != null ? g === "number" && e.value == t ? On(e, at(e.value)) : On(e, at(t)) : n != null ? On(e, at(n)) : i != null && e.removeAttribute("value"), l == null && o != null && (e.defaultChecked = !!o), l != null && (e.checked = l && typeof l != "function" && typeof l != "symbol"), T != null && typeof T != "function" && typeof T != "symbol" && typeof T != "boolean" ? e.name = "" + at(T) : e.removeAttribute("name");
  }
  function Oa(e, t, n, i, l, o, g, T) {
    if (o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (e.type = o), t != null || n != null) {
      if (!(o !== "submit" && o !== "reset" || t != null)) {
        Hr(e);
        return;
      }
      n = n != null ? "" + at(n) : "", t = t != null ? "" + at(t) : n, T || t === e.value || (e.value = t), e.defaultValue = t;
    }
    i = i ?? l, i = typeof i != "function" && typeof i != "symbol" && !!i, e.checked = T ? e.checked : !!i, e.defaultChecked = !!i, g != null && typeof g != "function" && typeof g != "symbol" && typeof g != "boolean" && (e.name = g), Hr(e);
  }
  function On(e, t) {
    e.defaultValue !== "" + t && (e.defaultValue = "" + t);
  }
  function wi(e, t, n, i) {
    if (e = e.options, t) {
      t = {};
      for (var l = 0; l < n.length; l++)
        t["$" + n[l]] = !0;
      for (n = 0; n < e.length; n++)
        l = t.hasOwnProperty("$" + e[n].value), e[n].selected !== l && (e[n].selected = l), l && i && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + at(n), t = null, l = 0; l < e.length; l++) {
        if (e[l].value === n) {
          e[l].selected = !0, i && (e[l].defaultSelected = !0);
          return;
        }
        t !== null || e[l].disabled || (t = e[l]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function hl(e, t, n) {
    if (t != null && (t = "" + at(t), t !== e.value && (e.value = t), n == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = n != null ? "" + at(n) : "";
  }
  function Ci(e, t, n, i) {
    if (t == null) {
      if (i != null) {
        if (n != null) throw Error(u(92));
        if (_t(i)) {
          if (1 < i.length) throw Error(u(93));
          i = i[0];
        }
        n = i;
      }
      n == null && (n = ""), t = n;
    }
    n = at(t), e.defaultValue = n, i = e.textContent, i === n && i !== "" && i !== null && (e.value = i), Hr(e);
  }
  function fa(e, t) {
    if (t) {
      var n = e.firstChild;
      if (n && n === e.lastChild && n.nodeType === 3) {
        n.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var qr = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Ga(e, t, n) {
    var i = t.indexOf("--") === 0;
    n == null || typeof n == "boolean" || n === "" ? i ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : i ? e.setProperty(t, n) : typeof n != "number" || n === 0 || qr.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
  }
  function hr(e, t, n) {
    if (t != null && typeof t != "object")
      throw Error(u(62));
    if (e = e.style, n != null) {
      for (var i in n)
        !n.hasOwnProperty(i) || t != null && t.hasOwnProperty(i) || (i.indexOf("--") === 0 ? e.setProperty(i, "") : i === "float" ? e.cssFloat = "" : e[i] = "", St = !0);
      for (var l in t)
        i = t[l], t.hasOwnProperty(l) && n[l] !== i && (Ga(e, l, i), St = !0);
    } else
      for (var o in t)
        t.hasOwnProperty(o) && Ga(e, o, t[o]);
  }
  function mr(e) {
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
  var Yr = /* @__PURE__ */ new Map([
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
  ]), Ms = /^[\\u0000-\\u001F ]*j[\\r\\n\\t]*a[\\r\\n\\t]*v[\\r\\n\\t]*a[\\r\\n\\t]*s[\\r\\n\\t]*c[\\r\\n\\t]*r[\\r\\n\\t]*i[\\r\\n\\t]*p[\\r\\n\\t]*t[\\r\\n\\t]*:/i;
  function Vr(e) {
    return Ms.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function vi() {
  }
  var Kr = null;
  function Os(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var da = null, un = null;
  function Xi(e) {
    var t = _n(e);
    if (t && (e = t.stateNode)) {
      var n = e[ln] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (Gi(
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
              'input[name="' + Sn(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < n.length; t++) {
              var i = n[t];
              if (i !== e && i.form === e.form) {
                var l = i[ln] || null;
                if (!l) throw Error(u(90));
                Gi(
                  i,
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
              i = n[t], i.form === e.form && dr(i);
          }
          break e;
        case "textarea":
          hl(e, n.value, n.defaultValue);
          break e;
        case "select":
          t = n.value, t != null && wi(e, !!n.multiple, t, !1);
      }
    }
  }
  var ws = !1;
  function xe(e, t, n) {
    if (ws) return e(t, n);
    ws = !0;
    try {
      var i = e(t);
      return i;
    } finally {
      if (ws = !1, (da !== null || un !== null) && (Cc(), da && (t = da, e = un, un = da = null, Xi(t), e)))
        for (t = 0; t < e.length; t++) Xi(e[t]);
    }
  }
  function E(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var i = n[ln] || null;
    if (i === null) return null;
    n = i[t];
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
        (i = !i.disabled) || (e = e.type, i = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !i;
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (n && typeof n != "function")
      throw Error(
        u(231, t, typeof n)
      );
    return n;
  }
  var B = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), P = !1;
  if (B)
    try {
      var ie = {};
      Object.defineProperty(ie, "passive", {
        get: function() {
          P = !0;
        }
      }), window.addEventListener("test", ie, ie), window.removeEventListener("test", ie, ie);
    } catch {
      P = !1;
    }
  var Oe = null, Pe = null, He = null;
  function Ot() {
    if (He) return He;
    var e, t = Pe, n = t.length, i, l = "value" in Oe ? Oe.value : Oe.textContent, o = l.length;
    for (e = 0; e < n && t[e] === l[e]; e++) ;
    var g = n - e;
    for (i = 1; i <= g && t[n - i] === l[o - i]; i++) ;
    return He = l.slice(e, 1 < i ? 1 - i : void 0);
  }
  function Bn(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Un() {
    return !0;
  }
  function mn() {
    return !1;
  }
  function en(e) {
    function t(n, i, l, o, g) {
      this._reactName = n, this._targetInst = l, this.type = i, this.nativeEvent = o, this.target = g, this.currentTarget = null;
      for (var T in e)
        e.hasOwnProperty(T) && (n = e[T], this[T] = n ? n(o) : o[T]);
      return this.isDefaultPrevented = (o.defaultPrevented != null ? o.defaultPrevented : o.returnValue === !1) ? Un : mn, this.isPropagationStopped = mn, this;
    }
    return Te(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var n = this.nativeEvent;
        n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = Un);
      },
      stopPropagation: function() {
        var n = this.nativeEvent;
        n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = Un);
      },
      persist: function() {
      },
      isPersistent: Un
    }), t;
  }
  var Bt = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Ii = en(Bt), Gr = Te({}, Bt, { view: 0, detail: 0 }), du = en(Gr), hu, pr, vr, ml = Te({}, Gr, {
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
    getModifierState: Is,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== vr && (vr && e.type === "mousemove" ? (hu = e.screenX - vr.screenX, pr = e.screenY - vr.screenY) : pr = hu = 0, vr = e), hu);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : pr;
    }
  }), mu = en(ml), yf = Te({}, ml, { dataTransfer: 0 }), Cs = en(yf), bf = Te({}, Gr, { relatedTarget: 0 }), pu = en(bf), _f = Te({}, Bt, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), pl = en(_f), vl = Te({}, Bt, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), vu = en(vl), Sf = Te({}, Bt, { data: 0 }), Ro = en(Sf), xf = {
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
  }, Tf = {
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
  }, Af = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function gu(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = Af[e]) ? !!t[e] : !1;
  }
  function Is() {
    return gu;
  }
  var Do = Te({}, Gr, {
    key: function(e) {
      if (e.key) {
        var t = xf[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = Bn(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Tf[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Is,
    charCode: function(e) {
      return e.type === "keypress" ? Bn(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? Bn(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), Ef = en(Do), gl = Te({}, ml, {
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
  }), Rs = en(gl), kf = Te({}, Bt, { submitter: 0 }), Mf = en(kf), yl = Te({}, Gr, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Is
  }), No = en(yl), Of = Te({}, Bt, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), wf = en(Of), Ds = Te({}, ml, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Cf = en(Ds), yu = Te({}, Bt, {
    newState: 0,
    oldState: 0,
    source: 0
  }), bu = en(yu), If = [9, 13, 27, 32], _u = B && "CompositionEvent" in window, Ns = null;
  B && "documentMode" in document && (Ns = document.documentMode);
  var Su = B && "TextEvent" in window && !Ns, zo = B && (!_u || Ns && 8 < Ns && 11 >= Ns), bl = " ", _l = !1;
  function Ln(e, t) {
    switch (e) {
      case "keyup":
        return If.indexOf(t.keyCode) !== -1;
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
  function Xr(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var ha = !1;
  function jo(e, t) {
    switch (e) {
      case "compositionend":
        return Xr(t);
      case "keypress":
        return t.which !== 32 ? null : (_l = !0, bl);
      case "textInput":
        return e = t.data, e === bl && _l ? null : e;
      default:
        return null;
    }
  }
  function Sl(e, t) {
    if (ha)
      return e === "compositionend" || !_u && Ln(e, t) ? (e = Ot(), He = Pe = Oe = null, ha = !1, e) : null;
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
        return zo && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Bo = {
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
  function xu(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Bo[e.type] : t === "textarea";
  }
  function zs(e, t, n, i) {
    da ? un ? un.push(i) : un = [i] : da = i, t = jc(t, "onChange"), 0 < t.length && (n = new Ii(
      "onChange",
      "change",
      null,
      n,
      i
    ), e.push({ event: n, listeners: t }));
  }
  var gr = null, Zi = null;
  function Tu(e) {
    zv(e, 0);
  }
  function Zr(e) {
    var t = oa(e);
    if (dr(t)) return e;
  }
  function js(e, t) {
    if (e === "change") return t;
  }
  var xl = !1;
  if (B) {
    var Tl;
    if (B) {
      var Au = "oninput" in document;
      if (!Au) {
        var Al = document.createElement("div");
        Al.setAttribute("oninput", "return;"), Au = typeof Al.oninput == "function";
      }
      Tl = Au;
    } else Tl = !1;
    xl = Tl && (!document.documentMode || 9 < document.documentMode);
  }
  function Uo() {
    gr && (gr.detachEvent("onpropertychange", Eu), Zi = gr = null);
  }
  function Eu(e) {
    if (e.propertyName === "value" && Zr(Zi)) {
      var t = [];
      zs(
        t,
        Zi,
        e,
        Os(e)
      ), xe(Tu, t);
    }
  }
  function El(e, t, n) {
    e === "focusin" ? (Uo(), gr = t, Zi = n, gr.attachEvent("onpropertychange", Eu)) : e === "focusout" && Uo();
  }
  function Rf(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return Zr(Zi);
  }
  function Df(e, t) {
    if (e === "click") return Zr(t);
  }
  function ku(e, t) {
    if (e === "input" || e === "change")
      return Zr(t);
  }
  function Mu(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var gi = typeof Object.is == "function" ? Object.is : Mu;
  function Bs(e, t) {
    if (gi(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var n = Object.keys(e), i = Object.keys(t);
    if (n.length !== i.length) return !1;
    for (i = 0; i < n.length; i++) {
      var l = n[i];
      if (!Ei.call(t, l) || !gi(e[l], t[l]))
        return !1;
    }
    return !0;
  }
  function kl(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function Lo(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Ou(e, t) {
    var n = Lo(e);
    e = 0;
    for (var i; n; ) {
      if (n.nodeType === 3) {
        if (i = e + n.textContent.length, e <= t && i >= t)
          return { node: n, offset: t - e };
        e = i;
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
      n = Lo(n);
    }
  }
  function wu(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? wu(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Ho(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var t = kl(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = kl(e.document);
    }
    return t;
  }
  function Cu(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var qo = B && "documentMode" in document && 11 >= document.documentMode, Qr = null, Iu = null, yr = null, Ml = !1;
  function Ru(e, t, n) {
    var i = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    Ml || Qr == null || Qr !== kl(i) || (i = Qr, "selectionStart" in i && Cu(i) ? i = { start: i.selectionStart, end: i.selectionEnd } : (i = (i.ownerDocument && i.ownerDocument.defaultView || window).getSelection(), i = {
      anchorNode: i.anchorNode,
      anchorOffset: i.anchorOffset,
      focusNode: i.focusNode,
      focusOffset: i.focusOffset
    }), yr && Bs(yr, i) || (yr = i, i = jc(Iu, "onSelect"), 0 < i.length && (t = new Ii(
      "onSelect",
      "select",
      null,
      t,
      n
    ), e.push({ event: t, listeners: i }), t.target = Qr)));
  }
  function br(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var $r = {
    animationend: br("Animation", "AnimationEnd"),
    animationiteration: br("Animation", "AnimationIteration"),
    animationstart: br("Animation", "AnimationStart"),
    transitionrun: br("Transition", "TransitionRun"),
    transitionstart: br("Transition", "TransitionStart"),
    transitioncancel: br("Transition", "TransitionCancel"),
    transitionend: br("Transition", "TransitionEnd")
  }, Du = {}, Yo = {};
  B && (Yo = document.createElement("div").style, "AnimationEvent" in window || (delete $r.animationend.animation, delete $r.animationiteration.animation, delete $r.animationstart.animation), "TransitionEvent" in window || delete $r.transitionend.transition);
  function _r(e) {
    if (Du[e]) return Du[e];
    if (!$r[e]) return e;
    var t = $r[e], n;
    for (n in t)
      if (t.hasOwnProperty(n) && n in Yo)
        return Du[e] = t[n];
    return e;
  }
  var Vo = _r("animationend"), Ko = _r("animationiteration"), Us = _r("animationstart"), wa = _r("transitionrun"), Nf = _r("transitionstart"), zf = _r("transitioncancel"), Ls = _r("transitionend"), Nu = /* @__PURE__ */ new Map(), Ca = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Ca.push("scrollEnd");
  function yi(e, t) {
    Nu.set(e, t), pi(t, [e]);
  }
  var Xa = 0;
  function Yn(e, t) {
    if (e.name != null && e.name !== "auto") return e.name;
    if (t.autoName !== null) return t.autoName;
    e = za.identifierPrefix;
    var n = Xa++;
    return e = "_" + e + "t_" + n.toString(32) + "_", t.autoName = e;
  }
  function Ol(e) {
    if (e == null || typeof e == "string")
      return e;
    var t = null, n = Kl;
    if (n !== null)
      for (var i = 0; i < n.length; i++) {
        var l = e[n[i]];
        if (l != null) {
          if (l === "none") return "none";
          t = t == null ? l : t + (" " + l);
        }
      }
    return t ?? e.default;
  }
  function Ia(e, t) {
    return e = Ol(e), t = Ol(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
  }
  var wl = typeof reportError == "function" ? reportError : function(e) {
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
  }, Ri = [], Fr = 0, c = 0;
  function f() {
    for (var e = Fr, t = c = Fr = 0; t < e; ) {
      var n = Ri[t];
      Ri[t++] = null;
      var i = Ri[t];
      Ri[t++] = null;
      var l = Ri[t];
      Ri[t++] = null;
      var o = Ri[t];
      if (Ri[t++] = null, i !== null && l !== null) {
        var g = i.pending;
        g === null ? l.next = l : (l.next = g.next, g.next = l), i.pending = l;
      }
      o !== 0 && S(n, l, o);
    }
  }
  function h(e, t, n, i) {
    Ri[Fr++] = e, Ri[Fr++] = t, Ri[Fr++] = n, Ri[Fr++] = i, c |= i, e.lanes |= i, e = e.alternate, e !== null && (e.lanes |= i);
  }
  function p(e, t, n, i) {
    return h(e, t, n, i), k(e);
  }
  function b(e, t) {
    return h(e, null, null, t), k(e);
  }
  function S(e, t, n) {
    e.lanes |= n;
    var i = e.alternate;
    i !== null && (i.lanes |= n);
    for (var l = !1, o = e.return; o !== null; )
      o.childLanes |= n, i = o.alternate, i !== null && (i.childLanes |= n), o.tag === 22 && (e = o.stateNode, e === null || e._visibility & 1 || (l = !0)), e = o, o = o.return;
    return e.tag === 3 ? (o = e.stateNode, l && t !== null && (l = 31 - De(n), e = o.hiddenUpdates, i = e[l], i === null ? e[l] = [t] : i.push(t), t.lane = n | 536870912), o) : null;
  }
  function k(e) {
    if (50 < to)
      throw to = 0, wc = null, Error(u(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var M = {};
  function O(e, t, n, i) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = i, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function N(e, t, n, i) {
    return new O(e, t, n, i);
  }
  function V(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Z(e, t) {
    var n = e.alternate;
    return n === null ? (n = N(
      e.tag,
      t,
      e.key,
      e.mode
    ), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 1206910976, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
  }
  function W(e, t) {
    e.flags &= 1206910978;
    var n = e.alternate;
    return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function oe(e, t, n, i, l, o) {
    var g = 0;
    if (i = e, typeof i == "function") V(i) && (g = 1);
    else if (typeof i == "string")
      g = Cb(
        e,
        n,
        be.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (i) {
        case Fe:
          return e = N(31, n, t, l), e.elementType = Fe, e.lanes = o, e;
        case Me:
          return Y(n.children, l, o, t);
        case Re:
          g = 8, l |= 24;
          break;
        case ut:
          return e = N(12, n, t, l | 2), e.elementType = ut, e.lanes = o, e;
        case Ie:
          return e = N(13, n, t, l), e.elementType = Ie, e.lanes = o, e;
        case pe:
          return e = N(19, n, t, l), e.elementType = pe, e.lanes = o, e;
        case rn:
        case z:
          return e = l | 32, e = N(30, n, t, e), e.elementType = z, e.lanes = o, e.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, e;
        default:
          if (typeof i == "object" && i !== null)
            switch (i.$$typeof) {
              case Tt:
                g = 10;
                break e;
              case Rt:
                g = 9;
                break e;
              case ve:
                g = 11;
                break e;
              case X:
                g = 14;
                break e;
              case ge:
                g = 16, i = null;
                break e;
            }
          g = 29, n = Error(
            u(130, e === null ? "null" : typeof e, "")
          ), i = null;
      }
    return t = N(g, n, t, l), t.elementType = e, t.type = i, t.lanes = o, t;
  }
  function Y(e, t, n, i) {
    return e = N(7, e, i, t), e.lanes = n, e;
  }
  function F(e, t, n) {
    return e = N(6, e, null, t), e.lanes = n, e;
  }
  function te(e) {
    var t = N(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function ee(e, t, n) {
    return t = N(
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
  var de = /* @__PURE__ */ new WeakMap();
  function ae(e, t) {
    if (typeof e == "object" && e !== null) {
      var n = de.get(e);
      return n !== void 0 ? n : (t = {
        value: e,
        source: t,
        stack: qi(t)
      }, de.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: qi(t)
    };
  }
  var ne = [], se = 0, we = null, Ae = 0, Se = [], je = 0, ht = null, Xe = 1, qe = "";
  function tt(e, t) {
    ne[se++] = Ae, ne[se++] = we, we = e, Ae = t;
  }
  function st(e, t, n) {
    Se[je++] = Xe, Se[je++] = qe, Se[je++] = ht, ht = e;
    var i = Xe;
    e = qe;
    var l = 32 - De(i) - 1;
    i &= ~(1 << l), n += 1;
    var o = 32 - De(t) + l;
    if (30 < o) {
      var g = l - l % 5;
      o = (i & (1 << g) - 1).toString(32), i >>= g, l -= g, Xe = 1 << 32 - De(t) + l | n << l | i, qe = o + e;
    } else
      Xe = 1 << o | n << l | i, qe = e;
  }
  function Lt(e) {
    e.return !== null && (tt(e, 1), st(e, 1, 0));
  }
  function et(e) {
    for (; e === we; )
      we = ne[--se], ne[se] = null, Ae = ne[--se], ne[se] = null;
    for (; e === ht; )
      ht = Se[--je], Se[je] = null, qe = Se[--je], Se[je] = null, Xe = Se[--je], Se[je] = null;
  }
  function pn(e, t) {
    Se[je++] = Xe, Se[je++] = qe, Se[je++] = ht, Xe = t.id, qe = t.overflow, ht = e;
  }
  var Ht = null, vt = null, ot = !1, tn = null, nn = !1, xn = Error(u(519));
  function ui(e) {
    var t = Error(
      u(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw zu(ae(t, e)), xn;
  }
  function Di(e) {
    var t = e.stateNode, n = e.type, i = e.memoizedProps;
    switch (t[Wt] = e, t[ln] = i, n) {
      case "dialog":
        kt("cancel", t), kt("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        kt("load", t);
        break;
      case "video":
      case "audio":
        for (n = 0; n < io.length; n++)
          kt(io[n], t);
        break;
      case "source":
        kt("error", t);
        break;
      case "img":
      case "image":
      case "link":
        kt("error", t), kt("load", t);
        break;
      case "details":
        kt("toggle", t);
        break;
      case "input":
        kt("invalid", t), Oa(
          t,
          i.value,
          i.defaultValue,
          i.checked,
          i.defaultChecked,
          i.type,
          i.name,
          !0
        );
        break;
      case "select":
        kt("invalid", t);
        break;
      case "textarea":
        kt("invalid", t), Ci(t, i.value, i.defaultValue, i.children);
    }
    n = i.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || i.suppressHydrationWarning === !0 || Lv(t.textContent, n) ? (i.popover != null && (kt("beforetoggle", t), kt("toggle", t)), i.onScroll != null && kt("scroll", t), i.onScrollEnd != null && kt("scrollend", t), i.onClick != null && (t.onclick = vi), t = !0) : t = !1, t || ui(e, !0);
  }
  function Sr(e) {
    for (Ht = e.return; Ht; )
      switch (Ht.tag) {
        case 5:
        case 31:
        case 13:
          nn = !1;
          return;
        case 27:
        case 3:
          nn = !0;
          return;
        default:
          Ht = Ht.return;
      }
  }
  function Pr(e) {
    if (e !== Ht) return !1;
    if (!ot) return Sr(e), ot = !0, !1;
    var t = e.tag, n;
    if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = !(n !== "form" && n !== "button") || fh(e.type, e.memoizedProps)), n = !n), n && vt && ui(e), Sr(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(u(317));
      vt = ag(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(u(317));
      vt = ag(e);
    } else
      t === 27 ? (t = vt, hs(e.type) ? (e = _h, _h = null, vt = e) : vt = t) : vt = Ht ? pa(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Hs() {
    vt = Ht = null, ot = !1;
  }
  function jf() {
    var e = tn;
    return e !== null && (ji === null ? ji = e : ji.push.apply(
      ji,
      e
    ), tn = null), e;
  }
  function zu(e) {
    tn === null ? tn = [e] : tn.push(e);
  }
  var Bf = yn(null), qs = null, xr = null;
  function Jr(e, t, n) {
    Nt(Bf, t._currentValue), t._currentValue = n;
  }
  function Tr(e) {
    e._currentValue = Bf.current, Xt(Bf);
  }
  function Go(e, t, n) {
    for (; e !== null; ) {
      var i = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, i !== null && (i.childLanes |= t)) : i !== null && (i.childLanes & t) !== t && (i.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function Uf(e, t, n, i) {
    var l = e.child;
    for (l !== null && (l.return = e); l !== null; ) {
      var o = l.dependencies;
      if (o !== null) {
        var g = l.child;
        o = o.firstContext;
        e: for (; o !== null; ) {
          var T = o;
          o = l;
          for (var R = 0; R < t.length; R++)
            if (T.context === t[R]) {
              o.lanes |= n, T = o.alternate, T !== null && (T.lanes |= n), Go(
                o.return,
                n,
                e
              ), i || (g = null);
              break e;
            }
          o = T.next;
        }
      } else if (l.tag === 18) {
        if (g = l.return, g === null) throw Error(u(341));
        g.lanes |= n, o = g.alternate, o !== null && (o.lanes |= n), Go(g, n, e), g = null;
      } else
        l.tag === 13 && l.memoizedState !== null && l.memoizedState.dehydrated === null ? (l.lanes |= n, g = l.alternate, g !== null && (g.lanes |= n), Go(
          l.return,
          n,
          e
        ), g = l.child, g = g !== null ? g.sibling : null) : g = l.child;
      if (g !== null) g.return = l;
      else
        for (g = l; g !== null; ) {
          if (g === e) {
            g = null;
            break;
          }
          if (l = g.sibling, l !== null) {
            l.return = g.return, g = l;
            break;
          }
          g = g.return;
        }
      l = g;
    }
  }
  function Ys(e, t, n, i) {
    e = null;
    for (var l = t, o = !1; l !== null; ) {
      if (!o) {
        if ((l.flags & 524288) !== 0) o = !0;
        else if ((l.flags & 262144) !== 0) break;
      }
      if (l.tag === 10) {
        var g = l.alternate;
        if (g === null) throw Error(u(387));
        if (g = g.memoizedProps, g !== null) {
          var T = l.type;
          gi(l.pendingProps.value, g.value) || (e !== null ? e.push(T) : e = [T]);
        }
      } else if (l === hi.current) {
        if (g = l.alternate, g === null) throw Error(u(387));
        g.memoizedState.memoizedState !== l.memoizedState.memoizedState && (e !== null ? e.push(eu) : e = [eu]);
      }
      l = l.return;
    }
    return e !== null && Uf(
      t,
      e,
      n,
      i
    ), t.flags |= 262144, e !== null;
  }
  function Xo(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!gi(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function Vs(e) {
    qs = e, xr = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function $n(e) {
    return bm(qs, e);
  }
  function Zo(e, t) {
    return qs === null && Vs(e), bm(e, t);
  }
  function bm(e, t) {
    var n = t._currentValue;
    if (t = { context: t, memoizedValue: n, next: null }, xr === null) {
      if (e === null) throw Error(u(308));
      xr = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else xr = xr.next = t;
    return n;
  }
  var i0 = typeof AbortController < "u" ? AbortController : function() {
    var e = [], t = this.signal = {
      aborted: !1,
      addEventListener: function(n, i) {
        e.push(i);
      }
    };
    this.abort = function() {
      t.aborted = !0, e.forEach(function(n) {
        return n();
      });
    };
  }, a0 = r.unstable_scheduleCallback, r0 = r.unstable_NormalPriority, wn = {
    $$typeof: Tt,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Lf() {
    return {
      controller: new i0(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function ju(e) {
    e.refCount--, e.refCount === 0 && a0(r0, function() {
      e.controller.abort();
    });
  }
  function _m(e, t) {
    if ((e.pendingLanes & 4194048) !== 0) {
      var n = e.transitionTypes;
      for (n === null && (n = e.transitionTypes = []), e = 0; e < t.length; e++) {
        var i = t[e];
        n.indexOf(i) === -1 && n.push(i);
      }
    }
  }
  var Bu = null;
  function s0(e) {
    var t = e.transitionTypes;
    return e.transitionTypes = null, t;
  }
  var Uu = null, Hf = 0, Ks = 0, Cl = null;
  function l0(e, t) {
    if (Uu === null) {
      var n = Uu = [];
      Hf = 0, Ks = nh(), Cl = {
        status: "pending",
        value: void 0,
        then: function(i) {
          n.push(i);
        }
      };
    }
    return Hf++, t.then(Sm, Sm), t;
  }
  function Sm() {
    if (--Hf === 0 && (Bu = null, Uu !== null)) {
      Cl !== null && (Cl.status = "fulfilled");
      var e = Uu;
      Uu = null, Ks = 0, Cl = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function u0(e, t) {
    var n = [], i = {
      status: "pending",
      value: null,
      reason: null,
      then: function(l) {
        n.push(l);
      }
    };
    return e.then(
      function() {
        i.status = "fulfilled", i.value = t;
        for (var l = 0; l < n.length; l++) (0, n[l])(t);
      },
      function(l) {
        for (i.status = "rejected", i.reason = l, l = 0; l < n.length; l++)
          (0, n[l])(void 0);
      }
    ), i;
  }
  var xm = Ye.S;
  Ye.S = function(e, t) {
    if (mv = Mn(), typeof t == "object" && t !== null && typeof t.then == "function" && l0(e, t), Bu !== null)
      for (var n = Ql; n !== null; )
        _m(n, Bu), n = n.next;
    if (n = e.types, n !== null) {
      for (var i = Ql; i !== null; )
        _m(i, n), i = i.next;
      if (Ks !== 0) {
        i = Bu, i === null && (i = Bu = []);
        for (var l = 0; l < n.length; l++) {
          var o = n[l];
          i.indexOf(o) === -1 && i.push(o);
        }
      }
    }
    xm !== null && xm(e, t);
  };
  var Gs = yn(null);
  function qf() {
    var e = Gs.current;
    return e !== null ? e : $t.pooledCache;
  }
  function Qo(e, t) {
    t === null ? Nt(Gs, Gs.current) : Nt(Gs, t.pool);
  }
  function Tm() {
    var e = qf();
    return e === null ? null : { parent: wn._currentValue, pool: e };
  }
  var Il = Error(u(460)), Yf = Error(u(474)), $o = Error(u(542)), Fo = { then: function() {
  } };
  function Am(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function Em(e, t, n) {
    switch (n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then(vi, vi), t = n), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, Mm(e), e === void 0 && !("reason" in t) ? Error(u(600)) : e;
      default:
        if (typeof t.status == "string") t.then(vi, vi);
        else {
          if (e = $t, e !== null && 100 < e.shellSuspendCounter)
            throw Error(u(482));
          e = t, e.status = "pending", e.then(
            function(i) {
              if (t.status === "pending") {
                var l = t;
                l.status = "fulfilled", l.value = i;
              }
            },
            function(i) {
              if (t.status === "pending") {
                var l = t;
                l.status = "rejected", l.reason = i;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw e = t.reason, Mm(e), e;
        }
        throw Zs = t, Il;
    }
  }
  function Xs(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (n) {
      throw n !== null && typeof n == "object" && typeof n.then == "function" ? (Zs = n, Il) : n;
    }
  }
  var Zs = null;
  function km() {
    if (Zs === null) throw Error(u(459));
    var e = Zs;
    return Zs = null, e;
  }
  function Mm(e) {
    if (e === Il || e === $o)
      throw Error(u(483));
  }
  var Rl = null, Lu = 0;
  function Po(e) {
    var t = Lu;
    return Lu += 1, Rl === null && (Rl = []), Em(Rl, e, t);
  }
  function Wr(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function Jo(e, t) {
    throw t.$$typeof === ye ? Error(u(525)) : (e = Object.prototype.toString.call(t), Error(
      u(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function Om(e) {
    function t(H, j) {
      if (e) {
        var G = H.deletions;
        G === null ? (H.deletions = [j], H.flags |= 16) : G.push(j);
      }
    }
    function n(H, j) {
      if (!e) return null;
      for (; j !== null; )
        t(H, j), j = j.sibling;
      return null;
    }
    function i(H) {
      for (var j = /* @__PURE__ */ new Map(); H !== null; )
        H.key === null ? j.set(H.index, H) : j.set(H.key, H), H = H.sibling;
      return j;
    }
    function l(H, j) {
      return H = Z(H, j), H.index = 0, H.sibling = null, H;
    }
    function o(H, j, G) {
      return H.index = G, e ? (G = H.alternate, G !== null ? (G = G.index, G < j ? (H.flags |= 2, j) : G) : (H.flags |= 134217730, j)) : (H.flags |= 1048576, j);
    }
    function g(H) {
      return e && H.alternate === null && (H.flags |= 134217730), H;
    }
    function T(H, j, G, le) {
      return j === null || j.tag !== 6 ? (j = F(G, H.mode, le), j.return = H, j) : (j = l(j, G), j.return = H, j);
    }
    function R(H, j, G, le) {
      var Ve = G.type;
      return Ve === Me ? (H = J(
        H,
        j,
        G.props.children,
        le,
        G.key
      ), Wr(H, G), H) : j !== null && (j.elementType === Ve || typeof Ve == "object" && Ve !== null && Ve.$$typeof === ge && Xs(Ve) === j.type) ? (j = l(j, G.props), Wr(j, G), j.return = H, j) : (j = oe(
        G.type,
        G.key,
        G.props,
        null,
        H.mode,
        le
      ), Wr(j, G), j.return = H, j);
    }
    function q(H, j, G, le) {
      return j === null || j.tag !== 4 || j.stateNode.containerInfo !== G.containerInfo || j.stateNode.implementation !== G.implementation ? (j = ee(G, H.mode, le), j.return = H, j) : (j = l(j, G.children || []), j.return = H, j);
    }
    function J(H, j, G, le, Ve) {
      return j === null || j.tag !== 7 ? (j = Y(
        G,
        H.mode,
        le,
        Ve
      ), j.return = H, j) : (j = l(j, G), j.return = H, j);
    }
    function ue(H, j, G) {
      if (typeof j == "string" && j !== "" || typeof j == "number" || typeof j == "bigint")
        return j = F(
          "" + j,
          H.mode,
          G
        ), j.return = H, j;
      if (typeof j == "object" && j !== null) {
        switch (j.$$typeof) {
          case Ue:
            return G = oe(
              j.type,
              j.key,
              j.props,
              null,
              H.mode,
              G
            ), Wr(G, j), G.return = H, G;
          case $e:
            return j = ee(
              j,
              H.mode,
              G
            ), j.return = H, j;
          case ge:
            return j = Xs(j), ue(H, j, G);
        }
        if (_t(j) || Le(j))
          return j = Y(
            j,
            H.mode,
            G,
            null
          ), j.return = H, j;
        if (typeof j.then == "function")
          return ue(H, Po(j), G);
        if (j.$$typeof === Tt)
          return ue(
            H,
            Zo(H, j),
            G
          );
        Jo(H, j);
      }
      return null;
    }
    function U(H, j, G, le) {
      var Ve = j !== null ? j.key : null;
      if (typeof G == "string" && G !== "" || typeof G == "number" || typeof G == "bigint")
        return Ve !== null ? null : T(H, j, "" + G, le);
      if (typeof G == "object" && G !== null) {
        switch (G.$$typeof) {
          case Ue:
            return G.key === Ve ? R(H, j, G, le) : null;
          case $e:
            return G.key === Ve ? q(H, j, G, le) : null;
          case ge:
            return G = Xs(G), U(H, j, G, le);
        }
        if (_t(G) || Le(G))
          return Ve !== null ? null : J(H, j, G, le, null);
        if (typeof G.then == "function")
          return U(
            H,
            j,
            Po(G),
            le
          );
        if (G.$$typeof === Tt)
          return U(
            H,
            j,
            Zo(H, G),
            le
          );
        Jo(H, G);
      }
      return null;
    }
    function Q(H, j, G, le, Ve) {
      if (typeof le == "string" && le !== "" || typeof le == "number" || typeof le == "bigint")
        return H = H.get(G) || null, T(j, H, "" + le, Ve);
      if (typeof le == "object" && le !== null) {
        switch (le.$$typeof) {
          case Ue:
            return H = H.get(
              le.key === null ? G : le.key
            ) || null, R(j, H, le, Ve);
          case $e:
            return H = H.get(
              le.key === null ? G : le.key
            ) || null, q(j, H, le, Ve);
          case ge:
            return le = Xs(le), Q(
              H,
              j,
              G,
              le,
              Ve
            );
        }
        if (_t(le) || Le(le))
          return H = H.get(G) || null, J(j, H, le, Ve, null);
        if (typeof le.then == "function")
          return Q(
            H,
            j,
            G,
            Po(le),
            Ve
          );
        if (le.$$typeof === Tt)
          return Q(
            H,
            j,
            G,
            Zo(j, le),
            Ve
          );
        Jo(j, le);
      }
      return null;
    }
    function Ce(H, j, G, le) {
      for (var Ve = null, Ct = null, nt = j, lt = j = 0, Rn = null; nt !== null && lt < G.length; lt++) {
        nt.index > lt ? (Rn = nt, nt = null) : Rn = nt.sibling;
        var Dt = U(
          H,
          nt,
          G[lt],
          le
        );
        if (Dt === null) {
          nt === null && (nt = Rn);
          break;
        }
        e && nt && Dt.alternate === null && t(H, nt), j = o(Dt, j, lt), Ct === null ? Ve = Dt : Ct.sibling = Dt, Ct = Dt, nt = Rn;
      }
      if (lt === G.length)
        return n(H, nt), ot && tt(H, lt), Ve;
      if (nt === null) {
        for (; lt < G.length; lt++)
          nt = ue(H, G[lt], le), nt !== null && (j = o(
            nt,
            j,
            lt
          ), Ct === null ? Ve = nt : Ct.sibling = nt, Ct = nt);
        return ot && tt(H, lt), Ve;
      }
      for (nt = i(nt); lt < G.length; lt++)
        Rn = Q(
          nt,
          H,
          lt,
          G[lt],
          le
        ), Rn !== null && (e && (Dt = Rn.alternate, Dt !== null && nt.delete(Dt.key === null ? lt : Dt.key)), j = o(
          Rn,
          j,
          lt
        ), Ct === null ? Ve = Rn : Ct.sibling = Rn, Ct = Rn);
      return e && nt.forEach(function(ys) {
        return t(H, ys);
      }), ot && tt(H, lt), Ve;
    }
    function Qe(H, j, G, le) {
      if (G == null) throw Error(u(151));
      for (var Ve = null, Ct = null, nt = j, lt = j = 0, Rn = null, Dt = G.next(); nt !== null && !Dt.done; lt++, Dt = G.next()) {
        nt.index > lt ? (Rn = nt, nt = null) : Rn = nt.sibling;
        var ys = U(H, nt, Dt.value, le);
        if (ys === null) {
          nt === null && (nt = Rn);
          break;
        }
        e && nt && ys.alternate === null && t(H, nt), j = o(ys, j, lt), Ct === null ? Ve = ys : Ct.sibling = ys, Ct = ys, nt = Rn;
      }
      if (Dt.done)
        return n(H, nt), ot && tt(H, lt), Ve;
      if (nt === null) {
        for (; !Dt.done; lt++, Dt = G.next())
          Dt = ue(H, Dt.value, le), Dt !== null && (j = o(Dt, j, lt), Ct === null ? Ve = Dt : Ct.sibling = Dt, Ct = Dt);
        return ot && tt(H, lt), Ve;
      }
      for (nt = i(nt); !Dt.done; lt++, Dt = G.next())
        Dt = Q(nt, H, lt, Dt.value, le), Dt !== null && (e && (Rn = Dt.alternate, Rn !== null && nt.delete(
          Rn.key === null ? lt : Rn.key
        )), j = o(Dt, j, lt), Ct === null ? Ve = Dt : Ct.sibling = Dt, Ct = Dt);
      return e && nt.forEach(function(Yb) {
        return t(H, Yb);
      }), ot && tt(H, lt), Ve;
    }
    function yt(H, j, G, le) {
      if (typeof G == "object" && G !== null && G.type === Me && G.key === null && G.props.ref === void 0 && (G = G.props.children), typeof G == "object" && G !== null) {
        switch (G.$$typeof) {
          case Ue:
            e: {
              for (var Ve = G.key; j !== null; ) {
                if (j.key === Ve) {
                  if (Ve = G.type, Ve === Me) {
                    if (j.tag === 7) {
                      n(
                        H,
                        j.sibling
                      ), le = l(
                        j,
                        G.props.children
                      ), Wr(le, G), le.return = H, H = le;
                      break e;
                    }
                  } else if (j.elementType === Ve || typeof Ve == "object" && Ve !== null && Ve.$$typeof === ge && Xs(Ve) === j.type) {
                    n(
                      H,
                      j.sibling
                    ), le = l(j, G.props), Wr(le, G), le.return = H, H = le;
                    break e;
                  }
                  n(H, j);
                  break;
                } else t(H, j);
                j = j.sibling;
              }
              G.type === Me ? (le = Y(
                G.props.children,
                H.mode,
                le,
                G.key
              ), Wr(le, G), le.return = H, H = le) : (le = oe(
                G.type,
                G.key,
                G.props,
                null,
                H.mode,
                le
              ), Wr(le, G), le.return = H, H = le);
            }
            return g(H);
          case $e:
            e: {
              for (Ve = G.key; j !== null; ) {
                if (j.key === Ve)
                  if (j.tag === 4 && j.stateNode.containerInfo === G.containerInfo && j.stateNode.implementation === G.implementation) {
                    n(
                      H,
                      j.sibling
                    ), le = l(j, G.children || []), le.return = H, H = le;
                    break e;
                  } else {
                    n(H, j);
                    break;
                  }
                else t(H, j);
                j = j.sibling;
              }
              le = ee(G, H.mode, le), le.return = H, H = le;
            }
            return g(H);
          case ge:
            return G = Xs(G), yt(
              H,
              j,
              G,
              le
            );
        }
        if (_t(G))
          return Ce(
            H,
            j,
            G,
            le
          );
        if (Le(G)) {
          if (Ve = Le(G), typeof Ve != "function") throw Error(u(150));
          return G = Ve.call(G), Qe(
            H,
            j,
            G,
            le
          );
        }
        if (typeof G.then == "function")
          return yt(
            H,
            j,
            Po(G),
            le
          );
        if (G.$$typeof === Tt)
          return yt(
            H,
            j,
            Zo(H, G),
            le
          );
        Jo(H, G);
      }
      return typeof G == "string" && G !== "" || typeof G == "number" || typeof G == "bigint" ? (G = "" + G, j !== null && j.tag === 6 ? (n(H, j.sibling), le = l(j, G), le.return = H, H = le) : (n(H, j), le = F(G, H.mode, le), le.return = H, H = le), g(H)) : n(H, j);
    }
    return function(H, j, G, le) {
      try {
        Lu = 0;
        var Ve = yt(
          H,
          j,
          G,
          le
        );
        return Rl = null, Ve;
      } catch (nt) {
        if (nt === Il || nt === $o) throw nt;
        var Ct = N(29, nt, null, H.mode);
        return Ct.lanes = le, Ct.return = H, Ct;
      }
    };
  }
  var Qs = Om(!0), wm = Om(!1), es = !1;
  function Vf(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Kf(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function ts(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function ns(e, t, n) {
    var i = e.updateQueue;
    if (i === null) return null;
    if (i = i.shared, (qt & 2) !== 0) {
      var l = i.pending;
      return l === null ? t.next = t : (t.next = l.next, l.next = t), i.pending = t, t = k(e), S(e, null, n), t;
    }
    return h(e, i, t, n), k(e);
  }
  function Hu(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194048) !== 0)) {
      var i = t.lanes;
      i &= e.pendingLanes, n |= i, t.lanes = n, Ea(e, n);
    }
  }
  function Gf(e, t) {
    var n = e.updateQueue, i = e.alternate;
    if (i !== null && (i = i.updateQueue, n === i)) {
      var l = null, o = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var g = {
            lane: n.lane,
            tag: n.tag,
            payload: n.payload,
            callback: null,
            next: null
          };
          o === null ? l = o = g : o = o.next = g, n = n.next;
        } while (n !== null);
        o === null ? l = o = t : o = o.next = t;
      } else l = o = t;
      n = {
        baseState: i.baseState,
        firstBaseUpdate: l,
        lastBaseUpdate: o,
        shared: i.shared,
        callbacks: i.callbacks
      }, e.updateQueue = n;
      return;
    }
    e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
  }
  var Xf = !1;
  function qu() {
    if (Xf) {
      var e = Cl;
      if (e !== null) throw e;
    }
  }
  function Yu(e, t, n, i) {
    Xf = !1;
    var l = e.updateQueue;
    es = !1;
    var o = l.firstBaseUpdate, g = l.lastBaseUpdate, T = l.shared.pending;
    if (T !== null) {
      l.shared.pending = null;
      var R = T, q = R.next;
      R.next = null, g === null ? o = q : g.next = q, g = R;
      var J = e.alternate;
      J !== null && (J = J.updateQueue, T = J.lastBaseUpdate, T !== g && (T === null ? J.firstBaseUpdate = q : T.next = q, J.lastBaseUpdate = R));
    }
    if (o !== null) {
      var ue = l.baseState;
      g = 0, J = q = R = null, T = o;
      do {
        var U = T.lane & -536870913, Q = U !== T.lane;
        if (Q ? (wt & U) === U : (i & U) === U) {
          U !== 0 && U === Ks && (Xf = !0), J !== null && (J = J.next = {
            lane: 0,
            tag: T.tag,
            payload: T.payload,
            callback: null,
            next: null
          });
          e: {
            var Ce = e, Qe = T;
            U = t;
            var yt = n;
            switch (Qe.tag) {
              case 1:
                if (Ce = Qe.payload, typeof Ce == "function") {
                  ue = Ce.call(yt, ue, U);
                  break e;
                }
                ue = Ce;
                break e;
              case 3:
                Ce.flags = Ce.flags & -65537 | 128;
              case 0:
                if (Ce = Qe.payload, U = typeof Ce == "function" ? Ce.call(yt, ue, U) : Ce, U == null) break e;
                ue = Te({}, ue, U);
                break e;
              case 2:
                es = !0;
            }
          }
          U = T.callback, U !== null && (e.flags |= 64, Q && (e.flags |= 8192), Q = l.callbacks, Q === null ? l.callbacks = [U] : Q.push(U));
        } else
          Q = {
            lane: U,
            tag: T.tag,
            payload: T.payload,
            callback: T.callback,
            next: null
          }, J === null ? (q = J = Q, R = ue) : J = J.next = Q, g |= U;
        if (T = T.next, T === null) {
          if (T = l.shared.pending, T === null)
            break;
          Q = T, T = Q.next, Q.next = null, l.lastBaseUpdate = Q, l.shared.pending = null;
        }
      } while (!0);
      J === null && (R = ue), l.baseState = R, l.firstBaseUpdate = q, l.lastBaseUpdate = J, o === null && (l.shared.lanes = 0), os |= g, e.lanes = g, e.memoizedState = ue;
    }
  }
  function Cm(e, t) {
    if (typeof e != "function")
      throw Error(u(191, e));
    e.call(t);
  }
  function Im(e, t) {
    var n = e.callbacks;
    if (n !== null)
      for (e.callbacks = null, e = 0; e < n.length; e++)
        Cm(n[e], t);
  }
  var is = yn(null), Wo = yn(0);
  function Rm(e, t) {
    e = Or, Nt(Wo, e), Nt(is, t), Or = e | t.baseLanes;
  }
  function Zf() {
    Nt(Wo, Or), Nt(is, is.current);
  }
  function Qf() {
    Or = Wo.current, Xt(is), Xt(Wo);
  }
  var Fn = yn(null), oi = null;
  function as(e) {
    var t = e.alternate;
    Nt(Pn, Pn.current & 1), Nt(Fn, e), oi === null && (t === null || is.current !== null || t.memoizedState !== null) && (oi = e);
  }
  function $f(e) {
    Nt(Pn, Pn.current), Nt(Fn, e), oi === null && (oi = e);
  }
  function Dm(e) {
    e.tag === 22 ? (Nt(Pn, Pn.current), Nt(Fn, e), oi === null && (oi = e)) : rs();
  }
  function rs() {
    Nt(Pn, Pn.current), Nt(Fn, Fn.current);
  }
  function Qi(e) {
    Xt(Fn), oi === e && (oi = null), Xt(Pn);
  }
  var Pn = yn(0);
  function Vu(e, t) {
    Nt(Fn, Fn.current), Nt(Pn, t);
  }
  function Ff(e) {
    Xt(Pn), Xt(Fn), oi === e && (oi = null);
  }
  function ec(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var n = t.memoizedState;
        if (n !== null && (n = n.dehydrated, n === null || yh(n) || bh(n)))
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
  var Ar = 0, gt = null, Zt = null, Cn = null, tc = !1, Dl = !1, $s = !1, nc = 0, Ku = 0, Nl = null, o0 = 0;
  function vn() {
    throw Error(u(321));
  }
  function Pf(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++)
      if (!gi(e[n], t[n])) return !1;
    return !0;
  }
  function Jf(e, t, n, i, l, o) {
    return Ar = o, gt = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, Ye.H = e === null || e.memoizedState === null ? vp : gp, $s = !1, o = n(i, l), $s = !1, Dl && (o = zm(
      t,
      n,
      i,
      l
    )), Nm(e), o;
  }
  function Nm(e) {
    Ye.H = oc;
    var t = Zt !== null && Zt.next !== null;
    if (Ar = 0, Cn = Zt = gt = null, tc = !1, Ku = 0, Nl = null, t) throw Error(u(300));
    e === null || In || (e = e.dependencies, e !== null && Xo(e) && (In = !0));
  }
  function zm(e, t, n, i) {
    gt = e;
    var l = 0;
    do {
      if (Dl && (Nl = null), Ku = 0, Dl = !1, 25 <= l) throw Error(u(301));
      if (l += 1, Cn = Zt = null, e.updateQueue != null) {
        var o = e.updateQueue;
        o.lastEffect = null, o.events = null, o.stores = null, o.memoCache != null && (o.memoCache.index = 0);
      }
      Ye.H = g0, o = t(n, i);
    } while (Dl);
    return o;
  }
  function c0() {
    var e = Ye.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? Gu(t) : t, e = e.useState()[0], (Zt !== null ? Zt.memoizedState : null) !== e && (gt.flags |= 1024), t;
  }
  function Wf() {
    var e = nc !== 0;
    return nc = 0, e;
  }
  function ed(e, t, n) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
  }
  function td(e) {
    if (tc) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      tc = !1;
    }
    Ar = 0, Cn = Zt = gt = null, Dl = !1, Ku = nc = 0, Nl = null;
  }
  function bi() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Cn === null ? gt.memoizedState = Cn = e : Cn = Cn.next = e, Cn;
  }
  function Tn() {
    if (Zt === null) {
      var e = gt.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Zt.next;
    var t = Cn === null ? gt.memoizedState : Cn.next;
    if (t !== null)
      Cn = t, Zt = e;
    else {
      if (e === null)
        throw gt.alternate === null ? Error(u(467)) : Error(u(310));
      Zt = e, e = {
        memoizedState: Zt.memoizedState,
        baseState: Zt.baseState,
        baseQueue: Zt.baseQueue,
        queue: Zt.queue,
        next: null
      }, Cn === null ? gt.memoizedState = Cn = e : Cn = Cn.next = e;
    }
    return Cn;
  }
  function ic() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Gu(e) {
    var t = Ku;
    return Ku += 1, Nl === null && (Nl = []), e = Em(Nl, e, t), t = gt, (Cn === null ? t.memoizedState : Cn.next) === null && (t = t.alternate, Ye.H = t === null || t.memoizedState === null ? vp : gp), e;
  }
  function ac(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return Gu(e);
      if (e.$$typeof === fe) return;
      if (e.$$typeof === Tt) return $n(e);
    }
    throw Error(u(438, String(e)));
  }
  function nd(e) {
    var t = null, n = gt.updateQueue;
    if (n !== null && (t = n.memoCache), t == null) {
      var i = gt.alternate;
      i !== null && (i = i.updateQueue, i !== null && (i = i.memoCache, i != null && (t = {
        data: i.data.map(function(l) {
          return l.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), n === null && (n = ic(), gt.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0)
      for (n = t.data[t.index] = Array(e), i = 0; i < e; i++)
        n[i] = Ut;
    return t.index++, n;
  }
  function Er(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function rc(e) {
    var t = Tn();
    return id(t, Zt, e);
  }
  function id(e, t, n) {
    var i = e.queue;
    if (i === null) throw Error(u(311));
    i.lastRenderedReducer = n;
    var l = e.baseQueue, o = i.pending;
    if (o !== null) {
      if (l !== null) {
        var g = l.next;
        l.next = o.next, o.next = g;
      }
      t.baseQueue = l = o, i.pending = null;
    }
    if (o = e.baseState, l === null) e.memoizedState = o;
    else {
      t = l.next;
      var T = g = null, R = null, q = t, J = !1;
      do {
        var ue = q.lane & -536870913;
        if (ue !== q.lane ? (wt & ue) === ue : (Ar & ue) === ue) {
          var U = q.revertLane;
          if (U === 0)
            R !== null && (R = R.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: q.action,
              hasEagerState: q.hasEagerState,
              eagerState: q.eagerState,
              next: null
            }), ue === Ks && (J = !0);
          else if ((Ar & U) === U) {
            q = q.next, U === Ks && (J = !0);
            continue;
          } else
            ue = {
              lane: 0,
              revertLane: q.revertLane,
              gesture: null,
              action: q.action,
              hasEagerState: q.hasEagerState,
              eagerState: q.eagerState,
              next: null
            }, R === null ? (T = R = ue, g = o) : R = R.next = ue, gt.lanes |= U, os |= U;
          ue = q.action, $s && n(o, ue), o = q.hasEagerState ? q.eagerState : n(o, ue);
        } else
          U = {
            lane: ue,
            revertLane: q.revertLane,
            gesture: q.gesture,
            action: q.action,
            hasEagerState: q.hasEagerState,
            eagerState: q.eagerState,
            next: null
          }, R === null ? (T = R = U, g = o) : R = R.next = U, gt.lanes |= ue, os |= ue;
        q = q.next;
      } while (q !== null && q !== t);
      if (R === null ? g = o : R.next = T, !gi(o, e.memoizedState) && (In = !0, J && (n = Cl, n !== null)))
        throw n;
      e.memoizedState = o, e.baseState = g, e.baseQueue = R, i.lastRenderedState = o;
    }
    return l === null && (i.lanes = 0), [e.memoizedState, i.dispatch];
  }
  function ad(e) {
    var t = Tn(), n = t.queue;
    if (n === null) throw Error(u(311));
    n.lastRenderedReducer = e;
    var i = n.dispatch, l = n.pending, o = t.memoizedState;
    if (l !== null) {
      n.pending = null;
      var g = l = l.next;
      do
        o = e(o, g.action), g = g.next;
      while (g !== l);
      gi(o, t.memoizedState) || (In = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
    }
    return [o, i];
  }
  function jm(e, t, n) {
    var i = gt, l = Tn(), o = ot;
    if (o) {
      if (n === void 0) throw Error(u(407));
      n = n();
    } else n = t();
    var g = !gi(
      (Zt || l).memoizedState,
      n
    );
    if (g && (l.memoizedState = n, In = !0), l = l.queue, ld(Lm.bind(null, i, l, e), [
      e
    ]), e = l.getSnapshot !== t || g || Cn !== null && (Cn.memoizedState.tag & 1) !== 0, zl(
      e ? 9 : 8,
      { destroy: void 0 },
      Um.bind(null, i, l, n, t),
      null
    ), e) {
      if (i.flags |= 2048, $t === null) throw Error(u(349));
      o || (Ar & 127) !== 0 || Bm(i, t, n);
    }
    return n;
  }
  function Bm(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = gt.updateQueue, t === null ? (t = ic(), gt.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function Um(e, t, n, i) {
    t.value = n, t.getSnapshot = i, Hm(t) && qm(e);
  }
  function Lm(e, t, n) {
    return n(function() {
      Hm(t) && qm(e);
    });
  }
  function Hm(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !gi(e, n);
    } catch {
      return !0;
    }
  }
  function qm(e) {
    var t = b(e, 2);
    t !== null && Bi(t, e, 2);
  }
  function rd(e) {
    var t = bi();
    if (typeof e == "function") {
      var n = e;
      if (e = n(), $s) {
        bn(!0);
        try {
          n();
        } finally {
          bn(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = e, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Er,
      lastRenderedState: e
    }, t;
  }
  function Ym(e, t, n, i) {
    return e.baseState = n, id(
      e,
      Zt,
      typeof i == "function" ? i : Er
    );
  }
  function f0(e, t, n, i, l) {
    if (uc(e)) throw Error(u(485));
    if (e = t.action, e !== null) {
      var o = {
        payload: l,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(g) {
          o.listeners.push(g);
        }
      };
      Ye.T !== null ? n(!0) : o.isTransition = !1, i(o), n = t.pending, n === null ? (o.next = t.pending = o, Vm(t, o)) : (o.next = n.next, t.pending = n.next = o);
    }
  }
  function Vm(e, t) {
    var n = t.action, i = t.payload, l = e.state;
    if (t.isTransition) {
      var o = Ye.T, g = {};
      g.types = o !== null ? o.types : null, Ye.T = g;
      try {
        var T = n(l, i), R = Ye.S;
        R !== null && R(g, T), Km(e, t, T);
      } catch (q) {
        sd(e, t, q);
      } finally {
        o !== null && g.types !== null && (o.types = g.types), Ye.T = o;
      }
    } else
      try {
        o = n(l, i), Km(e, t, o);
      } catch (q) {
        sd(e, t, q);
      }
  }
  function Km(e, t, n) {
    n !== null && typeof n == "object" && typeof n.then == "function" ? n.then(
      function(i) {
        Gm(e, t, i);
      },
      function(i) {
        return sd(e, t, i);
      }
    ) : Gm(e, t, n);
  }
  function Gm(e, t, n) {
    t.status = "fulfilled", t.value = n, Xm(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, Vm(e, n)));
  }
  function sd(e, t, n) {
    var i = e.pending;
    if (e.pending = null, i !== null) {
      i = i.next;
      do
        t.status = "rejected", t.reason = n, Xm(t), t = t.next;
      while (t !== i);
    }
    e.action = null;
  }
  function Xm(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function Zm(e, t) {
    return t;
  }
  function Qm(e, t) {
    if (ot) {
      var n = $t.formState;
      if (n !== null) {
        e: {
          var i = gt;
          if (ot) {
            if (vt) {
              t: {
                for (var l = vt, o = nn; l.nodeType !== 8; ) {
                  if (!o) {
                    l = null;
                    break t;
                  }
                  if (l = pa(
                    l.nextSibling
                  ), l === null) {
                    l = null;
                    break t;
                  }
                }
                o = l.data, l = o === "F!" || o === "F" ? l : null;
              }
              if (l) {
                vt = pa(
                  l.nextSibling
                ), i = l.data === "F!";
                break e;
              }
            }
            ui(i);
          }
          i = !1;
        }
        i && (t = n[0]);
      }
    }
    return n = bi(), n.memoizedState = n.baseState = t, i = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Zm,
      lastRenderedState: t
    }, n.queue = i, n = hp.bind(
      null,
      gt,
      i
    ), i.dispatch = n, i = rd(!1), o = dd.bind(
      null,
      gt,
      !1,
      i.queue
    ), i = bi(), l = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, i.queue = l, n = f0.bind(
      null,
      gt,
      l,
      o,
      n
    ), l.dispatch = n, i.memoizedState = e, [t, n, !1];
  }
  function $m(e) {
    var t = Tn();
    return Fm(t, Zt, e);
  }
  function Fm(e, t, n) {
    if (t = id(
      e,
      t,
      Zm
    )[0], e = rc(Er)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var i = Gu(t);
      } catch (g) {
        throw g === Il ? $o : g;
      }
    else i = t;
    t = Tn();
    var l = t.queue, o = l.dispatch;
    return n !== t.memoizedState && (gt.flags |= 2048, zl(
      9,
      { destroy: void 0 },
      d0.bind(null, l, n),
      null
    )), [i, o, e];
  }
  function d0(e, t) {
    e.action = t;
  }
  function Pm(e) {
    var t = Tn(), n = Zt;
    if (n !== null)
      return Fm(t, n, e);
    Tn(), t = t.memoizedState, n = Tn();
    var i = n.queue.dispatch;
    return n.memoizedState = e, [t, i, !1];
  }
  function zl(e, t, n, i) {
    return e = { tag: e, create: n, deps: i, inst: t, next: null }, t = gt.updateQueue, t === null && (t = ic(), gt.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (i = n.next, n.next = e, e.next = i, t.lastEffect = e), e;
  }
  function Jm() {
    return Tn().memoizedState;
  }
  function sc(e, t, n, i) {
    var l = bi();
    gt.flags |= e, l.memoizedState = zl(
      1 | t,
      { destroy: void 0 },
      n,
      i === void 0 ? null : i
    );
  }
  function lc(e, t, n, i) {
    var l = Tn();
    i = i === void 0 ? null : i;
    var o = l.memoizedState.inst;
    Zt !== null && i !== null && Pf(i, Zt.memoizedState.deps) ? l.memoizedState = zl(t, o, n, i) : (gt.flags |= e, l.memoizedState = zl(
      1 | t,
      o,
      n,
      i
    ));
  }
  function Wm(e, t) {
    sc(8390656, 8, e, t);
  }
  function ld(e, t) {
    lc(2048, 8, e, t);
  }
  function h0(e) {
    gt.flags |= 4;
    var t = gt.updateQueue;
    if (t === null)
      t = ic(), gt.updateQueue = t, t.events = [e];
    else {
      var n = t.events;
      n === null ? t.events = [e] : n.push(e);
    }
  }
  function ep(e) {
    var t = Tn().memoizedState;
    return h0({ ref: t, nextImpl: e }), function() {
      if ((qt & 2) !== 0) throw Error(u(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function tp(e, t) {
    return lc(4, 2, e, t);
  }
  function np(e, t) {
    return lc(4, 4, e, t);
  }
  function ip(e, t) {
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
  function ap(e, t, n) {
    n = n != null ? n.concat([e]) : null, lc(4, 4, ip.bind(null, t, e), n);
  }
  function ud() {
  }
  function rp(e, t) {
    var n = Tn();
    t = t === void 0 ? null : t;
    var i = n.memoizedState;
    return t !== null && Pf(t, i[1]) ? i[0] : (n.memoizedState = [e, t], e);
  }
  function sp(e, t) {
    var n = Tn();
    t = t === void 0 ? null : t;
    var i = n.memoizedState;
    if (t !== null && Pf(t, i[1]))
      return i[0];
    if (i = e(), $s) {
      bn(!0);
      try {
        e();
      } finally {
        bn(!1);
      }
    }
    return n.memoizedState = [i, t], i;
  }
  function od(e, t, n) {
    return n === void 0 || (Ar & 1073741824) !== 0 && (wt & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = n, e = vv(), gt.lanes |= e, os |= e, n);
  }
  function lp(e, t, n, i) {
    return gi(n, t) ? n : is.current !== null ? (e = od(e, n, i), gi(e, t) || (In = !0), e) : (Ar & 106) === 0 || (Ar & 1073741824) !== 0 && (wt & 261930) === 0 ? (In = !0, e.memoizedState = n) : (e = vv(), gt.lanes |= e, os |= e, t);
  }
  function up(e, t, n, i, l) {
    var o = it.p;
    it.p = o !== 0 && 8 > o ? o : 8;
    var g = Ye.T, T = {};
    T.types = g !== null ? g.types : null, Ye.T = T, dd(e, !1, t, n);
    try {
      var R = l(), q = Ye.S;
      if (q !== null && q(T, R), R !== null && typeof R == "object" && typeof R.then == "function") {
        var J = u0(
          R,
          i
        );
        Xu(
          e,
          t,
          J,
          Ji(e)
        );
      } else
        Xu(
          e,
          t,
          i,
          Ji(e)
        );
    } catch (ue) {
      Xu(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: ue },
        Ji()
      );
    } finally {
      it.p = o, g !== null && T.types !== null && (g.types = T.types), Ye.T = g;
    }
  }
  function m0() {
  }
  function cd(e, t, n, i) {
    if (e.tag !== 5) throw Error(u(476));
    var l = op(e).queue;
    up(
      e,
      l,
      t,
      cn,
      n === null ? m0 : function() {
        return cp(e), n(i);
      }
    );
  }
  function op(e) {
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
        lastRenderedReducer: Er,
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
        lastRenderedReducer: Er,
        lastRenderedState: n
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function cp(e) {
    var t = op(e);
    t.next === null && (t = e.alternate.memoizedState), Xu(
      e,
      t.next.queue,
      {},
      Ji()
    );
  }
  function fd() {
    return $n(eu);
  }
  function fp() {
    return Tn().memoizedState;
  }
  function dp() {
    return Tn().memoizedState;
  }
  function p0(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var n = Ji();
          e = ts(n);
          var i = ns(t, e, n);
          i !== null && (Bi(i, t, n), Hu(i, t, n)), t = { cache: Lf() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function v0(e, t, n) {
    var i = Ji();
    n = {
      lane: i,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, uc(e) ? mp(t, n) : (n = p(e, t, n, i), n !== null && (Bi(n, e, i), pp(n, t, i)));
  }
  function hp(e, t, n) {
    var i = Ji();
    Xu(e, t, n, i);
  }
  function Xu(e, t, n, i) {
    var l = {
      lane: i,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (uc(e)) mp(t, l);
    else {
      var o = e.alternate;
      if (e.lanes === 0 && (o === null || o.lanes === 0) && (o = t.lastRenderedReducer, o !== null))
        try {
          var g = t.lastRenderedState, T = o(g, n);
          if (l.hasEagerState = !0, l.eagerState = T, gi(T, g))
            return h(e, t, l, 0), $t === null && f(), !1;
        } catch {
        }
      if (n = p(e, t, l, i), n !== null)
        return Bi(n, e, i), pp(n, t, i), !0;
    }
    return !1;
  }
  function dd(e, t, n, i) {
    if (i = {
      lane: 2,
      revertLane: nh(),
      gesture: null,
      action: i,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, uc(e)) {
      if (t) throw Error(u(479));
    } else
      t = p(
        e,
        n,
        i,
        2
      ), t !== null && Bi(t, e, 2);
  }
  function uc(e) {
    var t = e.alternate;
    return e === gt || t !== null && t === gt;
  }
  function mp(e, t) {
    Dl = tc = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function pp(e, t, n) {
    if ((n & 4194048) !== 0) {
      var i = t.lanes;
      i &= e.pendingLanes, n |= i, t.lanes = n, Ea(e, n);
    }
  }
  var oc = {
    readContext: $n,
    use: ac,
    useCallback: vn,
    useContext: vn,
    useEffect: vn,
    useImperativeHandle: vn,
    useLayoutEffect: vn,
    useInsertionEffect: vn,
    useMemo: vn,
    useReducer: vn,
    useRef: vn,
    useState: vn,
    useDebugValue: vn,
    useDeferredValue: vn,
    useTransition: vn,
    useSyncExternalStore: vn,
    useId: vn,
    useHostTransitionStatus: vn,
    useFormState: vn,
    useActionState: vn,
    useOptimistic: vn,
    useMemoCache: vn,
    useCacheRefresh: vn,
    useEffectEvent: vn
  }, vp = {
    readContext: $n,
    use: ac,
    useCallback: function(e, t) {
      return bi().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: $n,
    useEffect: Wm,
    useImperativeHandle: function(e, t, n) {
      n = n != null ? n.concat([e]) : null, sc(
        4194308,
        4,
        ip.bind(null, t, e),
        n
      );
    },
    useLayoutEffect: function(e, t) {
      return sc(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      sc(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var n = bi();
      t = t === void 0 ? null : t;
      var i = e();
      if ($s) {
        bn(!0);
        try {
          e();
        } finally {
          bn(!1);
        }
      }
      return n.memoizedState = [i, t], i;
    },
    useReducer: function(e, t, n) {
      var i = bi();
      if (n !== void 0) {
        var l = n(t);
        if ($s) {
          bn(!0);
          try {
            n(t);
          } finally {
            bn(!1);
          }
        }
      } else l = t;
      return i.memoizedState = i.baseState = l, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: l
      }, i.queue = e, e = e.dispatch = v0.bind(
        null,
        gt,
        e
      ), [i.memoizedState, e];
    },
    useRef: function(e) {
      var t = bi();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = rd(e);
      var t = e.queue, n = hp.bind(null, gt, t);
      return t.dispatch = n, [e.memoizedState, n];
    },
    useDebugValue: ud,
    useDeferredValue: function(e, t) {
      var n = bi();
      return od(n, e, t);
    },
    useTransition: function() {
      var e = rd(!1);
      return e = up.bind(
        null,
        gt,
        e.queue,
        !0,
        !1
      ), bi().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, n) {
      var i = gt, l = bi();
      if (ot) {
        if (n === void 0)
          throw Error(u(407));
        n = n();
      } else {
        if (n = t(), $t === null)
          throw Error(u(349));
        (wt & 127) !== 0 || Bm(i, t, n);
      }
      l.memoizedState = n;
      var o = { value: n, getSnapshot: t };
      return l.queue = o, Wm(Lm.bind(null, i, o, e), [
        e
      ]), i.flags |= 2048, zl(
        9,
        { destroy: void 0 },
        Um.bind(
          null,
          i,
          o,
          n,
          t
        ),
        null
      ), n;
    },
    useId: function() {
      var e = bi(), t = $t.identifierPrefix;
      if (ot) {
        var n = qe, i = Xe;
        n = (i & ~(1 << 32 - De(i) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = nc++, 0 < n && (t += "H" + n.toString(32)), t += "_";
      } else
        n = o0++, t = "_" + t + "r_" + n.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: fd,
    useFormState: Qm,
    useActionState: Qm,
    useOptimistic: function(e) {
      var t = bi();
      t.memoizedState = t.baseState = e;
      var n = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = n, t = dd.bind(
        null,
        gt,
        !0,
        n
      ), n.dispatch = t, [e, t];
    },
    useMemoCache: nd,
    useCacheRefresh: function() {
      return bi().memoizedState = p0.bind(
        null,
        gt
      );
    },
    useEffectEvent: function(e) {
      var t = bi(), n = { impl: e };
      return t.memoizedState = n, function() {
        if ((qt & 2) !== 0)
          throw Error(u(440));
        return n.impl.apply(void 0, arguments);
      };
    }
  }, gp = {
    readContext: $n,
    use: ac,
    useCallback: rp,
    useContext: $n,
    useEffect: ld,
    useImperativeHandle: ap,
    useInsertionEffect: tp,
    useLayoutEffect: np,
    useMemo: sp,
    useReducer: rc,
    useRef: Jm,
    useState: function() {
      return rc(Er);
    },
    useDebugValue: ud,
    useDeferredValue: function(e, t) {
      var n = Tn();
      return lp(
        n,
        Zt.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = rc(Er)[0], t = Tn().memoizedState;
      return [
        typeof e == "boolean" ? e : Gu(e),
        t
      ];
    },
    useSyncExternalStore: jm,
    useId: fp,
    useHostTransitionStatus: fd,
    useFormState: $m,
    useActionState: $m,
    useOptimistic: function(e, t) {
      var n = Tn();
      return Ym(n, Zt, e, t);
    },
    useMemoCache: nd,
    useCacheRefresh: dp,
    useEffectEvent: ep
  }, g0 = {
    readContext: $n,
    use: ac,
    useCallback: rp,
    useContext: $n,
    useEffect: ld,
    useImperativeHandle: ap,
    useInsertionEffect: tp,
    useLayoutEffect: np,
    useMemo: sp,
    useReducer: ad,
    useRef: Jm,
    useState: function() {
      return ad(Er);
    },
    useDebugValue: ud,
    useDeferredValue: function(e, t) {
      var n = Tn();
      return Zt === null ? od(n, e, t) : lp(
        n,
        Zt.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = ad(Er)[0], t = Tn().memoizedState;
      return [
        typeof e == "boolean" ? e : Gu(e),
        t
      ];
    },
    useSyncExternalStore: jm,
    useId: fp,
    useHostTransitionStatus: fd,
    useFormState: Pm,
    useActionState: Pm,
    useOptimistic: function(e, t) {
      var n = Tn();
      return Zt !== null ? Ym(n, Zt, e, t) : (n.baseState = e, [e, n.queue.dispatch]);
    },
    useMemoCache: nd,
    useCacheRefresh: dp,
    useEffectEvent: ep
  };
  function hd(e, t, n, i) {
    t = e.memoizedState, n = n(i, t), n = n == null ? t : Te({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var md = {
    enqueueSetState: function(e, t, n) {
      e = e._reactInternals;
      var i = Ji(), l = ts(i);
      l.payload = t, n != null && (l.callback = n), t = ns(e, l, i), t !== null && (Bi(t, e, i), Hu(t, e, i));
    },
    enqueueReplaceState: function(e, t, n) {
      e = e._reactInternals;
      var i = Ji(), l = ts(i);
      l.tag = 1, l.payload = t, n != null && (l.callback = n), t = ns(e, l, i), t !== null && (Bi(t, e, i), Hu(t, e, i));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var n = Ji(), i = ts(n);
      i.tag = 2, t != null && (i.callback = t), t = ns(e, i, n), t !== null && (Bi(t, e, n), Hu(t, e, n));
    }
  };
  function yp(e, t, n, i, l, o, g) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(i, o, g) : t.prototype && t.prototype.isPureReactComponent ? !Bs(n, i) || !Bs(l, o) : !0;
  }
  function bp(e, t, n, i) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, i), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, i), t.state !== e && md.enqueueReplaceState(t, t.state, null);
  }
  function Fs(e, t) {
    var n = t;
    if ("ref" in t) {
      n = {};
      for (var i in t)
        i !== "ref" && (n[i] = t[i]);
    }
    if (e = e.defaultProps) {
      n === t && (n = Te({}, n));
      for (var l in e)
        n[l] === void 0 && (n[l] = e[l]);
    }
    return n;
  }
  function _p(e) {
    wl(e);
  }
  function Sp(e) {
    console.error(e);
  }
  function xp(e) {
    wl(e);
  }
  function cc(e, t) {
    try {
      var n = e.onUncaughtError;
      n(t.value, { componentStack: t.stack });
    } catch (i) {
      setTimeout(function() {
        throw i;
      });
    }
  }
  function Tp(e, t, n) {
    try {
      var i = e.onCaughtError;
      i(n.value, {
        componentStack: n.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (l) {
      setTimeout(function() {
        throw l;
      });
    }
  }
  function pd(e, t, n) {
    return n = ts(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
      cc(e, t);
    }, n;
  }
  function Ap(e) {
    return e = ts(e), e.tag = 3, e;
  }
  function Ep(e, t, n, i) {
    var l = n.type.getDerivedStateFromError;
    if (typeof l == "function") {
      var o = i.value;
      e.payload = function() {
        return l(o);
      }, e.callback = function() {
        Tp(t, n, i);
      };
    }
    var g = n.stateNode;
    g !== null && typeof g.componentDidCatch == "function" && (e.callback = function() {
      Tp(t, n, i), typeof l != "function" && (cs === null ? cs = /* @__PURE__ */ new Set([this]) : cs.add(this));
      var T = i.stack;
      this.componentDidCatch(i.value, {
        componentStack: T !== null ? T : ""
      });
    });
  }
  function y0(e, t, n, i, l) {
    if (n.flags |= 32768, i !== null && typeof i == "object" && typeof i.then == "function") {
      if (t = n.alternate, t !== null && Ys(
        t,
        n,
        l,
        !0
      ), n = Fn.current, n !== null) {
        switch (n.tag) {
          case 31:
          case 13:
          case 19:
            return oi === null ? Ic() : n.alternate === null && gn === 0 && (gn = 3), n.flags &= -257, n.flags |= 65536, n.lanes = l, i === Fo ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = /* @__PURE__ */ new Set([i]) : t.add(i), Wd(e, i, l)), !1;
          case 22:
            return n.flags |= 65536, i === Fo ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([i])
            }, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = /* @__PURE__ */ new Set([i]) : n.add(i)), Wd(e, i, l)), !1;
        }
        throw Error(u(435, n.tag));
      }
      return Wd(e, i, l), Ic(), !1;
    }
    if (ot)
      return t = Fn.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = l, i !== xn && (e = Error(u(422), { cause: i }), zu(ae(e, n)))) : (i !== xn && (t = Error(u(423), {
        cause: i
      }), zu(
        ae(t, n)
      )), e = e.current.alternate, e.flags |= 65536, l &= -l, e.lanes |= l, i = ae(i, n), l = pd(
        e.stateNode,
        i,
        l
      ), Gf(e, l), gn !== 4 && (gn = 2)), !1;
    var o = Error(u(520), { cause: i });
    if (o = ae(o, n), eo === null ? eo = [o] : eo.push(o), gn !== 4 && (gn = 2), t === null) return !0;
    i = ae(i, n), n = t;
    do {
      switch (n.tag) {
        case 3:
          return n.flags |= 65536, e = l & -l, n.lanes |= e, e = pd(n.stateNode, i, e), Gf(n, e), !1;
        case 1:
          if (t = n.type, o = n.stateNode, (n.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || o !== null && typeof o.componentDidCatch == "function" && (cs === null || !cs.has(o))))
            return n.flags |= 65536, l &= -l, n.lanes |= l, l = Ap(l), Ep(
              l,
              e,
              n,
              i
            ), Gf(n, l), !1;
          break;
        case 22:
          if (n.memoizedState !== null)
            return n.flags |= 65536, !1;
      }
      n = n.return;
    } while (n !== null);
    return !1;
  }
  var vd = Error(u(461)), In = !1;
  function Hn(e, t, n, i) {
    t.child = e === null ? wm(t, null, n, i) : Qs(
      t,
      e.child,
      n,
      i
    );
  }
  function kp(e, t, n, i, l) {
    n = n.render;
    var o = t.ref;
    if ("ref" in i) {
      var g = {};
      for (var T in i)
        T !== "ref" && (g[T] = i[T]);
    } else g = i;
    return Vs(t), i = Jf(
      e,
      t,
      n,
      g,
      o,
      l
    ), T = Wf(), e !== null && !In ? (ed(e, t, l), kr(e, t, l)) : (ot && T && Lt(t), t.flags |= 1, Hn(e, t, i, l), t.child);
  }
  function Mp(e, t, n, i, l) {
    if (e === null) {
      var o = n.type;
      return typeof o == "function" && !V(o) && o.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = o, Op(
        e,
        t,
        o,
        i,
        l
      )) : (e = oe(
        n.type,
        null,
        i,
        t,
        t.mode,
        l
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (o = e.child, !Ad(e, l)) {
      var g = o.memoizedProps;
      if (n = n.compare, n = n !== null ? n : Bs, n(g, i) && e.ref === t.ref)
        return kr(e, t, l);
    }
    return t.flags |= 1, e = Z(o, i), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Op(e, t, n, i, l) {
    if (e !== null) {
      var o = e.memoizedProps;
      if (Bs(o, i) && e.ref === t.ref)
        if (In = !1, t.pendingProps = i = o, Ad(e, l))
          (e.flags & 131072) !== 0 && (In = !0);
        else
          return t.lanes = e.lanes, kr(e, t, l);
    }
    return gd(
      e,
      t,
      n,
      i,
      l
    );
  }
  function wp(e, t, n, i) {
    var l = i.children, o = e !== null ? e.memoizedState : null;
    if (e === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), i.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (o = o !== null ? o.baseLanes | n : n, e !== null) {
          for (i = t.child = e.child, l = 0; i !== null; )
            l = l | i.lanes | i.childLanes, i = i.sibling;
          i = l & ~o;
        } else i = 0, t.child = null;
        return Cp(
          e,
          t,
          o,
          n,
          i
        );
      }
      if ((n & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && Qo(
          t,
          o !== null ? o.cachePool : null
        ), o !== null ? Rm(t, o) : Zf(), Dm(t);
      else
        return i = t.lanes = 536870912, Cp(
          e,
          t,
          o !== null ? o.baseLanes | n : n,
          n,
          i
        );
    } else
      o !== null ? (Qo(t, o.cachePool), Rm(t, o), rs(), t.memoizedState = null) : (e !== null && Qo(t, null), Zf(), rs());
    return Hn(e, t, l, n), t.child;
  }
  function Zu(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function Cp(e, t, n, i, l) {
    var o = qf();
    return o = o === null ? null : { parent: wn._currentValue, pool: o }, t.memoizedState = {
      baseLanes: n,
      cachePool: o
    }, e !== null && Qo(t, null), Zf(), Dm(t), e !== null && Ys(e, t, i, !0), t.childLanes = l, null;
  }
  function fc(e, t) {
    return t = dc(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function Ip(e, t, n) {
    return Qs(t, e.child, null, n), e = fc(t, t.pendingProps), e.flags |= 2, Qi(t), t.memoizedState = null, e;
  }
  function b0(e, t, n) {
    var i = t.pendingProps, l = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (ot) {
        if (i.mode === "hidden")
          return e = fc(t, i), t.lanes = 536870912, e.memoizedState = { baseLanes: 0, cachePool: null }, Zu(null, e);
        if ($f(t), (e = vt) ? (e = ig(
          e,
          nn
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: ht !== null ? { id: Xe, overflow: qe } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = te(e), n.return = t, t.child = n, Ht = t, vt = null)) : e = null, e === null) throw ui(t);
        return t.lanes = 536870912, null;
      }
      return fc(t, i);
    }
    var o = e.memoizedState;
    if (o !== null) {
      var g = o.dehydrated;
      if ($f(t), l)
        if (t.flags & 256)
          t.flags &= -257, t = Ip(
            e,
            t,
            n
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(u(558));
      else if (In || Ys(e, t, n, !1), l = (n & e.childLanes) !== 0, In || l) {
        if (is.current === null) {
          if (i = $t, i !== null && (g = cl(i, n), g !== 0 && g !== o.retryLane))
            throw o.retryLane = g, b(e, g), Bi(i, e, g), vd;
          Ic();
        }
        t = Ip(
          e,
          t,
          n
        );
      } else
        e = o.treeContext, vt = pa(g.nextSibling), Ht = t, ot = !0, tn = null, nn = !1, e !== null && pn(t, e), t = fc(t, i), t.flags |= 134221824;
      return t;
    }
    return e = Z(e.child, {
      mode: i.mode,
      children: i.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function jl(e, t) {
    var n = t.ref;
    if (n === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof n != "function" && typeof n != "object")
        throw Error(u(284));
      (e === null || e.ref !== n) && (t.flags |= 4194816);
    }
  }
  function gd(e, t, n, i, l) {
    return Vs(t), n = Jf(
      e,
      t,
      n,
      i,
      void 0,
      l
    ), i = Wf(), e !== null && !In ? (ed(e, t, l), kr(e, t, l)) : (ot && i && Lt(t), t.flags |= 1, Hn(e, t, n, l), t.child);
  }
  function Rp(e, t, n, i, l, o) {
    return Vs(t), t.updateQueue = null, n = zm(
      t,
      i,
      n,
      l
    ), Nm(e), i = Wf(), e !== null && !In ? (ed(e, t, o), kr(e, t, o)) : (ot && i && Lt(t), t.flags |= 1, Hn(e, t, n, o), t.child);
  }
  function Dp(e, t, n, i, l) {
    if (Vs(t), t.stateNode === null) {
      var o = M, g = n.contextType;
      typeof g == "object" && g !== null && (o = $n(g)), o = new n(i, o), t.memoizedState = o.state !== null && o.state !== void 0 ? o.state : null, o.updater = md, t.stateNode = o, o._reactInternals = t, o = t.stateNode, o.props = i, o.state = t.memoizedState, o.refs = {}, Vf(t), g = n.contextType, o.context = typeof g == "object" && g !== null ? $n(g) : M, o.state = t.memoizedState, g = n.getDerivedStateFromProps, typeof g == "function" && (hd(
        t,
        n,
        g,
        i
      ), o.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof o.getSnapshotBeforeUpdate == "function" || typeof o.UNSAFE_componentWillMount != "function" && typeof o.componentWillMount != "function" || (g = o.state, typeof o.componentWillMount == "function" && o.componentWillMount(), typeof o.UNSAFE_componentWillMount == "function" && o.UNSAFE_componentWillMount(), g !== o.state && md.enqueueReplaceState(o, o.state, null), Yu(t, i, o, l), qu(), o.state = t.memoizedState), typeof o.componentDidMount == "function" && (t.flags |= 4194308), i = !0;
    } else if (e === null) {
      o = t.stateNode;
      var T = t.memoizedProps, R = Fs(n, T);
      o.props = R;
      var q = o.context, J = n.contextType;
      g = M, typeof J == "object" && J !== null && (g = $n(J));
      var ue = n.getDerivedStateFromProps;
      J = typeof ue == "function" || typeof o.getSnapshotBeforeUpdate == "function", T = t.pendingProps !== T, J || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (T || q !== g) && bp(
        t,
        o,
        i,
        g
      ), es = !1;
      var U = t.memoizedState;
      o.state = U, Yu(t, i, o, l), qu(), q = t.memoizedState, T || U !== q || es ? (typeof ue == "function" && (hd(
        t,
        n,
        ue,
        i
      ), q = t.memoizedState), (R = es || yp(
        t,
        n,
        R,
        i,
        U,
        q,
        g
      )) ? (J || typeof o.UNSAFE_componentWillMount != "function" && typeof o.componentWillMount != "function" || (typeof o.componentWillMount == "function" && o.componentWillMount(), typeof o.UNSAFE_componentWillMount == "function" && o.UNSAFE_componentWillMount()), typeof o.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof o.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = i, t.memoizedState = q), o.props = i, o.state = q, o.context = g, i = R) : (typeof o.componentDidMount == "function" && (t.flags |= 4194308), i = !1);
    } else {
      o = t.stateNode, Kf(e, t), g = t.memoizedProps, J = Fs(n, g), o.props = J, ue = t.pendingProps, U = o.context, q = n.contextType, R = M, typeof q == "object" && q !== null && (R = $n(q)), T = n.getDerivedStateFromProps, (q = typeof T == "function" || typeof o.getSnapshotBeforeUpdate == "function") || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (g !== ue || U !== R) && bp(
        t,
        o,
        i,
        R
      ), es = !1, U = t.memoizedState, o.state = U, Yu(t, i, o, l), qu();
      var Q = t.memoizedState;
      g !== ue || U !== Q || es || e !== null && e.dependencies !== null && Xo(e.dependencies) ? (typeof T == "function" && (hd(
        t,
        n,
        T,
        i
      ), Q = t.memoizedState), (J = es || yp(
        t,
        n,
        J,
        i,
        U,
        Q,
        R
      ) || e !== null && e.dependencies !== null && Xo(e.dependencies)) ? (q || typeof o.UNSAFE_componentWillUpdate != "function" && typeof o.componentWillUpdate != "function" || (typeof o.componentWillUpdate == "function" && o.componentWillUpdate(i, Q, R), typeof o.UNSAFE_componentWillUpdate == "function" && o.UNSAFE_componentWillUpdate(
        i,
        Q,
        R
      )), typeof o.componentDidUpdate == "function" && (t.flags |= 4), typeof o.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof o.componentDidUpdate != "function" || g === e.memoizedProps && U === e.memoizedState || (t.flags |= 4), typeof o.getSnapshotBeforeUpdate != "function" || g === e.memoizedProps && U === e.memoizedState || (t.flags |= 1024), t.memoizedProps = i, t.memoizedState = Q), o.props = i, o.state = Q, o.context = R, i = J) : (typeof o.componentDidUpdate != "function" || g === e.memoizedProps && U === e.memoizedState || (t.flags |= 4), typeof o.getSnapshotBeforeUpdate != "function" || g === e.memoizedProps && U === e.memoizedState || (t.flags |= 1024), i = !1);
    }
    return o = i, jl(e, t), i = (t.flags & 128) !== 0, o || i ? (o = t.stateNode, n = i && typeof n.getDerivedStateFromError != "function" ? null : o.render(), t.flags |= 1, e !== null && i ? (t.child = Qs(
      t,
      e.child,
      null,
      l
    ), t.child = Qs(
      t,
      null,
      n,
      l
    )) : Hn(e, t, n, l), t.memoizedState = o.state, e = t.child) : e = kr(
      e,
      t,
      l
    ), e;
  }
  function Np(e, t, n, i) {
    return Hs(), t.flags |= 256, Hn(e, t, n, i), t.child;
  }
  var yd = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function bd(e) {
    return { baseLanes: e, cachePool: Tm() };
  }
  function _d(e, t, n) {
    return e = e !== null ? e.childLanes & ~n : 0, t && (e |= Pi), e;
  }
  function zp(e, t, n) {
    var i = t.pendingProps, l = !1, o = (t.flags & 128) !== 0, g;
    if ((g = o) || (g = e !== null && e.memoizedState === null ? !1 : (Pn.current & 2) !== 0), g && (l = !0, t.flags &= -129), g = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (ot) {
        if (l ? as(t) : rs(), (e = vt) ? (e = ig(
          e,
          nn
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: ht !== null ? { id: Xe, overflow: qe } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = te(e), n.return = t, t.child = n, Ht = t, vt = null)) : e = null, e === null) throw ui(t);
        return bh(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return o = i.children, i = i.fallback, l ? (rs(), l = t.mode, o = dc(
        { mode: "hidden", children: o },
        l
      ), i = Y(
        i,
        l,
        n,
        null
      ), o.return = t, i.return = t, o.sibling = i, t.child = o, i = t.child, i.memoizedState = bd(n), i.childLanes = _d(
        e,
        g,
        n
      ), t.memoizedState = yd, Zu(null, i)) : (as(t), Sd(t, o));
    }
    var T = e.memoizedState;
    if (T !== null) {
      var R = T.dehydrated;
      if (R !== null)
        return _0(
          e,
          t,
          o,
          g,
          i,
          R,
          T,
          n
        );
    }
    return l ? (rs(), l = i.fallback, o = t.mode, T = e.child, R = T.sibling, i = Z(T, {
      mode: "hidden",
      children: i.children
    }), i.subtreeFlags = T.subtreeFlags & 1206910976, R !== null ? l = Z(R, l) : (l = Y(
      l,
      o,
      n,
      null
    ), l.flags |= 2), l.return = t, i.return = t, i.sibling = l, t.child = i, Zu(null, i), i = t.child, l = e.child.memoizedState, l === null ? l = bd(n) : (o = l.cachePool, o !== null ? (T = wn._currentValue, o = o.parent !== T ? { parent: T, pool: T } : o) : o = Tm(), l = {
      baseLanes: l.baseLanes | n,
      cachePool: o
    }), i.memoizedState = l, i.childLanes = _d(
      e,
      g,
      n
    ), t.memoizedState = yd, Zu(e.child, i)) : (as(t), n = e.child, e = n.sibling, n = Z(n, {
      mode: "visible",
      children: i.children
    }), n.return = t, n.sibling = null, e !== null && (g = t.deletions, g === null ? (t.deletions = [e], t.flags |= 16) : g.push(e)), t.child = n, t.memoizedState = null, n);
  }
  function Sd(e, t) {
    return t = dc(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function dc(e, t) {
    return e = N(22, e, null, t), e.lanes = 0, e;
  }
  function hc(e, t, n) {
    return Qs(t, e.child, null, n), e = Sd(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function _0(e, t, n, i, l, o, g, T) {
    if (n)
      return t.flags & 256 ? (as(t), t.flags &= -257, hc(
        e,
        t,
        T
      )) : t.memoizedState !== null ? (rs(), t.child = e.child, t.flags |= 128, null) : (rs(), o = l.fallback, g = t.mode, l = dc(
        { mode: "visible", children: l.children },
        g
      ), o = Y(
        o,
        g,
        T,
        null
      ), o.flags |= 2, l.return = t, o.return = t, l.sibling = o, t.child = l, Qs(t, e.child, null, T), l = t.child, l.memoizedState = bd(T), l.childLanes = _d(
        e,
        i,
        T
      ), t.memoizedState = yd, Zu(null, l));
    if (as(t), bh(o)) {
      if (i = o.nextSibling && o.nextSibling.dataset, i) var R = i.dgst;
      return i = R, i !== "" && (l = Error(u(419)), l.stack = "", l.digest = i, zu({ value: l, source: null, stack: null })), hc(
        e,
        t,
        T
      );
    }
    if (In || Ys(e, t, T, !1), i = (T & e.childLanes) !== 0, In || i) {
      if (is.current !== null)
        return hc(
          e,
          t,
          T
        );
      if (i = $t, i !== null && (l = cl(
        i,
        T
      ), l !== 0 && l !== g.retryLane))
        throw g.retryLane = l, b(e, l), Bi(i, e, l), vd;
      return yh(o) || Ic(), hc(
        e,
        t,
        T
      );
    }
    return yh(o) ? (t.flags |= 192, t.child = e.child, null) : (e = g.treeContext, vt = pa(o.nextSibling), Ht = t, ot = !0, tn = null, nn = !1, e !== null && pn(t, e), t = Sd(
      t,
      l.children
    ), t.flags |= 134221824, t);
  }
  function jp(e, t, n) {
    e.lanes |= t;
    var i = e.alternate;
    i !== null && (i.lanes |= t), Go(e.return, t, n);
  }
  function Bp(e) {
    for (var t = null; e !== null; ) {
      var n = e.alternate;
      n !== null && ec(n) === null && (t = e), e = e.sibling;
    }
    return t;
  }
  function mc(e, t, n, i, l, o) {
    var g = e.memoizedState;
    g === null ? e.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: i,
      tail: n,
      tailMode: l,
      treeForkCount: o
    } : (g.isBackwards = t, g.rendering = null, g.renderingStartTime = 0, g.last = i, g.tail = n, g.tailMode = l, g.treeForkCount = o);
  }
  function xd(e) {
    var t = e.child;
    for (e.child = null; t !== null; ) {
      var n = t.sibling;
      t.sibling = e.child, e.child = t, t = n;
    }
  }
  function Td(e, t, n) {
    var i = t.pendingProps, l = i.revealOrder, o = i.tail;
    i = i.children;
    var g = Pn.current;
    if (t.flags & 128)
      return Vu(t, g), null;
    var T = (g & 2) !== 0;
    if (T ? (g = g & 1 | 2, t.flags |= 128) : g &= 1, Vu(t, g), l === "backwards" && e !== null ? (xd(e), Hn(e, t, i, n), xd(e)) : Hn(e, t, i, n), i = ot ? Ae : 0, !T && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && jp(e, n, t);
        else if (e.tag === 19)
          jp(e, n, t);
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
        n = Bp(t.child), n === null ? (l = t.child, t.child = null) : (l = n.sibling, n.sibling = null, xd(t)), mc(
          t,
          !0,
          l,
          null,
          o,
          i
        );
        break;
      case "unstable_legacy-backwards":
        for (n = null, l = t.child, t.child = null; l !== null; ) {
          if (e = l.alternate, e !== null && ec(e) === null) {
            t.child = l;
            break;
          }
          e = l.sibling, l.sibling = n, n = l, l = e;
        }
        mc(
          t,
          !0,
          n,
          null,
          o,
          i
        );
        break;
      case "together":
        mc(
          t,
          !1,
          null,
          null,
          void 0,
          i
        );
        break;
      case "independent":
        t.memoizedState = null;
        break;
      default:
        n = Bp(t.child), n === null ? (l = t.child, t.child = null) : (l = n.sibling, n.sibling = null), mc(
          t,
          !1,
          l,
          n,
          o,
          i
        );
    }
    return t.child;
  }
  function Up(e, t, n) {
    var i = t.pendingProps;
    return Jr(t, t.type, i.value), Hn(e, t, i.children, n), t.child;
  }
  function kr(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), os |= t.lanes, (n & t.childLanes) === 0)
      if (e !== null) {
        if (Ys(
          e,
          t,
          n,
          !1
        ), (n & t.childLanes) === 0)
          return null;
      } else return null;
    if (e !== null && t.child !== e.child)
      throw Error(u(153));
    if (t.child !== null) {
      for (e = t.child, n = Z(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; )
        e = e.sibling, n = n.sibling = Z(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function Ad(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && Xo(e)));
  }
  function S0(e, t, n) {
    switch (t.tag) {
      case 3:
        Ge(t, t.stateNode.containerInfo), Jr(t, wn, e.memoizedState.cache), Hs();
        break;
      case 27:
      case 5:
        ta(t);
        break;
      case 4:
        Ge(t, t.stateNode.containerInfo);
        break;
      case 10:
        Jr(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, $f(t), null;
        break;
      case 13:
        var i = t.memoizedState;
        if (i !== null) {
          if (i.dehydrated !== null)
            return as(t), t.flags |= 128, null;
          i = Ys(
            e,
            t,
            n,
            !1
          );
          var l = t.child.childLanes;
          return i || (n & l) !== 0 ? zp(e, t, n) : (as(t), e = kr(
            e,
            t,
            n
          ), e !== null ? e.sibling : null);
        }
        as(t);
        break;
      case 19:
        if (t.flags & 128)
          return Td(
            e,
            t,
            n
          );
        if (l = (e.flags & 128) !== 0, i = (n & t.childLanes) !== 0, i || (Ys(
          e,
          t,
          n,
          !1
        ), i = (n & t.childLanes) !== 0), l) {
          if (i)
            return Td(
              e,
              t,
              n
            );
          t.flags |= 128;
        }
        if (l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), Vu(t, Pn.current), i) break;
        return null;
      case 22:
        return t.lanes = 0, wp(
          e,
          t,
          n,
          t.pendingProps
        );
      case 24:
        Jr(t, wn, e.memoizedState.cache);
    }
    return kr(e, t, n);
  }
  function Lp(e, t, n) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        In = !0;
      else {
        if (!Ad(e, n) && (t.flags & 128) === 0)
          return In = !1, S0(
            e,
            t,
            n
          );
        In = (e.flags & 131072) !== 0;
      }
    else
      In = !1, ot && (t.flags & 1048576) !== 0 && st(t, Ae, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var i = t.pendingProps;
          if (e = Xs(t.elementType), t.type = e, typeof e == "function")
            V(e) ? (i = Fs(e, i), t.tag = 1, t = Dp(
              null,
              t,
              e,
              i,
              n
            )) : (t.tag = 0, t = gd(
              null,
              t,
              e,
              i,
              n
            ));
          else {
            if (e != null) {
              var l = e.$$typeof;
              if (l === ve) {
                t.tag = 11, t = kp(
                  null,
                  t,
                  e,
                  i,
                  n
                );
                break e;
              } else if (l === X) {
                t.tag = 14, t = Mp(
                  null,
                  t,
                  e,
                  i,
                  n
                );
                break e;
              } else if (l === Tt) {
                t.tag = 10, t.type = e, t = Up(
                  null,
                  t,
                  n
                );
                break e;
              }
            }
            throw t = Je(e) || e, Error(u(306, t, ""));
          }
        }
        return t;
      case 0:
        return gd(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 1:
        return i = t.type, l = Fs(
          i,
          t.pendingProps
        ), Dp(
          e,
          t,
          i,
          l,
          n
        );
      case 3:
        e: {
          if (Ge(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(u(387));
          i = t.pendingProps;
          var o = t.memoizedState;
          l = o.element, Kf(e, t), Yu(t, i, null, n);
          var g = t.memoizedState;
          if (i = g.cache, Jr(t, wn, i), i !== o.cache && Uf(
            t,
            [wn],
            n,
            !0
          ), qu(), i = g.element, o.isDehydrated)
            if (o = {
              element: i,
              isDehydrated: !1,
              cache: g.cache
            }, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
              t = Np(
                e,
                t,
                i,
                n
              );
              break e;
            } else if (i !== l) {
              l = ae(
                Error(u(424)),
                t
              ), zu(l), t = Np(
                e,
                t,
                i,
                n
              );
              break e;
            } else
              for (e = t.stateNode.containerInfo, e.nodeType === 9 ? e = e.body : e = e.nodeName === "HTML" ? e.ownerDocument.body : e, vt = pa(e.firstChild), Ht = t, ot = !0, tn = null, nn = !0, n = wm(
                t,
                null,
                i,
                n
              ), t.child = n; n; )
                n.flags = n.flags & -3 | 134221824, n = n.sibling;
          else {
            if (Hs(), i === l) {
              t = kr(
                e,
                t,
                n
              );
              break e;
            }
            Hn(e, t, i, n);
          }
          t = t.child;
        }
        return t;
      case 26:
        return jl(e, t), e === null ? (n = cg(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = n : ot || (t.stateNode = Vv(
          t.type,
          t.pendingProps,
          At.current,
          t
        )) : t.memoizedState = cg(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return ta(t), e === null && ot && (i = t.stateNode = sg(
          t.type,
          t.pendingProps,
          At.current
        ), Ht = t, nn = !0, l = vt, hs(t.type) ? (_h = l, vt = pa(i.firstChild)) : vt = l), Hn(
          e,
          t,
          t.pendingProps.children,
          n
        ), jl(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && ot && ((l = i = vt) && (i = pb(
          i,
          t.type,
          t.pendingProps,
          nn
        ), i !== null ? (t.stateNode = i, Ht = t, vt = pa(i.firstChild), nn = !1, l = !0) : l = !1), l || ui(t)), ta(t), l = t.type, o = t.pendingProps, g = e !== null ? e.memoizedProps : null, i = o.children, fh(l, o) ? i = null : g !== null && fh(l, g) && (t.flags |= 32), t.memoizedState !== null && (l = Jf(
          e,
          t,
          c0,
          null,
          null,
          n
        ), eu._currentValue = l), jl(e, t), Hn(e, t, i, n), t.child;
      case 6:
        return e === null && ot && ((e = n = vt) && (n = vb(
          n,
          t.pendingProps,
          nn
        ), n !== null ? (t.stateNode = n, Ht = t, vt = null, e = !0) : e = !1), e || ui(t)), null;
      case 13:
        return zp(e, t, n);
      case 4:
        return Ge(
          t,
          t.stateNode.containerInfo
        ), i = t.pendingProps, e === null ? t.child = Qs(
          t,
          null,
          i,
          n
        ) : Hn(e, t, i, n), t.child;
      case 11:
        return kp(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 7:
        return i = t.pendingProps, jl(e, t), Hn(e, t, i, n), t.child;
      case 8:
        return Hn(
          e,
          t,
          t.pendingProps.children,
          n
        ), t.child;
      case 12:
        return Hn(
          e,
          t,
          t.pendingProps.children,
          n
        ), t.child;
      case 10:
        return Up(e, t, n);
      case 9:
        return l = t.type._context, i = t.pendingProps.children, Vs(t), l = $n(l), i = i(l), t.flags |= 1, Hn(e, t, i, n), t.child;
      case 14:
        return Mp(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 15:
        return Op(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 19:
        return Td(e, t, n);
      case 31:
        return b0(e, t, n);
      case 22:
        return wp(
          e,
          t,
          n,
          t.pendingProps
        );
      case 24:
        return Vs(t), i = $n(wn), e === null ? (l = qf(), l === null && (l = $t, o = Lf(), l.pooledCache = o, o.refCount++, o !== null && (l.pooledCacheLanes |= n), l = o), t.memoizedState = { parent: i, cache: l }, Vf(t), Jr(t, wn, l)) : ((e.lanes & n) !== 0 && (Kf(e, t), Yu(t, null, null, n), qu()), l = e.memoizedState, o = t.memoizedState, l.parent !== i ? (l = { parent: i, cache: i }, t.memoizedState = l, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = l), Jr(t, wn, i)) : (i = o.cache, Jr(t, wn, i), i !== l.cache && Uf(
          t,
          [wn],
          n,
          !0
        ))), Hn(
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
        }), i = t.pendingProps, i.name != null && i.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : ot && Lt(t), e !== null && e.memoizedProps.name !== i.name ? t.flags |= 4194816 : jl(e, t), Hn(e, t, i.children, n), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(u(156, t.tag));
  }
  function Mr(e) {
    e.flags |= 4;
  }
  function Ed(e, t, n, i, l) {
    var o;
    if ((o = (e.mode & 32) !== 0) && (o = n === null ? mg(t, i) : mg(t, i) && (i.src !== n.src || i.srcSet !== n.srcSet)), o) {
      if (e.flags |= 16777216, (l & 335544128) === l)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (_v()) e.flags |= 8192;
        else
          throw Zs = Fo, Yf;
    } else e.flags &= -16777217;
  }
  function Hp(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !pg(t))
      if (_v()) e.flags |= 8192;
      else
        throw Zs = Fo, Yf;
  }
  function pc(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? Ur() : 536870912, e.lanes |= t, ql |= t);
  }
  function Qu(e, t) {
    if (!ot)
      switch (e.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var n = e.tail, i = null; n !== null; )
            n.alternate !== null && (i = n), n = n.sibling;
          i === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : i.sibling = null;
          break;
        default:
          for (t = e.tail, n = null; t !== null; )
            t.alternate !== null && (n = t), t = t.sibling;
          n === null ? e.tail = null : n.sibling = null;
      }
  }
  function Ft(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, n = 0, i = 0;
    if (t)
      for (var l = e.child; l !== null; )
        n |= l.lanes | l.childLanes, i |= l.subtreeFlags & 1206910976, i |= l.flags & 1206910976, l.return = e, l = l.sibling;
    else
      for (l = e.child; l !== null; )
        n |= l.lanes | l.childLanes, i |= l.subtreeFlags, i |= l.flags, l.return = e, l = l.sibling;
    return e.subtreeFlags |= i, e.childLanes = n, t;
  }
  function x0(e, t, n) {
    var i = t.pendingProps;
    switch (et(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Ft(t), null;
      case 1:
        return Ft(t), null;
      case 3:
        return n = t.stateNode, i = null, e !== null && (i = e.memoizedState.cache), t.memoizedState.cache !== i && (t.flags |= 2048), Tr(wn), hn(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (Pr(t) ? Mr(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, jf())), Ft(t), null;
      case 26:
        var l = t.type, o = t.memoizedState;
        return e === null ? (Mr(t), o !== null ? (Ft(t), Hp(t, o)) : (Ft(t), Ed(
          t,
          l,
          null,
          i,
          n
        ))) : o ? o !== e.memoizedState ? (Mr(t), Ft(t), Hp(t, o)) : (Ft(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== i && Mr(t), Ft(t), Ed(
          t,
          l,
          e,
          i,
          n
        )), null;
      case 27:
        if (sn(t), n = At.current, l = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== i && Mr(t);
        else {
          if (!i) {
            if (t.stateNode === null)
              throw Error(u(166));
            return Ft(t), t.subtreeFlags &= -33554433, null;
          }
          e = be.current, Pr(t) ? Di(t) : (e = sg(l, i, n), t.stateNode = e, Mr(t));
        }
        return Ft(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (sn(t), l = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== i && Mr(t);
        else {
          if (!i) {
            if (t.stateNode === null)
              throw Error(u(166));
            return Ft(t), t.subtreeFlags &= -33554433, null;
          }
          if (o = be.current, Pr(t))
            Di(t);
          else {
            var g = ro(
              At.current
            );
            switch (o) {
              case 1:
                o = g.createElementNS(
                  "http://www.w3.org/2000/svg",
                  l
                );
                break;
              case 2:
                o = g.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  l
                );
                break;
              default:
                switch (l) {
                  case "svg":
                    o = g.createElementNS(
                      "http://www.w3.org/2000/svg",
                      l
                    );
                    break;
                  case "math":
                    o = g.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      l
                    );
                    break;
                  case "script":
                    o = g.createElement("div"), o.innerHTML = "<script><\\/script>", o = o.removeChild(
                      o.firstChild
                    );
                    break;
                  case "select":
                    o = typeof i.is == "string" ? g.createElement("select", {
                      is: i.is
                    }) : g.createElement("select"), i.multiple ? o.multiple = !0 : i.size && (o.size = i.size);
                    break;
                  default:
                    o = typeof i.is == "string" ? g.createElement(l, { is: i.is }) : g.createElement(l);
                }
            }
            o[Wt] = t, o[ln] = i;
            e: for (g = t.child; g !== null; ) {
              if (g.tag === 5 || g.tag === 6)
                o.appendChild(g.stateNode);
              else if (g.tag !== 4 && g.tag !== 27 && g.child !== null) {
                g.child.return = g, g = g.child;
                continue;
              }
              if (g === t) break e;
              for (; g.sibling === null; ) {
                if (g.return === null || g.return === t)
                  break e;
                g = g.return;
              }
              g.sibling.return = g.return, g = g.sibling;
            }
            t.stateNode = o;
            e: switch (Wn(o, l, i), l) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                i = !!i.autoFocus;
                break e;
              case "img":
                i = !0;
                break e;
              default:
                i = !1;
            }
            i && Mr(t);
          }
        }
        return Ft(t), t.subtreeFlags &= -33554433, Ed(
          t,
          t.type,
          e === null ? null : e.memoizedProps,
          t.pendingProps,
          n
        ), null;
      case 6:
        if (e && t.stateNode != null)
          e.memoizedProps !== i && Mr(t);
        else {
          if (typeof i != "string" && t.stateNode === null)
            throw Error(u(166));
          if (e = At.current, Pr(t)) {
            if (e = t.stateNode, n = t.memoizedProps, i = null, l = Ht, l !== null)
              switch (l.tag) {
                case 27:
                case 5:
                  i = l.memoizedProps;
              }
            e[Wt] = t, e = !!(e.nodeValue === n || i !== null && i.suppressHydrationWarning === !0 || Lv(e.nodeValue, n)), e || ui(t, !0);
          } else
            e = ro(e).createTextNode(
              i
            ), e[Wt] = t, t.stateNode = e;
        }
        return Ft(t), null;
      case 31:
        if (n = t.memoizedState, e === null || e.memoizedState !== null) {
          if (i = Pr(t), n !== null) {
            if (e === null) {
              if (!i) throw Error(u(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(u(557));
              e[Wt] = t;
            } else
              Hs(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Ft(t), e = !1;
          } else
            n = jf(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
          if (!e)
            return t.flags & 256 ? (Qi(t), t) : (Qi(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(u(558));
        }
        return Ft(t), null;
      case 13:
        if (i = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (l = Pr(t), i !== null && i.dehydrated !== null) {
            if (e === null) {
              if (!l) throw Error(u(318));
              if (l = t.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(u(317));
              l[Wt] = t;
            } else
              Hs(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Ft(t), l = !1;
          } else
            l = jf(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = l), l = !0;
          if (!l)
            return t.flags & 256 ? (Qi(t), t) : (Qi(t), null);
        }
        return Qi(t), (t.flags & 128) !== 0 ? (t.lanes = n, t) : (n = i !== null, e = e !== null && e.memoizedState !== null, n && (i = t.child, l = null, i.alternate !== null && i.alternate.memoizedState !== null && i.alternate.memoizedState.cachePool !== null && (l = i.alternate.memoizedState.cachePool.pool), o = null, i.memoizedState !== null && i.memoizedState.cachePool !== null && (o = i.memoizedState.cachePool.pool), o !== l && (i.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), pc(t, t.updateQueue), Ft(t), null);
      case 4:
        return hn(), e === null && sh(t.stateNode.containerInfo), t.flags |= 67108864, Ft(t), null;
      case 10:
        return Tr(t.type), Ft(t), null;
      case 19:
        if (Ff(t), i = t.memoizedState, i === null) return Ft(t), null;
        if (l = (t.flags & 128) !== 0, o = i.rendering, o === null)
          if (l) Qu(i, !1);
          else {
            if (gn !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (o = ec(e), o !== null) {
                  for (t.flags |= 128, Qu(i, !1), e = o.updateQueue, t.updateQueue = e, pc(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null; )
                    W(n, e), n = n.sibling;
                  return Vu(
                    t,
                    Pn.current & 1 | 2
                  ), ot && tt(t, i.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            i.tail !== null && Mn() > Mc && (t.flags |= 128, l = !0, Qu(i, !1), t.lanes = 4194304);
          }
        else {
          if (!l)
            if (e = ec(o), e !== null) {
              if (t.flags |= 128, l = !0, e = e.updateQueue, t.updateQueue = e, pc(t, e), Qu(i, !0), i.tail === null && i.tailMode !== "collapsed" && i.tailMode !== "visible" && !o.alternate && !ot)
                return Ft(t), null;
            } else
              2 * Mn() - i.renderingStartTime > Mc && n !== 536870912 && (t.flags |= 128, l = !0, Qu(i, !1), t.lanes = 4194304);
          i.isBackwards ? (o.sibling = t.child, t.child = o) : (e = i.last, e !== null ? e.sibling = o : t.child = o, i.last = o);
        }
        if (i.tail !== null) {
          e = i.tail;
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
          return i.rendering = e, i.tail = e.sibling, i.renderingStartTime = Mn(), e.sibling = null, o = Pn.current, o = l ? o & 1 | 2 : o & 1, i.tailMode === "visible" || i.tailMode === "collapsed" || !n || ot ? Vu(t, o) : (n = o, Nt(Fn, t), Nt(Pn, n), oi === null && (oi = t)), ot && tt(t, i.treeForkCount), e;
        }
        return Ft(t), null;
      case 22:
      case 23:
        return Qi(t), Qf(), i = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== i && (t.flags |= 8192) : i && (t.flags |= 8192), i ? (n & 536870912) !== 0 && (t.flags & 128) === 0 && (Ft(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Ft(t), n = t.updateQueue, n !== null && pc(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), i = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (i = t.memoizedState.cachePool.pool), i !== n && (t.flags |= 2048), e !== null && Xt(Gs), null;
      case 24:
        return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), Tr(wn), Ft(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, Ft(t), null;
    }
    throw Error(u(156, t.tag));
  }
  function T0(e, t) {
    switch (et(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Tr(wn), hn(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return sn(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (Qi(t), t.alternate === null)
            throw Error(u(340));
          Hs();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (Qi(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(u(340));
          Hs();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return Ff(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
      case 4:
        return hn(), null;
      case 10:
        return Tr(t.type), null;
      case 22:
      case 23:
        return Qi(t), Qf(), e !== null && Xt(Gs), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return Tr(wn), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function qp(e, t) {
    switch (et(t), t.tag) {
      case 3:
        Tr(wn), hn();
        break;
      case 26:
      case 27:
      case 5:
        sn(t);
        break;
      case 4:
        hn();
        break;
      case 31:
        t.memoizedState !== null && Qi(t);
        break;
      case 13:
        Qi(t);
        break;
      case 19:
        Ff(t);
        break;
      case 10:
        Tr(t.type);
        break;
      case 22:
      case 23:
        Qi(t), Qf(), e !== null && Xt(Gs);
        break;
      case 24:
        Tr(wn);
    }
  }
  function $u(e, t) {
    try {
      var n = t.updateQueue, i = n !== null ? n.lastEffect : null;
      if (i !== null) {
        var l = i.next;
        n = l;
        do {
          if ((n.tag & e) === e) {
            i = void 0;
            var o = n.create, g = n.inst;
            i = o(), g.destroy = i;
          }
          n = n.next;
        } while (n !== l);
      }
    } catch (T) {
      Kt(t, t.return, T);
    }
  }
  function ss(e, t, n) {
    try {
      var i = t.updateQueue, l = i !== null ? i.lastEffect : null;
      if (l !== null) {
        var o = l.next;
        i = o;
        do {
          if ((i.tag & e) === e) {
            var g = i.inst, T = g.destroy;
            if (T !== void 0) {
              g.destroy = void 0, l = t;
              var R = n, q = T;
              try {
                q();
              } catch (J) {
                Kt(
                  l,
                  R,
                  J
                );
              }
            }
          }
          i = i.next;
        } while (i !== o);
      }
    } catch (J) {
      Kt(t, t.return, J);
    }
  }
  function Yp(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var n = e.stateNode;
      try {
        Im(t, n);
      } catch (i) {
        Kt(e, e.return, i);
      }
    }
  }
  function Vp(e, t, n) {
    n.props = Fs(
      e.type,
      e.memoizedProps
    ), n.state = e.memoizedState;
    try {
      n.componentWillUnmount();
    } catch (i) {
      Kt(e, t, i);
    }
  }
  function Za(e, t) {
    try {
      var n = e.ref;
      if (n !== null) {
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            var i = e.stateNode;
            break;
          case 30:
            var l = e.stateNode, o = Yn(e.memoizedProps, l);
            (l.ref === null || l.ref.name !== o) && (l.ref = Fv(o)), i = l.ref;
            break;
          case 7:
            if (e.stateNode === null) {
              var g = new Wi(e);
              _(
                e.child,
                !1,
                hb,
                g,
                void 0,
                void 0
              ), e.stateNode = g;
            }
            i = e.stateNode;
            break;
          default:
            i = e.stateNode;
        }
        typeof n == "function" ? e.refCleanup = n(i) : n.current = i;
      }
    } catch (T) {
      Kt(e, t, T);
    }
  }
  function Jn(e, t) {
    var n = e.ref, i = e.refCleanup;
    if (n !== null)
      if (typeof i == "function")
        try {
          i();
        } catch (l) {
          Kt(e, t, l);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof n == "function")
        try {
          n(null);
        } catch (l) {
          Kt(e, t, l);
        }
      else n.current = null;
  }
  function vc(e, t) {
    if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null)
      for (var n = 0; n < t.length; n++)
        ng(
          e.stateNode,
          t[n]
        );
  }
  function Kp(e) {
    for (var t = e.return; t !== null && (Md(t) && ng(e.stateNode, t.stateNode), !kd(t)); )
      t = t.return;
  }
  function Fu(e) {
    for (var t = e.return; t !== null && (Md(t) && mb(e.stateNode, t.stateNode), !kd(t)); )
      t = t.return;
  }
  function kd(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 27;
  }
  function Md(e) {
    return e && e.tag === 7 && e.stateNode !== null;
  }
  function Od(e) {
    var t = e.type, n = e.memoizedProps, i = e.stateNode;
    try {
      e: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          n.autoFocus && i.focus();
          break e;
        case "img":
          n.src ? i.src = n.src : n.srcSet && (i.srcset = n.srcSet);
      }
    } catch (l) {
      Kt(e, e.return, l);
    }
  }
  function wd(e, t, n) {
    try {
      var i = e.stateNode;
      $0(i, e.type, n, t), i[ln] = t;
    } catch (l) {
      Kt(e, e.return, l);
    }
  }
  function Gp(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && hs(e.type) || e.tag === 4;
  }
  function Cd(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || Gp(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && hs(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function Id(e, t, n, i) {
    var l = e.tag;
    if (l === 5 || l === 6)
      l = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(l, t) : (t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, t.appendChild(l), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = vi)), vc(e, i), St = !0;
    else if (l !== 4 && (l === 27 && (vc(e, i), i = null, hs(e.type) && (n = e.stateNode, t = null)), e = e.child, e !== null))
      for (Id(
        e,
        t,
        n,
        i
      ), e = e.sibling; e !== null; )
        Id(
          e,
          t,
          n,
          i
        ), e = e.sibling;
  }
  function gc(e, t, n, i) {
    var l = e.tag;
    if (l === 5 || l === 6)
      l = e.stateNode, t ? n.insertBefore(l, t) : n.appendChild(l), vc(e, i), St = !0;
    else if (l !== 4 && (l === 27 && (vc(e, i), i = null, hs(e.type) && (n = e.stateNode)), e = e.child, e !== null))
      for (gc(
        e,
        t,
        n,
        i
      ), e = e.sibling; e !== null; )
        gc(
          e,
          t,
          n,
          i
        ), e = e.sibling;
  }
  function Xp(e) {
    var t = e.stateNode, n = e.memoizedProps;
    try {
      for (var i = e.type, l = t.attributes; l.length; )
        t.removeAttributeNode(l[0]);
      Wn(t, i, n), t[Wt] = e, t[ln] = n;
    } catch (o) {
      Kt(e, e.return, o);
    }
  }
  var yc = !1, $i = null;
  function Zp(e) {
    (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) && (yc = !0);
  }
  var Qa = null;
  function Qp() {
    var e = Qa;
    return Qa = null, e;
  }
  var Ni = 0;
  function Bl(e, t, n, i, l) {
    return Ni = 0, $p(
      e.child,
      t,
      n,
      i,
      l
    );
  }
  function $p(e, t, n, i, l) {
    for (var o = !1; e !== null; ) {
      if (e.tag === 5) {
        var g = e.stateNode;
        if (i !== null) {
          var T = mh(g);
          i.push(T), T.view && (o = !0);
        } else
          o || mh(g).view && (o = !0);
        yc = !0, Qv(
          g,
          Ni === 0 ? t : t + "_" + Ni,
          n
        ), Ni++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && l || $p(
        e.child,
        t,
        n,
        i,
        l
      ) && (o = !0));
      e = e.sibling;
    }
    return o;
  }
  function $a(e, t) {
    for (; e !== null; )
      e.tag === 5 ? $v(e.stateNode, e.memoizedProps) : (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && t || $a(
        e.child,
        t
      )), e = e.sibling;
  }
  function bc(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if ((e.tag !== 22 || e.memoizedState === null) && (bc(e), e.tag === 30 && (e.flags & 18874368) !== 0 && e.stateNode.paired)) {
          var t = e.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(u(544));
          var n = t.name;
          t = Ia(t.default, t.share), t !== "none" && (Bl(
            e,
            n,
            t,
            null,
            !1
          ) || $a(e.child, !1));
        }
        e = e.sibling;
      }
  }
  function Rd(e, t) {
    if (e.tag === 30) {
      var n = e.stateNode, i = e.memoizedProps, l = Yn(i, n), o = Ia(
        i.default,
        n.paired ? i.share : i.enter
      );
      o !== "none" ? Bl(e, l, o, null, !1) ? (bc(e), n.paired || t || Gl(e, i.onEnter)) : $a(e.child, !1) : bc(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Rd(e, t), e = e.sibling;
    else bc(e);
  }
  function Dd(e) {
    if ($i !== null && $i.size !== 0) {
      var t = $i;
      if ((e.subtreeFlags & 18874368) !== 0)
        for (e = e.child; e !== null; ) {
          if (e.tag !== 22 || e.memoizedState === null) {
            if (e.tag === 30 && (e.flags & 18874368) !== 0) {
              var n = e.memoizedProps, i = n.name;
              if (i != null && i !== "auto") {
                var l = t.get(i);
                if (l !== void 0) {
                  var o = Ia(
                    n.default,
                    n.share
                  );
                  if (o !== "none" && (Bl(
                    e,
                    i,
                    o,
                    null,
                    !1
                  ) ? (o = e.stateNode, l.paired = o, o.paired = l, Gl(e, n.onShare)) : $a(e.child, !1)), t.delete(i), t.size === 0) break;
                }
              }
            }
            Dd(e);
          }
          e = e.sibling;
        }
    }
  }
  function Nd(e) {
    if (e.tag === 30) {
      var t = e.memoizedProps, n = Yn(t, e.stateNode), i = $i !== null ? $i.get(n) : void 0, l = Ia(
        t.default,
        i !== void 0 ? t.share : t.exit
      );
      l !== "none" && (Bl(e, n, l, null, !1) ? i !== void 0 ? (l = e.stateNode, i.paired = l, l.paired = i, $i.delete(n), Gl(e, t.onShare)) : Gl(e, t.onExit) : $a(e.child, !1)), $i !== null && Dd(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Nd(e), e = e.sibling;
    else
      $i !== null && Dd(e);
  }
  function Fp(e) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var t = e.memoizedProps, n = Yn(t, e.stateNode);
        t = Ia(t.default, t.update), e.flags &= -5, t !== "none" && Bl(
          e,
          n,
          t,
          e.memoizedState = [],
          !1
        );
      } else
        (e.subtreeFlags & 33554432) !== 0 && Fp(e);
      e = e.sibling;
    }
  }
  function zd(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if (e.tag !== 22 || e.memoizedState === null) {
          if (e.tag === 30 && (e.flags & 18874368) !== 0) {
            var t = e.stateNode;
            t.paired !== null && (t.paired = null, $a(e.child, !1));
          }
          zd(e);
        }
        e = e.sibling;
      }
  }
  function _c(e) {
    if (e.tag === 30)
      e.stateNode.paired = null, $a(e.child, !1), zd(e);
    else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        _c(e), e = e.sibling;
    else zd(e);
  }
  function Pp(e) {
    for (e = e.child; e !== null; )
      e.tag === 30 ? $a(e.child, !1) : (e.subtreeFlags & 33554432) !== 0 && Pp(e), e = e.sibling;
  }
  function jd(e, t, n, i, l, o, g) {
    for (var T = !1; t !== null; ) {
      if (t.tag === 5) {
        var R = t.stateNode;
        if (o !== null && Ni < o.length) {
          var q = o[Ni], J = mh(R);
          (q.view || J.view) && (T = !0);
          var ue;
          if (ue = (e.flags & 4) === 0)
            if (J.clip) ue = !0;
            else {
              ue = q.rect;
              var U = J.rect;
              ue = ue.y !== U.y || ue.x !== U.x || ue.height !== U.height || ue.width !== U.width;
            }
          ue && (e.flags |= 4), J.abs ? J = !q.abs : (q = q.rect, J = J.rect, J = q.height !== J.height || q.width !== J.width), J && (e.flags |= 32);
        } else e.flags |= 32;
        (e.flags & 4) !== 0 && Qv(
          R,
          Ni === 0 ? n : n + "_" + Ni,
          l
        ), T && (e.flags & 4) !== 0 || (Qa === null && (Qa = []), Qa.push(
          R,
          Ni === 0 ? i : i + "_" + Ni,
          t.memoizedProps
        )), Ni++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && g ? e.flags |= t.flags & 32 : jd(
        e,
        t.child,
        n,
        i,
        l,
        o,
        g
      ) && (T = !0));
      t = t.sibling;
    }
    return T;
  }
  function Jp(e, t) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var n = e.memoizedProps, i = e.stateNode, l = Yn(n, i), o = Ia(n.default, n.update), g;
        g = e.memoizedState, e.memoizedState = null, i = e;
        var T = e.child;
        Ni = 0, l = jd(
          i,
          T,
          l,
          l,
          o,
          g,
          !1
        ), (e.flags & 4) !== 0 && l && Gl(e, n.onUpdate);
      } else
        (e.subtreeFlags & 33554432) !== 0 && Jp(e);
      e = e.sibling;
    }
  }
  var Vn = !1, Yt = !1, Fa = !1, Bd = !1, Wp = typeof WeakSet == "function" ? WeakSet : Set, Kn = null, Pa = !1, Pu = !1, Sc = !1, Ud = !1;
  function A0(e, t, n) {
    if (e = e.containerInfo, oh = tu, e = Ho(e), Cu(e)) {
      if ("selectionStart" in e)
        var i = {
          start: e.selectionStart,
          end: e.selectionEnd
        };
      else
        e: {
          i = (i = e.ownerDocument) && i.defaultView || window;
          var l = i.getSelection && i.getSelection();
          if (l && l.rangeCount !== 0) {
            i = l.anchorNode;
            var o = l.anchorOffset, g = l.focusNode;
            l = l.focusOffset;
            try {
              i.nodeType, g.nodeType;
            } catch {
              i = null;
              break e;
            }
            var T = 0, R = -1, q = -1, J = 0, ue = 0, U = e, Q = null;
            t: for (; ; ) {
              for (var Ce; U !== i || o !== 0 && U.nodeType !== 3 || (R = T + o), U !== g || l !== 0 && U.nodeType !== 3 || (q = T + l), U.nodeType === 3 && (T += U.nodeValue.length), (Ce = U.firstChild) !== null; )
                Q = U, U = Ce;
              for (; ; ) {
                if (U === e) break t;
                if (Q === i && ++J === o && (R = T), Q === g && ++ue === l && (q = T), (Ce = U.nextSibling) !== null) break;
                U = Q, Q = U.parentNode;
              }
              U = Ce;
            }
            i = R === -1 || q === -1 ? null : { start: R, end: q };
          } else i = null;
        }
      i = i || { start: 0, end: 0 };
    } else i = null;
    for (ch = { focusedElem: e, selectionRange: i }, tu = !1, n = (n & 335544064) === n, Kn = t, t = n ? 9270 : 1024; Kn !== null; ) {
      if (e = Kn, n && (i = e.deletions, i !== null))
        for (o = 0; o < i.length; o++)
          n && Nd(i[o]);
      if (e.alternate === null && (e.flags & 2) !== 0)
        n && Zp(e), xc(n);
      else {
        if (e.tag === 22) {
          if (i = e.alternate, e.memoizedState !== null) {
            i !== null && i.memoizedState === null && n && Nd(i), xc(n);
            continue;
          } else if (i !== null && i.memoizedState !== null) {
            n && Zp(e), xc(n);
            continue;
          }
        }
        i = e.child, (e.subtreeFlags & t) !== 0 && i !== null ? (i.return = e, Kn = i) : (n && Fp(e), xc(n));
      }
    }
    $i = null;
  }
  function xc(e) {
    for (; Kn !== null; ) {
      var t = Kn, n = e, i = t.alternate, l = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((l & 1024) !== 0 && i !== null) {
            n = void 0, l = i.memoizedProps, i = i.memoizedState;
            var o = t.stateNode;
            try {
              var g = Fs(
                t.type,
                l
              );
              n = o.getSnapshotBeforeUpdate(
                g,
                i
              ), o.__reactInternalSnapshotBeforeUpdate = n;
            } catch (T) {
              Kt(t, t.return, T);
            }
          }
          break;
        case 3:
          if ((l & 1024) !== 0) {
            if (i = t.stateNode.containerInfo, n = i.nodeType, n === 9)
              gh(i);
            else if (n === 1)
              switch (i.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  gh(i);
                  break;
                default:
                  i.textContent = "";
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
          n && i !== null && (n = Yn(
            i.memoizedProps,
            i.stateNode
          ), l = t.memoizedProps, l = Ia(l.default, l.update), l !== "none" && Bl(
            i,
            n,
            l,
            i.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((l & 1024) !== 0) throw Error(u(163));
      }
      if (i = t.sibling, i !== null) {
        i.return = t.return, Kn = i;
        break;
      }
      Kn = t.return;
    }
  }
  function ev(e, t, n) {
    var i = n.flags;
    switch (n.tag) {
      case 0:
      case 11:
      case 15:
        Ja(e, n), i & 4 && $u(5, n);
        break;
      case 1:
        if (Ja(e, n), i & 4)
          if (e = n.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (g) {
              Kt(n, n.return, g);
            }
          else {
            var l = Fs(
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
            } catch (g) {
              Kt(
                n,
                n.return,
                g
              );
            }
          }
        i & 64 && Yp(n), i & 512 && Za(n, n.return);
        break;
      case 3:
        if (Ja(e, n), i & 64 && (e = n.updateQueue, e !== null)) {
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
            Im(e, t);
          } catch (g) {
            Kt(n, n.return, g);
          }
        }
        break;
      case 27:
        t === null && i & 4 && Xp(n);
      case 26:
      case 5:
        Ja(e, n), t === null && i & 4 && Od(n), i & 512 && Za(n, n.return);
        break;
      case 12:
        Ja(e, n);
        break;
      case 31:
        Ja(e, n), i & 4 && av(e, n);
        break;
      case 13:
        Ja(e, n), i & 4 && rv(e, n), i & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (n = j0.bind(
          null,
          n
        ), gb(e, n))));
        break;
      case 22:
        if (i = n.memoizedState !== null || Vn, !i) {
          var o = t !== null && t.memoizedState !== null || Yt;
          t = Vn, l = Yt, Vn = i, (Yt = o) && !l ? (i = 2, (n.subtreeFlags & 8772) !== 0 && (i |= 1), Na(
            e,
            n,
            i
          )) : Ja(e, n), Vn = t, Yt = l;
        }
        break;
      case 30:
        Ja(e, n), i & 512 && Za(n, n.return);
        break;
      case 7:
        i & 512 && Za(n, n.return);
      default:
        Ja(e, n);
    }
  }
  function Ld(e, t) {
    for (e = e.child; e !== null; )
      tv(e, t), e = e.sibling;
  }
  function tv(e, t) {
    switch (e.tag) {
      case 5:
      case 26:
        try {
          var n = e.stateNode;
          if (t) {
            var i = n.style;
            typeof i.setProperty == "function" ? i.setProperty("display", "none", "important") : i.display = "none";
          } else {
            var l = e.stateNode, o = e.memoizedProps.style, g = o != null && o.hasOwnProperty("display") ? o.display : null;
            l.style.display = g == null || typeof g == "boolean" ? "" : ("" + g).trim();
          }
        } catch (R) {
          Kt(e, e.return, R);
        }
        Hd(e, t);
        break;
      case 6:
        try {
          e.stateNode.nodeValue = t ? "" : e.memoizedProps, St = !0;
        } catch (R) {
          Kt(e, e.return, R);
        }
        break;
      case 18:
        try {
          var T = e.stateNode;
          t ? Zv(T, !0) : Zv(e.stateNode, !1);
        } catch (R) {
          Kt(e, e.return, R);
        }
        break;
      case 22:
      case 23:
        e.memoizedState === null && Ld(e, t);
        break;
      default:
        Ld(e, t);
    }
  }
  function Hd(e, t) {
    if (e.subtreeFlags & 67108864)
      for (e = e.child; e !== null; ) {
        e: {
          var n = e, i = t;
          switch (n.tag) {
            case 4:
              tv(n, i);
              break e;
            case 22:
              n.memoizedState === null && Hd(n, i);
              break e;
            default:
              Hd(n, i);
          }
        }
        e = e.sibling;
      }
  }
  function nv(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, nv(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && li(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var on = null, zi = !1;
  function Ra(e, t, n) {
    for (n = n.child; n !== null; )
      iv(e, t, n), n = n.sibling;
  }
  function iv(e, t, n) {
    if (Jt && typeof Jt.onCommitFiberUnmount == "function")
      try {
        Jt.onCommitFiberUnmount(Xn, n);
      } catch {
      }
    switch (n.tag) {
      case 26:
        Yt || Jn(n, t), Ra(
          e,
          t,
          n
        ), n.memoizedState ? n.memoizedState.count-- : n.stateNode && !Yt && (n = n.stateNode, n.parentNode.removeChild(n));
        break;
      case 27:
        Yt || Jn(n, t), Fu(n);
        var i = on, l = zi;
        hs(n.type) && (on = n.stateNode, zi = !1), Ra(
          e,
          t,
          n
        ), lg(
          n.stateNode,
          n.type,
          n.memoizedProps
        ), on = i, zi = l;
        break;
      case 5:
        Yt || Jn(n, t), Fu(n);
      case 6:
        if (n.tag === 6 && Fu(n), i = on, l = zi, on = null, Ra(
          e,
          t,
          n
        ), on = i, zi = l, on !== null)
          if (zi)
            try {
              (on.nodeType === 9 ? on.body : on.nodeName === "HTML" ? on.ownerDocument.body : on).removeChild(n.stateNode), St = !0;
            } catch (o) {
              Kt(
                n,
                t,
                o
              );
            }
          else
            try {
              on.removeChild(n.stateNode), St = !0;
            } catch (o) {
              Kt(
                n,
                t,
                o
              );
            }
        break;
      case 18:
        on !== null && (zi ? (e = on, Xv(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          n.stateNode
        ), nu(e)) : Xv(on, n.stateNode));
        break;
      case 4:
        i = on, l = zi, on = n.stateNode.containerInfo, zi = !0, Ra(
          e,
          t,
          n
        ), on = i, zi = l;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        ss(2, n, t), Yt || ss(4, n, t), Ra(
          e,
          t,
          n
        );
        break;
      case 1:
        Yt || (Jn(n, t), i = n.stateNode, typeof i.componentWillUnmount == "function" && Vp(
          n,
          t,
          i
        )), Ra(
          e,
          t,
          n
        );
        break;
      case 21:
        Ra(
          e,
          t,
          n
        );
        break;
      case 22:
        Yt = (i = Yt) || n.memoizedState !== null, Ra(
          e,
          t,
          n
        ), Yt = i;
        break;
      case 30:
        Jn(n, t), Ra(
          e,
          t,
          n
        );
        break;
      case 7:
        Yt || Jn(n, t), Ra(
          e,
          t,
          n
        );
        break;
      default:
        Ra(
          e,
          t,
          n
        );
    }
  }
  function av(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        nu(e);
      } catch (n) {
        Kt(t, t.return, n);
      }
    }
  }
  function rv(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        nu(e);
      } catch (n) {
        Kt(t, t.return, n);
      }
  }
  function E0(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new Wp()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new Wp()), t;
      default:
        throw Error(u(435, e.tag));
    }
  }
  function Tc(e, t) {
    var n = E0(e);
    t.forEach(function(i) {
      if (!n.has(i)) {
        n.add(i);
        var l = B0.bind(null, e, i);
        i.then(l, l);
      }
    });
  }
  function _i(e, t, n) {
    var i = t.deletions;
    if (i !== null)
      for (var l = 0; l < i.length; l++) {
        var o = i[l], g = e, T = t, R = T;
        e: for (; R !== null; ) {
          switch (R.tag) {
            case 27:
              if (hs(R.type)) {
                on = R.stateNode, zi = !1;
                break e;
              }
              break;
            case 5:
              on = R.stateNode, zi = !1;
              break e;
            case 3:
            case 4:
              on = R.stateNode.containerInfo, zi = !0;
              break e;
          }
          R = R.return;
        }
        if (on === null) throw Error(u(160));
        iv(g, T, o), on = null, zi = !1, g = o.alternate, g !== null && (g.return = null), o.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        sv(t, e, n), t = t.sibling;
  }
  var Da = null;
  function sv(e, t, n) {
    var i = e.alternate, l = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (l & 4 && (i = e.updateQueue, i = i !== null ? i.events : null, i !== null))
          for (var o = 0; o < i.length; o++) {
            var g = i[o];
            g.ref.impl = g.nextImpl;
          }
        _i(t, e, n), Si(e), l & 4 && (ss(3, e, e.return), $u(3, e), ss(5, e, e.return));
        break;
      case 1:
        _i(t, e, n), Si(e), l & 512 && (Yt || i === null || Jn(i, i.return)), l & 64 && Vn && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? t : n.concat(t))));
        break;
      case 26:
        if (o = Da, _i(t, e, n), Si(e), l & 512 && (Yt || i === null || Jn(i, i.return)), l & 4)
          if (l = i !== null ? i.memoizedState : null, n = e.memoizedState, i === null)
            if (n === null)
              if (e.stateNode === null)
                if (Vn)
                  e.stateNode = Vv(
                    e.type,
                    e.memoizedProps,
                    t.containerInfo,
                    e
                  );
                else {
                  e: {
                    t = e.type, n = e.memoizedProps, l = o.ownerDocument || o;
                    t: switch (t) {
                      case "title":
                        i = l.getElementsByTagName("title")[0], (!i || i[cr] || i[Wt] || i.namespaceURI === "http://www.w3.org/2000/svg" || i.hasAttribute("itemprop")) && (i = l.createElement(t), l.head.insertBefore(
                          i,
                          l.querySelector("head > title")
                        )), Wn(i, t, n), i[Wt] = e, mt(i), t = i;
                        break e;
                      case "link":
                        if (o = hg(
                          "link",
                          "href",
                          l
                        ).get(t + (n.href || ""))) {
                          for (g = 0; g < o.length; g++)
                            if (i = o[g], i.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && i.getAttribute("rel") === (n.rel == null ? null : n.rel) && i.getAttribute("title") === (n.title == null ? null : n.title) && i.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
                              o.splice(g, 1);
                              break t;
                            }
                        }
                        i = l.createElement(t), Wn(i, t, n), l.head.appendChild(i);
                        break;
                      case "meta":
                        if (o = hg(
                          "meta",
                          "content",
                          l
                        ).get(t + (n.content || ""))) {
                          for (g = 0; g < o.length; g++)
                            if (i = o[g], i.getAttribute("content") === (n.content == null ? null : "" + n.content) && i.getAttribute("name") === (n.name == null ? null : n.name) && i.getAttribute("property") === (n.property == null ? null : n.property) && i.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && i.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
                              o.splice(g, 1);
                              break t;
                            }
                        }
                        i = l.createElement(t), Wn(i, t, n), l.head.appendChild(i);
                        break;
                      default:
                        throw Error(u(468, t));
                    }
                    i[Wt] = e, mt(i), t = i;
                  }
                  e.stateNode = t;
                }
              else
                Vn || Ah(o, e.type, e.stateNode);
            else
              e.stateNode = dg(
                o,
                n,
                e.memoizedProps
              );
          else
            l !== n ? (l === null ? (t = i.stateNode, t === null || Yt || t.parentNode.removeChild(t)) : l.count--, n === null ? Vn || Ah(o, e.type, e.stateNode) : dg(o, n, e.memoizedProps)) : n === null && e.stateNode !== null && wd(
              e,
              e.memoizedProps,
              i.memoizedProps
            );
        break;
      case 27:
        _i(t, e, n), Si(e), l & 512 && (Yt || i === null || Jn(i, i.return)), i !== null && l & 4 && wd(
          e,
          e.memoizedProps,
          i.memoizedProps
        );
        break;
      case 5:
        if (o = Fa, Fa = !1, _i(t, e, n), Fa = o, Si(e), l & 512 && (Yt || i === null || Jn(i, i.return)), e.flags & 32) {
          t = e.stateNode;
          try {
            fa(t, ""), St = !0;
          } catch (J) {
            Kt(e, e.return, J);
          }
        }
        l & 4 && e.stateNode != null && (t = e.memoizedProps, wd(
          e,
          t,
          i !== null ? i.memoizedProps : t
        )), l & 1024 && (Bd = !0);
        break;
      case 6:
        if (_i(t, e, n), Si(e), l & 4) {
          if (e.stateNode === null)
            throw Error(u(162));
          t = e.memoizedProps, n = e.stateNode;
          try {
            n.nodeValue = t, St = !0;
          } catch (J) {
            Kt(e, e.return, J);
          }
        }
        break;
      case 3:
        if (St = !1, Uc = null, o = Da, Da = so(t.containerInfo), _i(t, e, n), Da = o, Si(e), l & 4 && i !== null && i.memoizedState.isDehydrated)
          try {
            nu(t.containerInfo);
          } catch (J) {
            Kt(e, e.return, J);
          }
        Bd && (Bd = !1, lv(e)), St = !1;
        break;
      case 4:
        l = Fa, Fa = Vn, i = ca(), o = Da, Da = so(
          e.stateNode.containerInfo
        ), _i(t, e, n), Si(e), Da = o, St && Pu && (Sc = !0), St = i, Fa = l;
        break;
      case 12:
        _i(t, e, n), Si(e);
        break;
      case 31:
        _i(t, e, n), Si(e), l & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Tc(e, t)));
        break;
      case 13:
        _i(t, e, n), Si(e), e.child.flags & 8192 && e.memoizedState !== null != (i !== null && i.memoizedState !== null) && (kc = Mn()), l & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Tc(e, t)));
        break;
      case 22:
        o = e.memoizedState !== null, g = i !== null && i.memoizedState !== null;
        var T = Vn, R = Yt, q = Fa;
        Vn = T || o, Fa = q || o, Yt = R || g, _i(t, e, n), Yt = R, Fa = q, Vn = T, Si(e), l & 8192 && (t = e.stateNode, t._visibility = o ? t._visibility & -2 : t._visibility | 1, !o || i === null || g || Vn || Yt || (t = g || Yt, n = Vn, i = Yt, Vn = o || Vn, Yt = t, ls(e, 2), Vn = n, Yt = i), !o && Fa || Ld(e, o)), l & 4 && (t = e.updateQueue, t !== null && (n = t.retryQueue, n !== null && (t.retryQueue = null, Tc(e, n))));
        break;
      case 19:
        _i(t, e, n), Si(e), l & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Tc(e, t)));
        break;
      case 30:
        l & 512 && (Yt || i === null || Jn(i, i.return)), l = ca(), o = Pu, g = (n & 335544064) === n, T = e.memoizedProps, Pu = g && Ia(
          T.default,
          T.update
        ) !== "none", _i(t, e, n), Si(e), g && i !== null && St && (e.flags |= 4), Pu = o, St = l;
        break;
      case 21:
        break;
      case 7:
        l & 512 && (Yt || i === null || Jn(i, i.return)), i && i.stateNode !== null && (i.stateNode._fragmentFiber = e);
      default:
        _i(t, e, n), Si(e);
    }
  }
  function Si(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var n, i = e.return; i !== null; ) {
          if (Gp(i)) {
            n = i;
            break;
          }
          i = i.return;
        }
        i = null;
        for (var l = e.return; l !== null; ) {
          if (Md(l)) {
            var o = l.stateNode;
            i === null ? i = [o] : i.push(o);
          }
          if (kd(l)) break;
          l = l.return;
        }
        var g = i;
        if (n == null) throw Error(u(160));
        switch (n.tag) {
          case 27:
            var T = n.stateNode, R = Cd(e);
            gc(
              e,
              R,
              T,
              g
            );
            break;
          case 5:
            var q = n.stateNode;
            n.flags & 32 && (fa(q, ""), n.flags &= -33);
            var J = Cd(e);
            gc(
              e,
              J,
              q,
              g
            );
            break;
          case 3:
          case 4:
            var ue = n.stateNode.containerInfo, U = Cd(e);
            Id(
              e,
              U,
              ue,
              g
            );
            break;
          default:
            throw Error(u(161));
        }
      } catch (Q) {
        Kt(e, e.return, Q);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function lv(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        lv(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, tu = !0, t.reset(), tu = !1), e = e.sibling;
      }
  }
  function Ul(e, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        uv(t, e), t = t.sibling;
    else Jp(t);
  }
  function uv(e, t) {
    var n = e.alternate;
    if (n === null) Rd(e, !1);
    else
      switch (e.tag) {
        case 3:
          if (Ud = Pa = !1, Qp(), Ul(t, e), !Pa && !Sc) {
            if (e = Qa, e !== null)
              for (var i = 0; i < e.length; i += 3) {
                n = e[i];
                var l = e[i + 1];
                $v(n, e[i + 2]), n = n.ownerDocument.documentElement, n !== null && n.animate(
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
            )), Ud = !0;
          }
          Qa = null;
          break;
        case 5:
          Ul(t, e);
          break;
        case 4:
          i = Pa, Pa = !1, Ul(t, e), Pa && (Sc = !0), Pa = i;
          break;
        case 22:
          e.memoizedState === null && (n.memoizedState !== null ? Rd(e, !1) : Ul(t, e));
          break;
        case 30:
          i = Pa, l = Qp(), Pa = !1, Ul(t, e), Pa && (e.flags |= 4);
          var o = e.memoizedProps, g = e.stateNode;
          t = Yn(o, g), g = Yn(n.memoizedProps, g);
          var T = Ia(o.default, o.update);
          T === "none" ? t = !1 : (o = n.memoizedState, n.memoizedState = null, n = e.child, Ni = 0, t = jd(
            e,
            n,
            t,
            g,
            T,
            o,
            !0
          ), Ni !== (o === null ? 0 : o.length) && (e.flags |= 32)), (e.flags & 4) !== 0 && t ? (Gl(
            e,
            e.memoizedProps.onUpdate
          ), Qa = l) : l !== null && (l.push.apply(l, Qa), Qa = l), Pa = (e.flags & 32) !== 0 ? !0 : i;
          break;
        default:
          Ul(t, e);
      }
  }
  function Ja(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        ev(e, t.alternate, t), t = t.sibling;
  }
  function ls(e, t) {
    for (e = e.child; e !== null; ) {
      var n = e, i = t;
      switch (n.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          ss(4, n, n.return), ls(
            n,
            i
          );
          break;
        case 1:
          Jn(n, n.return);
          var l = n.stateNode;
          typeof l.componentWillUnmount == "function" && Vp(
            n,
            n.return,
            l
          ), ls(
            n,
            i
          );
          break;
        case 27:
          (i & 2) !== 0 && lg(
            n.stateNode,
            n.type,
            n.memoizedProps
          );
        case 5:
          Jn(n, n.return), n.tag !== 5 && n.tag !== 27 || Fu(n), ls(
            n,
            i
          );
          break;
        case 6:
          Fu(n);
          break;
        case 26:
          Jn(n, n.return), l = n.stateNode, n.memoizedState !== null || l === null || Yt || l.parentNode.removeChild(l), ls(
            n,
            i
          );
          break;
        case 22:
          n.memoizedState === null && ls(
            n,
            i
          );
          break;
        case 30:
          Jn(n, n.return), ls(
            n,
            i
          );
          break;
        case 7:
          Jn(n, n.return);
        default:
          ls(
            n,
            i
          );
      }
      e = e.sibling;
    }
  }
  function Na(e, t, n) {
    for (n = (t.subtreeFlags & 8772) !== 0 ? n : n & -2, t = t.child; t !== null; ) {
      var i = t.alternate, l = e, o = t, g = o.flags, T = (n & 1) !== 0;
      switch (o.tag) {
        case 0:
        case 11:
        case 15:
          Na(
            l,
            o,
            n
          ), $u(4, o);
          break;
        case 1:
          if (Na(
            l,
            o,
            n
          ), i = o, l = i.stateNode, typeof l.componentDidMount == "function")
            try {
              l.componentDidMount();
            } catch (J) {
              Kt(i, i.return, J);
            }
          if (i = o, l = i.updateQueue, l !== null) {
            var R = i.stateNode;
            try {
              var q = l.shared.hiddenCallbacks;
              if (q !== null)
                for (l.shared.hiddenCallbacks = null, l = 0; l < q.length; l++)
                  Cm(q[l], R);
            } catch (J) {
              Kt(i, i.return, J);
            }
          }
          T && g & 64 && Yp(o), Za(o, o.return);
          break;
        case 27:
          (n & 2) !== 0 && Xp(o);
        case 5:
          o.tag !== 5 && o.tag !== 27 || Kp(o), Na(
            l,
            o,
            n
          ), T && i === null && g & 4 && Od(o), Za(o, o.return);
          break;
        case 6:
          Kp(o);
          break;
        case 26:
          R = o.stateNode, o.memoizedState !== null || R === null || Vn || Ah(
            so(R.ownerDocument),
            o.type,
            R
          ), Na(
            l,
            o,
            n
          ), T && i === null && g & 4 && Od(o), Za(o, o.return);
          break;
        case 12:
          Na(
            l,
            o,
            n
          );
          break;
        case 31:
          Na(
            l,
            o,
            n
          ), T && g & 4 && av(l, o);
          break;
        case 13:
          Na(
            l,
            o,
            n
          ), T && g & 4 && rv(l, o);
          break;
        case 22:
          o.memoizedState === null && Na(
            l,
            o,
            n
          ), Za(o, o.return);
          break;
        case 30:
          Na(
            l,
            o,
            n
          ), Za(o, o.return);
          break;
        case 7:
          Za(o, o.return);
        default:
          Na(
            l,
            o,
            n
          );
      }
      t = t.sibling;
    }
  }
  function qd(e, t) {
    var n = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && ju(n));
  }
  function Yd(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && ju(e));
  }
  function ma(e, t, n, i) {
    var l = (n & 335544064) === n;
    if (t.subtreeFlags & (l ? 10262 : 10256))
      for (t = t.child; t !== null; )
        ov(
          e,
          t,
          n,
          i
        ), t = t.sibling;
    else l && Pp(t);
  }
  function ov(e, t, n, i) {
    var l = (n & 335544064) === n;
    l && t.alternate === null && t.return !== null && t.return.alternate !== null && _c(t);
    var o = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        ma(
          e,
          t,
          n,
          i
        ), o & 2048 && $u(9, t);
        break;
      case 1:
        ma(
          e,
          t,
          n,
          i
        );
        break;
      case 3:
        ma(
          e,
          t,
          n,
          i
        ), l && Ud && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), o & 2048 && (o = null, t.alternate !== null && (o = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== o && (t.refCount++, o != null && ju(o)));
        break;
      case 12:
        if (o & 2048) {
          ma(
            e,
            t,
            n,
            i
          ), o = t.stateNode;
          try {
            var g = t.memoizedProps, T = g.id, R = g.onPostCommit;
            typeof R == "function" && R(
              T,
              t.alternate === null ? "mount" : "update",
              o.passiveEffectDuration,
              -0
            );
          } catch (q) {
            Kt(t, t.return, q);
          }
        } else
          ma(
            e,
            t,
            n,
            i
          );
        break;
      case 31:
        ma(
          e,
          t,
          n,
          i
        );
        break;
      case 13:
        ma(
          e,
          t,
          n,
          i
        );
        break;
      case 23:
        break;
      case 22:
        g = t.stateNode, T = t.alternate, t.memoizedState !== null ? (l && T !== null && T.memoizedState === null && _c(T), g._visibility & 2 ? ma(
          e,
          t,
          n,
          i
        ) : Ju(
          e,
          t
        )) : (l && T !== null && T.memoizedState !== null && _c(t), g._visibility & 2 ? ma(
          e,
          t,
          n,
          i
        ) : (g._visibility |= 2, Ll(
          e,
          t,
          n,
          i,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), o & 2048 && qd(T, t);
        break;
      case 24:
        ma(
          e,
          t,
          n,
          i
        ), o & 2048 && Yd(t.alternate, t);
        break;
      case 30:
        l && (o = t.alternate, o !== null && ($a(o.child, !0), $a(t.child, !0))), ma(
          e,
          t,
          n,
          i
        );
        break;
      default:
        ma(
          e,
          t,
          n,
          i
        );
    }
  }
  function Ll(e, t, n, i, l) {
    for (l = l && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var o = e, g = t, T = n, R = i, q = g.flags;
      switch (g.tag) {
        case 0:
        case 11:
        case 15:
          Ll(
            o,
            g,
            T,
            R,
            l
          ), $u(8, g);
          break;
        case 23:
          break;
        case 22:
          var J = g.stateNode;
          g.memoizedState !== null ? J._visibility & 2 ? Ll(
            o,
            g,
            T,
            R,
            l
          ) : Ju(
            o,
            g
          ) : (J._visibility |= 2, Ll(
            o,
            g,
            T,
            R,
            l
          )), l && q & 2048 && qd(
            g.alternate,
            g
          );
          break;
        case 24:
          Ll(
            o,
            g,
            T,
            R,
            l
          ), l && q & 2048 && Yd(g.alternate, g);
          break;
        default:
          Ll(
            o,
            g,
            T,
            R,
            l
          );
      }
      t = t.sibling;
    }
  }
  function Ju(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var n = e, i = t, l = i.flags;
        switch (i.tag) {
          case 22:
            Ju(n, i), l & 2048 && qd(
              i.alternate,
              i
            );
            break;
          case 24:
            Ju(n, i), l & 2048 && Yd(i.alternate, i);
            break;
          default:
            Ju(n, i);
        }
        t = t.sibling;
      }
  }
  var Ps = 8192;
  function Js(e, t, n) {
    if (e.subtreeFlags & Ps)
      for (e = e.child; e !== null; )
        cv(
          e,
          t,
          n
        ), e = e.sibling;
  }
  function cv(e, t, n) {
    switch (e.tag) {
      case 26:
        Js(
          e,
          t,
          n
        ), e.flags & Ps && (e.memoizedState !== null ? Ib(
          n,
          Da,
          e.memoizedState,
          e.memoizedProps
        ) : (e = e.stateNode, (t & 335544128) === t && gg(n, e)));
        break;
      case 5:
        Js(
          e,
          t,
          n
        ), e.flags & Ps && (e = e.stateNode, (t & 335544128) === t && gg(n, e));
        break;
      case 3:
      case 4:
        var i = Da;
        Da = so(e.stateNode.containerInfo), Js(
          e,
          t,
          n
        ), Da = i;
        break;
      case 22:
        e.memoizedState === null && (i = e.alternate, i !== null && i.memoizedState !== null ? (i = Ps, Ps = 16777216, Js(
          e,
          t,
          n
        ), Ps = i) : Js(
          e,
          t,
          n
        ));
        break;
      case 30:
        if ((e.flags & Ps) !== 0 && (i = e.memoizedProps.name, i != null && i !== "auto")) {
          var l = e.stateNode;
          l.paired = null, $i === null && ($i = /* @__PURE__ */ new Map()), $i.set(i, l);
        }
        Js(
          e,
          t,
          n
        );
        break;
      default:
        Js(
          e,
          t,
          n
        );
    }
  }
  function fv(e) {
    var t = e.alternate;
    if (t !== null && (e = t.child, e !== null)) {
      t.child = null;
      do
        t = e.sibling, e.sibling = null, e = t;
      while (e !== null);
    }
  }
  function Wu(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var n = 0; n < t.length; n++) {
          var i = t[n];
          Kn = i, hv(
            i,
            e
          );
        }
      fv(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        dv(e), e = e.sibling;
  }
  function dv(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        Wu(e), e.flags & 2048 && ss(9, e, e.return);
        break;
      case 3:
        Wu(e);
        break;
      case 12:
        Wu(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, Ac(e)) : Wu(e);
        break;
      default:
        Wu(e);
    }
  }
  function Ac(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var n = 0; n < t.length; n++) {
          var i = t[n];
          Kn = i, hv(
            i,
            e
          );
        }
      fv(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          ss(8, t, t.return), Ac(t);
          break;
        case 22:
          n = t.stateNode, n._visibility & 2 && (n._visibility &= -3, Ac(t));
          break;
        default:
          Ac(t);
      }
      e = e.sibling;
    }
  }
  function hv(e, t) {
    for (; Kn !== null; ) {
      var n = Kn;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          ss(8, n, t);
          break;
        case 23:
        case 22:
          if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
            var i = n.memoizedState.cachePool.pool;
            i != null && i.refCount++;
          }
          break;
        case 24:
          ju(n.memoizedState.cache);
      }
      if (i = n.child, i !== null) i.return = n, Kn = i;
      else
        e: for (n = e; Kn !== null; ) {
          i = Kn;
          var l = i.sibling, o = i.return;
          if (nv(i), i === n) {
            Kn = null;
            break e;
          }
          if (l !== null) {
            l.return = o, Kn = l;
            break e;
          }
          Kn = o;
        }
    }
  }
  var k0 = {
    getCacheForType: function(e) {
      var t = $n(wn), n = t.data.get(e);
      return n === void 0 && (n = e(), t.data.set(e, n)), n;
    },
    cacheSignal: function() {
      return $n(wn).controller.signal;
    }
  }, M0 = typeof WeakMap == "function" ? WeakMap : Map, qt = 0, $t = null, Et = null, wt = 0, Vt = 0, Fi = null, us = !1, Hl = !1, Vd = !1, Or = 0, gn = 0, os = 0, Ws = 0, Ec = 0, Pi = 0, ql = 0, eo = null, ji = null, Kd = !1, kc = 0, mv = 0, Mc = 1 / 0, Oc = null, cs = null, fn = 0, za = null, el = null, Wa = 0, Gd = 0, Xd = null, pv = null, Yl = null, Vl = null, Kl = null, to = 0, wc = null;
  function Ji() {
    return (qt & 2) !== 0 && wt !== 0 ? wt & -wt : Ye.T !== null ? nh() : Qt();
  }
  function vv() {
    if (Pi === 0)
      if ((wt & 536870912) === 0 || ot) {
        var e = Vi;
        Vi <<= 1, (Vi & 3932160) === 0 && (Vi = 262144), Pi = e;
      } else Pi = 536870912;
    return e = Fn.current, e !== null && (e.flags |= 32), Pi;
  }
  function Gl(e, t) {
    if (t != null) {
      var n = e.stateNode, i = n.ref;
      i === null && (i = n.ref = Fv(
        Yn(e.memoizedProps, n)
      )), Vl === null && (Vl = []), Vl.push(t.bind(null, i));
    }
  }
  function Bi(e, t, n) {
    (e === $t && (Vt === 2 || Vt === 9) || e.cancelPendingCommit !== null) && (Xl(e, 0), fs(
      e,
      wt,
      Pi,
      !1
    )), ri(e, n), ((qt & 2) === 0 || e !== $t) && (e === $t && ((qt & 2) === 0 && (Ws |= n), gn === 4 && fs(
      e,
      wt,
      Pi,
      !1
    )), er(e));
  }
  function gv(e, t, n) {
    if ((qt & 6) !== 0) throw Error(u(327));
    var i = !n && (t & 127) === 0 && (t & e.expiredLanes) === 0 || Aa(e, t), l = i ? C0(e, t) : Qd(e, t, !0), o = i;
    do {
      if (l === 0) {
        Hl && !i && fs(e, t, 0, !1);
        break;
      } else {
        if (n = e.current.alternate, o && !O0(n)) {
          l = Qd(e, t, !1), o = !1;
          continue;
        }
        if (l === 2) {
          if (o = t, e.errorRecoveryDisabledLanes & o)
            var g = 0;
          else
            g = e.pendingLanes & -536870913, g = g !== 0 ? g : g & 536870912 ? 536870912 : 0;
          if (g !== 0) {
            t = g;
            e: {
              var T = e;
              l = eo;
              var R = T.current.memoizedState.isDehydrated;
              if (R && (Xl(T, g).flags |= 256), g = Qd(
                T,
                g,
                !1
              ), g !== 2 && g !== 6) {
                if (Vd && !R) {
                  T.errorRecoveryDisabledLanes |= o, Ws |= o, l = 4;
                  break e;
                }
                o = ji, ji = l, o !== null && (ji === null ? ji = o : ji.push.apply(
                  ji,
                  o
                ));
              }
              l = g;
            }
            if (o = !1, l !== 2) continue;
          }
        }
        if (l === 1) {
          Xl(e, 0), fs(e, t, 0, !0);
          break;
        }
        e: {
          switch (i = e, o = l, o) {
            case 0:
            case 1:
              throw Error(u(345));
            case 4:
              if ((t & 4194048) !== t && (t & 62914560) !== t)
                break;
            case 6:
              fs(
                i,
                t,
                Pi,
                !us
              );
              break e;
            case 2:
              ji = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(u(329));
          }
          if ((t & 62914560) === t && (l = kc + 300 - Mn(), 10 < l)) {
            if (fs(
              i,
              t,
              Pi,
              !us
            ), ra(i, 0, !0) !== 0) break e;
            Wa = t, i.timeoutHandle = hh(
              yv.bind(
                null,
                i,
                n,
                ji,
                Oc,
                Kd,
                t,
                Pi,
                Ws,
                ql,
                us,
                o,
                "Throttled",
                -0,
                0
              ),
              l
            );
            break e;
          }
          yv(
            i,
            n,
            ji,
            Oc,
            Kd,
            t,
            Pi,
            Ws,
            ql,
            us,
            o,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    er(e);
  }
  function yv(e, t, n, i, l, o, g, T, R, q, J, ue, U, Q) {
    e.timeoutHandle = -1;
    var Ce = t.subtreeFlags, Qe = (o & 335544064) === o;
    if (ue = null, (Qe || Ce & 8192 || (Ce & 16785408) === 16785408) && (ue = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: vi
    }, $i = null, cv(
      t,
      o,
      ue
    ), Qe && (Ce = ue, Qe = e.containerInfo, Qe = (Qe.nodeType === 9 ? Qe : Qe.ownerDocument).__reactViewTransition, Qe != null && (Ce.count++, Ce.waitingForViewTransition = !0, Ce = oo.bind(Ce), Qe.finished.then(Ce, Ce))), Ce = (o & 62914560) === o ? kc - Mn() : (o & 4194048) === o ? mv - Mn() : 0, Ce = Rb(
      ue,
      Ce
    ), Ce !== null)) {
      Wa = o, e.cancelPendingCommit = Ce(
        kv.bind(
          null,
          e,
          t,
          o,
          n,
          i,
          l,
          g,
          T,
          R,
          q,
          J,
          ue,
          null,
          U,
          Q
        )
      ), fs(e, o, g, !q);
      return;
    }
    kv(
      e,
      t,
      o,
      n,
      i,
      l,
      g,
      T,
      R,
      q,
      J,
      ue
    );
  }
  function O0(e) {
    for (var t = e; ; ) {
      var n = t.tag;
      if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null)))
        for (var i = 0; i < n.length; i++) {
          var l = n[i], o = l.getSnapshot;
          l = l.value;
          try {
            if (!gi(o(), l)) return !1;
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
  function fs(e, t, n, i) {
    t = Br(e, t), t &= ~Ec, t &= ~Ws, e.suspendedLanes |= t, e.pingedLanes &= ~t, i && (e.warmLanes |= t), i = e.expirationTimes;
    for (var l = t; 0 < l; ) {
      var o = 31 - De(l), g = 1 << o;
      i[o] = -1, l &= ~g;
    }
    n !== 0 && ol(e, n, t);
  }
  function Cc() {
    return (qt & 6) === 0 ? (no(0), !1) : !0;
  }
  function Zd() {
    if (Et !== null) {
      if (Vt === 0)
        var e = Et.return;
      else
        e = Et, xr = qs = null, td(e), Rl = null, Lu = 0, e = Et;
      for (; e !== null; )
        qp(e.alternate, e), e = e.return;
      Et = null;
    }
  }
  function Xl(e, t) {
    var n = e.timeoutHandle;
    return n !== -1 && (e.timeoutHandle = -1, J0(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), Wa = 0, Zd(), $t = e, Et = n = Z(e.current, null), wt = t, Vt = 0, Fi = null, us = !1, Hl = Aa(e, t), Vd = !1, ql = Pi = Ec = Ws = os = gn = 0, ji = eo = null, Kd = !1, Or = Br(e, t), f(), n;
  }
  function bv(e, t) {
    gt = null, Ye.H = oc, t === Il || t === $o ? (t = km(), Vt = 3) : t === Yf ? (t = km(), Vt = 4) : Vt = t === vd ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, Fi = t, Et === null && (gn = 1, cc(
      e,
      ae(t, e.current)
    ));
  }
  function _v() {
    var e = Fn.current;
    return e === null ? !0 : (wt & 4194048) === wt ? oi === null : (wt & 62914560) === wt || (wt & 536870912) !== 0 ? e === oi : !1;
  }
  function Sv() {
    var e = Ye.H;
    return Ye.H = oc, e === null ? oc : e;
  }
  function xv() {
    var e = Ye.A;
    return Ye.A = k0, e;
  }
  function Ic() {
    gn = 4, us || (wt & 4194048) !== wt && Fn.current !== null || (Hl = !0), (os & 134217727) === 0 && (Ws & 134217727) === 0 || $t === null || fs(
      $t,
      wt,
      Pi,
      !1
    );
  }
  function Qd(e, t, n) {
    var i = qt;
    qt |= 2;
    var l = Sv(), o = xv();
    ($t !== e || wt !== t) && (Oc = null, Xl(e, t)), t = !1;
    var g = gn;
    e: do
      try {
        if (Vt !== 0 && Et !== null) {
          var T = Et, R = Fi;
          switch (Vt) {
            case 8:
              Zd(), g = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              Fn.current === null && (t = !0);
              var q = Vt;
              if (Vt = 0, Fi = null, Zl(e, T, R, q), n && Hl) {
                g = 0;
                break e;
              }
              break;
            default:
              q = Vt, Vt = 0, Fi = null, Zl(e, T, R, q);
          }
        }
        w0(), g = gn;
        break;
      } catch (J) {
        bv(e, J);
      }
    while (!0);
    return t && e.shellSuspendCounter++, xr = qs = null, qt = i, Ye.H = l, Ye.A = o, Et === null && ($t = null, wt = 0, f()), g;
  }
  function w0() {
    for (; Et !== null; ) Tv(Et);
  }
  function C0(e, t) {
    var n = qt;
    qt |= 2;
    var i = Sv(), l = xv();
    $t !== e || wt !== t ? (Oc = null, Mc = Mn() + 500, Xl(e, t)) : Hl = Aa(
      e,
      t
    );
    e: do
      try {
        if (Vt !== 0 && Et !== null) {
          t = Et;
          var o = Fi;
          t: switch (Vt) {
            case 1:
              Vt = 0, Fi = null, Zl(e, t, o, 1);
              break;
            case 2:
            case 9:
              if (Am(o)) {
                Vt = 0, Fi = null, Av(t);
                break;
              }
              t = function() {
                Vt !== 2 && Vt !== 9 || $t !== e || (Vt = 7), er(e);
              }, o.then(t, t);
              break e;
            case 3:
              Vt = 7;
              break e;
            case 4:
              Vt = 5;
              break e;
            case 7:
              Am(o) ? (Vt = 0, Fi = null, Av(t)) : (Vt = 0, Fi = null, Zl(e, t, o, 7));
              break;
            case 5:
              var g = null;
              switch (Et.tag) {
                case 26:
                  g = Et.memoizedState;
                case 5:
                case 27:
                  var T = Et;
                  if (g ? pg(g) : T.stateNode.complete) {
                    Vt = 0, Fi = null;
                    var R = T.sibling;
                    if (R !== null) Et = R;
                    else {
                      var q = T.return;
                      q !== null ? (Et = q, Rc(q)) : Et = null;
                    }
                    break t;
                  }
              }
              Vt = 0, Fi = null, Zl(e, t, o, 5);
              break;
            case 6:
              Vt = 0, Fi = null, Zl(e, t, o, 6);
              break;
            case 8:
              Zd(), gn = 6;
              break e;
            default:
              throw Error(u(462));
          }
        }
        I0();
        break;
      } catch (J) {
        bv(e, J);
      }
    while (!0);
    return xr = qs = null, Ye.H = i, Ye.A = l, qt = n, Et !== null ? 0 : ($t = null, wt = 0, f(), gn);
  }
  function I0() {
    for (; Et !== null && !jr(); )
      Tv(Et);
  }
  function Tv(e) {
    var t = Lp(e.alternate, e, Or);
    e.memoizedProps = e.pendingProps, t === null ? Rc(e) : Et = t;
  }
  function Av(e) {
    var t = e, n = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = Rp(
          n,
          t,
          t.pendingProps,
          t.type,
          void 0,
          wt
        );
        break;
      case 11:
        t = Rp(
          n,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          wt
        );
        break;
      case 5:
        td(t);
        var i = t;
        i === Ht && (ot ? (Sr(i), i.tag === 5 && i.stateNode != null && (vt = i.stateNode)) : (Sr(i), ot = !0));
      default:
        qp(n, t), t = Et = W(t, Or), t = Lp(n, t, Or);
    }
    e.memoizedProps = e.pendingProps, t === null ? Rc(e) : Et = t;
  }
  function Zl(e, t, n, i) {
    xr = qs = null, td(t), Rl = null, Lu = 0;
    var l = t.return;
    try {
      if (y0(
        e,
        l,
        t,
        n,
        wt
      )) {
        gn = 1, cc(
          e,
          ae(n, e.current)
        ), Et = null;
        return;
      }
    } catch (o) {
      if (l !== null) throw Et = l, o;
      gn = 1, cc(
        e,
        ae(n, e.current)
      ), Et = null;
      return;
    }
    t.flags & 32768 ? (ot || i === 1 ? e = !0 : Hl || (wt & 536870912) !== 0 ? e = !1 : (us = e = !0, (i === 2 || i === 9 || i === 3 || i === 6) && (i = Fn.current, i !== null && i.tag === 13 && (i.flags |= 16384))), Ev(t, e)) : Rc(t);
  }
  function Rc(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        Ev(
          t,
          us
        );
        return;
      }
      e = t.return;
      var n = x0(
        t.alternate,
        t,
        Or
      );
      if (n !== null) {
        Et = n;
        return;
      }
      if (t = t.sibling, t !== null) {
        Et = t;
        return;
      }
      Et = t = e;
    } while (t !== null);
    gn === 0 && (gn = 5);
  }
  function Ev(e, t) {
    do {
      var n = T0(e.alternate, e);
      if (n !== null) {
        n.flags &= 32767, Et = n;
        return;
      }
      if (n = e.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling, e !== null)) {
        Et = e;
        return;
      }
      Et = e = n;
    } while (e !== null);
    gn = 6, Et = null;
  }
  function kv(e, t, n, i, l, o, g, T, R, q, J, ue) {
    e.cancelPendingCommit = null;
    do
      Dc();
    while (fn !== 0);
    if ((qt & 6) !== 0) throw Error(u(327));
    if (t !== null) {
      if (t === e.current) throw Error(u(177));
      e === $t && (Et = $t = null, wt = 0), el = t, za = e, Wa = n, Xd = l, pv = i, R0(
        e,
        t,
        n,
        g,
        T,
        R,
        ue
      );
    }
  }
  function R0(e, t, n, i, l, o, g) {
    var T = t.lanes | t.childLanes;
    if (Gd = T, T |= c, As(
      e,
      n,
      T,
      i,
      l,
      o
    ), Vl = null, (n & 335544064) === n ? (Kl = s0(e), i = 10262) : (Kl = null, i = 10256), (t.subtreeFlags & i) !== 0 || (t.flags & i) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, U0(sr, function() {
      return Jd(), null;
    })) : (e.callbackNode = null, e.callbackPriority = 0), yc = !1, i = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || i) {
      i = Ye.T, Ye.T = null, l = it.p, it.p = 2, o = qt, qt |= 4;
      try {
        A0(e, t, n);
      } finally {
        qt = o, it.p = l, Ye.T = i;
      }
    }
    fn = 1, yc ? Yl = ab(
      g,
      e.containerInfo,
      Kl,
      $d,
      Fd,
      N0,
      Pd,
      Jd,
      D0
    ) : ($d(), Fd(), Pd());
  }
  function D0(e) {
    if (fn !== 0) {
      var t = za.onRecoverableError;
      t(e, { componentStack: null });
    }
  }
  function N0() {
    fn === 3 && (fn = 0, uv(el, za), fn = 4);
  }
  function $d() {
    if (fn === 1) {
      fn = 0;
      var e = za, t = el, n = Wa, i = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || i) {
        i = Ye.T, Ye.T = null;
        var l = it.p;
        it.p = 2;
        var o = qt;
        qt |= 4;
        try {
          Pu = Sc = !1, sv(t, e, n), n = ch;
          var g = Ho(e.containerInfo), T = n.focusedElem, R = n.selectionRange;
          if (g !== T && T && T.ownerDocument && wu(
            T.ownerDocument.documentElement,
            T
          )) {
            if (R !== null && Cu(T)) {
              var q = R.start, J = R.end;
              if (J === void 0 && (J = q), "selectionStart" in T)
                T.selectionStart = q, T.selectionEnd = Math.min(
                  J,
                  T.value.length
                );
              else {
                var ue = T.ownerDocument || document, U = ue && ue.defaultView || window;
                if (U.getSelection) {
                  var Q = U.getSelection(), Ce = T.textContent.length, Qe = Math.min(R.start, Ce), yt = R.end === void 0 ? Qe : Math.min(R.end, Ce);
                  !Q.extend && Qe > yt && (g = yt, yt = Qe, Qe = g);
                  var H = Ou(
                    T,
                    Qe
                  ), j = Ou(
                    T,
                    yt
                  );
                  if (H && j && (Q.rangeCount !== 1 || Q.anchorNode !== H.node || Q.anchorOffset !== H.offset || Q.focusNode !== j.node || Q.focusOffset !== j.offset)) {
                    var G = ue.createRange();
                    G.setStart(H.node, H.offset), Q.removeAllRanges(), Qe > yt ? (Q.addRange(G), Q.extend(j.node, j.offset)) : (G.setEnd(j.node, j.offset), Q.addRange(G));
                  }
                }
              }
            }
            for (ue = [], Q = T; Q = Q.parentNode; )
              Q.nodeType === 1 && ue.push({
                element: Q,
                left: Q.scrollLeft,
                top: Q.scrollTop
              });
            for (typeof T.focus == "function" && T.focus(), T = 0; T < ue.length; T++) {
              var le = ue[T];
              le.element.scrollLeft = le.left, le.element.scrollTop = le.top;
            }
          }
          tu = !!oh, ch = oh = null;
        } finally {
          qt = o, it.p = l, Ye.T = i;
        }
      }
      e.current = t, fn = 2;
    }
  }
  function Fd() {
    if (fn === 2) {
      fn = 0;
      var e = za, t = el, n = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || n) {
        n = Ye.T, Ye.T = null;
        var i = it.p;
        it.p = 2;
        var l = qt;
        qt |= 4;
        try {
          ev(e, t.alternate, t);
        } finally {
          qt = l, it.p = i, Ye.T = n;
        }
      }
      fn = 3;
    }
  }
  function Pd() {
    if (fn === 4 || fn === 3) {
      fn = 0;
      var e = Yl;
      Yl = null, xa();
      var t = za, n = el, i = Wa, l = pv, o = (i & 335544064) === i ? 10262 : 10256;
      if ((n.subtreeFlags & o) !== 0 || (n.flags & o) !== 0 ? fn = 5 : (fn = 0, el = za = null, Mv(t, t.pendingLanes)), o = t.pendingLanes, o === 0 && (cs = null), rt(i), n = n.stateNode, Jt && typeof Jt.onCommitFiberRoot == "function")
        try {
          Jt.onCommitFiberRoot(
            Xn,
            n,
            void 0,
            (n.current.flags & 128) === 128
          );
        } catch {
        }
      if (l !== null) {
        n = Ye.T, o = it.p, it.p = 2, Ye.T = null;
        try {
          for (var g = t.onRecoverableError, T = 0; T < l.length; T++) {
            var R = l[T];
            g(R.value, {
              componentStack: R.stack
            });
          }
        } finally {
          Ye.T = n, it.p = o;
        }
      }
      if (l = Vl, g = Kl, Kl = null, l !== null && (Vl = null, g === null && (g = []), e !== null))
        for (R = 0; R < l.length; R++)
          n = (0, l[R])(
            g
          ), n !== void 0 && e.finished.finally(n);
      (Wa & 3) !== 0 && Dc(), er(t), o = t.pendingLanes, (i & 261930) !== 0 && (o & 42) !== 0 ? t === wc ? to++ : (to = 0, wc = t) : (to = 0, wc = null), no(0);
    }
  }
  function Mv(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, ju(t)));
  }
  function Dc() {
    return Yl !== null && (Yl.skipTransition(), Yl = null), $d(), Fd(), Pd(), Jd();
  }
  function Jd() {
    if (fn !== 5) return !1;
    var e = za, t = Gd;
    Gd = 0;
    var n = rt(Wa), i = Ye.T, l = it.p;
    try {
      it.p = 32 > n ? 32 : n, Ye.T = null, n = Xd, Xd = null;
      var o = za, g = Wa;
      if (fn = 0, el = za = null, Wa = 0, (qt & 6) !== 0) throw Error(u(331));
      var T = qt;
      if (qt |= 4, dv(o.current), ov(
        o,
        o.current,
        g,
        n
      ), qt = T, no(0, !1), Jt && typeof Jt.onPostCommitFiberRoot == "function")
        try {
          Jt.onPostCommitFiberRoot(Xn, o);
        } catch {
        }
      return !0;
    } finally {
      it.p = l, Ye.T = i, Mv(e, t);
    }
  }
  function Ov(e, t, n) {
    t = ae(n, t), t = pd(e.stateNode, t, 2), e = ns(e, t, 2), e !== null && (ri(e, 2), er(e));
  }
  function Kt(e, t, n) {
    if (e.tag === 3)
      Ov(e, e, n);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          Ov(
            t,
            e,
            n
          );
          break;
        } else if (t.tag === 1) {
          var i = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof i.componentDidCatch == "function" && (cs === null || !cs.has(i))) {
            e = ae(n, e), n = Ap(2), i = ns(t, n, 2), i !== null && (Ep(
              n,
              i,
              t,
              e
            ), ri(i, 2), er(i));
            break;
          }
        }
        t = t.return;
      }
  }
  function Wd(e, t, n) {
    var i = e.pingCache;
    if (i === null) {
      i = e.pingCache = new M0();
      var l = /* @__PURE__ */ new Set();
      i.set(t, l);
    } else
      l = i.get(t), l === void 0 && (l = /* @__PURE__ */ new Set(), i.set(t, l));
    l.has(n) || (Vd = !0, l.add(n), e = z0.bind(null, e, t, n), t.then(e, e));
  }
  function z0(e, t, n) {
    var i = e.pingCache;
    i !== null && i.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, $t === e && (wt & n) === n && ((gn === 4 || gn === 3 && (wt & 62914560) === wt && 300 > Mn() - kc) && (qt & 2) === 0 ? Xl(e, 0) : Ec |= n, ql === wt && (ql = 0)), er(e);
  }
  function wv(e, t) {
    t === 0 && (t = Ur()), e = b(e, t), e !== null && (ri(e, t), er(e));
  }
  function j0(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), wv(e, n);
  }
  function B0(e, t) {
    var n = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var i = e.stateNode, l = e.memoizedState;
        l !== null && (n = l.retryLane);
        break;
      case 19:
        i = e.stateNode;
        break;
      case 22:
        i = e.stateNode._retryCache;
        break;
      default:
        throw Error(u(314));
    }
    i !== null && i.delete(t), wv(e, n);
  }
  function U0(e, t) {
    return Sa(e, t);
  }
  var Ql = null, $l = null, eh = !1, Nc = !1, th = !1, ds = 0;
  function er(e) {
    e !== $l && e.next === null && ($l === null ? Ql = $l = e : $l = $l.next = e), Nc = !0, eh || (eh = !0, H0());
  }
  function no(e, t) {
    if (!th && Nc) {
      th = !0;
      do
        for (var n = !1, i = Ql; i !== null; ) {
          if (e !== 0) {
            var l = i.pendingLanes;
            if (l === 0) var o = 0;
            else {
              var g = i.suspendedLanes, T = i.pingedLanes;
              o = (1 << 31 - De(42 | e) + 1) - 1, o &= l & ~(g & ~T), o = o & 201326741 ? o & 201326741 | 1 : o ? o | 2 : 0;
            }
            o !== 0 && (n = !0, Dv(i, o));
          } else
            o = wt, o = ra(
              i,
              i === $t ? o : 0,
              i.cancelPendingCommit !== null || i.timeoutHandle !== -1
            ), (o & 3) === 0 || Aa(i, o) || (n = !0, Dv(i, o));
          i = i.next;
        }
      while (n);
      th = !1;
    }
  }
  function L0() {
    Cv();
  }
  function Cv() {
    Nc = eh = !1;
    var e = 0;
    ds !== 0 && P0() && (e = ds);
    for (var t = Mn(), n = null, i = Ql; i !== null; ) {
      var l = i.next, o = Iv(i, t);
      o === 0 ? (i.next = null, n === null ? Ql = l : n.next = l, l === null && ($l = n)) : (n = i, (e !== 0 || (o & 3) !== 0) && (Nc = !0)), i = l;
    }
    fn !== 0 && fn !== 5 || no(e), ds !== 0 && (ds = 0);
  }
  function Iv(e, t) {
    for (var n = e.suspendedLanes, i = e.pingedLanes, l = e.expirationTimes, o = e.pendingLanes & -62914561; 0 < o; ) {
      var g = 31 - De(o), T = 1 << g, R = l[g];
      R === -1 ? ((T & n) === 0 || (T & i) !== 0) && (l[g] = cu(T, t)) : R <= t && (e.expiredLanes |= T), o &= ~T;
    }
    if (t = $t, n = wt, n = ra(
      e,
      e === t ? n : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), i = e.callbackNode, n === 0 || e === t && (Vt === 2 || Vt === 9) || e.cancelPendingCommit !== null)
      return i !== null && i !== null && ia(i), e.callbackNode = null, e.callbackPriority = 0;
    if ((n & 3) === 0 || Aa(e, n)) {
      if (t = n & -n, t === e.callbackPriority) return t;
      switch (i !== null && ia(i), rt(n)) {
        case 2:
        case 8:
          n = rr;
          break;
        case 32:
          n = sr;
          break;
        case 268435456:
          n = La;
          break;
        default:
          n = sr;
      }
      return i = Rv.bind(null, e), n = Sa(n, i), e.callbackPriority = t, e.callbackNode = n, t;
    }
    return i !== null && i !== null && ia(i), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function Rv(e, t) {
    if (fn !== 0 && fn !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var n = e.callbackNode;
    if (Dc() && e.callbackNode !== n)
      return null;
    var i = wt;
    return i = ra(
      e,
      e === $t ? i : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), i === 0 ? null : (gv(e, i, t), Iv(e, Mn()), e.callbackNode != null && e.callbackNode === n ? Rv.bind(null, e) : null);
  }
  function Dv(e, t) {
    if (Dc()) return null;
    gv(e, t, !0);
  }
  function H0() {
    W0(function() {
      (qt & 6) !== 0 ? Sa(
        Yi,
        L0
      ) : Cv();
    });
  }
  function nh() {
    if (ds === 0) {
      var e = Ks;
      e === 0 && (e = Ee, Ee <<= 1, (Ee & 261888) === 0 && (Ee = 256)), ds = e;
    }
    return ds;
  }
  function Nv(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : Vr(e);
  }
  function q0(e, t, n, i, l) {
    if (t === "submit" && n && n.stateNode === l) {
      var o = Nv(
        (l[ln] || null).action
      ), g = i.submitter;
      g && (t = (t = g[ln] || null) ? Nv(t.formAction) : g.getAttribute("formAction"), t !== null && (o = t, g = null));
      var T = new Ii(
        "action",
        "action",
        null,
        i,
        l
      );
      e.push({
        event: T,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (i.defaultPrevented) {
                if (ds !== 0) {
                  var R = new FormData(l, g);
                  cd(
                    n,
                    {
                      pending: !0,
                      data: R,
                      method: l.method,
                      action: o
                    },
                    null,
                    R
                  );
                }
              } else
                typeof o == "function" && (T.preventDefault(), R = new FormData(l, g), cd(
                  n,
                  {
                    pending: !0,
                    data: R,
                    method: l.method,
                    action: o
                  },
                  o,
                  R
                ));
            },
            currentTarget: l
          }
        ]
      });
    }
  }
  for (var ih = 0; ih < Ca.length; ih++) {
    var ah = Ca[ih], Y0 = ah.toLowerCase(), V0 = ah[0].toUpperCase() + ah.slice(1);
    yi(
      Y0,
      "on" + V0
    );
  }
  yi(Vo, "onAnimationEnd"), yi(Ko, "onAnimationIteration"), yi(Us, "onAnimationStart"), yi("dblclick", "onDoubleClick"), yi("focusin", "onFocus"), yi("focusout", "onBlur"), yi(wa, "onTransitionRun"), yi(Nf, "onTransitionStart"), yi(zf, "onTransitionCancel"), yi(Ls, "onTransitionEnd"), jn("onMouseEnter", ["mouseout", "mouseover"]), jn("onMouseLeave", ["mouseout", "mouseover"]), jn("onPointerEnter", ["pointerout", "pointerover"]), jn("onPointerLeave", ["pointerout", "pointerover"]), pi(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), pi(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), pi("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), pi(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), pi(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), pi(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var io = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), K0 = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(io)
  );
  function zv(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var i = e[n], l = i.event;
      i = i.listeners;
      e: {
        var o = void 0;
        if (t)
          for (var g = i.length - 1; 0 <= g; g--) {
            var T = i[g], R = T.instance, q = T.currentTarget;
            if (T = T.listener, R !== o && l.isPropagationStopped())
              break e;
            o = T, l.currentTarget = q;
            try {
              o(l);
            } catch (J) {
              wl(J);
            }
            l.currentTarget = null, o = R;
          }
        else
          for (g = 0; g < i.length; g++) {
            if (T = i[g], R = T.instance, q = T.currentTarget, T = T.listener, R !== o && l.isPropagationStopped())
              break e;
            o = T, l.currentTarget = q;
            try {
              o(l);
            } catch (J) {
              wl(J);
            }
            l.currentTarget = null, o = R;
          }
      }
    }
  }
  function kt(e, t) {
    var n = t[ki];
    n === void 0 && (n = t[ki] = /* @__PURE__ */ new Set());
    var i = e + "__bubble";
    n.has(i) || (jv(t, e, 2, !1), n.add(i));
  }
  function rh(e, t, n) {
    var i = 0;
    t && (i |= 4), jv(
      n,
      e,
      i,
      t
    );
  }
  var zc = "_reactListening" + Math.random().toString(36).slice(2);
  function sh(e) {
    if (!e[zc]) {
      e[zc] = !0, Es.forEach(function(n) {
        n !== "selectionchange" && (K0.has(n) || rh(n, !1, e), rh(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[zc] || (t[zc] = !0, rh("selectionchange", !1, t));
    }
  }
  function jv(e, t, n, i) {
    switch (Eg(t)) {
      case 2:
        var l = jb;
        break;
      case 8:
        l = Bb;
        break;
      default:
        l = kh;
    }
    n = l.bind(
      null,
      t,
      n,
      e
    ), l = void 0, !P || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (l = !0), i ? l !== void 0 ? e.addEventListener(t, n, {
      capture: !0,
      passive: l
    }) : e.addEventListener(t, n, !0) : l !== void 0 ? e.addEventListener(t, n, {
      passive: l
    }) : e.addEventListener(t, n, !1);
  }
  function lh(e, t, n, i, l) {
    var o = i;
    if ((t & 1) === 0 && (t & 2) === 0 && i !== null)
      e: for (; ; ) {
        if (i === null) return;
        var g = i.tag;
        if (g === 3 || g === 4) {
          var T = i.stateNode.containerInfo;
          if (T === l) break;
          if (g === 4)
            for (g = i.return; g !== null; ) {
              var R = g.tag;
              if ((R === 3 || R === 4) && g.stateNode.containerInfo === l)
                return;
              g = g.return;
            }
          for (; T !== null; ) {
            if (g = ua(T), g === null) return;
            if (R = g.tag, R === 5 || R === 6 || R === 26 || R === 27) {
              i = o = g;
              continue e;
            }
            T = T.parentNode;
          }
        }
        i = i.return;
      }
    xe(function() {
      var q = o, J = Os(n), ue = [];
      e: {
        var U = Nu.get(e);
        if (U !== void 0) {
          var Q = Ii, Ce = e;
          switch (e) {
            case "keypress":
              if (Bn(n) === 0) break e;
            case "keydown":
            case "keyup":
              Q = Ef;
              break;
            case "focusin":
              Ce = "focus", Q = pu;
              break;
            case "focusout":
              Ce = "blur", Q = pu;
              break;
            case "beforeblur":
            case "afterblur":
              Q = pu;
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
              Q = mu;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              Q = Cs;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              Q = No;
              break;
            case Vo:
            case Ko:
            case Us:
              Q = pl;
              break;
            case Ls:
              Q = wf;
              break;
            case "scroll":
            case "scrollend":
              Q = du;
              break;
            case "wheel":
              Q = Cf;
              break;
            case "copy":
            case "cut":
            case "paste":
              Q = vu;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              Q = Rs;
              break;
            case "submit":
              Q = Mf;
              break;
            case "toggle":
            case "beforetoggle":
              Q = bu;
          }
          var Qe = (t & 4) !== 0, yt = !Qe && (e === "scroll" || e === "scrollend"), H = Qe ? U !== null ? U + "Capture" : null : U;
          Qe = [];
          for (var j = q, G; j !== null; ) {
            var le = j;
            if (G = le.stateNode, le = le.tag, le !== 5 && le !== 26 && le !== 27 || G === null || H === null || (le = E(j, H), le != null && Qe.push(
              ao(j, le, G)
            )), yt) break;
            j = j.return;
          }
          0 < Qe.length && (U = new Q(
            U,
            Ce,
            null,
            n,
            J
          ), ue.push({ event: U, listeners: Qe }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (Q = e === "mouseover" || e === "pointerover", U = e === "mouseout" || e === "pointerout", Q && n !== Kr && (Ce = n.relatedTarget || n.fromElement) && (ua(Ce) || Ce[ka]))
            break e;
          (U || Q) && (Ce = J.window === J ? J : (Q = J.ownerDocument) ? Q.defaultView || Q.parentWindow : window, U ? (Q = n.relatedTarget || n.toElement, U = q, Q = Q ? ua(Q) : null, Q !== null && (yt = m(Q), Qe = Q.tag, Q !== yt || Qe !== 5 && Qe !== 27 && Qe !== 6) && (Q = null)) : (U = null, Q = q), U !== Q && (Qe = mu, le = "onMouseLeave", H = "onMouseEnter", j = "mouse", (e === "pointerout" || e === "pointerover") && (Qe = Rs, le = "onPointerLeave", H = "onPointerEnter", j = "pointer"), yt = U == null ? Ce : oa(U), G = Q == null ? Ce : oa(Q), Ce = new Qe(
            le,
            j + "leave",
            U,
            n,
            J
          ), Ce.target = yt, Ce.relatedTarget = G, le = null, ua(J) === q && (Qe = new Qe(
            H,
            j + "enter",
            Q,
            n,
            J
          ), Qe.target = G, Qe.relatedTarget = yt, le = Qe), yt = le, Qe = U && Q ? Be(
            U,
            Q,
            G0
          ) : null, U !== null && Bv(
            ue,
            Ce,
            U,
            Qe,
            !1
          ), Q !== null && yt !== null && Bv(
            ue,
            yt,
            Q,
            Qe,
            !0
          )));
        }
        e: {
          if (U = q ? oa(q) : window, Q = U.nodeName && U.nodeName.toLowerCase(), Q === "select" || Q === "input" && U.type === "file")
            var Ve = js;
          else if (xu(U))
            if (xl)
              Ve = ku;
            else {
              Ve = Rf;
              var Ct = El;
            }
          else
            Q = U.nodeName, !Q || Q.toLowerCase() !== "input" || U.type !== "checkbox" && U.type !== "radio" ? q && mr(q.elementType) && (Ve = js) : Ve = Df;
          if (Ve && (Ve = Ve(e, q))) {
            zs(
              ue,
              Ve,
              n,
              J
            );
            break e;
          }
          Ct && Ct(e, U, q);
        }
        switch (Ct = q ? oa(q) : window, e) {
          case "focusin":
            (xu(Ct) || Ct.contentEditable === "true") && (Qr = Ct, Iu = q, yr = null);
            break;
          case "focusout":
            yr = Iu = Qr = null;
            break;
          case "mousedown":
            Ml = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Ml = !1, Ru(ue, n, J);
            break;
          case "selectionchange":
            if (qo) break;
          case "keydown":
          case "keyup":
            Ru(ue, n, J);
        }
        var nt;
        if (_u)
          e: {
            switch (e) {
              case "compositionstart":
                var lt = "onCompositionStart";
                break e;
              case "compositionend":
                lt = "onCompositionEnd";
                break e;
              case "compositionupdate":
                lt = "onCompositionUpdate";
                break e;
            }
            lt = void 0;
          }
        else
          ha ? Ln(e, n) && (lt = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (lt = "onCompositionStart");
        lt && (zo && n.locale !== "ko" && (ha || lt !== "onCompositionStart" ? lt === "onCompositionEnd" && ha && (nt = Ot()) : (Oe = J, Pe = "value" in Oe ? Oe.value : Oe.textContent, ha = !0)), Ct = jc(q, lt), 0 < Ct.length && (lt = new Ro(
          lt,
          e,
          null,
          n,
          J
        ), ue.push({ event: lt, listeners: Ct }), nt ? lt.data = nt : (nt = Xr(n), nt !== null && (lt.data = nt)))), (nt = Su ? jo(e, n) : Sl(e, n)) && (lt = jc(q, "onBeforeInput"), 0 < lt.length && (Ct = new Ro(
          "onBeforeInput",
          "beforeinput",
          null,
          n,
          J
        ), ue.push({
          event: Ct,
          listeners: lt
        }), Ct.data = nt)), q0(
          ue,
          e,
          q,
          n,
          J
        );
      }
      zv(ue, t);
    });
  }
  function ao(e, t, n) {
    return {
      instance: e,
      listener: t,
      currentTarget: n
    };
  }
  function jc(e, t) {
    for (var n = t + "Capture", i = []; e !== null; ) {
      var l = e, o = l.stateNode;
      if (l = l.tag, l !== 5 && l !== 26 && l !== 27 || o === null || (l = E(e, n), l != null && i.unshift(
        ao(e, l, o)
      ), l = E(e, t), l != null && i.push(
        ao(e, l, o)
      )), e.tag === 3) return i;
      e = e.return;
    }
    return [];
  }
  function G0(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function Bv(e, t, n, i, l) {
    for (var o = t._reactName, g = []; n !== null && n !== i; ) {
      var T = n, R = T.alternate, q = T.stateNode;
      if (T = T.tag, R !== null && R === i) break;
      T !== 5 && T !== 26 && T !== 27 || q === null || (R = q, l ? (q = E(n, o), q != null && g.unshift(
        ao(n, q, R)
      )) : l || (q = E(n, o), q != null && g.push(
        ao(n, q, R)
      ))), n = n.return;
    }
    g.length !== 0 && e.push({ event: t, listeners: g });
  }
  var X0 = /\\r\\n?/g, Z0 = /\\u0000|\\uFFFD/g;
  function Uv(e) {
    return (typeof e == "string" ? e : "" + e).replace(X0, \`
\`).replace(Z0, "");
  }
  function Lv(e, t) {
    return t = Uv(t), Uv(e) === t;
  }
  function Gt(e, t, n, i, l, o) {
    switch (n) {
      case "children":
        if (typeof i == "string")
          t === "body" || t === "textarea" && i === "" || fa(e, i);
        else if (typeof i == "number" || typeof i == "bigint")
          t !== "body" && fa(e, "" + i);
        else return;
        break;
      case "className":
        Oi(e, "class", i);
        break;
      case "tabIndex":
        Oi(e, "tabindex", i);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Oi(e, n, i);
        break;
      case "style":
        hr(e, i, o);
        return;
      case "data":
        if (t !== "object") {
          Oi(e, "data", i);
          break;
        }
      case "src":
      case "href":
        if (i === "" && (t !== "a" || n !== "href")) {
          e.removeAttribute(n);
          break;
        }
        if (i == null || typeof i == "function" || typeof i == "symbol" || typeof i == "boolean") {
          e.removeAttribute(n);
          break;
        }
        i = Vr(i), e.setAttribute(n, i);
        break;
      case "action":
      case "formAction":
        if (typeof i == "function") {
          e.setAttribute(
            n,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof o == "function" && (n === "formAction" ? (t !== "input" && Gt(e, t, "name", l.name, l, null), Gt(
            e,
            t,
            "formEncType",
            l.formEncType,
            l,
            null
          ), Gt(
            e,
            t,
            "formMethod",
            l.formMethod,
            l,
            null
          ), Gt(
            e,
            t,
            "formTarget",
            l.formTarget,
            l,
            null
          )) : (Gt(e, t, "encType", l.encType, l, null), Gt(e, t, "method", l.method, l, null), Gt(e, t, "target", l.target, l, null)));
        if (i == null || typeof i == "symbol" || typeof i == "boolean") {
          e.removeAttribute(n);
          break;
        }
        i = Vr(i), e.setAttribute(n, i);
        break;
      case "onClick":
        i != null && (e.onclick = vi);
        return;
      case "onScroll":
        i != null && kt("scroll", e);
        return;
      case "onScrollEnd":
        i != null && kt("scrollend", e);
        return;
      case "dangerouslySetInnerHTML":
        if (i != null) {
          if (typeof i != "object" || !("__html" in i))
            throw Error(u(61));
          if (n = i.__html, n != null) {
            if (l.children != null) throw Error(u(60));
            o?.__html !== n && (e.innerHTML = n);
          }
        }
        break;
      case "multiple":
        e.multiple = i && typeof i != "function" && typeof i != "symbol";
        break;
      case "muted":
        e.muted = i && typeof i != "function" && typeof i != "symbol";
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
        if (i == null || typeof i == "function" || typeof i == "boolean" || typeof i == "symbol") {
          e.removeAttribute("xlink:href");
          break;
        }
        n = Vr(i), e.setAttributeNS(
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
        i != null && typeof i != "function" && typeof i != "symbol" ? e.setAttribute(n, i) : e.removeAttribute(n);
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
        i && typeof i != "function" && typeof i != "symbol" ? e.setAttribute(n, "") : e.removeAttribute(n);
        break;
      case "capture":
      case "download":
        i === !0 ? e.setAttribute(n, "") : i !== !1 && i != null && typeof i != "function" && typeof i != "symbol" ? e.setAttribute(n, i) : e.removeAttribute(n);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        i != null && typeof i != "function" && typeof i != "symbol" && !isNaN(i) && 1 <= i ? e.setAttribute(n, i) : e.removeAttribute(n);
        break;
      case "rowSpan":
      case "start":
        i == null || typeof i == "function" || typeof i == "symbol" || isNaN(i) ? e.removeAttribute(n) : e.setAttribute(n, i);
        break;
      case "popover":
        kt("beforetoggle", e), kt("toggle", e), Ka(e, "popover", i);
        break;
      case "xlinkActuate":
        Qn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          i
        );
        break;
      case "xlinkArcrole":
        Qn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          i
        );
        break;
      case "xlinkRole":
        Qn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          i
        );
        break;
      case "xlinkShow":
        Qn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          i
        );
        break;
      case "xlinkTitle":
        Qn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          i
        );
        break;
      case "xlinkType":
        Qn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          i
        );
        break;
      case "xmlBase":
        Qn(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          i
        );
        break;
      case "xmlLang":
        Qn(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          i
        );
        break;
      case "xmlSpace":
        Qn(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          i
        );
        break;
      case "is":
        Ka(e, "is", i);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N")
          n = Yr.get(n) || n, Ka(e, n, i);
        else return;
    }
    St = !0;
  }
  function uh(e, t, n, i, l, o) {
    switch (n) {
      case "style":
        hr(e, i, o);
        return;
      case "dangerouslySetInnerHTML":
        if (i != null) {
          if (typeof i != "object" || !("__html" in i))
            throw Error(u(61));
          if (n = i.__html, n != null) {
            if (l.children != null) throw Error(u(60));
            o?.__html !== n && (e.innerHTML = n);
          }
        }
        break;
      case "children":
        if (typeof i == "string") fa(e, i);
        else if (typeof i == "number" || typeof i == "bigint")
          fa(e, "" + i);
        else return;
        break;
      case "onScroll":
        i != null && kt("scroll", e);
        return;
      case "onScrollEnd":
        i != null && kt("scrollend", e);
        return;
      case "onClick":
        i != null && (e.onclick = vi);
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
        if (!Ki.hasOwnProperty(n))
          e: {
            if (n[0] === "o" && n[1] === "n" && (l = n.endsWith("Capture"), o = n.slice(2, l ? n.length - 7 : void 0), t = e[ln] || null, t = t != null ? t[n] : null, typeof t == "function" && e.removeEventListener(o, t, l), typeof i == "function")) {
              typeof t != "function" && t !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(o, i, l);
              break e;
            }
            St = !0, n in e ? e[n] = i : i === !0 ? e.setAttribute(n, "") : Ka(e, n, i);
          }
        return;
    }
    St = !0;
  }
  function Wn(e, t, n) {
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
        kt("error", e), kt("load", e);
        var i = !1, l = !1, o;
        for (o in n)
          if (n.hasOwnProperty(o)) {
            var g = n[o];
            if (g != null)
              switch (o) {
                case "src":
                  i = !0;
                  break;
                case "srcSet":
                  l = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(u(137, t));
                default:
                  Gt(e, t, o, g, n, null);
              }
          }
        l && Gt(e, t, "srcSet", n.srcSet, n, null), i && Gt(e, t, "src", n.src, n, null);
        return;
      case "input":
        kt("invalid", e);
        var T = o = g = l = null, R = null, q = null;
        for (i in n)
          if (n.hasOwnProperty(i)) {
            var J = n[i];
            if (J != null)
              switch (i) {
                case "name":
                  l = J;
                  break;
                case "type":
                  g = J;
                  break;
                case "checked":
                  R = J;
                  break;
                case "defaultChecked":
                  q = J;
                  break;
                case "value":
                  o = J;
                  break;
                case "defaultValue":
                  T = J;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (J != null)
                    throw Error(u(137, t));
                  break;
                default:
                  Gt(e, t, i, J, n, null);
              }
          }
        Oa(
          e,
          o,
          T,
          R,
          q,
          g,
          l,
          !1
        );
        return;
      case "select":
        kt("invalid", e), i = g = o = null;
        for (l in n)
          if (n.hasOwnProperty(l) && (T = n[l], T != null))
            switch (l) {
              case "value":
                o = T;
                break;
              case "defaultValue":
                g = T;
                break;
              case "multiple":
                i = T;
              default:
                Gt(e, t, l, T, n, null);
            }
        t = o, n = g, e.multiple = !!i, t != null ? wi(e, !!i, t, !1) : n != null && wi(e, !!i, n, !0);
        return;
      case "textarea":
        kt("invalid", e), o = l = i = null;
        for (g in n)
          if (n.hasOwnProperty(g) && (T = n[g], T != null))
            switch (g) {
              case "value":
                i = T;
                break;
              case "defaultValue":
                l = T;
                break;
              case "children":
                o = T;
                break;
              case "dangerouslySetInnerHTML":
                if (T != null) throw Error(u(91));
                break;
              default:
                Gt(e, t, g, T, n, null);
            }
        Ci(e, i, l, o);
        return;
      case "option":
        for (R in n)
          n.hasOwnProperty(R) && (i = n[R], i != null) && (R === "selected" ? e.selected = i && typeof i != "function" && typeof i != "symbol" : Gt(e, t, R, i, n, null));
        return;
      case "dialog":
        kt("beforetoggle", e), kt("toggle", e), kt("cancel", e), kt("close", e);
        break;
      case "iframe":
      case "object":
        kt("load", e);
        break;
      case "video":
      case "audio":
        for (i = 0; i < io.length; i++)
          kt(io[i], e);
        break;
      case "image":
        kt("error", e), kt("load", e);
        break;
      case "details":
        kt("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        kt("error", e), kt("load", e);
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
        for (q in n)
          if (n.hasOwnProperty(q) && (i = n[q], i != null))
            switch (q) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(u(137, t));
              default:
                Gt(e, t, q, i, n, null);
            }
        return;
      default:
        if (mr(t)) {
          for (J in n)
            n.hasOwnProperty(J) && (i = n[J], i !== void 0 && uh(
              e,
              t,
              J,
              i,
              n,
              void 0
            ));
          return;
        }
    }
    for (T in n)
      n.hasOwnProperty(T) && (i = n[T], i != null && Gt(e, t, T, i, n, null));
  }
  var Q0 = {};
  function $0(e, t, n, i) {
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
        var l = null, o = null, g = null, T = null, R = null, q = null, J = null;
        for (Q in n) {
          var ue = n[Q];
          if (n.hasOwnProperty(Q) && ue != null)
            switch (Q) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                R = ue;
              default:
                i.hasOwnProperty(Q) || Gt(e, t, Q, null, i, ue);
            }
        }
        for (var U in i) {
          var Q = i[U];
          if (ue = n[U], i.hasOwnProperty(U) && (Q != null || ue != null))
            switch (U) {
              case "type":
                Q !== ue && (St = !0), o = Q;
                break;
              case "name":
                Q !== ue && (St = !0), l = Q;
                break;
              case "checked":
                Q !== ue && (St = !0), q = Q;
                break;
              case "defaultChecked":
                Q !== ue && (St = !0), J = Q;
                break;
              case "value":
                Q !== ue && (St = !0), g = Q;
                break;
              case "defaultValue":
                Q !== ue && (St = !0), T = Q;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (Q != null)
                  throw Error(u(137, t));
                break;
              default:
                Q !== ue && Gt(
                  e,
                  t,
                  U,
                  Q,
                  i,
                  ue
                );
            }
        }
        Gi(
          e,
          g,
          T,
          R,
          q,
          J,
          o,
          l
        );
        return;
      case "select":
        Q = g = T = U = null;
        for (o in n)
          if (R = n[o], n.hasOwnProperty(o) && R != null)
            switch (o) {
              case "value":
                break;
              case "multiple":
                Q = R;
              default:
                i.hasOwnProperty(o) || Gt(
                  e,
                  t,
                  o,
                  null,
                  i,
                  R
                );
            }
        for (l in i)
          if (o = i[l], R = n[l], i.hasOwnProperty(l) && (o != null || R != null))
            switch (l) {
              case "value":
                o !== R && (St = !0), U = o;
                break;
              case "defaultValue":
                o !== R && (St = !0), T = o;
                break;
              case "multiple":
                o !== R && (St = !0), g = o;
              default:
                o !== R && Gt(
                  e,
                  t,
                  l,
                  o,
                  i,
                  R
                );
            }
        t = T, n = g, i = Q, U != null ? wi(e, !!n, U, !1) : !!i != !!n && (t != null ? wi(e, !!n, t, !0) : wi(e, !!n, n ? [] : "", !1));
        return;
      case "textarea":
        Q = U = null;
        for (T in n)
          if (l = n[T], n.hasOwnProperty(T) && l != null && !i.hasOwnProperty(T))
            switch (T) {
              case "value":
                break;
              case "children":
                break;
              default:
                Gt(e, t, T, null, i, l);
            }
        for (g in i)
          if (l = i[g], o = n[g], i.hasOwnProperty(g) && (l != null || o != null))
            switch (g) {
              case "value":
                l !== o && (St = !0), U = l;
                break;
              case "defaultValue":
                l !== o && (St = !0), Q = l;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (l != null) throw Error(u(91));
                break;
              default:
                l !== o && Gt(e, t, g, l, i, o);
            }
        hl(e, U, Q);
        return;
      case "option":
        for (var Ce in n)
          U = n[Ce], n.hasOwnProperty(Ce) && U != null && !i.hasOwnProperty(Ce) && (Ce === "selected" ? e.selected = !1 : Gt(
            e,
            t,
            Ce,
            null,
            i,
            U
          ));
        for (R in i)
          U = i[R], Q = n[R], i.hasOwnProperty(R) && U !== Q && (U != null || Q != null) && (R === "selected" ? (U !== Q && (St = !0), e.selected = U && typeof U != "function" && typeof U != "symbol") : Gt(
            e,
            t,
            R,
            U,
            i,
            Q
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
        for (var Qe in n)
          U = n[Qe], n.hasOwnProperty(Qe) && U != null && !i.hasOwnProperty(Qe) && Gt(e, t, Qe, null, i, U);
        for (q in i)
          if (U = i[q], Q = n[q], i.hasOwnProperty(q) && U !== Q && (U != null || Q != null))
            switch (q) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (U != null)
                  throw Error(u(137, t));
                break;
              default:
                Gt(
                  e,
                  t,
                  q,
                  U,
                  i,
                  Q
                );
            }
        return;
      default:
        if (mr(t)) {
          for (var yt in n)
            U = n[yt], n.hasOwnProperty(yt) && U !== void 0 && !i.hasOwnProperty(yt) && uh(
              e,
              t,
              yt,
              void 0,
              i,
              U
            );
          for (J in i)
            U = i[J], Q = n[J], !i.hasOwnProperty(J) || U === Q || U === void 0 && Q === void 0 || uh(
              e,
              t,
              J,
              U,
              i,
              Q
            );
          return;
        }
    }
    for (var H in n)
      U = n[H], n.hasOwnProperty(H) && U != null && !i.hasOwnProperty(H) && Gt(e, t, H, null, i, U);
    for (ue in i)
      U = i[ue], Q = n[ue], !i.hasOwnProperty(ue) || U === Q || U == null && Q == null || Gt(e, t, ue, U, i, Q);
  }
  function Hv(e) {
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
  function F0() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), i = 0; i < n.length; i++) {
        var l = n[i], o = l.transferSize, g = l.initiatorType, T = l.duration;
        if (o && T && Hv(g)) {
          for (g = 0, T = l.responseEnd, i += 1; i < n.length; i++) {
            var R = n[i], q = R.startTime;
            if (q > T) break;
            var J = R.transferSize, ue = R.initiatorType;
            J && Hv(ue) && (R = R.responseEnd, g += J * (R < T ? 1 : (T - q) / (R - q)));
          }
          if (--i, t += 8 * (o + g) / (l.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var oh = null, ch = null;
  function ro(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function qv(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Yv(e, t) {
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
  function Vv(e, t, n, i) {
    return n = ro(
      n
    ).createElement(e), n[Wt] = i, n[ln] = t, Wn(n, e, t), mt(n), n;
  }
  function fh(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var dh = null;
  function P0() {
    var e = window.event;
    return e && e.type === "popstate" ? e === dh ? !1 : (dh = e, !0) : (dh = null, !1);
  }
  var hh = typeof setTimeout == "function" ? setTimeout : void 0, J0 = typeof clearTimeout == "function" ? clearTimeout : void 0, Kv = typeof Promise == "function" ? Promise : void 0, Gv = typeof requestAnimationFrame == "function" ? requestAnimationFrame : hh, W0 = typeof queueMicrotask == "function" ? queueMicrotask : typeof Kv < "u" ? function(e) {
    return Kv.resolve(null).then(e).catch(eb);
  } : hh;
  function eb(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function hs(e) {
    return e === "head";
  }
  function Xv(e, t) {
    var n = t, i = 0;
    do {
      var l = n.nextSibling;
      if (e.removeChild(n), l && l.nodeType === 8)
        if (n = l.data, n === "/$" || n === "/&") {
          if (i === 0) {
            e.removeChild(l), nu(t);
            return;
          }
          i--;
        } else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&")
          i++;
        else if (n === "html")
          Sh(
            e.ownerDocument.documentElement
          );
        else if (n === "head") {
          n = e.ownerDocument.head, Sh(n);
          for (var o = n.firstChild; o; ) {
            var g = o.nextSibling, T = o.nodeName;
            o[cr] || T === "SCRIPT" || T === "STYLE" || T === "LINK" && o.rel.toLowerCase() === "stylesheet" || n.removeChild(o), o = g;
          }
        } else
          n === "body" && Sh(e.ownerDocument.body);
      n = l;
    } while (n);
    nu(t);
  }
  function Zv(e, t) {
    var n = e;
    e = 0;
    do {
      var i = n.nextSibling;
      if (n.nodeType === 1 ? t ? (n._stashedDisplay = n.style.display, n.style.display = "none") : (n.style.display = n._stashedDisplay || "", n.getAttribute("style") === "" && n.removeAttribute("style")) : n.nodeType === 3 && (t ? (n._stashedText = n.nodeValue, n.nodeValue = "") : n.nodeValue = n._stashedText || ""), i && i.nodeType === 8)
        if (n = i.data, n === "/$") {
          if (e === 0) break;
          e--;
        } else
          n !== "$" && n !== "$?" && n !== "$~" && n !== "$!" || e++;
      n = i;
    } while (n);
  }
  function Qv(e, t, n) {
    if (t = CSS.escape(t) !== t ? "r-" + btoa(t).replace(/=/g, "") : t, e.style.viewTransitionName = t, n != null && (e.style.viewTransitionClass = n), n = getComputedStyle(e), n.display === "inline") {
      if (t = e.getClientRects(), t.length === 1) var i = 1;
      else
        for (var l = i = 0; l < t.length; l++) {
          var o = t[l];
          0 < o.width && 0 < o.height && i++;
        }
      i === 1 && (e = e.style, e.display = t.length === 1 ? "inline-block" : "block", e.marginTop = "-" + n.paddingTop, e.marginBottom = "-" + n.paddingBottom);
    }
  }
  function $v(e, t) {
    e = e.style, t = t.style;
    var n = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    e.viewTransitionName = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), n = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, e.viewTransitionClass = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (n = t.display, e.display = n == null || typeof n == "boolean" ? "" : n, n = t.margin, n != null ? e.margin = n : (n = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = n == null || typeof n == "boolean" ? "" : n, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function tb(e, t, n) {
    return n = n.ownerDocument.defaultView, {
      rect: e,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= e.bottom && 0 <= e.right && e.top <= n.innerHeight && e.left <= n.innerWidth
    };
  }
  function mh(e) {
    var t = e.getBoundingClientRect(), n = getComputedStyle(e);
    return tb(t, n, e);
  }
  function nb(e) {
    return e.documentElement.clientHeight;
  }
  function ib(e) {
    this.addEventListener("load", e), this.addEventListener("error", e);
  }
  function ab(e, t, n, i, l, o, g, T, R) {
    var q = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var J = q.startViewTransition({
        update: function() {
          var U = q.defaultView, Q = U.navigation && U.navigation.transition, Ce = q.fonts.status;
          i();
          var Qe = [];
          if (Ce === "loaded" && (nb(q), q.fonts.status === "loading" && Qe.push(q.fonts.ready)), Ce = Qe.length, e !== null)
            for (var yt = e.suspenseyImages, H = 0, j = 0; j < yt.length; j++) {
              var G = yt[j];
              if (!G.complete) {
                var le = G.getBoundingClientRect();
                if (0 < le.bottom && 0 < le.right && le.top < U.innerHeight && le.left < U.innerWidth) {
                  if (H += vg(G), H > Lc) {
                    Qe.length = Ce;
                    break;
                  }
                  G = new Promise(
                    ib.bind(G)
                  ), Qe.push(G);
                }
              }
            }
          if (0 < Qe.length)
            return U = Promise.race([
              Promise.all(Qe),
              new Promise(function(Ve) {
                return setTimeout(Ve, 500);
              })
            ]).then(l, l), (Q ? Promise.allSettled([Q.finished, U]) : U).then(o, o);
          if (l(), Q)
            return Q.finished.then(
              o,
              o
            );
          o();
        },
        types: n
      });
      q.__reactViewTransition = J;
      var ue = [];
      return J.ready.then(
        function() {
          for (var U = q.documentElement.getAnimations({
            subtree: !0
          }), Q = 0; Q < U.length; Q++) {
            var Ce = U[Q], Qe = Ce.effect, yt = Qe.pseudoElement;
            if (yt != null && yt.startsWith("::view-transition")) {
              ue.push(Ce), Ce = Qe.getKeyframes();
              for (var H = yt = void 0, j = !0, G = 0; G < Ce.length; G++) {
                var le = Ce[G], Ve = le.width;
                if (yt === void 0) yt = Ve;
                else if (yt !== Ve) {
                  j = !1;
                  break;
                }
                if (Ve = le.height, H === void 0) H = Ve;
                else if (H !== Ve) {
                  j = !1;
                  break;
                }
                delete le.width, delete le.height, le.transform === "none" && delete le.transform;
              }
              j && yt !== void 0 && H !== void 0 && (Qe.setKeyframes(Ce), j = getComputedStyle(
                Qe.target,
                Qe.pseudoElement
              ), j.width !== yt || j.height !== H) && (j = Ce[0], j.width = yt, j.height = H, j = Ce[Ce.length - 1], j.width = yt, j.height = H, Qe.setKeyframes(Ce));
            }
          }
          g();
        },
        function(U) {
          q.__reactViewTransition === J && (q.__reactViewTransition = null);
          try {
            typeof U == "object" && U !== null && U.name === "InvalidStateError" && (U.message === "View transition was skipped because document visibility state is hidden." || U.message === "Skipping view transition because document visibility state has become hidden." || U.message === "Skipping view transition because viewport size changed." || U.message === "Transition was aborted because of invalid state") && (U = null), U !== null && R(U);
          } finally {
            i(), l(), g();
          }
        }
      ), J.finished.finally(function() {
        for (var U = 0; U < ue.length; U++)
          ue[U].cancel();
        q.__reactViewTransition === J && (q.__reactViewTransition = null), T();
      }), J;
    } catch {
      return i(), l(), g(), null;
    }
  }
  function tl(e, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
  }
  tl.prototype.animate = function(e, t) {
    return t = typeof t == "number" ? { duration: t } : Te({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
  }, tl.prototype.getAnimations = function() {
    for (var e = this._scope, t = this._selector, n = e.getAnimations({ subtree: !0 }), i = [], l = 0; l < n.length; l++) {
      var o = n[l].effect;
      o !== null && o.target === e && o.pseudoElement === t && i.push(n[l]);
    }
    return i;
  }, tl.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function Fv(e) {
    return {
      name: e,
      group: new tl("group", e),
      imagePair: new tl("image-pair", e),
      old: new tl("old", e),
      new: new tl("new", e)
    };
  }
  function Wi(e) {
    this._fragmentFiber = e, this._observers = this._eventListeners = null;
  }
  Wi.prototype.addEventListener = function(e, t, n) {
    var i = null, l = null;
    if (!(n != null && typeof n != "boolean" && (i = n.signal || null, i !== null && i.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var o = this._eventListeners;
      if (Jv(o, e, t, n) === -1) {
        var g = this, T = t;
        n != null && typeof n != "boolean" && n.once === !0 && (T = function(R) {
          g.removeEventListener(
            e,
            t,
            n
          ), typeof t == "function" ? t.call(this, R) : t.handleEvent(R);
        }), i !== null && (l = g.removeEventListener.bind(
          g,
          e,
          t,
          n
        ), i.addEventListener("abort", l, { once: !0 }), l = i.removeEventListener.bind(i, "abort", l)), i = Fl(n), o.push({
          type: e,
          listener: t,
          optionsOrUseCapture: n,
          attachedListener: T,
          cleanup: l
        }), _(
          this._fragmentFiber.child,
          !1,
          rb,
          e,
          T,
          i
        );
      }
      this._eventListeners = o;
    }
  };
  function rb(e, t, n, i) {
    return re(e).addEventListener(
      t,
      n,
      i
    ), !1;
  }
  Wi.prototype.removeEventListener = function(e, t, n) {
    var i = this._eventListeners;
    if (i !== null && (t = Jv(
      i,
      e,
      t,
      n
    ), t !== -1)) {
      var l = i[t];
      n = l.attachedListener;
      var o = l.cleanup;
      l = Fl(l.optionsOrUseCapture), _(
        this._fragmentFiber.child,
        !1,
        sb,
        e,
        n,
        l
      ), i.splice(t, 1), o !== null && o();
    }
  };
  function sb(e, t, n, i) {
    return re(e).removeEventListener(
      t,
      n,
      i
    ), !1;
  }
  function Fl(e) {
    return e != null && typeof e != "boolean" && (e.once === !0 || e.signal instanceof AbortSignal) ? { capture: e.capture, passive: e.passive } : e;
  }
  function Pv(e) {
    return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
  }
  function Jv(e, t, n, i) {
    if (e.length === 0) return -1;
    i = Pv(i);
    for (var l = 0; l < e.length; l++) {
      var o = e[l];
      if (o.type === t && o.listener === n && Pv(o.optionsOrUseCapture) === i)
        return l;
    }
    return -1;
  }
  Wi.prototype.dispatchEvent = function(e) {
    var t = C(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = re(t);
    var n = this._eventListeners;
    if (n !== null && 0 < n.length || !e.bubbles) {
      var i = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (n)
        for (var l = 0; l < n.length; l++) {
          var o = n[l];
          i.addEventListener(
            o.type,
            o.attachedListener,
            Fl(o.optionsOrUseCapture)
          );
        }
      if (t.appendChild(i), e = i.dispatchEvent(e), n)
        for (l = 0; l < n.length; l++)
          o = n[l], i.removeEventListener(
            o.type,
            o.attachedListener,
            Fl(o.optionsOrUseCapture)
          );
      return t.removeChild(i), e;
    }
    return t.dispatchEvent(e);
  }, Wi.prototype.focus = function(e) {
    _(
      this._fragmentFiber.child,
      !0,
      Wv,
      e,
      void 0,
      void 0
    );
  };
  function Wv(e, t) {
    return e.tag === 6 ? !1 : (e = re(e), yb(e, t));
  }
  Wi.prototype.focusLast = function(e) {
    var t = [];
    _(
      this._fragmentFiber.child,
      !0,
      ph,
      t,
      void 0,
      void 0
    );
    for (var n = t.length - 1; 0 <= n && !Wv(t[n], e); n--) ;
  };
  function ph(e, t) {
    return t.push(e), !1;
  }
  Wi.prototype.blur = function() {
    var e = C(
      this._fragmentFiber
    );
    e !== null && (e = re(e), e = ro(e).activeElement, e !== null && _(
      this._fragmentFiber.child,
      !1,
      lb,
      e,
      void 0,
      void 0
    ));
  };
  function lb(e, t) {
    return e.tag === 6 ? !1 : (e = re(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
  }
  Wi.prototype.observeUsing = function(e) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), _(
      this._fragmentFiber.child,
      !1,
      ub,
      e,
      void 0,
      void 0
    );
  };
  function ub(e, t) {
    return e.tag === 6 || (e = re(e), t.observe(e)), !1;
  }
  Wi.prototype.unobserveUsing = function(e) {
    var t = this._observers;
    if (t !== null && t.has(e)) {
      t.delete(e), _(
        this._fragmentFiber.child,
        !1,
        ob,
        e,
        void 0,
        void 0
      );
      for (var n = t = 0; n < ja.length; n++) {
        var i = ja[n];
        i.fragmentInstance === this && i.observer === e ? e.unobserve(i.instance) : ja[t++] = i;
      }
      ja.length = t;
    }
  };
  function ob(e, t) {
    return e.tag === 6 || (e = re(e), t.unobserve(e)), !1;
  }
  var ja = [], vh = !1;
  function cb(e, t, n) {
    ja.push({
      fragmentInstance: e,
      observer: t,
      instance: n
    }), vh || (vh = !0, bb(function() {
      vh = !1;
      var i = ja;
      ja = [];
      for (var l = 0; l < i.length; l++) {
        var o = i[l];
        o.observer.unobserve(o.instance);
      }
    }));
  }
  Wi.prototype.getClientRects = function() {
    var e = [];
    return _(
      this._fragmentFiber.child,
      !1,
      fb,
      e,
      void 0,
      void 0
    ), e;
  };
  function fb(e, t) {
    if (e.tag === 6) {
      e = e.stateNode;
      var n = e.ownerDocument.createRange();
      n.selectNodeContents(e), t.push.apply(t, n.getClientRects());
    } else
      e = re(e), t.push.apply(t, e.getClientRects());
    return !1;
  }
  Wi.prototype.getRootNode = function(e) {
    var t = C(
      this._fragmentFiber
    );
    return t === null ? this : re(t).getRootNode(e);
  }, Wi.prototype.compareDocumentPosition = function(e) {
    var t = C(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var n = [];
    _(
      this._fragmentFiber.child,
      !1,
      ph,
      n,
      void 0,
      void 0
    );
    var i = re(t);
    if (n.length === 0) {
      if (n = i, D(this._fragmentFiber)) {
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
      var l = i = n.compareDocumentPosition(e);
      return n === e ? l = Node.DOCUMENT_POSITION_CONTAINS : i & Node.DOCUMENT_POSITION_CONTAINED_BY && (n = w(t)[1], n === null ? l = Node.DOCUMENT_POSITION_PRECEDING : (e = re(n).compareDocumentPosition(
        e
      ), l = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), l |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = re(n[0]), l = re(n[n.length - 1]);
    var o = D(this._fragmentFiber) ? t.parentElement : i;
    if (o == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    i = o.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, o = o.compareDocumentPosition(l) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var g = t.compareDocumentPosition(e), T = l.compareDocumentPosition(e), R = g & Node.DOCUMENT_POSITION_CONTAINED_BY || T & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return T = i && o && g & Node.DOCUMENT_POSITION_FOLLOWING && T & Node.DOCUMENT_POSITION_PRECEDING, t = i && t === e || o && l === e || R || T ? Node.DOCUMENT_POSITION_CONTAINED_BY : !i && t === e || !o && l === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : g, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || db(
      t,
      this._fragmentFiber,
      n[0],
      n[n.length - 1],
      e
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function db(e, t, n, i, l) {
    var o = ua(l);
    if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (n = !!o)
        e: {
          for (; o !== null; ) {
            if (o.tag === 7 && (o === t || o.alternate === t)) {
              n = !0;
              break e;
            }
            o = o.return;
          }
          n = !1;
        }
      return n;
    }
    if (e & Node.DOCUMENT_POSITION_CONTAINS) {
      if (o === null)
        return o = l.ownerDocument, l === o || l === o.documentElement || l === o.body;
      e: {
        for (o = t, t = C(t); o !== null; ) {
          if (!(o.tag !== 5 && o.tag !== 3 && o.tag !== 27 || o !== t && o.alternate !== t)) {
            o = !0;
            break e;
          }
          o = o.return;
        }
        o = !1;
      }
      return o;
    }
    return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!o) && !(t = o === n) && (t = Be(
      n,
      o,
      ke
    ), t === null ? t = !1 : (_(
      t,
      !0,
      $,
      o,
      n
    ), o = he, he = null, t = o !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!o) && !(t = o === i) && (t = Be(
      i,
      o,
      ke
    ), t === null ? t = !1 : (_(
      t,
      !0,
      me,
      o,
      i
    ), o = he, ce = he = null, t = o !== null)), t) : !1;
  }
  function eg(e, t) {
    var n = e.ownerDocument.createRange();
    n.selectNodeContents(e), e = n.getBoundingClientRect(), window.scrollTo(
      window.scrollX + e.left,
      t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight
    );
  }
  Wi.prototype.scrollIntoView = function(e) {
    if (typeof e == "object") throw Error(u(566));
    var t = [];
    _(
      this._fragmentFiber.child,
      !1,
      ph,
      t,
      void 0,
      void 0
    );
    var n = e !== !1;
    if (t.length === 0) {
      var i = w(
        this._fragmentFiber
      );
      if (i = n ? i[1] || i[0] || C(this._fragmentFiber) : i[0] || i[1], i === null) return;
      if (i.tag === 6) {
        e = re(i), eg(e, n);
        return;
      }
      if (i = re(i), i.nodeType !== 9) {
        if (i.nodeType === 11) {
          n = "host" in i ? i.host : null, n !== null && n.scrollIntoView(e);
          return;
        }
        i.scrollIntoView(e);
      }
    }
    for (i = n ? t.length - 1 : 0; i !== (n ? -1 : t.length); ) {
      var l = t[i];
      l.tag === 6 ? (l = re(l), eg(l, n)) : re(l).scrollIntoView(e), i += n ? -1 : 1;
    }
  };
  function hb(e, t) {
    return e = re(e), tg(e, t), !1;
  }
  function tg(e, t) {
    e.reactFragments == null && (e.reactFragments = /* @__PURE__ */ new Set()), e.reactFragments.add(t);
  }
  function ng(e, t) {
    var n = t._eventListeners;
    if (n !== null)
      for (var i = 0; i < n.length; i++) {
        var l = n[i];
        e.addEventListener(
          l.type,
          l.attachedListener,
          Fl(l.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(o) {
      for (var g = 0, T = 0; T < ja.length; T++) {
        var R = ja[T];
        (R.fragmentInstance !== t || R.observer !== o || R.instance !== e) && (ja[g++] = R);
      }
      ja.length = g, o.observe(e);
    }), tg(e, t));
  }
  function mb(e, t) {
    var n = t._eventListeners;
    if (n !== null)
      for (var i = 0; i < n.length; i++) {
        var l = n[i];
        e.removeEventListener(
          l.type,
          l.attachedListener,
          Fl(l.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(o) {
      typeof o.rootMargin == "string" ? cb(
        t,
        o,
        e
      ) : o.unobserve(e);
    }), e.reactFragments != null && e.reactFragments.delete(t));
  }
  function gh(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var n = t;
      switch (t = t.nextSibling, n.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          gh(n), li(n);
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
  function pb(e, t, n, i) {
    for (; e.nodeType === 1; ) {
      var l = n;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!i && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (i) {
        if (!e[cr])
          switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (o = e.getAttribute("rel"), o === "stylesheet" && e.hasAttribute("data-precedence"))
                break;
              if (o !== l.rel || e.getAttribute("href") !== (l.href == null || l.href === "" ? null : l.href) || e.getAttribute("crossorigin") !== (l.crossOrigin == null ? null : l.crossOrigin) || e.getAttribute("title") !== (l.title == null ? null : l.title))
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (o = e.getAttribute("src"), (o !== (l.src == null ? null : l.src) || e.getAttribute("type") !== (l.type == null ? null : l.type) || e.getAttribute("crossorigin") !== (l.crossOrigin == null ? null : l.crossOrigin)) && o && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var o = l.name == null ? null : "" + l.name;
        if (l.type === "hidden" && e.getAttribute("name") === o)
          return e;
      } else return e;
      if (e = pa(e.nextSibling), e === null) break;
    }
    return null;
  }
  function vb(e, t, n) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = pa(e.nextSibling), e === null)) return null;
    return e;
  }
  function ig(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = pa(e.nextSibling), e === null)) return null;
    return e;
  }
  function yh(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function bh(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function gb(e, t) {
    var n = e.ownerDocument;
    if (e.data === "$~") e._reactRetry = t;
    else if (e.data !== "$?" || n.readyState !== "loading")
      t();
    else {
      var i = function() {
        t(), n.removeEventListener("DOMContentLoaded", i);
      };
      n.addEventListener("DOMContentLoaded", i), e._reactRetry = i;
    }
  }
  function pa(e) {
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
  var _h = null;
  function ag(e) {
    e = e.nextSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var n = e.data;
        if (n === "/$" || n === "/&") {
          if (t === 0)
            return pa(e.nextSibling);
          t--;
        } else
          n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function rg(e) {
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
  function yb(e, t) {
    function n() {
      i = !0;
    }
    if (e.ownerDocument.activeElement === e) return !0;
    var i = !1;
    try {
      e.ownerDocument.addEventListener("focus", n, !0), (e.focus || HTMLElement.prototype.focus).call(e, t);
    } finally {
      e.ownerDocument.removeEventListener("focus", n, !0);
    }
    return i;
  }
  function bb(e) {
    Gv(function() {
      Gv(function(t) {
        return e(t);
      });
    });
  }
  function sg(e, t, n) {
    switch (t = ro(n), e) {
      case "html":
        if (e = t.documentElement, !e) throw Error(u(452));
        return e;
      case "head":
        if (e = t.head, !e) throw Error(u(453));
        return e;
      case "body":
        if (e = t.body, !e) throw Error(u(454));
        return e;
      default:
        throw Error(u(451));
    }
  }
  function lg(e, t, n) {
    for (var i in n) {
      var l = n[i];
      n.hasOwnProperty(i) && l != null && Gt(e, t, i, null, Q0, l);
    }
    n.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === vi && (e.onclick = null), li(e);
  }
  function Sh(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    li(e);
  }
  var va = /* @__PURE__ */ new Map(), ug = /* @__PURE__ */ new Set();
  function so(e) {
    if (typeof e.getRootNode == "function") {
      var t = e.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  var wr = it.d;
  it.d = {
    f: _b,
    r: Sb,
    D: xb,
    C: Tb,
    L: Ab,
    m: Eb,
    X: Mb,
    S: kb,
    M: Ob
  };
  function _b() {
    var e = wr.f(), t = Cc();
    return e || t;
  }
  function Sb(e) {
    var t = _n(e);
    t !== null && t.tag === 5 && t.type === "form" ? cp(t) : wr.r(e);
  }
  var Pl = typeof document > "u" ? null : document;
  function og(e, t, n) {
    var i = Pl;
    if (i && typeof t == "string" && t) {
      var l = Sn(t);
      l = 'link[rel="' + e + '"][href="' + l + '"]', typeof n == "string" && (l += '[crossorigin="' + n + '"]'), ug.has(l) || (ug.add(l), e = { rel: e, crossOrigin: n, href: t }, i.querySelector(l) === null && (t = i.createElement("link"), Wn(t, "link", e), mt(t), i.head.appendChild(t)));
    }
  }
  function xb(e) {
    wr.D(e), og("dns-prefetch", e, null);
  }
  function Tb(e, t) {
    wr.C(e, t), og("preconnect", e, t);
  }
  function Ab(e, t, n) {
    wr.L(e, t, n);
    var i = Pl;
    if (i && e && t) {
      var l = 'link[rel="preload"][as="' + Sn(t) + '"]';
      t === "image" && n && n.imageSrcSet ? (l += '[imagesrcset="' + Sn(
        n.imageSrcSet
      ) + '"]', typeof n.imageSizes == "string" && (l += '[imagesizes="' + Sn(
        n.imageSizes
      ) + '"]')) : l += '[href="' + Sn(e) + '"]';
      var o = l;
      switch (t) {
        case "style":
          o = Jl(e);
          break;
        case "script":
          o = Wl(e);
      }
      if (!(va.has(o) || (e = Te(
        {
          rel: "preload",
          href: t === "image" && n && n.imageSrcSet ? void 0 : e,
          as: t
        },
        n
      ), va.set(o, e), i.querySelector(l) !== null || t === "style" && i.querySelector(lo(o)) || t === "script" && i.querySelector(uo(o))))) {
        var g = i.createElement("link");
        Wn(g, "link", e), t === "style" && (g[mi] = !0, g.onload = g.onerror = function() {
          Va(g);
        }), mt(g), i.head.appendChild(g);
      }
    }
  }
  function Eb(e, t) {
    wr.m(e, t);
    var n = Pl;
    if (n && e) {
      var i = t && typeof t.as == "string" ? t.as : "script", l = 'link[rel="modulepreload"][as="' + Sn(i) + '"][href="' + Sn(e) + '"]', o = l;
      switch (i) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          o = Wl(e);
      }
      if (!va.has(o) && (e = Te({ rel: "modulepreload", href: e }, t), va.set(o, e), n.querySelector(l) === null)) {
        switch (i) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (n.querySelector(uo(o)))
              return;
        }
        i = n.createElement("link"), Wn(i, "link", e), mt(i), n.head.appendChild(i);
      }
    }
  }
  function kb(e, t, n) {
    wr.S(e, t, n);
    var i = Pl;
    if (i && e) {
      var l = Mi(i).hoistableStyles, o = Jl(e);
      t = t || "default";
      var g = l.get(o);
      if (!g) {
        var T = { loading: 0, preload: null };
        if (g = i.querySelector(
          lo(o)
        ))
          T.loading = 5;
        else {
          e = Te(
            { rel: "stylesheet", href: e, "data-precedence": t },
            n
          ), (n = va.get(o)) && xh(e, n);
          var R = g = i.createElement("link");
          mt(R), Wn(R, "link", e), R._p = new Promise(function(q, J) {
            R.onload = q, R.onerror = J;
          }), R.addEventListener("load", function() {
            T.loading |= 1;
          }), R.addEventListener("error", function() {
            T.loading |= 2;
          }), T.loading |= 4, Bc(g, t, i);
        }
        g = {
          type: "stylesheet",
          instance: g,
          count: 1,
          state: T
        }, l.set(o, g);
      }
    }
  }
  function Mb(e, t) {
    wr.X(e, t);
    var n = Pl;
    if (n && e) {
      var i = Mi(n).hoistableScripts, l = Wl(e), o = i.get(l);
      o || (o = n.querySelector(uo(l)), o || (e = Te({ src: e, async: !0 }, t), (t = va.get(l)) && Th(e, t), o = n.createElement("script"), mt(o), Wn(o, "link", e), n.head.appendChild(o)), o = {
        type: "script",
        instance: o,
        count: 1,
        state: null
      }, i.set(l, o));
    }
  }
  function Ob(e, t) {
    wr.M(e, t);
    var n = Pl;
    if (n && e) {
      var i = Mi(n).hoistableScripts, l = Wl(e), o = i.get(l);
      o || (o = n.querySelector(uo(l)), o || (e = Te({ src: e, async: !0, type: "module" }, t), (t = va.get(l)) && Th(e, t), o = n.createElement("script"), mt(o), Wn(o, "link", e), n.head.appendChild(o)), o = {
        type: "script",
        instance: o,
        count: 1,
        state: null
      }, i.set(l, o));
    }
  }
  function cg(e, t, n, i) {
    var l = (l = At.current) ? so(l) : null;
    if (!l) throw Error(u(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof n.precedence == "string" && typeof n.href == "string" ? (n = Jl(n.href), t = Mi(
          l
        ).hoistableStyles, i = t.get(n), i || (i = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(n, i)), i) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
          e = Jl(n.href);
          var o = Mi(
            l
          ).hoistableStyles, g = o.get(e);
          if (g || (l = l.ownerDocument || l, g = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, o.set(e, g), (o = l.querySelector(
            lo(e)
          )) ? o._p || (g.instance = o, g.state.loading = 5) : (o = va.get(e), o || (o = {
            rel: "preload",
            as: "style",
            href: n.href,
            crossOrigin: n.crossOrigin,
            integrity: n.integrity,
            media: n.media,
            hrefLang: n.hrefLang,
            referrerPolicy: n.referrerPolicy
          }, va.set(e, o)), wb(
            l,
            e,
            o,
            g.state
          ))), t && i === null)
            throw Error(u(528, ""));
          return g;
        }
        if (t && i !== null)
          throw Error(u(529, ""));
        return null;
      case "script":
        return t = n.async, n = n.src, typeof n == "string" && t && typeof t != "function" && typeof t != "symbol" ? (n = Wl(n), t = Mi(
          l
        ).hoistableScripts, i = t.get(n), i || (i = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, t.set(n, i)), i) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(u(444, e));
    }
  }
  function Jl(e) {
    return 'href="' + Sn(e) + '"';
  }
  function lo(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function fg(e) {
    return Te({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function wb(e, t, n, i) {
    if (t = e.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[mi] !== !0) {
        i.loading = 1;
        return;
      }
    } else
      t = e.createElement("link"), t[mi] = !0, t.onload = t.onerror = Va.bind(null, t), Wn(t, "link", n), mt(t), e.head.appendChild(t);
    i.preload = t, t.addEventListener("load", function() {
      return i.loading |= 1;
    }), t.addEventListener("error", function() {
      return i.loading |= 2;
    });
  }
  function Wl(e) {
    return '[src="' + Sn(e) + '"]';
  }
  function uo(e) {
    return "script[async]" + e;
  }
  function dg(e, t, n) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var i = e.querySelector(
            'style[data-href~="' + Sn(n.href) + '"]'
          );
          if (i)
            return t.instance = i, mt(i), i;
          var l = Te({}, n, {
            "data-href": n.href,
            "data-precedence": n.precedence,
            href: null,
            precedence: null
          });
          return i = (e.ownerDocument || e).createElement(
            "style"
          ), mt(i), Wn(i, "style", l), Bc(i, n.precedence, e), t.instance = i;
        case "stylesheet":
          l = Jl(n.href);
          var o = e.querySelector(
            lo(l)
          );
          if (o)
            return t.state.loading |= 4, t.instance = o, mt(o), o;
          i = fg(n), (l = va.get(l)) && xh(i, l), o = (e.ownerDocument || e).createElement("link"), mt(o);
          var g = o;
          return g._p = new Promise(function(T, R) {
            g.onload = T, g.onerror = R;
          }), Wn(o, "link", i), t.state.loading |= 4, Bc(o, n.precedence, e), t.instance = o;
        case "script":
          return o = Wl(n.src), (l = e.querySelector(
            uo(o)
          )) ? (t.instance = l, mt(l), l) : (i = n, (l = va.get(o)) && (i = Te({}, n), Th(i, l)), e = e.ownerDocument || e, l = e.createElement("script"), mt(l), Wn(l, "link", i), e.head.appendChild(l), t.instance = l);
        case "void":
          return null;
        default:
          throw Error(u(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (i = t.instance, t.state.loading |= 4, Bc(i, n.precedence, e));
    return t.instance;
  }
  function Bc(e, t, n) {
    for (var i = n.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), l = i.length ? i[i.length - 1] : null, o = l, g = 0; g < i.length; g++) {
      var T = i[g];
      if (T.dataset.precedence === t) o = T;
      else if (o !== l) break;
    }
    o ? o.parentNode.insertBefore(e, o.nextSibling) : (t = n.nodeType === 9 ? n.head : n, t.insertBefore(e, t.firstChild));
  }
  function xh(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function Th(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var Uc = null;
  function hg(e, t, n) {
    if (Uc === null) {
      var i = /* @__PURE__ */ new Map(), l = Uc = /* @__PURE__ */ new Map();
      l.set(n, i);
    } else
      l = Uc, i = l.get(n), i || (i = /* @__PURE__ */ new Map(), l.set(n, i));
    if (i.has(e)) return i;
    for (i.set(e, null), n = n.getElementsByTagName(e), l = 0; l < n.length; l++) {
      var o = n[l];
      if (!(o[cr] || o[Wt] || e === "link" && o.getAttribute("rel") === "stylesheet") && o.namespaceURI !== "http://www.w3.org/2000/svg") {
        var g = o.getAttribute(t) || "";
        g = e + g;
        var T = i.get(g);
        T ? T.push(o) : i.set(g, [o]);
      }
    }
    return i;
  }
  function Ah(e, t, n) {
    e = e.ownerDocument || e, e.head.insertBefore(
      n,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function Cb(e, t, n) {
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
  function mg(e, t) {
    return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function pg(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function vg(e) {
    return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function gg(e, t) {
    typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += vg(t), e.suspenseyImages.push(t)), e = Db.bind(e), t.decode().then(e, e));
  }
  function Ib(e, t, n, i) {
    if (n.type === "stylesheet" && (typeof i.media != "string" || matchMedia(i.media).matches !== !1) && (n.state.loading & 4) === 0) {
      if (n.instance === null) {
        var l = Jl(i.href), o = t.querySelector(
          lo(l)
        );
        if (o) {
          t = o._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = oo.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = o, mt(o);
          return;
        }
        o = t.ownerDocument || t, i = fg(i), (l = va.get(l)) && xh(i, l), o = o.createElement("link"), mt(o);
        var g = o;
        g._p = new Promise(function(T, R) {
          g.onload = T, g.onerror = R;
        }), Wn(o, "link", i), n.instance = o;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && (n.state.loading & 3) === 0 && (e.count++, n = oo.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
    }
  }
  var Lc = 0;
  function Rb(e, t) {
    return e.stylesheets && e.count === 0 && qc(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
      var i = setTimeout(function() {
        if (e.stylesheets && qc(e, e.stylesheets), e.unsuspend) {
          var o = e.unsuspend;
          e.unsuspend = null, o();
        }
      }, 6e4 + t);
      0 < e.imgBytes && Lc === 0 && (Lc = 62500 * F0());
      var l = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && qc(e, e.stylesheets), e.unsuspend)) {
            var o = e.unsuspend;
            e.unsuspend = null, o();
          }
        },
        (e.imgBytes > Lc ? 50 : 800) + t
      );
      return e.unsuspend = n, function() {
        e.unsuspend = null, clearTimeout(i), clearTimeout(l);
      };
    } : null;
  }
  function yg(e) {
    if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
      if (e.stylesheets) qc(e, e.stylesheets);
      else if (e.unsuspend) {
        var t = e.unsuspend;
        e.unsuspend = null, t();
      }
    }
  }
  function oo() {
    this.count--, yg(this);
  }
  function Db() {
    this.imgCount--, yg(this);
  }
  var Hc = null;
  function qc(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, Hc = /* @__PURE__ */ new Map(), t.forEach(Nb, e), Hc = null, oo.call(e));
  }
  function Nb(e, t) {
    if (!(t.state.loading & 4)) {
      var n = Hc.get(e);
      if (n) var i = n.get(null);
      else {
        n = /* @__PURE__ */ new Map(), Hc.set(e, n);
        for (var l = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), o = 0; o < l.length; o++) {
          var g = l[o];
          (g.nodeName === "LINK" || g.getAttribute("media") !== "not all") && (n.set(g.dataset.precedence, g), i = g);
        }
        i && n.set(null, i);
      }
      l = t.instance, g = l.getAttribute("data-precedence"), o = n.get(g) || i, o === i && n.set(null, l), n.set(g, l), this.count++, i = oo.bind(this), l.addEventListener("load", i), l.addEventListener("error", i), o ? o.parentNode.insertBefore(l, o.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(l, e.firstChild)), t.state.loading |= 4;
    }
  }
  var eu = {
    $$typeof: Tt,
    Provider: null,
    Consumer: null,
    _currentValue: cn,
    _currentValue2: cn,
    _threadCount: 0
  };
  function zb(e, t, n, i, l, o, g, T, R) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = sa(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = sa(0), this.hiddenUpdates = sa(null), this.identifierPrefix = i, this.onUncaughtError = l, this.onCaughtError = o, this.onRecoverableError = g, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = R, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function bg(e, t, n, i, l, o, g, T, R, q, J, ue) {
    return e = new zb(
      e,
      t,
      n,
      g,
      R,
      q,
      J,
      ue,
      T
    ), t = 1, o === !0 && (t |= 24), o = N(3, null, null, t), e.current = o, o.stateNode = e, t = Lf(), t.refCount++, e.pooledCache = t, t.refCount++, o.memoizedState = {
      element: i,
      isDehydrated: n,
      cache: t
    }, Vf(o), e;
  }
  function _g(e) {
    return e ? (e = M, e) : M;
  }
  function Sg(e, t, n, i, l, o) {
    l = _g(l), i.context === null ? i.context = l : i.pendingContext = l, i = ts(t), i.payload = { element: n }, o = o === void 0 ? null : o, o !== null && (i.callback = o), n = ns(e, i, t), n !== null && (Bi(n, e, t), Hu(n, e, t));
  }
  function xg(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function Eh(e, t) {
    xg(e, t), (e = e.alternate) && xg(e, t);
  }
  function Tg(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = b(e, 67108864);
      t !== null && Bi(t, e, 67108864), Eh(e, 67108864);
    }
  }
  function Ag(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Ji();
      t = qa(t);
      var n = b(e, t);
      n !== null && Bi(n, e, t), Eh(e, t);
    }
  }
  var tu = !0;
  function jb(e, t, n, i) {
    var l = Ye.T;
    Ye.T = null;
    var o = it.p;
    try {
      it.p = 2, kh(e, t, n, i);
    } finally {
      it.p = o, Ye.T = l;
    }
  }
  function Bb(e, t, n, i) {
    var l = Ye.T;
    Ye.T = null;
    var o = it.p;
    try {
      it.p = 8, kh(e, t, n, i);
    } finally {
      it.p = o, Ye.T = l;
    }
  }
  function kh(e, t, n, i) {
    if (tu) {
      var l = Mh(i);
      if (l === null)
        lh(
          e,
          t,
          i,
          Yc,
          n
        ), kg(e, i);
      else if (Lb(
        l,
        e,
        t,
        n,
        i
      ))
        i.stopPropagation();
      else if (kg(e, i), t & 4 && -1 < Ub.indexOf(e)) {
        for (; l !== null; ) {
          var o = _n(l);
          if (o !== null)
            switch (o.tag) {
              case 3:
                if (o = o.stateNode, o.current.memoizedState.isDehydrated) {
                  var g = Zn(o.pendingLanes);
                  if (g !== 0) {
                    var T = o;
                    for (T.pendingLanes |= 2, T.entangledLanes |= 2; g; ) {
                      var R = 1 << 31 - De(g);
                      T.entanglements[1] |= R, g &= ~R;
                    }
                    er(o), (qt & 6) === 0 && (Mc = Mn() + 500, no(0));
                  }
                }
                break;
              case 31:
              case 13:
                T = b(o, 2), T !== null && Bi(T, o, 2), Cc(), Eh(o, 2);
            }
          if (o = Mh(i), o === null && lh(
            e,
            t,
            i,
            Yc,
            n
          ), o === l) break;
          l = o;
        }
        l !== null && i.stopPropagation();
      } else
        lh(
          e,
          t,
          i,
          null,
          n
        );
    }
  }
  function Mh(e) {
    return e = Os(e), Oh(e);
  }
  var Yc = null;
  function Oh(e) {
    if (Yc = null, e = ua(e), e !== null) {
      var t = m(e);
      if (t === null) e = null;
      else {
        var n = t.tag;
        if (n === 13) {
          if (e = v(t), e !== null) return e;
          e = null;
        } else if (n === 31) {
          if (e = y(t), e !== null) return e;
          e = null;
        } else if (n === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          e = null;
        } else t !== e && (e = null);
      }
    }
    return Yc = e, null;
  }
  function Eg(e) {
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
        switch (Ts()) {
          case Yi:
            return 2;
          case rr:
            return 8;
          case sr:
          case Ta:
            return 32;
          case La:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var wh = !1, ms = null, ps = null, vs = null, co = /* @__PURE__ */ new Map(), fo = /* @__PURE__ */ new Map(), gs = [], Ub = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function kg(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        ms = null;
        break;
      case "dragenter":
      case "dragleave":
        ps = null;
        break;
      case "mouseover":
      case "mouseout":
        vs = null;
        break;
      case "pointerover":
      case "pointerout":
        co.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        fo.delete(t.pointerId);
    }
  }
  function ho(e, t, n, i, l, o) {
    return e === null || e.nativeEvent !== o ? (e = {
      blockedOn: t,
      domEventName: n,
      eventSystemFlags: i,
      nativeEvent: o,
      targetContainers: [l]
    }, t !== null && (t = _n(t), t !== null && Tg(t)), e) : (e.eventSystemFlags |= i, t = e.targetContainers, l !== null && t.indexOf(l) === -1 && t.push(l), e);
  }
  function Lb(e, t, n, i, l) {
    switch (t) {
      case "focusin":
        return ms = ho(
          ms,
          e,
          t,
          n,
          i,
          l
        ), !0;
      case "dragenter":
        return ps = ho(
          ps,
          e,
          t,
          n,
          i,
          l
        ), !0;
      case "mouseover":
        return vs = ho(
          vs,
          e,
          t,
          n,
          i,
          l
        ), !0;
      case "pointerover":
        var o = l.pointerId;
        return co.set(
          o,
          ho(
            co.get(o) || null,
            e,
            t,
            n,
            i,
            l
          )
        ), !0;
      case "gotpointercapture":
        return o = l.pointerId, fo.set(
          o,
          ho(
            fo.get(o) || null,
            e,
            t,
            n,
            i,
            l
          )
        ), !0;
    }
    return !1;
  }
  function Mg(e) {
    var t = ua(e.target);
    if (t !== null) {
      var n = m(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = v(n), t !== null) {
            e.blockedOn = t, ur(e.priority, function() {
              Ag(n);
            });
            return;
          }
        } else if (t === 31) {
          if (t = y(n), t !== null) {
            e.blockedOn = t, ur(e.priority, function() {
              Ag(n);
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
  function Vc(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = Mh(e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var i = new n.constructor(
          n.type,
          n
        );
        Kr = i, n.target.dispatchEvent(i), Kr = null;
      } else
        return t = _n(n), t !== null && Tg(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function Og(e, t, n) {
    Vc(e) && n.delete(t);
  }
  function Hb() {
    wh = !1, ms !== null && Vc(ms) && (ms = null), ps !== null && Vc(ps) && (ps = null), vs !== null && Vc(vs) && (vs = null), co.forEach(Og), fo.forEach(Og);
  }
  function Kc(e, t) {
    e.blockedOn === t && (e.blockedOn = null, wh || (wh = !0, r.unstable_scheduleCallback(
      r.unstable_NormalPriority,
      Hb
    )));
  }
  var Gc = null;
  function wg(e) {
    Gc !== e && (Gc = e, r.unstable_scheduleCallback(
      r.unstable_NormalPriority,
      function() {
        Gc === e && (Gc = null);
        for (var t = 0; t < e.length; t += 3) {
          var n = e[t], i = e[t + 1], l = e[t + 2];
          if (typeof i != "function") {
            if (Oh(i || n) === null)
              continue;
            break;
          }
          var o = _n(n);
          o !== null && (e.splice(t, 3), t -= 3, cd(
            o,
            {
              pending: !0,
              data: l,
              method: n.method,
              action: i
            },
            i,
            l
          ));
        }
      }
    ));
  }
  function nu(e) {
    function t(R) {
      return Kc(R, e);
    }
    ms !== null && Kc(ms, e), ps !== null && Kc(ps, e), vs !== null && Kc(vs, e), co.forEach(t), fo.forEach(t);
    for (var n = 0; n < gs.length; n++) {
      var i = gs[n];
      i.blockedOn === e && (i.blockedOn = null);
    }
    for (; 0 < gs.length && (n = gs[0], n.blockedOn === null); )
      Mg(n), n.blockedOn === null && gs.shift();
    if (n = (e.ownerDocument || e).$$reactFormReplay, n != null)
      for (i = 0; i < n.length; i += 3) {
        var l = n[i], o = n[i + 1], g = l[ln] || null;
        if (typeof o == "function")
          g || wg(n);
        else if (g) {
          var T = null;
          if (o && o.hasAttribute("formAction")) {
            if (l = o, g = o[ln] || null)
              T = g.formAction;
            else if (Oh(l) !== null) continue;
          } else T = g.action;
          typeof T == "function" ? n[i + 1] = T : (n.splice(i, 3), i -= 3), wg(n);
        }
      }
  }
  function Cg() {
    function e(o) {
      o.canIntercept && o.info === "react-transition" && o.intercept({
        handler: function() {
          return new Promise(function(g) {
            return l = g;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function t() {
      l !== null && (l(), l = null), i || setTimeout(n, 20);
    }
    function n() {
      if (!i && !navigation.transition) {
        var o = navigation.currentEntry;
        o && o.url != null && navigation.navigate(o.url, {
          state: o.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var i = !1, l = null;
      return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(n, 100), function() {
        i = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), l !== null && (l(), l = null);
      };
    }
  }
  function Ch(e) {
    this._internalRoot = e;
  }
  Xc.prototype.render = Ch.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(u(409));
    var n = t.current, i = Ji();
    Sg(n, i, e, t, null, null);
  }, Xc.prototype.unmount = Ch.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      Sg(e.current, 2, null, e, null, null), Cc(), t[ka] = null;
    }
  };
  function Xc(e) {
    this._internalRoot = e;
  }
  Xc.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = Qt();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < gs.length && t !== 0 && t < gs[n].priority; n++) ;
      gs.splice(n, 0, e), n === 0 && Mg(e);
    }
  };
  var Ig = a.version;
  if (Ig !== "19.3.1")
    throw Error(
      u(
        527,
        Ig,
        "19.3.1"
      )
    );
  it.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(u(188)) : (e = Object.keys(e).join(","), Error(u(268, e)));
    return e = A(t), e = e !== null ? I(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var qb = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: Ye,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Zc = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Zc.isDisabled && Zc.supportsFiber)
      try {
        Xn = Zc.inject(
          qb
        ), Jt = Zc;
      } catch {
      }
  }
  return po.createRoot = function(e, t) {
    if (!d(e)) throw Error(u(299));
    var n = !1, i = "", l = _p, o = Sp, g = xp;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (i = t.identifierPrefix), t.onUncaughtError !== void 0 && (l = t.onUncaughtError), t.onCaughtError !== void 0 && (o = t.onCaughtError), t.onRecoverableError !== void 0 && (g = t.onRecoverableError)), t = bg(
      e,
      1,
      !1,
      null,
      null,
      n,
      i,
      null,
      l,
      o,
      g,
      Cg
    ), e[ka] = t.current, sh(e), new Ch(t);
  }, po.hydrateRoot = function(e, t, n) {
    if (!d(e)) throw Error(u(299));
    var i = !1, l = "", o = _p, g = Sp, T = xp, R = null;
    return n != null && (n.unstable_strictMode === !0 && (i = !0), n.identifierPrefix !== void 0 && (l = n.identifierPrefix), n.onUncaughtError !== void 0 && (o = n.onUncaughtError), n.onCaughtError !== void 0 && (g = n.onCaughtError), n.onRecoverableError !== void 0 && (T = n.onRecoverableError), n.formState !== void 0 && (R = n.formState)), t = bg(
      e,
      1,
      !0,
      t,
      n ?? null,
      i,
      l,
      R,
      o,
      g,
      T,
      Cg
    ), t.context = _g(null), n = t.current, i = Ji(), i = qa(i), l = ts(i), l.callback = null, ns(n, l, i), n = i, t.current.lanes = n, ri(t, n), er(t), e[ka] = t.current, sh(e), new Xc(t);
  }, po.version = "19.3.1", po;
}
var qg;
function Jb() {
  if (qg) return Rh.exports;
  qg = 1;
  function r() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r);
      } catch (a) {
        console.error(a);
      }
  }
  return r(), Rh.exports = Pb(), Rh.exports;
}
var Wb = Jb();
const Ao = 1;
var jt;
(function(r) {
  r.assertEqual = (d) => {
  };
  function a(d) {
  }
  r.assertIs = a;
  function s(d) {
    throw new Error();
  }
  r.assertNever = s, r.arrayToEnum = (d) => {
    const m = {};
    for (const v of d)
      m[v] = v;
    return m;
  }, r.getValidEnumValues = (d) => {
    const m = r.objectKeys(d).filter((y) => typeof d[d[y]] != "number"), v = {};
    for (const y of m)
      v[y] = d[y];
    return r.objectValues(v);
  }, r.objectValues = (d) => r.objectKeys(d).map(function(m) {
    return d[m];
  }), r.objectKeys = typeof Object.keys == "function" ? (d) => Object.keys(d) : (d) => {
    const m = [];
    for (const v in d)
      Object.prototype.hasOwnProperty.call(d, v) && m.push(v);
    return m;
  }, r.find = (d, m) => {
    for (const v of d)
      if (m(v))
        return v;
  }, r.isInteger = typeof Number.isInteger == "function" ? (d) => Number.isInteger(d) : (d) => typeof d == "number" && Number.isFinite(d) && Math.floor(d) === d;
  function u(d, m = " | ") {
    return d.map((v) => typeof v == "string" ? \`'\${v}'\` : v).join(m);
  }
  r.joinValues = u, r.jsonStringifyReplacer = (d, m) => typeof m == "bigint" ? m.toString() : m;
})(jt || (jt = {}));
var Yg;
(function(r) {
  r.mergeShapes = (a, s) => ({
    ...a,
    ...s
    // second overwrites first
  });
})(Yg || (Yg = {}));
const Ze = jt.arrayToEnum([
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
]), _s = (r) => {
  switch (typeof r) {
    case "undefined":
      return Ze.undefined;
    case "string":
      return Ze.string;
    case "number":
      return Number.isNaN(r) ? Ze.nan : Ze.number;
    case "boolean":
      return Ze.boolean;
    case "function":
      return Ze.function;
    case "bigint":
      return Ze.bigint;
    case "symbol":
      return Ze.symbol;
    case "object":
      return Array.isArray(r) ? Ze.array : r === null ? Ze.null : r.then && typeof r.then == "function" && r.catch && typeof r.catch == "function" ? Ze.promise : typeof Map < "u" && r instanceof Map ? Ze.map : typeof Set < "u" && r instanceof Set ? Ze.set : typeof Date < "u" && r instanceof Date ? Ze.date : Ze.object;
    default:
      return Ze.unknown;
  }
}, _e = jt.arrayToEnum([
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
class zr extends Error {
  get errors() {
    return this.issues;
  }
  constructor(a) {
    super(), this.issues = [], this.addIssue = (u) => {
      this.issues = [...this.issues, u];
    }, this.addIssues = (u = []) => {
      this.issues = [...this.issues, ...u];
    };
    const s = new.target.prototype;
    Object.setPrototypeOf ? Object.setPrototypeOf(this, s) : this.__proto__ = s, this.name = "ZodError", this.issues = a;
  }
  format(a) {
    const s = a || function(m) {
      return m.message;
    }, u = { _errors: [] }, d = (m) => {
      for (const v of m.issues)
        if (v.code === "invalid_union")
          v.unionErrors.map(d);
        else if (v.code === "invalid_return_type")
          d(v.returnTypeError);
        else if (v.code === "invalid_arguments")
          d(v.argumentsError);
        else if (v.path.length === 0)
          u._errors.push(s(v));
        else {
          let y = u, x = 0;
          for (; x < v.path.length; ) {
            const A = v.path[x];
            x === v.path.length - 1 ? (y[A] = y[A] || { _errors: [] }, y[A]._errors.push(s(v))) : y[A] = y[A] || { _errors: [] }, y = y[A], x++;
          }
        }
    };
    return d(this), u;
  }
  static assert(a) {
    if (!(a instanceof zr))
      throw new Error(\`Not a ZodError: \${a}\`);
  }
  toString() {
    return this.message;
  }
  get message() {
    return JSON.stringify(this.issues, jt.jsonStringifyReplacer, 2);
  }
  get isEmpty() {
    return this.issues.length === 0;
  }
  flatten(a = (s) => s.message) {
    const s = {}, u = [];
    for (const d of this.issues)
      if (d.path.length > 0) {
        const m = d.path[0];
        s[m] = s[m] || [], s[m].push(a(d));
      } else
        u.push(a(d));
    return { formErrors: u, fieldErrors: s };
  }
  get formErrors() {
    return this.flatten();
  }
}
zr.create = (r) => new zr(r);
const em = (r, a) => {
  let s;
  switch (r.code) {
    case _e.invalid_type:
      r.received === Ze.undefined ? s = "Required" : s = \`Expected \${r.expected}, received \${r.received}\`;
      break;
    case _e.invalid_literal:
      s = \`Invalid literal value, expected \${JSON.stringify(r.expected, jt.jsonStringifyReplacer)}\`;
      break;
    case _e.unrecognized_keys:
      s = \`Unrecognized key(s) in object: \${jt.joinValues(r.keys, ", ")}\`;
      break;
    case _e.invalid_union:
      s = "Invalid input";
      break;
    case _e.invalid_union_discriminator:
      s = \`Invalid discriminator value. Expected \${jt.joinValues(r.options)}\`;
      break;
    case _e.invalid_enum_value:
      s = \`Invalid enum value. Expected \${jt.joinValues(r.options)}, received '\${r.received}'\`;
      break;
    case _e.invalid_arguments:
      s = "Invalid function arguments";
      break;
    case _e.invalid_return_type:
      s = "Invalid function return type";
      break;
    case _e.invalid_date:
      s = "Invalid date";
      break;
    case _e.invalid_string:
      typeof r.validation == "object" ? "includes" in r.validation ? (s = \`Invalid input: must include "\${r.validation.includes}"\`, typeof r.validation.position == "number" && (s = \`\${s} at one or more positions greater than or equal to \${r.validation.position}\`)) : "startsWith" in r.validation ? s = \`Invalid input: must start with "\${r.validation.startsWith}"\` : "endsWith" in r.validation ? s = \`Invalid input: must end with "\${r.validation.endsWith}"\` : jt.assertNever(r.validation) : r.validation !== "regex" ? s = \`Invalid \${r.validation}\` : s = "Invalid";
      break;
    case _e.too_small:
      r.type === "array" ? s = \`Array must contain \${r.exact ? "exactly" : r.inclusive ? "at least" : "more than"} \${r.minimum} element(s)\` : r.type === "string" ? s = \`String must contain \${r.exact ? "exactly" : r.inclusive ? "at least" : "over"} \${r.minimum} character(s)\` : r.type === "number" ? s = \`Number must be \${r.exact ? "exactly equal to " : r.inclusive ? "greater than or equal to " : "greater than "}\${r.minimum}\` : r.type === "bigint" ? s = \`Number must be \${r.exact ? "exactly equal to " : r.inclusive ? "greater than or equal to " : "greater than "}\${r.minimum}\` : r.type === "date" ? s = \`Date must be \${r.exact ? "exactly equal to " : r.inclusive ? "greater than or equal to " : "greater than "}\${new Date(Number(r.minimum))}\` : s = "Invalid input";
      break;
    case _e.too_big:
      r.type === "array" ? s = \`Array must contain \${r.exact ? "exactly" : r.inclusive ? "at most" : "less than"} \${r.maximum} element(s)\` : r.type === "string" ? s = \`String must contain \${r.exact ? "exactly" : r.inclusive ? "at most" : "under"} \${r.maximum} character(s)\` : r.type === "number" ? s = \`Number must be \${r.exact ? "exactly" : r.inclusive ? "less than or equal to" : "less than"} \${r.maximum}\` : r.type === "bigint" ? s = \`BigInt must be \${r.exact ? "exactly" : r.inclusive ? "less than or equal to" : "less than"} \${r.maximum}\` : r.type === "date" ? s = \`Date must be \${r.exact ? "exactly" : r.inclusive ? "smaller than or equal to" : "smaller than"} \${new Date(Number(r.maximum))}\` : s = "Invalid input";
      break;
    case _e.custom:
      s = "Invalid input";
      break;
    case _e.invalid_intersection_types:
      s = "Intersection results could not be merged";
      break;
    case _e.not_multiple_of:
      s = \`Number must be a multiple of \${r.multipleOf}\`;
      break;
    case _e.not_finite:
      s = "Number must be finite";
      break;
    default:
      s = a.defaultError, jt.assertNever(r);
  }
  return { message: s };
};
let e_ = em;
function t_() {
  return e_;
}
const n_ = (r) => {
  const { data: a, path: s, errorMaps: u, issueData: d } = r, m = [...s, ...d.path || []], v = {
    ...d,
    path: m
  };
  if (d.message !== void 0)
    return {
      ...d,
      path: m,
      message: d.message
    };
  let y = "";
  const x = u.filter((A) => !!A).slice().reverse();
  for (const A of x)
    y = A(v, { data: a, defaultError: y }).message;
  return {
    ...d,
    path: m,
    message: y
  };
};
function ze(r, a) {
  const s = t_(), u = n_({
    issueData: a,
    data: r.data,
    path: r.path,
    errorMaps: [
      r.common.contextualErrorMap,
      // contextual error map is first priority
      r.schemaErrorMap,
      // then schema-bound map if available
      s,
      // then global override map
      s === em ? void 0 : em
      // then global default map
    ].filter((d) => !!d)
  });
  r.common.issues.push(u);
}
class Ti {
  constructor() {
    this.value = "valid";
  }
  dirty() {
    this.value === "valid" && (this.value = "dirty");
  }
  abort() {
    this.value !== "aborted" && (this.value = "aborted");
  }
  static mergeArray(a, s) {
    const u = [];
    for (const d of s) {
      if (d.status === "aborted")
        return ct;
      d.status === "dirty" && a.dirty(), u.push(d.value);
    }
    return { status: a.value, value: u };
  }
  static async mergeObjectAsync(a, s) {
    const u = [];
    for (const d of s) {
      const m = await d.key, v = await d.value;
      u.push({
        key: m,
        value: v
      });
    }
    return Ti.mergeObjectSync(a, u);
  }
  static mergeObjectSync(a, s) {
    const u = {};
    for (const d of s) {
      const { key: m, value: v } = d;
      if (m.status === "aborted" || v.status === "aborted")
        return ct;
      m.status === "dirty" && a.dirty(), v.status === "dirty" && a.dirty(), m.value !== "__proto__" && (typeof v.value < "u" || d.alwaysSet) && (u[m.value] = v.value);
    }
    return { status: a.value, value: u };
  }
}
const ct = Object.freeze({
  status: "aborted"
}), xo = (r) => ({ status: "dirty", value: r }), ba = (r) => ({ status: "valid", value: r }), Vg = (r) => r.status === "aborted", Kg = (r) => r.status === "dirty", uu = (r) => r.status === "valid", tf = (r) => typeof Promise < "u" && r instanceof Promise;
var We;
(function(r) {
  r.errToObj = (a) => typeof a == "string" ? { message: a } : a || {}, r.toString = (a) => typeof a == "string" ? a : a?.message;
})(We || (We = {}));
class ar {
  constructor(a, s, u, d) {
    this._cachedPath = [], this.parent = a, this.data = s, this._path = u, this._key = d;
  }
  get path() {
    return this._cachedPath.length || (Array.isArray(this._key) ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath;
  }
}
const Gg = (r, a) => {
  if (uu(a))
    return { success: !0, data: a.value };
  if (!r.common.issues.length)
    throw new Error("Validation failed but no issues detected.");
  return {
    success: !1,
    get error() {
      if (this._error)
        return this._error;
      const s = new zr(r.common.issues);
      return this._error = s, this._error;
    }
  };
};
function bt(r) {
  if (!r)
    return {};
  const { errorMap: a, invalid_type_error: s, required_error: u, description: d } = r;
  if (a && (s || u))
    throw new Error(\`Can't use "invalid_type_error" or "required_error" in conjunction with custom error map.\`);
  return a ? { errorMap: a, description: d } : { errorMap: (v, y) => {
    const { message: x } = r;
    return v.code === "invalid_enum_value" ? { message: x ?? y.defaultError } : typeof y.data > "u" ? { message: x ?? u ?? y.defaultError } : v.code !== "invalid_type" ? { message: y.defaultError } : { message: x ?? s ?? y.defaultError };
  }, description: d };
}
class It {
  get description() {
    return this._def.description;
  }
  _getType(a) {
    return _s(a.data);
  }
  _getOrReturnCtx(a, s) {
    return s || {
      common: a.parent.common,
      data: a.data,
      parsedType: _s(a.data),
      schemaErrorMap: this._def.errorMap,
      path: a.path,
      parent: a.parent
    };
  }
  _processInputParams(a) {
    return {
      status: new Ti(),
      ctx: {
        common: a.parent.common,
        data: a.data,
        parsedType: _s(a.data),
        schemaErrorMap: this._def.errorMap,
        path: a.path,
        parent: a.parent
      }
    };
  }
  _parseSync(a) {
    const s = this._parse(a);
    if (tf(s))
      throw new Error("Synchronous parse encountered promise.");
    return s;
  }
  _parseAsync(a) {
    const s = this._parse(a);
    return Promise.resolve(s);
  }
  parse(a, s) {
    const u = this.safeParse(a, s);
    if (u.success)
      return u.data;
    throw u.error;
  }
  safeParse(a, s) {
    const u = {
      common: {
        issues: [],
        async: s?.async ?? !1,
        contextualErrorMap: s?.errorMap
      },
      path: s?.path || [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data: a,
      parsedType: _s(a)
    }, d = this._parseSync({ data: a, path: u.path, parent: u });
    return Gg(u, d);
  }
  "~validate"(a) {
    const s = {
      common: {
        issues: [],
        async: !!this["~standard"].async
      },
      path: [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data: a,
      parsedType: _s(a)
    };
    if (!this["~standard"].async)
      try {
        const u = this._parseSync({ data: a, path: [], parent: s });
        return uu(u) ? {
          value: u.value
        } : {
          issues: s.common.issues
        };
      } catch (u) {
        u?.message?.toLowerCase()?.includes("encountered") && (this["~standard"].async = !0), s.common = {
          issues: [],
          async: !0
        };
      }
    return this._parseAsync({ data: a, path: [], parent: s }).then((u) => uu(u) ? {
      value: u.value
    } : {
      issues: s.common.issues
    });
  }
  async parseAsync(a, s) {
    const u = await this.safeParseAsync(a, s);
    if (u.success)
      return u.data;
    throw u.error;
  }
  async safeParseAsync(a, s) {
    const u = {
      common: {
        issues: [],
        contextualErrorMap: s?.errorMap,
        async: !0
      },
      path: s?.path || [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data: a,
      parsedType: _s(a)
    }, d = this._parse({ data: a, path: u.path, parent: u }), m = await (tf(d) ? d : Promise.resolve(d));
    return Gg(u, m);
  }
  refine(a, s) {
    const u = (d) => typeof s == "string" || typeof s > "u" ? { message: s } : typeof s == "function" ? s(d) : s;
    return this._refinement((d, m) => {
      const v = a(d), y = () => m.addIssue({
        code: _e.custom,
        ...u(d)
      });
      return typeof Promise < "u" && v instanceof Promise ? v.then((x) => x ? !0 : (y(), !1)) : v ? !0 : (y(), !1);
    });
  }
  refinement(a, s) {
    return this._refinement((u, d) => a(u) ? !0 : (d.addIssue(typeof s == "function" ? s(u, d) : s), !1));
  }
  _refinement(a) {
    return new sl({
      schema: this,
      typeName: ft.ZodEffects,
      effect: { type: "refinement", refinement: a }
    });
  }
  superRefine(a) {
    return this._refinement(a);
  }
  constructor(a) {
    this.spa = this.safeParseAsync, this._def = a, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine = this.refine.bind(this), this.refinement = this.refinement.bind(this), this.superRefine = this.superRefine.bind(this), this.optional = this.optional.bind(this), this.nullable = this.nullable.bind(this), this.nullish = this.nullish.bind(this), this.array = this.array.bind(this), this.promise = this.promise.bind(this), this.or = this.or.bind(this), this.and = this.and.bind(this), this.transform = this.transform.bind(this), this.brand = this.brand.bind(this), this.default = this.default.bind(this), this.catch = this.catch.bind(this), this.describe = this.describe.bind(this), this.pipe = this.pipe.bind(this), this.readonly = this.readonly.bind(this), this.isNullable = this.isNullable.bind(this), this.isOptional = this.isOptional.bind(this), this["~standard"] = {
      version: 1,
      vendor: "zod",
      validate: (s) => this["~validate"](s)
    };
  }
  optional() {
    return Nr.create(this, this._def);
  }
  nullable() {
    return ll.create(this, this._def);
  }
  nullish() {
    return this.nullable().optional();
  }
  array() {
    return ir.create(this);
  }
  promise() {
    return uf.create(this, this._def);
  }
  or(a) {
    return af.create([this, a], this._def);
  }
  and(a) {
    return rf.create(this, a, this._def);
  }
  transform(a) {
    return new sl({
      ...bt(this._def),
      schema: this,
      typeName: ft.ZodEffects,
      effect: { type: "transform", transform: a }
    });
  }
  default(a) {
    const s = typeof a == "function" ? a : () => a;
    return new of({
      ...bt(this._def),
      innerType: this,
      defaultValue: s,
      typeName: ft.ZodDefault
    });
  }
  brand() {
    return new Ly({
      typeName: ft.ZodBranded,
      type: this,
      ...bt(this._def)
    });
  }
  catch(a) {
    const s = typeof a == "function" ? a : () => a;
    return new cf({
      ...bt(this._def),
      innerType: this,
      catchValue: s,
      typeName: ft.ZodCatch
    });
  }
  describe(a) {
    const s = this.constructor;
    return new s({
      ...this._def,
      description: a
    });
  }
  pipe(a) {
    return vm.create(this, a);
  }
  readonly() {
    return ff.create(this);
  }
  isOptional() {
    return this.safeParse(void 0).success;
  }
  isNullable() {
    return this.safeParse(null).success;
  }
}
const i_ = /^c[^\\s-]{8,}$/i, a_ = /^[0-9a-z]+$/, r_ = /^[0-9A-HJKMNP-TV-Z]{26}$/i, s_ = /^[0-9a-fA-F]{8}\\b-[0-9a-fA-F]{4}\\b-[0-9a-fA-F]{4}\\b-[0-9a-fA-F]{4}\\b-[0-9a-fA-F]{12}$/i, l_ = /^[a-z0-9_-]{21}$/i, u_ = /^[A-Za-z0-9-_]+\\.[A-Za-z0-9-_]+\\.[A-Za-z0-9-_]*$/, o_ = /^[-+]?P(?!$)(?:(?:[-+]?\\d+Y)|(?:[-+]?\\d+[.,]\\d+Y$))?(?:(?:[-+]?\\d+M)|(?:[-+]?\\d+[.,]\\d+M$))?(?:(?:[-+]?\\d+W)|(?:[-+]?\\d+[.,]\\d+W$))?(?:(?:[-+]?\\d+D)|(?:[-+]?\\d+[.,]\\d+D$))?(?:T(?=[\\d+-])(?:(?:[-+]?\\d+H)|(?:[-+]?\\d+[.,]\\d+H$))?(?:(?:[-+]?\\d+M)|(?:[-+]?\\d+[.,]\\d+M$))?(?:[-+]?\\d+(?:[.,]\\d+)?S)?)??$/, c_ = /^(?!\\.)(?!.*\\.\\.)([A-Z0-9_'+\\-\\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\\-]*\\.)+[A-Z]{2,}$/i, f_ = "^(\\\\p{Extended_Pictographic}|\\\\p{Emoji_Component})+$";
let Bh;
const d_ = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/, h_ = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\/(3[0-2]|[12]?[0-9])$/, m_ = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/, p_ = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/, v_ = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/, g_ = /^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/, jy = "((\\\\d\\\\d[2468][048]|\\\\d\\\\d[13579][26]|\\\\d\\\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\\\d|30)|(02)-(0[1-9]|1\\\\d|2[0-8])))", y_ = new RegExp(\`^\${jy}$\`);
function By(r) {
  let a = "[0-5]\\\\d";
  r.precision ? a = \`\${a}\\\\.\\\\d{\${r.precision}}\` : r.precision == null && (a = \`\${a}(\\\\.\\\\d+)?\`);
  const s = r.precision ? "+" : "?";
  return \`([01]\\\\d|2[0-3]):[0-5]\\\\d(:\${a})\${s}\`;
}
function b_(r) {
  return new RegExp(\`^\${By(r)}$\`);
}
function __(r) {
  let a = \`\${jy}T\${By(r)}\`;
  const s = [];
  return s.push(r.local ? "Z?" : "Z"), r.offset && s.push("([+-]\\\\d{2}:?\\\\d{2})"), a = \`\${a}(\${s.join("|")})\`, new RegExp(\`^\${a}$\`);
}
function S_(r, a) {
  return !!((a === "v4" || !a) && d_.test(r) || (a === "v6" || !a) && m_.test(r));
}
function x_(r, a) {
  if (!u_.test(r))
    return !1;
  try {
    const [s] = r.split(".");
    if (!s)
      return !1;
    const u = s.replace(/-/g, "+").replace(/_/g, "/").padEnd(s.length + (4 - s.length % 4) % 4, "="), d = JSON.parse(atob(u));
    return !(typeof d != "object" || d === null || "typ" in d && d?.typ !== "JWT" || !d.alg || a && d.alg !== a);
  } catch {
    return !1;
  }
}
function T_(r, a) {
  return !!((a === "v4" || !a) && h_.test(r) || (a === "v6" || !a) && p_.test(r));
}
class Dr extends It {
  _parse(a) {
    if (this._def.coerce && (a.data = String(a.data)), this._getType(a) !== Ze.string) {
      const m = this._getOrReturnCtx(a);
      return ze(m, {
        code: _e.invalid_type,
        expected: Ze.string,
        received: m.parsedType
      }), ct;
    }
    const u = new Ti();
    let d;
    for (const m of this._def.checks)
      if (m.kind === "min")
        a.data.length < m.value && (d = this._getOrReturnCtx(a, d), ze(d, {
          code: _e.too_small,
          minimum: m.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: m.message
        }), u.dirty());
      else if (m.kind === "max")
        a.data.length > m.value && (d = this._getOrReturnCtx(a, d), ze(d, {
          code: _e.too_big,
          maximum: m.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: m.message
        }), u.dirty());
      else if (m.kind === "length") {
        const v = a.data.length > m.value, y = a.data.length < m.value;
        (v || y) && (d = this._getOrReturnCtx(a, d), v ? ze(d, {
          code: _e.too_big,
          maximum: m.value,
          type: "string",
          inclusive: !0,
          exact: !0,
          message: m.message
        }) : y && ze(d, {
          code: _e.too_small,
          minimum: m.value,
          type: "string",
          inclusive: !0,
          exact: !0,
          message: m.message
        }), u.dirty());
      } else if (m.kind === "email")
        c_.test(a.data) || (d = this._getOrReturnCtx(a, d), ze(d, {
          validation: "email",
          code: _e.invalid_string,
          message: m.message
        }), u.dirty());
      else if (m.kind === "emoji")
        Bh || (Bh = new RegExp(f_, "u")), Bh.test(a.data) || (d = this._getOrReturnCtx(a, d), ze(d, {
          validation: "emoji",
          code: _e.invalid_string,
          message: m.message
        }), u.dirty());
      else if (m.kind === "uuid")
        s_.test(a.data) || (d = this._getOrReturnCtx(a, d), ze(d, {
          validation: "uuid",
          code: _e.invalid_string,
          message: m.message
        }), u.dirty());
      else if (m.kind === "nanoid")
        l_.test(a.data) || (d = this._getOrReturnCtx(a, d), ze(d, {
          validation: "nanoid",
          code: _e.invalid_string,
          message: m.message
        }), u.dirty());
      else if (m.kind === "cuid")
        i_.test(a.data) || (d = this._getOrReturnCtx(a, d), ze(d, {
          validation: "cuid",
          code: _e.invalid_string,
          message: m.message
        }), u.dirty());
      else if (m.kind === "cuid2")
        a_.test(a.data) || (d = this._getOrReturnCtx(a, d), ze(d, {
          validation: "cuid2",
          code: _e.invalid_string,
          message: m.message
        }), u.dirty());
      else if (m.kind === "ulid")
        r_.test(a.data) || (d = this._getOrReturnCtx(a, d), ze(d, {
          validation: "ulid",
          code: _e.invalid_string,
          message: m.message
        }), u.dirty());
      else if (m.kind === "url")
        try {
          new URL(a.data);
        } catch {
          d = this._getOrReturnCtx(a, d), ze(d, {
            validation: "url",
            code: _e.invalid_string,
            message: m.message
          }), u.dirty();
        }
      else m.kind === "regex" ? (m.regex.lastIndex = 0, m.regex.test(a.data) || (d = this._getOrReturnCtx(a, d), ze(d, {
        validation: "regex",
        code: _e.invalid_string,
        message: m.message
      }), u.dirty())) : m.kind === "trim" ? a.data = a.data.trim() : m.kind === "includes" ? a.data.includes(m.value, m.position) || (d = this._getOrReturnCtx(a, d), ze(d, {
        code: _e.invalid_string,
        validation: { includes: m.value, position: m.position },
        message: m.message
      }), u.dirty()) : m.kind === "toLowerCase" ? a.data = a.data.toLowerCase() : m.kind === "toUpperCase" ? a.data = a.data.toUpperCase() : m.kind === "startsWith" ? a.data.startsWith(m.value) || (d = this._getOrReturnCtx(a, d), ze(d, {
        code: _e.invalid_string,
        validation: { startsWith: m.value },
        message: m.message
      }), u.dirty()) : m.kind === "endsWith" ? a.data.endsWith(m.value) || (d = this._getOrReturnCtx(a, d), ze(d, {
        code: _e.invalid_string,
        validation: { endsWith: m.value },
        message: m.message
      }), u.dirty()) : m.kind === "datetime" ? __(m).test(a.data) || (d = this._getOrReturnCtx(a, d), ze(d, {
        code: _e.invalid_string,
        validation: "datetime",
        message: m.message
      }), u.dirty()) : m.kind === "date" ? y_.test(a.data) || (d = this._getOrReturnCtx(a, d), ze(d, {
        code: _e.invalid_string,
        validation: "date",
        message: m.message
      }), u.dirty()) : m.kind === "time" ? b_(m).test(a.data) || (d = this._getOrReturnCtx(a, d), ze(d, {
        code: _e.invalid_string,
        validation: "time",
        message: m.message
      }), u.dirty()) : m.kind === "duration" ? o_.test(a.data) || (d = this._getOrReturnCtx(a, d), ze(d, {
        validation: "duration",
        code: _e.invalid_string,
        message: m.message
      }), u.dirty()) : m.kind === "ip" ? S_(a.data, m.version) || (d = this._getOrReturnCtx(a, d), ze(d, {
        validation: "ip",
        code: _e.invalid_string,
        message: m.message
      }), u.dirty()) : m.kind === "jwt" ? x_(a.data, m.alg) || (d = this._getOrReturnCtx(a, d), ze(d, {
        validation: "jwt",
        code: _e.invalid_string,
        message: m.message
      }), u.dirty()) : m.kind === "cidr" ? T_(a.data, m.version) || (d = this._getOrReturnCtx(a, d), ze(d, {
        validation: "cidr",
        code: _e.invalid_string,
        message: m.message
      }), u.dirty()) : m.kind === "base64" ? v_.test(a.data) || (d = this._getOrReturnCtx(a, d), ze(d, {
        validation: "base64",
        code: _e.invalid_string,
        message: m.message
      }), u.dirty()) : m.kind === "base64url" ? g_.test(a.data) || (d = this._getOrReturnCtx(a, d), ze(d, {
        validation: "base64url",
        code: _e.invalid_string,
        message: m.message
      }), u.dirty()) : jt.assertNever(m);
    return { status: u.value, value: a.data };
  }
  _regex(a, s, u) {
    return this.refinement((d) => a.test(d), {
      validation: s,
      code: _e.invalid_string,
      ...We.errToObj(u)
    });
  }
  _addCheck(a) {
    return new Dr({
      ...this._def,
      checks: [...this._def.checks, a]
    });
  }
  email(a) {
    return this._addCheck({ kind: "email", ...We.errToObj(a) });
  }
  url(a) {
    return this._addCheck({ kind: "url", ...We.errToObj(a) });
  }
  emoji(a) {
    return this._addCheck({ kind: "emoji", ...We.errToObj(a) });
  }
  uuid(a) {
    return this._addCheck({ kind: "uuid", ...We.errToObj(a) });
  }
  nanoid(a) {
    return this._addCheck({ kind: "nanoid", ...We.errToObj(a) });
  }
  cuid(a) {
    return this._addCheck({ kind: "cuid", ...We.errToObj(a) });
  }
  cuid2(a) {
    return this._addCheck({ kind: "cuid2", ...We.errToObj(a) });
  }
  ulid(a) {
    return this._addCheck({ kind: "ulid", ...We.errToObj(a) });
  }
  base64(a) {
    return this._addCheck({ kind: "base64", ...We.errToObj(a) });
  }
  base64url(a) {
    return this._addCheck({
      kind: "base64url",
      ...We.errToObj(a)
    });
  }
  jwt(a) {
    return this._addCheck({ kind: "jwt", ...We.errToObj(a) });
  }
  ip(a) {
    return this._addCheck({ kind: "ip", ...We.errToObj(a) });
  }
  cidr(a) {
    return this._addCheck({ kind: "cidr", ...We.errToObj(a) });
  }
  datetime(a) {
    return typeof a == "string" ? this._addCheck({
      kind: "datetime",
      precision: null,
      offset: !1,
      local: !1,
      message: a
    }) : this._addCheck({
      kind: "datetime",
      precision: typeof a?.precision > "u" ? null : a?.precision,
      offset: a?.offset ?? !1,
      local: a?.local ?? !1,
      ...We.errToObj(a?.message)
    });
  }
  date(a) {
    return this._addCheck({ kind: "date", message: a });
  }
  time(a) {
    return typeof a == "string" ? this._addCheck({
      kind: "time",
      precision: null,
      message: a
    }) : this._addCheck({
      kind: "time",
      precision: typeof a?.precision > "u" ? null : a?.precision,
      ...We.errToObj(a?.message)
    });
  }
  duration(a) {
    return this._addCheck({ kind: "duration", ...We.errToObj(a) });
  }
  regex(a, s) {
    return this._addCheck({
      kind: "regex",
      regex: a,
      ...We.errToObj(s)
    });
  }
  includes(a, s) {
    return this._addCheck({
      kind: "includes",
      value: a,
      position: s?.position,
      ...We.errToObj(s?.message)
    });
  }
  startsWith(a, s) {
    return this._addCheck({
      kind: "startsWith",
      value: a,
      ...We.errToObj(s)
    });
  }
  endsWith(a, s) {
    return this._addCheck({
      kind: "endsWith",
      value: a,
      ...We.errToObj(s)
    });
  }
  min(a, s) {
    return this._addCheck({
      kind: "min",
      value: a,
      ...We.errToObj(s)
    });
  }
  max(a, s) {
    return this._addCheck({
      kind: "max",
      value: a,
      ...We.errToObj(s)
    });
  }
  length(a, s) {
    return this._addCheck({
      kind: "length",
      value: a,
      ...We.errToObj(s)
    });
  }
  /**
   * Equivalent to \`.min(1)\`
   */
  nonempty(a) {
    return this.min(1, We.errToObj(a));
  }
  trim() {
    return new Dr({
      ...this._def,
      checks: [...this._def.checks, { kind: "trim" }]
    });
  }
  toLowerCase() {
    return new Dr({
      ...this._def,
      checks: [...this._def.checks, { kind: "toLowerCase" }]
    });
  }
  toUpperCase() {
    return new Dr({
      ...this._def,
      checks: [...this._def.checks, { kind: "toUpperCase" }]
    });
  }
  get isDatetime() {
    return !!this._def.checks.find((a) => a.kind === "datetime");
  }
  get isDate() {
    return !!this._def.checks.find((a) => a.kind === "date");
  }
  get isTime() {
    return !!this._def.checks.find((a) => a.kind === "time");
  }
  get isDuration() {
    return !!this._def.checks.find((a) => a.kind === "duration");
  }
  get isEmail() {
    return !!this._def.checks.find((a) => a.kind === "email");
  }
  get isURL() {
    return !!this._def.checks.find((a) => a.kind === "url");
  }
  get isEmoji() {
    return !!this._def.checks.find((a) => a.kind === "emoji");
  }
  get isUUID() {
    return !!this._def.checks.find((a) => a.kind === "uuid");
  }
  get isNANOID() {
    return !!this._def.checks.find((a) => a.kind === "nanoid");
  }
  get isCUID() {
    return !!this._def.checks.find((a) => a.kind === "cuid");
  }
  get isCUID2() {
    return !!this._def.checks.find((a) => a.kind === "cuid2");
  }
  get isULID() {
    return !!this._def.checks.find((a) => a.kind === "ulid");
  }
  get isIP() {
    return !!this._def.checks.find((a) => a.kind === "ip");
  }
  get isCIDR() {
    return !!this._def.checks.find((a) => a.kind === "cidr");
  }
  get isBase64() {
    return !!this._def.checks.find((a) => a.kind === "base64");
  }
  get isBase64url() {
    return !!this._def.checks.find((a) => a.kind === "base64url");
  }
  get minLength() {
    let a = null;
    for (const s of this._def.checks)
      s.kind === "min" && (a === null || s.value > a) && (a = s.value);
    return a;
  }
  get maxLength() {
    let a = null;
    for (const s of this._def.checks)
      s.kind === "max" && (a === null || s.value < a) && (a = s.value);
    return a;
  }
}
Dr.create = (r) => new Dr({
  checks: [],
  typeName: ft.ZodString,
  coerce: r?.coerce ?? !1,
  ...bt(r)
});
function A_(r, a) {
  const s = (r.toString().split(".")[1] || "").length, u = (a.toString().split(".")[1] || "").length, d = s > u ? s : u, m = Number.parseInt(r.toFixed(d).replace(".", "")), v = Number.parseInt(a.toFixed(d).replace(".", ""));
  return m % v / 10 ** d;
}
class ou extends It {
  constructor() {
    super(...arguments), this.min = this.gte, this.max = this.lte, this.step = this.multipleOf;
  }
  _parse(a) {
    if (this._def.coerce && (a.data = Number(a.data)), this._getType(a) !== Ze.number) {
      const m = this._getOrReturnCtx(a);
      return ze(m, {
        code: _e.invalid_type,
        expected: Ze.number,
        received: m.parsedType
      }), ct;
    }
    let u;
    const d = new Ti();
    for (const m of this._def.checks)
      m.kind === "int" ? jt.isInteger(a.data) || (u = this._getOrReturnCtx(a, u), ze(u, {
        code: _e.invalid_type,
        expected: "integer",
        received: "float",
        message: m.message
      }), d.dirty()) : m.kind === "min" ? (m.inclusive ? a.data < m.value : a.data <= m.value) && (u = this._getOrReturnCtx(a, u), ze(u, {
        code: _e.too_small,
        minimum: m.value,
        type: "number",
        inclusive: m.inclusive,
        exact: !1,
        message: m.message
      }), d.dirty()) : m.kind === "max" ? (m.inclusive ? a.data > m.value : a.data >= m.value) && (u = this._getOrReturnCtx(a, u), ze(u, {
        code: _e.too_big,
        maximum: m.value,
        type: "number",
        inclusive: m.inclusive,
        exact: !1,
        message: m.message
      }), d.dirty()) : m.kind === "multipleOf" ? A_(a.data, m.value) !== 0 && (u = this._getOrReturnCtx(a, u), ze(u, {
        code: _e.not_multiple_of,
        multipleOf: m.value,
        message: m.message
      }), d.dirty()) : m.kind === "finite" ? Number.isFinite(a.data) || (u = this._getOrReturnCtx(a, u), ze(u, {
        code: _e.not_finite,
        message: m.message
      }), d.dirty()) : jt.assertNever(m);
    return { status: d.value, value: a.data };
  }
  gte(a, s) {
    return this.setLimit("min", a, !0, We.toString(s));
  }
  gt(a, s) {
    return this.setLimit("min", a, !1, We.toString(s));
  }
  lte(a, s) {
    return this.setLimit("max", a, !0, We.toString(s));
  }
  lt(a, s) {
    return this.setLimit("max", a, !1, We.toString(s));
  }
  setLimit(a, s, u, d) {
    return new ou({
      ...this._def,
      checks: [
        ...this._def.checks,
        {
          kind: a,
          value: s,
          inclusive: u,
          message: We.toString(d)
        }
      ]
    });
  }
  _addCheck(a) {
    return new ou({
      ...this._def,
      checks: [...this._def.checks, a]
    });
  }
  int(a) {
    return this._addCheck({
      kind: "int",
      message: We.toString(a)
    });
  }
  positive(a) {
    return this._addCheck({
      kind: "min",
      value: 0,
      inclusive: !1,
      message: We.toString(a)
    });
  }
  negative(a) {
    return this._addCheck({
      kind: "max",
      value: 0,
      inclusive: !1,
      message: We.toString(a)
    });
  }
  nonpositive(a) {
    return this._addCheck({
      kind: "max",
      value: 0,
      inclusive: !0,
      message: We.toString(a)
    });
  }
  nonnegative(a) {
    return this._addCheck({
      kind: "min",
      value: 0,
      inclusive: !0,
      message: We.toString(a)
    });
  }
  multipleOf(a, s) {
    return this._addCheck({
      kind: "multipleOf",
      value: a,
      message: We.toString(s)
    });
  }
  finite(a) {
    return this._addCheck({
      kind: "finite",
      message: We.toString(a)
    });
  }
  safe(a) {
    return this._addCheck({
      kind: "min",
      inclusive: !0,
      value: Number.MIN_SAFE_INTEGER,
      message: We.toString(a)
    })._addCheck({
      kind: "max",
      inclusive: !0,
      value: Number.MAX_SAFE_INTEGER,
      message: We.toString(a)
    });
  }
  get minValue() {
    let a = null;
    for (const s of this._def.checks)
      s.kind === "min" && (a === null || s.value > a) && (a = s.value);
    return a;
  }
  get maxValue() {
    let a = null;
    for (const s of this._def.checks)
      s.kind === "max" && (a === null || s.value < a) && (a = s.value);
    return a;
  }
  get isInt() {
    return !!this._def.checks.find((a) => a.kind === "int" || a.kind === "multipleOf" && jt.isInteger(a.value));
  }
  get isFinite() {
    let a = null, s = null;
    for (const u of this._def.checks) {
      if (u.kind === "finite" || u.kind === "int" || u.kind === "multipleOf")
        return !0;
      u.kind === "min" ? (s === null || u.value > s) && (s = u.value) : u.kind === "max" && (a === null || u.value < a) && (a = u.value);
    }
    return Number.isFinite(s) && Number.isFinite(a);
  }
}
ou.create = (r) => new ou({
  checks: [],
  typeName: ft.ZodNumber,
  coerce: r?.coerce || !1,
  ...bt(r)
});
class Mo extends It {
  constructor() {
    super(...arguments), this.min = this.gte, this.max = this.lte;
  }
  _parse(a) {
    if (this._def.coerce)
      try {
        a.data = BigInt(a.data);
      } catch {
        return this._getInvalidInput(a);
      }
    if (this._getType(a) !== Ze.bigint)
      return this._getInvalidInput(a);
    let u;
    const d = new Ti();
    for (const m of this._def.checks)
      m.kind === "min" ? (m.inclusive ? a.data < m.value : a.data <= m.value) && (u = this._getOrReturnCtx(a, u), ze(u, {
        code: _e.too_small,
        type: "bigint",
        minimum: m.value,
        inclusive: m.inclusive,
        message: m.message
      }), d.dirty()) : m.kind === "max" ? (m.inclusive ? a.data > m.value : a.data >= m.value) && (u = this._getOrReturnCtx(a, u), ze(u, {
        code: _e.too_big,
        type: "bigint",
        maximum: m.value,
        inclusive: m.inclusive,
        message: m.message
      }), d.dirty()) : m.kind === "multipleOf" ? a.data % m.value !== BigInt(0) && (u = this._getOrReturnCtx(a, u), ze(u, {
        code: _e.not_multiple_of,
        multipleOf: m.value,
        message: m.message
      }), d.dirty()) : jt.assertNever(m);
    return { status: d.value, value: a.data };
  }
  _getInvalidInput(a) {
    const s = this._getOrReturnCtx(a);
    return ze(s, {
      code: _e.invalid_type,
      expected: Ze.bigint,
      received: s.parsedType
    }), ct;
  }
  gte(a, s) {
    return this.setLimit("min", a, !0, We.toString(s));
  }
  gt(a, s) {
    return this.setLimit("min", a, !1, We.toString(s));
  }
  lte(a, s) {
    return this.setLimit("max", a, !0, We.toString(s));
  }
  lt(a, s) {
    return this.setLimit("max", a, !1, We.toString(s));
  }
  setLimit(a, s, u, d) {
    return new Mo({
      ...this._def,
      checks: [
        ...this._def.checks,
        {
          kind: a,
          value: s,
          inclusive: u,
          message: We.toString(d)
        }
      ]
    });
  }
  _addCheck(a) {
    return new Mo({
      ...this._def,
      checks: [...this._def.checks, a]
    });
  }
  positive(a) {
    return this._addCheck({
      kind: "min",
      value: BigInt(0),
      inclusive: !1,
      message: We.toString(a)
    });
  }
  negative(a) {
    return this._addCheck({
      kind: "max",
      value: BigInt(0),
      inclusive: !1,
      message: We.toString(a)
    });
  }
  nonpositive(a) {
    return this._addCheck({
      kind: "max",
      value: BigInt(0),
      inclusive: !0,
      message: We.toString(a)
    });
  }
  nonnegative(a) {
    return this._addCheck({
      kind: "min",
      value: BigInt(0),
      inclusive: !0,
      message: We.toString(a)
    });
  }
  multipleOf(a, s) {
    return this._addCheck({
      kind: "multipleOf",
      value: a,
      message: We.toString(s)
    });
  }
  get minValue() {
    let a = null;
    for (const s of this._def.checks)
      s.kind === "min" && (a === null || s.value > a) && (a = s.value);
    return a;
  }
  get maxValue() {
    let a = null;
    for (const s of this._def.checks)
      s.kind === "max" && (a === null || s.value < a) && (a = s.value);
    return a;
  }
}
Mo.create = (r) => new Mo({
  checks: [],
  typeName: ft.ZodBigInt,
  coerce: r?.coerce ?? !1,
  ...bt(r)
});
class tm extends It {
  _parse(a) {
    if (this._def.coerce && (a.data = !!a.data), this._getType(a) !== Ze.boolean) {
      const u = this._getOrReturnCtx(a);
      return ze(u, {
        code: _e.invalid_type,
        expected: Ze.boolean,
        received: u.parsedType
      }), ct;
    }
    return ba(a.data);
  }
}
tm.create = (r) => new tm({
  typeName: ft.ZodBoolean,
  coerce: r?.coerce || !1,
  ...bt(r)
});
class nf extends It {
  _parse(a) {
    if (this._def.coerce && (a.data = new Date(a.data)), this._getType(a) !== Ze.date) {
      const m = this._getOrReturnCtx(a);
      return ze(m, {
        code: _e.invalid_type,
        expected: Ze.date,
        received: m.parsedType
      }), ct;
    }
    if (Number.isNaN(a.data.getTime())) {
      const m = this._getOrReturnCtx(a);
      return ze(m, {
        code: _e.invalid_date
      }), ct;
    }
    const u = new Ti();
    let d;
    for (const m of this._def.checks)
      m.kind === "min" ? a.data.getTime() < m.value && (d = this._getOrReturnCtx(a, d), ze(d, {
        code: _e.too_small,
        message: m.message,
        inclusive: !0,
        exact: !1,
        minimum: m.value,
        type: "date"
      }), u.dirty()) : m.kind === "max" ? a.data.getTime() > m.value && (d = this._getOrReturnCtx(a, d), ze(d, {
        code: _e.too_big,
        message: m.message,
        inclusive: !0,
        exact: !1,
        maximum: m.value,
        type: "date"
      }), u.dirty()) : jt.assertNever(m);
    return {
      status: u.value,
      value: new Date(a.data.getTime())
    };
  }
  _addCheck(a) {
    return new nf({
      ...this._def,
      checks: [...this._def.checks, a]
    });
  }
  min(a, s) {
    return this._addCheck({
      kind: "min",
      value: a.getTime(),
      message: We.toString(s)
    });
  }
  max(a, s) {
    return this._addCheck({
      kind: "max",
      value: a.getTime(),
      message: We.toString(s)
    });
  }
  get minDate() {
    let a = null;
    for (const s of this._def.checks)
      s.kind === "min" && (a === null || s.value > a) && (a = s.value);
    return a != null ? new Date(a) : null;
  }
  get maxDate() {
    let a = null;
    for (const s of this._def.checks)
      s.kind === "max" && (a === null || s.value < a) && (a = s.value);
    return a != null ? new Date(a) : null;
  }
}
nf.create = (r) => new nf({
  checks: [],
  coerce: r?.coerce || !1,
  typeName: ft.ZodDate,
  ...bt(r)
});
class Xg extends It {
  _parse(a) {
    if (this._getType(a) !== Ze.symbol) {
      const u = this._getOrReturnCtx(a);
      return ze(u, {
        code: _e.invalid_type,
        expected: Ze.symbol,
        received: u.parsedType
      }), ct;
    }
    return ba(a.data);
  }
}
Xg.create = (r) => new Xg({
  typeName: ft.ZodSymbol,
  ...bt(r)
});
class nm extends It {
  _parse(a) {
    if (this._getType(a) !== Ze.undefined) {
      const u = this._getOrReturnCtx(a);
      return ze(u, {
        code: _e.invalid_type,
        expected: Ze.undefined,
        received: u.parsedType
      }), ct;
    }
    return ba(a.data);
  }
}
nm.create = (r) => new nm({
  typeName: ft.ZodUndefined,
  ...bt(r)
});
class im extends It {
  _parse(a) {
    if (this._getType(a) !== Ze.null) {
      const u = this._getOrReturnCtx(a);
      return ze(u, {
        code: _e.invalid_type,
        expected: Ze.null,
        received: u.parsedType
      }), ct;
    }
    return ba(a.data);
  }
}
im.create = (r) => new im({
  typeName: ft.ZodNull,
  ...bt(r)
});
class Zg extends It {
  constructor() {
    super(...arguments), this._any = !0;
  }
  _parse(a) {
    return ba(a.data);
  }
}
Zg.create = (r) => new Zg({
  typeName: ft.ZodAny,
  ...bt(r)
});
class Qg extends It {
  constructor() {
    super(...arguments), this._unknown = !0;
  }
  _parse(a) {
    return ba(a.data);
  }
}
Qg.create = (r) => new Qg({
  typeName: ft.ZodUnknown,
  ...bt(r)
});
class xs extends It {
  _parse(a) {
    const s = this._getOrReturnCtx(a);
    return ze(s, {
      code: _e.invalid_type,
      expected: Ze.never,
      received: s.parsedType
    }), ct;
  }
}
xs.create = (r) => new xs({
  typeName: ft.ZodNever,
  ...bt(r)
});
class $g extends It {
  _parse(a) {
    if (this._getType(a) !== Ze.undefined) {
      const u = this._getOrReturnCtx(a);
      return ze(u, {
        code: _e.invalid_type,
        expected: Ze.void,
        received: u.parsedType
      }), ct;
    }
    return ba(a.data);
  }
}
$g.create = (r) => new $g({
  typeName: ft.ZodVoid,
  ...bt(r)
});
class ir extends It {
  _parse(a) {
    const { ctx: s, status: u } = this._processInputParams(a), d = this._def;
    if (s.parsedType !== Ze.array)
      return ze(s, {
        code: _e.invalid_type,
        expected: Ze.array,
        received: s.parsedType
      }), ct;
    if (d.exactLength !== null) {
      const v = s.data.length > d.exactLength.value, y = s.data.length < d.exactLength.value;
      (v || y) && (ze(s, {
        code: v ? _e.too_big : _e.too_small,
        minimum: y ? d.exactLength.value : void 0,
        maximum: v ? d.exactLength.value : void 0,
        type: "array",
        inclusive: !0,
        exact: !0,
        message: d.exactLength.message
      }), u.dirty());
    }
    if (d.minLength !== null && s.data.length < d.minLength.value && (ze(s, {
      code: _e.too_small,
      minimum: d.minLength.value,
      type: "array",
      inclusive: !0,
      exact: !1,
      message: d.minLength.message
    }), u.dirty()), d.maxLength !== null && s.data.length > d.maxLength.value && (ze(s, {
      code: _e.too_big,
      maximum: d.maxLength.value,
      type: "array",
      inclusive: !0,
      exact: !1,
      message: d.maxLength.message
    }), u.dirty()), s.common.async)
      return Promise.all([...s.data].map((v, y) => d.type._parseAsync(new ar(s, v, s.path, y)))).then((v) => Ti.mergeArray(u, v));
    const m = [...s.data].map((v, y) => d.type._parseSync(new ar(s, v, s.path, y)));
    return Ti.mergeArray(u, m);
  }
  get element() {
    return this._def.type;
  }
  min(a, s) {
    return new ir({
      ...this._def,
      minLength: { value: a, message: We.toString(s) }
    });
  }
  max(a, s) {
    return new ir({
      ...this._def,
      maxLength: { value: a, message: We.toString(s) }
    });
  }
  length(a, s) {
    return new ir({
      ...this._def,
      exactLength: { value: a, message: We.toString(s) }
    });
  }
  nonempty(a) {
    return this.min(1, a);
  }
}
ir.create = (r, a) => new ir({
  type: r,
  minLength: null,
  maxLength: null,
  exactLength: null,
  typeName: ft.ZodArray,
  ...bt(a)
});
function au(r) {
  if (r instanceof Dn) {
    const a = {};
    for (const s in r.shape) {
      const u = r.shape[s];
      a[s] = Nr.create(au(u));
    }
    return new Dn({
      ...r._def,
      shape: () => a
    });
  } else return r instanceof ir ? new ir({
    ...r._def,
    type: au(r.element)
  }) : r instanceof Nr ? Nr.create(au(r.unwrap())) : r instanceof ll ? ll.create(au(r.unwrap())) : r instanceof al ? al.create(r.items.map((a) => au(a))) : r;
}
class Dn extends It {
  constructor() {
    super(...arguments), this._cached = null, this.nonstrict = this.passthrough, this.augment = this.extend;
  }
  _getCached() {
    if (this._cached !== null)
      return this._cached;
    const a = this._def.shape(), s = jt.objectKeys(a);
    return this._cached = { shape: a, keys: s }, this._cached;
  }
  _parse(a) {
    if (this._getType(a) !== Ze.object) {
      const A = this._getOrReturnCtx(a);
      return ze(A, {
        code: _e.invalid_type,
        expected: Ze.object,
        received: A.parsedType
      }), ct;
    }
    const { status: u, ctx: d } = this._processInputParams(a), { shape: m, keys: v } = this._getCached(), y = [];
    if (!(this._def.catchall instanceof xs && this._def.unknownKeys === "strip"))
      for (const A in d.data)
        v.includes(A) || y.push(A);
    const x = [];
    for (const A of v) {
      const I = m[A], _ = d.data[A];
      x.push({
        key: { status: "valid", value: A },
        value: I._parse(new ar(d, _, d.path, A)),
        alwaysSet: A in d.data
      });
    }
    if (this._def.catchall instanceof xs) {
      const A = this._def.unknownKeys;
      if (A === "passthrough")
        for (const I of y)
          x.push({
            key: { status: "valid", value: I },
            value: { status: "valid", value: d.data[I] }
          });
      else if (A === "strict")
        y.length > 0 && (ze(d, {
          code: _e.unrecognized_keys,
          keys: y
        }), u.dirty());
      else if (A !== "strip") throw new Error("Internal ZodObject error: invalid unknownKeys value.");
    } else {
      const A = this._def.catchall;
      for (const I of y) {
        const _ = d.data[I];
        x.push({
          key: { status: "valid", value: I },
          value: A._parse(
            new ar(d, _, d.path, I)
            //, ctx.child(key), value, getParsedType(value)
          ),
          alwaysSet: I in d.data
        });
      }
    }
    return d.common.async ? Promise.resolve().then(async () => {
      const A = [];
      for (const I of x) {
        const _ = await I.key, C = await I.value;
        A.push({
          key: _,
          value: C,
          alwaysSet: I.alwaysSet
        });
      }
      return A;
    }).then((A) => Ti.mergeObjectSync(u, A)) : Ti.mergeObjectSync(u, x);
  }
  get shape() {
    return this._def.shape();
  }
  strict(a) {
    return We.errToObj, new Dn({
      ...this._def,
      unknownKeys: "strict",
      ...a !== void 0 ? {
        errorMap: (s, u) => {
          const d = this._def.errorMap?.(s, u).message ?? u.defaultError;
          return s.code === "unrecognized_keys" ? {
            message: We.errToObj(a).message ?? d
          } : {
            message: d
          };
        }
      } : {}
    });
  }
  strip() {
    return new Dn({
      ...this._def,
      unknownKeys: "strip"
    });
  }
  passthrough() {
    return new Dn({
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
  extend(a) {
    return new Dn({
      ...this._def,
      shape: () => ({
        ...this._def.shape(),
        ...a
      })
    });
  }
  /**
   * Prior to zod@1.0.12 there was a bug in the
   * inferred type of merged objects. Please
   * upgrade if you are experiencing issues.
   */
  merge(a) {
    return new Dn({
      unknownKeys: a._def.unknownKeys,
      catchall: a._def.catchall,
      shape: () => ({
        ...this._def.shape(),
        ...a._def.shape()
      }),
      typeName: ft.ZodObject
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
  setKey(a, s) {
    return this.augment({ [a]: s });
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
  catchall(a) {
    return new Dn({
      ...this._def,
      catchall: a
    });
  }
  pick(a) {
    const s = {};
    for (const u of jt.objectKeys(a))
      a[u] && this.shape[u] && (s[u] = this.shape[u]);
    return new Dn({
      ...this._def,
      shape: () => s
    });
  }
  omit(a) {
    const s = {};
    for (const u of jt.objectKeys(this.shape))
      a[u] || (s[u] = this.shape[u]);
    return new Dn({
      ...this._def,
      shape: () => s
    });
  }
  /**
   * @deprecated
   */
  deepPartial() {
    return au(this);
  }
  partial(a) {
    const s = {};
    for (const u of jt.objectKeys(this.shape)) {
      const d = this.shape[u];
      a && !a[u] ? s[u] = d : s[u] = d.optional();
    }
    return new Dn({
      ...this._def,
      shape: () => s
    });
  }
  required(a) {
    const s = {};
    for (const u of jt.objectKeys(this.shape))
      if (a && !a[u])
        s[u] = this.shape[u];
      else {
        let m = this.shape[u];
        for (; m instanceof Nr; )
          m = m._def.innerType;
        s[u] = m;
      }
    return new Dn({
      ...this._def,
      shape: () => s
    });
  }
  keyof() {
    return Uy(jt.objectKeys(this.shape));
  }
}
Dn.create = (r, a) => new Dn({
  shape: () => r,
  unknownKeys: "strip",
  catchall: xs.create(),
  typeName: ft.ZodObject,
  ...bt(a)
});
Dn.strictCreate = (r, a) => new Dn({
  shape: () => r,
  unknownKeys: "strict",
  catchall: xs.create(),
  typeName: ft.ZodObject,
  ...bt(a)
});
Dn.lazycreate = (r, a) => new Dn({
  shape: r,
  unknownKeys: "strip",
  catchall: xs.create(),
  typeName: ft.ZodObject,
  ...bt(a)
});
class af extends It {
  _parse(a) {
    const { ctx: s } = this._processInputParams(a), u = this._def.options;
    function d(m) {
      for (const y of m)
        if (y.result.status === "valid")
          return y.result;
      for (const y of m)
        if (y.result.status === "dirty")
          return s.common.issues.push(...y.ctx.common.issues), y.result;
      const v = m.map((y) => new zr(y.ctx.common.issues));
      return ze(s, {
        code: _e.invalid_union,
        unionErrors: v
      }), ct;
    }
    if (s.common.async)
      return Promise.all(u.map(async (m) => {
        const v = {
          ...s,
          common: {
            ...s.common,
            issues: []
          },
          parent: null
        };
        return {
          result: await m._parseAsync({
            data: s.data,
            path: s.path,
            parent: v
          }),
          ctx: v
        };
      })).then(d);
    {
      let m;
      const v = [];
      for (const x of u) {
        const A = {
          ...s,
          common: {
            ...s.common,
            issues: []
          },
          parent: null
        }, I = x._parseSync({
          data: s.data,
          path: s.path,
          parent: A
        });
        if (I.status === "valid")
          return I;
        I.status === "dirty" && !m && (m = { result: I, ctx: A }), A.common.issues.length && v.push(A.common.issues);
      }
      if (m)
        return s.common.issues.push(...m.ctx.common.issues), m.result;
      const y = v.map((x) => new zr(x));
      return ze(s, {
        code: _e.invalid_union,
        unionErrors: y
      }), ct;
    }
  }
  get options() {
    return this._def.options;
  }
}
af.create = (r, a) => new af({
  options: r,
  typeName: ft.ZodUnion,
  ...bt(a)
});
const Cr = (r) => r instanceof rm ? Cr(r.schema) : r instanceof sl ? Cr(r.innerType()) : r instanceof lf ? [r.value] : r instanceof rl ? r.options : r instanceof sm ? jt.objectValues(r.enum) : r instanceof of ? Cr(r._def.innerType) : r instanceof nm ? [void 0] : r instanceof im ? [null] : r instanceof Nr ? [void 0, ...Cr(r.unwrap())] : r instanceof ll ? [null, ...Cr(r.unwrap())] : r instanceof Ly || r instanceof ff ? Cr(r.unwrap()) : r instanceof cf ? Cr(r._def.innerType) : [];
class pm extends It {
  _parse(a) {
    const { ctx: s } = this._processInputParams(a);
    if (s.parsedType !== Ze.object)
      return ze(s, {
        code: _e.invalid_type,
        expected: Ze.object,
        received: s.parsedType
      }), ct;
    const u = this.discriminator, d = s.data[u], m = this.optionsMap.get(d);
    return m ? s.common.async ? m._parseAsync({
      data: s.data,
      path: s.path,
      parent: s
    }) : m._parseSync({
      data: s.data,
      path: s.path,
      parent: s
    }) : (ze(s, {
      code: _e.invalid_union_discriminator,
      options: Array.from(this.optionsMap.keys()),
      path: [u]
    }), ct);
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
  static create(a, s, u) {
    const d = /* @__PURE__ */ new Map();
    for (const m of s) {
      const v = Cr(m.shape[a]);
      if (!v.length)
        throw new Error(\`A discriminator value for key \\\`\${a}\\\` could not be extracted from all schema options\`);
      for (const y of v) {
        if (d.has(y))
          throw new Error(\`Discriminator property \${String(a)} has duplicate value \${String(y)}\`);
        d.set(y, m);
      }
    }
    return new pm({
      typeName: ft.ZodDiscriminatedUnion,
      discriminator: a,
      options: s,
      optionsMap: d,
      ...bt(u)
    });
  }
}
function am(r, a) {
  const s = _s(r), u = _s(a);
  if (r === a)
    return { valid: !0, data: r };
  if (s === Ze.object && u === Ze.object) {
    const d = jt.objectKeys(a), m = jt.objectKeys(r).filter((y) => d.indexOf(y) !== -1), v = { ...r, ...a };
    for (const y of m) {
      const x = am(r[y], a[y]);
      if (!x.valid)
        return { valid: !1 };
      v[y] = x.data;
    }
    return { valid: !0, data: v };
  } else if (s === Ze.array && u === Ze.array) {
    if (r.length !== a.length)
      return { valid: !1 };
    const d = [];
    for (let m = 0; m < r.length; m++) {
      const v = r[m], y = a[m], x = am(v, y);
      if (!x.valid)
        return { valid: !1 };
      d.push(x.data);
    }
    return { valid: !0, data: d };
  } else return s === Ze.date && u === Ze.date && +r == +a ? { valid: !0, data: r } : { valid: !1 };
}
class rf extends It {
  _parse(a) {
    const { status: s, ctx: u } = this._processInputParams(a), d = (m, v) => {
      if (Vg(m) || Vg(v))
        return ct;
      const y = am(m.value, v.value);
      return y.valid ? ((Kg(m) || Kg(v)) && s.dirty(), { status: s.value, value: y.data }) : (ze(u, {
        code: _e.invalid_intersection_types
      }), ct);
    };
    return u.common.async ? Promise.all([
      this._def.left._parseAsync({
        data: u.data,
        path: u.path,
        parent: u
      }),
      this._def.right._parseAsync({
        data: u.data,
        path: u.path,
        parent: u
      })
    ]).then(([m, v]) => d(m, v)) : d(this._def.left._parseSync({
      data: u.data,
      path: u.path,
      parent: u
    }), this._def.right._parseSync({
      data: u.data,
      path: u.path,
      parent: u
    }));
  }
}
rf.create = (r, a, s) => new rf({
  left: r,
  right: a,
  typeName: ft.ZodIntersection,
  ...bt(s)
});
class al extends It {
  _parse(a) {
    const { status: s, ctx: u } = this._processInputParams(a);
    if (u.parsedType !== Ze.array)
      return ze(u, {
        code: _e.invalid_type,
        expected: Ze.array,
        received: u.parsedType
      }), ct;
    if (u.data.length < this._def.items.length)
      return ze(u, {
        code: _e.too_small,
        minimum: this._def.items.length,
        inclusive: !0,
        exact: !1,
        type: "array"
      }), ct;
    !this._def.rest && u.data.length > this._def.items.length && (ze(u, {
      code: _e.too_big,
      maximum: this._def.items.length,
      inclusive: !0,
      exact: !1,
      type: "array"
    }), s.dirty());
    const m = [...u.data].map((v, y) => {
      const x = this._def.items[y] || this._def.rest;
      return x ? x._parse(new ar(u, v, u.path, y)) : null;
    }).filter((v) => !!v);
    return u.common.async ? Promise.all(m).then((v) => Ti.mergeArray(s, v)) : Ti.mergeArray(s, m);
  }
  get items() {
    return this._def.items;
  }
  rest(a) {
    return new al({
      ...this._def,
      rest: a
    });
  }
}
al.create = (r, a) => {
  if (!Array.isArray(r))
    throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
  return new al({
    items: r,
    typeName: ft.ZodTuple,
    rest: null,
    ...bt(a)
  });
};
class sf extends It {
  get keySchema() {
    return this._def.keyType;
  }
  get valueSchema() {
    return this._def.valueType;
  }
  _parse(a) {
    const { status: s, ctx: u } = this._processInputParams(a);
    if (u.parsedType !== Ze.object)
      return ze(u, {
        code: _e.invalid_type,
        expected: Ze.object,
        received: u.parsedType
      }), ct;
    const d = [], m = this._def.keyType, v = this._def.valueType;
    for (const y in u.data)
      d.push({
        key: m._parse(new ar(u, y, u.path, y)),
        value: v._parse(new ar(u, u.data[y], u.path, y)),
        alwaysSet: y in u.data
      });
    return u.common.async ? Ti.mergeObjectAsync(s, d) : Ti.mergeObjectSync(s, d);
  }
  get element() {
    return this._def.valueType;
  }
  static create(a, s, u) {
    return s instanceof It ? new sf({
      keyType: a,
      valueType: s,
      typeName: ft.ZodRecord,
      ...bt(u)
    }) : new sf({
      keyType: Dr.create(),
      valueType: a,
      typeName: ft.ZodRecord,
      ...bt(s)
    });
  }
}
class Fg extends It {
  get keySchema() {
    return this._def.keyType;
  }
  get valueSchema() {
    return this._def.valueType;
  }
  _parse(a) {
    const { status: s, ctx: u } = this._processInputParams(a);
    if (u.parsedType !== Ze.map)
      return ze(u, {
        code: _e.invalid_type,
        expected: Ze.map,
        received: u.parsedType
      }), ct;
    const d = this._def.keyType, m = this._def.valueType, v = [...u.data.entries()].map(([y, x], A) => ({
      key: d._parse(new ar(u, y, u.path, [A, "key"])),
      value: m._parse(new ar(u, x, u.path, [A, "value"]))
    }));
    if (u.common.async) {
      const y = /* @__PURE__ */ new Map();
      return Promise.resolve().then(async () => {
        for (const x of v) {
          const A = await x.key, I = await x.value;
          if (A.status === "aborted" || I.status === "aborted")
            return ct;
          (A.status === "dirty" || I.status === "dirty") && s.dirty(), y.set(A.value, I.value);
        }
        return { status: s.value, value: y };
      });
    } else {
      const y = /* @__PURE__ */ new Map();
      for (const x of v) {
        const A = x.key, I = x.value;
        if (A.status === "aborted" || I.status === "aborted")
          return ct;
        (A.status === "dirty" || I.status === "dirty") && s.dirty(), y.set(A.value, I.value);
      }
      return { status: s.value, value: y };
    }
  }
}
Fg.create = (r, a, s) => new Fg({
  valueType: a,
  keyType: r,
  typeName: ft.ZodMap,
  ...bt(s)
});
class Oo extends It {
  _parse(a) {
    const { status: s, ctx: u } = this._processInputParams(a);
    if (u.parsedType !== Ze.set)
      return ze(u, {
        code: _e.invalid_type,
        expected: Ze.set,
        received: u.parsedType
      }), ct;
    const d = this._def;
    d.minSize !== null && u.data.size < d.minSize.value && (ze(u, {
      code: _e.too_small,
      minimum: d.minSize.value,
      type: "set",
      inclusive: !0,
      exact: !1,
      message: d.minSize.message
    }), s.dirty()), d.maxSize !== null && u.data.size > d.maxSize.value && (ze(u, {
      code: _e.too_big,
      maximum: d.maxSize.value,
      type: "set",
      inclusive: !0,
      exact: !1,
      message: d.maxSize.message
    }), s.dirty());
    const m = this._def.valueType;
    function v(x) {
      const A = /* @__PURE__ */ new Set();
      for (const I of x) {
        if (I.status === "aborted")
          return ct;
        I.status === "dirty" && s.dirty(), A.add(I.value);
      }
      return { status: s.value, value: A };
    }
    const y = [...u.data.values()].map((x, A) => m._parse(new ar(u, x, u.path, A)));
    return u.common.async ? Promise.all(y).then((x) => v(x)) : v(y);
  }
  min(a, s) {
    return new Oo({
      ...this._def,
      minSize: { value: a, message: We.toString(s) }
    });
  }
  max(a, s) {
    return new Oo({
      ...this._def,
      maxSize: { value: a, message: We.toString(s) }
    });
  }
  size(a, s) {
    return this.min(a, s).max(a, s);
  }
  nonempty(a) {
    return this.min(1, a);
  }
}
Oo.create = (r, a) => new Oo({
  valueType: r,
  minSize: null,
  maxSize: null,
  typeName: ft.ZodSet,
  ...bt(a)
});
class rm extends It {
  get schema() {
    return this._def.getter();
  }
  _parse(a) {
    const { ctx: s } = this._processInputParams(a);
    return this._def.getter()._parse({ data: s.data, path: s.path, parent: s });
  }
}
rm.create = (r, a) => new rm({
  getter: r,
  typeName: ft.ZodLazy,
  ...bt(a)
});
class lf extends It {
  _parse(a) {
    if (a.data !== this._def.value) {
      const s = this._getOrReturnCtx(a);
      return ze(s, {
        received: s.data,
        code: _e.invalid_literal,
        expected: this._def.value
      }), ct;
    }
    return { status: "valid", value: a.data };
  }
  get value() {
    return this._def.value;
  }
}
lf.create = (r, a) => new lf({
  value: r,
  typeName: ft.ZodLiteral,
  ...bt(a)
});
function Uy(r, a) {
  return new rl({
    values: r,
    typeName: ft.ZodEnum,
    ...bt(a)
  });
}
class rl extends It {
  _parse(a) {
    if (typeof a.data != "string") {
      const s = this._getOrReturnCtx(a), u = this._def.values;
      return ze(s, {
        expected: jt.joinValues(u),
        received: s.parsedType,
        code: _e.invalid_type
      }), ct;
    }
    if (this._cache || (this._cache = new Set(this._def.values)), !this._cache.has(a.data)) {
      const s = this._getOrReturnCtx(a), u = this._def.values;
      return ze(s, {
        received: s.data,
        code: _e.invalid_enum_value,
        options: u
      }), ct;
    }
    return ba(a.data);
  }
  get options() {
    return this._def.values;
  }
  get enum() {
    const a = {};
    for (const s of this._def.values)
      a[s] = s;
    return a;
  }
  get Values() {
    const a = {};
    for (const s of this._def.values)
      a[s] = s;
    return a;
  }
  get Enum() {
    const a = {};
    for (const s of this._def.values)
      a[s] = s;
    return a;
  }
  extract(a, s = this._def) {
    return rl.create(a, {
      ...this._def,
      ...s
    });
  }
  exclude(a, s = this._def) {
    return rl.create(this.options.filter((u) => !a.includes(u)), {
      ...this._def,
      ...s
    });
  }
}
rl.create = Uy;
class sm extends It {
  _parse(a) {
    const s = jt.getValidEnumValues(this._def.values), u = this._getOrReturnCtx(a);
    if (u.parsedType !== Ze.string && u.parsedType !== Ze.number) {
      const d = jt.objectValues(s);
      return ze(u, {
        expected: jt.joinValues(d),
        received: u.parsedType,
        code: _e.invalid_type
      }), ct;
    }
    if (this._cache || (this._cache = new Set(jt.getValidEnumValues(this._def.values))), !this._cache.has(a.data)) {
      const d = jt.objectValues(s);
      return ze(u, {
        received: u.data,
        code: _e.invalid_enum_value,
        options: d
      }), ct;
    }
    return ba(a.data);
  }
  get enum() {
    return this._def.values;
  }
}
sm.create = (r, a) => new sm({
  values: r,
  typeName: ft.ZodNativeEnum,
  ...bt(a)
});
class uf extends It {
  unwrap() {
    return this._def.type;
  }
  _parse(a) {
    const { ctx: s } = this._processInputParams(a);
    if (s.parsedType !== Ze.promise && s.common.async === !1)
      return ze(s, {
        code: _e.invalid_type,
        expected: Ze.promise,
        received: s.parsedType
      }), ct;
    const u = s.parsedType === Ze.promise ? s.data : Promise.resolve(s.data);
    return ba(u.then((d) => this._def.type.parseAsync(d, {
      path: s.path,
      errorMap: s.common.contextualErrorMap
    })));
  }
}
uf.create = (r, a) => new uf({
  type: r,
  typeName: ft.ZodPromise,
  ...bt(a)
});
class sl extends It {
  innerType() {
    return this._def.schema;
  }
  sourceType() {
    return this._def.schema._def.typeName === ft.ZodEffects ? this._def.schema.sourceType() : this._def.schema;
  }
  _parse(a) {
    const { status: s, ctx: u } = this._processInputParams(a), d = this._def.effect || null, m = {
      addIssue: (v) => {
        ze(u, v), v.fatal ? s.abort() : s.dirty();
      },
      get path() {
        return u.path;
      }
    };
    if (m.addIssue = m.addIssue.bind(m), d.type === "preprocess") {
      const v = d.transform(u.data, m);
      if (u.common.async)
        return Promise.resolve(v).then(async (y) => {
          if (s.value === "aborted")
            return ct;
          const x = await this._def.schema._parseAsync({
            data: y,
            path: u.path,
            parent: u
          });
          return x.status === "aborted" ? ct : x.status === "dirty" || s.value === "dirty" ? xo(x.value) : x;
        });
      {
        if (s.value === "aborted")
          return ct;
        const y = this._def.schema._parseSync({
          data: v,
          path: u.path,
          parent: u
        });
        return y.status === "aborted" ? ct : y.status === "dirty" || s.value === "dirty" ? xo(y.value) : y;
      }
    }
    if (d.type === "refinement") {
      const v = (y) => {
        const x = d.refinement(y, m);
        if (u.common.async)
          return Promise.resolve(x);
        if (x instanceof Promise)
          throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
        return y;
      };
      if (u.common.async === !1) {
        const y = this._def.schema._parseSync({
          data: u.data,
          path: u.path,
          parent: u
        });
        return y.status === "aborted" ? ct : (y.status === "dirty" && s.dirty(), v(y.value), { status: s.value, value: y.value });
      } else
        return this._def.schema._parseAsync({ data: u.data, path: u.path, parent: u }).then((y) => y.status === "aborted" ? ct : (y.status === "dirty" && s.dirty(), v(y.value).then(() => ({ status: s.value, value: y.value }))));
    }
    if (d.type === "transform")
      if (u.common.async === !1) {
        const v = this._def.schema._parseSync({
          data: u.data,
          path: u.path,
          parent: u
        });
        if (!uu(v))
          return ct;
        const y = d.transform(v.value, m);
        if (y instanceof Promise)
          throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");
        return { status: s.value, value: y };
      } else
        return this._def.schema._parseAsync({ data: u.data, path: u.path, parent: u }).then((v) => uu(v) ? Promise.resolve(d.transform(v.value, m)).then((y) => ({
          status: s.value,
          value: y
        })) : ct);
    jt.assertNever(d);
  }
}
sl.create = (r, a, s) => new sl({
  schema: r,
  typeName: ft.ZodEffects,
  effect: a,
  ...bt(s)
});
sl.createWithPreprocess = (r, a, s) => new sl({
  schema: a,
  effect: { type: "preprocess", transform: r },
  typeName: ft.ZodEffects,
  ...bt(s)
});
class Nr extends It {
  _parse(a) {
    return this._getType(a) === Ze.undefined ? ba(void 0) : this._def.innerType._parse(a);
  }
  unwrap() {
    return this._def.innerType;
  }
}
Nr.create = (r, a) => new Nr({
  innerType: r,
  typeName: ft.ZodOptional,
  ...bt(a)
});
class ll extends It {
  _parse(a) {
    return this._getType(a) === Ze.null ? ba(null) : this._def.innerType._parse(a);
  }
  unwrap() {
    return this._def.innerType;
  }
}
ll.create = (r, a) => new ll({
  innerType: r,
  typeName: ft.ZodNullable,
  ...bt(a)
});
class of extends It {
  _parse(a) {
    const { ctx: s } = this._processInputParams(a);
    let u = s.data;
    return s.parsedType === Ze.undefined && (u = this._def.defaultValue()), this._def.innerType._parse({
      data: u,
      path: s.path,
      parent: s
    });
  }
  removeDefault() {
    return this._def.innerType;
  }
}
of.create = (r, a) => new of({
  innerType: r,
  typeName: ft.ZodDefault,
  defaultValue: typeof a.default == "function" ? a.default : () => a.default,
  ...bt(a)
});
class cf extends It {
  _parse(a) {
    const { ctx: s } = this._processInputParams(a), u = {
      ...s,
      common: {
        ...s.common,
        issues: []
      }
    }, d = this._def.innerType._parse({
      data: u.data,
      path: u.path,
      parent: {
        ...u
      }
    });
    return tf(d) ? d.then((m) => ({
      status: "valid",
      value: m.status === "valid" ? m.value : this._def.catchValue({
        get error() {
          return new zr(u.common.issues);
        },
        input: u.data
      })
    })) : {
      status: "valid",
      value: d.status === "valid" ? d.value : this._def.catchValue({
        get error() {
          return new zr(u.common.issues);
        },
        input: u.data
      })
    };
  }
  removeCatch() {
    return this._def.innerType;
  }
}
cf.create = (r, a) => new cf({
  innerType: r,
  typeName: ft.ZodCatch,
  catchValue: typeof a.catch == "function" ? a.catch : () => a.catch,
  ...bt(a)
});
class Pg extends It {
  _parse(a) {
    if (this._getType(a) !== Ze.nan) {
      const u = this._getOrReturnCtx(a);
      return ze(u, {
        code: _e.invalid_type,
        expected: Ze.nan,
        received: u.parsedType
      }), ct;
    }
    return { status: "valid", value: a.data };
  }
}
Pg.create = (r) => new Pg({
  typeName: ft.ZodNaN,
  ...bt(r)
});
class Ly extends It {
  _parse(a) {
    const { ctx: s } = this._processInputParams(a), u = s.data;
    return this._def.type._parse({
      data: u,
      path: s.path,
      parent: s
    });
  }
  unwrap() {
    return this._def.type;
  }
}
class vm extends It {
  _parse(a) {
    const { status: s, ctx: u } = this._processInputParams(a);
    if (u.common.async)
      return (async () => {
        const m = await this._def.in._parseAsync({
          data: u.data,
          path: u.path,
          parent: u
        });
        return m.status === "aborted" ? ct : m.status === "dirty" ? (s.dirty(), xo(m.value)) : this._def.out._parseAsync({
          data: m.value,
          path: u.path,
          parent: u
        });
      })();
    {
      const d = this._def.in._parseSync({
        data: u.data,
        path: u.path,
        parent: u
      });
      return d.status === "aborted" ? ct : d.status === "dirty" ? (s.dirty(), {
        status: "dirty",
        value: d.value
      }) : this._def.out._parseSync({
        data: d.value,
        path: u.path,
        parent: u
      });
    }
  }
  static create(a, s) {
    return new vm({
      in: a,
      out: s,
      typeName: ft.ZodPipeline
    });
  }
}
class ff extends It {
  _parse(a) {
    const s = this._def.innerType._parse(a), u = (d) => (uu(d) && (d.value = Object.freeze(d.value)), d);
    return tf(s) ? s.then((d) => u(d)) : u(s);
  }
  unwrap() {
    return this._def.innerType;
  }
}
ff.create = (r, a) => new ff({
  innerType: r,
  typeName: ft.ZodReadonly,
  ...bt(a)
});
var ft;
(function(r) {
  r.ZodString = "ZodString", r.ZodNumber = "ZodNumber", r.ZodNaN = "ZodNaN", r.ZodBigInt = "ZodBigInt", r.ZodBoolean = "ZodBoolean", r.ZodDate = "ZodDate", r.ZodSymbol = "ZodSymbol", r.ZodUndefined = "ZodUndefined", r.ZodNull = "ZodNull", r.ZodAny = "ZodAny", r.ZodUnknown = "ZodUnknown", r.ZodNever = "ZodNever", r.ZodVoid = "ZodVoid", r.ZodArray = "ZodArray", r.ZodObject = "ZodObject", r.ZodUnion = "ZodUnion", r.ZodDiscriminatedUnion = "ZodDiscriminatedUnion", r.ZodIntersection = "ZodIntersection", r.ZodTuple = "ZodTuple", r.ZodRecord = "ZodRecord", r.ZodMap = "ZodMap", r.ZodSet = "ZodSet", r.ZodFunction = "ZodFunction", r.ZodLazy = "ZodLazy", r.ZodLiteral = "ZodLiteral", r.ZodEnum = "ZodEnum", r.ZodEffects = "ZodEffects", r.ZodNativeEnum = "ZodNativeEnum", r.ZodOptional = "ZodOptional", r.ZodNullable = "ZodNullable", r.ZodDefault = "ZodDefault", r.ZodCatch = "ZodCatch", r.ZodPromise = "ZodPromise", r.ZodBranded = "ZodBranded", r.ZodPipeline = "ZodPipeline", r.ZodReadonly = "ZodReadonly";
})(ft || (ft = {}));
const Rr = Dr.create, ya = ou.create, ru = tm.create;
xs.create;
const Eo = ir.create, Hi = Dn.create;
af.create;
const lm = pm.create;
rf.create;
al.create;
const Ui = sf.create, il = lf.create, df = rl.create;
uf.create;
Nr.create;
ll.create;
const wo = ya().int().nonnegative().finite(), Uh = Hi({
  x: ya().finite(),
  y: ya().finite()
}), Hy = Hi({
  width: ya().positive().finite(),
  height: ya().positive().finite()
}), Qc = Hi({
  startMs: wo,
  endMs: wo
}).refine((r) => r.endMs > r.startMs, {
  message: "TimeRange endMs must be strictly greater than startMs"
}), E_ = Hi({
  position: Uh,
  size: Hy,
  scale: Uh.optional(),
  rotationDeg: ya().finite(),
  flipX: ru(),
  flipY: ru(),
  anchor: Uh
}), k_ = Hi({
  canvas: Hy,
  frameRate: Hi({
    numerator: ya().int().positive(),
    denominator: ya().int().positive()
  }),
  language: Rr().min(1),
  titleSafeGuides: ru()
}), Li = Rr().min(1), xi = Hi({ id: Li }), Pc = xi.extend({ name: Rr() }), hf = Eo(Li), M_ = df(["visual", "interactive", "audio"]), O_ = Pc.extend({
  duration: lm("mode", [
    Hi({ mode: il("auto") }),
    Hi({ mode: il("fixed"), endMs: wo.gt(0) })
  ]),
  background: lm("kind", [
    Hi({ kind: il("solid"), color: Rr() }),
    Hi({ kind: il("asset"), assetId: Li, fit: df(["fit", "fill", "stretch"]) })
  ]),
  trackOrder: hf,
  scheduledActionOrder: hf,
  markers: Eo(xi)
}), w_ = lm("kind", [
  xi.extend({ kind: il("visual"), trackId: Li, objectId: Li, range: Qc, indefinite: ru().optional() }),
  xi.extend({ kind: il("interactive"), trackId: Li, activityId: Li, range: Qc }),
  xi.extend({
    kind: il("audio"),
    trackId: Li,
    assetId: Li,
    range: Qc,
    settings: Hi({
      sourceRange: Qc,
      playbackRate: ya().positive().finite(),
      volume: ya().finite(),
      muted: ru(),
      loop: ru(),
      fadeInMs: wo,
      fadeOutMs: wo
    })
  })
]), Jg = xi.extend({ mode: df(["sequence", "parallel"]), actionIds: hf, wait: df(["none", "all"]) }), C_ = Hi({
  schemaVersion: ya().int().positive(),
  id: Rr().min(1),
  revision: ya().int().nonnegative(),
  name: Rr().min(1).max(120),
  createdAt: Rr().min(1),
  updatedAt: Rr().min(1),
  settings: k_,
  sceneOrder: Eo(Rr()),
  scenes: Ui(O_),
  assets: Ui(xi),
  artworks: Ui(xi),
  poses: Ui(xi),
  animations: Ui(xi),
  objects: Ui(Pc.extend({ sceneId: Li, transform: E_, kind: Li })),
  tracks: Ui(Pc.extend({ sceneId: Li, kind: M_, clipOrder: hf })),
  clips: Ui(w_),
  activities: Ui(xi),
  actions: Ui(xi),
  rules: Ui(Pc.extend({ sceneId: Li, trigger: Hi({ kind: Li }), then: Eo(Jg), otherwise: Eo(Jg) })),
  variables: Ui(xi),
  lists: Ui(xi),
  timers: Ui(xi)
});
function I_(r) {
  const a = [], s = C_.safeParse(r);
  if (!s.success) {
    for (const d of s.error.issues)
      a.push({
        code: "SCHEMA_ENVELOPE_INVALID",
        severity: "error",
        message: d.message,
        fieldPath: d.path.join(".")
      });
    return a;
  }
  r.schemaVersion > Ao && a.push({
    code: "UNSUPPORTED_FUTURE_SCHEMA",
    severity: "error",
    message: \`Schema version \${r.schemaVersion} is newer than supported version \${Ao}\`
  });
  for (const d of r.sceneOrder) {
    const m = r.scenes[d];
    if (!m) {
      a.push({
        code: "MISSING_SCENE",
        severity: "error",
        message: \`Scene \${d} in sceneOrder does not exist in scenes map\`,
        entityId: d
      });
      continue;
    }
    m.duration.mode === "fixed" && (!Number.isInteger(m.duration.endMs) || m.duration.endMs <= 0) && a.push({
      code: "INVALID_SCENE_DURATION",
      severity: "error",
      message: \`Scene "\${m.name}" has invalid fixed duration\`,
      entityId: d
    });
    for (const v of m.trackOrder) {
      const y = r.tracks[v];
      if (!y) {
        a.push({
          code: "MISSING_TRACK",
          severity: "error",
          message: \`Track \${v} missing in scene "\${m.name}"\`,
          entityId: v
        });
        continue;
      }
      for (const x of y.clipOrder) {
        const A = r.clips[x];
        if (!A) {
          a.push({
            code: "MISSING_CLIP",
            severity: "error",
            message: \`Clip \${x} missing in track "\${y.name}"\`,
            entityId: x
          });
          continue;
        }
        A.kind !== y.kind && a.push({
          code: "TRACK_CLIP_KIND_MISMATCH",
          severity: "error",
          message: \`Clip \${x} (\${A.kind}) does not match track \${v} (\${y.kind})\`,
          entityId: x
        }), (!Number.isInteger(A.range.startMs) || !Number.isInteger(A.range.endMs) || A.range.endMs <= A.range.startMs) && a.push({
          code: "INVALID_CLIP_RANGE",
          severity: "error",
          message: \`Clip \${x} has invalid range [\${A.range.startMs}, \${A.range.endMs})\`,
          entityId: x
        });
      }
    }
  }
  const u = (d, m) => {
    for (const [v, y] of Object.entries(d))
      y && y.id !== v && a.push({
        code: "ENTITY_KEY_MISMATCH",
        severity: "error",
        message: \`\${m} key \${v} does not match record id \${y.id}\`,
        entityId: v
      });
  };
  return u(r.scenes, "Scene"), u(r.assets, "Asset"), u(r.artworks, "Artwork"), u(r.poses, "Pose"), u(r.animations, "Animation"), u(r.objects, "Object"), u(r.tracks, "Track"), u(r.clips, "Clip"), u(r.activities, "Activity"), u(r.actions, "Action"), u(r.rules, "Rule"), u(r.variables, "Variable"), u(r.lists, "List"), u(r.timers, "Timer"), a;
}
function qy(r) {
  return r.tapMode ? r.tapMode : r.purpose === "trigger" ? "trigger" : r.purpose === "explore" ? "explore" : r.purpose === "reveal" ? "reveal" : r.purpose === "sequence" || r.validation.kind === "sequence" ? "tapInOrder" : r.selection.mode === "multiple" || r.validation.kind === "correctObjects" && r.validation.match === "all" ? "selectMultiple" : "selectOne";
}
function R_(r) {
  if (!r || typeof r != "object")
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
  const a = structuredClone(r), s = typeof a.schemaVersion == "number" ? a.schemaVersion : 0;
  if (s > Ao)
    return {
      ok: !1,
      diagnostics: [
        {
          code: "UNSUPPORTED_FUTURE_SCHEMA",
          severity: "error",
          message: \`Project schemaVersion \${s} is newer than supported \${Ao}\`
        }
      ]
    };
  s < 1 && (a.schemaVersion = 1, a.scenes = a.scenes ?? {}, a.assets = a.assets ?? {}, a.artworks = a.artworks ?? {}, a.poses = a.poses ?? {}, a.animations = a.animations ?? {}, a.objects = a.objects ?? {}, a.tracks = a.tracks ?? {}, a.clips = a.clips ?? {}, a.activities = a.activities ?? {}, a.actions = a.actions ?? {}, a.rules = a.rules ?? {}, a.variables = a.variables ?? {}, a.lists = a.lists ?? {}, a.timers = a.timers ?? {});
  for (const m of Object.values(a.activities)) {
    if (!m || m.kind !== "tapClick") continue;
    const v = m.config;
    v.tapMode || (v.tapMode = qy(v)), v.endPolicy || (v.endPolicy = m.activation === "blocking" ? "untilCompleted" : "fixed"), v.onCompletion || (v.onCompletion = "resume"), v.tapMode === "explore" && v.repeatVisits === void 0 && (v.repeatVisits = !0), v.tapMode === "reveal" && v.repeatVisits === void 0 && (v.repeatVisits = !1), v.tapMode === "tapInOrder" && !v.retryPolicy && (v.retryPolicy = "keepProgress");
  }
  const u = I_(a);
  return u.some((m) => m.severity === "error") ? { ok: !1, diagnostics: u } : {
    ok: !0,
    document: a,
    migratedFrom: s !== Ao ? s : void 0,
    diagnostics: u
  };
}
var xt = mm();
const Jc = /* @__PURE__ */ zy(xt);
function D_({ states: r, width: a, height: s, included: u }) {
  const d = xt.useId();
  let m;
  for (const L of u) {
    const re = r[L];
    re?.highlight?.style === "spotlight" && re.visible && re.inClipLifetime && re.opacity > 0 && re.highlight.priority > (m?.highlight?.priority ?? -1) && (m = re);
  }
  if (!m?.highlight) return null;
  const { transform: v, highlight: y } = m, { x, y: A } = v.position, I = v.size.width, _ = v.size.height, C = x + I / 2, D = A + _ / 2, w = \`translate(\${m.offsetX} \${m.offsetY}) rotate(\${v.rotationDeg + m.offsetRotationDeg} \${C} \${D}) translate(\${C} \${D}) scale(\${m.squashX} \${m.squashY}) translate(\${-C} \${-D})\`;
  return /* @__PURE__ */ K.jsxs("g", { "data-highlight": "spotlight", pointerEvents: "none", "aria-hidden": "true", children: [
    /* @__PURE__ */ K.jsx("defs", { children: /* @__PURE__ */ K.jsxs("mask", { id: d, maskUnits: "userSpaceOnUse", x: 0, y: 0, width: a, height: s, children: [
      /* @__PURE__ */ K.jsx("rect", { width: a, height: s, fill: "white" }),
      /* @__PURE__ */ K.jsx(
        "rect",
        {
          x: x - y.width,
          y: A - y.width,
          width: I + 2 * y.width,
          height: _ + 2 * y.width,
          rx: y.width,
          transform: w,
          fill: "black"
        }
      )
    ] }) }),
    /* @__PURE__ */ K.jsx("rect", { width: a, height: s, fill: y.color, opacity: y.intensity, mask: "url(#" + d + ")" })
  ] });
}
function N_({ effect: r, transform: a }) {
  const s = xt.useId();
  if (r.style === "spotlight") return null;
  const { x: u, y: d } = a.position, { width: m, height: v } = a.size, y = Math.max(3, r.width), x = { x: u - y, y: d - y, width: m + 2 * y, height: v + 2 * y }, A = /* @__PURE__ */ K.jsx("rect", { ...x, rx: Math.min(y * 2, m / 4, v / 4) });
  return /* @__PURE__ */ K.jsx("g", { "data-highlight": r.style, pointerEvents: "none", "aria-hidden": "true", opacity: r.intensity, stroke: r.color, strokeWidth: r.width, fill: "none", children: r.style === "circle" ? /* @__PURE__ */ K.jsx("ellipse", { cx: u + m / 2, cy: d + v / 2, rx: m / 2 + y, ry: v / 2 + y }) : r.style === "underline" ? /* @__PURE__ */ K.jsx("path", { d: \`M \${u} \${d + v + y} h \${m}\`, strokeLinecap: "round" }) : r.style === "fill" ? /* @__PURE__ */ K.jsx("rect", { ...x, rx: y, stroke: "none", fill: r.color, fillOpacity: 0.38 }) : r.style === "glow" ? /* @__PURE__ */ K.jsxs(K.Fragment, { children: [
    /* @__PURE__ */ K.jsx("defs", { children: /* @__PURE__ */ K.jsx("filter", { id: s, x: "-60%", y: "-60%", width: "220%", height: "220%", children: /* @__PURE__ */ K.jsx("feGaussianBlur", { stdDeviation: y }) }) }),
    /* @__PURE__ */ K.jsx("g", { strokeWidth: r.width * 2, filter: "url(#" + s + ")", children: A }),
    A
  ] }) : r.style === "box" ? /* @__PURE__ */ K.jsx("rect", { ...x }) : A });
}
function z_({
  activity: r,
  run: a,
  region: s,
  submit: u
}) {
  const d = xt.useRef(null), [m, v] = xt.useState([]), { position: y, size: x } = s.transform, A = (C) => {
    const D = C.currentTarget.getScreenCTM();
    if (!D || !d.current) return;
    const w = new DOMPoint(C.clientX, C.clientY).matrixTransform(
      D.inverse()
    );
    d.current.push({
      x: Math.max(0, Math.min(x.width, w.x)),
      y: Math.max(0, Math.min(x.height, w.y)),
      timeMs: Math.round(C.timeStamp),
      pressure: C.pressure
    }), v([...d.current]);
  }, { color: I, width: _ } = r.config.brush;
  return /* @__PURE__ */ K.jsxs("g", { transform: \`translate(\${y.x} \${y.y})\`, children: [
    [...a.strokes.map((C) => C.points), m].map((C, D) => /* @__PURE__ */ K.jsx(
      "polyline",
      {
        points: C.map((w) => w.x + "," + w.y).join(" "),
        fill: "none",
        stroke: I,
        strokeWidth: _,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        pointerEvents: "none"
      },
      D
    )),
    /* @__PURE__ */ K.jsx(
      "rect",
      {
        width: x.width,
        height: x.height,
        fill: "transparent",
        className: "cs-player__drawing-area",
        onPointerDown: (C) => {
          C.isPrimary && (d.current = [], C.currentTarget.setPointerCapture(C.pointerId), A(C));
        },
        onPointerMove: A,
        onPointerUp: (C) => {
          A(C), d.current?.length && u({ points: d.current }), d.current = null, v([]);
        },
        onPointerCancel: () => {
          d.current = null, v([]);
        }
      }
    )
  ] });
}
const Wg = 5e3;
function j_(r, a) {
  const s = r.scenes[a];
  if (!s) return Wg;
  let u = 0, d = !1;
  const m = /* @__PURE__ */ new Map();
  for (const v of s.trackOrder) {
    const y = r.tracks[v];
    if (!(!y || !y.enabled))
      for (const x of y.clipOrder) {
        const A = r.clips[x];
        if (A) {
          if (d = !0, A.kind === "visual" && (m.set(A.objectId, A.range.startMs), A.indefinite)) {
            A.range.startMs > u && (u = A.range.startMs);
            continue;
          }
          A.range.endMs > u && (u = A.range.endMs);
        }
      }
  }
  for (const v of s.scheduledActionOrder) {
    const y = r.actions[v];
    if (!y || !y.enabled) continue;
    const x = y.name.startsWith("Property:") || y.name.startsWith("Effect:");
    if (y.schedule.kind === "sceneTime") {
      if (d = !0, !x) {
        const A = y.schedule.timing.kind === "range" ? y.schedule.timing.range.endMs : y.schedule.timing.atMs;
        A > u && (u = A);
      }
      for (const A of y.channelTracks)
        for (const I of A.keyframes)
          I.timeMs > u && (u = I.timeMs);
    } else if (y.schedule.kind === "objectTime") {
      const A = m.get(y.schedule.ownerObjectId) ?? 0;
      if (d = !0, !x) {
        const I = y.schedule.timing.kind === "range" ? y.schedule.timing.range.endMs : y.schedule.timing.atMs;
        A + I > u && (u = A + I);
      }
      for (const I of y.channelTracks)
        for (const _ of I.keyframes)
          A + _.timeMs > u && (u = A + _.timeMs);
    }
  }
  return s.duration.mode === "fixed" ? Math.max(33, Math.round(s.duration.endMs), u) : d && u > 0 ? u : Wg;
}
function mf(r, a) {
  const s = r.scenes[a];
  if (!s) return null;
  const u = j_(r, a), d = [], m = [], v = [], y = /* @__PURE__ */ new Set([0, u]), x = s.trackOrder.map((w) => r.tracks[w]).filter((w) => !!(w && w.kind === "visual" && w.enabled));
  let A = 0;
  for (let w = x.length - 1; w >= 0; w--) {
    const L = x[w];
    for (const re of L.clipOrder) {
      const he = r.clips[re];
      !he || he.kind !== "visual" || (d.push({
        objectId: he.objectId,
        clipId: he.id,
        trackId: L.id,
        range: { ...he.range },
        stackIndex: A++
      }), y.add(he.range.startMs), he.indefinite || y.add(he.range.endMs));
    }
  }
  let I = 0;
  for (const w of s.trackOrder) {
    const L = r.tracks[w];
    if (!(!L || !L.enabled)) {
      if (L.kind === "interactive")
        for (const re of L.clipOrder) {
          const he = r.clips[re];
          if (!he || he.kind !== "interactive") continue;
          const ce = r.activities[he.activityId];
          !ce || !ce.enabled || (v.push({
            clipId: he.id,
            trackId: L.id,
            activityId: ce.id,
            activity: ce,
            range: { ...he.range },
            orderIndex: I++
          }), y.add(he.range.startMs), y.add(he.range.endMs));
        }
      else if (L.kind === "audio")
        for (const re of L.clipOrder) {
          const he = r.clips[re];
          !he || he.kind !== "audio" || (m.push({ clipId: he.id, trackId: L.id, clip: he, track: L }), y.add(he.range.startMs), y.add(he.range.endMs));
        }
    }
  }
  const _ = [];
  for (const w of s.scheduledActionOrder) {
    const L = r.actions[w];
    !L || !L.enabled || _.push(L);
  }
  const C = Object.values(r.rules).filter((w) => !!(w && w.sceneId === a && w.enabled)).sort((w, L) => L.priority !== w.priority ? L.priority - w.priority : w.id.localeCompare(L.id)), D = Array.from(y).filter((w) => w >= 0 && w <= u).sort((w, L) => w - L);
  return {
    id: a,
    durationMs: u,
    visualItems: d,
    audioItems: m,
    interactiveItems: v,
    scheduledActions: _,
    rules: C,
    boundaries: D
  };
}
function B_(r) {
  const a = {};
  for (const s of r.sceneOrder) {
    const u = mf(r, s);
    u && (a[s] = u);
  }
  return {
    projectId: r.id,
    revision: r.revision,
    sceneOrder: [...r.sceneOrder],
    scenes: a
  };
}
function Lh(r, a) {
  return Object.values(r.clips).find((s) => s?.kind === "visual" && s.objectId === a);
}
async function U_(r) {
  return typeof r.arrayBuffer == "function" ? r.arrayBuffer() : new Promise((a, s) => {
    const u = new FileReader();
    u.onload = () => a(u.result), u.onerror = () => s(u.error ?? new Error("Failed to read audio blob")), u.readAsArrayBuffer(r);
  });
}
class L_ {
  ctx = null;
  masterGain = null;
  analyser = null;
  activeSources = /* @__PURE__ */ new Map();
  decodedCache = /* @__PURE__ */ new Map();
  diagnosticsCache = /* @__PURE__ */ new Map();
  masterVolume = 1;
  masterMuted = !1;
  ensureGraph() {
    return typeof window > "u" || !("AudioContext" in window) ? null : ((!this.ctx || this.ctx.state === "closed") && (this.ctx = new AudioContext(), this.masterGain = this.ctx.createGain(), this.masterGain.gain.value = this.masterMuted ? 0 : this.masterVolume, this.analyser = this.ctx.createAnalyser(), this.analyser.fftSize = 256, this.masterGain.connect(this.analyser), this.analyser.connect(this.ctx.destination)), this.ctx);
  }
  async unlock() {
    const a = this.ensureGraph();
    if (!a) return "unavailable";
    if (a.state === "suspended")
      try {
        await a.resume();
      } catch {
      }
    return a.state;
  }
  getContextState() {
    return typeof window > "u" || !("AudioContext" in window) ? "unavailable" : this.ctx ? this.ctx.state : "uninitialized";
  }
  setMasterVolume(a) {
    this.masterVolume = Math.max(0, Math.min(2, a)), this.masterGain && this.ctx && this.masterGain.gain.setValueAtTime(
      this.masterMuted ? 0 : this.masterVolume,
      this.ctx.currentTime
    );
  }
  setMasterMuted(a) {
    this.masterMuted = a, this.masterGain && this.ctx && this.masterGain.gain.setValueAtTime(
      this.masterMuted ? 0 : this.masterVolume,
      this.ctx.currentTime
    );
  }
  measureOutputSignal() {
    if (!this.analyser) return { peak: 0, rms: 0, hasSignal: !1 };
    const a = new Float32Array(this.analyser.fftSize);
    this.analyser.getFloatTimeDomainData(a);
    let s = 0, u = 0;
    for (let m = 0; m < a.length; m++) {
      const v = Math.abs(a[m]);
      v > s && (s = v), u += v * v;
    }
    const d = Math.sqrt(u / Math.max(1, a.length));
    return { peak: s, rms: d, hasSignal: s > 1e-5 };
  }
  async playDiagnosticTone(a = 250, s = 440, u = 0.12) {
    const d = await this.unlock(), m = this.ctx;
    if (!m || !this.masterGain || d !== "running")
      return { state: d, started: !1 };
    const v = m.createOscillator(), y = m.createGain();
    return v.type = "sine", v.frequency.setValueAtTime(s, m.currentTime), y.gain.setValueAtTime(Math.max(0, Math.min(1, u)), m.currentTime), v.connect(y), y.connect(this.masterGain), v.start(m.currentTime), v.stop(m.currentTime + Math.max(0.05, a / 1e3)), v.onended = () => {
      v.disconnect(), y.disconnect();
    }, { state: d, started: !0 };
  }
  async decodeAndVerifyBlob(a, s) {
    const u = this.decodedCache.get(a), d = this.diagnosticsCache.get(a);
    if (u && d)
      return { buffer: u, diagnostics: d };
    const m = this.ensureGraph();
    if (!m)
      throw new Error("Web Audio API is unavailable in this environment");
    if (!s || s.size === 0)
      throw new Error("Audio file is empty (0 bytes)");
    const v = await U_(s), y = await m.decodeAudioData(v);
    if (!y || y.length === 0 || y.duration <= 0)
      throw new Error("Decoded audio buffer is empty");
    let x = 0;
    for (let I = 0; I < y.numberOfChannels; I++) {
      const _ = y.getChannelData(I), C = Math.max(1, Math.floor(_.length / 8192));
      for (let D = 0; D < _.length; D += C) {
        const w = Math.abs(_[D]);
        w > x && (x = w);
      }
    }
    const A = {
      durationSec: y.duration,
      sampleRate: y.sampleRate,
      numberOfChannels: y.numberOfChannels,
      length: y.length,
      peakAmplitude: x,
      hasNonSilentSamples: x > 1e-5
    };
    return this.decodedCache.set(a, y), this.diagnosticsCache.set(a, A), { buffer: y, diagnostics: A };
  }
  async playBlob(a, s, u, d = 1, m = 0) {
    const v = typeof d == "number" ? { gainValue: d, offsetSec: m } : d, y = await this.unlock(), x = this.ctx;
    if (!x || !this.masterGain)
      return { ok: !1, error: "Web Audio API is unavailable" };
    if (y === "suspended")
      return { ok: !1, error: "AudioContext is suspended (user interaction required)" };
    this.stopChannel(a);
    let A, I;
    try {
      const w = await this.decodeAndVerifyBlob(s, u);
      A = w.buffer, I = w.diagnostics;
    } catch (w) {
      return { ok: !1, error: w instanceof Error ? w.message : String(w) };
    }
    const _ = x.createBufferSource();
    _.buffer = A, _.playbackRate.value = Math.max(0.25, Math.min(4, v.playbackRate ?? 1));
    const C = Math.max(0, Math.min(A.duration - 1e-3, v.offsetSec ?? 0));
    v.loop && (_.loop = !0, v.loopStartSec !== void 0 && (_.loopStart = Math.max(0, v.loopStartSec)), v.loopEndSec !== void 0 && v.loopEndSec > (v.loopStartSec ?? 0) && (_.loopEnd = Math.min(A.duration, v.loopEndSec)));
    const D = x.createGain();
    return D.gain.setValueAtTime(
      Math.max(0, Math.min(2, v.gainValue ?? 1)),
      x.currentTime
    ), _.connect(D), D.connect(this.masterGain), !v.loop && v.durationSec !== void 0 && v.durationSec > 0 ? _.start(0, C, v.durationSec) : _.start(0, C), this.activeSources.set(a, {
      source: _,
      gain: D,
      startedAt: x.currentTime
    }), _.onended = () => {
      this.activeSources.get(a)?.source === _ && (_.disconnect(), D.disconnect(), this.activeSources.delete(a), v.onEnded?.());
    }, { ok: !0, diagnostics: I };
  }
  invalidate(a) {
    this.decodedCache.delete(a), this.diagnosticsCache.delete(a);
  }
  getChannelElapsedSec(a) {
    const s = this.activeSources.get(a);
    return !s || !this.ctx ? null : Math.max(0, this.ctx.currentTime - s.startedAt);
  }
  hasChannel(a) {
    return this.activeSources.has(a);
  }
  updateChannelGain(a, s) {
    const u = this.activeSources.get(a);
    !u || !this.ctx || u.gain.gain.setValueAtTime(
      Math.max(0, Math.min(2, s)),
      this.ctx.currentTime
    );
  }
  updateChannelRate(a, s) {
    const u = this.activeSources.get(a);
    u && (u.source.playbackRate.value = Math.max(0.25, Math.min(4, s)));
  }
  stopChannel(a) {
    const s = this.activeSources.get(a);
    if (s) {
      s.source.onended = null;
      try {
        s.source.stop();
      } catch {
      }
      s.source.disconnect(), s.gain.disconnect(), this.activeSources.delete(a);
    }
  }
  stopChannelsByPrefix(a) {
    for (const s of Array.from(this.activeSources.keys()))
      s.startsWith(a) && this.stopChannel(s);
  }
  stopAll() {
    for (const a of Array.from(this.activeSources.keys()))
      this.stopChannel(a);
  }
  dispose() {
    this.stopAll(), this.ctx && (this.ctx.close(), this.ctx = null, this.masterGain = null, this.analyser = null);
  }
}
const ni = new L_(), gm = xt.createContext(null), ko = /* @__PURE__ */ new Map(), Hh = /* @__PURE__ */ new Map();
async function H_(r, a) {
  const s = ko.get(r);
  if (s) return s;
  if (!a) return "./assets/" + encodeURIComponent(r);
  const u = Hh.get(r);
  if (u) return u;
  const d = a.get(r).then((m) => {
    if (!m) return;
    const v = URL.createObjectURL(m);
    return ko.set(r, v), v;
  }).catch(() => {
  }).finally(() => {
    Hh.delete(r);
  });
  return Hh.set(r, d), d;
}
function q_(r) {
  const a = xt.useContext(gm), s = r ? ko.get(r) : void 0, [u, d] = xt.useState(
    () => r && s ? { id: r, url: s } : void 0
  );
  if (xt.useEffect(() => {
    if (!r || !a) return;
    const m = ko.get(r);
    if (m) {
      d({ id: r, url: m });
      return;
    }
    let v = !1;
    return H_(r, a).then((y) => {
      y && !v && d({ id: r, url: y });
    }), () => {
      v = !0;
    };
  }, [r, a]), !!r)
    return a ? ko.get(r) ?? (u && u.id === r ? u.url : void 0) : "./assets/" + encodeURIComponent(r);
}
function Y_(r, a, s, u) {
  const d = xt.useContext(gm), m = xt.useRef(/* @__PURE__ */ new Map()), v = xt.useRef(s), y = xt.useRef(a);
  xt.useEffect(() => {
    const x = m.current;
    return () => {
      ni.stopChannelsByPrefix("timeline:"), x.clear();
    };
  }, []), xt.useEffect(() => {
    if (!r || !a || !d) return;
    const x = mf(r, a);
    if (x)
      for (const A of x.audioItems) {
        const I = r.assets[A.clip.assetId];
        I?.kind === "audio" && d.get(I.source.blobId).then((_) => {
          if (_)
            return ni.decodeAndVerifyBlob(I.source.blobId, _);
        }).catch(() => {
        });
      }
  }, [r, a, d]), xt.useEffect(() => {
    const x = m.current, A = y.current !== a;
    if (y.current = a, !u || !r || !a || !d || A) {
      x.size > 0 && (ni.stopChannelsByPrefix("timeline:"), x.clear()), v.current = s;
      return;
    }
    const I = mf(r, a);
    if (!I) {
      ni.stopChannelsByPrefix("timeline:"), x.clear(), v.current = s;
      return;
    }
    const _ = s - v.current, C = _ < -5 || _ > 300;
    v.current = s;
    const D = I.audioItems.some((L) => L.track.audio?.solo), w = /* @__PURE__ */ new Set();
    for (const L of I.audioItems) {
      const re = r.assets[L.clip.assetId];
      if (!re || re.kind !== "audio") continue;
      const { range: he, settings: ce } = L.clip, $ = s - he.startMs, me = he.endMs - s, ke = ce.sourceRange.endMs - ce.sourceRange.startMs, Be = $ * ce.playbackRate, Te = L.track.enabled && !L.track.audio?.muted && (!D || !!L.track.audio?.solo);
      if (!($ >= 0 && me > 0 && ke > 0 && (ce.loop || Be < ke) && !ce.muted && Te)) continue;
      w.add(L.clipId);
      const Ue = \`timeline:\${L.clipId}\`, $e = Math.min(
        1,
        ce.fadeInMs > 0 ? Math.max(0, $ / ce.fadeInMs) : 1,
        ce.fadeOutMs > 0 ? Math.max(0, me / ce.fadeOutMs) : 1
      ), Me = Math.max(0, Math.min(2, ce.volume * $e)), Re = x.get(L.clipId);
      if (!(!Re || Re.blobId !== re.source.blobId || Re.loop !== ce.loop || C || !Re.starting && !ni.hasChannel(Ue)) && Re) {
        Math.abs(Re.playbackRate - ce.playbackRate) > 1e-3 && (ni.updateChannelRate(Ue, ce.playbackRate), Re.playbackRate = ce.playbackRate), ni.updateChannelGain(Ue, Me), Re.lastSceneTimeMs = s;
        continue;
      }
      const Rt = ce.sourceRange.startMs + (ce.loop ? Be % ke : Be), Tt = Math.max(0, Rt / 1e3), ve = Math.max(
        0.01,
        (ce.sourceRange.endMs - Rt) / 1e3 / Math.max(0.25, ce.playbackRate)
      ), Ie = Math.max(0.01, me / 1e3), pe = ce.loop ? Ie : Math.min(Ie, ve), X = {
        clipId: L.clipId,
        blobId: re.source.blobId,
        playbackRate: ce.playbackRate,
        loop: ce.loop,
        lastSceneTimeMs: s,
        starting: !0
      };
      x.set(L.clipId, X), d.get(re.source.blobId).then((ge) => {
        const Fe = x.get(L.clipId);
        !ge || !Fe || Fe !== X || ni.playBlob(Ue, re.source.blobId, ge, {
          offsetSec: Tt,
          durationSec: pe,
          gainValue: Me,
          playbackRate: ce.playbackRate,
          loop: ce.loop,
          loopStartSec: ce.sourceRange.startMs / 1e3,
          loopEndSec: ce.sourceRange.endMs / 1e3
        }).finally(() => {
          x.get(L.clipId) === X && (X.starting = !1);
        });
      });
    }
    for (const L of Array.from(x.keys()))
      w.has(L) || (ni.stopChannel(\`timeline:\${L}\`), x.delete(L));
  }, [r, a, s, u, d]);
}
const V_ = (r) => r.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), Yy = (...r) => r.filter((a, s, u) => !!a && a.trim() !== "" && u.indexOf(a) === s).join(" ").trim();
var K_ = {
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
const G_ = xt.forwardRef(
  ({
    color: r = "currentColor",
    size: a = 24,
    strokeWidth: s = 2,
    absoluteStrokeWidth: u,
    className: d = "",
    children: m,
    iconNode: v,
    ...y
  }, x) => xt.createElement(
    "svg",
    {
      ref: x,
      ...K_,
      width: a,
      height: a,
      stroke: r,
      strokeWidth: u ? Number(s) * 24 / Number(a) : s,
      className: Yy("lucide", d),
      ...y
    },
    [
      ...v.map(([A, I]) => xt.createElement(A, I)),
      ...Array.isArray(m) ? m : [m]
    ]
  )
);
const Io = (r, a) => {
  const s = xt.forwardRef(
    ({ className: u, ...d }, m) => xt.createElement(G_, {
      ref: m,
      iconNode: a,
      className: Yy(\`lucide-\${V_(r)}\`, u),
      ...d
    })
  );
  return s.displayName = \`\${r}\`, s;
};
const X_ = [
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
], Z_ = Io("Bug", X_);
const Q_ = [
  ["path", { d: "M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z", key: "131961" }],
  ["path", { d: "M19 10v2a7 7 0 0 1-14 0v-2", key: "1vc78b" }],
  ["line", { x1: "12", x2: "12", y1: "19", y2: "22", key: "x3vr5v" }]
], $_ = Io("Mic", Q_);
const F_ = [
  ["rect", { x: "14", y: "4", width: "4", height: "16", rx: "1", key: "zuxfzm" }],
  ["rect", { x: "6", y: "4", width: "4", height: "16", rx: "1", key: "1okwgv" }]
], P_ = Io("Pause", F_);
const J_ = [["polygon", { points: "6 3 20 12 6 21 6 3", key: "1oa8hb" }]], W_ = Io("Play", J_);
const e1 = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
], ey = Io("RotateCcw", e1), t1 = 12, n1 = 1e3;
function i1(r, a) {
  if (!r)
    return { ok: !1, code: "unavailable", message: \`Activity run not initialized for built-in key \${a}\` };
  switch (a) {
    case "attempts":
      return { ok: !0, value: r.attempts };
    case "correctCount":
      return { ok: !0, value: r.correctCount };
    case "incorrectCount":
      return { ok: !0, value: r.incorrectCount };
    case "completed":
      return { ok: !0, value: r.status === "completed" };
    case "lastAnswer":
      return r.lastAnswer !== void 0 ? { ok: !0, value: r.lastAnswer } : { ok: !1, code: "unavailable", message: "No answer recorded yet" };
    case "selectedCount":
      return r.kind === "tapClick" ? { ok: !0, value: r.selectedIds.length } : r.kind === "multipleChoice" ? { ok: !0, value: r.selectedOptionIds.length } : { ok: !0, value: 0 };
    case "count":
      return r.kind === "counting" ? { ok: !0, value: r.count } : r.kind === "tapClick" ? { ok: !0, value: r.tapHistory.length } : { ok: !0, value: 0 };
    case "progress":
      return r.kind === "drawingTracing" ? { ok: !0, value: Math.round(r.coverage * 100) } : { ok: !0, value: r.status === "completed" ? 100 : 0 };
    case "accuracy":
      return r.kind === "drawingTracing" ? { ok: !0, value: Math.round(r.accuracy * 100) } : { ok: !0, value: r.attempts > 0 ? Math.round(r.correctCount / r.attempts * 100) : 0 };
    case "elapsedMs":
      return { ok: !0, value: 0 };
  }
}
function Co(r, a, s) {
  switch (r.kind) {
    case "literal":
      return { ok: !0, value: r.value };
    case "variable": {
      const u = a.variables[r.variableId];
      return u ? { ok: !0, value: s.variables[r.variableId] ?? u.initial } : { ok: !1, code: "missing-reference", message: \`Variable \${r.variableId} missing\` };
    }
    case "list": {
      const u = a.lists[r.listId];
      if (!u) return { ok: !1, code: "missing-reference", message: \`List \${r.listId} missing\` };
      const d = s.lists[r.listId] ?? u.initial;
      return { ok: !0, value: r.read === "length" ? d.length : d };
    }
    case "timer": {
      const u = a.timers[r.timerId];
      if (!u) return { ok: !1, code: "missing-reference", message: \`Timer \${r.timerId} missing\` };
      const d = s.timers[r.timerId] ?? { running: !1, elapsedMs: 0 };
      if (r.read === "running") return { ok: !0, value: d.running };
      if (r.read === "elapsed") return { ok: !0, value: d.elapsedMs };
      const m = u.endMs ?? u.initialMs;
      return { ok: !0, value: Math.max(0, m - d.elapsedMs) };
    }
    case "builtIn":
      return i1(s.activities[r.activityId], r.key);
  }
}
function su(r, a, s, u = 0) {
  if (u > t1)
    return { ok: !1, code: "limit-exceeded", message: "Condition nesting exceeds limit" };
  switch (r.kind) {
    case "not": {
      const d = su(r.child, a, s, u + 1);
      return d.ok ? { ok: !0, value: !d.value } : d;
    }
    case "all": {
      if (r.children.length === 0)
        return { ok: !1, code: "unsupported-operation", message: "Empty ALL condition group" };
      for (const d of r.children) {
        const m = su(d, a, s, u + 1);
        if (!m.ok) return m;
        if (!m.value) return { ok: !0, value: !1 };
      }
      return { ok: !0, value: !0 };
    }
    case "any": {
      if (r.children.length === 0)
        return { ok: !1, code: "unsupported-operation", message: "Empty ANY condition group" };
      for (const d of r.children) {
        const m = su(d, a, s, u + 1);
        if (!m.ok) return m;
        if (m.value) return { ok: !0, value: !0 };
      }
      return { ok: !0, value: !1 };
    }
    case "compare": {
      const d = Co(r.left, a, s);
      if (!d.ok) return d;
      const m = Co(r.right, a, s);
      if (!m.ok) return m;
      const v = d.value, y = m.value;
      if (r.op === "contains")
        return Array.isArray(v) ? { ok: !0, value: v.includes(y) } : typeof v == "string" && typeof y == "string" ? { ok: !0, value: v.includes(y) } : { ok: !1, code: "type-mismatch", message: "contains requires list or string" };
      if (typeof v != typeof y)
        return { ok: !1, code: "type-mismatch", message: \`Cannot compare \${typeof v} with \${typeof y}\` };
      switch (r.op) {
        case "eq":
          return { ok: !0, value: v === y };
        case "neq":
          return { ok: !0, value: v !== y };
        case "gt":
          return typeof v == "number" && typeof y == "number" ? { ok: !0, value: v > y } : { ok: !1, code: "type-mismatch", message: "gt requires numbers" };
        case "gte":
          return typeof v == "number" && typeof y == "number" ? { ok: !0, value: v >= y } : { ok: !1, code: "type-mismatch", message: "gte requires numbers" };
        case "lt":
          return typeof v == "number" && typeof y == "number" ? { ok: !0, value: v < y } : { ok: !1, code: "type-mismatch", message: "lt requires numbers" };
        case "lte":
          return typeof v == "number" && typeof y == "number" ? { ok: !0, value: v <= y } : { ok: !1, code: "type-mismatch", message: "lte requires numbers" };
      }
    }
  }
}
function Vy(r, a, s) {
  switch (r.type) {
    case "modifyVariable": {
      const u = a.variables[r.variableId];
      if (!u) return { ok: !1, code: "missing-reference", message: \`Variable \${r.variableId} not found\` };
      const d = s.variables[r.variableId] ?? u.initial, m = Co(r.value, a, s);
      if (!m.ok) return m;
      const v = m.value;
      if (r.op === "set") {
        if (typeof v != typeof u.initial)
          return { ok: !1, code: "type-mismatch", message: "Operand type mismatch" };
        let A = v;
        if (u.valueType === "number" && typeof A == "number") {
          if (!Number.isFinite(A)) return { ok: !1, code: "invalid-number", message: "Non-finite number" };
          u.min !== void 0 && (A = Math.max(u.min, A)), u.max !== void 0 && (A = Math.min(u.max, A));
        }
        return s.variables[r.variableId] = A, {
          ok: !0,
          value: {
            changed: d !== A,
            dataId: r.variableId,
            previous: d,
            next: A,
            reason: d === A ? "same-value" : void 0
          }
        };
      }
      if (u.valueType !== "number" || typeof d != "number" || typeof v != "number")
        return { ok: !1, code: "type-mismatch", message: "Arithmetic requires number variable and operand" };
      if (!Number.isFinite(v))
        return { ok: !1, code: "invalid-number", message: "Non-finite operand" };
      let y = d;
      if (r.op === "increase") y = d + v;
      else if (r.op === "decrease") y = d - v;
      else if (r.op === "multiply") y = d * v;
      else if (r.op === "divide") {
        if (v === 0) return { ok: !1, code: "division-by-zero", message: "Cannot divide by zero" };
        y = d / v;
      }
      if (!Number.isFinite(y) || Math.abs(y) > 1e12)
        return { ok: !1, code: "invalid-number", message: "Numeric overflow" };
      let x = y;
      return u.min !== void 0 && (x = Math.max(u.min, x)), u.max !== void 0 && (x = Math.min(u.max, x)), s.variables[r.variableId] = x, {
        ok: !0,
        value: {
          changed: d !== x,
          dataId: r.variableId,
          previous: d,
          next: x,
          numericDelta: x - d,
          reason: d === x ? "same-value" : void 0
        }
      };
    }
    case "resetVariable": {
      const u = a.variables[r.variableId];
      if (!u) return { ok: !1, code: "missing-reference", message: "Variable not found" };
      const d = s.variables[r.variableId] ?? u.initial;
      return s.variables[r.variableId] = u.initial, {
        ok: !0,
        value: {
          changed: d !== u.initial,
          dataId: r.variableId,
          previous: d,
          next: u.initial,
          reason: d === u.initial ? "same-value" : void 0
        }
      };
    }
    case "toggleVariable": {
      const u = a.variables[r.variableId];
      if (!u || u.valueType !== "boolean")
        return { ok: !1, code: "type-mismatch", message: "Toggle requires boolean variable" };
      const d = !!(s.variables[r.variableId] ?? u.initial), m = !d;
      return s.variables[r.variableId] = m, { ok: !0, value: { changed: !0, dataId: r.variableId, previous: d, next: m } };
    }
    case "modifyList": {
      const u = a.lists[r.listId];
      if (!u) return { ok: !1, code: "missing-reference", message: "List not found" };
      const d = [...s.lists[r.listId] ?? u.initial], m = [...d];
      if (r.op === "removeAt")
        return r.index < 0 || r.index >= d.length ? { ok: !1, code: "invalid-index", message: "List index out of bounds" } : (d.splice(r.index, 1), s.lists[r.listId] = d, { ok: !0, value: { changed: !0, dataId: r.listId, previous: m, next: d } });
      const v = Co(r.value, a, s);
      if (!v.ok) return v;
      const y = v.value;
      if (r.op === "append") {
        if (!u.allowDuplicates && d.includes(y))
          return { ok: !0, value: { changed: !1, dataId: r.listId, previous: m, next: d, reason: "duplicate-item" } };
        if (d.length >= n1)
          return { ok: !1, code: "limit-exceeded", message: "List item limit reached" };
        d.push(y);
      } else if (r.op === "removeValue") {
        const x = d.indexOf(y);
        if (x === -1)
          return { ok: !0, value: { changed: !1, dataId: r.listId, previous: m, next: d, reason: "missing-item" } };
        d.splice(x, 1);
      } else if (r.op === "insert") {
        if (r.index < 0 || r.index > d.length)
          return { ok: !1, code: "invalid-index", message: "Insert index out of bounds" };
        if (!u.allowDuplicates && d.includes(y))
          return { ok: !0, value: { changed: !1, dataId: r.listId, previous: m, next: d, reason: "duplicate-item" } };
        d.splice(r.index, 0, y);
      } else if (r.op === "replace") {
        if (r.index < 0 || r.index >= d.length)
          return { ok: !1, code: "invalid-index", message: "Replace index out of bounds" };
        d[r.index] = y;
      }
      return s.lists[r.listId] = d, { ok: !0, value: { changed: !0, dataId: r.listId, previous: m, next: d } };
    }
    case "clearList": {
      const u = a.lists[r.listId];
      if (!u) return { ok: !1, code: "missing-reference", message: "List not found" };
      const d = s.lists[r.listId] ?? u.initial;
      return s.lists[r.listId] = [], { ok: !0, value: { changed: d.length > 0, dataId: r.listId, previous: d, next: [] } };
    }
    case "resetList": {
      const u = a.lists[r.listId];
      if (!u) return { ok: !1, code: "missing-reference", message: "List not found" };
      const d = s.lists[r.listId] ?? u.initial;
      return s.lists[r.listId] = [...u.initial], { ok: !0, value: { changed: !0, dataId: r.listId, previous: d, next: [...u.initial] } };
    }
    case "timerControl": {
      if (!a.timers[r.timerId]) return { ok: !1, code: "missing-reference", message: "Timer not found" };
      const d = s.timers[r.timerId] ?? { running: !1, elapsedMs: 0 }, m = { ...d };
      return r.op === "start" || r.op === "resume" ? d.running = !0 : r.op === "pause" || r.op === "stop" ? d.running = !1 : r.op === "reset" && (d.running = !1, d.elapsedMs = 0), s.timers[r.timerId] = d, { ok: !0, value: { changed: !0, dataId: r.timerId, previous: m, next: { ...d } } };
    }
  }
}
function a1(r, a = "", s = "") {
  return r === void 0 ? \`\${a}—\${s}\` : Array.isArray(r) ? \`\${a}\${r.join(", ")}\${s}\` : \`\${a}\${String(r)}\${s}\`;
}
function ti(r) {
  if (typeof crypto < "u" && typeof crypto.randomUUID == "function")
    return \`\${r}_\${crypto.randomUUID().replace(/-/g, "").slice(0, 12)}\`;
  const a = Math.random().toString(36).slice(2, 10), s = Date.now().toString(36);
  return \`\${r}_\${s}\${a}\`;
}
function nr(r, a, s) {
  return Math.max(a, Math.min(s, r));
}
function Ne(r, a, s) {
  return r + (a - r) * s;
}
function um(r) {
  let a = r + 1831565813 | 0;
  return a = Math.imul(a ^ a >>> 15, a | 1), a ^= a + Math.imul(a ^ a >>> 7, a | 61), ((a ^ a >>> 14) >>> 0) / 4294967296;
}
function Mt(r, a) {
  const s = nr(a, 0, 1);
  if (r.length === 0) return 0;
  if (s <= r[0][0]) return r[0][1];
  for (let u = 1; u < r.length; u++) {
    const [d, m] = r[u - 1], [v, y] = r[u];
    if (s <= v) {
      const x = (s - d) / Math.max(1e-4, v - d), A = x * x * (3 - 2 * x);
      return Ne(m, y, A);
    }
  }
  return r[r.length - 1][1];
}
function r1(r, a) {
  if (!r) return [];
  const s = r.split(\`
\`), u = [];
  for (let d = 0; d < s.length; d++) {
    const m = s[d] ?? "";
    if (a === "line") {
      u.push({ text: m || " ", lineIndex: d });
      continue;
    }
    if (typeof Intl < "u" && "Segmenter" in Intl) {
      const v = new Intl.Segmenter(void 0, {
        granularity: a === "word" ? "word" : "grapheme"
      });
      for (const y of v.segment(m))
        u.push({ text: y.segment, lineIndex: d });
    } else if (a === "word")
      for (const v of m.split(/(\\s+)/))
        v && u.push({ text: v, lineIndex: d });
    else
      for (const v of Array.from(m))
        u.push({ text: v, lineIndex: d });
  }
  return u;
}
function s1(r, a, s) {
  const u = Array.from({ length: r }, (d, m) => m);
  if (a === "reverse") return u.reverse();
  if (a === "random")
    for (let d = u.length - 1; d > 0; d--) {
      const m = Math.floor(um(s + d * 31) * (d + 1)), v = u[d];
      u[d] = u[m], u[m] = v;
    }
  return u;
}
function l1(r, a, s, u, d) {
  switch (u.channel) {
    case "position": {
      const m = u.distance;
      if (u.mode === "custom")
        (u.axis === "x" || u.axis === "both") && (r.transform.position.x = Ne(u.startX, u.endX, d)), (u.axis === "y" || u.axis === "both") && (r.transform.position.y = Ne(u.startY, u.endY, d));
      else {
        const v = u.direction === "left" ? -m : u.direction === "right" ? m : 0, y = u.direction === "top" ? -m : u.direction === "bottom" ? m : 0, x = u.mode === "in" ? 1 - d : d;
        r.offsetX += v * x, r.offsetY += y * x;
      }
      break;
    }
    case "scale": {
      if (u.mode === "custom") {
        const m = Ne(u.startX / 100, u.endX / 100, d), v = Ne(u.startY / 100, u.endY / 100, d), y = a.scale?.x ?? 1, x = a.scale?.y ?? 1;
        r.transform.scale = {
          x: u.axis === "y" ? y : m,
          y: u.axis === "x" ? x : v
        };
      } else {
        const m = u.amountPct / 100, v = u.mode === "in" ? Ne(m, 1, d) : Ne(1, m, d);
        r.squashX *= v, r.squashY *= v;
      }
      break;
    }
    case "rotation": {
      if (u.mode === "custom")
        r.transform.rotationDeg = Ne(u.startDeg, u.endDeg, d);
      else {
        const m = u.direction === "ccw" ? -1 : 1, v = u.mode === "in" ? Ne(-m * u.amountDeg, 0, d) : Ne(0, m * u.amountDeg, d);
        r.offsetRotationDeg += v;
      }
      break;
    }
    case "size": {
      if (u.mode === "custom")
        r.transform.size = {
          width: u.axis === "y" ? a.size.width : Math.max(16, Ne(u.startW, u.endW, d)),
          height: u.axis === "x" ? a.size.height : Math.max(16, Ne(u.startH, u.endH, d))
        };
      else {
        const m = Math.max(0, u.amountPx), v = Math.max(16, a.size.width - m), y = Math.max(16, a.size.height - m);
        r.transform.size = {
          width: u.mode === "in" ? Ne(v, a.size.width, d) : Ne(a.size.width, v, d),
          height: u.mode === "in" ? Ne(y, a.size.height, d) : Ne(a.size.height, y, d)
        };
      }
      break;
    }
    case "opacity": {
      if (u.mode === "custom")
        r.opacity = nr(Ne(u.startPct / 100, u.endPct / 100, d), 0, 1);
      else {
        const m = nr(u.amountPct / 100, 0, 1), v = u.mode === "in" ? Ne(m, 1, d) : Ne(1, m, d);
        r.opacity = nr(s * v, 0, 1);
      }
      break;
    }
  }
}
function u1(r, a, s) {
  const u = a.distance ?? 200, d = a.amount ?? 1, m = a.presetId.split(".").pop() ?? "";
  if (a.category === "enter") {
    switch (m) {
      case "burst":
        r.squashX *= Mt([[0, 0.35], [0.65, 1.15 * d], [1, 1]], s), r.squashY *= Mt([[0, 0.35], [0.65, 1.15 * d], [1, 1]], s), r.opacity *= Mt([[0, 0], [0.4, 1], [1, 1]], s);
        break;
      case "ignite":
        r.squashX *= Mt([[0, 0.85], [0.5, 1.08 * d], [1, 1]], s), r.squashY *= Mt([[0, 0.85], [0.5, 1.08 * d], [1, 1]], s), r.offsetRotationDeg += Math.sin(s * Math.PI * 3) * (1 - s) * 6 * d, r.opacity *= Mt([[0, 0], [0.45, 0.65], [1, 1]], s);
        break;
      case "sweep":
        r.offsetX += Ne(-u, 0, s), r.opacity *= s;
        break;
      case "slam":
        r.offsetY += Mt([[0, -u], [0.7, 0], [1, 0]], s), r.squashY *= Mt([[0, 1], [0.7, 0.85], [1, 1]], s), r.squashX *= Mt([[0, 1], [0.7, 1.1], [1, 1]], s);
        break;
      case "descend":
        r.offsetY += Ne(-u, 0, s), r.opacity *= s;
        break;
      case "magnify":
        r.squashX *= Ne(1.5 * d, 1, s), r.squashY *= Ne(1.5 * d, 1, s), r.opacity *= s;
        break;
      case "glide":
        r.offsetX += Ne(-u, 0, s), r.opacity *= s;
        break;
      case "drop":
        r.offsetY += Mt([[0, -u], [0.6, 0], [0.8, -0.12 * u], [1, 0]], s);
        break;
      case "reveal":
        r.squashX *= Ne(0.95, 1, s), r.squashY *= Ne(0.95, 1, s), r.opacity *= s;
        break;
      case "rise":
        r.offsetY += Ne(u, 0, s), r.opacity *= s;
        break;
      case "tip":
        r.offsetRotationDeg += Ne(-25 * d, 0, s), r.opacity *= s;
        break;
      case "feather":
        r.offsetX += Mt([[0, -0.2 * u], [0.5, 0.1 * u], [1, 0]], s), r.offsetY += Mt([[0, -0.5 * u], [0.5, -0.2 * u], [1, 0]], s), r.offsetRotationDeg += Mt([[0, -8], [0.5, 4], [1, 0]], s), r.opacity *= s;
        break;
    }
    return;
  }
  if (a.category === "cycle") {
    const v = Math.max(1, Math.round(a.repeatCount ?? 1)), y = s * v % 1 === 0 && s > 0 ? s >= 1 ? 1 : 0 : s * v % 1;
    switch (m) {
      case "crank":
        r.offsetRotationDeg += Mt([[0, 0], [0.35, 20 * d], [0.7, -10 * d], [1, 0]], y);
        break;
      case "press":
        r.squashX *= Mt([[0, 1], [0.5, 0.9], [1, 1]], y), r.squashY *= Mt([[0, 1], [0.5, 0.85], [1, 1]], y);
        break;
      case "pop":
        r.squashX *= Mt([[0, 1], [0.4, 1.2 * d], [0.75, 0.96], [1, 1]], y), r.squashY *= Mt([[0, 1], [0.4, 1.2 * d], [0.75, 0.96], [1, 1]], y);
        break;
      case "scoot":
        r.offsetX += Mt([[0, 0], [0.5, 0.25 * u], [1, 0]], y);
        break;
      case "spin":
        r.offsetRotationDeg += 360 * v * s;
        break;
      case "flip":
        r.squashX *= Mt([[0, 1], [0.5, -1], [1, 1]], y);
        break;
      case "tick":
        r.offsetRotationDeg += Mt([[0, 0], [0.25, 12 * d], [0.5, 0], [0.75, -12 * d], [1, 0]], y);
        break;
      case "creep":
        r.offsetX += Mt([[0, 0], [0.4, 0.15 * u], [0.7, 0.2 * u], [1, 0]], y);
        break;
      case "float":
        r.offsetY += Mt([[0, 0], [0.5, -0.25 * u], [1, 0]], y);
        break;
      case "orbit": {
        const x = 0.25 * u, A = y * Math.PI * 2;
        r.offsetX += Math.sin(A) * x, r.offsetY += (1 - Math.cos(A)) * x;
        break;
      }
      case "breathe": {
        const x = Mt([[0, 1], [0.5, 1.06 * d], [1, 1]], y);
        r.squashX *= x, r.squashY *= x, r.opacity *= Mt([[0, 1], [0.5, 0.85], [1, 1]], y);
        break;
      }
      case "pulse": {
        const x = Mt([[0, 1], [0.5, 1.12 * d], [1, 1]], y);
        r.squashX *= x, r.squashY *= x;
        break;
      }
    }
    return;
  }
  if (a.category === "exit")
    switch (m) {
      case "launch":
        r.offsetY += Ne(0, -u, s), r.squashX *= Ne(1, 0.8, s), r.squashY *= Ne(1, 0.8, s), r.opacity *= 1 - s;
        break;
      case "vanish":
        r.opacity *= 1 - s;
        break;
      case "flick":
        r.offsetRotationDeg += Mt([[0, 0], [0.35, -12], [1, 35]], s), r.offsetX += Ne(0, 0.5 * u, s), r.offsetY += Ne(0, -0.2 * u, s), r.opacity *= 1 - s;
        break;
      case "swipe":
        r.offsetX += Ne(0, u, s), r.opacity *= 1 - s;
        break;
      case "poof":
        r.squashX *= Ne(1, 1.3 * d, s), r.squashY *= Ne(1, 1.3 * d, s), r.opacity *= 1 - s;
        break;
      case "deflate":
        r.squashX *= Ne(1, 0.35, s), r.squashY *= Ne(1, 0.15, s), r.opacity *= 1 - s;
        break;
      case "fling":
        r.offsetX += Ne(0, u, s), r.offsetY += Ne(0, -0.5 * u, s), r.offsetRotationDeg += Ne(0, 90, s), r.opacity *= 1 - s;
        break;
      case "splat":
        r.squashX *= Ne(1, 1.25, s), r.squashY *= Ne(1, 0.15, s), r.opacity *= 1 - s;
        break;
      case "evaporate":
        r.offsetY += Ne(0, -0.3 * u, s), r.squashX *= Ne(1, 1.12, s), r.squashY *= Ne(1, 1.12, s), r.opacity *= 1 - s;
        break;
      case "recede":
        r.squashX *= Ne(1, 0.4, s), r.squashY *= Ne(1, 0.4, s), r.opacity *= 1 - s;
        break;
      case "sink":
        r.offsetY += Ne(0, u, s), r.opacity *= 1 - s;
        break;
      case "tumble":
        r.offsetX += Ne(0, 0.5 * u, s), r.offsetY += Ne(0, 0.5 * u, s), r.offsetRotationDeg += Ne(0, 180, s), r.opacity *= 1 - s;
        break;
    }
}
function o1(r, a, s, u) {
  const d = s.animateBy ?? "character", m = s.order ?? (s.category === "text-exit" ? "reverse" : "forward"), v = nr(s.stagger ?? 0.55, 0, 0.85), y = s.amount ?? 1, x = s.presetId.split(".").pop() ?? "", A = s.category === "text-exit", I = r1(r, d);
  if (I.length === 0) return [];
  const _ = s1(I.length, m, s.seed), C = Math.max(1, I.length - 1), D = Math.max(10, a);
  return I.map((w, L) => {
    const re = _[L], he = I.length === 1 ? 0 : re / C * v, ce = nr((u - he) / Math.max(0.01, 1 - v), 0, 1), $ = A ? 1 - ce : ce, me = um(s.seed + L * 97);
    let ke = 0, Be = 0, Te = 0, ye = 1, Ue = $;
    switch (x) {
      case "typewriter":
      case "scritto":
        Ue = $ >= 0.5 ? 1 : 0;
        break;
      case "magnify":
        ye = Ne(1.6 * y, 1, $);
        break;
      case "rise":
        Be = Ne(0.7 * D * y, 0, $);
        break;
      case "glitch-rise":
        Be = Ne(0.7 * D * y, 0, $), ke = $ < 0.85 ? (me - 0.5) * 0.4 * D * (1 - $) : 0, Ue = $ < 0.3 && me > 0.5 ? 0.2 : $;
        break;
      case "arc":
        ke = Math.sin($ * Math.PI) * 0.5 * D * (1 - $), Be = Ne(0.8 * D, 0, $), Te = Ne(-18, 0, $);
        break;
      case "cartoon":
        ye = Mt([[0, 0.4], [0.65, 1.2], [1, 1]], $), Te = Ne(-12, 0, $), Ue = nr($ * 2, 0, 1);
        break;
      case "error":
        ke = Math.sin($ * Math.PI * 4) * 0.25 * D * (1 - $), Ue = $;
        break;
      case "focus":
      case "soft-focus":
      case "random-focus":
        ye = Ne(0.9, 1, $);
        break;
      case "slide":
        ke = Ne(-0.8 * D * y, 0, $);
        break;
      case "twist":
        Te = Ne(-65 * y, 0, $), ye = Ne(0.7, 1, $);
        break;
      case "spring":
        Be = Mt([[0, 0.9 * D], [0.6, -0.15 * D], [0.85, 0.05 * D], [1, 0]], $);
        break;
      case "domino":
        Te = Ne(-80 * y, 0, $);
        break;
      case "domino-glide":
        Te = Ne(-80 * y, 0, $), ke = Ne(-0.4 * D, 0, $);
        break;
      case "swoop":
        ke = Ne(-1.2 * D, 0, $), Be = Math.sin($ * Math.PI) * -0.5 * D;
        break;
      case "glitch":
        ke = $ < 0.9 ? (me - 0.5) * 0.5 * D * (1 - $) : 0, Be = $ < 0.9 ? (um(s.seed + L * 53) - 0.5) * 0.3 * D * (1 - $) : 0;
        break;
      case "rain":
      case "random-rain":
        Be = Ne(-1.5 * D * y, 0, $);
        break;
      case "word-spin":
      case "spin":
        Te = Ne(x === "word-spin" ? 180 : 360, 0, $);
        break;
      case "pivot":
        Te = Ne(-45, 0, $);
        break;
      case "popcorn":
        ye = Mt([[0, 0.2], [0.65, 1.3], [1, 1]], $);
        break;
      case "vortex":
        ke = Math.cos($ * Math.PI * 2) * 0.8 * D * (1 - $), Be = Math.sin($ * Math.PI * 2) * 0.8 * D * (1 - $), Te = Ne(240, 0, $);
        break;
      case "moonwalk":
        ke = Mt([[0, 0.8 * D], [0.7, -0.15 * D], [1, 0]], $);
        break;
      case "evaporate":
        Be = Ne(0.5 * D, 0, $), ye = Ne(1.15, 1, $);
        break;
      case "snap-zoom":
        ye = Mt([[0, 2], [0.7, 0.9], [1, 1]], $);
        break;
      case "typequake":
        Be = Math.sin($ * Math.PI * 3) * 0.25 * D * (1 - $), Te = Math.cos($ * Math.PI * 3) * 10 * (1 - $);
        break;
      case "grand-finale":
        ye = Mt([[0, 0.3], [0.6, 1.25], [1, 1]], $), Te = Ne((me - 0.5) * 40, 0, $);
        break;
      case "spotlight":
        ye = Mt([[0, 0.85], [0.5, 1.15], [1, 1]], $);
        break;
      case "pulse-train":
        ye = Mt([[0, 1], [0.5, 1.25], [1, 1]], $), Ue = 1;
        break;
      case "aftershock":
        ke = Math.sin($ * Math.PI * 4) * 0.3 * D * (1 - $), Be = Math.cos($ * Math.PI * 3) * 0.2 * D * (1 - $);
        break;
      case "scootch":
        ke = Mt([[0, -0.6 * D], [0.5, -0.2 * D], [1, 0]], $);
        break;
      case "fall":
        Be = Mt([[0, -1 * D], [0.75, 0.1 * D], [1, 0]], $);
        break;
    }
    return {
      text: w.text,
      lineIndex: w.lineIndex,
      offsetX: ke,
      offsetY: Be,
      rotationDeg: Te,
      scale: ye,
      opacity: nr(Ue, 0, 1)
    };
  });
}
function c1(r, a, s, u, d, m, v, y, x = 24) {
  const A = u.kind === "preset" && u.category === "cycle" ? nr(d, 0, 1) : v(m, nr(d, 0, 1));
  if (u.kind === "basic") {
    l1(r, a, s, u, A);
    return;
  }
  if (u.category === "text-enter" || u.category === "text-exit") {
    y !== void 0 && (r.textUnits = o1(y, x, u, A));
    return;
  }
  u1(r, u, A);
}
const f1 = [
  { id: "easeIn", label: "Ease in", x1: 0.42, y1: 0, x2: 1, y2: 1 },
  { id: "easeOut", label: "Ease out", x1: 0, y1: 0, x2: 0.58, y2: 1 },
  { id: "easeInOut", label: "Ease in and out", x1: 0.42, y1: 0, x2: 0.58, y2: 1 },
  { id: "easeInBack", label: "Ease in back", x1: 0.36, y1: 0, x2: 0.66, y2: -0.56 },
  { id: "easeOutBack", label: "Ease out back", x1: 0.34, y1: 1.56, x2: 0.64, y2: 1 },
  { id: "easeInOutBack", label: "Ease in and out back", x1: 0.68, y1: -0.6, x2: 0.32, y2: 1.6 }
];
function Ky(r) {
  if (!r) return { kind: "linear" };
  if (typeof r != "string") return r;
  if (r === "hold") return { kind: "hold" };
  if (r === "linear") return { kind: "linear" };
  const a = f1.find((s) => s.id === r);
  return a ? {
    kind: "bezier",
    x1: a.x1,
    y1: a.y1,
    x2: a.x2,
    y2: a.y2,
    presetId: a.id
  } : { kind: "linear" };
}
function d1(r, a, s, u, d) {
  const m = Math.max(0, Math.min(1, d));
  if (m === 0) return 0;
  if (m === 1) return 1;
  if (r === a && s === u) return m;
  const v = Math.max(0, Math.min(1, r)), y = Math.max(0, Math.min(1, s)), x = (w) => {
    const L = 1 - w;
    return 3 * L * L * w * v + 3 * L * w * w * y + w * w * w;
  }, A = (w) => {
    const L = 1 - w;
    return 3 * L * L * v + 6 * L * w * (y - v) + 3 * w * w * (1 - y);
  }, I = (w) => {
    const L = 1 - w;
    return 3 * L * L * w * a + 3 * L * w * w * u + w * w * w;
  };
  let _ = m, C = 0, D = 1;
  for (let w = 0; w < 8; w++) {
    const re = x(_) - m;
    if (Math.abs(re) < 1e-6) return I(_);
    re < 0 ? C = _ : D = _;
    const he = A(_);
    if (Math.abs(he) > 1e-5) {
      const ce = _ - re / he;
      if (ce > C && ce < D) {
        _ = ce;
        continue;
      }
    }
    _ = 0.5 * (C + D);
  }
  for (let w = 0; w < 16; w++) {
    const re = x(_) - m;
    if (Math.abs(re) < 1e-6) break;
    re < 0 ? C = _ : D = _, _ = 0.5 * (C + D);
  }
  return I(_);
}
function ty(r, a, s, u, d) {
  const m = Math.max(0.1, r), v = Math.max(1, a), y = Math.max(0, s), x = Number.isFinite(u) ? u : 0, A = Math.max(0, d);
  if (A === 0) return 0;
  const I = Math.sqrt(v / m), _ = y / (2 * Math.sqrt(v * m)), C = -1;
  let D = 0;
  if (_ < 1 - 1e-4) {
    const w = I * Math.sqrt(1 - _ * _), L = C, re = (x + _ * I * C) / w;
    D = Math.exp(-_ * I * A) * (L * Math.cos(w * A) + re * Math.sin(w * A));
  } else if (Math.abs(_ - 1) <= 1e-4) {
    const w = C, L = x + I * C;
    D = Math.exp(-I * A) * (w + L * A);
  } else {
    const w = Math.sqrt(_ * _ - 1), L = -I * (_ - w), re = -I * (_ + w), he = (x - L * C) / (re - L);
    D = (C - he) * Math.exp(L * A) + he * Math.exp(re * A);
  }
  return 1 + D;
}
function h1(r, a, s) {
  const u = Math.max(0, Math.min(1, a));
  if (u <= 0) return 0;
  if (u >= 1) return 1;
  const d = Math.max(1e-3, s), m = ty(r.mass, r.stiffness, r.damping, r.initialVelocity, u * d), v = ty(r.mass, r.stiffness, r.damping, r.initialVelocity, d), y = 3 * u * u - 2 * u * u * u, x = m + (1 - v) * y;
  return Number.isFinite(x) ? x : u;
}
function m1(r, a, s = 1) {
  const u = Math.max(0, Math.min(1, a)), d = Ky(r);
  switch (d.kind) {
    case "hold":
      return u >= 1 ? 1 : 0;
    case "linear":
      return u;
    case "bezier":
      return d1(d.x1, d.y1, d.x2, d.y2, u);
    case "spring":
      return h1(d, u, s);
  }
}
const Gy = [
  {
    id: "kids-rounded",
    name: "Kids Rounded",
    cornerRadius: 24,
    fill: "#6C5CE7",
    stroke: "#4B3CC4",
    strokeWidth: 3,
    textColor: "#FFFFFF",
    fontFamily: "Inter, system-ui, sans-serif",
    fontSize: 34,
    fontWeight: 700,
    shadowEnabled: !0,
    shadowColor: "rgba(45, 34, 130, 0.38)",
    shadowOffsetY: 6,
    shadowBlur: 0,
    paddingX: 28,
    paddingY: 16
  },
  {
    id: "pill",
    name: "Pill",
    cornerRadius: 999,
    fill: "#0EA5E9",
    stroke: "transparent",
    strokeWidth: 0,
    textColor: "#FFFFFF",
    fontFamily: "Inter, system-ui, sans-serif",
    fontSize: 32,
    fontWeight: 700,
    shadowEnabled: !0,
    shadowColor: "rgba(14, 165, 233, 0.35)",
    shadowOffsetY: 8,
    shadowBlur: 18,
    paddingX: 32,
    paddingY: 16
  },
  {
    id: "soft",
    name: "Soft",
    cornerRadius: 18,
    fill: "#EDE9FE",
    stroke: "#DDD6FE",
    strokeWidth: 2,
    textColor: "#4C1D95",
    fontFamily: "Inter, system-ui, sans-serif",
    fontSize: 32,
    fontWeight: 600,
    shadowEnabled: !1,
    shadowColor: "rgba(0, 0, 0, 0.15)",
    shadowOffsetY: 4,
    shadowBlur: 10,
    paddingX: 24,
    paddingY: 14
  },
  {
    id: "outline",
    name: "Outline",
    cornerRadius: 16,
    fill: "rgba(255, 255, 255, 0.04)",
    stroke: "#A78BFA",
    strokeWidth: 3,
    textColor: "#F5F3FF",
    fontFamily: "Inter, system-ui, sans-serif",
    fontSize: 32,
    fontWeight: 600,
    shadowEnabled: !1,
    shadowColor: "rgba(0, 0, 0, 0.2)",
    shadowOffsetY: 4,
    shadowBlur: 12,
    paddingX: 24,
    paddingY: 14
  },
  {
    id: "solid",
    name: "Solid",
    cornerRadius: 14,
    fill: "#10B981",
    stroke: "transparent",
    strokeWidth: 0,
    textColor: "#FFFFFF",
    fontFamily: "Inter, system-ui, sans-serif",
    fontSize: 32,
    fontWeight: 700,
    shadowEnabled: !0,
    shadowColor: "rgba(16, 185, 129, 0.32)",
    shadowOffsetY: 6,
    shadowBlur: 14,
    paddingX: 24,
    paddingY: 14
  },
  {
    id: "playful",
    name: "Playful",
    cornerRadius: 28,
    fill: "#F59E0B",
    stroke: "#B45309",
    strokeWidth: 4,
    textColor: "#1F2937",
    fontFamily: "Inter, system-ui, sans-serif",
    fontSize: 34,
    fontWeight: 800,
    shadowEnabled: !0,
    shadowColor: "rgba(180, 83, 9, 0.45)",
    shadowOffsetY: 7,
    shadowBlur: 0,
    paddingX: 28,
    paddingY: 16
  },
  {
    id: "gradient",
    name: "Gradient",
    cornerRadius: 22,
    fill: "#EC4899",
    gradientTo: "#8B5CF6",
    stroke: "rgba(255, 255, 255, 0.28)",
    strokeWidth: 2,
    textColor: "#FFFFFF",
    fontFamily: "Inter, system-ui, sans-serif",
    fontSize: 32,
    fontWeight: 700,
    shadowEnabled: !0,
    shadowColor: "rgba(139, 92, 246, 0.4)",
    shadowOffsetY: 8,
    shadowBlur: 18,
    paddingX: 28,
    paddingY: 16
  },
  {
    id: "minimal",
    name: "Minimal",
    cornerRadius: 10,
    fill: "#27272A",
    stroke: "#3F3F46",
    strokeWidth: 1,
    textColor: "#FAFAFA",
    fontFamily: "Inter, system-ui, sans-serif",
    fontSize: 28,
    fontWeight: 500,
    shadowEnabled: !1,
    shadowColor: "rgba(0, 0, 0, 0.25)",
    shadowOffsetY: 2,
    shadowBlur: 6,
    paddingX: 20,
    paddingY: 12
  }
], Xy = new Map(
  Gy.map((r) => [r.id, r])
);
function p1(r) {
  return !!(r && Xy.has(r));
}
function v1(r) {
  return Xy.get(r) ?? Gy[0];
}
function g1(r, a) {
  const s = a ?? r.styleId, u = v1(s), d = !!(a && a !== r.styleId);
  return {
    styleId: s,
    cornerRadius: !d && r.cornerRadius !== void 0 ? r.cornerRadius : u.cornerRadius,
    fill: !d && r.fill !== void 0 ? r.fill : u.fill,
    gradientTo: !d && r.gradientTo !== void 0 ? r.gradientTo : u.gradientTo,
    stroke: !d && r.stroke !== void 0 ? r.stroke : u.stroke,
    strokeWidth: !d && r.strokeWidth !== void 0 ? r.strokeWidth : u.strokeWidth,
    textColor: !d && r.textColor !== void 0 ? r.textColor : u.textColor,
    fontFamily: r.fontFamily ?? u.fontFamily,
    fontSize: r.fontSize ?? u.fontSize,
    fontWeight: r.fontWeight ?? u.fontWeight,
    shadowEnabled: !d && r.shadowEnabled !== void 0 ? r.shadowEnabled : u.shadowEnabled,
    shadowColor: u.shadowColor,
    shadowOffsetY: u.shadowOffsetY,
    shadowBlur: u.shadowBlur,
    paddingX: r.paddingX ?? u.paddingX,
    paddingY: r.paddingY ?? u.paddingY
  };
}
const y1 = {
  slow: 4,
  normal: 8,
  fast: 12
};
function om(r, a) {
  const s = r.frames?.length ? r.frames : r.sequence.map((x, A) => ({ id: \`\${A}\`, poseId: x, weight: 1 }));
  if (s.length === 0) return;
  const u = s.reduce((x, A) => x + Math.max(0.1, A.weight), 0), d = y1[r.speed] ?? 8, m = Math.max(200, s.length * 1e3 / d), v = Math.max(0, a) % m / m * u;
  let y = 0;
  for (const x of s)
    if (y += Math.max(0.1, x.weight), v < y) return x.poseId;
  return s[s.length - 1].poseId;
}
const b1 = {
  slow: 1,
  normal: 2,
  fast: 3
}, _1 = {
  slow: 3,
  normal: 6,
  fast: 9
};
function ul(r, a, s) {
  return m1(r, a, s);
}
function Nn(r, a, s) {
  return r + (a - r) * s;
}
function vo(r, a) {
  const s = r.filter((d) => typeof d.value == "number" && Number.isFinite(d.value)).sort((d, m) => d.timeMs - m.timeMs), u = s[0];
  if (!(!u || a < u.timeMs)) {
    if (a === u.timeMs) return Number(u.value);
    for (let d = 1; d < s.length; d++) {
      const m = s[d - 1], v = s[d];
      if (a <= v.timeMs) {
        const y = Math.max(1e-3, (v.timeMs - m.timeMs) / 1e3), x = ul(
          m.easingToNext,
          (a - m.timeMs) / Math.max(1, v.timeMs - m.timeMs),
          y
        );
        return Nn(Number(m.value), Number(v.value), x);
      }
    }
    return Number(s[s.length - 1].value);
  }
}
function ny(r, a) {
  const s = r.filter((d) => typeof d.value == "string" && d.value.startsWith("{")).sort((d, m) => d.timeMs - m.timeMs), u = s[0];
  if (!(!u || a < u.timeMs))
    try {
      if (a === u.timeMs) return JSON.parse(String(u.value));
      for (let d = 1; d < s.length; d++) {
        const m = s[d - 1], v = s[d];
        if (a <= v.timeMs) {
          if (Ky(m.easingToNext).kind === "hold")
            return a >= v.timeMs ? JSON.parse(String(v.value)) : JSON.parse(String(m.value));
          const y = Math.max(1e-3, (v.timeMs - m.timeMs) / 1e3), x = ul(
            m.easingToNext,
            (a - m.timeMs) / Math.max(1, v.timeMs - m.timeMs),
            y
          ), A = JSON.parse(String(m.value)), I = JSON.parse(String(v.value));
          if (m.spatial?.outgoingSegmentMode === "cubic") {
            const _ = m.spatial.outgoing ?? { x: 0, y: 0 }, C = v.spatial?.incoming ?? { x: 0, y: 0 }, D = { x: A.x + _.x, y: A.y + _.y }, w = { x: I.x + C.x, y: I.y + C.y }, L = 1 - x;
            return {
              x: L ** 3 * A.x + 3 * L ** 2 * x * D.x + 3 * L * x ** 2 * w.x + x ** 3 * I.x,
              y: L ** 3 * A.y + 3 * L ** 2 * x * D.y + 3 * L * x ** 2 * w.y + x ** 3 * I.y
            };
          }
          return { x: Nn(A.x, I.x, x), y: Nn(A.y, I.y, x) };
        }
      }
      return JSON.parse(String(s[s.length - 1].value));
    } catch {
      return;
    }
}
function S1(r, a, s) {
  return !/^#[0-9a-f]{6}$/i.test(r) || !/^#[0-9a-f]{6}$/i.test(a) ? s >= 1 ? a : r : "#" + [1, 3, 5].map(
    (u) => Math.round(Nn(parseInt(r.slice(u, u + 2), 16), parseInt(a.slice(u, u + 2), 16), s)).toString(16).padStart(2, "0")
  ).join("").toUpperCase();
}
function iy(r, a) {
  const s = r.filter((d) => typeof d.value == "string" && d.value.startsWith("{")).sort((d, m) => d.timeMs - m.timeMs), u = s[0];
  if (!(!u || a < u.timeMs))
    try {
      if (a === u.timeMs)
        return JSON.parse(String(u.value));
      for (let d = 1; d < s.length; d++) {
        const m = s[d - 1], v = s[d];
        if (a <= v.timeMs) {
          const y = Math.max(1e-3, (v.timeMs - m.timeMs) / 1e3), x = ul(
            m.easingToNext,
            (a - m.timeMs) / Math.max(1, v.timeMs - m.timeMs),
            y
          ), A = JSON.parse(String(m.value)), I = JSON.parse(String(v.value));
          return {
            color: S1(A.color, I.color, x),
            opacity: Math.max(0, Math.min(1, Nn(A.opacity, I.opacity, x))),
            width: A.width !== void 0 && I.width !== void 0 ? Math.max(0, Nn(A.width, I.width, x)) : A.width ?? I.width
          };
        }
      }
      return JSON.parse(String(s[s.length - 1].value));
    } catch {
      return;
    }
}
function x1(r, a) {
  const s = r.filter((d) => typeof d.value == "number" && Number.isFinite(d.value)).sort((d, m) => d.timeMs - m.timeMs), u = s[0];
  if (u) {
    if (a <= u.timeMs) return Number(u.value);
    for (let d = 1; d < s.length; d++) {
      const m = s[d], v = s[d - 1];
      if (a <= m.timeMs) return Nn(Number(v.value), Number(m.value), ul(v.easingToNext, (a - v.timeMs) / Math.max(1, m.timeMs - v.timeMs), Math.max(1e-3, (m.timeMs - v.timeMs) / 1e3)));
    }
    return Number(s[s.length - 1].value);
  }
}
function cm(r, a, s) {
  if (typeof r == "number" && typeof a == "number")
    return Number.isFinite(r) && Number.isFinite(a) ? Nn(r, a, s) : s >= 1 ? a : r;
  if (Array.isArray(r) && Array.isArray(a))
    return r.map(
      (u, d) => d < a.length ? cm(u, a[d], s) : u
    );
  if (r && a && typeof r == "object" && typeof a == "object") {
    const u = {}, d = r, m = a;
    for (const v of Object.keys(d))
      u[v] = v in m ? cm(d[v], m[v], s) : d[v];
    return u;
  }
  return s >= 1 ? a : r;
}
function T1(r, a) {
  const s = r.filter((d) => typeof d.value == "string" && d.value.startsWith("{")).sort((d, m) => d.timeMs - m.timeMs), u = s[0];
  if (u)
    try {
      if (a <= u.timeMs) return JSON.parse(String(u.value));
      for (let d = 1; d < s.length; d++) {
        const m = s[d - 1], v = s[d];
        if (a <= v.timeMs) {
          const y = Math.max(1e-3, (v.timeMs - m.timeMs) / 1e3), x = ul(
            m.easingToNext,
            (a - m.timeMs) / Math.max(1, v.timeMs - m.timeMs),
            y
          ), A = JSON.parse(String(m.value)), I = JSON.parse(String(v.value));
          return cm(A, I, x);
        }
      }
      return JSON.parse(String(s[s.length - 1].value));
    } catch {
      return;
    }
}
function A1(r, a) {
  const s = r.filter((d) => typeof d.value == "string" && d.value.length > 0).sort((d, m) => d.timeMs - m.timeMs);
  let u;
  for (const d of s)
    if (d.timeMs <= a) u = String(d.value);
    else break;
  return u;
}
function E1(r, a) {
  const s = [];
  for (const D of r)
    if (D.command.kind === "M" || D.command.kind === "L")
      s.push(D.command.to);
    else if (D.command.kind === "Q") {
      const w = s[s.length - 1] ?? { x: 0, y: 0 }, L = D.command.control, re = D.command.to;
      for (let he = 1; he <= 8; he++) {
        const ce = he / 8, $ = 1 - ce;
        s.push({
          x: $ * $ * w.x + 2 * $ * ce * L.x + ce * ce * re.x,
          y: $ * $ * w.y + 2 * $ * ce * L.y + ce * ce * re.y
        });
      }
    } else if (D.command.kind === "C") {
      const w = s[s.length - 1] ?? { x: 0, y: 0 }, { control1: L, control2: re, to: he } = D.command;
      for (let ce = 1; ce <= 12; ce++) {
        const $ = ce / 12, me = 1 - $;
        s.push({
          x: me ** 3 * w.x + 3 * me ** 2 * $ * L.x + 3 * me * $ ** 2 * re.x + $ ** 3 * he.x,
          y: me ** 3 * w.y + 3 * me ** 2 * $ * L.y + 3 * me * $ ** 2 * re.y + $ ** 3 * he.y
        });
      }
    }
  if (s.length === 0) return { point: { x: 0, y: 0 }, angleDeg: 0 };
  if (s.length === 1) return { point: s[0], angleDeg: 0 };
  const u = [0];
  let d = 0;
  for (let D = 1; D < s.length; D++)
    d += Math.hypot(s[D].x - s[D - 1].x, s[D].y - s[D - 1].y), u.push(d);
  if (d <= 0) return { point: s[0], angleDeg: 0 };
  const m = Math.max(0, Math.min(1, a)) * d;
  let v = 0;
  for (let D = 1; D < u.length; D++)
    if (u[D] >= m) {
      v = D - 1;
      break;
    }
  const y = s[v], x = s[Math.min(s.length - 1, v + 1)], A = u[v], I = Math.max(1e-4, u[Math.min(u.length - 1, v + 1)] - A), _ = (m - A) / I, C = Math.atan2(x.y - y.y, x.x - y.x) * 180 / Math.PI;
  return {
    point: { x: Nn(y.x, x.x, _), y: Nn(y.y, x.y, _) },
    angleDeg: C
  };
}
function k1(r, a) {
  if (a >= 1) return r;
  if (a <= 0) return "";
  if (typeof Intl < "u" && "Segmenter" in Intl) {
    const u = new Intl.Segmenter(void 0, { granularity: "grapheme" }), d = Array.from(u.segment(r), (v) => v.segment), m = Math.floor(d.length * a);
    return d.slice(0, m).join("");
  }
  const s = Array.from(r);
  return s.slice(0, Math.floor(s.length * a)).join("");
}
function $c(r, a, s, u, d, m, v, y) {
  const x = d > 0 ? Math.max(0, Math.min(1, u / d)) : 1, A = s.schedule.timing.kind === "range" ? s.schedule.timing.easing : "linear", I = ul(A, x, Math.max(1e-3, d / 1e3));
  if (!(m && s.endBehavior === "restore"))
    switch (s.category) {
      case "motion": {
        const _ = s.spec;
        if (_.type === "move") {
          let C = r.transform.position.x, D = r.transform.position.y;
          if (_.destination.kind === "point")
            C = _.destination.position.x, D = _.destination.position.y;
          else if (_.destination.kind === "object") {
            const w = v.objects[_.destination.objectId];
            w && (C = w.transform.position.x + _.destination.offset.x, D = w.transform.position.y + _.destination.offset.y);
          } else if (_.destination.kind === "direction") {
            const w = _.destination.angleDeg * Math.PI / 180;
            C += Math.cos(w) * _.destination.distance, D += Math.sin(w) * _.destination.distance;
          }
          if (r.transform.position = {
            x: Nn(r.transform.position.x, C, I),
            y: Nn(r.transform.position.y, D, I)
          }, _.animationId && !m) {
            const w = v.animations[_.animationId];
            if (w && w.sequence.length >= 2) {
              const L = om(w, u);
              L && (r.appearanceBlend = void 0, r.poseId = L);
            }
          }
        } else if (_.type === "rotate") {
          const C = _.direction === "ccw" ? -1 : 1, D = _.mode === "by" ? r.transform.rotationDeg + C * _.angleDeg : _.angleDeg;
          r.transform.rotationDeg = Nn(r.transform.rotationDeg, D, I);
        } else if (_.type === "scale") {
          const C = _.mode === "by" ? r.transform.size.width * _.scaleX : a.size.width * _.scaleX, D = _.mode === "by" ? r.transform.size.height * _.scaleY : a.size.height * _.scaleY;
          r.transform.size = {
            width: Nn(r.transform.size.width, C, I),
            height: Nn(r.transform.size.height, D, I)
          };
        } else if (_.type === "flip")
          I >= 0.5 && (_.axis === "horizontal" ? r.transform.flipX = !r.transform.flipX : r.transform.flipY = !r.transform.flipY);
        else if (_.type === "returnToPosition") {
          const C = _.targetKind === "point" && _.point ? _.point : a.position;
          r.transform.position = {
            x: Nn(r.transform.position.x, C.x, I),
            y: Nn(r.transform.position.y, C.y, I)
          };
        } else if (_.type === "bounce" && !m) {
          const C = b1[_.speed], D = u * C / 1e3;
          if (_.direction === "horizontal") {
            if (r.offsetX += Math.sin(2 * Math.PI * D) * _.distance, _.squashStretch) {
              const w = 1 - 0.12 * Math.cos(2 * Math.PI * D);
              r.squashX *= w, r.squashY *= 1 / w;
            }
          } else {
            const w = _.direction === "down" ? 1 : -1;
            if (r.offsetY += w * Math.abs(Math.sin(Math.PI * D)) * _.distance, _.squashStretch) {
              const L = 1 - 0.12 * Math.cos(2 * Math.PI * D);
              r.squashY *= L, r.squashX *= 1 / L;
            }
          }
        } else if (_.type === "shake" && !m) {
          const C = _1[_.speed], D = u * C / 1e3, w = Math.min(1, u / 50, Math.max(0, (d - u) / 100)), L = Math.sin(2 * Math.PI * D) * _.distance * w;
          (_.axis === "horizontal" || _.axis === "both") && (r.offsetX += L), (_.axis === "vertical" || _.axis === "both") && (r.offsetY += L), _.axis === "rotation" && (r.offsetRotationDeg += L * 0.5);
        } else if (_.type === "moveAlongPath") {
          const C = E1(_.segments, I);
          r.transform.position = C.point, _.orientToPath && (r.transform.rotationDeg = C.angleDeg);
        }
        break;
      }
      case "appearance": {
        const _ = s.spec;
        if (_.type === "show" || _.type === "hide") {
          const C = _.type === "show", D = C ? I : 1 - I;
          if (r.visible = C || !m && _.transition.kind !== "instant", !m && _.transition.kind === "fade" && (r.opacity *= D), !m && (_.transition.kind === "scale" || _.transition.kind === "pop")) {
            const w = _.transition.kind === "pop" ? Math.max(0.01, D + Math.sin(D * Math.PI) * 0.38) : Nn(0.05, 1, D);
            r.squashX *= w, r.squashY *= w;
          }
          if (!m && _.transition.kind === "slide") {
            const w = 1 - D, L = _.transition.direction;
            L === "left" || L === "right" ? r.offsetX += w * a.size.width * (L === "left" ? -1 : 1) : r.offsetY += w * a.size.height * (L === "up" ? -1 : 1);
          }
        } else if (_.type === "changeOpacity") {
          const C = s.channelTracks.find((L) => L.property === "opacity")?.keyframes, D = s.schedule.timing, w = C && x1(C, (D.kind === "range" ? D.range.startMs : D.atMs) + u);
          r.opacity = w === void 0 ? _.transition.kind === "instant" ? _.opacity : Nn(r.opacity, _.opacity, I) : Math.max(0, Math.min(1, w));
        } else if (_.type === "changeColor") {
          const C = v.objects[r.objectId], D = C && (C.kind === "text" || C.kind === "shape") ? C.appearance.fills.find((L) => L.enabled)?.paint : void 0, w = r.overrideColor ?? (D?.kind === "solid" ? D.color : void 0);
          _.transition.kind === "fade" && !m && w && /^#[0-9a-f]{6}$/i.test(w) && /^#[0-9a-f]{6}$/i.test(_.color) ? r.overrideColor = "#" + [1, 3, 5].map((L) => Math.round(Nn(parseInt(w.slice(L, L + 2), 16), parseInt(_.color.slice(L, L + 2), 16), I)).toString(16).padStart(2, "0")).join("") : (_.transition.kind === "instant" || I >= 0.5 || m) && (r.overrideColor = _.color);
        } else if (_.type === "changeImage") {
          const C = v.objects[r.objectId], D = r.overrideAssetId ?? (C?.kind === "image" ? C.assetId : void 0);
          _.transition.kind === "fade" && D && D !== _.assetId && !m ? (r.appearanceBlend = { kind: "image", from: D, progress: I }, r.overrideAssetId = _.assetId) : (_.transition.kind === "instant" || I >= 0.5 || m) && (r.appearanceBlend = void 0, r.overrideAssetId = _.assetId);
        } else if (_.type === "changePose") {
          const C = s.channelTracks.find((D) => D.property === "pose")?.keyframes;
          if (C && C.length > 0) {
            const D = s.schedule.timing, w = (D.kind === "range" ? D.range.startMs : D.atMs) + u, L = A1(C, w);
            if (L) {
              r.appearanceBlend = void 0;
              const re = v.objects[r.objectId];
              if (re?.kind === "button" && p1(L))
                r.overrideButtonStyleId = L;
              else if (v.poses[L])
                r.poseId = L;
              else {
                const he = re && (re.kind === "character" || re.kind === "artwork" || re.kind === "image") ? v.assets[re.assetId] : void 0;
                he && (he.kind === "character" || he.kind === "artwork" || he.kind === "image") && he.defaultPoseId && (r.poseId = he.defaultPoseId);
              }
            }
          } else {
            const D = r.poseId;
            _.transition.kind === "fade" && D && D !== _.poseId && !m ? (r.appearanceBlend = { kind: "pose", from: D, progress: I }, r.poseId = _.poseId) : (_.transition.kind === "instant" || I >= 0.5 || m) && (r.appearanceBlend = void 0, r.poseId = _.poseId);
          }
        } else _.type === "changeText" ? r.overrideText = _.transition.kind === "reveal" ? k1(_.text, I) : _.text : _.type === "highlight" && !m && (r.highlight = {
          priority: y,
          style: _.style,
          color: _.color,
          intensity: _.intensity * (_.style === "pulse" ? 0.6 + 0.4 * Math.cos(2 * Math.PI * u / 800) : 1),
          width: _.width ?? 4
        });
        break;
      }
      case "character": {
        const _ = v.animations[s.spec.animationId];
        if (_ && _.sequence.length >= 2)
          if (m) {
            if (s.endBehavior === "hold") {
              const C = _.frames?.length ? _.frames : null;
              r.appearanceBlend = void 0, r.poseId = C ? C[C.length - 1].poseId : _.sequence[_.sequence.length - 1];
            }
          } else {
            const C = Math.max(0.25, Math.min(3, s.spec.speedMultiplier ?? 1)), D = om(_, u * C);
            D && (r.appearanceBlend = void 0, r.poseId = D);
          }
        break;
      }
      case "style": {
        const _ = v.objects[r.objectId], C = _?.kind === "text" ? _.text : _?.kind === "button" ? _.button.label : void 0, D = _?.kind === "text" ? _.style.fontSize : _?.kind === "button" ? _.button.fontSize ?? 32 : 24;
        c1(
          r,
          a,
          _?.opacity ?? 1,
          s.spec,
          x,
          A,
          ul,
          C,
          D
        );
        break;
      }
    }
}
function M1(r, a, s, u = 0, d = []) {
  const m = r.scenes[a];
  if (!m) return {};
  const v = {};
  for (const x of Object.values(r.objects)) {
    if (!x || x.sceneId !== a) continue;
    const A = Lh(r, x.id), I = A ? A.kind === "visual" && A.indefinite ? s >= A.range.startMs : s >= A.range.startMs && s < A.range.endMs : !0;
    let _;
    if (x.kind === "character" || x.kind === "artwork" || x.kind === "image") {
      const C = r.assets[x.assetId], D = C && (C.kind === "character" || C.kind === "artwork" || C.kind === "image") ? C.defaultPoseId : void 0;
      _ = x.poseOverrideId ?? D;
    }
    v[x.id] = {
      objectId: x.id,
      visible: x.initiallyVisible && I,
      inClipLifetime: I,
      transform: structuredClone(x.transform),
      opacity: x.opacity,
      offsetX: 0,
      offsetY: 0,
      offsetRotationDeg: 0,
      squashX: 1,
      squashY: 1,
      poseId: _,
      ...x.kind === "button" ? { overrideButtonStyleId: x.button.styleId } : {}
    };
  }
  let y = 0;
  for (const x of m.scheduledActionOrder) {
    const A = r.actions[x];
    if (!A || !A.enabled || A.target.kind !== "object" || !A.name.startsWith("Property:")) continue;
    const I = A.target.objectId, _ = v[I];
    if (!_ || !_.inClipLifetime) continue;
    let C = s;
    if (A.schedule.kind === "objectTime") {
      const D = Lh(r, A.schedule.ownerObjectId);
      if (!D) continue;
      C = s - D.range.startMs;
    }
    for (const D of A.channelTracks)
      if (D.keyframes.length !== 0) {
        if (D.property === "position") {
          const w = ny(D.keyframes, C);
          w && (_.transform.position = w);
        } else if (D.property === "scale") {
          const w = ny(D.keyframes, C);
          w && (_.transform.scale = w);
        } else if (D.property === "rotation") {
          const w = vo(D.keyframes, C);
          w !== void 0 && (_.transform.rotationDeg = w);
        } else if (D.property === "width") {
          const w = vo(D.keyframes, C);
          w !== void 0 && (_.transform.size = { ..._.transform.size, width: Math.max(16, w) });
        } else if (D.property === "height") {
          const w = vo(D.keyframes, C);
          w !== void 0 && (_.transform.size = { ..._.transform.size, height: Math.max(16, w) });
        } else if (D.property === "opacity") {
          const w = vo(D.keyframes, C);
          w !== void 0 && (_.opacity = Math.max(0, Math.min(1, w)));
        } else if (D.property === "cornerRadius") {
          const w = vo(D.keyframes, C);
          w !== void 0 && (_.overrideCornerRadius = Math.max(0, w));
        } else if (D.property === "fill") {
          const w = iy(D.keyframes, C);
          w && (_.overrideColor = w.color);
        } else if (D.property === "stroke") {
          const w = iy(D.keyframes, C);
          w && (_.overrideStrokeColor = w.color, w.width !== void 0 && (_.overrideStrokeWidth = w.width));
        }
      }
  }
  for (const x of m.scheduledActionOrder) {
    const A = r.actions[x];
    if (!A || !A.enabled || A.target.kind !== "object" || A.name.startsWith("Property:")) continue;
    const I = A.target.objectId, _ = v[I], C = r.objects[I];
    if (!_ || !C || !_.inClipLifetime) continue;
    let D = s;
    if (A.schedule.kind === "objectTime") {
      const w = Lh(r, A.schedule.ownerObjectId);
      if (!w) continue;
      D = s - w.range.startMs;
    }
    if (A.schedule.timing.kind === "instant")
      D >= A.schedule.timing.atMs && $c(_, C.transform, A, 1, 1, !0, r, ++y);
    else {
      const { startMs: w, endMs: L } = A.schedule.timing.range, re = A.category === "style" && (A.spec.kind === "basic" && A.spec.mode === "in" || A.spec.kind === "preset" && (A.spec.category === "enter" || A.spec.category === "text-enter"));
      if (D >= w) {
        const ce = Math.min(D - w, L - w), $ = Math.max(1, L - w), me = D >= L;
        $c(_, C.transform, A, ce, $, me, r, ++y);
      } else if (re) {
        const ce = Math.max(1, L - w);
        $c(_, C.transform, A, 0, ce, !1, r, ++y);
      }
      const he = Math.max(w, D);
      for (const ce of A.channelTracks) {
        if (!ce.property.startsWith("effect:") || ce.keyframes.length === 0) continue;
        const $ = ce.property.slice(7);
        if (!$) continue;
        const me = T1(ce.keyframes, he);
        me && (_.effectParamOverrides ??= {}, _.effectParamOverrides[$] = me);
      }
    }
  }
  for (const x of d) {
    const A = x.targetObjectId ?? (x.action.target.kind === "object" ? x.action.target.objectId : void 0);
    if (!A) continue;
    const I = v[A], _ = r.objects[A];
    if (!I || !_) continue;
    const C = Math.max(0, u - x.startedAtFeedbackMs), D = Math.max(1, x.endAtFeedbackMs - x.startedAtFeedbackMs), w = u >= x.endAtFeedbackMs;
    $c(I, _.transform, x.action, C, D, w, r, ++y);
  }
  return v;
}
function O1(r, a, s) {
  const u = r.scenes[a];
  if (!u || u.background.kind !== "asset") return;
  const d = r.assets[u.background.assetId], m = d && (d.kind === "character" || d.kind === "artwork" || d.kind === "image") ? d.defaultPoseId : void 0;
  let v = u.background.poseOverrideId ?? m;
  for (const y of u.scheduledActionOrder) {
    const x = r.actions[y];
    if (!x || !x.enabled || x.target.kind !== "scene" || x.target.sceneId !== a || x.schedule.timing.kind !== "range") continue;
    const { startMs: A, endMs: I } = x.schedule.timing.range;
    if (s < A) continue;
    const _ = s >= I, C = Math.min(s - A, I - A);
    if (x.category === "character" && x.spec.type === "playAnimation") {
      const D = r.animations[x.spec.animationId];
      if (D && D.sequence.length >= 2)
        if (_) {
          if (x.endBehavior === "hold") {
            const w = D.frames?.length ? D.frames : null;
            v = w ? w[w.length - 1].poseId : D.sequence[D.sequence.length - 1];
          }
        } else {
          const w = Math.max(0.25, Math.min(3, x.spec.speedMultiplier ?? 1));
          v = om(D, C * w) ?? v;
        }
    } else x.category === "appearance" && x.spec.type === "changePose" && (!_ || x.endBehavior === "hold") && (v = x.spec.poseId);
  }
  return v;
}
const ay = 32, ry = 256;
function w1(r, a) {
  if (r.kind !== a.kind) return !1;
  switch (r.kind) {
    case "sceneStarted":
    case "sceneEnded":
      return !0;
    case "objectTapped":
      return a.kind === "objectTapped" && r.objectId === a.objectId;
    case "activityActivated":
    case "answerSubmitted":
    case "activityCompleted":
    case "hintRequested":
    case "activityReset":
    case "activityRetried":
      return "activityId" in a && r.activityId === a.activityId;
    case "validationResult":
      return a.kind === "validationResult" && r.activityId === a.activityId && r.result === a.result;
    case "activityInput":
      return a.kind === "activityInput" && r.activityId === a.activityId && r.event === a.event;
    case "timerElapsed":
      return a.kind === "timerElapsed" && r.timerId === a.timerId;
    case "variableChanged":
      return a.kind === "variableChanged" && r.variableId === a.variableId;
  }
}
function C1(r, a) {
  switch (r.execution) {
    case "everyEvent":
      return null;
    case "oncePerAttempt":
      return \`attempt:\${r.id}:\${a.attemptId ?? a.activationId ?? a.sceneId}\`;
    case "oncePerActivation":
      return \`activation:\${r.id}:\${a.activationId ?? a.sceneId}\`;
    case "oncePerSession":
      return \`session:\${r.id}\`;
  }
}
function ga(r, a, s, u = {}) {
  if (s.generation !== a.generation)
    return { blockingFeedbackPending: !1, admittedActions: 0 };
  if (s.depth > ay)
    return u.onTrace?.({
      timestampMs: s.feedbackTimeMs,
      kind: "error",
      summary: \`Causal depth limit (\${ay}) reached for \${s.payload.kind}\`
    }), { blockingFeedbackPending: !1, admittedActions: 0 };
  u.onTrace?.({
    timestampMs: s.feedbackTimeMs,
    kind: "event",
    summary: \`Event \${s.payload.kind} (depth \${s.depth})\`
  });
  const d = Object.values(r.rules).filter((y) => !!(y && y.sceneId === s.sceneId && y.enabled)).sort((y, x) => x.priority !== y.priority ? x.priority - y.priority : y.id.localeCompare(x.id));
  let m = 0, v = !1;
  for (const y of d) {
    if (m >= ry) break;
    if (!w1(y.trigger, s.payload)) continue;
    const x = C1(y, s);
    if (x) {
      if (a.completedExecutionKeys.includes(x)) continue;
      a.completedExecutionKeys.push(x);
    }
    let A = !0;
    if (y.condition) {
      const _ = su(y.condition, r, a);
      if (!_.ok) {
        u.onTrace?.({
          timestampMs: s.feedbackTimeMs,
          kind: "error",
          summary: \`Rule "\${y.name}" condition error: \${_.message}\`
        });
        continue;
      }
      A = _.value;
    }
    u.onTrace?.({
      timestampMs: s.feedbackTimeMs,
      kind: "rule",
      summary: \`Rule "\${y.name}" -> \${A ? "then" : "otherwise"}\`
    });
    const I = A ? y.then : y.otherwise;
    for (const _ of I) {
      let C = 0;
      for (const D of _.actionIds) {
        if (m >= ry) break;
        const w = r.actions[D];
        if (!w || !w.enabled) continue;
        m += 1;
        const L = w.schedule.kind === "event" ? w.schedule.delayMs : 0, re = w.schedule.timing.kind === "range" ? w.schedule.timing.range.endMs - w.schedule.timing.range.startMs : 0, he = s.feedbackTimeMs + L + (_.mode === "sequence" ? C : 0), ce = he + re;
        if (_.wait === "all" && re > 0 && (v = !0), _.mode === "sequence" && (C += L + re), w.category === "data") {
          const $ = Vy(w.spec, r, a);
          $.ok && $.value.changed && w.spec.type === "modifyVariable" && u.onVariableChanged?.(w.spec.variableId, s.sceneId, s.depth + 1);
        } else if (w.category === "audio")
          u.onAudioAction?.(w);
        else if (w.category === "navigation")
          u.onNavigationAction?.(w);
        else if (w.category === "activity")
          u.onActivityAction?.(w, s.activityId);
        else {
          const $ = w.target.kind === "eventObject" ? s.objectId : w.target.kind === "object" ? w.target.objectId : void 0;
          u.onSpawnVisualAction?.(
            {
              action: w,
              targetObjectId: $,
              startedAtFeedbackMs: he,
              endAtFeedbackMs: ce
            },
            _.wait
          );
        }
        u.onTrace?.({
          timestampMs: s.feedbackTimeMs,
          kind: "action",
          summary: \`Admitted \${w.category}:\${w.name}\`
        });
      }
    }
  }
  return { blockingFeedbackPending: v, admittedActions: m };
}
function I1(r, a, s, u, d = {}) {
  const m = u.depth ?? 0;
  for (const v of s) {
    const y = r.actions[v];
    if (!(!y || !y.enabled)) {
      if (y.category === "navigation") {
        d.onNavigationAction?.(y);
        return;
      }
      if (y.category === "audio")
        d.onAudioAction?.(y);
      else if (y.category === "data") {
        const x = Vy(y.spec, r, a);
        x.ok && x.value.changed && y.spec.type === "modifyVariable" && d.onVariableChanged?.(y.spec.variableId, u.sceneId, m + 1);
      } else if (y.category === "activity")
        d.onActivityAction?.(y, u.activityId);
      else {
        const x = y.schedule.kind === "event" ? y.schedule.delayMs : 0, A = u.feedbackTimeMs + x, I = y.schedule.timing.kind === "range" ? Math.max(0, y.schedule.timing.range.endMs - y.schedule.timing.range.startMs) : 0, _ = A + I, C = y.target.kind === "eventObject" ? u.objectId : y.target.kind === "object" ? y.target.objectId : void 0;
        d.onSpawnVisualAction?.(
          {
            action: y,
            targetObjectId: C,
            startedAtFeedbackMs: A,
            endAtFeedbackMs: _
          },
          "all"
        );
      }
      d.onTrace?.({
        timestampMs: u.feedbackTimeMs,
        kind: "action",
        summary: \`Admitted \${y.category}:\${y.name}\`
      });
    }
  }
}
function nl(r) {
  return qy(r);
}
function fm(r) {
  return r.validation.kind === "correctObjects" ? r.validation.correctObjectIds.length : r.selection.requiredCount ?? 0;
}
function qh(r, a, s) {
  if (s.includes(a)) return a;
  const u = (v) => Object.values(r.objects).find(
    (y) => !!(y && y.kind === "group" && y.childIds.includes(v))
  );
  let d = a;
  const m = /* @__PURE__ */ new Set();
  for (; d && !m.has(d); ) {
    m.add(d);
    const v = u(d);
    if (!v) break;
    if (s.includes(v.id)) return v.id;
    d = v.id;
  }
  return null;
}
function sy(r, a) {
  const s = [...r];
  let u = a || 1;
  for (let d = s.length - 1; d > 0; d--) {
    u = u * 1664525 + 1013904223 >>> 0;
    const m = u % (d + 1), v = s[d];
    s[d] = s[m], s[m] = v;
  }
  return s;
}
function ly(r, a) {
  let s = a.normalizeUnicode !== !1 ? r.normalize("NFC") : r;
  return a.ignoreWhitespace ? s = s.trim().replace(/\\s+/g, " ") : s = s.trim(), a.caseSensitive || (s = s.toLocaleLowerCase(a.language || void 0), a.normalizeUnicode !== !1 && (s = s.normalize("NFC"))), s;
}
function R1(r) {
  const a = r.trim();
  if (!/^-?[0-9]+(?:\\.[0-9]+)?$/u.test(a)) return null;
  const s = Number(a);
  return Number.isFinite(s) ? s : null;
}
function uy(r, a, s) {
  for (const u of a)
    if (u.kind === "number") {
      const d = R1(r);
      if (d !== null && Math.abs(d - u.value) <= u.tolerance) return !0;
    } else {
      const d = ly(r, s), m = ly(u.value, s);
      if (d === m) return !0;
    }
  return !1;
}
function Zy(r, a) {
  const s = (r % 360 + 360) % 360, u = (a % 360 + 360) % 360, d = Math.abs(s - u);
  return Math.min(d, 360 - d);
}
function Yh(r, a, s) {
  const u = {
    activityId: r.id,
    activationId: ti("actv"),
    attemptId: ti("att"),
    status: "active",
    attempts: 0,
    correctCount: 0,
    incorrectCount: 0,
    enabledObjectIds: [...r.questionObjectIds],
    startedAtFeedbackMs: s
  };
  switch (r.kind) {
    case "tapClick":
      return {
        ...u,
        kind: "tapClick",
        selectedIds: [],
        tapHistory: [],
        exploredIds: [],
        revealedIds: [],
        acceptedOrder: [],
        tentativeOrder: [],
        failureCount: 0,
        beforeExecuted: !1,
        completedExecuted: !1
      };
    case "multipleChoice": {
      const d = r.config.options.map((m) => m.id);
      return {
        ...u,
        kind: "multipleChoice",
        selectedOptionIds: [],
        optionOrder: r.config.shuffle ? sy(d, a) : d
      };
    }
    case "dragDrop":
      return { ...u, kind: "dragDrop", placements: [] };
    case "matchPairs":
      return { ...u, kind: "matchPairs", connections: [] };
    case "arrangeOrder":
      return {
        ...u,
        kind: "arrangeOrder",
        currentOrder: r.config.shuffle ? sy(r.config.itemIds, a) : [...r.config.itemIds]
      };
    case "fillBlanks":
      return { ...u, kind: "fillBlanks", responses: {} };
    case "counting":
      return { ...u, kind: "counting", count: 0, countedIds: [] };
    case "drawingTracing":
      return { ...u, kind: "drawingTracing", strokes: [], coverage: 0, accuracy: 0 };
    case "coloring":
      return { ...u, kind: "coloring", regionColors: {} };
    case "voiceAnswer":
      return { ...u, kind: "voiceAnswer", phase: "ready" };
    case "puzzle":
      return {
        ...u,
        kind: "puzzle",
        placements: r.config.pieces.map((d, m) => ({
          objectId: d.objectId,
          position: r.config.shuffle ? { x: 240 + m % 4 * 220, y: 740 } : { x: d.targetPosition.x - 160, y: d.targetPosition.y },
          rotationDeg: 0,
          locked: !1
        }))
      };
    case "interactiveStory":
      return { ...u, kind: "interactiveStory", selectedChoiceIds: [] };
  }
}
function D1(r, a, s) {
  const u = [];
  for (const y of a)
    for (const x of y.segments)
      x.command.to && u.push(x.command.to);
  const d = r.flatMap((y) => y.points);
  if (u.length === 0 || d.length === 0)
    return { coverage: 0, accuracy: 0 };
  let m = 0;
  for (const y of u)
    d.some((A) => Math.hypot(A.x - y.x, A.y - y.y) <= s * 2) && m++;
  let v = 0;
  for (const y of d)
    u.some((A) => Math.hypot(y.x - A.x, y.y - A.y) <= s * 2) && v++;
  return {
    coverage: m / u.length,
    accuracy: v / d.length
  };
}
function N1(r, a, s) {
  if (a.status !== "active" && a.status !== "feedback") return a;
  if (r.kind === "tapClick" && a.kind === "tapClick" && s.kind === "tapObject") {
    if (!r.config.objectIds.includes(s.objectId)) return a;
    const u = nl(r.config);
    if (u === "explore") {
      if (!(r.config.repeatVisits ?? !0) && a.exploredIds.includes(s.objectId)) return a;
      const x = [...a.tapHistory, s.objectId], A = a.exploredIds.includes(s.objectId) ? a.exploredIds : [...a.exploredIds, s.objectId];
      return { ...a, tapHistory: x, exploredIds: A, lastAnswer: s.objectId };
    }
    if (u === "reveal") {
      const y = r.config.repeatVisits ?? !1, x = a.revealedIds ?? [];
      if (!y && x.includes(s.objectId)) return a;
      const A = [...a.tapHistory, s.objectId], I = x.includes(s.objectId) ? x : [...x, s.objectId];
      return { ...a, tapHistory: A, revealedIds: I, lastAnswer: s.objectId };
    }
    if (u === "tapInOrder") {
      const y = r.config.validation.kind === "sequence" ? r.config.validation.objectIds : r.config.objectIds, x = [...a.acceptedOrder ?? []], A = y[x.length], I = [...a.tapHistory, s.objectId];
      return A && s.objectId === A ? (x.push(s.objectId), {
        ...a,
        tapHistory: I,
        acceptedOrder: x,
        lastResult: x.length === y.length ? "correct" : "partial",
        lastAnswer: s.objectId
      }) : {
        ...a,
        tapHistory: I,
        failureCount: (a.failureCount ?? 0) + 1,
        lastResult: "incorrect",
        lastAnswer: s.objectId
      };
    }
    if (u === "trigger") {
      const y = [...a.tapHistory, s.objectId], x = a.exploredIds.includes(s.objectId) ? a.exploredIds : [...a.exploredIds, s.objectId];
      return { ...a, tapHistory: y, exploredIds: x, lastAnswer: s.objectId };
    }
    const d = [...a.tapHistory, s.objectId], m = a.exploredIds.includes(s.objectId) ? a.exploredIds : [...a.exploredIds, s.objectId];
    let v = [...a.selectedIds];
    if (u === "selectOne" || r.config.selection.mode === "single")
      v = r.config.selection.allowDeselect && v.includes(s.objectId) ? [] : [s.objectId];
    else if (u === "selectMultiple" || r.config.selection.mode === "multiple")
      if (v.includes(s.objectId))
        v = v.filter((y) => y !== s.objectId);
      else {
        const y = fm(r.config), x = y > 0 ? y : r.config.selection.limit;
        (!x || v.length < x) && v.push(s.objectId);
      }
    return { ...a, selectedIds: v, tapHistory: d, exploredIds: m, lastAnswer: s.objectId };
  }
  if (r.kind === "multipleChoice" && a.kind === "multipleChoice" && s.kind === "selectOption") {
    if (!r.config.options.some((m) => m.id === s.optionId)) return a;
    let d = [...a.selectedOptionIds];
    if (r.config.selection.mode === "single")
      d = r.config.selection.allowDeselect && d.includes(s.optionId) ? [] : [s.optionId];
    else if (d.includes(s.optionId) && r.config.selection.allowDeselect)
      d = d.filter((m) => m !== s.optionId);
    else if (!d.includes(s.optionId)) {
      const m = r.config.selection.limit;
      (!m || d.length < m) && d.push(s.optionId);
    }
    return { ...a, selectedOptionIds: d, lastAnswer: s.optionId };
  }
  if (r.kind === "dragDrop" && a.kind === "dragDrop") {
    if (s.kind === "placeDraggable") {
      if (!r.config.draggableIds.includes(s.draggableId)) return a;
      const u = r.config.targets.find((v) => v.objectId === s.targetId);
      if (!u) return a;
      const d = a.placements.filter((v) => v.targetId === s.targetId);
      if (u.capacity !== void 0 && d.length >= u.capacity)
        return a;
      const m = a.placements.filter((v) => v.sourceId !== s.draggableId);
      return {
        ...a,
        placements: [...m, { sourceId: s.draggableId, targetId: s.targetId }],
        lastAnswer: \`\${s.draggableId}->\${s.targetId}\`
      };
    }
    if (s.kind === "removePlacement")
      return {
        ...a,
        placements: a.placements.filter((u) => u.sourceId !== s.draggableId)
      };
  }
  if (r.kind === "matchPairs" && a.kind === "matchPairs") {
    if (s.kind === "connectPair") {
      if (!r.config.sourceIds.includes(s.sourceId) || !r.config.targetIds.includes(s.targetId) || a.connections.some(
        (m) => m.sourceId === s.sourceId && m.targetId === s.targetId
      )) return a;
      let d = [...a.connections];
      return r.config.allowMultiplePerSource || (d = d.filter((m) => m.sourceId !== s.sourceId)), r.config.allowMultiplePerTarget || (d = d.filter((m) => m.targetId !== s.targetId)), d.push({ sourceId: s.sourceId, targetId: s.targetId }), { ...a, connections: d };
    }
    if (s.kind === "removePair" && r.config.allowRemove)
      return {
        ...a,
        connections: a.connections.filter(
          (u) => !(u.sourceId === s.sourceId && u.targetId === s.targetId)
        )
      };
  }
  if (r.kind === "arrangeOrder" && a.kind === "arrangeOrder" && s.kind === "reorderItem") {
    const u = [...a.currentOrder];
    if (s.fromIndex < 0 || s.fromIndex >= u.length || s.toIndex < 0 || s.toIndex >= u.length)
      return a;
    const [d] = u.splice(s.fromIndex, 1);
    return d && u.splice(s.toIndex, 0, d), { ...a, currentOrder: u };
  }
  if (r.kind === "fillBlanks" && a.kind === "fillBlanks" && s.kind === "setBlank")
    return {
      ...a,
      responses: { ...a.responses, [s.blankId]: s.value },
      lastAnswer: s.value
    };
  if (r.kind === "counting" && a.kind === "counting") {
    if (s.kind === "countTap") {
      if (!r.config.countableIds.includes(s.objectId) || r.config.preventDuplicates && a.countedIds.includes(s.objectId))
        return a;
      const u = a.count + r.config.step;
      return r.config.max !== void 0 && u > r.config.max ? a : {
        ...a,
        count: u,
        countedIds: a.countedIds.includes(s.objectId) ? a.countedIds : [...a.countedIds, s.objectId],
        lastAnswer: u
      };
    }
    if (s.kind === "countDelta") {
      const u = a.count + s.delta;
      return u < r.config.min || r.config.max !== void 0 && u > r.config.max ? a : { ...a, count: u, lastAnswer: u };
    }
  }
  if (r.kind === "drawingTracing" && a.kind === "drawingTracing") {
    if (s.kind === "addStroke") {
      const u = [...a.strokes, s.stroke], d = D1(
        u,
        r.config.referenceStrokes,
        r.config.tolerancePx
      );
      return { ...a, strokes: u, ...d };
    }
    if (s.kind === "clearStrokes")
      return { ...a, strokes: [], coverage: 0, accuracy: 0 };
  }
  if (r.kind === "coloring" && a.kind === "coloring" && s.kind === "colorRegion")
    return {
      ...a,
      regionColors: { ...a.regionColors, [s.regionId]: s.color.toUpperCase() },
      lastAnswer: s.color.toUpperCase()
    };
  if (r.kind === "voiceAnswer" && a.kind === "voiceAnswer" && s.kind === "voicePhase")
    return {
      ...a,
      phase: s.phase,
      transcript: s.transcript ?? a.transcript,
      errorReason: s.errorReason,
      lastAnswer: s.transcript ?? a.lastAnswer
    };
  if (r.kind === "puzzle" && a.kind === "puzzle" && s.kind === "placePuzzlePiece") {
    const u = r.config.pieces.find((A) => A.objectId === s.objectId);
    if (!u || a.placements.some((A) => A.objectId === s.objectId && A.locked)) return a;
    const d = Math.hypot(
      s.position.x - u.targetPosition.x,
      s.position.y - u.targetPosition.y
    ), m = Zy(s.rotationDeg, u.targetRotationDeg), v = d <= r.config.snapDistance && m <= r.config.rotationToleranceDeg, y = v ? { ...u.targetPosition } : s.position, x = v ? u.targetRotationDeg : s.rotationDeg;
    return {
      ...a,
      placements: a.placements.map(
        (A) => A.objectId === s.objectId ? {
          ...A,
          position: y,
          rotationDeg: x,
          locked: r.config.lockCompleted && v
        } : A
      )
    };
  }
  return r.kind === "interactiveStory" && a.kind === "interactiveStory" && s.kind === "chooseStory" ? {
    ...a,
    selectedChoiceIds: [s.choiceId],
    lastAnswer: s.choiceId
  } : a;
}
function iu(r, a) {
  switch (r.kind) {
    case "tapClick": {
      if (a.kind !== "tapClick") return { grade: "incorrect", requiredSatisfied: !1 };
      const s = nl(r.config), u = r.config.validation;
      if (s === "trigger")
        return {
          grade: "ungraded",
          requiredSatisfied: r.config.triggerCompletion === "manual" ? !1 : a.tapHistory.length > 0
        };
      if (s === "explore") {
        const d = r.config.exploreCompletion ?? "allRequired";
        if (d === "manual") return { grade: "ungraded", requiredSatisfied: !1 };
        if (d === "first") return { grade: "ungraded", requiredSatisfied: a.exploredIds.length >= 1 };
        const m = r.config.requiredObjectIds ?? [];
        return { grade: "ungraded", requiredSatisfied: m.length > 0 && m.every((y) => a.exploredIds.includes(y)) };
      }
      if (s === "reveal") {
        const d = r.config.exploreCompletion ?? "allRequired", m = a.revealedIds ?? [];
        if (d === "manual") return { grade: "ungraded", requiredSatisfied: !1 };
        if (d === "first") return { grade: "ungraded", requiredSatisfied: m.length >= 1 };
        const v = r.config.requiredObjectIds ?? [];
        return { grade: "ungraded", requiredSatisfied: v.length > 0 && v.every((x) => m.includes(x)) };
      }
      if (s === "tapInOrder" || u.kind === "sequence") {
        const d = u.kind === "sequence" ? u.objectIds : r.config.objectIds, m = a.acceptedOrder ?? a.tapHistory;
        return a.lastResult === "incorrect" ? { grade: "incorrect", requiredSatisfied: !1 } : m.length >= d.length && d.length > 0 ? { grade: "correct", requiredSatisfied: !0 } : { grade: "partial", requiredSatisfied: !1 };
      }
      if (u.kind === "none") {
        const d = r.config.requiredObjectIds;
        return { grade: "ungraded", requiredSatisfied: d ? d.every((v) => a.exploredIds.includes(v)) : !0 };
      }
      if (u.kind === "correctObjects") {
        if (s === "selectOne" || u.match === "any") {
          const x = a.selectedIds.length === 1 && u.correctObjectIds.includes(a.selectedIds[0]);
          return { grade: x ? "correct" : "incorrect", requiredSatisfied: x };
        }
        const d = new Set(u.correctObjectIds), m = new Set(a.selectedIds);
        if (m.size < d.size && a.selectedIds.every((x) => d.has(x)))
          return { grade: "partial", requiredSatisfied: !1 };
        const v = a.selectedIds.some((x) => !d.has(x));
        return d.size === m.size && !v ? { grade: "correct", requiredSatisfied: !0 } : { grade: "incorrect", requiredSatisfied: !1 };
      }
      if (u.kind === "tapCount") {
        const m = (u.unique ? a.exploredIds.length : a.tapHistory.length) >= u.requiredCount;
        return { grade: m ? "correct" : "incorrect", requiredSatisfied: m };
      }
      return { grade: "ungraded", requiredSatisfied: !0 };
    }
    case "multipleChoice": {
      if (a.kind !== "multipleChoice") return { grade: "incorrect", requiredSatisfied: !1 };
      if (r.config.grading.kind === "ungraded")
        return { grade: "ungraded", requiredSatisfied: a.selectedOptionIds.length > 0 };
      const s = new Set(r.config.grading.correctOptionIds), u = new Set(a.selectedOptionIds), d = a.selectedOptionIds.some((m) => !s.has(m));
      return !d && u.size === s.size ? { grade: "correct", requiredSatisfied: !0 } : !d && u.size > 0 && u.size < s.size ? { grade: "partial", requiredSatisfied: !1 } : { grade: "incorrect", requiredSatisfied: !1 };
    }
    case "dragDrop": {
      if (a.kind !== "dragDrop") return { grade: "incorrect", requiredSatisfied: !1 };
      if (r.config.grading === "free") {
        const d = a.placements.length >= r.config.requiredPlacements;
        return { grade: d ? "ungraded" : "partial", requiredSatisfied: d };
      }
      let s = 0, u = 0;
      for (const d of a.placements) {
        const m = r.config.targets.find((v) => v.objectId === d.targetId);
        m && m.acceptedObjectIds.includes(d.sourceId) ? s++ : u++;
      }
      return u === 0 && s >= r.config.requiredPlacements ? { grade: "correct", requiredSatisfied: !0 } : u > 0 ? { grade: "incorrect", requiredSatisfied: !1 } : { grade: "partial", requiredSatisfied: !1 };
    }
    case "matchPairs": {
      if (a.kind !== "matchPairs") return { grade: "incorrect", requiredSatisfied: !1 };
      const s = (m) => r.config.correctPairs.some(
        (v) => v.sourceId === m.sourceId && v.targetId === m.targetId
      );
      if (a.connections.some((m) => !s(m))) return { grade: "incorrect", requiredSatisfied: !1 };
      const d = a.connections.length >= r.config.requiredPairs;
      return { grade: d ? "correct" : "partial", requiredSatisfied: d };
    }
    case "arrangeOrder": {
      if (a.kind !== "arrangeOrder") return { grade: "incorrect", requiredSatisfied: !1 };
      const s = r.config.correctOrder, u = a.currentOrder;
      if (s.length === u.length && s.every((v, y) => u[y] === v)) return { grade: "correct", requiredSatisfied: !0 };
      const m = u.filter((v, y) => s[y] === v).length;
      return r.config.partialCorrectness && m > 0 ? { grade: "partial", requiredSatisfied: !1 } : { grade: "incorrect", requiredSatisfied: !1 };
    }
    case "fillBlanks": {
      if (a.kind !== "fillBlanks") return { grade: "incorrect", requiredSatisfied: !1 };
      if (!r.config.graded)
        return { grade: "ungraded", requiredSatisfied: r.config.blanks.every((m) => (a.responses[m.id] ?? "").trim().length > 0) };
      let s = !0, u = !1;
      for (const d of r.config.blanks) {
        const m = a.responses[d.id] ?? "";
        uy(m, d.acceptedAnswers, {
          caseSensitive: r.config.caseSensitive,
          ignoreWhitespace: r.config.ignoreWhitespace,
          normalizeUnicode: r.config.normalizeUnicode,
          language: r.config.language
        }) ? u = !0 : s = !1;
      }
      return s ? { grade: "correct", requiredSatisfied: !0 } : u ? { grade: "partial", requiredSatisfied: !1 } : { grade: "incorrect", requiredSatisfied: !1 };
    }
    case "counting": {
      if (a.kind !== "counting") return { grade: "incorrect", requiredSatisfied: !1 };
      const s = a.count === r.config.targetCount;
      return { grade: s ? "correct" : "incorrect", requiredSatisfied: s };
    }
    case "drawingTracing": {
      if (a.kind !== "drawingTracing") return { grade: "incorrect", requiredSatisfied: !1 };
      if (r.config.mode === "free")
        return { grade: "ungraded", requiredSatisfied: a.strokes.length > 0 };
      const s = a.coverage >= r.config.requiredCoverage, u = r.config.requiredAccuracy === void 0 || a.accuracy >= r.config.requiredAccuracy, d = s && u;
      return { grade: d ? "correct" : "incorrect", requiredSatisfied: d };
    }
    case "coloring": {
      if (a.kind !== "coloring") return { grade: "incorrect", requiredSatisfied: !1 };
      if (r.config.mode === "free")
        return { grade: "ungraded", requiredSatisfied: Object.keys(a.regionColors).length > 0 };
      const s = r.config.regions.every((u) => {
        const d = a.regionColors[u.id];
        return d ? u.expectedColors.map((m) => m.toUpperCase()).includes(d.toUpperCase()) : !1;
      });
      return { grade: s ? "correct" : "incorrect", requiredSatisfied: s };
    }
    case "voiceAnswer": {
      if (a.kind !== "voiceAnswer") return { grade: "incorrect", requiredSatisfied: !1 };
      if (r.config.grading === "pronunciation") return { grade: "ungraded", requiredSatisfied: !1, reasonCode: "assessment-unavailable" };
      if (r.config.grading === "ungraded")
        return { grade: "ungraded", requiredSatisfied: !!a.transcript?.trim() };
      const s = a.transcript ?? "";
      if (!s.trim()) return { grade: "incorrect", requiredSatisfied: !1 };
      const u = uy(s, r.config.acceptedAnswers, {
        caseSensitive: !1,
        ignoreWhitespace: !0,
        normalizeUnicode: !0,
        language: r.config.language
      });
      return { grade: u ? "correct" : "incorrect", requiredSatisfied: u };
    }
    case "puzzle": {
      if (a.kind !== "puzzle") return { grade: "incorrect", requiredSatisfied: !1 };
      const s = r.config.pieces.every((u) => {
        const d = a.placements.find((y) => y.objectId === u.objectId);
        if (!d) return !1;
        const m = Math.hypot(
          d.position.x - u.targetPosition.x,
          d.position.y - u.targetPosition.y
        ), v = Zy(d.rotationDeg, u.targetRotationDeg);
        return m <= r.config.snapDistance && v <= r.config.rotationToleranceDeg;
      });
      return { grade: s ? "correct" : "incorrect", requiredSatisfied: s };
    }
    case "interactiveStory":
      return a.kind !== "interactiveStory" ? { grade: "incorrect", requiredSatisfied: !1 } : { grade: "ungraded", requiredSatisfied: a.selectedChoiceIds.length > 0 };
  }
}
function Qy(r, a, s, u) {
  const d = s.activities[r.id], m = d?.kind === "interactiveStory" ? d.selectedChoiceIds : [];
  return r.config.choices.filter((v) => {
    if (!a.scenes[v.destinationSceneId] || v.destinationSceneId === u && !r.config.allowPreviousChoices || !r.config.allowPreviousChoices && m.includes(v.id)) return !1;
    if (v.condition) {
      const y = su(v.condition, a, s);
      if (!y.ok || !y.value) return !1;
    }
    return !0;
  });
}
const z1 = 500, j1 = 32;
class B1 {
  doc;
  compiled;
  session;
  activeEventActions = [];
  debugTrace = [];
  pendingBarrier = null;
  lastNavigationNotice = null;
  blockingActivityIds = /* @__PURE__ */ new Set();
  manualPaused = !1;
  deferredCompleteActivityIds = /* @__PURE__ */ new Set();
  activatedClipIds = /* @__PURE__ */ new Set();
  get activeBlockingActivityId() {
    return this.blockingActivityIds.values().next().value ?? null;
  }
  onlyScene;
  sceneEndedEmitted = !1;
  autoNavCount = 0;
  firstScene;
  testActivity;
  onAudioCallback;
  constructor(a, s = {}) {
    this.onlyScene = !!(s.onlyScene || s.testActivityId), this.doc = structuredClone(a), this.compiled = B_(this.doc), this.onAudioCallback = s.onAudioAction;
    const u = s.startSceneId && this.doc.scenes[s.startSceneId] ? s.startSceneId : this.doc.sceneOrder[0] ?? "";
    this.firstScene = u, this.testActivity = s.mode === "test" ? s.testActivityId : void 0, this.session = {
      id: ti("sess"),
      projectId: this.doc.id,
      projectRevision: this.doc.revision,
      generation: 1,
      mode: s.mode ?? "preview",
      status: u ? "playing" : "ended",
      sceneId: u,
      sceneTimeMs: 0,
      feedbackTimeMs: 0,
      activities: {},
      variables: {},
      lists: {},
      timers: {},
      completedExecutionKeys: [],
      sceneHistory: u ? [u] : [],
      randomSeed: s.randomSeed ?? 42
    }, this.initScopeData("session"), u && this.enterScene(u);
  }
  initScopeData(a, s) {
    for (const u of Object.values(this.doc.variables))
      u && (a === "session" || u.reset === "sceneEntry" && u.scope.kind === "scene" && u.scope.sceneId === s) && (this.session.variables[u.id] = u.initial);
    for (const u of Object.values(this.doc.lists))
      u && (a === "session" || u.reset === "sceneEntry" && u.scope.kind === "scene" && u.scope.sceneId === s) && (this.session.lists[u.id] = [...u.initial]);
    for (const u of Object.values(this.doc.timers))
      u && (a === "session" || u.reset === "sceneEntry" && u.scope.kind === "scene" && u.scope.sceneId === s) && (this.session.timers[u.id] = { running: !1, elapsedMs: 0 });
  }
  pushTrace(a) {
    this.debugTrace.push(a), this.debugTrace.length > z1 && this.debugTrace.shift();
  }
  getEventHooks() {
    return {
      onSpawnVisualAction: (a, s) => {
        this.activeEventActions.push({ ...a, wait: s });
      },
      onAudioAction: (a) => {
        this.onAudioCallback?.(a);
      },
      onActivityAction: (a, s) => {
        if (a.category !== "activity") return;
        const u = s || this.activeInputActivityId;
        if (!u) return;
        const d = this.doc.activities[u], m = this.session.activities[u];
        if (!(!d || !m))
          if (a.spec.type === "completeActivity")
            this.deferredCompleteActivityIds.add(u);
          else if (a.spec.type === "reset") {
            const v = Yh(d, this.session.randomSeed, this.session.feedbackTimeMs);
            v.kind === "tapClick" && (v.beforeExecuted = !0), this.session.activities[u] = v;
          } else a.spec.type === "retry" ? m.kind === "tapClick" && d.kind === "tapClick" && (m.selectedIds = [], m.status = "active", nl(d.config) === "tapInOrder" && d.config.retryPolicy === "restartSequence" && (m.acceptedOrder = [])) : a.spec.type === "showHint" && ga(
            this.doc,
            this.session,
            {
              id: ti("evt"),
              sessionId: this.session.id,
              generation: this.session.generation,
              sceneId: this.session.sceneId,
              sceneTimeMs: this.session.sceneTimeMs,
              feedbackTimeMs: this.session.feedbackTimeMs,
              payload: { kind: "hintRequested", activityId: u },
              activityId: u,
              activationId: m.activationId,
              attemptId: m.attemptId,
              depth: 1
            },
            this.getEventHooks()
          );
      },
      onNavigationAction: (a) => {
        if (a.category === "navigation")
          if (a.spec.type === "goToScene")
            this.requestNavigation(a.spec.sceneId);
          else if (a.spec.type === "nextScene") {
            const s = this.doc.sceneOrder.indexOf(this.session.sceneId), u = this.doc.sceneOrder[s + 1];
            u ? this.requestNavigation(u) : this.finishLesson();
          } else if (a.spec.type === "previousScene") {
            const s = this.session.sceneHistory[this.session.sceneHistory.length - 2];
            s && this.requestNavigation(s);
          } else a.spec.type === "finishLesson" && this.finishLesson();
      },
      onVariableChanged: (a, s, u) => {
        ga(
          this.doc,
          this.session,
          {
            id: ti("evt"),
            sessionId: this.session.id,
            generation: this.session.generation,
            sceneId: s,
            sceneTimeMs: this.session.sceneTimeMs,
            feedbackTimeMs: this.session.feedbackTimeMs,
            payload: { kind: "variableChanged", variableId: a },
            depth: u
          },
          this.getEventHooks()
        );
      },
      onTrace: (a) => this.pushTrace(a)
    };
  }
  enterScene(a) {
    for (const u of Object.values(this.session.activities))
      u && u.status !== "completed" && (u.status = "cancelled");
    this.session.generation += 1, this.session.sceneId = a, this.session.sceneTimeMs = 0, this.session.status = "playing", this.activatedClipIds.clear(), this.blockingActivityIds.clear(), this.manualPaused = !1, this.deferredCompleteActivityIds.clear(), this.pendingBarrier = null, this.activeEventActions = [], this.sceneEndedEmitted = !1, this.initScopeData("sceneEntry", a), ga(
      this.doc,
      this.session,
      {
        id: ti("evt"),
        sessionId: this.session.id,
        generation: this.session.generation,
        sceneId: a,
        feedbackTimeMs: this.session.feedbackTimeMs,
        payload: { kind: "sceneStarted" },
        depth: 0
      },
      this.getEventHooks()
    );
    const s = this.testActivity && this.compiled.scenes[a]?.interactiveItems.find((u) => u.activityId === this.testActivity);
    this.session.sceneTimeMs = s ? s.range.startMs : 0, this.processBoundariesAt(this.session.sceneTimeMs);
  }
  finishLesson() {
    this.session.status = "ended", this.blockingActivityIds.clear(), this.pendingBarrier = null;
  }
  requestNavigation(a) {
    if (this.onlyScene) {
      this.finishLesson();
      return;
    }
    if (!this.doc.scenes[a]) {
      this.pushTrace({
        timestampMs: this.session.feedbackTimeMs,
        kind: "error",
        summary: \`Invalid navigation target \${a}\`
      });
      return;
    }
    if (this.autoNavCount += 1, this.autoNavCount > j1) {
      this.session.status = "error", this.pushTrace({
        timestampMs: this.session.feedbackTimeMs,
        kind: "error",
        summary: "Navigation loop budget exceeded"
      });
      return;
    }
    this.session.sceneHistory.push(a), this.enterScene(a);
  }
  get activeInputActivityId() {
    return this.activeBlockingActivityId ? this.activeBlockingActivityId : this.getCompiledScene()?.interactiveItems.filter((s) => s.activity.activation === "nonBlocking" && this.session.activities[s.activityId]?.status === "active" && this.session.sceneTimeMs >= s.range.startMs && this.session.sceneTimeMs < s.range.endMs)?.[0]?.activityId ?? null;
  }
  continueAfterFeedback() {
    const a = this.pendingBarrier;
    !a || this.session.status !== "waitingForActivity" || this.session.feedbackTimeMs < a.requiredActionEndMs || this.doc.activities[a.activityId]?.feedbackBarrier === "manualContinue" && (a.pendingCompletion = !0);
  }
  getCompiledScene() {
    return this.compiled.scenes[this.session.sceneId];
  }
  pause() {
    (this.session.status === "playing" || this.session.status === "waitingForActivity") && (this.manualPaused = !0, this.session.status = "paused");
  }
  resume() {
    this.session.status === "paused" && (this.manualPaused = !1, this.session.status = this.blockingActivityIds.size > 0 ? "waitingForActivity" : "playing");
  }
  restart() {
    const a = this.firstScene;
    this.session.activities = {}, this.session.feedbackTimeMs = 0, this.debugTrace = [], this.autoNavCount = 0, this.session.completedExecutionKeys = [], this.session.sceneHistory = a ? [a] : [], this.initScopeData("session"), a && this.enterScene(a);
  }
  step(a) {
    if (a <= 0) return;
    const s = this.session.status;
    if (s === "paused" || s === "ended" || s === "error" || s === "disposed")
      return;
    const u = this.session.feedbackTimeMs;
    this.session.feedbackTimeMs += a;
    let d = a;
    for (const A of Object.values(this.doc.timers)) {
      if (!A || A.clock !== "feedback") continue;
      const I = this.session.timers[A.id];
      I?.running && (I.elapsedMs += a);
    }
    if (this.pendingBarrier?.pendingCompletion && this.session.feedbackTimeMs >= this.pendingBarrier.requiredActionEndMs) {
      const A = this.pendingBarrier;
      if (d = Math.max(0, this.session.feedbackTimeMs - Math.max(u, A.requiredActionEndMs)), this.pendingBarrier = null, A.pendingCompletion) {
        const I = this.session.activities[A.activityId];
        I && (I.status = "completed"), this.blockingActivityIds.delete(A.activityId);
        const _ = this.doc.activities[A.activityId];
        if (_?.kind === "tapClick" && _.config.onCompletion === "stayPaused" ? (this.manualPaused = !0, this.session.status = "paused") : this.manualPaused ? this.session.status = "paused" : this.session.status = this.blockingActivityIds.size > 0 ? "waitingForActivity" : "playing", A.pendingNavigationSceneId === "finish") {
          this.finishLesson();
          return;
        } else if (A.pendingNavigationSceneId) {
          this.requestNavigation(A.pendingNavigationSceneId);
          return;
        }
      }
    }
    if (this.activeEventActions = this.activeEventActions.filter(
      (A) => !(A.action.endBehavior === "restore" && this.session.feedbackTimeMs >= A.endAtFeedbackMs)
    ), this.session.status !== "playing")
      return;
    const m = this.getCompiledScene();
    if (!m) {
      this.finishLesson();
      return;
    }
    const v = (A) => {
      const I = A - this.session.sceneTimeMs;
      this.session.sceneTimeMs = A;
      for (const _ of Object.values(this.doc.timers)) {
        if (!_ || _.clock !== "scene") continue;
        const C = this.session.timers[_.id];
        C?.running && (C.elapsedMs += I);
      }
    }, y = Math.min(m.durationMs, this.session.sceneTimeMs + d), x = m.boundaries.filter(
      (A) => A > this.session.sceneTimeMs && A <= y
    );
    for (const A of x)
      if (v(A), this.processBoundariesAt(A), this.session.status !== "playing")
        return;
    if (v(y), this.session.sceneTimeMs >= m.durationMs && !this.sceneEndedEmitted) {
      this.sceneEndedEmitted = !0;
      const A = this.session.generation;
      if (ga(
        this.doc,
        this.session,
        {
          id: ti("evt"),
          sessionId: this.session.id,
          generation: this.session.generation,
          sceneId: m.id,
          sceneTimeMs: this.session.sceneTimeMs,
          feedbackTimeMs: this.session.feedbackTimeMs,
          payload: { kind: "sceneEnded" },
          depth: 0
        },
        this.getEventHooks()
      ), this.session.status === "playing" && this.session.generation === A) {
        const _ = this.doc.scenes[m.id]?.nextSceneId ?? this.doc.sceneOrder[this.doc.sceneOrder.indexOf(m.id) + 1];
        _ && this.doc.scenes[_] ? this.requestNavigation(_) : this.finishLesson();
      }
    }
  }
  processBoundariesAt(a) {
    const s = this.getCompiledScene();
    if (s) {
      for (const u of s.interactiveItems) {
        if (u.range.endMs === a && u.activity.activation === "nonBlocking" && (u.activity.kind === "tapClick" ? u.activity.config.endPolicy ?? "fixed" : "fixed") === "fixed") {
          const m = this.session.activities[u.activityId];
          m && (m.status === "active" || m.status === "validating" || m.status === "feedback") && (m.status = "cancelled", m.kind === "tapClick" && (m.outcome = "expired"));
        }
        if (!(this.testActivity && u.activityId !== this.testActivity) && u.range.startMs === a && !this.activatedClipIds.has(u.clipId)) {
          this.activatedClipIds.add(u.clipId);
          const d = Yh(
            u.activity,
            this.session.randomSeed + u.orderIndex,
            this.session.feedbackTimeMs
          );
          d.kind === "tapClick" && (d.beforeExecuted = !0), this.session.activities[u.activityId] = d, (u.activity.activation === "blocking" || this.testActivity === u.activityId) && (this.blockingActivityIds.add(u.activityId), this.session.status = "waitingForActivity"), ga(
            this.doc,
            this.session,
            {
              id: ti("evt"),
              sessionId: this.session.id,
              generation: this.session.generation,
              sceneId: s.id,
              feedbackTimeMs: this.session.feedbackTimeMs,
              payload: { kind: "activityActivated", activityId: u.activityId },
              activityId: u.activityId,
              activationId: d.activationId,
              attemptId: d.attemptId,
              depth: 0
            },
            this.getEventHooks()
          );
        }
      }
      this.blockingActivityIds.size > 0 && !this.manualPaused && (this.session.status = "waitingForActivity");
    }
  }
  submitActivityInput(a, s) {
    if (this.session.status === "paused" || this.session.status === "ended") return;
    const u = this.doc.activities[a], d = this.session.activities[a];
    if (!(!u || !d || u.sceneId !== this.session.sceneId || d.status !== "active") && this.pendingBarrier?.activityId !== a && !(this.blockingActivityIds.size > 0 && !this.blockingActivityIds.has(a)) && !(u.kind === "interactiveStory" && s.kind === "chooseStory" && !Qy(u, this.doc, this.session, u.sceneId).some((m) => m.id === s.choiceId)))
      if (this.autoNavCount = 0, s.kind !== "submit") {
        const m = N1(u, d, s);
        if (m === d) return;
        this.session.activities[a] = m;
        const v = u.kind === "tapClick" ? nl(u.config) : null, y = v === "reveal" ? "reveal" : v === "tapInOrder" && m.kind === "tapClick" ? m.lastResult === "incorrect" ? "incorrectStep" : "correctStep" : s.kind === "placeDraggable" ? "drop" : s.kind === "connectPair" ? "connect" : s.kind === "addStroke" ? "stroke" : s.kind === "countTap" || s.kind === "countDelta" ? "count" : "tap", x = this.session.generation;
        if (ga(
          this.doc,
          this.session,
          {
            id: ti("evt"),
            sessionId: this.session.id,
            generation: this.session.generation,
            sceneId: this.session.sceneId,
            sceneTimeMs: this.session.sceneTimeMs,
            feedbackTimeMs: this.session.feedbackTimeMs,
            payload: { kind: "activityInput", activityId: a, event: y },
            activityId: a,
            activationId: m.activationId,
            attemptId: m.attemptId,
            objectId: "objectId" in s ? s.objectId : void 0,
            depth: 0
          },
          this.getEventHooks()
        ), this.session.generation !== x || this.session.status === "ended") return;
        if (u.kind === "tapClick" && s.kind === "tapObject") {
          const A = u.config.targetActions?.[s.objectId];
          if (A && A.length > 0 && (I1(
            this.doc,
            this.session,
            A,
            {
              sceneId: this.session.sceneId,
              sceneTimeMs: this.session.sceneTimeMs,
              feedbackTimeMs: this.session.feedbackTimeMs,
              objectId: s.objectId,
              activityId: a
            },
            this.getEventHooks()
          ), this.session.generation !== x || this.session.status === "ended"))
            return;
          if (v === "reveal") {
            const I = u.config.revealTargets?.[s.objectId] ?? [];
            for (const _ of I)
              this.doc.objects[_] && this.activeEventActions.push({
                action: {
                  id: ti("actn"),
                  sceneId: this.session.sceneId,
                  name: "Reveal Target",
                  enabled: !0,
                  target: { kind: "object", objectId: _ },
                  schedule: { kind: "event", delayMs: 0, timing: { kind: "instant", atMs: 0 } },
                  channelTracks: [],
                  endBehavior: "hold",
                  category: "appearance",
                  spec: { type: "show", transition: { kind: "instant" } }
                },
                targetObjectId: _,
                startedAtFeedbackMs: this.session.feedbackTimeMs,
                endAtFeedbackMs: this.session.feedbackTimeMs,
                wait: "none"
              });
          }
        }
        if (u.kind === "interactiveStory" && s.kind === "chooseStory") {
          const A = u.config.choices.find((I) => I.id === s.choiceId);
          if (A) {
            this.validateAndComplete(u, m, "objectId" in s ? s.objectId : void 0, A.destinationSceneId);
            return;
          }
        }
        if (this.deferredCompleteActivityIds.has(a)) {
          this.deferredCompleteActivityIds.delete(a), this.validateAndComplete(
            u,
            m,
            "objectId" in s ? s.objectId : void 0,
            void 0,
            !0
          );
          return;
        }
        u.submission.mode === "instant" && this.shouldAutoValidateOnInstant(u, m, s) && this.validateAndComplete(
          u,
          m,
          "objectId" in s ? s.objectId : void 0
        );
      } else {
        if (u.kind === "tapClick" && d.kind === "tapClick") {
          const m = nl(u.config);
          if (m === "selectOne" && d.selectedIds.length === 0) return;
          if (m === "selectMultiple") {
            const v = fm(u.config);
            if (v > 0 && d.selectedIds.length < v) return;
          }
        }
        this.validateAndComplete(u, d);
      }
  }
  shouldAutoValidateOnInstant(a, s, u) {
    if (a.kind === "tapClick" && s.kind === "tapClick") {
      if (nl(a.config) === "selectMultiple") {
        const m = fm(a.config);
        return m > 0 ? s.selectedIds.length >= m : s.selectedIds.length > 0;
      }
      return !0;
    }
    if (a.kind === "multipleChoice") return a.config.selection.mode === "single";
    if (a.kind === "counting" && s.kind === "counting")
      return s.count >= a.config.targetCount;
    if (a.kind === "puzzle" && s.kind === "puzzle")
      return iu(a, s).requiredSatisfied;
    if (a.kind === "dragDrop" && u.kind === "placeDraggable")
      return iu(a, s).grade !== "partial";
    if (a.kind === "matchPairs" && u.kind === "connectPair") {
      const d = iu(a, s);
      return d.grade === "correct" || d.grade === "incorrect";
    }
    return a.kind === "drawingTracing" && u.kind === "addStroke" || a.kind === "coloring" && u.kind === "colorRegion" ? iu(a, s).requiredSatisfied : !1;
  }
  validateAndComplete(a, s, u, d, m = !1) {
    const v = a.kind === "tapClick" ? nl(a.config) : null, y = v === "trigger" || v === "explore" || v === "reveal", x = v === "tapInOrder" && s.kind === "tapClick" && s.lastResult === "partial";
    s.status = "validating", !y && !x && (s.attempts += 1);
    const A = this.session.generation;
    if (!y && !x && (ga(
      this.doc,
      this.session,
      {
        id: ti("evt"),
        sessionId: this.session.id,
        generation: this.session.generation,
        sceneId: this.session.sceneId,
        sceneTimeMs: this.session.sceneTimeMs,
        feedbackTimeMs: this.session.feedbackTimeMs,
        payload: { kind: "answerSubmitted", activityId: a.id },
        activityId: a.id,
        activationId: s.activationId,
        attemptId: s.attemptId,
        objectId: u,
        depth: 0
      },
      this.getEventHooks()
    ), this.session.generation !== A || this.session.status === "ended"))
      return;
    const I = iu(a, s);
    y || (s.lastResult = I.grade, I.grade === "correct" ? s.correctCount += 1 : I.grade === "incorrect" && (s.incorrectCount += 1));
    const _ = this.activeEventActions.length;
    if (!y && !x && (ga(
      this.doc,
      this.session,
      {
        id: ti("evt"),
        sessionId: this.session.id,
        generation: this.session.generation,
        sceneId: this.session.sceneId,
        sceneTimeMs: this.session.sceneTimeMs,
        feedbackTimeMs: this.session.feedbackTimeMs,
        payload: { kind: "validationResult", activityId: a.id, result: I.grade },
        activityId: a.id,
        activationId: s.activationId,
        attemptId: s.attemptId,
        objectId: u,
        depth: 0
      },
      this.getEventHooks()
    ), this.session.generation !== A || this.session.status === "ended"))
      return;
    const D = this.activeEventActions.slice(_).filter((re) => re.wait === "all").reduce((re, he) => Math.max(re, he.endAtFeedbackMs), this.session.feedbackTimeMs), w = m || this.deferredCompleteActivityIds.delete(a.id) || a.completion.kind === "submitted" || a.completion.kind === "correct" && (I.grade === "correct" || I.grade === "ungraded" && I.requiredSatisfied) || a.completion.kind === "allRequired" && I.requiredSatisfied || a.completion.kind === "manual" && I.requiredSatisfied || a.completion.kind === "condition" && (() => {
      const re = su(a.completion.condition, this.doc, this.session);
      return re.ok && re.value;
    })(), L = (re) => {
      if (s.kind === "tapClick") {
        if (s.completedExecuted) return;
        s.completedExecuted = !0, s.outcome = re;
      }
      if (s.status = "feedback", ga(
        this.doc,
        this.session,
        {
          id: ti("evt"),
          sessionId: this.session.id,
          generation: this.session.generation,
          sceneId: this.session.sceneId,
          sceneTimeMs: this.session.sceneTimeMs,
          feedbackTimeMs: this.session.feedbackTimeMs,
          payload: { kind: "activityCompleted", activityId: a.id },
          activityId: a.id,
          activationId: s.activationId,
          attemptId: s.attemptId,
          depth: 0
        },
        this.getEventHooks()
      ), this.session.generation !== A || this.session.status === "ended") return;
      const he = this.activeEventActions.slice(_).filter((ce) => ce.wait === "all").reduce((ce, $) => Math.max(ce, $.endAtFeedbackMs), D);
      this.blockingActivityIds.has(a.id) && (a.feedbackBarrier === "manualContinue" || a.feedbackBarrier === "afterBlockingActions" && he > this.session.feedbackTimeMs) ? this.pendingBarrier = {
        activityId: a.id,
        requiredActionEndMs: he,
        pendingCompletion: a.feedbackBarrier !== "manualContinue",
        pendingNavigationSceneId: d
      } : (s.status = "completed", this.blockingActivityIds.delete(a.id), a.kind === "tapClick" && a.config.onCompletion === "stayPaused" ? (this.manualPaused = !0, this.session.status = "paused") : this.manualPaused ? this.session.status = "paused" : this.session.status = this.blockingActivityIds.size > 0 ? "waitingForActivity" : "playing", d && this.requestNavigation(d));
    };
    if (w)
      L("success");
    else if (y || x)
      s.status = "active";
    else {
      const re = a.retries.maximumAttempts, he = v === "tapInOrder" && s.kind === "tapClick" ? s.failureCount ?? s.incorrectCount : s.attempts;
      if (a.retries.allowed && (re === void 0 || he < re)) {
        if (s.status = "active", s.attemptId = ti("att"), v === "tapInOrder" && s.kind === "tapClick" && a.kind === "tapClick")
          a.config.retryPolicy === "restartSequence" && (s.acceptedOrder = []);
        else if (a.retries.resetSelection) {
          const ce = Yh(a, this.session.randomSeed, s.startedAtFeedbackMs);
          this.session.activities[a.id] = {
            ...ce,
            activationId: s.activationId,
            attemptId: s.attemptId,
            attempts: s.attempts,
            correctCount: s.correctCount,
            incorrectCount: s.incorrectCount,
            lastResult: s.lastResult
          };
        }
      } else
        L("failed");
    }
  }
  tapObject(a) {
    if (this.session.status === "paused" || this.session.status === "ended") return;
    this.autoNavCount = 0;
    const s = this.activeInputActivityId;
    if (s) {
      const u = this.doc.activities[s], d = this.session.activities[s];
      if (u?.kind === "tapClick" && d?.kind === "tapClick") {
        if (d.status !== "active" || this.pendingBarrier?.activityId === s) return;
        if (u.submission.mode === "manual" && u.submission.submitObjectId && qh(this.doc, a, [u.submission.submitObjectId])) {
          this.submitActivityInput(u.id, { kind: "submit" });
          return;
        }
        if (u.config.hintObjectId) {
          const v = qh(this.doc, a, [u.config.hintObjectId]);
          if (v) {
            ga(
              this.doc,
              this.session,
              {
                id: ti("evt"),
                sessionId: this.session.id,
                generation: this.session.generation,
                sceneId: this.session.sceneId,
                sceneTimeMs: this.session.sceneTimeMs,
                feedbackTimeMs: this.session.feedbackTimeMs,
                payload: { kind: "hintRequested", activityId: u.id },
                activityId: u.id,
                activationId: d.activationId,
                attemptId: d.attemptId,
                objectId: v,
                depth: 0
              },
              this.getEventHooks()
            );
            return;
          }
        }
        const m = qh(this.doc, a, u.config.objectIds);
        if (m) {
          ga(
            this.doc,
            this.session,
            {
              id: ti("evt"),
              sessionId: this.session.id,
              generation: this.session.generation,
              sceneId: this.session.sceneId,
              sceneTimeMs: this.session.sceneTimeMs,
              feedbackTimeMs: this.session.feedbackTimeMs,
              payload: { kind: "objectTapped", objectId: m },
              objectId: m,
              depth: 0
            },
            this.getEventHooks()
          ), this.submitActivityInput(u.id, { kind: "tapObject", objectId: m });
          return;
        }
      } else if (u?.kind === "counting") {
        this.submitActivityInput(u.id, { kind: "countTap", objectId: a });
        return;
      } else if (u?.kind === "multipleChoice") {
        const m = u.config.options.find((v) => v.objectId === a);
        if (m) {
          this.submitActivityInput(u.id, { kind: "selectOption", optionId: m.id });
          return;
        }
      } else if (u?.kind === "interactiveStory") {
        const m = u.config.choices.find((v) => v.objectId === a);
        if (m) {
          this.submitActivityInput(u.id, { kind: "chooseStory", choiceId: m.id });
          return;
        }
      }
    }
    ga(
      this.doc,
      this.session,
      {
        id: ti("evt"),
        sessionId: this.session.id,
        generation: this.session.generation,
        sceneId: this.session.sceneId,
        sceneTimeMs: this.session.sceneTimeMs,
        feedbackTimeMs: this.session.feedbackTimeMs,
        payload: { kind: "objectTapped", objectId: a },
        objectId: a,
        depth: 0
      },
      this.getEventHooks()
    );
  }
  evaluateVisuals() {
    return M1(
      this.doc,
      this.session.sceneId,
      this.session.sceneTimeMs,
      this.session.feedbackTimeMs,
      this.activeEventActions
    );
  }
}
function oy(r, a) {
  (a == null || a > r.length) && (a = r.length);
  for (var s = 0, u = Array(a); s < a; s++) u[s] = r[s];
  return u;
}
function U1(r) {
  if (Array.isArray(r)) return r;
}
function L1(r, a) {
  var s = r == null ? null : typeof Symbol < "u" && r[Symbol.iterator] || r["@@iterator"];
  if (s != null) {
    var u, d, m, v, y = [], x = !0, A = !1;
    try {
      if (m = (s = s.call(r)).next, a !== 0) for (; !(x = (u = m.call(s)).done) && (y.push(u.value), y.length !== a); x = !0) ;
    } catch (I) {
      A = !0, d = I;
    } finally {
      try {
        if (!x && s.return != null && (v = s.return(), Object(v) !== v)) return;
      } finally {
        if (A) throw d;
      }
    }
    return y;
  }
}
function H1() {
  throw new TypeError(\`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.\`);
}
function q1(r, a) {
  return U1(r) || L1(r, a) || Y1(r, a) || H1();
}
function Y1(r, a) {
  if (r) {
    if (typeof r == "string") return oy(r, a);
    var s = {}.toString.call(r).slice(8, -1);
    return s === "Object" && r.constructor && (s = r.constructor.name), s === "Map" || s === "Set" ? Array.from(r) : s === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(s) ? oy(r, a) : void 0;
  }
}
const $y = Object.entries, V1 = Object.keys, cy = Object.setPrototypeOf, K1 = Object.isFrozen, Fy = Object.getPrototypeOf, Py = Object.getOwnPropertyDescriptor;
let zn = Object.freeze, dn = Object.seal, Ss = Object.create, Jy = typeof Reflect < "u" && Reflect, pf = Jy.apply, dm = Jy.construct;
zn || (zn = function(a) {
  return a;
});
dn || (dn = function(a) {
  return a;
});
pf || (pf = function(a, s) {
  for (var u = arguments.length, d = new Array(u > 2 ? u - 2 : 0), m = 2; m < u; m++) d[m - 2] = arguments[m];
  return a.apply(s, d);
});
dm || (dm = function(a) {
  for (var s = arguments.length, u = new Array(s > 1 ? s - 1 : 0), d = 1; d < s; d++) u[d - 1] = arguments[d];
  return new a(...u);
});
const Ba = Pt(Array.prototype.forEach), G1 = Pt(Array.prototype.lastIndexOf), fy = Pt(Array.prototype.pop), go = Pt(Array.prototype.push), dy = Pt(Array.prototype.slice), X1 = Pt(Array.prototype.splice), lu = Array.isArray, Vh = ym(Set), Kh = Pt(Set.prototype.add), yo = Pt(Set.prototype.has), Z1 = Pt(Set.prototype.delete), Q1 = ym(Map), hy = Pt(Map.prototype.get), my = Pt(Map.prototype.set), Ir = Pt(String.prototype.toLowerCase), Gh = Pt(String.prototype.toString), $1 = Pt(String.prototype.match), bo = Pt(String.prototype.replace), Xh = Pt(String.prototype.indexOf), F1 = Pt(String.prototype.trim), P1 = Pt(Number.prototype.toString), J1 = Pt(Boolean.prototype.toString), py = typeof BigInt > "u" ? null : Pt(BigInt.prototype.toString), vy = typeof Symbol > "u" ? null : Pt(Symbol.prototype.toString), ci = Pt(Object.prototype.hasOwnProperty), _o = Pt(Object.prototype.toString), W1 = RegExp.prototype.test, An = function(a, s) {
  return a instanceof RegExp && (a.lastIndex = 0), pf(W1, a, [s]);
}, tr = ym(TypeError);
function Pt(r) {
  return function(a) {
    for (var s = arguments.length, u = new Array(s > 1 ? s - 1 : 0), d = 1; d < s; d++) u[d - 1] = arguments[d];
    return pf(r, a, u);
  };
}
function ym(r) {
  return function() {
    for (var a = arguments.length, s = new Array(a), u = 0; u < a; u++) s[u] = arguments[u];
    return dm(r, s);
  };
}
function zt(r, a) {
  let s = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : Ir;
  if (cy && cy(r, null), !lu(a)) return r;
  let u = a.length;
  for (; u--; ) {
    let d = a[u];
    if (typeof d == "string") {
      const m = s(d);
      m !== d && (K1(a) || (a[u] = m), d = m);
    }
    r[d] = !0;
  }
  return r;
}
function eS(r) {
  for (let a = 0; a < r.length; a++) ci(r, a) || (r[a] = null);
  return r;
}
function vf(r) {
  const a = Ss(null);
  for (const u of $y(r)) {
    var s = q1(u, 2);
    const d = s[0], m = s[1];
    ci(r, d) && (lu(m) ? a[d] = eS(m) : m && typeof m == "object" && m.constructor === Object ? a[d] = vf(m) : a[d] = m);
  }
  return a;
}
function To(r) {
  const a = Ss(null), s = V1(r);
  let u = s.length;
  for (; u--; ) a[s[u]] = r[s[u]];
  return a;
}
function tS(r) {
  switch (typeof r) {
    case "string":
      return r;
    case "number":
      return P1(r);
    case "boolean":
      return J1(r);
    case "bigint":
      return py ? py(r) : "0";
    case "symbol":
      return vy ? vy(r) : "Symbol()";
    case "undefined":
      return _o(r);
    case "function":
    case "object": {
      if (r === null) return _o(r);
      const a = r, s = ea(a, "toString");
      if (typeof s == "function") {
        const u = s(a);
        return typeof u == "string" ? u : _o(u);
      }
      return _o(r);
    }
    default:
      return _o(r);
  }
}
function ea(r, a) {
  for (; r !== null; ) {
    const u = Py(r, a);
    if (u) {
      if (u.get) return Pt(u.get);
      if (typeof u.value == "function") return Pt(u.value);
    }
    r = Fy(r);
  }
  function s() {
    return null;
  }
  return s;
}
function nS(r, a) {
  for (; r !== null; ) {
    const s = Py(r, a);
    if (s) return s.get ? Pt(s.get) : null;
    r = Fy(r);
  }
  return null;
}
function iS(r) {
  if (!r) return !1;
  try {
    return An(r, ""), !0;
  } catch {
    return !1;
  }
}
const gy = zn([
  "a",
  "abbr",
  "acronym",
  "address",
  "area",
  "article",
  "aside",
  "audio",
  "b",
  "bdi",
  "bdo",
  "big",
  "blink",
  "blockquote",
  "body",
  "br",
  "button",
  "canvas",
  "caption",
  "center",
  "cite",
  "code",
  "col",
  "colgroup",
  "content",
  "data",
  "datalist",
  "dd",
  "decorator",
  "del",
  "details",
  "dfn",
  "dialog",
  "dir",
  "div",
  "dl",
  "dt",
  "element",
  "em",
  "fieldset",
  "figcaption",
  "figure",
  "font",
  "footer",
  "form",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "head",
  "header",
  "hgroup",
  "hr",
  "html",
  "i",
  "img",
  "input",
  "ins",
  "kbd",
  "label",
  "legend",
  "li",
  "main",
  "map",
  "mark",
  "marquee",
  "menu",
  "menuitem",
  "meter",
  "nav",
  "nobr",
  "ol",
  "optgroup",
  "option",
  "output",
  "p",
  "picture",
  "pre",
  "progress",
  "q",
  "rp",
  "rt",
  "ruby",
  "s",
  "samp",
  "search",
  "section",
  "select",
  "shadow",
  "slot",
  "small",
  "source",
  "spacer",
  "span",
  "strike",
  "strong",
  "style",
  "sub",
  "summary",
  "sup",
  "table",
  "tbody",
  "td",
  "template",
  "textarea",
  "tfoot",
  "th",
  "thead",
  "time",
  "tr",
  "track",
  "tt",
  "u",
  "ul",
  "var",
  "video",
  "wbr"
]), Zh = zn([
  "svg",
  "a",
  "altglyph",
  "altglyphdef",
  "altglyphitem",
  "animatecolor",
  "animatemotion",
  "animatetransform",
  "circle",
  "clippath",
  "defs",
  "desc",
  "ellipse",
  "filter",
  "font",
  "g",
  "glyph",
  "glyphref",
  "hkern",
  "image",
  "line",
  "lineargradient",
  "marker",
  "mask",
  "metadata",
  "mpath",
  "path",
  "pattern",
  "polygon",
  "polyline",
  "radialgradient",
  "rect",
  "stop",
  "style",
  "switch",
  "symbol",
  "text",
  "textpath",
  "title",
  "tref",
  "tspan",
  "view",
  "vkern"
]), Qh = zn([
  "feBlend",
  "feColorMatrix",
  "feComponentTransfer",
  "feComposite",
  "feConvolveMatrix",
  "feDiffuseLighting",
  "feDisplacementMap",
  "feDistantLight",
  "feDropShadow",
  "feFlood",
  "feFuncA",
  "feFuncB",
  "feFuncG",
  "feFuncR",
  "feGaussianBlur",
  "feImage",
  "feMerge",
  "feMergeNode",
  "feMorphology",
  "feOffset",
  "fePointLight",
  "feSpecularLighting",
  "feSpotLight",
  "feTile",
  "feTurbulence"
]), aS = zn([
  "animate",
  "color-profile",
  "cursor",
  "discard",
  "font-face",
  "font-face-format",
  "font-face-name",
  "font-face-src",
  "font-face-uri",
  "foreignobject",
  "hatch",
  "hatchpath",
  "mesh",
  "meshgradient",
  "meshpatch",
  "meshrow",
  "missing-glyph",
  "script",
  "set",
  "solidcolor",
  "unknown",
  "use"
]), $h = zn([
  "math",
  "menclose",
  "merror",
  "mfenced",
  "mfrac",
  "mglyph",
  "mi",
  "mlabeledtr",
  "mmultiscripts",
  "mn",
  "mo",
  "mover",
  "mpadded",
  "mphantom",
  "mroot",
  "mrow",
  "ms",
  "mspace",
  "msqrt",
  "mstyle",
  "msub",
  "msup",
  "msubsup",
  "mtable",
  "mtd",
  "mtext",
  "mtr",
  "munder",
  "munderover",
  "mprescripts"
]), rS = zn([
  "maction",
  "maligngroup",
  "malignmark",
  "mlongdiv",
  "mscarries",
  "mscarry",
  "msgroup",
  "mstack",
  "msline",
  "msrow",
  "semantics",
  "annotation",
  "annotation-xml",
  "mprescripts",
  "none"
]), yy = zn(["#text"]), by = zn([
  "accept",
  "action",
  "align",
  "alt",
  "autocapitalize",
  "autocomplete",
  "autopictureinpicture",
  "autoplay",
  "background",
  "bgcolor",
  "border",
  "capture",
  "cellpadding",
  "cellspacing",
  "checked",
  "cite",
  "class",
  "clear",
  "color",
  "cols",
  "colspan",
  "command",
  "commandfor",
  "controls",
  "controlslist",
  "coords",
  "crossorigin",
  "datetime",
  "decoding",
  "default",
  "dir",
  "disabled",
  "disablepictureinpicture",
  "disableremoteplayback",
  "download",
  "draggable",
  "enctype",
  "enterkeyhint",
  "exportparts",
  "face",
  "for",
  "headers",
  "height",
  "hidden",
  "high",
  "href",
  "hreflang",
  "id",
  "inert",
  "inputmode",
  "integrity",
  "ismap",
  "kind",
  "label",
  "lang",
  "list",
  "loading",
  "loop",
  "low",
  "max",
  "maxlength",
  "media",
  "method",
  "min",
  "minlength",
  "multiple",
  "muted",
  "name",
  "nonce",
  "noshade",
  "novalidate",
  "nowrap",
  "open",
  "optimum",
  "part",
  "pattern",
  "placeholder",
  "playsinline",
  "popover",
  "popovertarget",
  "popovertargetaction",
  "poster",
  "preload",
  "pubdate",
  "radiogroup",
  "readonly",
  "rel",
  "required",
  "rev",
  "reversed",
  "role",
  "rows",
  "rowspan",
  "spellcheck",
  "scope",
  "selected",
  "shape",
  "size",
  "sizes",
  "slot",
  "span",
  "srclang",
  "start",
  "src",
  "srcset",
  "step",
  "style",
  "summary",
  "tabindex",
  "title",
  "translate",
  "type",
  "usemap",
  "valign",
  "value",
  "width",
  "wrap",
  "xmlns"
]), Fh = zn([
  "accent-height",
  "accumulate",
  "additive",
  "alignment-baseline",
  "amplitude",
  "ascent",
  "attributename",
  "attributetype",
  "azimuth",
  "basefrequency",
  "baseline-shift",
  "begin",
  "bias",
  "by",
  "class",
  "clip",
  "clippathunits",
  "clip-path",
  "clip-rule",
  "color",
  "color-interpolation",
  "color-interpolation-filters",
  "color-profile",
  "color-rendering",
  "cx",
  "cy",
  "d",
  "dx",
  "dy",
  "diffuseconstant",
  "direction",
  "display",
  "divisor",
  "dominant-baseline",
  "dur",
  "edgemode",
  "elevation",
  "end",
  "exponent",
  "fill",
  "fill-opacity",
  "fill-rule",
  "filter",
  "filterunits",
  "flood-color",
  "flood-opacity",
  "font-family",
  "font-size",
  "font-size-adjust",
  "font-stretch",
  "font-style",
  "font-variant",
  "font-weight",
  "fx",
  "fy",
  "g1",
  "g2",
  "glyph-name",
  "glyphref",
  "gradientunits",
  "gradienttransform",
  "height",
  "href",
  "id",
  "image-rendering",
  "in",
  "in2",
  "intercept",
  "k",
  "k1",
  "k2",
  "k3",
  "k4",
  "kerning",
  "keypoints",
  "keysplines",
  "keytimes",
  "lang",
  "lengthadjust",
  "letter-spacing",
  "kernelmatrix",
  "kernelunitlength",
  "lighting-color",
  "local",
  "marker-end",
  "marker-mid",
  "marker-start",
  "markerheight",
  "markerunits",
  "markerwidth",
  "maskcontentunits",
  "maskunits",
  "max",
  "mask",
  "mask-type",
  "media",
  "method",
  "mode",
  "min",
  "name",
  "numoctaves",
  "offset",
  "operator",
  "opacity",
  "order",
  "orient",
  "orientation",
  "origin",
  "overflow",
  "paint-order",
  "path",
  "pathlength",
  "patterncontentunits",
  "patterntransform",
  "patternunits",
  "pointer-events",
  "points",
  "preservealpha",
  "preserveaspectratio",
  "primitiveunits",
  "r",
  "rx",
  "ry",
  "radius",
  "refx",
  "refy",
  "repeatcount",
  "repeatdur",
  "restart",
  "result",
  "rotate",
  "scale",
  "seed",
  "shape-rendering",
  "slope",
  "specularconstant",
  "specularexponent",
  "spreadmethod",
  "startoffset",
  "stddeviation",
  "stitchtiles",
  "stop-color",
  "stop-opacity",
  "stroke-dasharray",
  "stroke-dashoffset",
  "stroke-linecap",
  "stroke-linejoin",
  "stroke-miterlimit",
  "stroke-opacity",
  "stroke",
  "stroke-width",
  "style",
  "surfacescale",
  "systemlanguage",
  "tabindex",
  "tablevalues",
  "targetx",
  "targety",
  "transform",
  "transform-origin",
  "text-anchor",
  "text-decoration",
  "text-orientation",
  "text-rendering",
  "textlength",
  "type",
  "u1",
  "u2",
  "unicode",
  "values",
  "vector-effect",
  "viewbox",
  "visibility",
  "version",
  "vert-adv-y",
  "vert-origin-x",
  "vert-origin-y",
  "width",
  "word-spacing",
  "wrap",
  "writing-mode",
  "xchannelselector",
  "ychannelselector",
  "x",
  "x1",
  "x2",
  "xmlns",
  "y",
  "y1",
  "y2",
  "z",
  "zoomandpan"
]), _y = zn([
  "accent",
  "accentunder",
  "align",
  "bevelled",
  "close",
  "columnalign",
  "columnlines",
  "columnspacing",
  "columnspan",
  "denomalign",
  "depth",
  "dir",
  "display",
  "displaystyle",
  "encoding",
  "fence",
  "frame",
  "height",
  "href",
  "id",
  "largeop",
  "length",
  "linethickness",
  "lquote",
  "lspace",
  "mathbackground",
  "mathcolor",
  "mathsize",
  "mathvariant",
  "maxsize",
  "minsize",
  "movablelimits",
  "notation",
  "numalign",
  "open",
  "rowalign",
  "rowlines",
  "rowspacing",
  "rowspan",
  "rspace",
  "rquote",
  "scriptlevel",
  "scriptminsize",
  "scriptsizemultiplier",
  "selection",
  "separator",
  "separators",
  "stretchy",
  "subscriptshift",
  "supscriptshift",
  "symmetric",
  "voffset",
  "width",
  "xmlns"
]), Fc = zn([
  "xlink:href",
  "xml:id",
  "xlink:title",
  "xml:space",
  "xmlns:xlink"
]), sS = dn(/{{[\\w\\W]*|^[\\w\\W]*}}/g), lS = dn(/<%[\\w\\W]*|^[\\w\\W]*%>/g), uS = dn(/\\\${[\\w\\W]*/g), Sy = dn(/{{|}}|\\\${|<%|%>/), oS = dn(/[^\\t\\n\\f\\r ]/), xy = dn(/\\u0000/g), cS = dn(/^data-[\\-\\w.\\u00B7-\\uFFFF]+$/), fS = dn(/^aria-[\\-\\w]+$/), Ty = dn(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\\-]+(?:[^a-z+.\\-:]|$))/i), dS = dn(/^(?:\\w+script|data):/i), hS = dn(/[\\u0000-\\u0020\\u00A0\\u1680\\u180E\\u2000-\\u2029\\u205F\\u3000]/g), mS = dn(/^html$/i), pS = dn(/^[a-z][.\\w]*(-[.\\w]+)+$/i), Ph = dn(/<[/\\w!]/g), vS = dn(/<[/\\w]/g), gS = dn(/<[/\\w]|^-?>|--!?>|<!-$/g), yS = dn(/<\\/no(script|embed|frames)/i), Ay = dn(/\\/>/i), bS = dn(/((--!?|])>)|<\\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i), _S = dn(/^[\\r\\n\\t ]+/), an = {
  element: 1,
  text: 3,
  processingInstruction: 7,
  comment: 8,
  document: 9,
  documentFragment: 11
}, SS = zn(zt({}, [
  "style",
  "script",
  "xmp",
  "iframe",
  "noembed",
  "noframes",
  "plaintext",
  "noscript"
])), xS = zn(zt({}, ["textarea", "title"])), TS = zn(zt({}, [
  "area",
  "base",
  "basefont",
  "bgsound",
  "br",
  "col",
  "embed",
  "frame",
  "hr",
  "img",
  "input",
  "keygen",
  "link",
  "meta",
  "param",
  "source",
  "track",
  "wbr"
])), AS = function() {
  return typeof window > "u" ? null : window;
}, ES = function(a, s) {
  if (typeof a != "object" || typeof a.createPolicy != "function") return null;
  let u = null;
  const d = "data-tt-policy-suffix";
  s && s.hasAttribute(d) && (u = s.getAttribute(d));
  const m = "dompurify" + (u ? "#" + u : "");
  try {
    return a.createPolicy(m, {
      createHTML(v) {
        return v;
      },
      createScriptURL(v) {
        return v;
      }
    });
  } catch {
    return console.warn("TrustedTypes policy " + m + " could not be created."), null;
  }
}, Ey = function() {
  return {
    afterSanitizeAttributes: [],
    afterSanitizeElements: [],
    afterSanitizeShadowDOM: [],
    beforeSanitizeAttributes: [],
    beforeSanitizeElements: [],
    beforeSanitizeShadowDOM: [],
    uponSanitizeAttribute: [],
    uponSanitizeElement: [],
    uponSanitizeShadowNode: []
  };
}, bs = function(a, s, u, d) {
  return ci(a, s) && lu(a[s]) ? zt(d.base ? To(d.base) : {}, a[s], d.transform) : u;
}, Jh = function(a, s, u) {
  const d = ci(a, s) ? a[s] : void 0;
  return d && typeof d == "object" ? vf(d) : u;
};
function Wy() {
  let r = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : AS();
  const a = (xe) => Wy(xe);
  if (a.version = "3.5.0", a.removed = [], !r || !r.document || r.document.nodeType !== an.document || !r.Element)
    return a.isSupported = !1, a;
  let s = r.document;
  const u = s, d = u.currentScript, m = r.HTMLTemplateElement, v = r.Node, y = r.Element, x = r.NodeFilter, A = r.DOMParser, I = r.trustedTypes, _ = y.prototype, C = ea(_, "cloneNode"), D = ea(_, "remove"), w = ea(_, "removeChild"), L = ea(_, "removeAttributeNode"), re = ea(_, "nextSibling"), he = ea(_, "childNodes"), ce = ea(_, "parentNode"), $ = ea(_, "shadowRoot"), me = ea(_, "attributes"), ke = v && v.prototype ? ea(v.prototype, "nodeType") : null, Be = v && v.prototype ? ea(v.prototype, "nodeName") : null, Te = v && v.prototype ? ea(v.prototype, "ownerDocument") : null, ye = function(E) {
    return ke ? ke(E) : E.nodeType;
  }, Ue = function(E) {
    return Be ? Be(E) : E.nodeName;
  }, $e = nS(_, "namespaceURI"), Me = function(E) {
    return $e ? $e(E) : E.namespaceURI;
  }, Re = function(E) {
    return ye(E) === an.element ? me(E) : null;
  };
  if (typeof m == "function") {
    const xe = s.createElement("template");
    xe.content && xe.content.ownerDocument && (s = xe.content.ownerDocument);
  }
  let ut, Rt = "", Tt, ve = !1, Ie = 0;
  const pe = function() {
    if (Ie > 0) throw tr('A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.');
  }, X = function(E) {
    pe(), Ie++;
    try {
      return ut.createHTML(E);
    } finally {
      Ie--;
    }
  }, ge = function(E) {
    return ut && Ts ? X(E) : E;
  }, Fe = function(E) {
    pe(), Ie++;
    try {
      return ut.createScriptURL(E);
    } finally {
      Ie--;
    }
  }, rn = function() {
    return ve || (Tt = ES(I, d), ve = !0), Tt;
  }, Ut = s, z = Ut.implementation, fe = Ut.createNodeIterator, Ke = Ut.createDocumentFragment, Le = Ut.getElementsByTagName, pt = u.importNode;
  let Je = Ey();
  a.isSupported = typeof $y == "function" && typeof ce == "function" && z && z.createHTMLDocument !== void 0;
  const _t = sS, Ye = lS, it = uS, cn = cS, Ua = fS, fi = dS, yn = hS, Xt = pS;
  let Nt = Ty, be = null;
  const di = zt({}, [
    ...gy,
    ...Zh,
    ...Qh,
    ...$h,
    ...yy
  ]);
  let At = null;
  const hi = zt({}, [
    ...by,
    ...Fh,
    ..._y,
    ...Fc
  ]);
  let Ge = null, hn = null, ta = null;
  const sn = Object.seal(Ss(null, {
    tagCheck: {
      writable: !0,
      configurable: !1,
      enumerable: !0,
      value: null
    },
    attributeCheck: {
      writable: !0,
      configurable: !1,
      enumerable: !0,
      value: null
    }
  }));
  let Ai = !0, _a = !0, ii = !1, na = !0, En = !1, kn = !0, qi = !1, Ei = !1, Sa = null, ia = null, jr = !1, xa = !1, Mn = !1, Ts = !1, Yi = !0, rr = !1;
  const sr = "user-content-";
  let Ta = !0, La = !1, ai = null, Gn = null, Xn = !1, Jt = null;
  const bn = zt({}, [
    "annotation-xml",
    "audio",
    "colgroup",
    "desc",
    "foreignobject",
    "head",
    "iframe",
    "math",
    "mi",
    "mn",
    "mo",
    "ms",
    "mtext",
    "noembed",
    "noframes",
    "noscript",
    "plaintext",
    "script",
    "selectedcontent",
    "style",
    "svg",
    "template",
    "thead",
    "title",
    "video",
    "xmp"
  ]);
  let De = null;
  const Ha = zt({}, [
    "audio",
    "video",
    "img",
    "source",
    "image",
    "track"
  ]);
  let aa = null;
  const lr = zt({}, [
    "alt",
    "class",
    "for",
    "id",
    "label",
    "name",
    "pattern",
    "placeholder",
    "role",
    "summary",
    "title",
    "value",
    "style",
    "xmlns"
  ]), Ee = "http://www.w3.org/1998/Math/MathML", Vi = "http://www.w3.org/2000/svg", qn = "http://www.w3.org/1999/xhtml";
  let Zn = qn, ra = !1, Aa = null;
  const Br = zt({}, [
    Ee,
    Vi,
    qn
  ], Gh), cu = zn(zt({}, [
    "mi",
    "mo",
    "mn",
    "ms",
    "mtext"
  ]));
  let Ur = null;
  const sa = zn(zt({}, ["annotation-xml"]));
  let ri = null;
  const As = zn(Ss(null)), ol = zt({}, [
    "title",
    "style",
    "font",
    "a",
    "script"
  ]);
  let Ea = null;
  const cl = ["application/xhtml+xml", "text/html"], qa = "text/html";
  let rt = null, Qt = null, ur = null;
  const si = s.createElement("form"), Wt = function(E) {
    return E instanceof RegExp || E instanceof Function;
  }, ln = function() {
    let E = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    (!E || typeof E != "object") && (E = {}), E = vf(E), Ea = cl.indexOf(E.PARSER_MEDIA_TYPE) === -1 ? qa : E.PARSER_MEDIA_TYPE, rt = Ea === "application/xhtml+xml" ? Gh : Ir, be = bs(E, "ALLOWED_TAGS", di, { transform: rt }), At = bs(E, "ALLOWED_ATTR", hi, { transform: rt }), Aa = bs(E, "ALLOWED_NAMESPACES", Br, { transform: Gh }), aa = bs(E, "ADD_URI_SAFE_ATTR", lr, {
      transform: rt,
      base: lr
    }), De = bs(E, "ADD_DATA_URI_TAGS", Ha, {
      transform: rt,
      base: Ha
    }), Jt = bs(E, "FORBID_CONTENTS", bn, { transform: rt }), hn = bs(E, "FORBID_TAGS", Ss(null), { transform: rt }), ta = bs(E, "FORBID_ATTR", Ss(null), { transform: rt }), Xn = ci(E, "USE_PROFILES") ? E.USE_PROFILES && typeof E.USE_PROFILES == "object" ? vf(E.USE_PROFILES) : E.USE_PROFILES : !1, Ai = E.ALLOW_ARIA_ATTR !== !1, _a = E.ALLOW_DATA_ATTR !== !1, ii = E.ALLOW_UNKNOWN_PROTOCOLS || !1, na = E.ALLOW_SELF_CLOSE_IN_ATTR !== !1, En = E.SAFE_FOR_TEMPLATES || !1, kn = E.SAFE_FOR_XML !== !1, qi = E.WHOLE_DOCUMENT || !1, xa = E.RETURN_DOM || !1, Mn = E.RETURN_DOM_FRAGMENT || !1, Ts = E.RETURN_TRUSTED_TYPE || !1, jr = E.FORCE_BODY || !1, Yi = E.SANITIZE_DOM !== !1, rr = E.SANITIZE_NAMED_PROPS || !1, Ta = E.KEEP_CONTENT !== !1, La = E.IN_PLACE || !1, Nt = iS(E.ALLOWED_URI_REGEXP) ? E.ALLOWED_URI_REGEXP : Ty, Zn = typeof E.NAMESPACE == "string" ? E.NAMESPACE : qn, Ur = Jh(E, "MATHML_TEXT_INTEGRATION_POINTS", cu), ri = Jh(E, "HTML_INTEGRATION_POINTS", sa);
    const B = Jh(E, "CUSTOM_ELEMENT_HANDLING", As);
    if (Ge = Ss(null), ci(B, "tagNameCheck") && Wt(B.tagNameCheck) && (Ge.tagNameCheck = B.tagNameCheck), ci(B, "attributeNameCheck") && Wt(B.attributeNameCheck) && (Ge.attributeNameCheck = B.attributeNameCheck), ci(B, "allowCustomizedBuiltInElements") && typeof B.allowCustomizedBuiltInElements == "boolean" && (Ge.allowCustomizedBuiltInElements = B.allowCustomizedBuiltInElements), dn(Ge), En && (_a = !1), Mn && (xa = !0), Xn && ((ci(E, "ALLOWED_TAGS") || ci(E, "ALLOWED_ATTR")) && typeof console < "u" && typeof console.warn == "function" && console.warn("DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together."), be = zt({}, yy), At = Ss(null), Xn.html === !0 && (zt(be, gy), zt(At, by)), Xn.svg === !0 && (zt(be, Zh), zt(At, Fh), zt(At, Fc)), Xn.svgFilters === !0 && (zt(be, Qh), zt(At, Fh), zt(At, Fc)), Xn.mathMl === !0 && (zt(be, $h), zt(At, _y), zt(At, Fc))), sn.tagCheck = null, sn.attributeCheck = null, ci(E, "ADD_TAGS") && (typeof E.ADD_TAGS == "function" ? sn.tagCheck = E.ADD_TAGS : lu(E.ADD_TAGS) && (be === di && (be = To(be)), zt(be, E.ADD_TAGS, rt))), ci(E, "ADD_ATTR") && (typeof E.ADD_ATTR == "function" ? sn.attributeCheck = E.ADD_ATTR : lu(E.ADD_ATTR) && (At === hi && (At = To(At)), zt(At, E.ADD_ATTR, rt))), ci(E, "ADD_FORBID_CONTENTS") && lu(E.ADD_FORBID_CONTENTS) && (Jt === bn && (Jt = To(Jt)), zt(Jt, E.ADD_FORBID_CONTENTS, rt)), Ta && (be["#text"] = !0), qi && zt(be, [
      "html",
      "head",
      "body"
    ]), be.table && (be.tbody = !0, delete hn.tbody), E.TRUSTED_TYPES_POLICY) {
      if (typeof E.TRUSTED_TYPES_POLICY.createHTML != "function") throw tr('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');
      if (typeof E.TRUSTED_TYPES_POLICY.createScriptURL != "function") throw tr('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');
      const P = ut;
      ut = E.TRUSTED_TYPES_POLICY;
      try {
        Rt = X("");
      } catch (ie) {
        throw ut = P, ie;
      }
    } else E.TRUSTED_TYPES_POLICY === null ? (ut = void 0, Rt = "") : (ut === void 0 && (ut = rn()), ut && typeof Rt == "string" && (Rt = X("")));
    Qt = zn(E);
  }, ka = zt({}, [
    ...Zh,
    ...Qh,
    ...aS
  ]), ki = zt({}, [...$h, ...rS]), Ya = function(E, B, P) {
    return B === qn ? E === "svg" : B === Ee ? E === "svg" && (P === "annotation-xml" || Ur[P]) : !!ka[E];
  }, la = function(E, B, P) {
    return B === qn ? E === "math" : B === Vi ? E === "math" && ri[P] : !!ki[E];
  }, or = function(E, B, P) {
    return B === Vi && !ri[P] || B === Ee && !Ur[P] ? !1 : !ki[E] && (ol[E] || !ka[E]);
  }, cr = function(E) {
    const B = Me(E), P = Ir(Ue(E)), ie = ce(E);
    let Oe = Zn, Pe = "template";
    return ie && ye(ie) === an.element && (Oe = Me(ie), Pe = Ir(Ue(ie))), Aa[B] ? B === Vi ? Ya(P, Oe, Pe) : B === Ee ? la(P, Oe, Pe) : B === qn ? or(P, Oe, Pe) : Ea === "application/xhtml+xml" : !1;
  }, mi = function(E) {
    go(a.removed, { element: E }), Lr(E);
    try {
      ce(E).removeChild(E);
    } catch {
      if (D(E), !ce(E)) throw tr("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place");
    }
  }, li = function(E, B, P) {
    try {
      L(E, B);
    } catch {
      try {
        E.removeAttribute(P);
      } catch {
      }
    }
  }, ua = function(E) {
    mt(E);
    const B = he(E);
    B && Ba(dy(B), (P) => {
      try {
        w(E, P);
      } catch {
      }
    }), ye(E) === an.element && oa(E, !1);
  }, _n = function(E, B, P) {
    if (!P) try {
      P = B.getAttributeNode(E);
    } catch {
      P = null;
    }
    if (go(a.removed, {
      attribute: P || null,
      from: B
    }), P) li(B, P, E);
    else try {
      B.removeAttribute(E);
    } catch {
    }
    if (E === "is")
      if (xa || Mn) try {
        mi(B);
      } catch {
      }
      else try {
        B.setAttribute(E, "");
      } catch {
      }
  }, oa = function(E, B) {
    const P = me(E);
    if (P)
      for (let ie = P.length - 1; ie >= 0; --ie) {
        const Oe = P[ie], Pe = Oe && Oe.name;
        typeof Pe == "string" && !(B && At[rt(Pe)]) && li(E, Oe, Pe);
      }
  }, Mi = function(E, B) {
    let P = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !1;
    const ie = [E];
    for (; ie.length > 0; ) {
      const Oe = ie.pop();
      if (B(Oe) === !1) continue;
      if (P && ye(Oe) === an.element) {
        const He = $(Oe);
        Gi(He) && ie.push(He);
      }
      const Pe = he(Oe);
      if (Pe) for (let He = Pe.length - 1; He >= 0; --He) ie.push(Pe[He]);
    }
  }, mt = function(E) {
    Mi(E, (B) => {
      ye(B) === an.element && oa(B, !0);
    });
  }, Va = function(E) {
    const B = [];
    return Mi(E, (P) => {
      B.push(P);
    }, !0), B;
  }, Es = function(E, B) {
    const P = Vh();
    Ba(Va(E), (ie) => {
      ye(ie) === an.element && Kh(P, ie);
    }), Ba(B, (ie) => {
      ye(ie) === an.element && !yo(P, ie) && oa(ie, !0);
    });
  }, Ki = function(E, B) {
    let P = !1;
    return Ba(a.removed, (ie) => {
      ie.element && (P = P || ie.element === E, mt(ie.element));
    }), Es(E, B), P;
  }, pi = function(E, B) {
    ua(E), Ki(E, B);
  }, jn = 8, fl = function(E, B) {
    const P = ai;
    let ie = null;
    const Oe = () => (ie || (ie = Vh(), Ba(B, (Pe) => {
      Kh(ie, Pe);
    })), ie);
    for (let Pe = 0; ; Pe++) {
      const He = Va(E), Ot = [E];
      let Bn = !1;
      if (Ba(He, (Un) => {
        ye(Un) === an.documentFragment ? go(Ot, Un) : !Bn && !yo(P, Un) && (Bn = yo(Oe(), Un));
      }), !Bn) return;
      if (Pe >= jn) throw tr("the tree kept changing during in-place sanitization; refusing to return it");
      Ba(Ot, (Un, mn) => {
        ks(Un, mn > 0, E, Oe());
      });
    }
  }, ks = function(E, B, P, ie) {
    const Oe = Oi(E);
    let Pe;
    for (; Pe = Oe.nextNode(); )
      !yo(ie, Pe) || yo(ai, Pe) || (B && On(Je.uponSanitizeShadowNode, Pe, null), da(Pe, P));
  }, fr = function(E) {
    if (!ai) return;
    Kh(ai, E);
    const B = hy(Gn, E);
    if (B !== void 0) {
      if (B >= jn) throw tr("the tree kept changing during in-place sanitization; refusing to return it");
      my(Gn, E, B + 1);
    }
  }, Lr = function(E) {
    ai && (Z1(ai, E), hy(Gn, E) === void 0 && my(Gn, E, 0));
  }, St = function(E, B) {
    return kn ? E === "patchsrc" ? !0 : E === "for" && B !== "label" && B !== "output" : !1;
  }, ca = function(E) {
    kn && Mi(E, (B) => {
      const P = ye(B);
      if (P === an.processingInstruction || P === an.comment && An(vS, B.data)) {
        try {
          D(B);
        } catch {
        }
        return !1;
      }
      if (P === an.element) {
        const ie = B, Oe = rt(Ue(B));
        try {
          ie.hasAttribute && ie.hasAttribute("patchsrc") && ie.removeAttribute("patchsrc"), ie.hasAttribute && ie.hasAttribute("for") && St("for", Oe) && ie.removeAttribute("for");
        } catch {
        }
      }
      return !0;
    });
  }, Ka = function(E) {
    let B = null, P = null;
    if (jr) E = "<remove></remove>" + E;
    else {
      const Pe = $1(E, _S);
      P = Pe && Pe[0];
    }
    Ea === "application/xhtml+xml" && Zn === qn && (E = '<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>' + E + "</body></html>");
    const ie = ut ? X(E) : E;
    if (Zn === qn) try {
      B = new A().parseFromString(ie, Ea);
    } catch {
    }
    if (!B || !B.documentElement) {
      B = z.createDocument(Zn, "template", null);
      try {
        B.documentElement.innerHTML = ra ? Rt : ie;
      } catch {
      }
    }
    const Oe = B.body || B.documentElement;
    return E && P && Oe.insertBefore(s.createTextNode(P), Oe.childNodes[0] || null), Zn === qn ? Le.call(B, qi ? "html" : "body")[0] : qi ? B.documentElement : Oe;
  }, Oi = function(E) {
    let B = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
    const P = Te ? Te(E) : E.ownerDocument;
    return fe.call(P || E, E, (B ? 0 : x.SHOW_ELEMENT) | x.SHOW_COMMENT | x.SHOW_TEXT | x.SHOW_PROCESSING_INSTRUCTION | x.SHOW_CDATA_SECTION, null);
  }, Qn = function(E) {
    return E = bo(E, _t, " "), E = bo(E, Ye, " "), E = bo(E, it, " "), E;
  }, at = function(E) {
    var B;
    dr(E);
    const P = (B = E.querySelectorAll) === null || B === void 0 ? void 0 : B.call(E, "template");
    P && Ba(P, (ie) => {
      Gi(ie.content) && at(ie.content);
    });
  }, dl = "table,tbody,thead,tfoot,tr,colgroup", fu = zt({}, [
    "caption",
    "colgroup",
    "col",
    "thead",
    "tbody",
    "tfoot",
    "tr",
    "td",
    "th",
    "style",
    "script",
    "template"
  ]), Hr = function(E) {
    var B;
    if (Ea === "application/xhtml+xml") return;
    const P = (B = E.querySelectorAll) === null || B === void 0 ? void 0 : B.call(E, dl);
    !P || P.length === 0 || Ba(P, (ie) => {
      Ba(dy(he(ie)), (Oe) => {
        const Pe = ye(Oe);
        if (!(Pe === an.text ? An(oS, Oe.data) : Pe === an.element && !fu[Ir(Ue(Oe))])) return;
        let He = ie;
        for (; He && Ir(Ue(He)) !== "table"; ) He = He === E ? null : ce(He);
        const Ot = He && He !== E ? ce(He) : null;
        if (Ot) try {
          Ot.insertBefore(Oe, He);
        } catch {
        }
      });
    });
  }, dr = function(E) {
    Hr(E), E.normalize();
    const B = Oi(E, !0);
    let P = null, ie = B.nextNode();
    for (; ie; ) {
      let Oe = ie.data;
      if (An(xy, Oe) && (Oe = bo(Oe, xy, ""), ie.data = Oe), An(Sy, Oe) && (Oe = Qn(Oe), ie.data = Oe), Oe && ye(ie) === an.text) {
        if (P) {
          const Pe = P.data, He = Pe[Pe.length - 1] + Oe[0];
          An(Sy, He) && (P.data = Qn(Pe + Oe[0]));
        }
        P = ie;
      }
      ie = B.nextNode();
    }
  }, Ma = function(E) {
    const B = Be ? Be(E) : null;
    return typeof B != "string" || rt(B) !== "form" ? !1 : typeof E.nodeName != "string" || typeof E.textContent != "string" || typeof E.removeChild != "function" || E.attributes !== me(E) || typeof E.removeAttribute != "function" || typeof E.removeAttributeNode != "function" || typeof E.getAttributeNode != "function" || typeof E.setAttribute != "function" || typeof E.namespaceURI != "string" || typeof E.insertBefore != "function" || typeof E.hasChildNodes != "function" || E.nodeType !== ke(E) || E.childNodes !== he(E);
  }, Sn = function(E) {
    if (!ke || typeof E != "object" || E === null) return null;
    try {
      const B = ke(E);
      return typeof B == "number" ? B : null;
    } catch {
      return null;
    }
  }, Gi = function(E) {
    return Sn(E) === an.documentFragment;
  }, Oa = function(E) {
    return Sn(E) !== null;
  };
  function On(xe, E, B) {
    xe.length !== 0 && Ba(xe, (P) => {
      P.call(a, E, B, Qt);
    });
  }
  const wi = function(E, B) {
    const P = !!TS[B], ie = !!SS[B];
    return !P && !ie && !xS[B] || Me(E) !== qn ? !1 : P ? E.hasChildNodes() : Oa(E.firstElementChild) ? !0 : ie && typeof E.textContent == "string" && An(Ph, E.textContent);
  }, hl = function(E, B, P) {
    return !!(kn && P === an.element && E.hasChildNodes() && !Oa(E.firstElementChild) && An(Ph, E.textContent) && An(Ph, E.innerHTML) || kn && P === an.element && wi(E, B) || P === an.processingInstruction || kn && P === an.comment && An(gS, E.data));
  }, Ci = function(E, B) {
    if (E instanceof RegExp) return An(E, B);
    if (E instanceof Function) {
      for (var P = arguments.length, ie = new Array(P > 2 ? P - 2 : 0), Oe = 2; Oe < P; Oe++) ie[Oe - 2] = arguments[Oe];
      return !!E(B, ...ie);
    }
    return !1;
  }, fa = function(E, B, P) {
    if (!hn[B] && Ms(B) && Ci(Ge.tagNameCheck, B)) return !1;
    if (Ta && !Jt[B] && !Jt[Ir(B)]) {
      const ie = ce(E), Oe = he(E);
      if (Oe && ie) {
        const Pe = Oe.length;
        for (let He = Pe - 1; He >= 0; --He) {
          const Ot = E === P ? C(Oe[He], !0) : Oe[He];
          ie.insertBefore(Ot, re(E));
        }
      }
    }
    return mi(E), !0;
  }, qr = function(E, B, P, ie) {
    return E.length === 0 ? B : B === P || B === ie ? To(B) : B;
  }, Ga = function(E, B) {
    return E === B || ce(E) !== null ? !1 : (La && mt(E), Lr(E), !0);
  }, hr = function(E, B) {
    if (fr(E), On(Je.beforeSanitizeElements, E, null), Ga(E, B)) return !0;
    if (Ma(E))
      return mi(E), !0;
    const P = rt(Ue(E)), ie = ye(E);
    if (be = qr(Je.uponSanitizeElement, be, di, Sa), On(Je.uponSanitizeElement, E, {
      tagName: P,
      allowedTags: be
    }), Ga(E, B)) return !0;
    if (hl(E, P, ie))
      return mi(E), !0;
    if ((hn[P] || !(sn.tagCheck instanceof Function && sn.tagCheck(P)) && !be[P]) && fa(E, P, B)) return !0;
    if (ie === an.element && !cr(E) || (P === "noscript" || P === "noembed" || P === "noframes") && An(yS, E.innerHTML))
      return mi(E), !0;
    if (En && ie === an.text) {
      const Oe = E.textContent, Pe = Qn(Oe);
      Oe !== Pe && (go(a.removed, { element: E.cloneNode() }), E.textContent = Pe);
    }
    return On(Je.afterSanitizeElements, E, null), Ga(E, B);
  }, mr = function(E, B, P) {
    if (ta[B] || St(B, E) || Yi && (B === "id" || B === "name") && (P in s || P in si)) return !1;
    const ie = At[B] || sn.attributeCheck instanceof Function && sn.attributeCheck(B, E);
    if (_a && An(cn, B) || Ai && An(Ua, B)) return !0;
    if (!ie) return Ms(E) && Ci(Ge.tagNameCheck, E) && Ci(Ge.attributeNameCheck, B, E) || B === "is" && Ge.allowCustomizedBuiltInElements && Ci(Ge.tagNameCheck, P);
    if (aa[B]) return !0;
    const Oe = bo(P, yn, "");
    return An(Nt, Oe) || (B === "src" || B === "xlink:href" || B === "href") && E !== "script" && Xh(P, "data:") === 0 && De[E] || ii && !An(fi, Oe) ? !0 : !P;
  }, Yr = zt({}, [
    "annotation-xml",
    "color-profile",
    "font-face",
    "font-face-format",
    "font-face-name",
    "font-face-src",
    "font-face-uri",
    "missing-glyph"
  ]), Ms = function(E) {
    return !Yr[Ir(E)] && An(Xt, E);
  }, Vr = function(E, B, P, ie) {
    if (ut && typeof I == "object" && typeof I.getAttributeType == "function" && !P) switch (I.getAttributeType(E, B)) {
      case "TrustedHTML":
        return X(ie);
      case "TrustedScriptURL":
        return Fe(ie);
    }
    return ie;
  }, vi = function(E, B, P, ie) {
    try {
      return P ? E.setAttributeNS(P, B, ie) : E.setAttribute(B, ie), Ma(E) ? (mi(E), !1) : !0;
    } catch {
      return _n(B, E), !1;
    }
  }, Kr = function(E, B) {
    return kn && An(bS, B) ? !0 : Ir(E) === "attributename" && Xh(B, "href") !== -1;
  }, Os = function(E, B) {
    if (On(Je.beforeSanitizeAttributes, E, null), Ga(E, B)) return;
    const P = Re(E);
    if (!P || Ma(E)) return;
    At = qr(Je.uponSanitizeAttribute, At, hi, ia);
    const ie = {
      attrName: "",
      attrValue: "",
      keepAttr: !0,
      allowedAttributes: At,
      forceKeepAttr: void 0
    };
    let Oe = P.length;
    const Pe = rt(Ue(E));
    for (; Oe--; ) {
      const He = P[Oe];
      if (!He) continue;
      const Ot = He.name, Bn = He.namespaceURI, Un = He.value, mn = rt(Ot), en = Un;
      let Bt = Ot === "value" ? en : F1(en), Ii = !1;
      if (ie.attrName = mn, ie.attrValue = Bt, ie.keepAttr = !0, ie.forceKeepAttr = void 0, On(Je.uponSanitizeAttribute, E, ie), Bt = ie.attrValue, rr && (mn === "id" || mn === "name") && Xh(Bt, sr) !== 0 && (_n(Ot, E, He), Bt = sr + Bt, Ii = !0), Kr(Ot, Bt)) {
        _n(Ot, E, He);
        continue;
      }
      if (!ie.forceKeepAttr) {
        if (!ie.keepAttr) {
          _n(Ot, E, He);
          continue;
        }
        if (!na && An(Ay, Bt)) {
          _n(Ot, E, He);
          continue;
        }
        if (En && (Bt = Qn(Bt)), !mr(Pe, mn, Bt)) {
          _n(Ot, E, He);
          continue;
        }
        Bt = Vr(Pe, mn, Bn, Bt), Bt !== en && vi(E, Ot, Bn, Bt) && Ii && fy(a.removed);
      }
    }
    On(Je.afterSanitizeAttributes, E, null), Ga(E, B);
  }, da = function(E, B) {
    hr(E, B), Os(E, B), Gi(E.content) && un(E.content);
  }, un = function(E) {
    let B = null;
    const P = Oi(E);
    for (On(Je.beforeSanitizeShadowDOM, E, null); B = P.nextNode(); )
      if (On(Je.uponSanitizeShadowNode, B, null), da(B, E), ye(B) === an.element) {
        const ie = $(B);
        Gi(ie) && (Xi(ie), un(ie));
      }
    En && dr(E), On(Je.afterSanitizeShadowDOM, E, null);
  }, Xi = function(E) {
    const B = [{
      node: E,
      shadow: null
    }];
    for (; B.length > 0; ) {
      const P = B.pop();
      if (P.shadow) {
        un(P.shadow);
        continue;
      }
      const ie = P.node, Oe = ye(ie) === an.element, Pe = he(ie);
      if (Pe) for (let He = Pe.length - 1; He >= 0; --He) B.push({
        node: Pe[He],
        shadow: null
      });
      if (Oe) {
        const He = Be ? Be(ie) : null;
        if (typeof He == "string" && rt(He) === "template") {
          const Ot = ie.content;
          Gi(Ot) && B.push({
            node: Ot,
            shadow: null
          });
        }
      }
      if (Oe) {
        const He = $(ie);
        Gi(He) && B.push({
          node: null,
          shadow: He
        }, {
          node: He,
          shadow: null
        });
      }
    }
  }, ws = function(E) {
    let B = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, P = null, ie = null, Oe = null, Pe = null;
    if (ra = !E, ra && (E = "<!-->"), typeof E != "string" && !Oa(E) && (E = tS(E), typeof E != "string"))
      throw tr("dirty is not a string, aborting");
    if (!a.isSupported) return E;
    Ei ? (be = Sa, At = ia) : ln(B), ur = Qt, a.removed = [];
    const He = La && typeof E != "string" && Oa(E);
    let Ot = [];
    const Bn = ai, Un = Gn;
    if (He) {
      ca(E), Ot = Va(E);
      const Bt = Ue(E);
      if (typeof Bt == "string") {
        const Ii = rt(Bt);
        if (!be[Ii] || hn[Ii])
          throw pi(E, Ot), tr("root node is forbidden and cannot be sanitized in-place");
      }
      if (Ma(E))
        throw pi(E, Ot), tr("root node is clobbered and cannot be sanitized in-place");
      ai = Vh(), Gn = Q1();
    } else if (Oa(E))
      P = Ka("<!---->"), ie = P.ownerDocument.importNode(E, !0), ie.nodeType === an.element && ie.nodeName === "BODY" || ie.nodeName === "HTML" ? P = ie : P.appendChild(ie), Xi(P);
    else {
      if (!xa && !En && !qi && E.indexOf("<") === -1) return ge(E);
      if (P = Ka(E), !P) return xa ? null : Ts ? Rt : "";
    }
    P && jr && mi(P.firstChild);
    const mn = He ? E : P;
    try {
      He && Xi(E);
      const Bt = Oi(mn);
      for (; Oe = Bt.nextNode(); ) da(Oe, mn);
      He && fl(E, Ot);
    } catch (Bt) {
      throw He && pi(E, Ot), Bt;
    } finally {
      ai = Bn, Gn = Un;
    }
    if (He) {
      if (Ki(E, Ot)) throw tr("a node selected for removal could not be safely returned; refusing to sanitize in place");
      return En && at(E), E;
    }
    if (xa) {
      if (En && at(P), Mn)
        for (Pe = Ke.call(P.ownerDocument); P.firstChild; ) Pe.appendChild(P.firstChild);
      else Pe = P;
      return (At.shadowroot || At.shadowrootmode) && (Pe = pt.call(u, Pe, !0)), Pe;
    }
    En && dr(P);
    let en = qi ? P.outerHTML : P.innerHTML;
    return qi && be["!doctype"] && P.ownerDocument && P.ownerDocument.doctype && P.ownerDocument.doctype.name && An(mS, P.ownerDocument.doctype.name) && (en = "<!DOCTYPE " + P.ownerDocument.doctype.name + \`>
\` + en), ge(en);
  };
  return a.sanitize = function(xe) {
    let E = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
    const B = ur, P = be, ie = At, Oe = a.removed;
    ur = null;
    try {
      return ws(xe, E);
    } finally {
      ur = B, B && (Ei || ln(B), be = P, At = ie, a.removed = Oe);
    }
  }, a.setConfig = function() {
    let xe = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    ln(xe), Ei = !0, Sa = be, ia = At;
  }, a.clearConfig = function() {
    Qt = null, Ei = !1, Sa = null, ia = null, ut = Tt, Rt = "";
  }, a.isValidAttribute = function(xe, E, B) {
    Qt || ln({});
    const P = rt(xe), ie = rt(E);
    return typeof B == "string" && (Kr(E, B) || !na && An(Ay, B)) ? !1 : mr(P, ie, B);
  }, a.addHook = function(xe, E) {
    typeof E == "function" && ci(Je, xe) && go(Je[xe], E);
  }, a.removeHook = function(xe, E) {
    if (ci(Je, xe)) {
      if (E !== void 0) {
        const B = G1(Je[xe], E);
        return B === -1 ? void 0 : X1(Je[xe], B, 1)[0];
      }
      return fy(Je[xe]);
    }
  }, a.removeHooks = function(xe) {
    ci(Je, xe) && (Je[xe] = []);
  }, a.removeAllHooks = function() {
    Je = Ey();
  }, a;
}
Wy();
function kS(r, a) {
  const s = /<svg\\b([^>]*)>/i.exec(r), u = r.lastIndexOf("</svg>");
  if (!s || u < 0) return null;
  const d = s[1] ?? "";
  let m = r.slice(s.index + s[0].length, u), v = 0, y = 0;
  const x = /\\bviewBox\\s*=\\s*(['"])([^'"]+)\\1/i.exec(d);
  if (x) {
    const C = x[2].trim().split(/[\\s,]+/).map(Number);
    C.length === 4 && Number.isFinite(C[0]) && Number.isFinite(C[1]) && (v = -C[0], y = -C[1]);
  }
  const A = /* @__PURE__ */ new Set();
  if (m.replace(/\\bid\\s*=\\s*(['"])([^'"]+)\\1/gi, (C, D, w) => (A.add(w), C)), A.size > 0) {
    const C = a.replace(/[^a-zA-Z0-9_-]/g, "_");
    for (const D of A) {
      const w = D.replace(/[.*+?^\${}()|[\\]\\\\]/g, "\\\\$&"), L = \`\${C}_\${D}\`;
      m = m.replace(new RegExp(\`(\\\\bid\\\\s*=\\\\s*['"])\${w}(['"])\`, "g"), \`$1\${L}$2\`).replace(new RegExp(\`url\\\\(\\\\s*#\${w}\\\\s*\\\\)\`, "g"), \`url(#\${L})\`).replace(new RegExp(\`(\\\\b(?:xlink:)?href\\\\s*=\\\\s*['"])#\${w}(['"])\`, "g"), \`$1#\${L}$2\`);
    }
  }
  const I = /\\bfill\\s*=\\s*(['"])([^'"]+)\\1/i.exec(d), _ = /\\bstyle\\s*=\\s*(['"])([^'"]+)\\1/i.exec(d);
  return {
    innerHtml: m,
    translateX: v,
    translateY: y,
    rootFill: I?.[2],
    rootStyle: _?.[2]
  };
}
const So = /* @__PURE__ */ new Map();
function MS(r, a) {
  if (!r.sourceSvg) return null;
  const s = \`\${r.id}:\${r.revision}:\${a}\`;
  if (So.has(s))
    return So.get(s) ?? null;
  const u = kS(r.sourceSvg, a);
  return So.size > 400 && So.clear(), So.set(s, u), u;
}
function OS(r, a, s, u) {
  if (a.kind !== "character" && a.kind !== "artwork" && a.kind !== "image")
    return;
  if (u && u.objectId === a.id && r.poses[u.poseId])
    return u.poseId;
  if (s?.poseId && r.poses[s.poseId])
    return s.poseId;
  if ("poseOverrideId" in a && a.poseOverrideId && r.poses[a.poseOverrideId])
    return a.poseOverrideId;
  const d = r.assets[s?.overrideAssetId ?? a.assetId];
  if (d && (d.kind === "character" || d.kind === "artwork" || d.kind === "image"))
    return d.defaultPoseId;
}
function wS(r, a, s) {
  if (s) {
    if (s.artworkId) {
      const u = r.artworks[s.artworkId];
      return u ? { kind: "artwork", artwork: u, pose: s } : { kind: "missing", reason: \`Missing artwork for pose "\${s.name}"\` };
    }
    return s.imageSource ? {
      kind: "image",
      source: s.imageSource,
      intrinsicSize: s.intrinsicSize,
      pose: s
    } : { kind: "missing", reason: \`Pose "\${s.name}" has no artwork source\` };
  }
  if (a?.kind === "character") {
    const u = r.artworks[a.originalArtworkId];
    return u ? { kind: "artwork", artwork: u } : { kind: "missing", reason: \`Missing original artwork for \${a.name}\` };
  }
  if (a?.kind === "artwork") {
    const u = r.artworks[a.artworkId];
    return u ? { kind: "artwork", artwork: u } : { kind: "missing", reason: \`Missing artwork for \${a.name}\` };
  }
  return a?.kind === "image" ? {
    kind: "image",
    source: a.source,
    intrinsicSize: a.intrinsicSize
  } : { kind: "missing", reason: "Missing asset" };
}
function ky(r, a) {
  return r ? r.kind === "solid" ? r.color : "url(#" + a + ")" : "none";
}
function My(r, a, s, u) {
  if (!r || r.kind === "solid") return null;
  const d = [...r.stops].sort((v, y) => v.offset - y.offset).map((v) => /* @__PURE__ */ K.jsx(
    "stop",
    {
      offset: v.offset,
      stopColor: v.color,
      stopOpacity: v.opacity
    },
    v.id
  )), m = r.units === "objectBoundingBox";
  return r.kind === "linearGradient" ? /* @__PURE__ */ K.jsx(
    "linearGradient",
    {
      id: a,
      gradientUnits: m ? "objectBoundingBox" : "userSpaceOnUse",
      x1: m ? r.start.x : s + r.start.x,
      y1: m ? r.start.y : u + r.start.y,
      x2: m ? r.end.x : s + r.end.x,
      y2: m ? r.end.y : u + r.end.y,
      children: d
    }
  ) : /* @__PURE__ */ K.jsx(
    "radialGradient",
    {
      id: a,
      gradientUnits: m ? "objectBoundingBox" : "userSpaceOnUse",
      cx: m ? r.start.x : s + r.start.x,
      cy: m ? r.start.y : u + r.start.y,
      r: Math.max(
        1e-3,
        Math.hypot(r.end.x - r.start.x, r.end.y - r.start.y)
      ),
      children: d
    }
  );
}
const e0 = ({
  artwork: r,
  onSelectNode: a,
  selectedNodeIds: s = [],
  editingNodeId: u,
  onDoubleClickNode: d,
  renderEditingTextNode: m,
  opacity: v = 1
}) => {
  const y = Jc.useId();
  if (r.sourceSvg && r.revision === 1 && !a) {
    const A = MS(r, y);
    if (A) {
      const I = A.translateX !== 0 || A.translateY !== 0 ? \`translate(\${A.translateX} \${A.translateY})\` : void 0;
      return /* @__PURE__ */ K.jsx(
        "g",
        {
          opacity: v,
          transform: I,
          fill: A.rootFill,
          dangerouslySetInnerHTML: { __html: A.innerHtml }
        },
        \`svg-\${r.id}-\${r.revision}-\${y}\`
      );
    }
  }
  const x = (A, I = v) => {
    const _ = r.nodes[A];
    if (!_ || !_.visible) return null;
    const C = y + "-fill-" + _.id, D = y + "-stroke-" + _.id, w = _.appearance.fills.find((pe) => pe.enabled), L = w ? ky(w.paint, C) : "none", re = w ? w.paint.opacity : 1, he = _.appearance.strokes.find(
      (pe) => pe.enabled !== !1
    ), ce = he ? ky(he.paint, D) : "none", $ = he ? he.width : 0, { x: me, y: ke } = _.transform.position, { width: Be, height: Te } = _.transform.size, ye = me + Be / 2, Ue = ke + Te / 2, $e = _.transform.rotationDeg, Me = (_.transform.flipX ? -1 : 1) * (_.transform.scale?.x ?? 1), Re = (_.transform.flipY ? -1 : 1) * (_.transform.scale?.y ?? 1), ut = [];
    _.svgTransform && ut.push(_.svgTransform), $e && ut.push(\`rotate(\${$e} \${ye} \${Ue})\`), (Me !== 1 || Re !== 1) && ut.push(
      \`translate(\${ye} \${Ue}) scale(\${Me} \${Re}) translate(\${-ye} \${-Ue})\`
    );
    const Rt = ut.length > 0 ? ut.join(" ") : void 0, Tt = s.includes(_.id), ve = a ? (pe) => {
      pe.stopPropagation(), a(_.id, pe);
    } : void 0;
    if (_.kind === "group")
      return /* @__PURE__ */ K.jsx(
        "g",
        {
          transform: Rt,
          opacity: _.appearance.opacity * I,
          onMouseDown: ve,
          children: _.childIds.map((pe) => x(pe, 1))
        },
        _.id
      );
    let Ie = null;
    if (_.kind === "shape") {
      const pe = _.geometry;
      if (pe.kind === "rectangle")
        Ie = /* @__PURE__ */ K.jsx(
          "rect",
          {
            x: me,
            y: ke,
            width: Be,
            height: Te,
            rx: pe.radius,
            fill: L,
            fillOpacity: re,
            stroke: ce,
            strokeWidth: $
          }
        );
      else if (pe.kind === "ellipse")
        Ie = /* @__PURE__ */ K.jsx(
          "ellipse",
          {
            cx: ye,
            cy: Ue,
            rx: Be / 2,
            ry: Te / 2,
            fill: L,
            fillOpacity: re,
            stroke: ce,
            strokeWidth: $
          }
        );
      else if (pe.kind === "polygon") {
        const X = pe.points.map((ge) => \`\${me + ge.x},\${ke + ge.y}\`).join(" ");
        Ie = /* @__PURE__ */ K.jsx(
          "polygon",
          {
            points: X,
            fill: L,
            fillOpacity: re,
            stroke: ce,
            strokeWidth: $,
            strokeLinejoin: "round"
          }
        );
      } else if (pe.kind === "star") {
        const X = [], ge = Math.max(3, pe.points), Fe = Math.min(Be, Te) / 2, rn = Fe * pe.innerRatio;
        for (let Ut = 0; Ut < ge * 2; Ut++) {
          const z = Ut % 2 === 0 ? Fe : rn, fe = Math.PI / ge * Ut - Math.PI / 2;
          X.push(\`\${ye + Math.cos(fe) * z},\${Ue + Math.sin(fe) * z}\`);
        }
        Ie = /* @__PURE__ */ K.jsx(
          "polygon",
          {
            points: X.join(" "),
            fill: L,
            fillOpacity: re,
            stroke: ce,
            strokeWidth: $,
            strokeLinejoin: "round"
          }
        );
      } else if (pe.kind === "line")
        Ie = /* @__PURE__ */ K.jsx(
          "line",
          {
            x1: me + pe.from.x,
            y1: ke + pe.from.y,
            x2: me + pe.to.x,
            y2: ke + pe.to.y,
            stroke: ce !== "none" ? ce : L,
            strokeWidth: $ || 4,
            strokeLinecap: "round"
          }
        );
      else if (pe.kind === "path") {
        const X = pe.segments.map((ge) => {
          const Fe = ge.command;
          return Fe.kind === "M" ? \`M \${me + Fe.to.x} \${ke + Fe.to.y}\` : Fe.kind === "L" ? \`L \${me + Fe.to.x} \${ke + Fe.to.y}\` : Fe.kind === "Q" ? \`Q \${me + Fe.control.x} \${ke + Fe.control.y} \${me + Fe.to.x} \${ke + Fe.to.y}\` : Fe.kind === "C" ? \`C \${me + Fe.control1.x} \${ke + Fe.control1.y} \${me + Fe.control2.x} \${ke + Fe.control2.y} \${me + Fe.to.x} \${ke + Fe.to.y}\` : "Z";
        }).join(" ");
        Ie = /* @__PURE__ */ K.jsx(
          "path",
          {
            d: X,
            fill: L,
            fillOpacity: re,
            fillRule: pe.fillRule,
            stroke: ce,
            strokeWidth: $,
            strokeLinecap: he?.cap ?? "round",
            strokeLinejoin: he?.join ?? "round"
          }
        );
      }
    } else _.kind === "text" && (u === _.id && m ? Ie = m(_, { x: me, y: ke, width: Be, height: Te, color: L }) : Ie = /* @__PURE__ */ K.jsx(
      "text",
      {
        x: ye,
        y: Ue,
        textAnchor: "middle",
        dominantBaseline: "central",
        fontFamily: _.style.fontFamily,
        fontSize: _.style.fontSize,
        fontWeight: _.style.fontWeight,
        fontStyle: _.style.italic ? "italic" : "normal",
        textDecoration: _.style.underline ? "underline" : void 0,
        letterSpacing: _.style.letterSpacing || void 0,
        fill: L,
        children: _.text.split(\`
\`).map((pe, X, ge) => /* @__PURE__ */ K.jsx(
          "tspan",
          {
            x: ye,
            dy: X ? _.style.fontSize * _.style.lineHeight : -(ge.length - 1) * _.style.fontSize * _.style.lineHeight / 2,
            children: pe || " "
          },
          X
        ))
      }
    ));
    return /* @__PURE__ */ K.jsxs(
      "g",
      {
        transform: Rt,
        opacity: _.appearance.opacity * I,
        strokeOpacity: he?.paint.opacity,
        onMouseDown: ve,
        onDoubleClick: d ? (pe) => d(_.id, pe) : void 0,
        children: [
          (w?.paint.kind && w.paint.kind !== "solid" || he?.paint.kind && he.paint.kind !== "solid") && /* @__PURE__ */ K.jsxs("defs", { children: [
            My(w?.paint, C, me, ke),
            My(he?.paint, D, me, ke)
          ] }),
          Ie,
          Tt && /* @__PURE__ */ K.jsx(
            "rect",
            {
              x: me - 2,
              y: ke - 2,
              width: Be + 4,
              height: Te + 4,
              fill: "none",
              stroke: "var(--cs-accent)",
              strokeWidth: 2,
              strokeDasharray: "4 3"
            }
          )
        ]
      },
      _.id
    );
  };
  return /* @__PURE__ */ K.jsx("g", { children: r.rootNodeIds.map((A) => x(A, v)) });
}, Oy = (r) => {
  let a;
  const s = /* @__PURE__ */ new Set(), u = (A, I) => {
    const _ = typeof A == "function" ? A(a) : A;
    if (!Object.is(_, a)) {
      const C = a;
      a = I ?? (typeof _ != "object" || _ === null) ? _ : Object.assign({}, a, _), s.forEach((D) => D(a, C));
    }
  }, d = () => a, y = { setState: u, getState: d, getInitialState: () => x, subscribe: (A) => (s.add(A), () => s.delete(A)) }, x = a = r(u, d, y);
  return y;
}, CS = ((r) => r ? Oy(r) : Oy), IS = (r) => r;
function RS(r, a = IS) {
  const s = Jc.useSyncExternalStore(
    r.subscribe,
    Jc.useCallback(() => a(r.getState()), [r, a]),
    () => a(r.getInitialState())
  );
  return Jc.useDebugValue(s), s;
}
const wy = (r) => {
  const a = CS(r), s = (u) => RS(a, u);
  return Object.assign(s, a), s;
}, DS = ((r) => r ? wy(r) : wy);
var Wc = { exports: {} }, NS = Wc.exports, Cy;
function zS() {
  return Cy || (Cy = 1, (function(r, a) {
    (function(s, u) {
      r.exports = u();
    })(NS, (function() {
      var s = function(c, f) {
        return s = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(h, p) {
          h.__proto__ = p;
        } || function(h, p) {
          for (var b in p) Object.prototype.hasOwnProperty.call(p, b) && (h[b] = p[b]);
        }, s(c, f);
      };
      function u(c, f) {
        if (typeof f != "function" && f !== null)
          throw new TypeError("Class extends value " + String(f) + " is not a constructor or null");
        s(c, f);
        function h() {
          this.constructor = c;
        }
        c.prototype = f === null ? Object.create(f) : (h.prototype = f.prototype, new h());
      }
      var d = function() {
        return d = Object.assign || function(f) {
          for (var h, p = 1, b = arguments.length; p < b; p++) {
            h = arguments[p];
            for (var S in h) Object.prototype.hasOwnProperty.call(h, S) && (f[S] = h[S]);
          }
          return f;
        }, d.apply(this, arguments);
      };
      function m(c, f, h) {
        for (var p = 0, b = f.length, S; p < b; p++)
          (S || !(p in f)) && (S || (S = Array.prototype.slice.call(f, 0, p)), S[p] = f[p]);
        return c.concat(S || Array.prototype.slice.call(f));
      }
      typeof SuppressedError == "function" && SuppressedError;
      var v = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : Vb, y = Object.keys, x = Array.isArray;
      typeof Promise < "u" && !v.Promise && (v.Promise = Promise);
      function A(c, f) {
        return typeof f != "object" || y(f).forEach(function(h) {
          c[h] = f[h];
        }), c;
      }
      var I = Object.getPrototypeOf, _ = {}.hasOwnProperty;
      function C(c, f) {
        return _.call(c, f);
      }
      function D(c, f) {
        typeof f == "function" && (f = f(I(c))), (typeof Reflect > "u" ? y : Reflect.ownKeys)(f).forEach(function(h) {
          L(c, h, f[h]);
        });
      }
      var w = Object.defineProperty;
      function L(c, f, h, p) {
        w(c, f, A(h && C(h, "get") && typeof h.get == "function" ? {
          get: h.get,
          set: h.set,
          configurable: !0
        } : { value: h, configurable: !0, writable: !0 }, p));
      }
      function re(c) {
        return {
          from: function(f) {
            return c.prototype = Object.create(f.prototype), L(c.prototype, "constructor", c), {
              extend: D.bind(null, c.prototype)
            };
          }
        };
      }
      var he = Object.getOwnPropertyDescriptor;
      function ce(c, f) {
        var h = he(c, f), p;
        return h || (p = I(c)) && ce(p, f);
      }
      var $ = [].slice;
      function me(c, f, h) {
        return $.call(c, f, h);
      }
      function ke(c, f) {
        return f(c);
      }
      function Be(c) {
        if (!c)
          throw new Error("Assertion Failed");
      }
      function Te(c) {
        v.setImmediate ? setImmediate(c) : setTimeout(c, 0);
      }
      function ye(c, f) {
        return c.reduce(function(h, p, b) {
          var S = f(p, b);
          return S && (h[S[0]] = S[1]), h;
        }, {});
      }
      function Ue(c, f) {
        if (typeof f == "string" && C(c, f))
          return c[f];
        if (!f)
          return c;
        if (typeof f != "string") {
          for (var h = [], p = 0, b = f.length; p < b; ++p) {
            var S = Ue(c, f[p]);
            h.push(S);
          }
          return h;
        }
        var k = f.indexOf(".");
        if (k !== -1) {
          var M = c[f.substr(0, k)];
          return M == null ? void 0 : Ue(M, f.substr(k + 1));
        }
      }
      function $e(c, f, h) {
        if (!(!c || f === void 0) && !("isFrozen" in Object && Object.isFrozen(c)))
          if (typeof f != "string" && "length" in f) {
            Be(typeof h != "string" && "length" in h);
            for (var p = 0, b = f.length; p < b; ++p)
              $e(c, f[p], h[p]);
          } else {
            var S = f.indexOf(".");
            if (S !== -1) {
              var k = f.substr(0, S), M = f.substr(S + 1);
              if (M === "")
                h === void 0 ? x(c) && !isNaN(parseInt(k)) ? c.splice(k, 1) : delete c[k] : c[k] = h;
              else {
                var O = c[k];
                if (!O || !C(c, k)) {
                  if (h === void 0)
                    return;
                  O = c[k] = {};
                }
                $e(O, M, h);
              }
            } else
              h === void 0 ? x(c) && !isNaN(parseInt(f)) ? c.splice(f, 1) : delete c[f] : c[f] = h;
          }
      }
      function Me(c, f) {
        typeof f == "string" ? $e(c, f, void 0) : "length" in f && [].map.call(f, function(h) {
          $e(c, h, void 0);
        });
      }
      function Re(c) {
        var f = {};
        for (var h in c)
          C(c, h) && (f[h] = c[h]);
        return f;
      }
      var ut = [].concat;
      function Rt(c) {
        return ut.apply([], c);
      }
      var Tt = "BigUint64Array,BigInt64Array,Array,Boolean,String,Date,RegExp,Blob,File,FileList,FileSystemFileHandle,FileSystemDirectoryHandle,ArrayBuffer,DataView,Uint8ClampedArray,ImageBitmap,ImageData,Map,Set,CryptoKey".split(",").concat(Rt([8, 16, 32, 64].map(function(c) {
        return ["Int", "Uint", "Float"].map(function(f) {
          return f + c + "Array";
        });
      }))).filter(function(c) {
        return v[c];
      }), ve = new Set(Tt.map(function(c) {
        return v[c];
      }));
      function Ie(c) {
        var f = {};
        for (var h in c)
          if (C(c, h)) {
            var p = c[h];
            f[h] = !p || typeof p != "object" || ve.has(p.constructor) ? p : Ie(p);
          }
        return f;
      }
      var pe = null;
      function X(c) {
        pe = /* @__PURE__ */ new WeakMap();
        var f = ge(c);
        return pe = null, f;
      }
      function ge(c) {
        if (!c || typeof c != "object")
          return c;
        var f = pe.get(c);
        if (f)
          return f;
        if (x(c)) {
          f = [], pe.set(c, f);
          for (var h = 0, p = c.length; h < p; ++h)
            f.push(ge(c[h]));
        } else if (ve.has(c.constructor))
          f = c;
        else {
          var b = I(c);
          f = b === Object.prototype ? {} : Object.create(b), pe.set(c, f);
          for (var S in c)
            C(c, S) && (f[S] = ge(c[S]));
        }
        return f;
      }
      var Fe = {}.toString;
      function rn(c) {
        return Fe.call(c).slice(8, -1);
      }
      var Ut = typeof Symbol < "u" ? Symbol.iterator : "@@iterator", z = typeof Ut == "symbol" ? function(c) {
        var f;
        return c != null && (f = c[Ut]) && f.apply(c);
      } : function() {
        return null;
      };
      function fe(c, f) {
        var h = c.indexOf(f);
        return h >= 0 && c.splice(h, 1), h >= 0;
      }
      var Ke = {};
      function Le(c) {
        var f, h, p, b;
        if (arguments.length === 1) {
          if (x(c))
            return c.slice();
          if (this === Ke && typeof c == "string")
            return [c];
          if (b = z(c)) {
            for (h = []; p = b.next(), !p.done; )
              h.push(p.value);
            return h;
          }
          if (c == null)
            return [c];
          if (f = c.length, typeof f == "number") {
            for (h = new Array(f); f--; )
              h[f] = c[f];
            return h;
          }
          return [c];
        }
        for (f = arguments.length, h = new Array(f); f--; )
          h[f] = arguments[f];
        return h;
      }
      var pt = typeof Symbol < "u" ? function(c) {
        return c[Symbol.toStringTag] === "AsyncFunction";
      } : function() {
        return !1;
      }, Je = [
        "Modify",
        "Bulk",
        "OpenFailed",
        "VersionChange",
        "Schema",
        "Upgrade",
        "InvalidTable",
        "MissingAPI",
        "NoSuchDatabase",
        "InvalidArgument",
        "SubTransaction",
        "Unsupported",
        "Internal",
        "DatabaseClosed",
        "PrematureCommit",
        "ForeignAwait"
      ], _t = [
        "Unknown",
        "Constraint",
        "Data",
        "TransactionInactive",
        "ReadOnly",
        "Version",
        "NotFound",
        "InvalidState",
        "InvalidAccess",
        "Abort",
        "Timeout",
        "QuotaExceeded",
        "Syntax",
        "DataClone"
      ], Ye = Je.concat(_t), it = {
        VersionChanged: "Database version changed by other database connection",
        DatabaseClosed: "Database has been closed",
        Abort: "Transaction aborted",
        TransactionInactive: "Transaction has already completed or failed",
        MissingAPI: "IndexedDB API missing. Please visit https://tinyurl.com/y2uuvskb"
      };
      function cn(c, f) {
        this.name = c, this.message = f;
      }
      re(cn).from(Error).extend({
        toString: function() {
          return this.name + ": " + this.message;
        }
      });
      function Ua(c, f) {
        return c + ". Errors: " + Object.keys(f).map(function(h) {
          return f[h].toString();
        }).filter(function(h, p, b) {
          return b.indexOf(h) === p;
        }).join(\`
\`);
      }
      function fi(c, f, h, p) {
        this.failures = f, this.failedKeys = p, this.successCount = h, this.message = Ua(c, f);
      }
      re(fi).from(cn);
      function yn(c, f) {
        this.name = "BulkError", this.failures = Object.keys(f).map(function(h) {
          return f[h];
        }), this.failuresByPos = f, this.message = Ua(c, this.failures);
      }
      re(yn).from(cn);
      var Xt = Ye.reduce(function(c, f) {
        return c[f] = f + "Error", c;
      }, {}), Nt = cn, be = Ye.reduce(function(c, f) {
        var h = f + "Error";
        function p(b, S) {
          this.name = h, b ? typeof b == "string" ? (this.message = "".concat(b).concat(S ? \`
 \` + S : ""), this.inner = S || null) : typeof b == "object" && (this.message = "".concat(b.name, " ").concat(b.message), this.inner = b) : (this.message = it[f] || h, this.inner = null);
        }
        return re(p).from(Nt), c[f] = p, c;
      }, {});
      be.Syntax = SyntaxError, be.Type = TypeError, be.Range = RangeError;
      var di = _t.reduce(function(c, f) {
        return c[f + "Error"] = be[f], c;
      }, {});
      function At(c, f) {
        if (!c || c instanceof cn || c instanceof TypeError || c instanceof SyntaxError || !c.name || !di[c.name])
          return c;
        var h = new di[c.name](f || c.message, c);
        return "stack" in c && L(h, "stack", {
          get: function() {
            return this.inner.stack;
          }
        }), h;
      }
      var hi = Ye.reduce(function(c, f) {
        return ["Syntax", "Type", "Range"].indexOf(f) === -1 && (c[f + "Error"] = be[f]), c;
      }, {});
      hi.ModifyError = fi, hi.DexieError = cn, hi.BulkError = yn;
      function Ge() {
      }
      function hn(c) {
        return c;
      }
      function ta(c, f) {
        return c == null || c === hn ? f : function(h) {
          return f(c(h));
        };
      }
      function sn(c, f) {
        return function() {
          c.apply(this, arguments), f.apply(this, arguments);
        };
      }
      function Ai(c, f) {
        return c === Ge ? f : function() {
          var h = c.apply(this, arguments);
          h !== void 0 && (arguments[0] = h);
          var p = this.onsuccess, b = this.onerror;
          this.onsuccess = null, this.onerror = null;
          var S = f.apply(this, arguments);
          return p && (this.onsuccess = this.onsuccess ? sn(p, this.onsuccess) : p), b && (this.onerror = this.onerror ? sn(b, this.onerror) : b), S !== void 0 ? S : h;
        };
      }
      function _a(c, f) {
        return c === Ge ? f : function() {
          c.apply(this, arguments);
          var h = this.onsuccess, p = this.onerror;
          this.onsuccess = this.onerror = null, f.apply(this, arguments), h && (this.onsuccess = this.onsuccess ? sn(h, this.onsuccess) : h), p && (this.onerror = this.onerror ? sn(p, this.onerror) : p);
        };
      }
      function ii(c, f) {
        return c === Ge ? f : function() {
          var h = c.apply(this, arguments), p = arguments[0];
          A(p, h);
          var b = this.onsuccess, S = this.onerror;
          this.onsuccess = null, this.onerror = null;
          var k = f.apply(this, arguments);
          return b && (this.onsuccess = this.onsuccess ? sn(b, this.onsuccess) : b), S && (this.onerror = this.onerror ? sn(S, this.onerror) : S), h === void 0 ? k === void 0 ? void 0 : k : A(h, k);
        };
      }
      function na(c, f) {
        return c === Ge ? f : function() {
          return f.apply(this, arguments) === !1 ? !1 : c.apply(this, arguments);
        };
      }
      function En(c, f) {
        return c === Ge ? f : function() {
          var h = c.apply(this, arguments);
          if (h && typeof h.then == "function") {
            for (var p = this, b = arguments.length, S = new Array(b); b--; )
              S[b] = arguments[b];
            return h.then(function() {
              return f.apply(p, S);
            });
          }
          return f.apply(this, arguments);
        };
      }
      var kn = typeof location < "u" && /^(http|https):\\/\\/(localhost|127\\.0\\.0\\.1)/.test(location.href);
      function qi(c, f) {
        kn = c;
      }
      var Ei = {}, Sa = 100, ia = typeof Promise > "u" ? [] : (function() {
        var c = Promise.resolve();
        if (typeof crypto > "u" || !crypto.subtle)
          return [c, I(c), c];
        var f = crypto.subtle.digest("SHA-512", new Uint8Array([0]));
        return [f, I(f), c];
      })(), jr = ia[0], xa = ia[1], Mn = ia[2], Ts = xa && xa.then, Yi = jr && jr.constructor, rr = !!Mn;
      function sr() {
        queueMicrotask(Ur);
      }
      var Ta = function(c, f) {
        Ha.push([c, f]), ai && (sr(), ai = !1);
      }, La = !0, ai = !0, Gn = [], Xn = [], Jt = hn, bn = {
        id: "global",
        global: !0,
        ref: 0,
        unhandleds: [],
        onunhandled: Ge,
        pgp: !1,
        env: {},
        finalize: Ge
      }, De = bn, Ha = [], aa = 0, lr = [];
      function Ee(c) {
        if (typeof this != "object")
          throw new TypeError("Promises must be constructed via new");
        this._listeners = [], this._lib = !1;
        var f = this._PSD = De;
        if (typeof c != "function") {
          if (c !== Ei)
            throw new TypeError("Not a function");
          this._state = arguments[1], this._value = arguments[2], this._state === !1 && ra(this, this._value);
          return;
        }
        this._state = null, this._value = null, ++f.ref, Zn(this, c);
      }
      var Vi = {
        get: function() {
          var c = De, f = ln;
          function h(p, b) {
            var S = this, k = !c.global && (c !== De || f !== ln), M = k && !la(), O = new Ee(function(N, V) {
              Br(S, new qn(oa(p, c, k, M), oa(b, c, k, M), N, V, c));
            });
            return this._consoleTask && (O._consoleTask = this._consoleTask), O;
          }
          return h.prototype = Ei, h;
        },
        set: function(c) {
          L(this, "then", c && c.prototype === Ei ? Vi : {
            get: function() {
              return c;
            },
            set: Vi.set
          });
        }
      };
      D(Ee.prototype, {
        then: Vi,
        _then: function(c, f) {
          Br(this, new qn(null, null, c, f, De));
        },
        catch: function(c) {
          if (arguments.length === 1)
            return this.then(null, c);
          var f = arguments[0], h = arguments[1];
          return typeof f == "function" ? this.then(null, function(p) {
            return p instanceof f ? h(p) : qa(p);
          }) : this.then(null, function(p) {
            return p && p.name === f ? h(p) : qa(p);
          });
        },
        finally: function(c) {
          return this.then(function(f) {
            return Ee.resolve(c()).then(function() {
              return f;
            });
          }, function(f) {
            return Ee.resolve(c()).then(function() {
              return qa(f);
            });
          });
        },
        timeout: function(c, f) {
          var h = this;
          return c < 1 / 0 ? new Ee(function(p, b) {
            var S = setTimeout(function() {
              return b(new be.Timeout(f));
            }, c);
            h.then(p, b).finally(clearTimeout.bind(null, S));
          }) : this;
        }
      }), typeof Symbol < "u" && Symbol.toStringTag && L(Ee.prototype, Symbol.toStringTag, "Dexie.Promise"), bn.env = ua();
      function qn(c, f, h, p, b) {
        this.onFulfilled = typeof c == "function" ? c : null, this.onRejected = typeof f == "function" ? f : null, this.resolve = h, this.reject = p, this.psd = b;
      }
      D(Ee, {
        all: function() {
          var c = Le.apply(null, arguments).map(or);
          return new Ee(function(f, h) {
            c.length === 0 && f([]);
            var p = c.length;
            c.forEach(function(b, S) {
              return Ee.resolve(b).then(function(k) {
                c[S] = k, --p || f(c);
              }, h);
            });
          });
        },
        resolve: function(c) {
          if (c instanceof Ee)
            return c;
          if (c && typeof c.then == "function")
            return new Ee(function(h, p) {
              c.then(h, p);
            });
          var f = new Ee(Ei, !0, c);
          return f;
        },
        reject: qa,
        race: function() {
          var c = Le.apply(null, arguments).map(or);
          return new Ee(function(f, h) {
            c.map(function(p) {
              return Ee.resolve(p).then(f, h);
            });
          });
        },
        PSD: {
          get: function() {
            return De;
          },
          set: function(c) {
            return De = c;
          }
        },
        totalEchoes: { get: function() {
          return ln;
        } },
        newPSD: ki,
        usePSD: _n,
        scheduler: {
          get: function() {
            return Ta;
          },
          set: function(c) {
            Ta = c;
          }
        },
        rejectionMapper: {
          get: function() {
            return Jt;
          },
          set: function(c) {
            Jt = c;
          }
        },
        follow: function(c, f) {
          return new Ee(function(h, p) {
            return ki(function(b, S) {
              var k = De;
              k.unhandleds = [], k.onunhandled = S, k.finalize = sn(function() {
                var M = this;
                ol(function() {
                  M.unhandleds.length === 0 ? b() : S(M.unhandleds[0]);
                });
              }, k.finalize), c();
            }, f, h, p);
          });
        }
      }), Yi && (Yi.allSettled && L(Ee, "allSettled", function() {
        var c = Le.apply(null, arguments).map(or);
        return new Ee(function(f) {
          c.length === 0 && f([]);
          var h = c.length, p = new Array(h);
          c.forEach(function(b, S) {
            return Ee.resolve(b).then(function(k) {
              return p[S] = { status: "fulfilled", value: k };
            }, function(k) {
              return p[S] = { status: "rejected", reason: k };
            }).then(function() {
              return --h || f(p);
            });
          });
        });
      }), Yi.any && typeof AggregateError < "u" && L(Ee, "any", function() {
        var c = Le.apply(null, arguments).map(or);
        return new Ee(function(f, h) {
          c.length === 0 && h(new AggregateError([]));
          var p = c.length, b = new Array(p);
          c.forEach(function(S, k) {
            return Ee.resolve(S).then(function(M) {
              return f(M);
            }, function(M) {
              b[k] = M, --p || h(new AggregateError(b));
            });
          });
        });
      }), Yi.withResolvers && (Ee.withResolvers = Yi.withResolvers));
      function Zn(c, f) {
        try {
          f(function(h) {
            if (c._state === null) {
              if (h === c)
                throw new TypeError("A promise cannot be resolved with itself.");
              var p = c._lib && sa();
              h && typeof h.then == "function" ? Zn(c, function(b, S) {
                h instanceof Ee ? h._then(b, S) : h.then(b, S);
              }) : (c._state = !0, c._value = h, Aa(c)), p && ri();
            }
          }, ra.bind(null, c));
        } catch (h) {
          ra(c, h);
        }
      }
      function ra(c, f) {
        if (Xn.push(f), c._state === null) {
          var h = c._lib && sa();
          f = Jt(f), c._state = !1, c._value = f, Ea(c), Aa(c), h && ri();
        }
      }
      function Aa(c) {
        var f = c._listeners;
        c._listeners = [];
        for (var h = 0, p = f.length; h < p; ++h)
          Br(c, f[h]);
        var b = c._PSD;
        --b.ref || b.finalize(), aa === 0 && (++aa, Ta(function() {
          --aa === 0 && As();
        }, []));
      }
      function Br(c, f) {
        if (c._state === null) {
          c._listeners.push(f);
          return;
        }
        var h = c._state ? f.onFulfilled : f.onRejected;
        if (h === null)
          return (c._state ? f.resolve : f.reject)(c._value);
        ++f.psd.ref, ++aa, Ta(cu, [h, c, f]);
      }
      function cu(c, f, h) {
        try {
          var p, b = f._value;
          !f._state && Xn.length && (Xn = []), p = kn && f._consoleTask ? f._consoleTask.run(function() {
            return c(b);
          }) : c(b), !f._state && Xn.indexOf(b) === -1 && cl(f), h.resolve(p);
        } catch (S) {
          h.reject(S);
        } finally {
          --aa === 0 && As(), --h.psd.ref || h.psd.finalize();
        }
      }
      function Ur() {
        _n(bn, function() {
          sa() && ri();
        });
      }
      function sa() {
        var c = La;
        return La = !1, ai = !1, c;
      }
      function ri() {
        var c, f, h;
        do
          for (; Ha.length > 0; )
            for (c = Ha, Ha = [], h = c.length, f = 0; f < h; ++f) {
              var p = c[f];
              p[0].apply(null, p[1]);
            }
        while (Ha.length > 0);
        La = !0, ai = !0;
      }
      function As() {
        var c = Gn;
        Gn = [], c.forEach(function(p) {
          p._PSD.onunhandled.call(null, p._value, p);
        });
        for (var f = lr.slice(0), h = f.length; h; )
          f[--h]();
      }
      function ol(c) {
        function f() {
          c(), lr.splice(lr.indexOf(f), 1);
        }
        lr.push(f), ++aa, Ta(function() {
          --aa === 0 && As();
        }, []);
      }
      function Ea(c) {
        Gn.some(function(f) {
          return f._value === c._value;
        }) || Gn.push(c);
      }
      function cl(c) {
        for (var f = Gn.length; f; )
          if (Gn[--f]._value === c._value) {
            Gn.splice(f, 1);
            return;
          }
      }
      function qa(c) {
        return new Ee(Ei, !1, c);
      }
      function rt(c, f) {
        var h = De;
        return function() {
          var p = sa(), b = De;
          try {
            return li(h, !0), c.apply(this, arguments);
          } catch (S) {
            f && f(S);
          } finally {
            li(b, !1), p && ri();
          }
        };
      }
      var Qt = { awaits: 0, echoes: 0, id: 0 }, ur = 0, si = [], Wt = 0, ln = 0, ka = 0;
      function ki(c, f, h, p) {
        var b = De, S = Object.create(b);
        S.parent = b, S.ref = 0, S.global = !1, S.id = ++ka, bn.env, S.env = rr ? {
          Promise: Ee,
          PromiseProp: {
            value: Ee,
            configurable: !0,
            writable: !0
          },
          all: Ee.all,
          race: Ee.race,
          allSettled: Ee.allSettled,
          any: Ee.any,
          resolve: Ee.resolve,
          reject: Ee.reject
        } : {}, f && A(S, f), ++b.ref, S.finalize = function() {
          --this.parent.ref || this.parent.finalize();
        };
        var k = _n(S, c, h, p);
        return S.ref === 0 && S.finalize(), k;
      }
      function Ya() {
        return Qt.id || (Qt.id = ++ur), ++Qt.awaits, Qt.echoes += Sa, Qt.id;
      }
      function la() {
        return Qt.awaits ? (--Qt.awaits === 0 && (Qt.id = 0), Qt.echoes = Qt.awaits * Sa, !0) : !1;
      }
      ("" + Ts).indexOf("[native code]") === -1 && (Ya = la = Ge);
      function or(c) {
        return Qt.echoes && c && c.constructor === Yi ? (Ya(), c.then(function(f) {
          return la(), f;
        }, function(f) {
          return la(), mt(f);
        })) : c;
      }
      function cr(c) {
        ++ln, (!Qt.echoes || --Qt.echoes === 0) && (Qt.echoes = Qt.awaits = Qt.id = 0), si.push(De), li(c, !0);
      }
      function mi() {
        var c = si[si.length - 1];
        si.pop(), li(c, !1);
      }
      function li(c, f) {
        var h = De;
        if ((f ? Qt.echoes && (!Wt++ || c !== De) : Wt && (!--Wt || c !== De)) && queueMicrotask(f ? cr.bind(null, c) : mi), c !== De && (De = c, h === bn && (bn.env = ua()), rr)) {
          var p = bn.env.Promise, b = c.env;
          (h.global || c.global) && (Object.defineProperty(v, "Promise", b.PromiseProp), p.all = b.all, p.race = b.race, p.resolve = b.resolve, p.reject = b.reject, b.allSettled && (p.allSettled = b.allSettled), b.any && (p.any = b.any));
        }
      }
      function ua() {
        var c = v.Promise;
        return rr ? {
          Promise: c,
          PromiseProp: Object.getOwnPropertyDescriptor(v, "Promise"),
          all: c.all,
          race: c.race,
          allSettled: c.allSettled,
          any: c.any,
          resolve: c.resolve,
          reject: c.reject
        } : {};
      }
      function _n(c, f, h, p, b) {
        var S = De;
        try {
          return li(c, !0), f(h, p, b);
        } finally {
          li(S, !1);
        }
      }
      function oa(c, f, h, p) {
        return typeof c != "function" ? c : function() {
          var b = De;
          h && Ya(), li(f, !0);
          try {
            return c.apply(this, arguments);
          } finally {
            li(b, !1), p && queueMicrotask(la);
          }
        };
      }
      function Mi(c) {
        Promise === Yi && Qt.echoes === 0 ? Wt === 0 ? c() : enqueueNativeMicroTask(c) : setTimeout(c, 0);
      }
      var mt = Ee.reject;
      function Va(c, f, h, p) {
        if (!c.idbdb || !c._state.openComplete && !De.letThrough && !c._vip) {
          if (c._state.openComplete)
            return mt(new be.DatabaseClosed(c._state.dbOpenError));
          if (!c._state.isBeingOpened) {
            if (!c._state.autoOpen)
              return mt(new be.DatabaseClosed());
            c.open().catch(Ge);
          }
          return c._state.dbReadyPromise.then(function() {
            return Va(c, f, h, p);
          });
        } else {
          var b = c._createTransaction(f, h, c._dbSchema);
          try {
            b.create(), c._state.PR1398_maxLoop = 3;
          } catch (S) {
            return S.name === Xt.InvalidState && c.isOpen() && --c._state.PR1398_maxLoop > 0 ? (console.warn("Dexie: Need to reopen db"), c.close({ disableAutoOpen: !1 }), c.open().then(function() {
              return Va(c, f, h, p);
            })) : mt(S);
          }
          return b._promise(f, function(S, k) {
            return ki(function() {
              return De.trans = b, p(S, k, b);
            });
          }).then(function(S) {
            if (f === "readwrite")
              try {
                b.idbtrans.commit();
              } catch {
              }
            return f === "readonly" ? S : b._completion.then(function() {
              return S;
            });
          });
        }
      }
      var Es = "4.4.7", Ki = "￿", pi = -1 / 0, jn = "Invalid key provided. Keys must be of type string, number, Date or Array<string | number | Date>.", fl = "String expected.", ks = 1e3, fr = "__dbnames", Lr = "readonly", St = "readwrite";
      function ca(c, f) {
        return c ? f ? function() {
          return c.apply(this, arguments) && f.apply(this, arguments);
        } : c : f;
      }
      var Ka = {
        type: 3,
        lower: -1 / 0,
        lowerOpen: !1,
        upper: [[]],
        upperOpen: !1
      };
      function Oi(c) {
        return typeof c == "string" && !/\\./.test(c) ? function(f) {
          return f[c] === void 0 && c in f && (f = X(f), delete f[c]), f;
        } : function(f) {
          return f;
        };
      }
      function Qn() {
        throw be.Type("Entity instances must never be new:ed. Instances are generated by the framework bypassing the constructor.");
      }
      function at(c, f) {
        try {
          var h = Hr(c), p = Hr(f);
          if (h !== p)
            return h === "Array" ? 1 : p === "Array" ? -1 : h === "binary" ? 1 : p === "binary" ? -1 : h === "string" ? 1 : p === "string" ? -1 : h === "Date" ? 1 : p !== "Date" ? NaN : -1;
          switch (h) {
            case "number":
            case "Date":
            case "string":
              return c > f ? 1 : c < f ? -1 : 0;
            case "binary":
              return fu(dr(c), dr(f));
            case "Array":
              return dl(c, f);
          }
        } catch {
        }
        return NaN;
      }
      function dl(c, f) {
        for (var h = c.length, p = f.length, b = h < p ? h : p, S = 0; S < b; ++S) {
          var k = at(c[S], f[S]);
          if (k !== 0)
            return k;
        }
        return h === p ? 0 : h < p ? -1 : 1;
      }
      function fu(c, f) {
        for (var h = c.length, p = f.length, b = h < p ? h : p, S = 0; S < b; ++S)
          if (c[S] !== f[S])
            return c[S] < f[S] ? -1 : 1;
        return h === p ? 0 : h < p ? -1 : 1;
      }
      function Hr(c) {
        var f = typeof c;
        if (f !== "object")
          return f;
        if (ArrayBuffer.isView(c))
          return "binary";
        var h = rn(c);
        return h === "ArrayBuffer" ? "binary" : h;
      }
      function dr(c) {
        return c instanceof Uint8Array ? c : ArrayBuffer.isView(c) ? new Uint8Array(c.buffer, c.byteOffset, c.byteLength) : new Uint8Array(c);
      }
      function Ma(c, f, h) {
        var p = c.schema.yProps;
        return p ? (f && h.numFailures > 0 && (f = f.filter(function(b, S) {
          return !h.failures[S];
        })), Promise.all(p.map(function(b) {
          var S = b.updatesTable;
          return f ? c.db.table(S).where("k").anyOf(f).delete() : c.db.table(S).clear();
        })).then(function() {
          return h;
        })) : h;
      }
      var Sn = (function() {
        function c(f) {
          this["@@propmod"] = f;
        }
        return c.prototype.execute = function(f) {
          var h, p = this["@@propmod"];
          if (p.add !== void 0) {
            var b = p.add;
            if (x(b))
              return m(m([], x(f) ? f : [], !0), b).sort();
            if (typeof b == "number")
              return (Number(f) || 0) + b;
            if (typeof b == "bigint")
              try {
                return BigInt(f) + b;
              } catch {
                return BigInt(0) + b;
              }
            throw new TypeError("Invalid term ".concat(b));
          }
          if (p.remove !== void 0) {
            var S = p.remove;
            if (x(S))
              return x(f) ? f.filter(function(M) {
                return !S.includes(M);
              }).sort() : [];
            if (typeof S == "number")
              return Number(f) - S;
            if (typeof S == "bigint")
              try {
                return BigInt(f) - S;
              } catch {
                return BigInt(0) - S;
              }
            throw new TypeError("Invalid subtrahend ".concat(S));
          }
          var k = (h = p.replacePrefix) === null || h === void 0 ? void 0 : h[0];
          return k && typeof f == "string" && f.startsWith(k) ? p.replacePrefix[1] + f.substring(k.length) : f;
        }, c;
      })();
      function Gi(c, f) {
        for (var h = y(f), p = h.length, b = !1, S = 0; S < p; ++S) {
          var k = h[S], M = f[k], O = Ue(c, k);
          M instanceof Sn ? ($e(c, k, M.execute(O)), b = !0) : O !== M && ($e(c, k, M), b = !0);
        }
        return b;
      }
      var Oa = (function() {
        function c() {
        }
        return c.prototype._trans = function(f, h, p) {
          var b = this._tx || De.trans, S = this.name, k = kn && typeof console < "u" && console.createTask && console.createTask("Dexie: ".concat(f === "readonly" ? "read" : "write", " ").concat(this.name));
          function M(V, Z, W) {
            if (!W.schema[S])
              throw new be.NotFound("Table " + S + " not part of transaction");
            return h(W.idbtrans, W);
          }
          var O = sa();
          try {
            var N = b && b.db._novip === this.db._novip ? b === De.trans ? b._promise(f, M, p) : ki(function() {
              return b._promise(f, M, p);
            }, { trans: b, transless: De.transless || De }) : Va(this.db, f, [this.name], M);
            return k && (N._consoleTask = k, N = N.catch(function(V) {
              return console.trace(V), mt(V);
            })), N;
          } finally {
            O && ri();
          }
        }, c.prototype.get = function(f, h) {
          var p = this;
          return f && f.constructor === Object ? this.where(f).first(h) : f == null ? mt(new be.Type("Invalid argument to Table.get()")) : this._trans("readonly", function(b) {
            return p.core.get({ trans: b, key: f }).then(function(S) {
              return p.hook.reading.fire(S);
            });
          }).then(h);
        }, c.prototype.where = function(f) {
          if (typeof f == "string")
            return new this.db.WhereClause(this, f);
          if (x(f))
            return new this.db.WhereClause(this, "[".concat(f.join("+"), "]"));
          var h = y(f);
          if (h.length === 1)
            return this.where(h[0]).equals(f[h[0]]);
          var p = this.schema.indexes.concat(this.schema.primKey).filter(function(V) {
            if (V.compound && h.every(function(W) {
              return V.keyPath.indexOf(W) >= 0;
            })) {
              for (var Z = 0; Z < h.length; ++Z)
                if (h.indexOf(V.keyPath[Z]) === -1)
                  return !1;
              return !0;
            }
            return !1;
          }).sort(function(V, Z) {
            return V.keyPath.length - Z.keyPath.length;
          })[0];
          if (p && this.db._maxKey !== Ki) {
            var b = p.keyPath.slice(0, h.length);
            return this.where(b).equals(b.map(function(V) {
              return f[V];
            }));
          }
          !p && kn && console.warn("The query ".concat(JSON.stringify(f), " on ").concat(this.name, " would benefit from a ") + "compound index [".concat(h.join("+"), "]"));
          var S = this.schema.idxByName;
          function k(V, Z) {
            return at(V, Z) === 0;
          }
          var M = h.reduce(function(V, Z) {
            var W = V[0], oe = V[1], Y = S[Z], F = f[Z];
            return [
              W || Y,
              W || !Y ? ca(oe, Y && Y.multi ? function(te) {
                var ee = Ue(te, Z);
                return x(ee) && ee.some(function(de) {
                  return k(F, de);
                });
              } : function(te) {
                return k(F, Ue(te, Z));
              }) : oe
            ];
          }, [null, null]), O = M[0], N = M[1];
          return O ? this.where(O.name).equals(f[O.keyPath]).filter(N) : p ? this.filter(N) : this.where(h).equals("");
        }, c.prototype.filter = function(f) {
          return this.toCollection().and(f);
        }, c.prototype.count = function(f) {
          return this.toCollection().count(f);
        }, c.prototype.offset = function(f) {
          return this.toCollection().offset(f);
        }, c.prototype.limit = function(f) {
          return this.toCollection().limit(f);
        }, c.prototype.each = function(f) {
          return this.toCollection().each(f);
        }, c.prototype.toArray = function(f) {
          return this.toCollection().toArray(f);
        }, c.prototype.toCollection = function() {
          return new this.db.Collection(new this.db.WhereClause(this));
        }, c.prototype.orderBy = function(f) {
          return new this.db.Collection(new this.db.WhereClause(this, x(f) ? "[".concat(f.join("+"), "]") : f));
        }, c.prototype.reverse = function() {
          return this.toCollection().reverse();
        }, c.prototype.mapToClass = function(f) {
          var h = this, p = h.db, b = h.name;
          this.schema.mappedClass = f, f.prototype instanceof Qn && (f = (function(O) {
            u(N, O);
            function N() {
              return O !== null && O.apply(this, arguments) || this;
            }
            return Object.defineProperty(N.prototype, "db", {
              get: function() {
                return p;
              },
              enumerable: !1,
              configurable: !0
            }), N.prototype.table = function() {
              return b;
            }, N;
          })(f));
          for (var S = /* @__PURE__ */ new Set(), k = f.prototype; k; k = I(k))
            Object.getOwnPropertyNames(k).forEach(function(O) {
              return S.add(O);
            });
          var M = function(O) {
            if (!O)
              return O;
            var N = Object.create(f.prototype);
            for (var V in O)
              if (!S.has(V))
                try {
                  N[V] = O[V];
                } catch {
                }
            return N;
          };
          return this.schema.readHook && this.hook.reading.unsubscribe(this.schema.readHook), this.schema.readHook = M, this.hook("reading", M), f;
        }, c.prototype.defineClass = function() {
          function f(h) {
            A(this, h);
          }
          return this.mapToClass(f);
        }, c.prototype.add = function(f, h) {
          var p = this, b = this.schema.primKey, S = b.auto, k = b.keyPath, M = f;
          return k && S && (M = Oi(k)(f)), this._trans("readwrite", function(O) {
            return p.core.mutate({
              trans: O,
              type: "add",
              keys: h != null ? [h] : null,
              values: [M]
            });
          }).then(function(O) {
            return O.numFailures ? Ee.reject(O.failures[0]) : O.lastResult;
          }).then(function(O) {
            if (k)
              try {
                $e(f, k, O);
              } catch {
              }
            return O;
          });
        }, c.prototype.upsert = function(f, h) {
          var p = this, b = this.schema.primKey.keyPath;
          return this._trans("readwrite", function(S) {
            return p.core.get({ trans: S, key: f }).then(function(k) {
              var M = k ?? {};
              return Gi(M, h), b && $e(M, b, f), p.core.mutate({
                trans: S,
                type: "put",
                values: [M],
                keys: [f],
                upsert: !0,
                updates: { keys: [f], changeSpecs: [h] }
              }).then(function(O) {
                return O.numFailures ? Ee.reject(O.failures[0]) : !!k;
              });
            });
          });
        }, c.prototype.update = function(f, h) {
          if (typeof f == "object" && !x(f)) {
            var p = Ue(f, this.schema.primKey.keyPath);
            return p === void 0 ? mt(new be.InvalidArgument("Given object does not contain its primary key")) : this.where(":id").equals(p).modify(h);
          } else
            return this.where(":id").equals(f).modify(h);
        }, c.prototype.put = function(f, h) {
          var p = this, b = this.schema.primKey, S = b.auto, k = b.keyPath, M = f;
          return k && S && (M = Oi(k)(f)), this._trans("readwrite", function(O) {
            return p.core.mutate({
              trans: O,
              type: "put",
              values: [M],
              keys: h != null ? [h] : null
            });
          }).then(function(O) {
            return O.numFailures ? Ee.reject(O.failures[0]) : O.lastResult;
          }).then(function(O) {
            if (k)
              try {
                $e(f, k, O);
              } catch {
              }
            return O;
          });
        }, c.prototype.delete = function(f) {
          var h = this;
          return this._trans("readwrite", function(p) {
            return h.core.mutate({ trans: p, type: "delete", keys: [f] }).then(function(b) {
              return Ma(h, [f], b);
            }).then(function(b) {
              return b.numFailures ? Ee.reject(b.failures[0]) : void 0;
            });
          });
        }, c.prototype.clear = function() {
          var f = this;
          return this._trans("readwrite", function(h) {
            return f.core.mutate({ trans: h, type: "deleteRange", range: Ka }).then(function(p) {
              return Ma(f, null, p);
            });
          }).then(function(h) {
            return h.numFailures ? Ee.reject(h.failures[0]) : void 0;
          });
        }, c.prototype.bulkGet = function(f) {
          var h = this;
          return this._trans("readonly", function(p) {
            return h.core.getMany({
              keys: f,
              trans: p
            }).then(function(b) {
              return b.map(function(S) {
                return h.hook.reading.fire(S);
              });
            });
          });
        }, c.prototype.bulkAdd = function(f, h, p) {
          var b = this, S = Array.isArray(h) ? h : void 0;
          p = p || (S ? void 0 : h);
          var k = p ? p.allKeys : void 0;
          return this._trans("readwrite", function(M) {
            var O = b.schema.primKey, N = O.auto, V = O.keyPath;
            if (V && S)
              throw new be.InvalidArgument("bulkAdd(): keys argument invalid on tables with inbound keys");
            if (S && S.length !== f.length)
              throw new be.InvalidArgument("Arguments objects and keys must have the same length");
            var Z = f.length, W = V && N ? f.map(Oi(V)) : f;
            return b.core.mutate({
              trans: M,
              type: "add",
              keys: S,
              values: W,
              wantResults: k
            }).then(function(oe) {
              var Y = oe.numFailures, F = oe.results, te = oe.lastResult, ee = oe.failures, de = k ? F : te;
              if (Y === 0)
                return de;
              throw new yn("".concat(b.name, ".bulkAdd(): ").concat(Y, " of ").concat(Z, " operations failed"), ee);
            });
          });
        }, c.prototype.bulkPut = function(f, h, p) {
          var b = this, S = Array.isArray(h) ? h : void 0;
          p = p || (S ? void 0 : h);
          var k = p ? p.allKeys : void 0;
          return this._trans("readwrite", function(M) {
            var O = b.schema.primKey, N = O.auto, V = O.keyPath;
            if (V && S)
              throw new be.InvalidArgument("bulkPut(): keys argument invalid on tables with inbound keys");
            if (S && S.length !== f.length)
              throw new be.InvalidArgument("Arguments objects and keys must have the same length");
            var Z = f.length, W = V && N ? f.map(Oi(V)) : f;
            return b.core.mutate({
              trans: M,
              type: "put",
              keys: S,
              values: W,
              wantResults: k
            }).then(function(oe) {
              var Y = oe.numFailures, F = oe.results, te = oe.lastResult, ee = oe.failures, de = k ? F : te;
              if (Y === 0)
                return de;
              throw new yn("".concat(b.name, ".bulkPut(): ").concat(Y, " of ").concat(Z, " operations failed"), ee);
            });
          });
        }, c.prototype.bulkUpdate = function(f) {
          var h = this, p = f.map(function(k) {
            return k.key;
          }), b = f.map(function(k) {
            return k.changes;
          }), S = [];
          return this._trans("readwrite", function(k) {
            var M = h.core;
            return M.getMany({ trans: k, keys: p, cache: "clone" }).then(function(O) {
              var N = M.schema.primaryKey, V = N.outbound, Z = N.extractKey, W = [], oe = [];
              f.forEach(function(F, te) {
                var ee = F.key, de = F.changes, ae = O[te];
                if (ae) {
                  for (var ne = 0, se = Object.keys(de); ne < se.length; ne++) {
                    var we = se[ne];
                    $e(ae, we, de[we]);
                  }
                  if (!V && at(Z(ae), ee) !== 0)
                    throw new be.Constraint("Cannot update primary key in bulkUpdate()");
                  S.push(te), W.push(ee), oe.push(ae);
                }
              });
              var Y = W.length;
              return M.mutate({
                trans: k,
                type: "put",
                keys: W,
                values: oe,
                updates: {
                  keys: p,
                  changeSpecs: b
                }
              }).then(function(F) {
                var te = F.numFailures, ee = F.failures;
                if (te === 0)
                  return Y;
                for (var de = 0, ae = Object.keys(ee); de < ae.length; de++) {
                  var ne = ae[de], se = S[Number(ne)];
                  if (se != null) {
                    var we = ee[ne];
                    delete ee[ne], ee[se] = we;
                  }
                }
                throw new yn("".concat(h.name, ".bulkUpdate(): ").concat(te, " of ").concat(Y, " operations failed"), ee);
              });
            });
          });
        }, c.prototype.bulkDelete = function(f) {
          var h = this, p = f.length;
          return this._trans("readwrite", function(b) {
            return h.core.mutate({ trans: b, type: "delete", keys: f }).then(function(S) {
              return Ma(h, f, S);
            });
          }).then(function(b) {
            var S = b.numFailures, k = b.lastResult, M = b.failures;
            if (S === 0)
              return k;
            throw new yn("".concat(h.name, ".bulkDelete(): ").concat(S, " of ").concat(p, " operations failed"), M);
          });
        }, c;
      })();
      function On(c) {
        var f = {}, h = function(M, O) {
          if (O) {
            for (var N = arguments.length, V = new Array(N - 1); --N; )
              V[N - 1] = arguments[N];
            return f[M].subscribe.apply(null, V), c;
          } else if (typeof M == "string")
            return f[M];
        };
        h.addEventType = S;
        for (var p = 1, b = arguments.length; p < b; ++p)
          S(arguments[p]);
        return h;
        function S(M, O, N) {
          if (typeof M == "object")
            return k(M);
          O || (O = na), N || (N = Ge);
          var V = {
            subscribers: [],
            fire: N,
            subscribe: function(Z) {
              V.subscribers.indexOf(Z) === -1 && (V.subscribers.push(Z), V.fire = O(V.fire, Z));
            },
            unsubscribe: function(Z) {
              V.subscribers = V.subscribers.filter(function(W) {
                return W !== Z;
              }), V.fire = V.subscribers.reduce(O, N);
            }
          };
          return f[M] = h[M] = V, V;
        }
        function k(M) {
          y(M).forEach(function(O) {
            var N = M[O];
            if (x(N))
              S(O, M[O][0], M[O][1]);
            else if (N === "asap")
              var V = S(O, hn, function() {
                for (var W = arguments.length, oe = new Array(W); W--; )
                  oe[W] = arguments[W];
                V.subscribers.forEach(function(Y) {
                  Te(function() {
                    Y.apply(null, oe);
                  });
                });
              });
            else
              throw new be.InvalidArgument("Invalid event config");
          });
        }
      }
      function wi(c, f) {
        return re(f).from({ prototype: c }), f;
      }
      function hl(c) {
        return wi(Oa.prototype, function(h, p, b) {
          this.db = c, this._tx = b, this.name = h, this.schema = p, this.hook = c._allTables[h] ? c._allTables[h].hook : On(null, {
            creating: [Ai, Ge],
            reading: [ta, hn],
            updating: [ii, Ge],
            deleting: [_a, Ge]
          });
        });
      }
      function Ci(c, f) {
        return !(c.filter || c.algorithm || c.or) && (f ? c.justLimit : !c.replayFilter);
      }
      function fa(c, f) {
        c.filter = ca(c.filter, f);
      }
      function qr(c, f, h) {
        var p = c.replayFilter;
        c.replayFilter = p ? function() {
          return ca(p(), f());
        } : f, c.justLimit = h && !p;
      }
      function Ga(c, f) {
        c.isMatch = ca(c.isMatch, f);
      }
      function hr(c, f) {
        if (c.isPrimKey)
          return f.primaryKey;
        var h = f.getIndexByKeyPath(c.index);
        if (!h)
          throw new be.Schema("KeyPath " + c.index + " on object store " + f.name + " is not indexed");
        return h;
      }
      function mr(c, f, h) {
        var p = hr(c, f.schema);
        return f.openCursor({
          trans: h,
          values: !c.keysOnly,
          reverse: c.dir === "prev",
          unique: !!c.unique,
          query: {
            index: p,
            range: c.range
          }
        });
      }
      function Yr(c, f, h, p) {
        var b = c.replayFilter ? ca(c.filter, c.replayFilter()) : c.filter;
        if (c.or) {
          var S = {}, k = function(M, O, N) {
            if (!b || b(O, N, function(W) {
              return O.stop(W);
            }, function(W) {
              return O.fail(W);
            })) {
              var V = O.primaryKey, Z = "" + V;
              Z === "[object ArrayBuffer]" && (Z = "" + new Uint8Array(V)), C(S, Z) || (S[Z] = !0, f(M, O, N));
            }
          };
          return Promise.all([
            c.or._iterate(k, h),
            Ms(mr(c, p, h), c.algorithm, k, !c.keysOnly && c.valueMapper)
          ]);
        } else
          return Ms(mr(c, p, h), ca(c.algorithm, b), f, !c.keysOnly && c.valueMapper);
      }
      function Ms(c, f, h, p) {
        var b = p ? function(k, M, O) {
          return h(p(k), M, O);
        } : h, S = rt(b);
        return c.then(function(k) {
          if (k)
            return k.start(function() {
              var M = function() {
                return k.continue();
              };
              (!f || f(k, function(O) {
                return M = O;
              }, function(O) {
                k.stop(O), M = Ge;
              }, function(O) {
                k.fail(O), M = Ge;
              })) && S(k.value, k, function(O) {
                return M = O;
              }), M();
            });
        });
      }
      var Vr = (function() {
        function c() {
        }
        return c.prototype._read = function(f, h) {
          var p = this._ctx;
          return p.error ? p.table._trans(null, mt.bind(null, p.error)) : p.table._trans("readonly", f).then(h);
        }, c.prototype._write = function(f) {
          var h = this._ctx;
          return h.error ? h.table._trans(null, mt.bind(null, h.error)) : h.table._trans("readwrite", f, "locked");
        }, c.prototype._addAlgorithm = function(f) {
          var h = this._ctx;
          h.algorithm = ca(h.algorithm, f);
        }, c.prototype._iterate = function(f, h) {
          return Yr(this._ctx, f, h, this._ctx.table.core);
        }, c.prototype.clone = function(f) {
          var h = Object.create(this.constructor.prototype), p = Object.create(this._ctx);
          return f && A(p, f), h._ctx = p, h;
        }, c.prototype.raw = function() {
          return this._ctx.valueMapper = null, this;
        }, c.prototype.each = function(f) {
          var h = this._ctx;
          return this._read(function(p) {
            return Yr(h, f, p, h.table.core);
          });
        }, c.prototype.count = function(f) {
          var h = this;
          return this._read(function(p) {
            var b = h._ctx, S = b.table.core;
            if (Ci(b, !0))
              return S.count({
                trans: p,
                query: {
                  index: hr(b, S.schema),
                  range: b.range
                }
              }).then(function(M) {
                return Math.min(M, b.limit);
              });
            var k = 0;
            return Yr(b, function() {
              return ++k, !1;
            }, p, S).then(function() {
              return k;
            });
          }).then(f);
        }, c.prototype.sortBy = function(f, h) {
          var p = f.split(".").reverse(), b = p[0], S = p.length - 1;
          function k(N, V) {
            return V ? k(N[p[V]], V - 1) : N[b];
          }
          var M = this._ctx.dir === "next" ? 1 : -1;
          function O(N, V) {
            var Z = k(N, S), W = k(V, S);
            return at(Z, W) * M;
          }
          return this.toArray(function(N) {
            return N.slice().sort(O);
          }).then(h);
        }, c.prototype.toArray = function(f) {
          var h = this;
          return this._read(function(p) {
            var b = h._ctx;
            if (Ci(b, !0) && b.limit > 0) {
              var S = b.valueMapper, k = hr(b, b.table.core.schema);
              return b.table.core.query({
                trans: p,
                limit: b.limit,
                values: !0,
                direction: b.dir === "prev" ? "prev" : void 0,
                query: {
                  index: k,
                  range: b.range
                }
              }).then(function(O) {
                var N = O.result;
                return S ? N.map(S) : N;
              });
            } else {
              var M = [];
              return Yr(b, function(O) {
                return M.push(O);
              }, p, b.table.core).then(function() {
                return M;
              });
            }
          }, f);
        }, c.prototype.offset = function(f) {
          var h = this._ctx;
          return f <= 0 ? this : (h.offset += f, Ci(h) ? qr(h, function() {
            var p = f;
            return function(b, S) {
              return p === 0 ? !0 : p === 1 ? (--p, !1) : (S(function() {
                b.advance(p), p = 0;
              }), !1);
            };
          }) : qr(h, function() {
            var p = f;
            return function() {
              return --p < 0;
            };
          }), this);
        }, c.prototype.limit = function(f) {
          return this._ctx.limit = Math.min(this._ctx.limit, f), qr(this._ctx, function() {
            var h = f;
            return function(p, b, S) {
              return --h <= 0 && b(S), h >= 0;
            };
          }, !0), this;
        }, c.prototype.until = function(f, h) {
          return fa(this._ctx, function(p, b, S) {
            return f(p.value) ? (b(S), h) : !0;
          }), this;
        }, c.prototype.first = function(f) {
          return this.limit(1).toArray(function(h) {
            return h[0];
          }).then(f);
        }, c.prototype.last = function(f) {
          return this.reverse().first(f);
        }, c.prototype.filter = function(f) {
          return fa(this._ctx, function(h) {
            return f(h.value);
          }), Ga(this._ctx, f), this;
        }, c.prototype.and = function(f) {
          return this.filter(f);
        }, c.prototype.or = function(f) {
          return new this.db.WhereClause(this._ctx.table, f, this);
        }, c.prototype.reverse = function() {
          return this._ctx.dir = this._ctx.dir === "prev" ? "next" : "prev", this._ondirectionchange && this._ondirectionchange(this._ctx.dir), this;
        }, c.prototype.desc = function() {
          return this.reverse();
        }, c.prototype.eachKey = function(f) {
          var h = this._ctx;
          return h.keysOnly = !h.isMatch, this.each(function(p, b) {
            f(b.key, b);
          });
        }, c.prototype.eachUniqueKey = function(f) {
          return this._ctx.unique = "unique", this.eachKey(f);
        }, c.prototype.eachPrimaryKey = function(f) {
          var h = this._ctx;
          return h.keysOnly = !h.isMatch, this.each(function(p, b) {
            f(b.primaryKey, b);
          });
        }, c.prototype.keys = function(f) {
          var h = this._ctx;
          h.keysOnly = !h.isMatch;
          var p = [];
          return this.each(function(b, S) {
            p.push(S.key);
          }).then(function() {
            return p;
          }).then(f);
        }, c.prototype.primaryKeys = function(f) {
          var h = this._ctx;
          if (Ci(h, !0) && h.limit > 0)
            return this._read(function(b) {
              var S = hr(h, h.table.core.schema);
              return h.table.core.query({
                trans: b,
                values: !1,
                limit: h.limit,
                direction: h.dir === "prev" ? "prev" : void 0,
                query: {
                  index: S,
                  range: h.range
                }
              });
            }).then(function(b) {
              var S = b.result;
              return S;
            }).then(f);
          h.keysOnly = !h.isMatch;
          var p = [];
          return this.each(function(b, S) {
            p.push(S.primaryKey);
          }).then(function() {
            return p;
          }).then(f);
        }, c.prototype.uniqueKeys = function(f) {
          return this._ctx.unique = "unique", this.keys(f);
        }, c.prototype.firstKey = function(f) {
          return this.limit(1).keys(function(h) {
            return h[0];
          }).then(f);
        }, c.prototype.lastKey = function(f) {
          return this.reverse().firstKey(f);
        }, c.prototype.distinct = function() {
          var f = this._ctx, h = f.index && f.table.schema.idxByName[f.index];
          if (!h || !h.multi)
            return this;
          var p = {};
          return fa(this._ctx, function(b) {
            var S = b.primaryKey.toString(), k = C(p, S);
            return p[S] = !0, !k;
          }), this;
        }, c.prototype.modify = function(f) {
          var h = this, p = this._ctx;
          return this._write(function(b) {
            var S;
            typeof f == "function" ? S = f : S = function(ee) {
              return Gi(ee, f);
            };
            var k = p.table.core, M = k.schema.primaryKey, O = M.outbound, N = M.extractKey, V = 200, Z = h.db._options.modifyChunkSize;
            Z && (typeof Z == "object" ? V = Z[k.name] || Z["*"] || 200 : V = Z);
            var W = [], oe = 0, Y = [], F = function(ee, de) {
              var ae = de.failures, ne = de.numFailures;
              oe += ee - ne;
              for (var se = 0, we = y(ae); se < we.length; se++) {
                var Ae = we[se];
                W.push(ae[Ae]);
              }
            }, te = f === vi;
            return h.clone().primaryKeys().then(function(ee) {
              var de = Ci(p) && p.limit === 1 / 0 && (typeof f != "function" || te) && {
                index: p.index,
                range: p.range
              }, ae = function(ne) {
                var se = Math.min(V, ee.length - ne), we = ee.slice(ne, ne + se);
                return (te ? Promise.resolve([]) : k.getMany({
                  trans: b,
                  keys: we,
                  cache: "immutable"
                })).then(function(Ae) {
                  var Se = [], je = [], ht = O ? [] : null, Xe = te ? we : [];
                  if (!te)
                    for (var qe = 0; qe < se; ++qe) {
                      var tt = Ae[qe], st = {
                        value: X(tt),
                        primKey: ee[ne + qe]
                      };
                      S.call(st, st.value, st) !== !1 && (st.value == null ? Xe.push(ee[ne + qe]) : !O && at(N(tt), N(st.value)) !== 0 ? (Xe.push(ee[ne + qe]), Se.push(st.value)) : (je.push(st.value), O && ht.push(ee[ne + qe])));
                    }
                  return Promise.resolve(Se.length > 0 && k.mutate({ trans: b, type: "add", values: Se }).then(function(Lt) {
                    for (var et in Lt.failures)
                      Xe.splice(parseInt(et), 1);
                    F(Se.length, Lt);
                  })).then(function() {
                    return (je.length > 0 || de && typeof f == "object") && k.mutate({
                      trans: b,
                      type: "put",
                      keys: ht,
                      values: je,
                      criteria: de,
                      changeSpec: typeof f != "function" && f,
                      isAdditionalChunk: ne > 0
                    }).then(function(Lt) {
                      return F(je.length, Lt);
                    });
                  }).then(function() {
                    return (Xe.length > 0 || de && te) && k.mutate({
                      trans: b,
                      type: "delete",
                      keys: Xe,
                      criteria: de,
                      isAdditionalChunk: ne > 0
                    }).then(function(Lt) {
                      return Ma(p.table, Xe, Lt);
                    }).then(function(Lt) {
                      return F(Xe.length, Lt);
                    });
                  }).then(function() {
                    return ee.length > ne + se && ae(ne + V);
                  });
                });
              };
              return ae(0).then(function() {
                if (W.length > 0)
                  throw new fi("Error modifying one or more objects", W, oe, Y);
                return ee.length;
              });
            });
          });
        }, c.prototype.delete = function() {
          var f = this._ctx, h = f.range;
          return Ci(f) && !f.table.schema.yProps && (f.isPrimKey || h.type === 3) ? this._write(function(p) {
            var b = f.table.core.schema.primaryKey, S = h;
            return f.table.core.count({ trans: p, query: { index: b, range: S } }).then(function(k) {
              return f.table.core.mutate({ trans: p, type: "deleteRange", range: S }).then(function(M) {
                var O = M.failures, N = M.numFailures;
                if (N)
                  throw new fi("Could not delete some values", Object.keys(O).map(function(V) {
                    return O[V];
                  }), k - N);
                return k - N;
              });
            });
          }) : this.modify(vi);
        }, c;
      })(), vi = function(c, f) {
        return f.value = null;
      };
      function Kr(c) {
        return wi(Vr.prototype, function(h, p) {
          this.db = c;
          var b = Ka, S = null;
          if (p)
            try {
              b = p();
            } catch (N) {
              S = N;
            }
          var k = h._ctx, M = k.table, O = M.hook.reading.fire;
          this._ctx = {
            table: M,
            index: k.index,
            isPrimKey: !k.index || M.schema.primKey.keyPath && k.index === M.schema.primKey.name,
            range: b,
            keysOnly: !1,
            dir: "next",
            unique: "",
            algorithm: null,
            filter: null,
            replayFilter: null,
            justLimit: !0,
            isMatch: null,
            offset: 0,
            limit: 1 / 0,
            error: S,
            or: k.or,
            valueMapper: O !== hn ? O : null
          };
        });
      }
      function Os(c, f) {
        return c < f ? -1 : c === f ? 0 : 1;
      }
      function da(c, f) {
        return c > f ? -1 : c === f ? 0 : 1;
      }
      function un(c, f, h) {
        var p = c instanceof Oe ? new c.Collection(c) : c;
        return p._ctx.error = h ? new h(f) : new TypeError(f), p;
      }
      function Xi(c) {
        var f = new c.Collection(c, function() {
          return ie("");
        });
        return f._addAlgorithm(function() {
          return !1;
        }), f;
      }
      function ws(c) {
        return c === "next" ? function(f) {
          return f.toUpperCase();
        } : function(f) {
          return f.toLowerCase();
        };
      }
      function xe(c) {
        return c === "next" ? function(f) {
          return f.toLowerCase();
        } : function(f) {
          return f.toUpperCase();
        };
      }
      function E(c, f, h, p, b, S) {
        for (var k = Math.min(c.length, p.length), M = -1, O = 0; O < k; ++O) {
          var N = f[O];
          if (N !== p[O])
            return b(c[O], h[O]) < 0 ? c.substr(0, O) + h[O] + h.substr(O + 1) : b(c[O], p[O]) < 0 ? c.substr(0, O) + p[O] + h.substr(O + 1) : M >= 0 ? c.substr(0, M) + f[M] + h.substr(M + 1) : null;
          b(c[O], N) < 0 && (M = O);
        }
        return k < p.length && S === "next" ? c + h.substr(c.length) : k < c.length && S === "prev" ? c.substr(0, h.length) : M < 0 ? null : c.substr(0, M) + p[M] + h.substr(M + 1);
      }
      function B(c, f, h, p) {
        var b, S, k, M, O, N, V, Z = h.length;
        if (!h.every(function(F) {
          return typeof F == "string";
        }))
          return un(c, fl);
        function W(F) {
          b = ws(F), S = xe(F), k = F === "next" ? Os : da;
          var te = h.map(function(ee) {
            return { lower: S(ee), upper: b(ee) };
          }).sort(function(ee, de) {
            return k(ee.lower, de.lower);
          });
          M = te.map(function(ee) {
            return ee.upper;
          }), O = te.map(function(ee) {
            return ee.lower;
          }), N = F, V = F === "next" ? "" : p;
        }
        W("next");
        var oe = new c.Collection(c, function() {
          return P(M[0], O[Z - 1] + p);
        });
        oe._ondirectionchange = function(F) {
          W(F);
        };
        var Y = 0;
        return oe._addAlgorithm(function(F, te, ee) {
          var de = F.key;
          if (typeof de != "string")
            return !1;
          var ae = S(de);
          if (f(ae, O, Y))
            return !0;
          for (var ne = null, se = Y; se < Z; ++se) {
            var we = E(de, ae, M[se], O[se], k, N);
            we === null && ne === null ? Y = se + 1 : (ne === null || k(ne, we) > 0) && (ne = we);
          }
          return te(ne !== null ? function() {
            F.continue(ne + V);
          } : ee), !1;
        }), oe;
      }
      function P(c, f, h, p) {
        return {
          type: 2,
          lower: c,
          upper: f,
          lowerOpen: h,
          upperOpen: p
        };
      }
      function ie(c) {
        return {
          type: 1,
          lower: c,
          upper: c
        };
      }
      var Oe = (function() {
        function c() {
        }
        return Object.defineProperty(c.prototype, "Collection", {
          get: function() {
            return this._ctx.table.db.Collection;
          },
          enumerable: !1,
          configurable: !0
        }), c.prototype.between = function(f, h, p, b) {
          p = p !== !1, b = b === !0;
          try {
            return this._cmp(f, h) > 0 || this._cmp(f, h) === 0 && (p || b) && !(p && b) ? Xi(this) : new this.Collection(this, function() {
              return P(f, h, !p, !b);
            });
          } catch {
            return un(this, jn);
          }
        }, c.prototype.equals = function(f) {
          return f == null ? un(this, jn) : new this.Collection(this, function() {
            return ie(f);
          });
        }, c.prototype.above = function(f) {
          return f == null ? un(this, jn) : new this.Collection(this, function() {
            return P(f, void 0, !0);
          });
        }, c.prototype.aboveOrEqual = function(f) {
          return f == null ? un(this, jn) : new this.Collection(this, function() {
            return P(f, void 0, !1);
          });
        }, c.prototype.below = function(f) {
          return f == null ? un(this, jn) : new this.Collection(this, function() {
            return P(void 0, f, !1, !0);
          });
        }, c.prototype.belowOrEqual = function(f) {
          return f == null ? un(this, jn) : new this.Collection(this, function() {
            return P(void 0, f);
          });
        }, c.prototype.startsWith = function(f) {
          return typeof f != "string" ? un(this, fl) : this.between(f, f + Ki, !0, !0);
        }, c.prototype.startsWithIgnoreCase = function(f) {
          return f === "" ? this.startsWith(f) : B(this, function(h, p) {
            return h.indexOf(p[0]) === 0;
          }, [f], Ki);
        }, c.prototype.equalsIgnoreCase = function(f) {
          return B(this, function(h, p) {
            return h === p[0];
          }, [f], "");
        }, c.prototype.anyOfIgnoreCase = function() {
          var f = Le.apply(Ke, arguments);
          return f.length === 0 ? Xi(this) : B(this, function(h, p) {
            return p.indexOf(h) !== -1;
          }, f, "");
        }, c.prototype.startsWithAnyOfIgnoreCase = function() {
          var f = Le.apply(Ke, arguments);
          return f.length === 0 ? Xi(this) : B(this, function(h, p) {
            return p.some(function(b) {
              return h.indexOf(b) === 0;
            });
          }, f, Ki);
        }, c.prototype.anyOf = function() {
          var f = this, h = Le.apply(Ke, arguments), p = this._cmp;
          try {
            h.sort(p);
          } catch {
            return un(this, jn);
          }
          if (h.length === 0)
            return Xi(this);
          var b = new this.Collection(this, function() {
            return P(h[0], h[h.length - 1]);
          });
          b._ondirectionchange = function(k) {
            p = k === "next" ? f._ascending : f._descending, h.sort(p);
          };
          var S = 0;
          return b._addAlgorithm(function(k, M, O) {
            for (var N = k.key; p(N, h[S]) > 0; )
              if (++S, S === h.length)
                return M(O), !1;
            return p(N, h[S]) === 0 ? !0 : (M(function() {
              k.continue(h[S]);
            }), !1);
          }), b;
        }, c.prototype.notEqual = function(f) {
          return this.inAnyRange([
            [pi, f],
            [f, this.db._maxKey]
          ], { includeLowers: !1, includeUppers: !1 });
        }, c.prototype.noneOf = function() {
          var f = Le.apply(Ke, arguments);
          if (f.length === 0)
            return new this.Collection(this);
          try {
            f.sort(this._ascending);
          } catch {
            return un(this, jn);
          }
          var h = f.reduce(function(p, b) {
            return p ? p.concat([[p[p.length - 1][1], b]]) : [[pi, b]];
          }, null);
          return h.push([f[f.length - 1], this.db._maxKey]), this.inAnyRange(h, {
            includeLowers: !1,
            includeUppers: !1
          });
        }, c.prototype.inAnyRange = function(f, h) {
          var p = this, b = this._cmp, S = this._ascending, k = this._descending, M = this._min, O = this._max;
          if (f.length === 0)
            return Xi(this);
          if (!f.every(function(se) {
            return se[0] !== void 0 && se[1] !== void 0 && S(se[0], se[1]) <= 0;
          }))
            return un(this, "First argument to inAnyRange() must be an Array of two-value Arrays [lower,upper] where upper must not be lower than lower", be.InvalidArgument);
          var N = !h || h.includeLowers !== !1, V = h && h.includeUppers === !0;
          function Z(se, we) {
            for (var Ae = 0, Se = se.length; Ae < Se; ++Ae) {
              var je = se[Ae];
              if (b(we[0], je[1]) < 0 && b(we[1], je[0]) > 0) {
                je[0] = M(je[0], we[0]), je[1] = O(je[1], we[1]);
                break;
              }
            }
            return Ae === Se && se.push(we), se;
          }
          var W = S;
          function oe(se, we) {
            return W(se[0], we[0]);
          }
          var Y;
          try {
            Y = f.reduce(Z, []), Y.sort(oe);
          } catch {
            return un(this, jn);
          }
          var F = 0, te = V ? function(se) {
            return S(se, Y[F][1]) > 0;
          } : function(se) {
            return S(se, Y[F][1]) >= 0;
          }, ee = N ? function(se) {
            return k(se, Y[F][0]) > 0;
          } : function(se) {
            return k(se, Y[F][0]) >= 0;
          };
          function de(se) {
            return !te(se) && !ee(se);
          }
          var ae = te, ne = new this.Collection(this, function() {
            return P(Y[0][0], Y[Y.length - 1][1], !N, !V);
          });
          return ne._ondirectionchange = function(se) {
            se === "next" ? (ae = te, W = S) : (ae = ee, W = k), Y.sort(oe);
          }, ne._addAlgorithm(function(se, we, Ae) {
            for (var Se = se.key; ae(Se); )
              if (++F, F === Y.length)
                return we(Ae), !1;
            return de(Se) ? !0 : (p._cmp(Se, Y[F][1]) === 0 || p._cmp(Se, Y[F][0]) === 0 || we(function() {
              W === S ? se.continue(Y[F][0]) : se.continue(Y[F][1]);
            }), !1);
          }), ne;
        }, c.prototype.startsWithAnyOf = function() {
          var f = Le.apply(Ke, arguments);
          return f.every(function(h) {
            return typeof h == "string";
          }) ? f.length === 0 ? Xi(this) : this.inAnyRange(f.map(function(h) {
            return [h, h + Ki];
          })) : un(this, "startsWithAnyOf() only works with strings");
        }, c;
      })();
      function Pe(c) {
        return wi(Oe.prototype, function(h, p, b) {
          if (this.db = c, this._ctx = {
            table: h,
            index: p === ":id" ? null : p,
            or: b
          }, this._cmp = this._ascending = at, this._descending = function(S, k) {
            return at(k, S);
          }, this._max = function(S, k) {
            return at(S, k) > 0 ? S : k;
          }, this._min = function(S, k) {
            return at(S, k) < 0 ? S : k;
          }, this._IDBKeyRange = c._deps.IDBKeyRange, !this._IDBKeyRange)
            throw new be.MissingAPI();
        });
      }
      function He(c) {
        return rt(function(f) {
          return Ot(f), c(f.target.error), !1;
        });
      }
      function Ot(c) {
        c.stopPropagation && c.stopPropagation(), c.preventDefault && c.preventDefault();
      }
      var Bn = "storagemutated", Un = "x-storagemutated-1", mn = On(null, Bn), en = (function() {
        function c() {
        }
        return c.prototype._lock = function() {
          return Be(!De.global), ++this._reculock, this._reculock === 1 && !De.global && (De.lockOwnerFor = this), this;
        }, c.prototype._unlock = function() {
          if (Be(!De.global), --this._reculock === 0)
            for (De.global || (De.lockOwnerFor = null); this._blockedFuncs.length > 0 && !this._locked(); ) {
              var f = this._blockedFuncs.shift();
              try {
                _n(f[1], f[0]);
              } catch {
              }
            }
          return this;
        }, c.prototype._locked = function() {
          return this._reculock && De.lockOwnerFor !== this;
        }, c.prototype.create = function(f) {
          var h = this;
          if (!this.mode)
            return this;
          var p = this.db.idbdb, b = this.db._state.dbOpenError;
          if (Be(!this.idbtrans), !f && !p)
            switch (b && b.name) {
              case "DatabaseClosedError":
                throw new be.DatabaseClosed(b);
              case "MissingAPIError":
                throw new be.MissingAPI(b.message, b);
              default:
                throw new be.OpenFailed(b);
            }
          if (!this.active)
            throw new be.TransactionInactive();
          return Be(this._completion._state === null), f = this.idbtrans = f || (this.db.core ? this.db.core.transaction(this.storeNames, this.mode, { durability: this.chromeTransactionDurability }) : p.transaction(this.storeNames, this.mode, {
            durability: this.chromeTransactionDurability
          })), f.onerror = rt(function(S) {
            Ot(S), h._reject(f.error);
          }), f.onabort = rt(function(S) {
            Ot(S), h.active && h._reject(new be.Abort(f.error)), h.active = !1, h.on("abort").fire(S);
          }), f.oncomplete = rt(function() {
            h.active = !1, h._resolve(), "mutatedParts" in f && mn.storagemutated.fire(f.mutatedParts);
          }), this;
        }, c.prototype._promise = function(f, h, p) {
          var b = this;
          if (f === "readwrite" && this.mode !== "readwrite")
            return mt(new be.ReadOnly("Transaction is readonly"));
          if (!this.active)
            return mt(new be.TransactionInactive());
          if (this._locked())
            return new Ee(function(k, M) {
              b._blockedFuncs.push([
                function() {
                  b._promise(f, h, p).then(k, M);
                },
                De
              ]);
            });
          if (p)
            return ki(function() {
              var k = new Ee(function(M, O) {
                b._lock();
                var N = h(M, O, b);
                N && N.then && N.then(M, O);
              });
              return k.finally(function() {
                return b._unlock();
              }), k._lib = !0, k;
            });
          var S = new Ee(function(k, M) {
            var O = h(k, M, b);
            O && O.then && O.then(k, M);
          });
          return S._lib = !0, S;
        }, c.prototype._root = function() {
          return this.parent ? this.parent._root() : this;
        }, c.prototype.waitFor = function(f) {
          var h = this._root(), p = Ee.resolve(f);
          if (h._waitingFor)
            h._waitingFor = h._waitingFor.then(function() {
              return p;
            });
          else {
            h._waitingFor = p, h._waitingQueue = [];
            var b = h.idbtrans.objectStore(h.storeNames[0]);
            (function k() {
              for (++h._spinCount; h._waitingQueue.length; )
                h._waitingQueue.shift()();
              h._waitingFor && (b.get(-1 / 0).onsuccess = k);
            })();
          }
          var S = h._waitingFor;
          return new Ee(function(k, M) {
            p.then(function(O) {
              return h._waitingQueue.push(rt(k.bind(null, O)));
            }, function(O) {
              return h._waitingQueue.push(rt(M.bind(null, O)));
            }).finally(function() {
              h._waitingFor === S && (h._waitingFor = null);
            });
          });
        }, c.prototype.abort = function() {
          this.active && (this.active = !1, this.idbtrans && this.idbtrans.abort(), this._reject(new be.Abort()));
        }, c.prototype.table = function(f) {
          var h = this._memoizedTables || (this._memoizedTables = {});
          if (C(h, f))
            return h[f];
          var p = this.schema[f];
          if (!p)
            throw new be.NotFound("Table " + f + " not part of transaction");
          var b = new this.db.Table(f, p, this);
          return b.core = this.db.core.table(f), h[f] = b, b;
        }, c;
      })();
      function Bt(c) {
        return wi(en.prototype, function(h, p, b, S, k) {
          var M = this;
          h !== "readonly" && p.forEach(function(O) {
            var N, V = (N = b[O]) === null || N === void 0 ? void 0 : N.yProps;
            V && (p = p.concat(V.map(function(Z) {
              return Z.updatesTable;
            })));
          }), this.db = c, this.mode = h, this.storeNames = p, this.schema = b, this.chromeTransactionDurability = S, this.idbtrans = null, this.on = On(this, "complete", "error", "abort"), this.parent = k || null, this.active = !0, this._reculock = 0, this._blockedFuncs = [], this._resolve = null, this._reject = null, this._waitingFor = null, this._waitingQueue = null, this._spinCount = 0, this._completion = new Ee(function(O, N) {
            M._resolve = O, M._reject = N;
          }), this._completion.then(function() {
            M.active = !1, M.on.complete.fire();
          }, function(O) {
            var N = M.active;
            return M.active = !1, M.on.error.fire(O), M.parent ? M.parent._reject(O) : N && M.idbtrans && M.idbtrans.abort(), mt(O);
          });
        });
      }
      function Ii(c, f, h, p, b, S, k, M) {
        return {
          name: c,
          keyPath: f,
          unique: h,
          multi: p,
          auto: b,
          compound: S,
          src: (h && !k ? "&" : "") + (p ? "*" : "") + (b ? "++" : "") + Gr(f),
          type: M
        };
      }
      function Gr(c) {
        return typeof c == "string" ? c : c ? "[" + [].join.call(c, "+") + "]" : "";
      }
      function du(c, f, h) {
        return {
          name: c,
          primKey: f,
          indexes: h,
          mappedClass: null,
          idxByName: ye(h, function(p) {
            return [p.name, p];
          })
        };
      }
      function hu(c) {
        return c.length === 1 ? c[0] : c;
      }
      var pr = function(c) {
        try {
          return c.only([[]]), pr = function() {
            return [[]];
          }, [[]];
        } catch {
          return pr = function() {
            return Ki;
          }, Ki;
        }
      };
      function vr(c) {
        return c == null ? function() {
        } : typeof c == "string" ? ml(c) : function(f) {
          return Ue(f, c);
        };
      }
      function ml(c) {
        var f = c.split(".");
        return f.length === 1 ? function(h) {
          return h[c];
        } : function(h) {
          return Ue(h, c);
        };
      }
      function mu(c) {
        return [].slice.call(c);
      }
      var yf = 0;
      function Cs(c) {
        return c == null ? ":id" : typeof c == "string" ? c : "[".concat(c.join("+"), "]");
      }
      function bf(c, f, h) {
        function p(W, oe) {
          var Y = mu(W.objectStoreNames), F = Y.length > 0 ? oe.objectStore(Y[0]) : {};
          return {
            schema: {
              name: W.name,
              tables: Y.map(function(te) {
                return oe.objectStore(te);
              }).map(function(te) {
                var ee = te.keyPath, de = te.autoIncrement, ae = x(ee), ne = ee == null, se = {}, we = {
                  name: te.name,
                  primaryKey: {
                    name: null,
                    isPrimaryKey: !0,
                    outbound: ne,
                    compound: ae,
                    keyPath: ee,
                    autoIncrement: de,
                    unique: !0,
                    extractKey: vr(ee)
                  },
                  indexes: mu(te.indexNames).map(function(Ae) {
                    return te.index(Ae);
                  }).map(function(Ae) {
                    var Se = Ae.name, je = Ae.unique, ht = Ae.multiEntry, Xe = Ae.keyPath, qe = x(Xe), tt = {
                      name: Se,
                      compound: qe,
                      keyPath: Xe,
                      unique: je,
                      multiEntry: ht,
                      extractKey: vr(Xe)
                    };
                    return se[Cs(Xe)] = tt, tt;
                  }),
                  getIndexByKeyPath: function(Ae) {
                    return se[Cs(Ae)];
                  }
                };
                return se[":id"] = we.primaryKey, ee != null && (se[Cs(ee)] = we.primaryKey), we;
              })
            },
            hasGetAll: Y.length > 0 && "getAll" in F && !(typeof navigator < "u" && /Safari/.test(navigator.userAgent) && !/(Chrome\\/|Edge\\/)/.test(navigator.userAgent) && [].concat(navigator.userAgent.match(/Safari\\/(\\d*)/))[1] < 604),
            hasIdb3Features: "getAllRecords" in F
          };
        }
        function b(W) {
          if (W.type === 3)
            return null;
          if (W.type === 4)
            throw new Error("Cannot convert never type to IDBKeyRange");
          var oe = W.lower, Y = W.upper, F = W.lowerOpen, te = W.upperOpen, ee = oe === void 0 ? Y === void 0 ? null : f.upperBound(Y, !!te) : Y === void 0 ? f.lowerBound(oe, !!F) : f.bound(oe, Y, !!F, !!te);
          return ee;
        }
        function S(W) {
          var oe = W.name;
          function Y(ee) {
            var de = ee.trans, ae = ee.type, ne = ee.keys, se = ee.values, we = ee.range;
            return new Promise(function(Ae, Se) {
              Ae = rt(Ae);
              var je = de.objectStore(oe), ht = je.keyPath == null, Xe = ae === "put" || ae === "add";
              if (!Xe && ae !== "delete" && ae !== "deleteRange")
                throw new Error("Invalid operation type: " + ae);
              var qe = (ne || se || { length: 1 }).length;
              if (ne && se && ne.length !== se.length)
                throw new Error("Given keys array must have same length as given values array.");
              if (qe === 0)
                return Ae({
                  numFailures: 0,
                  failures: {},
                  results: [],
                  lastResult: void 0
                });
              var tt, st = [], Lt = [], et = 0, pn = function(xn) {
                ++et, Ot(xn);
              };
              if (ae === "deleteRange") {
                if (we.type === 4)
                  return Ae({
                    numFailures: et,
                    failures: Lt,
                    results: [],
                    lastResult: void 0
                  });
                we.type === 3 ? st.push(tt = je.clear()) : st.push(tt = je.delete(b(we)));
              } else {
                var Ht = Xe ? ht ? [se, ne] : [se, null] : [ne, null], vt = Ht[0], ot = Ht[1];
                if (Xe)
                  for (var tn = 0; tn < qe; ++tn)
                    st.push(tt = ot && ot[tn] !== void 0 ? je[ae](vt[tn], ot[tn]) : je[ae](vt[tn])), tt.onerror = pn;
                else
                  for (var tn = 0; tn < qe; ++tn)
                    st.push(tt = je[ae](vt[tn])), tt.onerror = pn;
              }
              var nn = function(xn) {
                var ui = xn.target.result;
                st.forEach(function(Di, Sr) {
                  return Di.error != null && (Lt[Sr] = Di.error);
                }), Ae({
                  numFailures: et,
                  failures: Lt,
                  results: ae === "delete" ? ne : st.map(function(Di) {
                    return Di.result;
                  }),
                  lastResult: ui
                });
              };
              tt.onerror = function(xn) {
                pn(xn), nn(xn);
              }, tt.onsuccess = nn;
            });
          }
          function F(ee) {
            var de = ee.trans, ae = ee.values, ne = ee.query, se = ee.reverse, we = ee.unique;
            return new Promise(function(Ae, Se) {
              Ae = rt(Ae);
              var je = ne.index, ht = ne.range, Xe = de.objectStore(oe), qe = je.isPrimaryKey ? Xe : Xe.index(je.name), tt = se ? we ? "prevunique" : "prev" : we ? "nextunique" : "next", st = ae || !("openKeyCursor" in qe) ? qe.openCursor(b(ht), tt) : qe.openKeyCursor(b(ht), tt);
              st.onerror = He(Se), st.onsuccess = rt(function(Lt) {
                var et = st.result;
                if (!et) {
                  Ae(null);
                  return;
                }
                et.___id = ++yf, et.done = !1;
                var pn = et.continue.bind(et), Ht = et.continuePrimaryKey;
                Ht && (Ht = Ht.bind(et));
                var vt = et.advance.bind(et), ot = function() {
                  throw new Error("Cursor not started");
                }, tn = function() {
                  throw new Error("Cursor not stopped");
                };
                et.trans = de, et.stop = et.continue = et.continuePrimaryKey = et.advance = ot, et.fail = rt(Se), et.next = function() {
                  var nn = this, xn = 1;
                  return this.start(function() {
                    return xn-- ? nn.continue() : nn.stop();
                  }).then(function() {
                    return nn;
                  });
                }, et.start = function(nn) {
                  var xn = new Promise(function(Di, Sr) {
                    Di = rt(Di), st.onerror = He(Sr), et.fail = Sr, et.stop = function(Pr) {
                      et.stop = et.continue = et.continuePrimaryKey = et.advance = tn, Di(Pr);
                    };
                  }), ui = function() {
                    if (st.result)
                      try {
                        nn();
                      } catch (Di) {
                        et.fail(Di);
                      }
                    else
                      et.done = !0, et.start = function() {
                        throw new Error("Cursor behind last entry");
                      }, et.stop();
                  };
                  return st.onsuccess = rt(function(Di) {
                    st.onsuccess = ui, ui();
                  }), et.continue = pn, et.continuePrimaryKey = Ht, et.advance = vt, ui(), xn;
                }, Ae(et);
              }, Se);
            });
          }
          function te(ee, de) {
            return function(ae) {
              return new Promise(function(ne, se) {
                var we;
                ne = rt(ne);
                var Ae = ae.trans, Se = ae.values, je = ae.limit, ht = ae.query, Xe = (we = ae.direction) !== null && we !== void 0 ? we : "next", qe = je === 1 / 0 ? void 0 : je, tt = ht.index, st = ht.range, Lt = Ae.objectStore(oe), et = tt.isPrimaryKey ? Lt : Lt.index(tt.name), pn = b(st);
                if (je === 0)
                  return ne({ result: [] });
                if (de) {
                  var Ht = {
                    query: pn,
                    count: qe,
                    direction: Xe
                  }, vt = Se ? et.getAll(Ht) : et.getAllKeys(Ht);
                  vt.onsuccess = function(xn) {
                    return ne({ result: xn.target.result });
                  }, vt.onerror = He(se);
                } else if (ee && Xe === "next") {
                  var vt = Se ? et.getAll(pn, qe) : et.getAllKeys(pn, qe);
                  vt.onsuccess = function(ui) {
                    return ne({ result: ui.target.result });
                  }, vt.onerror = He(se);
                } else {
                  var ot = 0, tn = Se || !("openKeyCursor" in et) ? et.openCursor(pn, Xe) : et.openKeyCursor(pn, Xe), nn = [];
                  tn.onsuccess = function() {
                    var xn = tn.result;
                    if (!xn)
                      return ne({ result: nn });
                    if (nn.push(Se ? xn.value : xn.primaryKey), ++ot === je)
                      return ne({ result: nn });
                    xn.continue();
                  }, tn.onerror = He(se);
                }
              });
            };
          }
          return {
            name: oe,
            schema: W,
            mutate: Y,
            getMany: function(ee) {
              var de = ee.trans, ae = ee.keys;
              return new Promise(function(ne, se) {
                ne = rt(ne);
                for (var we = de.objectStore(oe), Ae = ae.length, Se = new Array(Ae), je = 0, ht = 0, Xe, qe = function(et) {
                  var pn = et.target;
                  (Se[pn._pos] = pn.result) != null, ++ht === je && ne(Se);
                }, tt = He(se), st = 0; st < Ae; ++st) {
                  var Lt = ae[st];
                  Lt != null && (Xe = we.get(ae[st]), Xe._pos = st, Xe.onsuccess = qe, Xe.onerror = tt, ++je);
                }
                je === 0 && ne(Se);
              });
            },
            get: function(ee) {
              var de = ee.trans, ae = ee.key;
              return new Promise(function(ne, se) {
                ne = rt(ne);
                var we = de.objectStore(oe), Ae = we.get(ae);
                Ae.onsuccess = function(Se) {
                  return ne(Se.target.result);
                }, Ae.onerror = He(se);
              });
            },
            query: te(O, N),
            openCursor: F,
            count: function(ee) {
              var de = ee.query, ae = ee.trans, ne = de.index, se = de.range;
              return new Promise(function(we, Ae) {
                var Se = ae.objectStore(oe), je = ne.isPrimaryKey ? Se : Se.index(ne.name), ht = b(se), Xe = ht ? je.count(ht) : je.count();
                Xe.onsuccess = rt(function(qe) {
                  return we(qe.target.result);
                }), Xe.onerror = He(Ae);
              });
            }
          };
        }
        var k = p(c, h), M = k.schema, O = k.hasGetAll, N = k.hasIdb3Features, V = M.tables.map(function(W) {
          return S(W);
        }), Z = {};
        return V.forEach(function(W) {
          return Z[W.name] = W;
        }), {
          stack: "dbcore",
          transaction: c.transaction.bind(c),
          table: function(W) {
            var oe = Z[W];
            if (!oe)
              throw new Error("Table '".concat(W, "' not found"));
            return Z[W];
          },
          MIN_KEY: -1 / 0,
          MAX_KEY: pr(f),
          schema: M
        };
      }
      function pu(c, f) {
        return f.reduce(function(h, p) {
          var b = p.create;
          return d(d({}, h), b(h));
        }, c);
      }
      function _f(c, f, h, p) {
        var b = h.IDBKeyRange;
        h.indexedDB;
        var S = pu(bf(f, b, p), c.dbcore);
        return {
          dbcore: S
        };
      }
      function pl(c, f) {
        var h = f.db, p = _f(c._middlewares, h, c._deps, f);
        c.core = p.dbcore, c.tables.forEach(function(b) {
          var S = b.name;
          c.core.schema.tables.some(function(k) {
            return k.name === S;
          }) && (b.core = c.core.table(S), c[S] instanceof c.Table && (c[S].core = b.core));
        });
      }
      function vl(c, f, h, p) {
        h.forEach(function(b) {
          var S = p[b];
          f.forEach(function(k) {
            var M = ce(k, b);
            (!M || "value" in M && M.value === void 0) && (k === c.Transaction.prototype || k instanceof c.Transaction ? L(k, b, {
              get: function() {
                return this.table(b);
              },
              set: function(O) {
                w(this, b, {
                  value: O,
                  writable: !0,
                  configurable: !0,
                  enumerable: !0
                });
              }
            }) : k[b] = new c.Table(b, S));
          });
        });
      }
      function vu(c, f) {
        f.forEach(function(h) {
          for (var p in h)
            h[p] instanceof c.Table && delete h[p];
        });
      }
      function Sf(c, f) {
        return c._cfg.version - f._cfg.version;
      }
      function Ro(c, f, h, p) {
        var b = c._dbSchema;
        h.objectStoreNames.contains("$meta") && !b.$meta && (b.$meta = du("$meta", No("")[0], []), c._storeNames.push("$meta"));
        var S = c._createTransaction("readwrite", c._storeNames, b);
        S.create(h), S._completion.catch(p);
        var k = S._reject.bind(S), M = De.transless || De;
        ki(function() {
          if (De.trans = S, De.transless = M, f === 0)
            y(b).forEach(function(O) {
              Is(h, O, b[O].primKey, b[O].indexes);
            }), pl(c, h), Ee.follow(function() {
              return c.on.populate.fire(S);
            }).catch(k);
          else
            return pl(c, h), Tf(c, S, f).then(function(O) {
              return Af(c, O, S, h);
            }).catch(k);
        });
      }
      function xf(c, f) {
        Do(c._dbSchema, f), f.db.version % 10 === 0 && !f.objectStoreNames.contains("$meta") && f.db.createObjectStore("$meta").add(Math.ceil(f.db.version / 10 - 1), "version");
        var h = Rs(c, c.idbdb, f);
        yl(c, c._dbSchema, f);
        for (var p = gu(h, c._dbSchema), b = function(N) {
          if (N.change.length || N.recreate)
            return console.warn("Unable to patch indexes of table ".concat(N.name, " because it has changes on the type of index or primary key.")), { value: void 0 };
          var V = f.objectStore(N.name);
          N.add.forEach(function(Z) {
            kn && console.debug("Dexie upgrade patch: Creating missing index ".concat(N.name, ".").concat(Z.src)), gl(V, Z);
          });
        }, S = 0, k = p.change; S < k.length; S++) {
          var M = k[S], O = b(M);
          if (typeof O == "object")
            return O.value;
        }
      }
      function Tf(c, f, h) {
        return f.storeNames.includes("$meta") ? f.table("$meta").get("version").then(function(p) {
          return p ?? h;
        }) : Ee.resolve(h);
      }
      function Af(c, f, h, p) {
        var b = [], S = c._versions, k = c._dbSchema = Rs(c, c.idbdb, p), M = S.filter(function(N) {
          return N._cfg.version >= f;
        });
        if (M.length === 0)
          return Ee.resolve();
        M.forEach(function(N) {
          b.push(function() {
            var V = k, Z = N._cfg.dbschema;
            yl(c, V, p), yl(c, Z, p), k = c._dbSchema = Z;
            var W = gu(V, Z);
            W.add.forEach(function(de) {
              Is(p, de[0], de[1].primKey, de[1].indexes);
            }), W.change.forEach(function(de) {
              if (de.recreate)
                throw new be.Upgrade("Not yet support for changing primary key");
              var ae = p.objectStore(de.name);
              de.add.forEach(function(ne) {
                return gl(ae, ne);
              }), de.change.forEach(function(ne) {
                ae.deleteIndex(ne.name), gl(ae, ne);
              }), de.del.forEach(function(ne) {
                return ae.deleteIndex(ne);
              });
            });
            var oe = N._cfg.contentUpgrade;
            if (oe && N._cfg.version > f) {
              pl(c, p), h._memoizedTables = {};
              var Y = Re(Z);
              W.del.forEach(function(de) {
                Y[de] = V[de];
              }), vu(c, [c.Transaction.prototype]), vl(c, [c.Transaction.prototype], y(Y), Y), h.schema = Y;
              var F = pt(oe);
              F && Ya();
              var te, ee = Ee.follow(function() {
                if (te = oe(h), te && F) {
                  var de = la.bind(null, null);
                  te.then(de, de);
                }
              });
              return te && typeof te.then == "function" ? Ee.resolve(te) : ee.then(function() {
                return te;
              });
            }
          }), b.push(function(V) {
            var Z = N._cfg.dbschema;
            Ef(Z, V), vu(c, [c.Transaction.prototype]), vl(c, [c.Transaction.prototype], c._storeNames, c._dbSchema), h.schema = c._dbSchema;
          }), b.push(function(V) {
            c.idbdb.objectStoreNames.contains("$meta") && (Math.ceil(c.idbdb.version / 10) === N._cfg.version ? (c.idbdb.deleteObjectStore("$meta"), delete c._dbSchema.$meta, c._storeNames = c._storeNames.filter(function(Z) {
              return Z !== "$meta";
            })) : V.objectStore("$meta").put(N._cfg.version, "version"));
          });
        });
        function O() {
          return b.length ? Ee.resolve(b.shift()(h.idbtrans)).then(O) : Ee.resolve();
        }
        return O().then(function() {
          Do(k, p);
        });
      }
      function gu(c, f) {
        var h = {
          del: [],
          add: [],
          change: []
        }, p;
        for (p in c)
          f[p] || h.del.push(p);
        for (p in f) {
          var b = c[p], S = f[p];
          if (!b)
            h.add.push([p, S]);
          else {
            var k = {
              name: p,
              def: S,
              recreate: !1,
              del: [],
              add: [],
              change: []
            };
            if ("" + (b.primKey.keyPath || "") != "" + (S.primKey.keyPath || "") || b.primKey.auto !== S.primKey.auto)
              k.recreate = !0, h.change.push(k);
            else {
              var M = b.idxByName, O = S.idxByName, N = void 0;
              for (N in M)
                O[N] || k.del.push(N);
              for (N in O) {
                var V = M[N], Z = O[N];
                V ? V.src !== Z.src && k.change.push(Z) : k.add.push(Z);
              }
              (k.del.length > 0 || k.add.length > 0 || k.change.length > 0) && h.change.push(k);
            }
          }
        }
        return h;
      }
      function Is(c, f, h, p) {
        var b = c.db.createObjectStore(f, h.keyPath ? { keyPath: h.keyPath, autoIncrement: h.auto } : { autoIncrement: h.auto });
        return p.forEach(function(S) {
          return gl(b, S);
        }), b;
      }
      function Do(c, f) {
        y(c).forEach(function(h) {
          f.db.objectStoreNames.contains(h) || (kn && console.debug("Dexie: Creating missing table", h), Is(f, h, c[h].primKey, c[h].indexes));
        });
      }
      function Ef(c, f) {
        [].slice.call(f.db.objectStoreNames).forEach(function(h) {
          return c[h] == null && f.db.deleteObjectStore(h);
        });
      }
      function gl(c, f) {
        c.createIndex(f.name, f.keyPath, {
          unique: f.unique,
          multiEntry: f.multi
        });
      }
      function Rs(c, f, h) {
        var p = {}, b = me(f.objectStoreNames, 0);
        return b.forEach(function(S) {
          for (var k = h.objectStore(S), M = k.keyPath, O = Ii(Gr(M), M || "", !0, !1, !!k.autoIncrement, M && typeof M != "string", !0), N = [], V = 0; V < k.indexNames.length; ++V) {
            var Z = k.index(k.indexNames[V]);
            M = Z.keyPath;
            var W = Ii(Z.name, M, !!Z.unique, !!Z.multiEntry, !1, M && typeof M != "string", !1);
            N.push(W);
          }
          p[S] = du(S, O, N);
        }), p;
      }
      function kf(c, f, h) {
        c.verno = f.version / 10;
        var p = c._dbSchema = Rs(c, f, h);
        c._storeNames = me(f.objectStoreNames, 0), vl(c, [c._allTables], y(p), p);
      }
      function Mf(c, f) {
        var h = Rs(c, c.idbdb, f), p = gu(h, c._dbSchema);
        return !(p.add.length || p.change.some(function(b) {
          return b.add.length || b.change.length;
        }));
      }
      function yl(c, f, h) {
        for (var p = h.db.objectStoreNames, b = 0; b < p.length; ++b) {
          var S = p[b], k = h.objectStore(S);
          c._hasGetAll = "getAll" in k;
          for (var M = 0; M < k.indexNames.length; ++M) {
            var O = k.indexNames[M], N = k.index(O).keyPath, V = typeof N == "string" ? N : "[" + me(N).join("+") + "]";
            if (f[S]) {
              var Z = f[S].idxByName[V];
              Z && (Z.name = O, delete f[S].idxByName[V], f[S].idxByName[O] = Z);
            }
          }
        }
        typeof navigator < "u" && /Safari/.test(navigator.userAgent) && !/(Chrome\\/|Edge\\/)/.test(navigator.userAgent) && v.WorkerGlobalScope && v instanceof v.WorkerGlobalScope && [].concat(navigator.userAgent.match(/Safari\\/(\\d*)/))[1] < 604 && (c._hasGetAll = !1);
      }
      function No(c) {
        return c.split(",").map(function(f, h) {
          var p, b = f.split(":"), S = (p = b[1]) === null || p === void 0 ? void 0 : p.trim();
          f = b[0].trim();
          var k = f.replace(/([&*]|\\+\\+)/g, ""), M = /^\\[/.test(k) ? k.match(/^\\[(.*)\\]$/)[1].split("+") : k;
          return Ii(k, M || null, /\\&/.test(f), /\\*/.test(f), /\\+\\+/.test(f), x(M), h === 0, S);
        });
      }
      var Of = (function() {
        function c() {
        }
        return c.prototype._createTableSchema = function(f, h, p) {
          return du(f, h, p);
        }, c.prototype._parseIndexSyntax = function(f) {
          return No(f);
        }, c.prototype._parseStoresSpec = function(f, h) {
          var p = this;
          y(f).forEach(function(b) {
            if (f[b] !== null) {
              var S = p._parseIndexSyntax(f[b]), k = S.shift();
              if (!k)
                throw new be.Schema("Invalid schema for table " + b + ": " + f[b]);
              if (k.unique = !0, k.multi)
                throw new be.Schema("Primary key cannot be multiEntry*");
              S.forEach(function(O) {
                if (O.auto)
                  throw new be.Schema("Only primary key can be marked as autoIncrement (++)");
                if (!O.keyPath)
                  throw new be.Schema("Index must have a name and cannot be an empty string");
              });
              var M = p._createTableSchema(b, k, S);
              h[b] = M;
            }
          });
        }, c.prototype.stores = function(f) {
          var h = this.db;
          this._cfg.storesSource = this._cfg.storesSource ? A(this._cfg.storesSource, f) : f;
          var p = h._versions, b = {}, S = {};
          return p.forEach(function(k) {
            A(b, k._cfg.storesSource), S = k._cfg.dbschema = {}, k._parseStoresSpec(b, S);
          }), h._dbSchema = S, vu(h, [h._allTables, h, h.Transaction.prototype]), vl(h, [h._allTables, h, h.Transaction.prototype, this._cfg.tables], y(S), S), h._storeNames = y(S), this;
        }, c.prototype.upgrade = function(f) {
          return this._cfg.contentUpgrade = En(this._cfg.contentUpgrade || Ge, f), this;
        }, c;
      })();
      function wf(c) {
        return wi(Of.prototype, function(h) {
          this.db = c, this._cfg = {
            version: h,
            storesSource: null,
            dbschema: {},
            tables: {},
            contentUpgrade: null
          };
        });
      }
      var Ds = Cf();
      function Cf() {
        if (typeof FinalizationRegistry < "u" && typeof WeakRef < "u") {
          var c = /* @__PURE__ */ new Set(), f = new FinalizationRegistry(function(k) {
            c.delete(k);
          }), h = function() {
            return Array.from(c).map(function(k) {
              return k.deref();
            }).filter(function(k) {
              return k !== void 0;
            });
          }, p = function(k) {
            var M = new WeakRef(k._novip);
            if (c.add(M), f.register(k._novip, M, M), c.size > k._options.maxConnections) {
              var O = c.values().next().value;
              c.delete(O), f.unregister(O);
            }
          }, b = function(k) {
            if (k)
              for (var M = c.values(), O = M.next(); !O.done; ) {
                var N = O.value;
                if (N.deref() === k._novip) {
                  c.delete(N), f.unregister(N);
                  return;
                }
                O = M.next();
              }
          };
          return { toArray: h, add: p, remove: b };
        } else {
          var S = [], h = function() {
            return S;
          }, p = function(N) {
            S.push(N._novip);
          }, b = function(N) {
            if (N) {
              var V = S.indexOf(N._novip);
              V !== -1 && S.splice(V, 1);
            }
          };
          return { toArray: h, add: p, remove: b };
        }
      }
      function yu(c, f) {
        var h = c._dbNamesDB;
        return h || (h = c._dbNamesDB = new wa(fr, {
          addons: [],
          indexedDB: c,
          IDBKeyRange: f
        }), h.version(1).stores({ dbnames: "name" })), h.table("dbnames");
      }
      function bu(c) {
        return c && typeof c.databases == "function";
      }
      function If(c) {
        var f = c.indexedDB, h = c.IDBKeyRange;
        return bu(f) ? Promise.resolve(f.databases()).then(function(p) {
          return p.map(function(b) {
            return b.name;
          }).filter(function(b) {
            return b !== fr;
          });
        }) : yu(f, h).toCollection().primaryKeys();
      }
      function _u(c, f) {
        var h = c.indexedDB, p = c.IDBKeyRange;
        !bu(h) && f !== fr && yu(h, p).put({ name: f }).catch(Ge);
      }
      function Ns(c, f) {
        var h = c.indexedDB, p = c.IDBKeyRange;
        !bu(h) && f !== fr && yu(h, p).delete(f).catch(Ge);
      }
      function Su(c) {
        return ki(function() {
          return De.letThrough = !0, c();
        });
      }
      function zo() {
        var c = !navigator.userAgentData && /Safari\\//.test(navigator.userAgent) && !/Chrom(e|ium)\\//.test(navigator.userAgent);
        if (!c || !indexedDB.databases)
          return Promise.resolve();
        var f;
        return new Promise(function(h) {
          var p = function() {
            return indexedDB.databases().finally(h);
          };
          f = setInterval(p, 100), p();
        }).finally(function() {
          return clearInterval(f);
        });
      }
      var bl;
      function _l(c) {
        return !("from" in c);
      }
      var Ln = function(c, f) {
        if (this)
          A(this, arguments.length ? { d: 1, from: c, to: arguments.length > 1 ? f : c } : { d: 0 });
        else {
          var h = new Ln();
          return c && "d" in c && A(h, c), h;
        }
      };
      D(Ln.prototype, (bl = {
        add: function(c) {
          return ha(this, c), this;
        },
        addKey: function(c) {
          return Xr(this, c, c), this;
        },
        addKeys: function(c) {
          var f = this;
          return c.forEach(function(h) {
            return Xr(f, h, h);
          }), this;
        },
        hasKey: function(c) {
          var f = Sl(this).next(c).value;
          return f && at(f.from, c) <= 0 && at(f.to, c) >= 0;
        }
      }, bl[Ut] = function() {
        return Sl(this);
      }, bl));
      function Xr(c, f, h) {
        var p = at(f, h);
        if (!isNaN(p)) {
          if (p > 0)
            throw RangeError();
          if (_l(c))
            return A(c, { from: f, to: h, d: 1 });
          var b = c.l, S = c.r;
          if (at(h, c.from) < 0)
            return b ? Xr(b, f, h) : c.l = { from: f, to: h, d: 1, l: null, r: null }, Bo(c);
          if (at(f, c.to) > 0)
            return S ? Xr(S, f, h) : c.r = { from: f, to: h, d: 1, l: null, r: null }, Bo(c);
          at(f, c.from) < 0 && (c.from = f, c.l = null, c.d = S ? S.d + 1 : 1), at(h, c.to) > 0 && (c.to = h, c.r = null, c.d = c.l ? c.l.d + 1 : 1);
          var k = !c.r;
          b && !c.l && ha(c, b), S && k && ha(c, S);
        }
      }
      function ha(c, f) {
        function h(p, b) {
          var S = b.from, k = b.to, M = b.l, O = b.r;
          Xr(p, S, k), M && h(p, M), O && h(p, O);
        }
        _l(f) || h(c, f);
      }
      function jo(c, f) {
        var h = Sl(f), p = h.next();
        if (p.done)
          return !1;
        for (var b = p.value, S = Sl(c), k = S.next(b.from), M = k.value; !p.done && !k.done; ) {
          if (at(M.from, b.to) <= 0 && at(M.to, b.from) >= 0)
            return !0;
          at(b.from, M.from) < 0 ? b = (p = h.next(M.from)).value : M = (k = S.next(b.from)).value;
        }
        return !1;
      }
      function Sl(c) {
        var f = _l(c) ? null : { s: 0, n: c };
        return {
          next: function(h) {
            for (var p = arguments.length > 0; f; )
              switch (f.s) {
                case 0:
                  if (f.s = 1, p)
                    for (; f.n.l && at(h, f.n.from) < 0; )
                      f = { up: f, n: f.n.l, s: 1 };
                  else
                    for (; f.n.l; )
                      f = { up: f, n: f.n.l, s: 1 };
                case 1:
                  if (f.s = 2, !p || at(h, f.n.to) <= 0)
                    return { value: f.n, done: !1 };
                case 2:
                  if (f.n.r) {
                    f.s = 3, f = { up: f, n: f.n.r, s: 0 };
                    continue;
                  }
                case 3:
                  f = f.up;
              }
            return { done: !0 };
          }
        };
      }
      function Bo(c) {
        var f, h, p = (((f = c.r) === null || f === void 0 ? void 0 : f.d) || 0) - (((h = c.l) === null || h === void 0 ? void 0 : h.d) || 0), b = p > 1 ? "r" : p < -1 ? "l" : "";
        if (b) {
          var S = b === "r" ? "l" : "r", k = d({}, c), M = c[b];
          c.from = M.from, c.to = M.to, c[b] = M[b], k[b] = M[S], c[S] = k, k.d = xu(k);
        }
        c.d = xu(c);
      }
      function xu(c) {
        var f = c.r, h = c.l;
        return (f ? h ? Math.max(f.d, h.d) : f.d : h ? h.d : 0) + 1;
      }
      function zs(c, f) {
        return y(f).forEach(function(h) {
          c[h] ? ha(c[h], f[h]) : c[h] = Ie(f[h]);
        }), c;
      }
      function gr(c, f) {
        return c.all || f.all || Object.keys(c).some(function(h) {
          return f[h] && jo(f[h], c[h]);
        });
      }
      var Zi = {}, Tu = {}, Zr = !1;
      function js(c, f) {
        zs(Tu, c), Zr || (Zr = !0, setTimeout(function() {
          Zr = !1;
          var h = Tu;
          Tu = {}, xl(h, !1);
        }, 0));
      }
      function xl(c, f) {
        f === void 0 && (f = !1);
        var h = /* @__PURE__ */ new Set();
        if (c.all)
          for (var p = 0, b = Object.values(Zi); p < b.length; p++) {
            var S = b[p];
            Tl(S, c, h, f);
          }
        else
          for (var k in c) {
            var M = /^idb\\:\\/\\/(.*)\\/(.*)\\//.exec(k);
            if (M) {
              var O = M[1], N = M[2], S = Zi["idb://".concat(O, "/").concat(N)];
              S && Tl(S, c, h, f);
            }
          }
        h.forEach(function(V) {
          return V();
        });
      }
      function Tl(c, f, h, p) {
        for (var b = [], S = 0, k = Object.entries(c.queries.query); S < k.length; S++) {
          for (var M = k[S], O = M[0], N = M[1], V = [], Z = 0, W = N; Z < W.length; Z++) {
            var oe = W[Z];
            gr(f, oe.obsSet) ? oe.subscribers.forEach(function(ee) {
              return h.add(ee);
            }) : p && V.push(oe);
          }
          p && b.push([O, V]);
        }
        if (p)
          for (var Y = 0, F = b; Y < F.length; Y++) {
            var te = F[Y], O = te[0], V = te[1];
            c.queries.query[O] = V;
          }
      }
      function Au(c) {
        var f = c._state, h = c._deps.indexedDB;
        if (f.isBeingOpened || c.idbdb)
          return f.dbReadyPromise.then(function() {
            return f.dbOpenError ? mt(f.dbOpenError) : c;
          });
        f.isBeingOpened = !0, f.dbOpenError = null, f.openComplete = !1;
        var p = f.openCanceller, b = Math.round(c.verno * 10), S = !1;
        function k() {
          if (f.openCanceller !== p)
            throw new be.DatabaseClosed("db.open() was cancelled");
        }
        var M = f.dbReadyResolve, O = null, N = !1, V = function() {
          return new Ee(function(W, oe) {
            if (k(), !h)
              throw new be.MissingAPI();
            var Y = c.name, F = f.autoSchema || !b ? h.open(Y) : h.open(Y, b);
            if (!F)
              throw new be.MissingAPI();
            F.onerror = He(oe), F.onblocked = rt(c._fireOnBlocked), F.onupgradeneeded = rt(function(te) {
              if (O = F.transaction, f.autoSchema && !c._options.allowEmptyDB) {
                F.onerror = Ot, O.abort(), F.result.close();
                var ee = h.deleteDatabase(Y);
                ee.onsuccess = ee.onerror = rt(function() {
                  oe(new be.NoSuchDatabase("Database ".concat(Y, " doesnt exist")));
                });
              } else {
                O.onerror = He(oe);
                var de = te.oldVersion > Math.pow(2, 62) ? 0 : te.oldVersion;
                N = de < 1, c.idbdb = F.result, S && xf(c, O), Ro(c, de / 10, O, oe);
              }
            }, oe), F.onsuccess = rt(function() {
              O = null;
              var te = c.idbdb = F.result, ee = me(te.objectStoreNames);
              if (ee.length > 0)
                try {
                  var de = te.transaction(hu(ee), "readonly");
                  if (f.autoSchema)
                    kf(c, te, de);
                  else if (yl(c, c._dbSchema, de), !Mf(c, de) && !S)
                    return console.warn("Dexie SchemaDiff: Schema was extended without increasing the number passed to db.version(). Dexie will add missing parts and increment native version number to workaround this."), te.close(), b = te.version + 1, S = !0, W(V());
                  pl(c, de);
                } catch {
                }
              Ds.add(c), te.onversionchange = rt(function(ae) {
                f.vcFired = !0, c.on("versionchange").fire(ae);
              }), te.onclose = rt(function() {
                c.close({ disableAutoOpen: !1 });
              }), N && _u(c._deps, Y), W();
            }, oe);
          }).catch(function(W) {
            switch (W?.name) {
              case "UnknownError":
                if (f.PR1398_maxLoop > 0)
                  return f.PR1398_maxLoop--, console.warn("Dexie: Workaround for Chrome UnknownError on open()"), V();
                break;
              case "VersionError":
                if (b > 0)
                  return b = 0, V();
                break;
            }
            return Ee.reject(W);
          });
        }, Z = typeof navigator < "u" && !!h && h === v.indexedDB;
        return Ee.race([
          p,
          (Z ? zo() : Ee.resolve()).then(V)
        ]).then(function() {
          return k(), f.onReadyBeingFired = [], Ee.resolve(Su(function() {
            return c.on.ready.fire(c.vip);
          })).then(function W() {
            if (f.onReadyBeingFired.length > 0) {
              var oe = f.onReadyBeingFired.reduce(En, Ge);
              return f.onReadyBeingFired = [], Ee.resolve(Su(function() {
                return oe(c.vip);
              })).then(W);
            }
          });
        }).finally(function() {
          f.openCanceller === p && (f.onReadyBeingFired = null, f.isBeingOpened = !1);
        }).catch(function(W) {
          f.dbOpenError = W;
          try {
            O && O.abort();
          } catch {
          }
          return p === f.openCanceller && c._close(), mt(W);
        }).finally(function() {
          f.openComplete = !0, M();
        }).then(function() {
          if (N) {
            var W = {};
            c.tables.forEach(function(oe) {
              oe.schema.indexes.forEach(function(Y) {
                Y.name && (W["idb://".concat(c.name, "/").concat(oe.name, "/").concat(Y.name)] = new Ln(-1 / 0, [[[]]]));
              }), W["idb://".concat(c.name, "/").concat(oe.name, "/")] = W["idb://".concat(c.name, "/").concat(oe.name, "/:dels")] = new Ln(-1 / 0, [[[]]]);
            }), mn(Bn).fire(W), xl(W, !0);
          }
          return c;
        });
      }
      function Al(c) {
        var f = function(k) {
          return c.next(k);
        }, h = function(k) {
          return c.throw(k);
        }, p = S(f), b = S(h);
        function S(k) {
          return function(M) {
            var O = k(M), N = O.value;
            return O.done ? N : !N || typeof N.then != "function" ? x(N) ? Promise.all(N).then(p, b) : p(N) : N.then(p, b);
          };
        }
        return S(f)();
      }
      function Uo(c, f, h) {
        var p = arguments.length;
        if (p < 2)
          throw new be.InvalidArgument("Too few arguments");
        for (var b = new Array(p - 1); --p; )
          b[p - 1] = arguments[p];
        h = b.pop();
        var S = Rt(b);
        return [c, S, h];
      }
      function Eu(c, f, h, p, b) {
        return Ee.resolve().then(function() {
          var S = De.transless || De, k = c._createTransaction(f, h, c._dbSchema, p);
          k.explicit = !0;
          var M = {
            trans: k,
            transless: S
          };
          if (p)
            k.idbtrans = p.idbtrans;
          else
            try {
              k.create(), k.idbtrans._explicit = !0, c._state.PR1398_maxLoop = 3;
            } catch (Z) {
              return Z.name === Xt.InvalidState && c.isOpen() && --c._state.PR1398_maxLoop > 0 ? (console.warn("Dexie: Need to reopen db"), c.close({ disableAutoOpen: !1 }), c.open().then(function() {
                return Eu(c, f, h, null, b);
              })) : mt(Z);
            }
          var O = pt(b);
          O && Ya();
          var N, V = Ee.follow(function() {
            if (N = b.call(k, k), N)
              if (O) {
                var Z = la.bind(null, null);
                N.then(Z, Z);
              } else typeof N.next == "function" && typeof N.throw == "function" && (N = Al(N));
          }, M);
          return (N && typeof N.then == "function" ? Ee.resolve(N).then(function(Z) {
            return k.active ? Z : mt(new be.PrematureCommit("Transaction committed too early. See http://bit.ly/2kdckMn"));
          }) : V.then(function() {
            return N;
          })).then(function(Z) {
            return p && k._resolve(), k._completion.then(function() {
              return Z;
            });
          }).catch(function(Z) {
            return k._reject(Z), mt(Z);
          });
        });
      }
      function El(c, f, h) {
        for (var p = x(c) ? c.slice() : [c], b = 0; b < h; ++b)
          p.push(f);
        return p;
      }
      function Rf(c) {
        return d(d({}, c), { table: function(f) {
          var h = c.table(f), p = h.schema, b = /* @__PURE__ */ Object.create(null), S = [];
          function k(F, te, ee) {
            var de = Cs(F), ae = b[de] = b[de] || [], ne = F == null ? 0 : typeof F == "string" ? 1 : F.length, se = te > 0, we = d(d({}, ee), { name: se ? "".concat(de, "(virtual-from:").concat(ee.name, ")") : ee.name, lowLevelIndex: ee, isVirtual: se, keyTail: te, keyLength: ne, extractKey: vr(F), unique: !se && ee.unique });
            if (ae.push(we), we.isPrimaryKey || S.push(we), ne > 1) {
              var Ae = ne === 2 ? F[0] : F.slice(0, ne - 1);
              k(Ae, te + 1, ee);
            }
            return ae.sort(function(Se, je) {
              return Se.keyTail - je.keyTail;
            }), we;
          }
          var M = k(p.primaryKey.keyPath, 0, p.primaryKey);
          b[":id"] = [M];
          for (var O = 0, N = p.indexes; O < N.length; O++) {
            var V = N[O];
            k(V.keyPath, 0, V);
          }
          function Z(F) {
            var te = b[Cs(F)];
            return te && te[0];
          }
          function W(F, te) {
            return {
              type: F.type === 1 ? 2 : F.type,
              lower: El(F.lower, F.lowerOpen ? c.MAX_KEY : c.MIN_KEY, te),
              lowerOpen: !0,
              upper: El(F.upper, F.upperOpen ? c.MIN_KEY : c.MAX_KEY, te),
              upperOpen: !0
            };
          }
          function oe(F) {
            var te = F.query.index;
            return te.isVirtual ? d(d({}, F), { query: {
              index: te.lowLevelIndex,
              range: W(F.query.range, te.keyTail)
            } }) : F;
          }
          var Y = d(d({}, h), { schema: d(d({}, p), { primaryKey: M, indexes: S, getIndexByKeyPath: Z }), count: function(F) {
            return h.count(oe(F));
          }, query: function(F) {
            return h.query(oe(F));
          }, openCursor: function(F) {
            var te = F.query.index, ee = te.keyTail, de = te.isVirtual, ae = te.keyLength;
            if (!de)
              return h.openCursor(F);
            function ne(se) {
              function we(Se) {
                Se != null ? se.continue(El(Se, F.reverse ? c.MAX_KEY : c.MIN_KEY, ee)) : F.unique ? se.continue(se.key.slice(0, ae).concat(F.reverse ? c.MIN_KEY : c.MAX_KEY, ee)) : se.continue();
              }
              var Ae = Object.create(se, {
                continue: { value: we },
                continuePrimaryKey: {
                  value: function(Se, je) {
                    se.continuePrimaryKey(El(Se, c.MAX_KEY, ee), je);
                  }
                },
                primaryKey: {
                  get: function() {
                    return se.primaryKey;
                  }
                },
                key: {
                  get: function() {
                    var Se = se.key;
                    return ae === 1 ? Se[0] : Se.slice(0, ae);
                  }
                },
                value: {
                  get: function() {
                    return se.value;
                  }
                }
              });
              return Ae;
            }
            return h.openCursor(oe(F)).then(function(se) {
              return se && ne(se);
            });
          } });
          return Y;
        } });
      }
      var Df = {
        stack: "dbcore",
        name: "VirtualIndexMiddleware",
        level: 1,
        create: Rf
      };
      function ku(c, f, h, p) {
        return h = h || {}, p = p || "", y(c).forEach(function(b) {
          if (!C(f, b))
            h[p + b] = void 0;
          else {
            var S = c[b], k = f[b];
            if (typeof S == "object" && typeof k == "object" && S && k) {
              var M = rn(S), O = rn(k);
              M !== O ? h[p + b] = f[b] : M === "Object" ? ku(S, k, h, p + b + ".") : S !== k && (h[p + b] = f[b]);
            } else S !== k && (h[p + b] = f[b]);
          }
        }), y(f).forEach(function(b) {
          C(c, b) || (h[p + b] = f[b]);
        }), h;
      }
      function Mu(c, f) {
        return f.type === "delete" ? f.keys : f.keys || f.values.map(c.extractKey);
      }
      var gi = {
        stack: "dbcore",
        name: "HooksMiddleware",
        level: 2,
        create: function(c) {
          return d(d({}, c), { table: function(f) {
            var h = c.table(f), p = h.schema.primaryKey, b = d(d({}, h), { mutate: function(S) {
              var k = De.trans, M = k.table(f).hook, O = M.deleting, N = M.creating, V = M.updating;
              switch (S.type) {
                case "add":
                  if (N.fire === Ge)
                    break;
                  return k._promise("readwrite", function() {
                    return Z(S);
                  }, !0);
                case "put":
                  if (N.fire === Ge && V.fire === Ge)
                    break;
                  return k._promise("readwrite", function() {
                    return Z(S);
                  }, !0);
                case "delete":
                  if (O.fire === Ge)
                    break;
                  return k._promise("readwrite", function() {
                    return Z(S);
                  }, !0);
                case "deleteRange":
                  if (O.fire === Ge)
                    break;
                  return k._promise("readwrite", function() {
                    return W(S);
                  }, !0);
              }
              return h.mutate(S);
              function Z(Y) {
                var F = De.trans, te = Y.keys || Mu(p, Y);
                if (!te)
                  throw new Error("Keys missing");
                return Y = Y.type === "add" || Y.type === "put" ? d(d({}, Y), { keys: te }) : d({}, Y), Y.type !== "delete" && (Y.values = m([], Y.values)), Y.keys && (Y.keys = m([], Y.keys)), Bs(h, Y, te).then(function(ee) {
                  var de = te.map(function(ae, ne) {
                    var se = ee[ne], we = { onerror: null, onsuccess: null };
                    if (Y.type === "delete")
                      O.fire.call(we, ae, se, F);
                    else if (Y.type === "add" || se === void 0) {
                      var Ae = N.fire.call(we, ae, Y.values[ne], F);
                      ae == null && Ae != null && (ae = Ae, Y.keys[ne] = ae, p.outbound || $e(Y.values[ne], p.keyPath, ae));
                    } else {
                      var Se = ku(se, Y.values[ne]), je = V.fire.call(we, Se, ae, se, F);
                      if (je) {
                        var ht = Y.values[ne];
                        Object.keys(je).forEach(function(Xe) {
                          C(ht, Xe) ? ht[Xe] = je[Xe] : $e(ht, Xe, je[Xe]);
                        });
                      }
                    }
                    return we;
                  });
                  return h.mutate(Y).then(function(ae) {
                    for (var ne = ae.failures, se = ae.results, we = ae.numFailures, Ae = ae.lastResult, Se = 0; Se < te.length; ++Se) {
                      var je = se ? se[Se] : te[Se], ht = de[Se];
                      je == null ? ht.onerror && ht.onerror(ne[Se]) : ht.onsuccess && ht.onsuccess(
                        Y.type === "put" && ee[Se] ? Y.values[Se] : je
                      );
                    }
                    return { failures: ne, results: se, numFailures: we, lastResult: Ae };
                  }).catch(function(ae) {
                    return de.forEach(function(ne) {
                      return ne.onerror && ne.onerror(ae);
                    }), Promise.reject(ae);
                  });
                });
              }
              function W(Y) {
                return oe(Y.trans, Y.range, 1e4);
              }
              function oe(Y, F, te) {
                return h.query({
                  trans: Y,
                  values: !1,
                  query: { index: p, range: F },
                  limit: te
                }).then(function(ee) {
                  var de = ee.result;
                  return Z({
                    type: "delete",
                    keys: de,
                    trans: Y
                  }).then(function(ae) {
                    return ae.numFailures > 0 ? Promise.reject(ae.failures[0]) : de.length < te ? {
                      failures: [],
                      numFailures: 0,
                      lastResult: void 0
                    } : oe(Y, d(d({}, F), { lower: de[de.length - 1], lowerOpen: !0 }), te);
                  });
                });
              }
            } });
            return b;
          } });
        }
      };
      function Bs(c, f, h) {
        return f.type === "add" ? Promise.resolve([]) : c.getMany({
          trans: f.trans,
          keys: h,
          cache: "immutable"
        });
      }
      function kl(c, f, h) {
        try {
          if (!f || f.keys.length < c.length)
            return null;
          for (var p = [], b = 0, S = 0; b < f.keys.length && S < c.length; ++b)
            at(f.keys[b], c[S]) === 0 && (p.push(h ? X(f.values[b]) : f.values[b]), ++S);
          return p.length === c.length ? p : null;
        } catch {
          return null;
        }
      }
      var Lo = {
        stack: "dbcore",
        level: -1,
        create: function(c) {
          return {
            table: function(f) {
              var h = c.table(f);
              return d(d({}, h), { getMany: function(p) {
                if (!p.cache)
                  return h.getMany(p);
                var b = kl(p.keys, p.trans._cache, p.cache === "clone");
                return b ? Ee.resolve(b) : h.getMany(p).then(function(S) {
                  return p.trans._cache = {
                    keys: p.keys,
                    values: p.cache === "clone" ? X(S) : S
                  }, S;
                });
              }, mutate: function(p) {
                return p.type !== "add" && (p.trans._cache = null), h.mutate(p);
              } });
            }
          };
        }
      };
      function Ou(c, f) {
        return c.trans.mode === "readonly" && !!c.subscr && !c.trans.explicit && c.trans.db._options.cache !== "disabled" && !f.schema.primaryKey.outbound;
      }
      function wu(c, f) {
        switch (c) {
          case "query":
            return f.values && !f.unique;
          case "get":
            return !1;
          case "getMany":
            return !1;
          case "count":
            return !1;
          case "openCursor":
            return !1;
        }
      }
      var Ho = {
        stack: "dbcore",
        level: 0,
        name: "Observability",
        create: function(c) {
          var f = c.schema.name, h = new Ln(c.MIN_KEY, c.MAX_KEY);
          return d(d({}, c), { transaction: function(p, b, S) {
            if (De.subscr && b !== "readonly")
              throw new be.ReadOnly("Readwrite transaction in liveQuery context. Querier source: ".concat(De.querier));
            return c.transaction(p, b, S);
          }, table: function(p) {
            var b = c.table(p), S = b.schema, k = S.primaryKey, M = S.indexes, O = k.extractKey, N = k.outbound, V = k.autoIncrement && M.filter(function(Y) {
              return Y.compound && Y.keyPath.includes(k.keyPath);
            }), Z = d(d({}, b), { mutate: function(Y) {
              var F, te, ee = Y.trans, de = Y.mutatedParts || (Y.mutatedParts = {}), ae = function(tt) {
                var st = "idb://".concat(f, "/").concat(p, "/").concat(tt);
                return de[st] || (de[st] = new Ln());
              }, ne = ae(""), se = ae(":dels"), we = Y.type, Ae = Y.type === "deleteRange" ? [Y.range] : Y.type === "delete" ? [Y.keys] : Y.values.length < 50 ? [
                Mu(k, Y).filter(function(tt) {
                  return tt != null;
                }),
                Y.values
              ] : [], Se = Ae[0], je = Ae[1], ht = Y.trans._cache;
              if (x(Se)) {
                ne.addKeys(Se);
                var Xe = we === "delete" || Se.length === je.length ? kl(Se, ht) : null;
                Xe || se.addKeys(Se), (Xe || je) && Cu(ae, S, Xe, je);
              } else if (Se) {
                var qe = {
                  from: (F = Se.lower) !== null && F !== void 0 ? F : c.MIN_KEY,
                  to: (te = Se.upper) !== null && te !== void 0 ? te : c.MAX_KEY
                };
                se.add(qe), ne.add(qe);
              } else
                ne.add(h), se.add(h), S.indexes.forEach(function(tt) {
                  return ae(tt.name).add(h);
                });
              return b.mutate(Y).then(function(tt) {
                return Se && (Y.type === "add" || Y.type === "put") && (ne.addKeys(tt.results), V && V.forEach(function(st) {
                  for (var Lt = Y.values.map(function(vt) {
                    return st.extractKey(vt);
                  }), et = st.keyPath.findIndex(function(vt) {
                    return vt === k.keyPath;
                  }), pn = 0, Ht = tt.results.length; pn < Ht; ++pn)
                    Lt[pn][et] = tt.results[pn];
                  ae(st.name).addKeys(Lt);
                })), ee.mutatedParts = zs(ee.mutatedParts || {}, de), tt;
              });
            } }), W = function(Y) {
              var F, te, ee = Y.query, de = ee.index, ae = ee.range;
              return [
                de,
                new Ln((F = ae.lower) !== null && F !== void 0 ? F : c.MIN_KEY, (te = ae.upper) !== null && te !== void 0 ? te : c.MAX_KEY)
              ];
            }, oe = {
              get: function(Y) {
                return [k, new Ln(Y.key)];
              },
              getMany: function(Y) {
                return [k, new Ln().addKeys(Y.keys)];
              },
              count: W,
              query: W,
              openCursor: W
            };
            return y(oe).forEach(function(Y) {
              Z[Y] = function(F) {
                var te = De.subscr, ee = !!te, de = Ou(De, b) && wu(Y, F), ae = de ? F.obsSet = {} : te;
                if (ee) {
                  var ne = function(Xe) {
                    var qe = "idb://".concat(f, "/").concat(p, "/").concat(Xe);
                    return ae[qe] || (ae[qe] = new Ln());
                  }, se = ne(""), we = ne(":dels"), Ae = oe[Y](F), Se = Ae[0], je = Ae[1];
                  if (Y === "query" && Se.isPrimaryKey && !F.values ? we.add(je) : ne(Se.name || "").add(je), !Se.isPrimaryKey)
                    if (Y === "count")
                      we.add(h);
                    else {
                      var ht = Y === "query" && N && F.values && b.query(d(d({}, F), { values: !1 }));
                      return b[Y].apply(this, arguments).then(function(Xe) {
                        if (Y === "query") {
                          if (N && F.values)
                            return ht.then(function(Lt) {
                              var et = Lt.result;
                              return se.addKeys(et), Xe;
                            });
                          var qe = F.values ? Xe.result.map(O) : Xe.result;
                          F.values ? se.addKeys(qe) : we.addKeys(qe);
                        } else if (Y === "openCursor") {
                          var tt = Xe, st = F.values;
                          return tt && Object.create(tt, {
                            key: {
                              get: function() {
                                return we.addKey(tt.primaryKey), tt.key;
                              }
                            },
                            primaryKey: {
                              get: function() {
                                var Lt = tt.primaryKey;
                                return we.addKey(Lt), Lt;
                              }
                            },
                            value: {
                              get: function() {
                                return st && se.addKey(tt.primaryKey), tt.value;
                              }
                            }
                          });
                        }
                        return Xe;
                      });
                    }
                }
                return b[Y].apply(this, arguments);
              };
            }), Z;
          } });
        }
      };
      function Cu(c, f, h, p) {
        function b(S) {
          var k = c(S.name || "");
          function M(N) {
            return N != null ? S.extractKey(N) : null;
          }
          var O = function(N) {
            return S.multiEntry && x(N) ? N.forEach(function(V) {
              return k.addKey(V);
            }) : k.addKey(N);
          };
          (h || p).forEach(function(N, V) {
            var Z = h && M(h[V]), W = p && M(p[V]);
            at(Z, W) !== 0 && (Z != null && O(Z), W != null && O(W));
          });
        }
        f.indexes.forEach(b);
      }
      function qo(c, f, h) {
        if (h.numFailures === 0)
          return f;
        if (f.type === "deleteRange")
          return null;
        var p = f.keys ? f.keys.length : "values" in f && f.values ? f.values.length : 1;
        if (h.numFailures === p)
          return null;
        var b = d({}, f);
        return x(b.keys) && (b.keys = b.keys.filter(function(S, k) {
          return !(k in h.failures);
        })), "values" in b && x(b.values) && (b.values = b.values.filter(function(S, k) {
          return !(k in h.failures);
        })), b;
      }
      function Qr(c, f) {
        return f.lower === void 0 ? !0 : f.lowerOpen ? at(c, f.lower) > 0 : at(c, f.lower) >= 0;
      }
      function Iu(c, f) {
        return f.upper === void 0 ? !0 : f.upperOpen ? at(c, f.upper) < 0 : at(c, f.upper) <= 0;
      }
      function yr(c, f) {
        return Qr(c, f) && Iu(c, f);
      }
      function Ml(c, f, h, p, b, S) {
        if (!h || h.length === 0)
          return c;
        var k = f.query.index, M = k.multiEntry, O = f.query.range, N = p.schema.primaryKey, V = N.extractKey, Z = k.extractKey, W = (k.lowLevelIndex || k).extractKey, oe = h.reduce(function(F, te) {
          var ee = F, de = [];
          if (te.type === "add" || te.type === "put")
            for (var ae = new Ln(), ne = te.values.length - 1; ne >= 0; --ne) {
              var se = te.values[ne], we = V(se);
              if (!ae.hasKey(we)) {
                var Ae = Z(se);
                (M && x(Ae) ? Ae.some(function(qe) {
                  return yr(qe, O);
                }) : yr(Ae, O)) && (ae.addKey(we), de.push(se));
              }
            }
          switch (te.type) {
            case "add": {
              var Se = new Ln().addKeys(f.values ? F.map(function(qe) {
                return V(qe);
              }) : F);
              ee = F.concat(f.values ? de.filter(function(qe) {
                var tt = V(qe);
                return Se.hasKey(tt) ? !1 : (Se.addKey(tt), !0);
              }) : de.map(function(qe) {
                return V(qe);
              }).filter(function(qe) {
                return Se.hasKey(qe) ? !1 : (Se.addKey(qe), !0);
              }));
              break;
            }
            case "put": {
              var je = new Ln().addKeys(te.values.map(function(qe) {
                return V(qe);
              }));
              ee = F.filter(
                function(qe) {
                  return !je.hasKey(f.values ? V(qe) : qe);
                }
              ).concat(
                f.values ? de : de.map(function(qe) {
                  return V(qe);
                })
              );
              break;
            }
            case "delete":
              var ht = new Ln().addKeys(te.keys);
              ee = F.filter(function(qe) {
                return !ht.hasKey(f.values ? V(qe) : qe);
              });
              break;
            case "deleteRange":
              var Xe = te.range;
              ee = F.filter(function(qe) {
                return !yr(V(qe), Xe);
              });
              break;
          }
          return ee;
        }, c);
        if (oe === c)
          return c;
        var Y = function(F, te) {
          return at(W(F), W(te)) || at(V(F), V(te));
        };
        return oe.sort(f.direction === "prev" || f.direction === "prevunique" ? function(F, te) {
          return Y(te, F);
        } : Y), f.limit && f.limit < 1 / 0 && (oe.length > f.limit ? oe.length = f.limit : c.length === f.limit && oe.length < f.limit && (b.dirty = !0)), S ? Object.freeze(oe) : oe;
      }
      function Ru(c, f) {
        return at(c.lower, f.lower) === 0 && at(c.upper, f.upper) === 0 && !!c.lowerOpen == !!f.lowerOpen && !!c.upperOpen == !!f.upperOpen;
      }
      function br(c, f, h, p) {
        if (c === void 0)
          return f !== void 0 ? -1 : 0;
        if (f === void 0)
          return 1;
        var b = at(c, f);
        if (b === 0) {
          if (h && p)
            return 0;
          if (h)
            return 1;
          if (p)
            return -1;
        }
        return b;
      }
      function $r(c, f, h, p) {
        if (c === void 0)
          return f !== void 0 ? 1 : 0;
        if (f === void 0)
          return -1;
        var b = at(c, f);
        if (b === 0) {
          if (h && p)
            return 0;
          if (h)
            return -1;
          if (p)
            return 1;
        }
        return b;
      }
      function Du(c, f) {
        return br(c.lower, f.lower, c.lowerOpen, f.lowerOpen) <= 0 && $r(c.upper, f.upper, c.upperOpen, f.upperOpen) >= 0;
      }
      function Yo(c, f, h, p) {
        var b, S = Zi["idb://".concat(c, "/").concat(f)];
        if (!S)
          return [];
        var k = S.queries[h];
        if (!k)
          return [null, !1, S, null];
        var M = p.query ? p.query.index.name : null, O = k[M || ""];
        if (!O)
          return [null, !1, S, null];
        switch (h) {
          case "query":
            var N = (b = p.direction) !== null && b !== void 0 ? b : "next", V = O.find(function(oe) {
              var Y;
              return oe.req.limit === p.limit && oe.req.values === p.values && ((Y = oe.req.direction) !== null && Y !== void 0 ? Y : "next") === N && Ru(oe.req.query.range, p.query.range);
            });
            if (V)
              return [
                V,
                !0,
                S,
                O
              ];
            var Z = O.find(function(oe) {
              var Y, F = "limit" in oe.req ? oe.req.limit : 1 / 0;
              return F >= p.limit && ((Y = oe.req.direction) !== null && Y !== void 0 ? Y : "next") === N && (p.values ? oe.req.values : !0) && Du(oe.req.query.range, p.query.range);
            });
            return [Z, !1, S, O];
          case "count":
            var W = O.find(function(oe) {
              return Ru(oe.req.query.range, p.query.range);
            });
            return [W, !!W, S, O];
        }
      }
      function _r(c, f, h, p) {
        c.subscribers.add(h), p.addEventListener("abort", function() {
          c.subscribers.delete(h), c.subscribers.size === 0 && Vo(c, f);
        });
      }
      function Vo(c, f) {
        setTimeout(function() {
          c.subscribers.size === 0 && fe(f, c);
        }, 3e3);
      }
      var Ko = {
        stack: "dbcore",
        level: 0,
        name: "Cache",
        create: function(c) {
          var f = c.schema.name, h = d(d({}, c), { transaction: function(p, b, S) {
            var k = c.transaction(p, b, S);
            if (b === "readwrite") {
              var M = new AbortController(), O = M.signal, N = function(V) {
                return function() {
                  if (M.abort(), b === "readwrite") {
                    for (var Z = /* @__PURE__ */ new Set(), W = 0, oe = p; W < oe.length; W++) {
                      var Y = oe[W], F = Zi["idb://".concat(f, "/").concat(Y)];
                      if (F) {
                        var te = c.table(Y), ee = F.optimisticOps.filter(function(st) {
                          return st.trans === k;
                        });
                        if (k._explicit && V && k.mutatedParts)
                          for (var de = 0, ae = Object.values(F.queries.query); de < ae.length; de++)
                            for (var ne = ae[de], se = 0, we = ne.slice(); se < we.length; se++) {
                              var Ae = we[se];
                              gr(Ae.obsSet, k.mutatedParts) && (fe(ne, Ae), Ae.subscribers.forEach(function(st) {
                                return Z.add(st);
                              }));
                            }
                        else if (ee.length > 0) {
                          F.optimisticOps = F.optimisticOps.filter(function(st) {
                            return st.trans !== k;
                          });
                          for (var Se = 0, je = Object.values(F.queries.query); Se < je.length; Se++)
                            for (var ne = je[Se], ht = 0, Xe = ne.slice(); ht < Xe.length; ht++) {
                              var Ae = Xe[ht];
                              if (Ae.res != null && k.mutatedParts)
                                if (V && !Ae.dirty) {
                                  var qe = Object.isFrozen(Ae.res), tt = Ml(Ae.res, Ae.req, ee, te, Ae, qe);
                                  Ae.dirty ? (fe(ne, Ae), Ae.subscribers.forEach(function(et) {
                                    return Z.add(et);
                                  })) : tt !== Ae.res && (Ae.res = tt, Ae.promise = Ee.resolve({
                                    result: tt
                                  }));
                                } else
                                  Ae.dirty && fe(ne, Ae), Ae.subscribers.forEach(function(et) {
                                    return Z.add(et);
                                  });
                            }
                        }
                      }
                    }
                    Z.forEach(function(st) {
                      return st();
                    });
                  }
                };
              };
              k.addEventListener("abort", N(!1), {
                signal: O
              }), k.addEventListener("error", N(!1), {
                signal: O
              }), k.addEventListener("complete", N(!0), {
                signal: O
              });
            }
            return k;
          }, table: function(p) {
            var b = c.table(p), S = b.schema.primaryKey, k = d(d({}, b), { mutate: function(M) {
              var O = De.trans;
              if (S.outbound || O.db._options.cache === "disabled" || O.explicit || O.idbtrans.mode !== "readwrite")
                return b.mutate(M);
              var N = Zi["idb://".concat(f, "/").concat(p)];
              if (!N)
                return b.mutate(M);
              var V = b.mutate(M);
              return (M.type === "add" || M.type === "put") && (M.values.length >= 50 || Mu(S, M).some(function(Z) {
                return Z == null;
              })) ? V.then(function(Z) {
                var W = d(d({}, M), { values: M.values.map(function(Y, F) {
                  var te;
                  if (Z.failures[F])
                    return Y;
                  var ee = !((te = S.keyPath) === null || te === void 0) && te.includes(".") ? X(Y) : d({}, Y);
                  return $e(ee, S.keyPath, Z.results[F]), ee;
                }) }), oe = qo(N, W, Z);
                N.optimisticOps.push(oe), queueMicrotask(function() {
                  return M.mutatedParts && js(M.mutatedParts);
                });
              }) : (N.optimisticOps.push(M), M.mutatedParts && js(M.mutatedParts), V.then(function(Z) {
                if (Z.numFailures > 0) {
                  fe(N.optimisticOps, M);
                  var W = qo(N, M, Z);
                  W && N.optimisticOps.push(W), M.mutatedParts && js(M.mutatedParts);
                }
              }), V.catch(function() {
                fe(N.optimisticOps, M), M.mutatedParts && js(M.mutatedParts);
              })), V;
            }, query: function(M) {
              var O;
              if (!Ou(De, b) || !wu("query", M))
                return b.query(M);
              var N = ((O = De.trans) === null || O === void 0 ? void 0 : O.db._options.cache) === "immutable", V = De, Z = V.requery, W = V.signal, oe = Yo(f, p, "query", M), Y = oe[0], F = oe[1], te = oe[2], ee = oe[3];
              if (Y && F)
                Y.obsSet = M.obsSet;
              else {
                var de = b.query(M).then(function(ae) {
                  var ne = ae.result;
                  if (Y && (Y.res = ne), N) {
                    for (var se = 0, we = ne.length; se < we; ++se)
                      Object.freeze(ne[se]);
                    Object.freeze(ne);
                  }
                  return ae;
                }).catch(function(ae) {
                  return ee && Y && fe(ee, Y), Promise.reject(ae);
                });
                Y = {
                  obsSet: M.obsSet,
                  promise: de,
                  subscribers: /* @__PURE__ */ new Set(),
                  type: "query",
                  req: M,
                  dirty: !1
                }, ee ? ee.push(Y) : (ee = [Y], te || (te = Zi["idb://".concat(f, "/").concat(p)] = {
                  queries: {
                    query: {},
                    count: {}
                  },
                  objs: /* @__PURE__ */ new Map(),
                  optimisticOps: [],
                  unsignaledParts: {}
                }), te.queries.query[M.query.index.name || ""] = ee);
              }
              return _r(Y, ee, Z, W), Y.promise.then(function(ae) {
                var ne = Ml(ae.result, M, te?.optimisticOps, b, Y, N);
                return {
                  result: N ? ne : X(ne)
                };
              });
            } });
            return k;
          } });
          return h;
        }
      };
      function Us(c, f) {
        return new Proxy(c, {
          get: function(h, p, b) {
            return p === "db" ? f : Reflect.get(h, p, b);
          }
        });
      }
      var wa = (function() {
        function c(f, h) {
          var p = this;
          this._middlewares = {}, this.verno = 0;
          var b = c.dependencies;
          this._options = h = d({
            addons: c.addons,
            autoOpen: !0,
            indexedDB: b.indexedDB,
            IDBKeyRange: b.IDBKeyRange,
            cache: "cloned",
            maxConnections: ks
          }, h), this._deps = {
            indexedDB: h.indexedDB,
            IDBKeyRange: h.IDBKeyRange
          };
          var S = h.addons;
          this._dbSchema = {}, this._versions = [], this._storeNames = [], this._allTables = {}, this.idbdb = null, this._novip = this;
          var k = {
            dbOpenError: null,
            isBeingOpened: !1,
            onReadyBeingFired: null,
            openComplete: !1,
            dbReadyResolve: Ge,
            dbReadyPromise: null,
            cancelOpen: Ge,
            openCanceller: null,
            autoSchema: !0,
            PR1398_maxLoop: 3,
            autoOpen: h.autoOpen
          };
          k.dbReadyPromise = new Ee(function(O) {
            k.dbReadyResolve = O;
          }), k.openCanceller = new Ee(function(O, N) {
            k.cancelOpen = N;
          }), this._state = k, this.name = f, this.on = On(this, "populate", "blocked", "versionchange", "close", {
            ready: [En, Ge]
          }), this.once = function(O, N) {
            var V = function() {
              for (var Z = [], W = 0; W < arguments.length; W++)
                Z[W] = arguments[W];
              p.on(O).unsubscribe(V), N.apply(p, Z);
            };
            return p.on(O, V);
          }, this.on.ready.subscribe = ke(this.on.ready.subscribe, function(O) {
            return function(N, V) {
              c.vip(function() {
                var Z = p._state;
                if (Z.openComplete)
                  Z.dbOpenError || Ee.resolve().then(N), V && O(N);
                else if (Z.onReadyBeingFired)
                  Z.onReadyBeingFired.push(N), V && O(N);
                else {
                  O(N);
                  var W = p;
                  V || O(function oe() {
                    W.on.ready.unsubscribe(N), W.on.ready.unsubscribe(oe);
                  });
                }
              });
            };
          }), this.Collection = Kr(this), this.Table = hl(this), this.Transaction = Bt(this), this.Version = wf(this), this.WhereClause = Pe(this), this.on("versionchange", function(O) {
            O.newVersion > 0 ? console.warn("Another connection wants to upgrade database '".concat(p.name, "'. Closing db now to resume the upgrade.")) : console.warn("Another connection wants to delete database '".concat(p.name, "'. Closing db now to resume the delete request.")), p.close({ disableAutoOpen: !1 });
          }), this.on("blocked", function(O) {
            !O.newVersion || O.newVersion < O.oldVersion ? console.warn("Dexie.delete('".concat(p.name, "') was blocked")) : console.warn("Upgrade '".concat(p.name, "' blocked by other connection holding version ").concat(O.oldVersion / 10));
          }), this._maxKey = pr(h.IDBKeyRange), this._createTransaction = function(O, N, V, Z) {
            return new p.Transaction(O, N, V, p._options.chromeTransactionDurability, Z);
          }, this._fireOnBlocked = function(O) {
            p.on("blocked").fire(O), Ds.toArray().filter(function(N) {
              return N.name === p.name && N !== p && !N._state.vcFired;
            }).map(function(N) {
              return N.on("versionchange").fire(O);
            });
          }, this.use(Lo), this.use(Ko), this.use(Ho), this.use(Df), this.use(gi);
          var M = new Proxy(this, {
            get: function(O, N, V) {
              if (N === "_vip")
                return !0;
              if (N === "table")
                return function(W) {
                  return Us(p.table(W), M);
                };
              var Z = Reflect.get(O, N, V);
              return Z instanceof Oa ? Us(Z, M) : N === "tables" ? Z.map(function(W) {
                return Us(W, M);
              }) : N === "_createTransaction" ? function() {
                var W = Z.apply(this, arguments);
                return Us(W, M);
              } : Z;
            }
          });
          this.vip = M, S.forEach(function(O) {
            return O(p);
          });
        }
        return c.prototype.version = function(f) {
          if (isNaN(f) || f < 0.1)
            throw new be.Type("Given version is not a positive number");
          if (f = Math.round(f * 10) / 10, this.idbdb || this._state.isBeingOpened)
            throw new be.Schema("Cannot add version when database is open");
          this.verno = Math.max(this.verno, f);
          var h = this._versions, p = h.filter(function(b) {
            return b._cfg.version === f;
          })[0];
          return p || (p = new this.Version(f), h.push(p), h.sort(Sf), p.stores({}), this._state.autoSchema = !1, p);
        }, c.prototype._whenReady = function(f) {
          var h = this;
          return this.idbdb && (this._state.openComplete || De.letThrough || this._vip) ? f() : new Ee(function(p, b) {
            if (h._state.openComplete)
              return b(new be.DatabaseClosed(h._state.dbOpenError));
            if (!h._state.isBeingOpened) {
              if (!h._state.autoOpen) {
                b(new be.DatabaseClosed());
                return;
              }
              h.open().catch(Ge);
            }
            h._state.dbReadyPromise.then(p, b);
          }).then(f);
        }, c.prototype.use = function(f) {
          var h = f.stack, p = f.create, b = f.level, S = f.name;
          S && this.unuse({ stack: h, name: S });
          var k = this._middlewares[h] || (this._middlewares[h] = []);
          return k.push({
            stack: h,
            create: p,
            level: b ?? 10,
            name: S
          }), k.sort(function(M, O) {
            return M.level - O.level;
          }), this;
        }, c.prototype.unuse = function(f) {
          var h = f.stack, p = f.name, b = f.create;
          return h && this._middlewares[h] && (this._middlewares[h] = this._middlewares[h].filter(function(S) {
            return b ? S.create !== b : p ? S.name !== p : !1;
          })), this;
        }, c.prototype.open = function() {
          var f = this;
          return _n(
            bn,
            function() {
              return Au(f);
            }
          );
        }, c.prototype._close = function() {
          this.on.close.fire(new CustomEvent("close"));
          var f = this._state;
          if (Ds.remove(this), this.idbdb) {
            try {
              this.idbdb.close();
            } catch {
            }
            this.idbdb = null;
          }
          f.isBeingOpened || (f.dbReadyPromise = new Ee(function(h) {
            f.dbReadyResolve = h;
          }), f.openCanceller = new Ee(function(h, p) {
            f.cancelOpen = p;
          }));
        }, c.prototype.close = function(f) {
          var h = f === void 0 ? { disableAutoOpen: !0 } : f, p = h.disableAutoOpen, b = this._state;
          p ? (b.isBeingOpened && b.cancelOpen(new be.DatabaseClosed()), this._close(), b.autoOpen = !1, b.dbOpenError = new be.DatabaseClosed()) : (this._close(), b.autoOpen = this._options.autoOpen || b.isBeingOpened, b.openComplete = !1, b.dbOpenError = null);
        }, c.prototype.delete = function(f) {
          var h = this;
          f === void 0 && (f = { disableAutoOpen: !0 });
          var p = arguments.length > 0 && typeof arguments[0] != "object", b = this._state;
          return new Ee(function(S, k) {
            var M = function() {
              h.close(f);
              var O = h._deps.indexedDB.deleteDatabase(h.name);
              O.onsuccess = rt(function() {
                Ns(h._deps, h.name), S();
              }), O.onerror = He(k), O.onblocked = h._fireOnBlocked;
            };
            if (p)
              throw new be.InvalidArgument("Invalid closeOptions argument to db.delete()");
            b.isBeingOpened ? b.dbReadyPromise.then(M) : M();
          });
        }, c.prototype.backendDB = function() {
          return this.idbdb;
        }, c.prototype.isOpen = function() {
          return this.idbdb !== null;
        }, c.prototype.hasBeenClosed = function() {
          var f = this._state.dbOpenError;
          return f && f.name === "DatabaseClosedError";
        }, c.prototype.hasFailed = function() {
          return this._state.dbOpenError !== null;
        }, c.prototype.dynamicallyOpened = function() {
          return this._state.autoSchema;
        }, Object.defineProperty(c.prototype, "tables", {
          get: function() {
            var f = this;
            return y(this._allTables).map(function(h) {
              return f._allTables[h];
            });
          },
          enumerable: !1,
          configurable: !0
        }), c.prototype.transaction = function() {
          var f = Uo.apply(this, arguments);
          return this._transaction.apply(this, f);
        }, c.prototype._transaction = function(f, h, p) {
          var b = this, S = De.trans;
          (!S || S.db !== this || f.indexOf("!") !== -1) && (S = null);
          var k = f.indexOf("?") !== -1;
          f = f.replace("!", "").replace("?", "");
          var M, O;
          try {
            if (O = h.map(function(V) {
              var Z = V instanceof b.Table ? V.name : V;
              if (typeof Z != "string")
                throw new TypeError("Invalid table argument to Dexie.transaction(). Only Table or String are allowed");
              return Z;
            }), f == "r" || f === Lr)
              M = Lr;
            else if (f == "rw" || f == St)
              M = St;
            else
              throw new be.InvalidArgument("Invalid transaction mode: " + f);
            if (S) {
              if (S.mode === Lr && M === St)
                if (k)
                  S = null;
                else
                  throw new be.SubTransaction("Cannot enter a sub-transaction with READWRITE mode when parent transaction is READONLY");
              S && O.forEach(function(V) {
                if (S && S.storeNames.indexOf(V) === -1)
                  if (k)
                    S = null;
                  else
                    throw new be.SubTransaction("Table " + V + " not included in parent transaction.");
              }), k && S && !S.active && (S = null);
            }
          } catch (V) {
            return S ? S._promise(null, function(Z, W) {
              W(V);
            }) : mt(V);
          }
          var N = Eu.bind(null, this, M, O, S, p);
          return S ? S._promise(M, N, "lock") : De.trans ? _n(De.transless, function() {
            return b._whenReady(N);
          }) : this._whenReady(N);
        }, c.prototype.table = function(f) {
          if (!C(this._allTables, f))
            throw new be.InvalidTable("Table ".concat(f, " does not exist"));
          return this._allTables[f];
        }, c;
      })(), Nf = typeof Symbol < "u" && "observable" in Symbol ? Symbol.observable : "@@observable", zf = (function() {
        function c(f) {
          this._subscribe = f;
        }
        return c.prototype.subscribe = function(f, h, p) {
          return this._subscribe(!f || typeof f == "function" ? { next: f, error: h, complete: p } : f);
        }, c.prototype[Nf] = function() {
          return this;
        }, c;
      })(), Ls;
      try {
        Ls = {
          indexedDB: v.indexedDB || v.mozIndexedDB || v.webkitIndexedDB || v.msIndexedDB,
          IDBKeyRange: v.IDBKeyRange || v.webkitIDBKeyRange
        };
      } catch {
        Ls = { indexedDB: null, IDBKeyRange: null };
      }
      function Nu(c) {
        var f = !1, h, p = new zf(function(b) {
          var S = pt(c);
          function k(ee) {
            var de = sa();
            try {
              S && Ya();
              var ae = ki(c, ee);
              return S && (ae = ae.finally(la)), ae;
            } finally {
              de && ri();
            }
          }
          var M = !1, O, N = {}, V = {}, Z = {
            get closed() {
              return M;
            },
            unsubscribe: function() {
              M || (M = !0, O && O.abort(), W && mn.storagemutated.unsubscribe(F));
            }
          };
          b.start && b.start(Z);
          var W = !1, oe = function() {
            return Mi(te);
          };
          function Y() {
            return gr(V, N);
          }
          var F = function(ee) {
            zs(N, ee), Y() && oe();
          }, te = function() {
            if (!(M || !Ls.indexedDB)) {
              N = {};
              var ee = {};
              O && O.abort(), O = new AbortController();
              var de = {
                subscr: ee,
                signal: O.signal,
                requery: oe,
                querier: c,
                trans: null
              }, ae = k(de);
              W || (mn.storagemutated.subscribe(F), W = !0), Promise.resolve(ae).then(function(ne) {
                f = !0, h = ne, !(M || de.signal.aborted) && (Y() ? oe() : (V = ee, Y() ? oe() : (N = {}, Mi(function() {
                  return !M && b.next && b.next(ne);
                }))));
              }, function(ne) {
                M || de.signal.aborted || (f = !1, ["DatabaseClosedError", "AbortError"].includes(ne?.name) || M || Mi(function() {
                  M || b.error && b.error(ne);
                }));
              });
            }
          };
          return setTimeout(oe, 0), Z;
        });
        return p.hasValue = function() {
          return f;
        }, p.getValue = function() {
          return h;
        }, p;
      }
      var Ca = wa;
      D(Ca, d(d({}, hi), {
        delete: function(c) {
          var f = new Ca(c, { addons: [] });
          return f.delete();
        },
        exists: function(c) {
          return new Ca(c, { addons: [] }).open().then(function(f) {
            return f.close(), !0;
          }).catch("NoSuchDatabaseError", function() {
            return !1;
          });
        },
        getDatabaseNames: function(c) {
          try {
            return If(Ca.dependencies).then(c);
          } catch {
            return mt(new be.MissingAPI());
          }
        },
        defineClass: function() {
          function c(f) {
            A(this, f);
          }
          return c;
        },
        ignoreTransaction: function(c) {
          return De.trans ? _n(De.transless || bn, c) : c();
        },
        vip: Su,
        async: function(c) {
          return function() {
            try {
              var f = Al(c.apply(this, arguments));
              return !f || typeof f.then != "function" ? Ee.resolve(f) : f;
            } catch (h) {
              return mt(h);
            }
          };
        },
        spawn: function(c, f, h) {
          try {
            var p = Al(c.apply(h, f || []));
            return !p || typeof p.then != "function" ? Ee.resolve(p) : p;
          } catch (b) {
            return mt(b);
          }
        },
        currentTransaction: {
          get: function() {
            return De.trans || null;
          }
        },
        waitFor: function(c, f) {
          var h = Ee.resolve(typeof c == "function" ? Ca.ignoreTransaction(c) : c).timeout(f || 6e4);
          return De.trans ? De.trans.waitFor(h) : h;
        },
        Promise: Ee,
        debug: {
          get: function() {
            return kn;
          },
          set: function(c) {
            qi(c);
          }
        },
        derive: re,
        extend: A,
        props: D,
        override: ke,
        Events: On,
        on: mn,
        liveQuery: Nu,
        extendObservabilitySet: zs,
        getByKeyPath: Ue,
        setByKeyPath: $e,
        delByKeyPath: Me,
        shallowClone: Re,
        deepClone: X,
        getObjectDiff: ku,
        cmp: at,
        asap: Te,
        minKey: pi,
        addons: [],
        connections: {
          get: Ds.toArray
        },
        errnames: Xt,
        dependencies: Ls,
        cache: Zi,
        semVer: Es,
        version: Es.split(".").map(function(c) {
          return parseInt(c);
        }).reduce(function(c, f, h) {
          return c + f / Math.pow(10, h * 2);
        })
      })), Ca.maxKey = pr(Ca.dependencies.IDBKeyRange), typeof dispatchEvent < "u" && typeof addEventListener < "u" && (mn(Bn, function(c) {
        if (!Xa) {
          var f;
          f = new CustomEvent(Un, {
            detail: c
          }), Xa = !0, dispatchEvent(f), Xa = !1;
        }
      }), addEventListener(Un, function(c) {
        var f = c.detail;
        Xa || yi(f);
      }));
      function yi(c) {
        var f = Xa;
        try {
          Xa = !0, mn.storagemutated.fire(c), xl(c, !0);
        } finally {
          Xa = f;
        }
      }
      var Xa = !1, Yn, Ol = function() {
      };
      typeof BroadcastChannel < "u" && (Ol = function() {
        Yn = new BroadcastChannel(Un), Yn.onmessage = function(c) {
          return c.data && yi(c.data);
        };
      }, Ol(), typeof Yn.unref == "function" && Yn.unref(), mn(Bn, function(c) {
        Xa || Yn.postMessage(c);
      })), typeof addEventListener < "u" && (addEventListener("pagehide", function(c) {
        if (!wa.disableBfCache && c.persisted) {
          kn && console.debug("Dexie: handling persisted pagehide"), Yn?.close();
          for (var f = 0, h = Ds.toArray(); f < h.length; f++) {
            var p = h[f];
            p.close({ disableAutoOpen: !1 });
          }
        }
      }), addEventListener("pageshow", function(c) {
        !wa.disableBfCache && c.persisted && (kn && console.debug("Dexie: handling persisted pageshow"), Ol(), yi({ all: new Ln(-1 / 0, [[]]) }));
      }));
      function Ia(c) {
        return new Sn({ add: c });
      }
      function wl(c) {
        return new Sn({ remove: c });
      }
      function Ri(c, f) {
        return new Sn({ replacePrefix: [c, f] });
      }
      Ee.rejectionMapper = At, qi(kn);
      var Fr = /* @__PURE__ */ Object.freeze({
        __proto__: null,
        DEFAULT_MAX_CONNECTIONS: ks,
        Dexie: wa,
        Entity: Qn,
        PropModification: Sn,
        RangeSet: Ln,
        add: Ia,
        cmp: at,
        default: wa,
        liveQuery: Nu,
        mergeRanges: ha,
        rangesOverlap: jo,
        remove: wl,
        replacePrefix: Ri
      });
      return d(wa, Fr, { default: wa }), wa;
    }));
  })(Wc)), Wc.exports;
}
var jS = zS();
const hm = /* @__PURE__ */ zy(jS), Iy = /* @__PURE__ */ Symbol.for("Dexie"), gf = globalThis[Iy] || (globalThis[Iy] = hm);
if (hm.semVer !== gf.semVer)
  throw new Error(\`Two different versions of Dexie loaded in the same app: \${hm.semVer} and \${gf.semVer}\`);
const {
  liveQuery: $S,
  mergeRanges: FS,
  rangesOverlap: PS,
  RangeSet: JS,
  cmp: WS,
  Entity: ex,
  PropModification: tx,
  replacePrefix: nx,
  add: ix,
  remove: ax,
  DexieYProvider: rx
} = gf;
class BS extends gf {
  projects;
  blobs;
  recoverySnapshots;
  metadata;
  constructor() {
    super("CanopyStudioDB"), this.version(1).stores({
      projects: "id, updatedAt",
      blobs: "blobId",
      recoverySnapshots: "snapshotId, projectId, createdAt",
      metadata: "key"
    });
  }
}
new BS();
const Ry = "canopy_studio_prefs_v1", t0 = [
  "duplicate",
  "group",
  "ungroup",
  "flipHorizontal",
  "flipVertical",
  "delete"
], ef = {
  leftPanelWidth: 320,
  timelineHeight: 260,
  collapsedPanels: [],
  timelineZoom: 0.12,
  // px per ms (120px = 1 second)
  trackHeights: {},
  guidesVisible: !0,
  gridVisible: !1,
  canvasToolbarTools: [...t0]
};
class US {
  load() {
    try {
      const a = localStorage.getItem(Ry);
      if (!a) return { ...ef };
      const s = JSON.parse(a);
      return {
        ...ef,
        ...s,
        canvasToolbarTools: Array.isArray(s.canvasToolbarTools) ? s.canvasToolbarTools : [...t0]
      };
    } catch {
      return { ...ef };
    }
  }
  save(a) {
    try {
      localStorage.setItem(Ry, JSON.stringify(a));
    } catch {
    }
  }
}
const Dy = new US(), LS = DS((r, a) => ({
  mode: "scene",
  activeSceneId: null,
  selectedObjectIds: [],
  selectedActivityId: null,
  selectedClipId: null,
  selectedActionId: null,
  selectedPropertyTrack: null,
  selectedRuleId: null,
  selectedInteractionState: "before",
  activeToolId: "select",
  activeShapeKind: "rectangle",
  leftPanel: "scenes",
  leftPanelCollapsed: !1,
  mappingExpanded: !1,
  timeline: { kind: "scene" },
  timelineCollapsed: !1,
  expandedLayerIds: {},
  timelineLoop: !1,
  timelinePlaying: !1,
  timelineSnap: !0,
  showMotionPath: !0,
  motionPathEditMode: !1,
  playheadMs: 0,
  viewport: { x: 0, y: 0, zoom: 0.45 },
  transientTransforms: {},
  hoverPreview: null,
  manualPoseInspection: null,
  inlineTextDraft: null,
  editingGroupId: null,
  autoKeyframe: !1,
  scaleLinked: !0,
  dimLinked: !1,
  selectedKeys: [],
  copiedKeys: [],
  preferences: typeof window < "u" ? Dy.load() : { ...ef },
  canvasPickRequest: null,
  setMode: (s) => r({ mode: s, hoverPreview: null, timelinePlaying: !1 }),
  setActiveScene: (s) => r({
    activeSceneId: s,
    selectedObjectIds: [],
    selectedActivityId: null,
    selectedClipId: null,
    selectedActionId: null,
    selectedPropertyTrack: null,
    selectedRuleId: null,
    selectedKeys: [],
    hoverPreview: null,
    timeline: { kind: "scene" },
    timelinePlaying: !1,
    playheadMs: 0
  }),
  selectObjects: (s, u = !1) => {
    const d = a().selectedObjectIds, m = u ? Array.from(/* @__PURE__ */ new Set([...d, ...s])) : s;
    r({
      selectedObjectIds: m,
      selectedActivityId: m.length > 0 ? null : a().selectedActivityId,
      selectedClipId: m.length > 0 ? null : a().selectedClipId,
      selectedActionId: null,
      selectedPropertyTrack: null,
      selectedRuleId: null,
      selectedKeys: m.length === 0 ? [] : a().selectedKeys,
      hoverPreview: null,
      leftPanel: m.length > 0 ? "properties" : a().leftPanel,
      leftPanelCollapsed: m.length > 0 ? !1 : a().leftPanelCollapsed
    });
  },
  selectActivity: (s) => r({
    selectedActivityId: s,
    selectedObjectIds: [],
    selectedClipId: null,
    selectedActionId: null,
    selectedPropertyTrack: null,
    selectedRuleId: null,
    leftPanel: s ? "properties" : a().leftPanel,
    leftPanelCollapsed: s ? !1 : a().leftPanelCollapsed
  }),
  selectClip: (s) => r(
    s ? {
      selectedClipId: s,
      selectedObjectIds: [],
      selectedActivityId: null,
      selectedActionId: null,
      selectedPropertyTrack: null,
      selectedRuleId: null,
      leftPanel: "properties",
      leftPanelCollapsed: !1
    } : { selectedClipId: null }
  ),
  selectAction: (s) => r(
    s ? {
      selectedActionId: s,
      selectedPropertyTrack: null,
      selectedRuleId: null,
      selectedClipId: null,
      selectedActivityId: null,
      leftPanel: "properties",
      leftPanelCollapsed: !1
    } : { selectedActionId: null }
  ),
  selectPropertyTrack: (s) => r(
    s ? {
      selectedPropertyTrack: s,
      selectedObjectIds: [s.ownerId],
      selectedActionId: null,
      selectedRuleId: null,
      selectedClipId: null,
      selectedActivityId: null,
      leftPanel: "properties",
      leftPanelCollapsed: !1
    } : { selectedPropertyTrack: null }
  ),
  selectRule: (s, u) => r(
    s ? {
      selectedRuleId: s,
      selectedObjectIds: u ? [u] : a().selectedObjectIds,
      selectedActionId: null,
      selectedPropertyTrack: null,
      selectedClipId: null,
      selectedActivityId: null
    } : { selectedRuleId: null }
  ),
  setInteractionState: (s) => r({ selectedInteractionState: s }),
  setActiveTool: (s) => r({ activeToolId: s }),
  setActiveShapeKind: (s) => r({ activeShapeKind: s }),
  setLeftPanel: (s) => r({ leftPanel: s, leftPanelCollapsed: !1 }),
  toggleLeftPanelCollapsed: () => r((s) => ({ leftPanelCollapsed: !s.leftPanelCollapsed })),
  setMappingExpanded: (s) => r({ mappingExpanded: s }),
  openObjectTimeline: (s) => r({ timeline: { kind: "object", objectId: s }, timelineCollapsed: !1 }),
  closeObjectTimeline: () => r({ timeline: { kind: "scene" } }),
  toggleTimelineCollapsed: () => r((s) => ({ timelineCollapsed: !s.timelineCollapsed })),
  toggleLayerExpanded: (s) => r((u) => ({
    expandedLayerIds: {
      ...u.expandedLayerIds,
      [s]: !u.expandedLayerIds[s]
    }
  })),
  setLayerExpanded: (s, u) => r((d) => ({
    expandedLayerIds: {
      ...d.expandedLayerIds,
      [s]: u
    }
  })),
  setTimelineLoop: (s) => r({ timelineLoop: s }),
  setTimelinePlaying: (s) => {
    s && ni.unlock(), r((u) => ({
      timelinePlaying: s,
      manualPoseInspection: s ? null : u.manualPoseInspection
    }));
  },
  toggleTimelinePlaying: () => r((s) => {
    const u = !s.timelinePlaying;
    return u && ni.unlock(), {
      timelinePlaying: u,
      manualPoseInspection: u ? null : s.manualPoseInspection
    };
  }),
  setTimelineSnap: (s) => r({ timelineSnap: s }),
  setShowMotionPath: (s) => r({ showMotionPath: s }),
  setMotionPathEditMode: (s) => r({ motionPathEditMode: s }),
  setPlayheadMs: (s) => r({ playheadMs: Math.max(0, Math.round(s)), manualPoseInspection: null }),
  setViewport: (s) => r((u) => ({ viewport: { ...u.viewport, ...s } })),
  setTransientTransform: (s, u) => r((d) => {
    const m = { ...d.transientTransforms };
    return u ? m[s] = u : delete m[s], { transientTransforms: m };
  }),
  clearTransientTransforms: () => r({ transientTransforms: {} }),
  setHoverPreview: (s) => r({ hoverPreview: s }),
  setManualPoseInspection: (s) => r({ manualPoseInspection: s }),
  setInlineTextDraft: (s) => r({ inlineTextDraft: s }),
  setEditingGroupId: (s) => r({ editingGroupId: s }),
  setAutoKeyframe: (s) => r({ autoKeyframe: s }),
  setScaleLinked: (s) => r({ scaleLinked: s }),
  setDimLinked: (s) => r({ dimLinked: s }),
  setSelectedKeys: (s) => r({ selectedKeys: s }),
  toggleKeySelection: (s, u) => r((d) => {
    const m = d.selectedKeys.some(
      (v) => v.actionId === s.actionId && v.property === s.property && v.keyId === s.keyId
    );
    return u ? m ? {
      selectedKeys: d.selectedKeys.filter(
        (v) => !(v.actionId === s.actionId && v.property === s.property && v.keyId === s.keyId)
      )
    } : { selectedKeys: [...d.selectedKeys, s] } : { selectedKeys: [s] };
  }),
  setCopiedKeys: (s) => r({ copiedKeys: s }),
  updatePreferences: (s) => r((u) => {
    const d = { ...u.preferences, ...s };
    return Dy.save(d), { preferences: d };
  }),
  startCanvasPick: (s) => r({ canvasPickRequest: s }),
  cancelCanvasPick: () => r({ canvasPickRequest: null })
}));
function HS(r) {
  const { ev: a } = r, s = a?.appearanceBlend;
  if (!a || !s) return /* @__PURE__ */ K.jsx(Wh, { ...r });
  const u = s.kind === "pose" ? { ...a, poseId: s.from } : { ...a, overrideAssetId: s.from };
  return /* @__PURE__ */ K.jsxs("g", { "data-transition": "crossfade", children: [
    /* @__PURE__ */ K.jsx("g", { opacity: 1 - s.progress, children: /* @__PURE__ */ K.jsx(Wh, { ...r, ev: u }) }),
    /* @__PURE__ */ K.jsx("g", { opacity: s.progress, children: /* @__PURE__ */ K.jsx(Wh, { ...r }) })
  ] });
}
function Wh({ doc: r, obj: a, ev: s, transform: u, session: d }) {
  const m = LS(
    ($) => $.manualPoseInspection?.objectId === a.id ? $.manualPoseInspection : null
  ), v = a.kind === "character" || a.kind === "artwork" || a.kind === "image" ? r.assets[s?.overrideAssetId ?? a.assetId] : void 0, y = OS(r, a, s, m), x = y ? r.poses[y] : void 0, A = a.kind === "character" || a.kind === "artwork" || a.kind === "image" ? wS(r, v, x) : void 0, I = A?.kind === "image" ? A.source.blobId : void 0, _ = q_(I), { x: C, y: D } = u.position, { width: w, height: L } = u.size, re = C + w / 2, he = D + L / 2;
  let ce = null;
  if (a.kind === "character" || a.kind === "artwork" || a.kind === "image") {
    const $ = x?.registration ?? { x: 0.5, y: 1 }, me = x?.offset ?? { x: 0, y: 0 }, ke = x?.scale ?? 1, Be = C + w * $.x, Te = D + L * $.y, ye = me.x !== 0 || me.y !== 0 || ke !== 1 ? \`translate(\${me.x} \${me.y}) translate(\${Be} \${Te}) scale(\${ke}) translate(\${-Be} \${-Te})\` : void 0, Ue = $.y >= 0.85 ? "xMidYMax meet" : $.y <= 0.15 ? "xMidYMin meet" : "xMidYMid meet";
    if (A?.kind === "artwork") {
      const $e = A.artwork;
      ce = /* @__PURE__ */ K.jsx("g", { transform: ye, children: /* @__PURE__ */ K.jsx(
        "svg",
        {
          "aria-label": x ? \`\${a.name} · \${x.name}\` : a.name,
          x: C,
          y: D,
          width: w,
          height: L,
          viewBox: \`0 0 \${$e.artboard.width} \${$e.artboard.height}\`,
          preserveAspectRatio: Ue,
          children: /* @__PURE__ */ K.jsx(e0, { artwork: $e }, \`\${$e.id}:\${$e.revision}\`)
        },
        \`\${$e.id}:\${$e.revision}:\${y ?? "default"}\`
      ) });
    } else if (A?.kind === "image" && _) {
      const $e = a.kind === "image" && a.fit === "stretch" ? "none" : a.kind === "image" && a.fit === "fill" ? "xMidYMid slice" : x ? Ue : "xMidYMid meet";
      ce = /* @__PURE__ */ K.jsx("g", { transform: ye, children: /* @__PURE__ */ K.jsx(
        "image",
        {
          href: _,
          x: C,
          y: D,
          width: w,
          height: L,
          preserveAspectRatio: $e
        },
        A.source.blobId
      ) });
    }
  } else if (a.kind === "shape") {
    const $ = a.appearance.fills[0], me = s?.overrideColor ?? ($ && $.enabled && $.paint.kind === "solid" ? $.paint.color : "none"), ke = a.appearance.strokes[0], Be = s?.overrideStrokeColor ?? (ke && ke.enabled !== !1 && ke.paint.kind === "solid" ? ke.paint.color : "none"), Te = s?.overrideStrokeWidth ?? (ke && ke.enabled !== !1 ? ke.width : 0);
    if (a.geometry.kind === "ellipse")
      ce = /* @__PURE__ */ K.jsx(
        "ellipse",
        {
          cx: re,
          cy: he,
          rx: w / 2,
          ry: L / 2,
          fill: me,
          stroke: Be,
          strokeWidth: Te
        }
      );
    else if (a.geometry.kind === "rectangle")
      ce = /* @__PURE__ */ K.jsx(
        "rect",
        {
          x: C,
          y: D,
          width: w,
          height: L,
          rx: s?.overrideCornerRadius ?? a.geometry.radius,
          fill: me,
          stroke: Be,
          strokeWidth: Te
        }
      );
    else if (a.geometry.kind === "star") {
      const ye = [], Ue = a.geometry.points, $e = Math.min(w, L) / 2, Me = $e * a.geometry.innerRatio;
      for (let Re = 0; Re < Ue * 2; Re++) {
        const ut = Re % 2 === 0 ? $e : Me, Rt = Math.PI / Ue * Re - Math.PI / 2;
        ye.push(\`\${re + Math.cos(Rt) * ut},\${he + Math.sin(Rt) * ut}\`);
      }
      ce = /* @__PURE__ */ K.jsx(
        "polygon",
        {
          points: ye.join(" "),
          fill: me,
          stroke: Be,
          strokeWidth: Te
        }
      );
    } else if (a.geometry.kind === "polygon") {
      const ye = a.geometry.points.map((Ue) => \`\${C + Ue.x},\${D + Ue.y}\`).join(" ");
      ce = /* @__PURE__ */ K.jsx("polygon", { points: ye, fill: me, stroke: Be, strokeWidth: Te });
    }
  } else if (a.kind === "text") {
    const $ = s?.overrideColor ?? (a.appearance.fills[0]?.paint.kind === "solid" ? a.appearance.fills[0].paint.color : "#1E293B"), me = s?.overrideText ?? a.text, ke = a.style.align === "left" ? C : a.style.align === "right" ? C + w : re, Be = a.style.align === "left" ? "start" : a.style.align === "right" ? "end" : "middle";
    if (s?.textUnits && s.textUnits.length > 0 && !s.overrideText) {
      const Te = me.split(\`
\`), ye = a.style.fontSize * a.style.lineHeight, Ue = he - (Te.length - 1) * ye / 2, $e = a.style.fontSize * 0.56 + a.style.letterSpacing, Me = /* @__PURE__ */ new Map();
      for (const Re of s.textUnits) {
        const ut = Me.get(Re.lineIndex) ?? [];
        ut.push(Re), Me.set(Re.lineIndex, ut);
      }
      ce = /* @__PURE__ */ K.jsx("g", { "aria-label": me, children: Te.map((Re, ut) => {
        const Rt = Me.get(ut) ?? [], Tt = Re.length * $e;
        let ve = a.style.align === "left" ? C : a.style.align === "right" ? C + w - Tt : re - Tt / 2;
        const Ie = Ue + ut * ye;
        return /* @__PURE__ */ K.jsx("g", { children: Rt.map((pe, X) => {
          const ge = pe.text.length * $e, Fe = ve + ge / 2;
          return ve += ge, /* @__PURE__ */ K.jsx(
            "text",
            {
              x: Fe,
              y: Ie,
              textAnchor: "middle",
              dominantBaseline: "central",
              fontFamily: a.style.fontFamily,
              fontSize: a.style.fontSize,
              fontWeight: a.style.fontWeight,
              fontStyle: a.style.italic ? "italic" : "normal",
              textDecoration: a.style.underline ? "underline" : void 0,
              letterSpacing: a.style.letterSpacing || void 0,
              fill: $,
              opacity: pe.opacity,
              transform: \`translate(\${pe.offsetX} \${pe.offsetY}) rotate(\${pe.rotationDeg} \${Fe} \${Ie}) translate(\${Fe} \${Ie}) scale(\${pe.scale}) translate(\${-Fe} \${-Ie})\`,
              children: pe.text
            },
            X
          );
        }) }, ut);
      }) });
    } else
      ce = /* @__PURE__ */ K.jsx(
        "text",
        {
          x: ke,
          y: he,
          textAnchor: Be,
          dominantBaseline: "central",
          fontFamily: a.style.fontFamily,
          fontSize: a.style.fontSize,
          fontWeight: a.style.fontWeight,
          fontStyle: a.style.italic ? "italic" : "normal",
          textDecoration: a.style.underline ? "underline" : void 0,
          letterSpacing: a.style.letterSpacing || void 0,
          fill: $,
          children: me.split(\`
\`).map((Te, ye, Ue) => /* @__PURE__ */ K.jsx(
            "tspan",
            {
              x: ke,
              dy: ye ? a.style.fontSize * a.style.lineHeight : -(Ue.length - 1) * a.style.fontSize * a.style.lineHeight / 2,
              children: Te || " "
            },
            ye
          ))
        }
      );
  } else if (a.kind === "button") {
    const $ = g1(a.button, s?.overrideButtonStyleId), me = s?.overrideColor ?? $.fill, ke = s?.overrideStrokeColor ?? $.stroke, Be = s?.overrideStrokeWidth ?? $.strokeWidth, Te = s?.overrideCornerRadius ?? $.cornerRadius, ye = Math.min(Te, Math.min(w, L) / 2), Ue = s?.overrideText ?? a.button.label, $e = \`cs-btn-grad-\${a.id}\`, Me = \`cs-btn-shadow-\${a.id}\`, Re = Ue.split(\`
\`), ut = $.fontSize * 1.2;
    ce = /* @__PURE__ */ K.jsxs("g", { children: [
      ($.gradientTo || $.shadowEnabled) && /* @__PURE__ */ K.jsxs("defs", { children: [
        $.gradientTo && !s?.overrideColor && /* @__PURE__ */ K.jsxs("linearGradient", { id: $e, x1: "0%", y1: "0%", x2: "100%", y2: "100%", children: [
          /* @__PURE__ */ K.jsx("stop", { offset: "0%", stopColor: $.fill }),
          /* @__PURE__ */ K.jsx("stop", { offset: "100%", stopColor: $.gradientTo })
        ] }),
        $.shadowEnabled && /* @__PURE__ */ K.jsx("filter", { id: Me, x: "-20%", y: "-20%", width: "140%", height: "160%", children: /* @__PURE__ */ K.jsx(
          "feDropShadow",
          {
            dx: 0,
            dy: $.shadowOffsetY,
            stdDeviation: $.shadowBlur / 2,
            floodColor: $.shadowColor
          }
        ) })
      ] }),
      /* @__PURE__ */ K.jsx(
        "rect",
        {
          x: C,
          y: D,
          width: w,
          height: L,
          rx: ye,
          ry: ye,
          fill: $.gradientTo && !s?.overrideColor ? \`url(#\${$e})\` : me,
          stroke: ke,
          strokeWidth: Be,
          filter: $.shadowEnabled ? \`url(#\${Me})\` : void 0
        }
      ),
      /* @__PURE__ */ K.jsx(
        "text",
        {
          x: re,
          y: he,
          textAnchor: "middle",
          dominantBaseline: "central",
          fontFamily: $.fontFamily,
          fontSize: $.fontSize,
          fontWeight: $.fontWeight,
          fill: $.textColor,
          style: { userSelect: "none" },
          children: Re.map((Rt, Tt) => /* @__PURE__ */ K.jsx(
            "tspan",
            {
              x: re,
              dy: Tt ? ut : -((Re.length - 1) * ut) / 2,
              children: Rt || " "
            },
            Tt
          ))
        }
      )
    ] });
  } else if (a.kind === "dataDisplay") {
    const $ = a.appearance.fills[0]?.paint.kind === "solid" ? a.appearance.fills[0].paint.color : "#312E81", me = d ? Co(a.binding, r, d) : void 0, ke = a.binding.kind === "variable" ? r.variables[a.binding.variableId]?.initial : void 0, Be = a1(
      me?.ok ? me.value : ke,
      a.format.prefix,
      a.format.suffix
    );
    ce = /* @__PURE__ */ K.jsx(
      "text",
      {
        x: a.style.align === "right" ? C + w : a.style.align === "left" ? C : re,
        y: he,
        textAnchor: a.style.align === "right" ? "end" : a.style.align === "left" ? "start" : "middle",
        dominantBaseline: "central",
        fontFamily: a.style.fontFamily,
        fontSize: a.style.fontSize,
        fontWeight: a.style.fontWeight,
        fontStyle: a.style.italic ? "italic" : "normal",
        textDecoration: a.style.underline ? "underline" : void 0,
        letterSpacing: a.style.letterSpacing || void 0,
        fill: $,
        children: Be
      }
    );
  }
  return ce;
}
function qS(r) {
  return r.kind === "shape" || r.kind === "text" || r.kind === "button" || r.kind === "dataDisplay" ? r.appearance.effects : r.appearanceOverride?.effects ?? [];
}
function Ny(r) {
  const a = (s) => Math.max(0, Math.min(255, Math.round(s))).toString(16).padStart(2, "0").toUpperCase();
  return \`#\${a(r.r)}\${a(r.g)}\${a(r.b)}\`;
}
function YS(r, a) {
  const s = qS(r), u = a?.effectParamOverrides;
  return u ? s.map((d) => {
    const m = u[d.id];
    return !m || !("params" in d) ? d : { ...d, params: m };
  }) : s;
}
function VS(r, a, s) {
  if (!r || r.enabled === !1) return;
  const { rotationX: u, rotationY: d, rotationZ: m, depth: v } = r.params;
  if (u === 0 && d === 0 && m === 0 && v === 0)
    return;
  const y = ($e) => $e * Math.PI / 180, x = Math.cos(y(u)), A = Math.sin(y(u)), I = Math.cos(y(d)), _ = Math.sin(y(d)), C = Math.cos(y(m)), D = Math.sin(y(m)), w = C * I, L = C * _ * A - D * x, re = D * I, he = D * _ * A + C * x, ce = 1e3, $ = ce / Math.max(100, ce - v), me = w * $, ke = re * $, Be = L * $, Te = he * $, ye = a - me * a - Be * s, Ue = s - ke * a - Te * s;
  return \`matrix(\${me.toFixed(5)} \${ke.toFixed(5)} \${Be.toFixed(5)} \${Te.toFixed(5)} \${ye.toFixed(3)} \${Ue.toFixed(3)})\`;
}
function n0(r) {
  return r.some(
    (a) => a.enabled !== !1 && (a.kind === "innerShadow" || a.kind === "dropShadow" || a.kind === "layerBlur" || a.kind === "noise" || a.kind === "texture")
  );
}
const KS = ({ filterId: r, effects: a }) => {
  const s = a.filter((v) => v.enabled !== !1);
  if (!n0(s)) return null;
  let u = 0, d = "SourceGraphic";
  const m = [];
  for (const v of s) {
    u += 1;
    const y = \`eff_\${u}\`;
    if (v.kind === "texture" && v.params.radius > 0) {
      const x = (0.04 / Math.max(0.1, v.params.size.x)).toFixed(4), A = (0.04 / Math.max(0.1, v.params.size.y)).toFixed(4), I = \`\${y}_tex\`, _ = \`\${y}_disp\`;
      m.push(
        /* @__PURE__ */ K.jsx(
          "feTurbulence",
          {
            type: "turbulence",
            baseFrequency: \`\${x} \${A}\`,
            numOctaves: 2,
            seed: v.params.seed,
            result: I
          },
          \`\${y}_t\`
        ),
        /* @__PURE__ */ K.jsx(
          "feDisplacementMap",
          {
            in: d,
            in2: I,
            scale: v.params.radius * 2,
            xChannelSelector: "R",
            yChannelSelector: "G",
            result: v.params.clipToShape ? _ : y
          },
          \`\${y}_d\`
        )
      ), v.params.clipToShape && m.push(
        /* @__PURE__ */ K.jsx(
          "feComposite",
          {
            in: _,
            in2: "SourceAlpha",
            operator: "in",
            result: y
          },
          \`\${y}_c\`
        )
      ), d = y;
    } else if (v.kind === "layerBlur") {
      const x = v.params.mode === "uniform" ? v.params.radius : (v.params.start + v.params.end) / 2;
      x > 0 && (m.push(
        /* @__PURE__ */ K.jsx(
          "feGaussianBlur",
          {
            in: d,
            stdDeviation: x / 2,
            result: y
          },
          y
        )
      ), d = y);
    } else if (v.kind === "noise" && v.params.density > 0) {
      const x = (0.35 / Math.max(0.1, v.params.size.x)).toFixed(4), A = (0.35 / Math.max(0.1, v.params.size.y)).toFixed(4), I = v.params.mode === "multi" ? v.params.opacity * v.params.density : v.params.monoColor.a * v.params.density, _ = \`\${y}_n\`, C = \`\${y}_nc\`, D = \`\${y}_nm\`;
      if (m.push(
        /* @__PURE__ */ K.jsx(
          "feTurbulence",
          {
            type: "fractalNoise",
            baseFrequency: \`\${x} \${A}\`,
            numOctaves: 2,
            seed: v.params.seed,
            result: _
          },
          \`\${y}_t\`
        )
      ), v.params.mode === "multi")
        m.push(
          /* @__PURE__ */ K.jsx(
            "feColorMatrix",
            {
              in: _,
              type: "matrix",
              values: \`1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 \${I.toFixed(3)} 0\`,
              result: C
            },
            \`\${y}_m\`
          )
        );
      else {
        const w = v.params.monoColor, L = (w.r / 255).toFixed(3), re = (w.g / 255).toFixed(3), he = (w.b / 255).toFixed(3);
        m.push(
          /* @__PURE__ */ K.jsx(
            "feColorMatrix",
            {
              in: _,
              type: "matrix",
              values: \`0 0 0 0 \${L}  0 0 0 0 \${re}  0 0 0 0 \${he}  0 0 0 \${I.toFixed(3)} 0\`,
              result: C
            },
            \`\${y}_m\`
          )
        );
      }
      m.push(
        /* @__PURE__ */ K.jsx("feComposite", { in: C, in2: "SourceAlpha", operator: "in", result: D }, \`\${y}_clip\`),
        /* @__PURE__ */ K.jsxs("feMerge", { result: y, children: [
          /* @__PURE__ */ K.jsx("feMergeNode", { in: d }),
          /* @__PURE__ */ K.jsx("feMergeNode", { in: D })
        ] }, \`\${y}_merge\`)
      ), d = y;
    } else if (v.kind === "innerShadow") {
      const x = Ny(v.params.color), A = \`\${y}_off\`, I = \`\${y}_blur\`, _ = \`\${y}_inv\`, C = \`\${y}_flood\`, D = \`\${y}_col\`, w = \`\${y}_clip\`;
      m.push(
        /* @__PURE__ */ K.jsx("feOffset", { in: "SourceAlpha", dx: v.params.offset.x, dy: v.params.offset.y, result: A }, \`\${y}_o\`),
        /* @__PURE__ */ K.jsx("feGaussianBlur", { in: A, stdDeviation: v.params.blur / 2, result: I }, \`\${y}_b\`),
        /* @__PURE__ */ K.jsx("feComposite", { in: "SourceAlpha", in2: I, operator: "out", result: _ }, \`\${y}_i\`),
        /* @__PURE__ */ K.jsx("feFlood", { floodColor: x, floodOpacity: v.params.color.a, result: C }, \`\${y}_f\`),
        /* @__PURE__ */ K.jsx("feComposite", { in: C, in2: _, operator: "in", result: D }, \`\${y}_ci\`),
        /* @__PURE__ */ K.jsx("feComposite", { in: D, in2: "SourceAlpha", operator: "in", result: w }, \`\${y}_ca\`),
        /* @__PURE__ */ K.jsxs("feMerge", { result: y, children: [
          /* @__PURE__ */ K.jsx("feMergeNode", { in: d }),
          /* @__PURE__ */ K.jsx("feMergeNode", { in: w })
        ] }, \`\${y}_m\`)
      ), d = y;
    } else if (v.kind === "dropShadow") {
      const x = Ny(v.params.color), A = v.params.spread, I = A !== 0 ? \`\${y}_morph\` : "SourceAlpha";
      A !== 0 && m.push(
        /* @__PURE__ */ K.jsx(
          "feMorphology",
          {
            in: "SourceAlpha",
            operator: A > 0 ? "dilate" : "erode",
            radius: Math.abs(A),
            result: I
          },
          \`\${y}_sp\`
        )
      );
      const _ = \`\${y}_off\`, C = \`\${y}_blur\`, D = \`\${y}_flood\`, w = \`\${y}_col\`, L = \`\${y}_mask\`;
      m.push(
        /* @__PURE__ */ K.jsx("feOffset", { in: I, dx: v.params.offset.x, dy: v.params.offset.y, result: _ }, \`\${y}_o\`),
        /* @__PURE__ */ K.jsx("feGaussianBlur", { in: _, stdDeviation: v.params.blur / 2, result: C }, \`\${y}_b\`),
        /* @__PURE__ */ K.jsx("feFlood", { floodColor: x, floodOpacity: v.params.color.a, result: D }, \`\${y}_f\`),
        /* @__PURE__ */ K.jsx("feComposite", { in: D, in2: C, operator: "in", result: w }, \`\${y}_ci\`)
      );
      let re = w;
      v.params.showBehindTransparentAreas || (m.push(
        /* @__PURE__ */ K.jsx("feComposite", { in: w, in2: "SourceAlpha", operator: "out", result: L }, \`\${y}_out\`)
      ), re = L), m.push(
        /* @__PURE__ */ K.jsxs("feMerge", { result: y, children: [
          /* @__PURE__ */ K.jsx("feMergeNode", { in: re }),
          /* @__PURE__ */ K.jsx("feMergeNode", { in: d })
        ] }, \`\${y}_m\`)
      ), d = y;
    }
  }
  return m.length === 0 ? null : /* @__PURE__ */ K.jsx("defs", { children: /* @__PURE__ */ K.jsx(
    "filter",
    {
      id: r,
      x: "-50%",
      y: "-50%",
      width: "200%",
      height: "200%",
      colorInterpolationFilters: "sRGB",
      children: m
    }
  ) });
}, GS = ({ x: r, y: a, width: s, height: u, effects: d }) => {
  const m = xt.useRef(null), v = d.find(
    (x) => x.kind === "backgroundBlur" && x.enabled !== !1
  ), y = v ? v.params.mode === "uniform" ? v.params.radius : (v.params.start + v.params.end) / 2 : 0;
  return xt.useLayoutEffect(() => {
    const x = m.current;
    x && x.style.setProperty("--cs-bg-blur", \`\${Math.max(0, y)}px\`);
  }, [y]), !v || y <= 0 ? null : /* @__PURE__ */ K.jsx("foreignObject", { x: r, y: a, width: s, height: u, className: "cs-backdrop-blur-fo", children: /* @__PURE__ */ K.jsx("div", { ref: m, className: "cs-backdrop-blur" }) });
};
function XS({ activity: r, run: a, submit: s, paused: u }) {
  const d = xt.useRef(null), m = xt.useRef(null), [v, y] = xt.useState(""), x = () => {
    m.current && clearTimeout(m.current);
    const C = d.current;
    C && (d.current = null, C.onresult = null, C.onerror = null, C.onend = null, C.abort());
  };
  if (xt.useEffect(() => (u && x(), x), [u, a.attemptId]), r.config.grading === "pronunciation") return /* @__PURE__ */ K.jsx("div", { className: "cs-activity-hud", role: "status", children: "This lesson requires a pronunciation assessment provider." });
  const A = (C) => {
    x(), s({ kind: "voicePhase", phase: "failed", errorReason: C });
  }, I = (C) => {
    C.trim() && (x(), s({ kind: "voicePhase", phase: "finished", transcript: C }), s({ kind: "submit" }));
  }, _ = () => {
    if (d.current) {
      x(), s({ kind: "voicePhase", phase: "ready" });
      return;
    }
    const C = window, D = C.SpeechRecognition ?? C.webkitSpeechRecognition;
    if (!D) {
      A("Speech recognition is unavailable in this browser.");
      return;
    }
    const w = new D();
    d.current = w, w.lang = r.config.language, w.interimResults = !1, w.onresult = (L) => {
      if (d.current !== w) return;
      const re = Array.from(L.results).find((he) => he.isFinal);
      re?.[0].transcript.trim() && I(re[0].transcript);
    }, w.onerror = () => A("Could not recognize speech. Try again."), w.onend = () => A("No final transcript received.");
    try {
      w.start(), s({ kind: "voicePhase", phase: "listening" }), m.current = setTimeout(() => A("Listening timed out."), Math.max(1, Math.min(r.config.recordingLimitMs, r.config.recognitionTimeoutMs)));
    } catch {
      A("Microphone access is unavailable.");
    }
  };
  return /* @__PURE__ */ K.jsxs("div", { className: "cs-activity-hud", children: [
    /* @__PURE__ */ K.jsxs("button", { className: "cs-btn cs-btn--primary", disabled: u, onClick: _, children: [
      /* @__PURE__ */ K.jsx($_, { size: 15 }),
      d.current ? "Stop listening" : "Speak answer"
    ] }),
    a.errorReason && /* @__PURE__ */ K.jsx("span", { role: "status", children: a.errorReason }),
    r.config.textFallback && /* @__PURE__ */ K.jsxs("form", { onSubmit: (C) => {
      C.preventDefault(), I(v);
    }, children: [
      /* @__PURE__ */ K.jsx("input", { "aria-label": "Typed answer", className: "cs-activity-hud__input", value: v, onChange: (C) => y(C.target.value) }),
      /* @__PURE__ */ K.jsx("button", { className: "cs-btn", disabled: u || !v.trim(), children: "Submit" })
    ] })
  ] });
}
const ZS = ({
  project: r,
  mode: a,
  startSceneId: s,
  testActivityId: u,
  onlyScene: d,
  showDiagnosticsToggle: m = !1
}) => {
  const v = xt.useContext(gm), y = xt.useMemo(
    () => new B1(r, {
      mode: a,
      startSceneId: s,
      testActivityId: u,
      onlyScene: d,
      onAudioAction: (X) => {
        if (X.category === "audio") {
          if (X.spec.type === "stopSound") {
            X.spec.channel ? ni.stopChannel(X.spec.channel) : ni.stopChannelsByPrefix("event-audio:");
            return;
          }
          if (X.spec.type === "playSound" || X.spec.type === "playVoice") {
            const ge = r.assets[X.spec.assetId];
            if (!ge || ge.kind !== "audio" || !v) return;
            const Fe = X.spec.channel || \`event-audio:\${ge.id}\`, rn = Math.max(0, Math.min(2, X.spec.gain ?? 1)), Ut = !!X.spec.loop;
            (async () => {
              await ni.unlock();
              const z = await v.get(ge.source.blobId);
              z && await ni.playBlob(Fe, ge.source.blobId, z, {
                gainValue: rn,
                loop: Ut
              });
            })();
          }
        }
      }
    }),
    [r, a, s, u, d, v]
  ), [, x] = xt.useState(0), [A, I] = xt.useState(!1), [_, C] = xt.useState(null), [D, w] = xt.useState(null), [L, re] = xt.useState("#EF4444"), [he, ce] = xt.useState(!1), $ = xt.useRef(0);
  xt.useEffect(() => {
    let X = performance.now();
    const ge = (Fe) => {
      const rn = Math.min(100, Fe - X);
      X = Fe, y.step(rn), x((Ut) => Ut + 1), $.current = requestAnimationFrame(ge);
    };
    return $.current = requestAnimationFrame(ge), () => {
      cancelAnimationFrame($.current), ni.stopChannelsByPrefix("event-audio:");
    };
  }, [y]);
  const me = y.session, ke = r.scenes[me.sceneId], Be = xt.useMemo(() => mf(r, me.sceneId), [r, me.sceneId]), Te = y.evaluateVisuals(), ye = r.settings.canvas.width, Ue = r.settings.canvas.height, $e = y.activeInputActivityId, Me = $e ? r.activities[$e] : void 0, Re = $e ? me.activities[$e] : void 0, ut = ke?.background.kind === "asset" ? r.assets[ke.background.assetId] : void 0, Rt = ke ? O1(r, ke.id, me.sceneTimeMs) : void 0, Tt = Rt ? r.poses[Rt] : void 0, ve = Tt?.artworkId ? r.artworks[Tt.artworkId] : ut?.kind === "artwork" ? r.artworks[ut.artworkId] : ut?.kind === "character" ? r.artworks[ut.originalArtworkId] : void 0, Ie = (Be?.visualItems ?? []).map((X) => r.objects[X.objectId]).filter((X) => !!X), pe = (X) => {
    const ge = Te[X.id];
    if (!ge || !ge.visible) return null;
    const Fe = Re?.kind === "puzzle" ? Re.placements.find((Ge) => Ge.objectId === X.id) : void 0, rn = Re?.kind === "dragDrop" ? Re.placements.find((Ge) => Ge.sourceId === X.id) : void 0, Ut = rn && Te[rn.targetId]?.transform, z = Fe ? { ...ge.transform, position: Fe.position, rotationDeg: Fe.rotationDeg } : Ut ? { ...ge.transform, position: { x: Ut.position.x + (Ut.size.width - ge.transform.size.width) / 2, y: Ut.position.y + (Ut.size.height - ge.transform.size.height) / 2 } } : ge.transform, fe = Me?.kind === "coloring" && Me.config.regions.find((Ge) => Ge.objectId === X.id), Ke = fe && Re?.kind === "coloring" ? Re.regionColors[fe.id] : void 0, Le = () => {
      fe && Me ? y.submitActivityInput(Me.id, { kind: "colorRegion", regionId: fe.id, color: L }) : y.tapObject(X.id);
    }, { x: pt, y: Je } = z.position, { width: _t, height: Ye } = z.size, it = pt + _t / 2, cn = Je + Ye / 2, Ua = z.rotationDeg + ge.offsetRotationDeg, fi = (z.flipX ? -1 : 1) * (z.scale?.x ?? 1) * ge.squashX, yn = (z.flipY ? -1 : 1) * (z.scale?.y ?? 1) * ge.squashY, Xt = YS(X, ge), Nt = Xt.find(
      (Ge) => Ge.kind === "transform3d"
    ), be = VS(Nt, it, cn), di = \`cs-player-eff-\${X.id}\`, At = n0(Xt), hi = \`translate(\${ge.offsetX} \${ge.offsetY}) rotate(\${Ua} \${it} \${cn}) translate(\${it} \${cn}) scale(\${fi} \${yn}) translate(\${-it} \${-cn})\${be ? \` \${be}\` : ""}\`;
    return /* @__PURE__ */ K.jsxs(
      "g",
      {
        transform: hi,
        opacity: ge.opacity,
        className: "cs-player-obj",
        role: "button",
        "aria-label": X.name,
        tabIndex: 0,
        onKeyDown: (Ge) => {
          (Ge.key === "Enter" || Ge.key === " ") && (Ge.preventDefault(), Le());
        },
        onPointerDown: (Ge) => {
          if (!Fe || Fe.locked || !Me) return;
          const ta = Ge.currentTarget.ownerSVGElement?.getScreenCTM();
          if (!ta) return;
          const sn = new DOMPoint(Ge.clientX, Ge.clientY).matrixTransform(ta.inverse()), Ai = Ge.currentTarget;
          Ai.setPointerCapture(Ge.pointerId);
          const _a = (na) => {
            const En = new DOMPoint(na.clientX, na.clientY).matrixTransform(ta.inverse());
            y.submitActivityInput(Me.id, { kind: "placePuzzlePiece", objectId: X.id, position: { x: Fe.position.x + En.x - sn.x, y: Fe.position.y + En.y - sn.y }, rotationDeg: Fe.rotationDeg }), Ai.removeEventListener("pointercancel", ii);
          }, ii = () => Ai.removeEventListener("pointerup", _a);
          Ai.addEventListener("pointerup", _a, { once: !0 }), Ai.addEventListener("pointercancel", ii, { once: !0 });
        },
        onClick: (Ge) => {
          Ge.stopPropagation(), Le();
        },
        children: [
          /* @__PURE__ */ K.jsx(KS, { filterId: di, effects: Xt }),
          /* @__PURE__ */ K.jsx(GS, { x: pt, y: Je, width: _t, height: Ye, effects: Xt }),
          /* @__PURE__ */ K.jsx("g", { filter: At ? \`url(#\${di})\` : void 0, children: X.kind === "group" ? /* @__PURE__ */ K.jsx("g", { transform: \`translate(\${pt} \${Je})\`, children: X.childIds.map((Ge) => {
            const hn = r.objects[Ge];
            return hn ? pe(hn) : null;
          }) }) : /* @__PURE__ */ K.jsx(
            HS,
            {
              doc: r,
              obj: X,
              ev: Ke ? { ...ge, overrideColor: Ke } : ge,
              transform: z,
              session: me
            }
          ) }),
          ge.highlight && /* @__PURE__ */ K.jsx(N_, { effect: ge.highlight, transform: z })
        ]
      },
      X.id
    );
  };
  return Y_(
    r,
    ke?.id,
    me.sceneTimeMs,
    me.status === "playing"
  ), /* @__PURE__ */ K.jsxs("div", { className: "cs-player", children: [
    /* @__PURE__ */ K.jsxs("div", { className: "cs-player__bar", children: [
      /* @__PURE__ */ K.jsxs("div", { className: "cs-player__controls", children: [
        /* @__PURE__ */ K.jsxs(
          "button",
          {
            type: "button",
            className: "cs-btn cs-btn--sm cs-btn--primary",
            onClick: () => {
              me.status === "paused" ? (ni.unlock(), y.resume()) : y.pause();
            },
            children: [
              me.status === "paused" ? /* @__PURE__ */ K.jsx(W_, { size: 14 }) : /* @__PURE__ */ K.jsx(P_, { size: 14 }),
              /* @__PURE__ */ K.jsx("span", { children: me.status === "paused" ? "Resume" : "Pause" })
            ]
          }
        ),
        /* @__PURE__ */ K.jsxs("button", { type: "button", className: "cs-btn cs-btn--sm", onClick: () => y.restart(), children: [
          /* @__PURE__ */ K.jsx(ey, { size: 14 }),
          /* @__PURE__ */ K.jsx("span", { children: "Restart" })
        ] }),
        /* @__PURE__ */ K.jsxs("span", { className: "cs-player__status", children: [
          ke?.name ?? "Ended",
          " · ",
          me.status
        ] })
      ] }),
      /* @__PURE__ */ K.jsxs("div", { className: "cs-player__controls", children: [
        /* @__PURE__ */ K.jsxs("span", { className: "cs-player__time tabular-nums", children: [
          "Scene ",
          (me.sceneTimeMs / 1e3).toFixed(1),
          "s / ",
          ((Be?.durationMs ?? 0) / 1e3).toFixed(1),
          "s"
        ] }),
        m && /* @__PURE__ */ K.jsxs(
          "button",
          {
            type: "button",
            className: \`cs-btn cs-btn--sm \${A ? "cs-btn--primary" : ""}\`,
            onClick: () => I((X) => !X),
            children: [
              /* @__PURE__ */ K.jsx(Z_, { size: 14 }),
              /* @__PURE__ */ K.jsx("span", { children: "Trace" })
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ K.jsxs("div", { className: "cs-player__stage-wrap", children: [
      /* @__PURE__ */ K.jsxs("svg", { className: "cs-player__svg", viewBox: \`0 0 \${ye} \${Ue}\`, children: [
        ke?.background.kind === "solid" ? /* @__PURE__ */ K.jsx("rect", { x: 0, y: 0, width: ye, height: Ue, fill: ke.background.color }) : ve ? /* @__PURE__ */ K.jsx("svg", { x: 0, y: 0, width: ye, height: Ue, viewBox: \`0 0 \${ve.artboard.width} \${ve.artboard.height}\`, preserveAspectRatio: "xMidYMid slice", children: /* @__PURE__ */ K.jsx(e0, { artwork: ve }, \`\${ve.id}:\${ve.revision}\`) }, \`\${ve.id}:\${ve.revision}\`) : /* @__PURE__ */ K.jsx("rect", { x: 0, y: 0, width: ye, height: Ue, fill: "#F8FAFC" }),
        Ie.map((X) => pe(X)),
        /* @__PURE__ */ K.jsx(D_, { states: Te, width: ye, height: Ue, included: Ie.map((X) => X.id) }),
        Me?.kind === "drawingTracing" && Re?.kind === "drawingTracing" && r.objects[Me.config.regionObjectId] && /* @__PURE__ */ K.jsx(
          z_,
          {
            activity: Me,
            run: Re,
            region: r.objects[Me.config.regionObjectId],
            submit: (X) => y.submitActivityInput(Me.id, { kind: "addStroke", stroke: X })
          },
          Re.attemptId
        )
      ] }),
      Me && Re && Re.status !== "completed" && /* @__PURE__ */ K.jsxs("div", { className: "cs-player__activity-overlay", children: [
        Me.feedbackBarrier === "manualContinue" && Re.status === "feedback" && /* @__PURE__ */ K.jsx(
          "button",
          {
            className: "cs-btn cs-btn--primary",
            disabled: me.feedbackTimeMs < (y.pendingBarrier?.requiredActionEndMs ?? 0),
            onClick: () => y.continueAfterFeedback(),
            children: "Continue"
          }
        ),
        Me.kind === "multipleChoice" && Re.kind === "multipleChoice" && /* @__PURE__ */ K.jsx("div", { className: "cs-activity-hud", children: Re.optionOrder.map((X) => {
          const ge = Me.config.options.find((Fe) => Fe.id === X);
          return ge && /* @__PURE__ */ K.jsx(
            "button",
            {
              className: "cs-btn",
              "aria-pressed": Re.selectedOptionIds.includes(X),
              onClick: () => y.submitActivityInput(Me.id, { kind: "selectOption", optionId: X }),
              children: r.objects[ge.objectId]?.name
            },
            X
          );
        }) }),
        Re.kind === "counting" && /* @__PURE__ */ K.jsxs("output", { className: "cs-activity-hud", children: [
          "Count ",
          Re.count
        ] }),
        Me.kind === "puzzle" && Re.kind === "puzzle" && Me.config.allowRotation && /* @__PURE__ */ K.jsx("div", { className: "cs-activity-hud", children: Re.placements.map((X) => /* @__PURE__ */ K.jsxs(
          "button",
          {
            className: "cs-btn",
            disabled: X.locked,
            onClick: () => y.submitActivityInput(Me.id, { ...X, kind: "placePuzzlePiece", rotationDeg: (X.rotationDeg + 15) % 360 }),
            children: [
              "Rotate ",
              r.objects[X.objectId]?.name
            ]
          },
          X.objectId
        )) }),
        Me.submission.mode === "manual" && !["fillBlanks", "voiceAnswer", "arrangeOrder"].includes(Me.kind) && /* @__PURE__ */ K.jsx("button", { className: "cs-btn cs-btn--primary", onClick: () => y.submitActivityInput(Me.id, { kind: "submit" }), children: "Check answer" }),
        Me.kind === "fillBlanks" && Re.kind === "fillBlanks" && /* @__PURE__ */ K.jsxs("div", { className: "cs-activity-hud", children: [
          Me.config.blanks.map((X) => /* @__PURE__ */ K.jsx(
            "input",
            {
              type: "text",
              className: "cs-activity-hud__input",
              placeholder: X.placeholder || "Type answer…",
              value: Re.responses[X.id] ?? "",
              onCompositionStart: () => ce(!0),
              onCompositionEnd: (ge) => {
                ce(!1), y.submitActivityInput(Me.id, {
                  kind: "setBlank",
                  blankId: X.id,
                  value: ge.target.value
                });
              },
              onChange: (ge) => y.submitActivityInput(Me.id, {
                kind: "setBlank",
                blankId: X.id,
                value: ge.target.value
              }),
              onKeyDown: (ge) => {
                ge.key === "Enter" && !he && y.submitActivityInput(Me.id, { kind: "submit" });
              }
            },
            X.id
          )),
          /* @__PURE__ */ K.jsx(
            "button",
            {
              type: "button",
              className: "cs-btn cs-btn--primary",
              onClick: () => y.submitActivityInput(Me.id, { kind: "submit" }),
              children: "Check Answer"
            }
          )
        ] }),
        Me.kind === "arrangeOrder" && Re.kind === "arrangeOrder" && /* @__PURE__ */ K.jsxs("div", { className: "cs-activity-hud", children: [
          Re.currentOrder.map((X, ge) => /* @__PURE__ */ K.jsxs(
            "button",
            {
              type: "button",
              className: "cs-btn",
              onClick: () => y.submitActivityInput(Me.id, {
                kind: "reorderItem",
                fromIndex: ge,
                toIndex: (ge + 1) % Re.currentOrder.length
              }),
              children: [
                r.objects[X]?.name ?? X,
                " ↻"
              ]
            },
            X
          )),
          /* @__PURE__ */ K.jsx(
            "button",
            {
              type: "button",
              className: "cs-btn cs-btn--primary",
              onClick: () => y.submitActivityInput(Me.id, { kind: "submit" }),
              children: "Submit Order"
            }
          )
        ] }),
        Me.kind === "dragDrop" && Re.kind === "dragDrop" && /* @__PURE__ */ K.jsxs("div", { className: "cs-activity-hud", children: [
          Me.config.draggableIds.map((X) => /* @__PURE__ */ K.jsxs(
            "button",
            {
              type: "button",
              className: \`cs-btn \${D === X ? "cs-btn--primary" : ""}\`,
              onClick: () => w(X),
              children: [
                "Pick: ",
                r.objects[X]?.name ?? X
              ]
            },
            X
          )),
          D && Me.config.targets.map((X) => /* @__PURE__ */ K.jsxs(
            "button",
            {
              type: "button",
              className: "cs-btn",
              onClick: () => {
                y.submitActivityInput(Me.id, {
                  kind: "placeDraggable",
                  draggableId: D,
                  targetId: X.objectId
                }), w(null);
              },
              children: [
                "Drop on ",
                r.objects[X.objectId]?.name ?? X.objectId
              ]
            },
            X.objectId
          ))
        ] }),
        Me.kind === "matchPairs" && Re.kind === "matchPairs" && /* @__PURE__ */ K.jsxs("div", { className: "cs-activity-hud", children: [
          Me.config.sourceIds.map((X) => /* @__PURE__ */ K.jsx(
            "button",
            {
              type: "button",
              className: \`cs-btn \${_ === X ? "cs-btn--primary" : ""}\`,
              onClick: () => C(X),
              children: r.objects[X]?.name ?? X
            },
            X
          )),
          _ && Me.config.targetIds.map((X) => /* @__PURE__ */ K.jsxs(
            "button",
            {
              type: "button",
              className: "cs-btn",
              onClick: () => {
                y.submitActivityInput(Me.id, {
                  kind: "connectPair",
                  sourceId: _,
                  targetId: X
                }), C(null);
              },
              children: [
                "→ ",
                r.objects[X]?.name ?? X
              ]
            },
            X
          ))
        ] }),
        Me.kind === "coloring" && Re.kind === "coloring" && /* @__PURE__ */ K.jsxs("div", { className: "cs-activity-hud", children: [
          Me.config.palette.map((X) => /* @__PURE__ */ K.jsx(
            "button",
            {
              type: "button",
              className: \`cs-btn \${L === X ? "cs-btn--primary" : ""}\`,
              onClick: () => re(X),
              children: X
            },
            X
          )),
          Me.config.regions.map((X) => /* @__PURE__ */ K.jsxs(
            "button",
            {
              type: "button",
              className: "cs-btn",
              onClick: () => y.submitActivityInput(Me.id, {
                kind: "colorRegion",
                regionId: X.id,
                color: L
              }),
              children: [
                "Fill ",
                X.id
              ]
            },
            X.id
          ))
        ] }),
        Me.kind === "voiceAnswer" && Re.kind === "voiceAnswer" && /* @__PURE__ */ K.jsx(
          XS,
          {
            activity: Me,
            run: Re,
            paused: me.status === "paused",
            submit: (X) => y.submitActivityInput(Me.id, X)
          },
          Re.attemptId
        ),
        Me.kind === "interactiveStory" && /* @__PURE__ */ K.jsx("div", { className: "cs-activity-hud", children: Qy(Me, r, me, me.sceneId).map((X) => /* @__PURE__ */ K.jsx(
          "button",
          {
            type: "button",
            className: "cs-btn cs-btn--primary",
            onClick: () => y.submitActivityInput(Me.id, {
              kind: "chooseStory",
              choiceId: X.id
            }),
            children: r.objects[X.objectId]?.name ?? X.id
          },
          X.id
        )) })
      ] }),
      me.status === "ended" && /* @__PURE__ */ K.jsxs("div", { className: "cs-player__ended", children: [
        /* @__PURE__ */ K.jsx("h3", { children: "Lesson Complete" }),
        /* @__PURE__ */ K.jsxs("button", { type: "button", className: "cs-btn cs-btn--primary", onClick: () => y.restart(), children: [
          /* @__PURE__ */ K.jsx(ey, { size: 15 }),
          /* @__PURE__ */ K.jsx("span", { children: "Play Again" })
        ] })
      ] })
    ] }),
    A && /* @__PURE__ */ K.jsx("div", { className: "cs-player__debug", children: /* @__PURE__ */ K.jsxs("div", { className: "cs-player__debug-cols", children: [
      /* @__PURE__ */ K.jsxs("div", { children: [
        /* @__PURE__ */ K.jsx("strong", { children: "Variables:" }),
        " ",
        Object.entries(me.variables).map(([X, ge]) => \`\${r.variables[X]?.name ?? X}=\${String(ge)}\`).join(", ") || "none"
      ] }),
      /* @__PURE__ */ K.jsxs("div", { children: [
        /* @__PURE__ */ K.jsxs("strong", { children: [
          "Events (",
          y.debugTrace.length,
          "):"
        ] }),
        " ",
        y.debugTrace.slice(-5).map((X) => X.summary).join(" → ")
      ] })
    ] }) })
  ] });
};
async function QS() {
  const r = Wb.createRoot(document.getElementById("root"));
  try {
    const a = await fetch("./lesson.json");
    if (!a.ok) throw new Error("Could not load lesson.json.");
    const s = R_(await a.json());
    if (!s.ok || !s.document) throw new Error("The lesson is invalid.");
    const u = s.document;
    document.title = u.name, document.documentElement.lang = u.settings.language, r.render(/* @__PURE__ */ K.jsx(ZS, { project: u, mode: "player" }));
  } catch (a) {
    r.render(/* @__PURE__ */ K.jsx("p", { role: "alert", children: a instanceof Error ? a.message : "Could not open lesson." }));
  }
}
QS();
`,e=`.cs-backdrop-blur-fo{pointer-events:none;overflow:hidden}.cs-backdrop-blur{inline-size:100%;block-size:100%;backdrop-filter:blur(var(--cs-bg-blur, 0px));-webkit-backdrop-filter:blur(var(--cs-bg-blur, 0px))}.cs-player{display:flex;flex-direction:column;inline-size:100%;block-size:100%;background:var(--cs-bg-workspace)}.cs-player__bar{display:flex;align-items:center;justify-content:space-between;padding:var(--cs-space-2) var(--cs-space-4);background:var(--cs-bg-panel);border-block-end:1px solid var(--cs-border)}.cs-player__controls{display:flex;align-items:center;gap:var(--cs-space-2)}.cs-player__status{font-size:var(--cs-text-control);color:var(--cs-text-secondary)}.cs-player__time{font-size:var(--cs-text-control);color:var(--cs-accent-strong)}.cs-player__stage-wrap{flex:1;position:relative;display:flex;align-items:center;justify-content:center;padding:var(--cs-space-4);background:var(--cs-bg-canvas);overflow:hidden}.cs-player__svg{max-inline-size:100%;max-block-size:100%;aspect-ratio:16/9;border:1px solid var(--cs-border-strong);border-radius:var(--cs-radius-md);box-shadow:0 12px 36px #00000080}.cs-player__activity-overlay{position:absolute;inset-block-end:var(--cs-space-5);inset-inline:0;display:flex;justify-content:center;pointer-events:none}.cs-player__ended{position:absolute;padding:var(--cs-space-5);background:var(--cs-bg-panel);border:1px solid var(--cs-border-strong);border-radius:var(--cs-radius-lg);box-shadow:var(--cs-shadow-dialog);display:flex;flex-direction:column;align-items:center;gap:var(--cs-space-3)}.cs-player__ended h3{margin:0}.cs-player__debug{padding:var(--cs-space-2) var(--cs-space-4);background:var(--cs-bg-elevated);border-block-start:1px solid var(--cs-border);font-size:var(--cs-text-meta);color:var(--cs-text-secondary)}.cs-player__debug-cols{display:flex;flex-direction:column;gap:4px}.cs-player-obj{cursor:pointer}.cs-activity-hud{pointer-events:auto;display:flex;flex-wrap:wrap;align-items:center;gap:var(--cs-space-2);padding:var(--cs-space-2) var(--cs-space-3);background:var(--cs-bg-panel);border:1px solid var(--cs-accent);border-radius:var(--cs-radius-lg);box-shadow:var(--cs-shadow-popover)}.cs-activity-hud__input{block-size:36px;padding-inline:var(--cs-space-3);background:var(--cs-bg-input);border:1px solid var(--cs-border);border-radius:var(--cs-radius-md);color:var(--cs-text);font-size:15px}.cs-player__drawing-area,.cs-player-obj{touch-action:none}.cs-player__drawing-area{cursor:crosshair}.cs-activity-hud button[aria-pressed=true]{outline:2px solid var(--cs-accent)}:root{--cs-bg-workspace: #181818;--cs-bg-canvas: #181818;--cs-bg-panel: #222222;--cs-bg-elevated: #262626;--cs-bg-input: #303030;--cs-bg-hover: #383838;--cs-bg-selected: #3A3A3A;--cs-bg-item-hover: #303030;--cs-bg-item-selected: #383838;--cs-border: #383838;--cs-border-strong: #4A4A4A;--cs-accent: #8CB4DC;--cs-accent-hover: #9EC2E6;--cs-accent-strong: #A8C8EA;--cs-on-accent: #181818;--cs-primary-btn-bg: #E8E8E8;--cs-primary-btn-hover: #F5F5F5;--cs-primary-btn-text: #181818;--cs-text: #E8E8E8;--cs-text-secondary: #969696;--cs-text-muted: #707070;--cs-focus: #8CB4DC;--cs-success: #56B89D;--cs-warning: #E5B65D;--cs-danger: #E57373;--cs-info: #8CB4DC;--cs-clip-visual: #3A3A3A;--cs-clip-interactive: #4A4030;--cs-clip-audio: #2E4641;--cs-clip-label: #E8E8E8;--cs-playhead: #8CB4DC;--cs-canvas-dot: rgba(255, 255, 255, .08);--cs-backdrop: rgba(16, 16, 16, .72);color-scheme:dark}:root{--cs-space-1: 4px;--cs-space-2: 8px;--cs-space-3: 12px;--cs-space-4: 16px;--cs-space-5: 24px;--cs-space-6: 32px;--cs-radius-sm: 4px;--cs-radius-md: 6px;--cs-radius-lg: 8px;--cs-shadow-popover: 0 8px 24px rgba(0, 0, 0, .45);--cs-shadow-dialog: 0 16px 40px rgba(0, 0, 0, .55);--cs-transition-fast: .12s cubic-bezier(.2, 0, 0, 1);--cs-transition-panel: .18s cubic-bezier(.2, 0, 0, 1)}:root{--cs-font-sans: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans Tamil", "Kohinoor Tamil", system-ui, sans-serif;--cs-font-mono: ui-monospace, "SFMono-Regular", Menlo, Monaco, Consolas, monospace;--cs-text-project-title: 15px;--cs-text-panel-heading: 14px;--cs-text-section-heading: 13px;--cs-text-label: 13px;--cs-text-control: 12px;--cs-text-meta: 11px;--cs-text-dialog-title: 18px}:root{--cs-topbar-height: 52px;--cs-rail-width: 52px;--cs-design-rail-width: 48px;--cs-toolbar-height: 40px;--cs-panel-width: 320px;--cs-panel-min-width: 280px;--cs-panel-max-width: 420px;--cs-timeline-height: 260px;--cs-track-height: 36px;--cs-control-height: 32px;--cs-control-height-sm: 28px;--cs-control-height-lg: 36px}*,*:before,*:after{box-sizing:border-box}html,body,#root{margin:0;padding:0;inline-size:100%;block-size:100%;background-color:var(--cs-bg-workspace);color:var(--cs-text);font-family:var(--cs-font-sans);font-size:var(--cs-text-label);line-height:1.4;-webkit-font-smoothing:antialiased;overflow:hidden}button,input,select,textarea{font-family:inherit;color:inherit}button{cursor:pointer}.tabular-nums{font-variant-numeric:tabular-nums}@media(prefers-reduced-motion:reduce){:root{--cs-transition-fast: 0ms;--cs-transition-panel: 0ms}}:focus-visible{outline:2px solid var(--cs-focus);outline-offset:2px}.cs-bottom-area:focus,.cs-bottom-area:focus-visible,.cs-timeline:focus,.cs-timeline:focus-visible,.cs-left-panel:focus,.cs-left-panel:focus-visible,.cs-panel-content:focus,.cs-panel-content:focus-visible,.property-panel:focus,.property-panel:focus-visible,.cs-canvas-area:focus,.cs-canvas-area:focus-visible,.cs-canvas-stage:focus,.cs-canvas-stage:focus-visible,.cs-motion-row-header:focus,.cs-motion-row-header:focus-visible,.cs-motion-lane:focus,.cs-motion-lane:focus-visible{outline:none}.cs-sr-only{position:absolute;inline-size:1px;block-size:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}.cs-btn{display:inline-flex;align-items:center;justify-content:center;gap:var(--cs-space-1);block-size:var(--cs-control-height);padding-inline:var(--cs-space-3);border-radius:var(--cs-radius-md);border:1px solid var(--cs-border);background:var(--cs-bg-elevated);color:var(--cs-text);font-size:var(--cs-text-control);font-weight:500;white-space:nowrap}.cs-btn:hover:not(:disabled){background:var(--cs-bg-hover)}.cs-btn:disabled{opacity:.45;cursor:not-allowed}.cs-btn--sm{block-size:var(--cs-control-height-sm);padding-inline:var(--cs-space-2)}.cs-btn--primary{background:var(--cs-primary-btn-bg);border-color:var(--cs-primary-btn-bg);color:var(--cs-primary-btn-text);font-weight:600}.cs-btn--primary:hover:not(:disabled){background:var(--cs-primary-btn-hover);border-color:var(--cs-primary-btn-hover)}.cs-btn--danger{border-color:var(--cs-danger);color:var(--cs-danger)}.cs-tool-btn{display:inline-flex;align-items:center;justify-content:center;inline-size:28px;block-size:28px;border:1px solid transparent;border-radius:var(--cs-radius-sm);background:transparent;color:var(--cs-text-secondary)}.cs-tool-btn:hover{background:var(--cs-bg-hover);color:var(--cs-text)}.cs-tool-btn--active{background:var(--cs-bg-selected);border-color:var(--cs-border-strong);color:var(--cs-text)}.cs-tool-btn--danger:hover{color:var(--cs-danger)}.cs-route-loading{display:grid;place-items:center;min-height:48px;color:var(--cs-text-secondary)}.cs-modal-backdrop{position:fixed;inset:0;z-index:1000;display:flex;align-items:center;justify-content:center;background:var(--cs-backdrop);padding:var(--cs-space-4)}.cs-modal{display:flex;flex-direction:column;max-block-size:90vh;background:var(--cs-bg-panel);border:1px solid var(--cs-border-strong);border-radius:var(--cs-radius-lg);box-shadow:var(--cs-shadow-dialog);overflow:hidden}.cs-modal--sm{inline-size:min(420px,100%)}.cs-modal--md{inline-size:min(640px,100%)}.cs-modal--lg{inline-size:min(960px,100%)}.cs-modal--xl{inline-size:min(1200px,100%);block-size:min(820px,90vh)}.cs-modal__header{display:flex;align-items:center;justify-content:space-between;padding:var(--cs-space-3) var(--cs-space-4);border-block-end:1px solid var(--cs-border)}.cs-modal__title{margin:0;font-size:var(--cs-text-dialog-title);font-weight:600;color:var(--cs-text)}.cs-modal__close{display:inline-flex;align-items:center;justify-content:center;inline-size:28px;block-size:28px;border:none;border-radius:var(--cs-radius-sm);background:transparent;color:var(--cs-text-secondary)}.cs-modal__close:hover{background:var(--cs-bg-hover);color:var(--cs-text)}.cs-modal__body{flex:1;overflow:auto;padding:var(--cs-space-4)}.cs-modal__footer{display:flex;align-items:center;justify-content:flex-end;gap:var(--cs-space-2);padding:var(--cs-space-3) var(--cs-space-4);border-block-start:1px solid var(--cs-border)}
`;export{n as javascript,e as stylesheet};
