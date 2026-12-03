const n=`var Ib = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function Rg(r) {
  return r && r.__esModule && Object.prototype.hasOwnProperty.call(r, "default") ? r.default : r;
}
var Ch = { exports: {} }, ho = {};
var ky;
function jb() {
  if (ky) return ho;
  ky = 1;
  var r = /* @__PURE__ */ Symbol.for("react.transitional.element"), i = /* @__PURE__ */ Symbol.for("react.fragment");
  function l(u, d, m) {
    var y = null;
    if (m !== void 0 && (y = "" + m), d.key !== void 0 && (y = "" + d.key), "key" in d) {
      m = {};
      for (var b in d)
        b !== "key" && (m[b] = d[b]);
    } else m = d;
    return d = m.ref, {
      $$typeof: r,
      type: u,
      key: y,
      ref: d !== void 0 ? d : null,
      props: m
    };
  }
  return ho.Fragment = i, ho.jsx = l, ho.jsxs = l, ho;
}
var Oy;
function Bb() {
  return Oy || (Oy = 1, Ch.exports = jb()), Ch.exports;
}
var G = Bb(), Rh = { exports: {} }, mo = {}, Nh = { exports: {} }, Dh = {};
var wy;
function Ub() {
  return wy || (wy = 1, (function(r) {
    function i(pe, Oe) {
      var V = pe.length;
      pe.push(Oe);
      e: for (; 0 < V; ) {
        var Se = V - 1 >>> 1, Ze = pe[Se];
        if (0 < d(Ze, Oe))
          pe[Se] = Oe, pe[V] = Ze, V = Se;
        else break e;
      }
    }
    function l(pe) {
      return pe.length === 0 ? null : pe[0];
    }
    function u(pe) {
      if (pe.length === 0) return null;
      var Oe = pe[0], V = pe.pop();
      if (V !== Oe) {
        pe[0] = V;
        e: for (var Se = 0, Ze = pe.length, Bt = Ze >>> 1; Se < Bt; ) {
          var Pt = 2 * (Se + 1) - 1, Ft = pe[Pt], j = Pt + 1, de = pe[j];
          if (0 > d(Ft, V))
            j < Ze && 0 > d(de, Ft) ? (pe[Se] = de, pe[j] = V, Se = j) : (pe[Se] = Ft, pe[Pt] = V, Se = Pt);
          else if (j < Ze && 0 > d(de, V))
            pe[Se] = de, pe[j] = V, Se = j;
          else break e;
        }
      }
      return Oe;
    }
    function d(pe, Oe) {
      var V = pe.sortIndex - Oe.sortIndex;
      return V !== 0 ? V : pe.id - Oe.id;
    }
    if (r.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var m = performance;
      r.unstable_now = function() {
        return m.now();
      };
    } else {
      var y = Date, b = y.now();
      r.unstable_now = function() {
        return y.now() - b;
      };
    }
    var x = [], M = [], R = 1, S = null, C = 3, D = !1, w = !1, K = !1, ce = !1, he = typeof setTimeout == "function" ? setTimeout : null, oe = typeof clearTimeout == "function" ? clearTimeout : null, J = typeof setImmediate < "u" ? setImmediate : null;
    function we(pe) {
      for (var Oe = l(M); Oe !== null; ) {
        if (Oe.callback === null) u(M);
        else if (Oe.startTime <= pe)
          u(M), Oe.sortIndex = Oe.expirationTime, i(x, Oe);
        else break;
        Oe = l(M);
      }
    }
    function qe(pe) {
      if (K = !1, we(pe), !w)
        if (l(x) !== null)
          w = !0, ze || (ze = !0, ct());
        else {
          var Oe = l(M);
          Oe !== null && Ye(qe, Oe.startTime - pe);
        }
    }
    var ze = !1, Ae = -1, _e = 5, Ge = -1;
    function me() {
      return ce ? !0 : !(r.unstable_now() - Ge < _e);
    }
    function Qe() {
      if (ce = !1, ze) {
        var pe = r.unstable_now();
        Ge = pe;
        var Oe = !0;
        try {
          e: {
            w = !1, K && (K = !1, oe(Ae), Ae = -1), D = !0;
            var V = C;
            try {
              t: {
                for (we(pe), S = l(x); S !== null && !(S.expirationTime > pe && me()); ) {
                  var Se = S.callback;
                  if (typeof Se == "function") {
                    S.callback = null, C = S.priorityLevel;
                    var Ze = Se(
                      S.expirationTime <= pe
                    );
                    if (pe = r.unstable_now(), typeof Ze == "function") {
                      S.callback = Ze, we(pe), Oe = !0;
                      break t;
                    }
                    S === l(x) && u(x), we(pe);
                  } else u(x);
                  S = l(x);
                }
                if (S !== null) Oe = !0;
                else {
                  var Bt = l(M);
                  Bt !== null && Ye(
                    qe,
                    Bt.startTime - pe
                  ), Oe = !1;
                }
              }
              break e;
            } finally {
              S = null, C = V, D = !1;
            }
            Oe = void 0;
          }
        } finally {
          Oe ? ct() : ze = !1;
        }
      }
    }
    var ct;
    if (typeof J == "function")
      ct = function() {
        J(Qe);
      };
    else if (typeof MessageChannel < "u") {
      var gt = new MessageChannel(), xt = gt.port2;
      gt.port1.onmessage = Qe, ct = function() {
        xt.postMessage(null);
      };
    } else
      ct = function() {
        he(Qe, 0);
      };
    function Ye(pe, Oe) {
      Ae = he(function() {
        pe(r.unstable_now());
      }, Oe);
    }
    r.unstable_IdlePriority = 5, r.unstable_ImmediatePriority = 1, r.unstable_LowPriority = 4, r.unstable_NormalPriority = 3, r.unstable_Profiling = null, r.unstable_UserBlockingPriority = 2, r.unstable_cancelCallback = function(pe) {
      pe.callback = null;
    }, r.unstable_forceFrameRate = function(pe) {
      0 > pe || 125 < pe ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : _e = 0 < pe ? Math.floor(1e3 / pe) : 5;
    }, r.unstable_getCurrentPriorityLevel = function() {
      return C;
    }, r.unstable_next = function(pe) {
      switch (C) {
        case 1:
        case 2:
        case 3:
          var Oe = 3;
          break;
        default:
          Oe = C;
      }
      var V = C;
      C = Oe;
      try {
        return pe();
      } finally {
        C = V;
      }
    }, r.unstable_requestPaint = function() {
      ce = !0;
    }, r.unstable_runWithPriority = function(pe, Oe) {
      switch (pe) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          pe = 3;
      }
      var V = C;
      C = pe;
      try {
        return Oe();
      } finally {
        C = V;
      }
    }, r.unstable_scheduleCallback = function(pe, Oe, V) {
      var Se = r.unstable_now();
      switch (typeof V == "object" && V !== null ? (V = V.delay, V = typeof V == "number" && 0 < V ? Se + V : Se) : V = Se, pe) {
        case 1:
          var Ze = -1;
          break;
        case 2:
          Ze = 250;
          break;
        case 5:
          Ze = 1073741823;
          break;
        case 4:
          Ze = 1e4;
          break;
        default:
          Ze = 5e3;
      }
      return Ze = V + Ze, pe = {
        id: R++,
        callback: Oe,
        priorityLevel: pe,
        startTime: V,
        expirationTime: Ze,
        sortIndex: -1
      }, V > Se ? (pe.sortIndex = V, i(M, pe), l(x) === null && pe === l(M) && (K ? (oe(Ae), Ae = -1) : K = !0, Ye(qe, V - Se))) : (pe.sortIndex = Ze, i(x, pe), w || D || (w = !0, ze || (ze = !0, ct()))), pe;
    }, r.unstable_shouldYield = me, r.unstable_wrapCallback = function(pe) {
      var Oe = C;
      return function() {
        var V = C;
        C = Oe;
        try {
          return pe.apply(this, arguments);
        } finally {
          C = V;
        }
      };
    };
  })(Dh)), Dh;
}
var Cy;
function Lb() {
  return Cy || (Cy = 1, Nh.exports = Ub()), Nh.exports;
}
var zh = { exports: {} }, ot = {};
var Ry;
function Hb() {
  if (Ry) return ot;
  Ry = 1;
  var r = /* @__PURE__ */ Symbol.for("react.transitional.element"), i = /* @__PURE__ */ Symbol.for("react.portal"), l = /* @__PURE__ */ Symbol.for("react.fragment"), u = /* @__PURE__ */ Symbol.for("react.strict_mode"), d = /* @__PURE__ */ Symbol.for("react.profiler"), m = /* @__PURE__ */ Symbol.for("react.consumer"), y = /* @__PURE__ */ Symbol.for("react.context"), b = /* @__PURE__ */ Symbol.for("react.forward_ref"), x = /* @__PURE__ */ Symbol.for("react.suspense"), M = /* @__PURE__ */ Symbol.for("react.memo"), R = /* @__PURE__ */ Symbol.for("react.lazy"), S = /* @__PURE__ */ Symbol.for("react.activity"), C = /* @__PURE__ */ Symbol.for("react.view_transition"), D = Symbol.iterator;
  function w(j) {
    return j === null || typeof j != "object" ? null : (j = D && j[D] || j["@@iterator"], typeof j == "function" ? j : null);
  }
  var K = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, ce = Object.assign, he = {};
  function oe(j, de, He) {
    this.props = j, this.context = de, this.refs = he, this.updater = He || K;
  }
  oe.prototype.isReactComponent = {}, oe.prototype.setState = function(j, de) {
    if (typeof j != "object" && typeof j != "function" && j != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, j, de, "setState");
  }, oe.prototype.forceUpdate = function(j) {
    this.updater.enqueueForceUpdate(this, j, "forceUpdate");
  };
  function J() {
  }
  J.prototype = oe.prototype;
  function we(j, de, He) {
    this.props = j, this.context = de, this.refs = he, this.updater = He || K;
  }
  var qe = we.prototype = new J();
  qe.constructor = we, ce(qe, oe.prototype), qe.isPureReactComponent = !0;
  var ze = Array.isArray;
  function Ae() {
  }
  var _e = { H: null, A: null, T: null, S: null }, Ge = Object.prototype.hasOwnProperty;
  function me(j, de, He) {
    var Ie = He.ref;
    return {
      $$typeof: r,
      type: j,
      key: de,
      ref: Ie !== void 0 ? Ie : null,
      props: He
    };
  }
  function Qe(j, de) {
    return me(j.type, de, j.props);
  }
  function ct(j) {
    return typeof j == "object" && j !== null && j.$$typeof === r;
  }
  function gt(j) {
    var de = { "=": "=0", ":": "=2" };
    return "$" + j.replace(/[=:]/g, function(He) {
      return de[He];
    });
  }
  var xt = /\\/+/g;
  function Ye(j, de) {
    return typeof j == "object" && j !== null && j.key != null ? gt("" + j.key) : de.toString(36);
  }
  function pe(j) {
    switch (j.status) {
      case "fulfilled":
        return j.value;
      case "rejected":
        throw j.reason;
      default:
        switch (typeof j.status == "string" ? j.then(Ae, Ae) : (j.status = "pending", j.then(
          function(de) {
            j.status === "pending" && (j.status = "fulfilled", j.value = de);
          },
          function(de) {
            j.status === "pending" && (j.status = "rejected", j.reason = de);
          }
        )), j.status) {
          case "fulfilled":
            return j.value;
          case "rejected":
            throw j.reason;
        }
    }
    throw j;
  }
  function Oe(j, de, He, Ie, mt) {
    var Fe = typeof j;
    (Fe === "undefined" || Fe === "boolean") && (j = null);
    var _t = !1;
    if (j === null) _t = !0;
    else
      switch (Fe) {
        case "bigint":
        case "string":
        case "number":
          _t = !0;
          break;
        case "object":
          switch (j.$$typeof) {
            case r:
            case i:
              _t = !0;
              break;
            case R:
              return _t = j._init, Oe(
                _t(j._payload),
                de,
                He,
                Ie,
                mt
              );
          }
      }
    if (_t)
      return mt = mt(j), _t = Ie === "" ? "." + Ye(j, 0) : Ie, ze(mt) ? (He = "", _t != null && (He = _t.replace(xt, "$&/") + "/"), Oe(mt, de, He, "", function(En) {
        return En;
      })) : mt != null && (ct(mt) && (mt = Qe(
        mt,
        He + (mt.key == null || j && j.key === mt.key ? "" : ("" + mt.key).replace(
          xt,
          "$&/"
        ) + "/") + _t
      )), de.push(mt)), 1;
    _t = 0;
    var je = Ie === "" ? "." : Ie + ":";
    if (ze(j))
      for (var tt = 0; tt < j.length; tt++)
        Ie = j[tt], Fe = je + Ye(Ie, tt), _t += Oe(
          Ie,
          de,
          He,
          Fe,
          mt
        );
    else if (tt = w(j), typeof tt == "function")
      for (j = tt.call(j), tt = 0; !(Ie = j.next()).done; )
        Ie = Ie.value, Fe = je + Ye(Ie, tt++), _t += Oe(
          Ie,
          de,
          He,
          Fe,
          mt
        );
    else if (Fe === "object") {
      if (typeof j.then == "function")
        return Oe(
          pe(j),
          de,
          He,
          Ie,
          mt
        );
      throw de = String(j), Error(
        "Objects are not valid as a React child (found: " + (de === "[object Object]" ? "object with keys {" + Object.keys(j).join(", ") + "}" : de) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return _t;
  }
  function V(j, de, He) {
    if (j == null) return j;
    var Ie = [], mt = 0;
    return Oe(j, Ie, "", "", function(Fe) {
      return de.call(He, Fe, mt++);
    }), Ie;
  }
  function Se(j) {
    if (j._status === -1) {
      var de = j._result, He = de();
      He.then(
        function(Ie) {
          (j._status === 0 || j._status === -1) && (j._status = 1, j._result = Ie, He.status === void 0 && (He.status = "fulfilled", He.value = Ie));
        },
        function(Ie) {
          (j._status === 0 || j._status === -1) && (j._status = 2, j._result = Ie, He.status === void 0 && (He.status = "rejected", He.reason = Ie));
        }
      ), j._status === -1 && (j._status = 0, j._result = He);
    }
    if (j._status === 1) return j._result.default;
    throw j._result;
  }
  var Ze = typeof reportError == "function" ? reportError : function(j) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var de = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof j == "object" && j !== null && typeof j.message == "string" ? String(j.message) : String(j),
        error: j
      });
      if (!window.dispatchEvent(de)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", j);
      return;
    }
    console.error(j);
  };
  function Bt(j) {
    var de = _e.T, He = {};
    He.types = de !== null ? de.types : null, _e.T = He;
    try {
      var Ie = j(), mt = _e.S;
      mt !== null && mt(He, Ie), typeof Ie == "object" && Ie !== null && typeof Ie.then == "function" && Ie.then(Ae, Ze);
    } catch (Fe) {
      Ze(Fe);
    } finally {
      de !== null && He.types !== null && (de.types = He.types), _e.T = de;
    }
  }
  function Pt(j) {
    var de = _e.T;
    if (de !== null) {
      var He = de.types;
      He === null ? de.types = [j] : He.indexOf(j) === -1 && He.push(j);
    } else Bt(Pt.bind(null, j));
  }
  var Ft = {
    map: V,
    forEach: function(j, de, He) {
      V(
        j,
        function() {
          de.apply(this, arguments);
        },
        He
      );
    },
    count: function(j) {
      var de = 0;
      return V(j, function() {
        de++;
      }), de;
    },
    toArray: function(j) {
      return V(j, function(de) {
        return de;
      }) || [];
    },
    only: function(j) {
      if (!ct(j))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return j;
    }
  };
  return ot.Activity = S, ot.Children = Ft, ot.Component = oe, ot.Fragment = l, ot.Profiler = d, ot.PureComponent = we, ot.StrictMode = u, ot.Suspense = x, ot.ViewTransition = C, ot.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = _e, ot.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(j) {
      return _e.H.useMemoCache(j);
    }
  }, ot.addTransitionType = Pt, ot.cache = function(j) {
    return function() {
      return j.apply(null, arguments);
    };
  }, ot.cacheSignal = function() {
    return null;
  }, ot.cloneElement = function(j, de, He) {
    if (j == null)
      throw Error(
        "The argument must be a React element, but you passed " + j + "."
      );
    var Ie = ce({}, j.props), mt = j.key;
    if (de != null)
      for (Fe in de.key !== void 0 && (mt = "" + de.key), de)
        !Ge.call(de, Fe) || Fe === "key" || Fe === "__self" || Fe === "__source" || Fe === "ref" && de.ref === void 0 || (Ie[Fe] = de[Fe]);
    var Fe = arguments.length - 2;
    if (Fe === 1) Ie.children = He;
    else if (1 < Fe) {
      for (var _t = Array(Fe), je = 0; je < Fe; je++)
        _t[je] = arguments[je + 2];
      Ie.children = _t;
    }
    return me(j.type, mt, Ie);
  }, ot.createContext = function(j) {
    return j = {
      $$typeof: y,
      _currentValue: j,
      _currentValue2: j,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, j.Provider = j, j.Consumer = {
      $$typeof: m,
      _context: j
    }, j;
  }, ot.createElement = function(j, de, He) {
    var Ie, mt = {}, Fe = null;
    if (de != null)
      for (Ie in de.key !== void 0 && (Fe = "" + de.key), de)
        Ge.call(de, Ie) && Ie !== "key" && Ie !== "__self" && Ie !== "__source" && (mt[Ie] = de[Ie]);
    var _t = arguments.length - 2;
    if (_t === 1) mt.children = He;
    else if (1 < _t) {
      for (var je = Array(_t), tt = 0; tt < _t; tt++)
        je[tt] = arguments[tt + 2];
      mt.children = je;
    }
    if (j && j.defaultProps)
      for (Ie in _t = j.defaultProps, _t)
        mt[Ie] === void 0 && (mt[Ie] = _t[Ie]);
    return me(j, Fe, mt);
  }, ot.createRef = function() {
    return { current: null };
  }, ot.forwardRef = function(j) {
    return { $$typeof: b, render: j };
  }, ot.isValidElement = ct, ot.lazy = function(j) {
    return {
      $$typeof: R,
      _payload: { _status: -1, _result: j },
      _init: Se
    };
  }, ot.memo = function(j, de) {
    return {
      $$typeof: M,
      type: j,
      compare: de === void 0 ? null : de
    };
  }, ot.startTransition = Bt, ot.unstable_useCacheRefresh = function() {
    return _e.H.useCacheRefresh();
  }, ot.use = function(j) {
    return _e.H.use(j);
  }, ot.useActionState = function(j, de, He) {
    return _e.H.useActionState(j, de, He);
  }, ot.useCallback = function(j, de) {
    return _e.H.useCallback(j, de);
  }, ot.useContext = function(j) {
    return _e.H.useContext(j);
  }, ot.useDebugValue = function() {
  }, ot.useDeferredValue = function(j, de) {
    return _e.H.useDeferredValue(j, de);
  }, ot.useEffect = function(j, de) {
    return _e.H.useEffect(j, de);
  }, ot.useEffectEvent = function(j) {
    return _e.H.useEffectEvent(j);
  }, ot.useId = function() {
    return _e.H.useId();
  }, ot.useImperativeHandle = function(j, de, He) {
    return _e.H.useImperativeHandle(j, de, He);
  }, ot.useInsertionEffect = function(j, de) {
    return _e.H.useInsertionEffect(j, de);
  }, ot.useLayoutEffect = function(j, de) {
    return _e.H.useLayoutEffect(j, de);
  }, ot.useMemo = function(j, de) {
    return _e.H.useMemo(j, de);
  }, ot.useOptimistic = function(j, de) {
    return _e.H.useOptimistic(j, de);
  }, ot.useReducer = function(j, de, He) {
    return _e.H.useReducer(j, de, He);
  }, ot.useRef = function(j) {
    return _e.H.useRef(j);
  }, ot.useState = function(j) {
    return _e.H.useState(j);
  }, ot.useSyncExternalStore = function(j, de, He) {
    return _e.H.useSyncExternalStore(
      j,
      de,
      He
    );
  }, ot.useTransition = function() {
    return _e.H.useTransition();
  }, ot.version = "19.3.1", ot;
}
var Ny;
function cm() {
  return Ny || (Ny = 1, zh.exports = Hb()), zh.exports;
}
var Ih = { exports: {} }, ta = {};
var Dy;
function qb() {
  if (Dy) return ta;
  Dy = 1;
  var r = cm();
  function i(R) {
    var S = "https://react.dev/errors/" + R;
    if (1 < arguments.length) {
      S += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var C = 2; C < arguments.length; C++)
        S += "&args[]=" + encodeURIComponent(arguments[C]);
    }
    return "Minified React error #" + R + "; visit " + S + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function l() {
  }
  var u = {
    d: {
      f: l,
      r: function() {
        throw Error(i(522));
      },
      D: l,
      C: l,
      L: l,
      m: l,
      X: l,
      S: l,
      M: l
    },
    p: 0,
    findDOMNode: null
  }, d = /* @__PURE__ */ Symbol.for("react.portal"), m = /* @__PURE__ */ Symbol.for("react.recoverable"), y = /* @__PURE__ */ Symbol.for("react.optimistic_key");
  function b(R, S, C) {
    var D = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: d,
      key: D == null ? null : D === y ? y : "" + D,
      children: R,
      containerInfo: S,
      implementation: C
    };
  }
  var x = r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function M(R, S) {
    if (R === "font") return "";
    if (typeof S == "string")
      return S === "use-credentials" ? S : "";
  }
  return ta.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = u, ta.browser = function(R) {
    return { $$typeof: m, _reason: R };
  }, ta.createPortal = function(R, S) {
    var C = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!S || S.nodeType !== 1 && S.nodeType !== 9 && S.nodeType !== 11)
      throw Error(i(299));
    return b(R, S, null, C);
  }, ta.flushSync = function(R) {
    var S = x.T, C = u.p;
    try {
      if (x.T = null, u.p = 2, R) return R();
    } finally {
      x.T = S, u.p = C, u.d.f();
    }
  }, ta.preconnect = function(R, S) {
    typeof R == "string" && (S ? (S = S.crossOrigin, S = typeof S == "string" ? S === "use-credentials" ? S : "" : void 0) : S = null, u.d.C(R, S));
  }, ta.prefetchDNS = function(R) {
    typeof R == "string" && u.d.D(R);
  }, ta.preinit = function(R, S) {
    if (typeof R == "string" && S && typeof S.as == "string") {
      var C = S.as, D = M(C, S.crossOrigin), w = typeof S.integrity == "string" ? S.integrity : void 0, K = typeof S.fetchPriority == "string" ? S.fetchPriority : void 0;
      C === "style" ? u.d.S(
        R,
        typeof S.precedence == "string" ? S.precedence : void 0,
        {
          crossOrigin: D,
          integrity: w,
          fetchPriority: K
        }
      ) : C === "script" && u.d.X(R, {
        crossOrigin: D,
        integrity: w,
        fetchPriority: K,
        nonce: typeof S.nonce == "string" ? S.nonce : void 0
      });
    }
  }, ta.preinitModule = function(R, S) {
    if (typeof R == "string")
      if (typeof S == "object" && S !== null) {
        if (S.as == null || S.as === "script") {
          var C = M(
            S.as,
            S.crossOrigin
          );
          u.d.M(R, {
            crossOrigin: C,
            integrity: typeof S.integrity == "string" ? S.integrity : void 0,
            nonce: typeof S.nonce == "string" ? S.nonce : void 0,
            fetchPriority: typeof S.fetchPriority == "string" ? S.fetchPriority : void 0
          });
        }
      } else S == null && u.d.M(R);
  }, ta.preload = function(R, S) {
    if (typeof R == "string" && typeof S == "object" && S !== null && typeof S.as == "string") {
      var C = S.as, D = M(C, S.crossOrigin);
      u.d.L(R, C, {
        crossOrigin: D,
        integrity: typeof S.integrity == "string" ? S.integrity : void 0,
        nonce: typeof S.nonce == "string" ? S.nonce : void 0,
        type: typeof S.type == "string" ? S.type : void 0,
        fetchPriority: typeof S.fetchPriority == "string" ? S.fetchPriority : void 0,
        referrerPolicy: typeof S.referrerPolicy == "string" ? S.referrerPolicy : void 0,
        imageSrcSet: typeof S.imageSrcSet == "string" ? S.imageSrcSet : void 0,
        imageSizes: typeof S.imageSizes == "string" ? S.imageSizes : void 0,
        media: typeof S.media == "string" ? S.media : void 0
      });
    }
  }, ta.preloadModule = function(R, S) {
    if (typeof R == "string")
      if (S) {
        var C = M(S.as, S.crossOrigin);
        u.d.m(R, {
          as: typeof S.as == "string" && S.as !== "script" ? S.as : void 0,
          crossOrigin: C,
          integrity: typeof S.integrity == "string" ? S.integrity : void 0,
          nonce: typeof S.nonce == "string" ? S.nonce : void 0,
          fetchPriority: typeof S.fetchPriority == "string" ? S.fetchPriority : void 0
        });
      } else u.d.m(R);
  }, ta.requestFormReset = function(R) {
    u.d.r(R);
  }, ta.unstable_batchedUpdates = function(R, S) {
    return R(S);
  }, ta.useFormState = function(R, S, C) {
    return x.H.useFormState(R, S, C);
  }, ta.useFormStatus = function() {
    return x.H.useHostTransitionStatus();
  }, ta.version = "19.3.1", ta;
}
var zy;
function Yb() {
  if (zy) return Ih.exports;
  zy = 1;
  function r() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r);
      } catch (i) {
        console.error(i);
      }
  }
  return r(), Ih.exports = qb(), Ih.exports;
}
var Iy;
function Vb() {
  if (Iy) return mo;
  Iy = 1;
  var r = Lb(), i = cm(), l = Yb();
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
  function y(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function b(e) {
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
  function M(e) {
    var t = e.alternate;
    if (!t) {
      if (t = m(e), t === null) throw Error(u(188));
      return t !== e ? null : e;
    }
    for (var n = e, a = t; ; ) {
      var s = n.return;
      if (s === null) break;
      var o = s.alternate;
      if (o === null) {
        if (a = s.return, a !== null) {
          n = a;
          continue;
        }
        break;
      }
      if (s.child === o.child) {
        for (o = s.child; o; ) {
          if (o === n) return x(s), e;
          if (o === a) return x(s), t;
          o = o.sibling;
        }
        throw Error(u(188));
      }
      if (n.return !== a.return) n = s, a = o;
      else {
        for (var v = !1, T = s.child; T; ) {
          if (T === n) {
            v = !0, n = s, a = o;
            break;
          }
          if (T === a) {
            v = !0, a = s, n = o;
            break;
          }
          T = T.sibling;
        }
        if (!v) {
          for (T = o.child; T; ) {
            if (T === n) {
              v = !0, n = o, a = s;
              break;
            }
            if (T === a) {
              v = !0, a = o, n = s;
              break;
            }
            T = T.sibling;
          }
          if (!v) throw Error(u(189));
        }
      }
      if (n.alternate !== a) throw Error(u(190));
    }
    if (n.tag !== 3) throw Error(u(188));
    return n.stateNode.current === n ? e : t;
  }
  function R(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null; ) {
      if (t = R(e), t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  function S(e, t, n, a, s, o) {
    for (; e !== null; ) {
      if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && n(e, a, s, o) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && S(
        e.child,
        t,
        n,
        a,
        s,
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
    return n === null || K(
      t,
      e,
      n.child,
      { foundSelf: !1 }
    ), t;
  }
  function K(e, t, n, a) {
    for (; n !== null; ) {
      if (n === t) a.foundSelf = !0;
      else if (n.tag === 5 || n.tag === 27 || n.tag === 6) {
        if (a.foundSelf) return e[1] = n, !0;
        e[0] = n;
      } else if ((n.tag !== 22 || n.memoizedState === null) && K(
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
  function ce(e) {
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
  var he = null, oe = null;
  function J(e, t, n) {
    return e === n ? !0 : e === t ? (he = e, !0) : !1;
  }
  function we(e, t, n) {
    return e === n ? (oe = e, !1) : e === t ? (oe !== null && (he = e), !0) : !1;
  }
  function qe(e) {
    if (e === null) return null;
    do
      e = e === null ? null : e.return;
    while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
    return e || null;
  }
  function ze(e, t, n) {
    for (var a = 0, s = e; s; s = n(s)) a++;
    s = 0;
    for (var o = t; o; o = n(o)) s++;
    for (; 0 < a - s; ) e = n(e), a--;
    for (; 0 < s - a; ) t = n(t), s--;
    for (; a--; ) {
      if (e === t || t !== null && e === t.alternate)
        return e;
      e = n(e), t = n(t);
    }
    return null;
  }
  var Ae = Object.assign, _e = /* @__PURE__ */ Symbol.for("react.element"), Ge = /* @__PURE__ */ Symbol.for("react.transitional.element"), me = /* @__PURE__ */ Symbol.for("react.portal"), Qe = /* @__PURE__ */ Symbol.for("react.fragment"), ct = /* @__PURE__ */ Symbol.for("react.strict_mode"), gt = /* @__PURE__ */ Symbol.for("react.profiler"), xt = /* @__PURE__ */ Symbol.for("react.consumer"), Ye = /* @__PURE__ */ Symbol.for("react.context"), pe = /* @__PURE__ */ Symbol.for("react.forward_ref"), Oe = /* @__PURE__ */ Symbol.for("react.suspense"), V = /* @__PURE__ */ Symbol.for("react.suspense_list"), Se = /* @__PURE__ */ Symbol.for("react.memo"), Ze = /* @__PURE__ */ Symbol.for("react.lazy"), Bt = /* @__PURE__ */ Symbol.for("react.activity"), Pt = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), Ft = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), j = /* @__PURE__ */ Symbol.for("react.view_transition"), de = /* @__PURE__ */ Symbol.for("react.recoverable"), He = Symbol.iterator;
  function Ie(e) {
    return e === null || typeof e != "object" ? null : (e = He && e[He] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var mt = /* @__PURE__ */ Symbol.for("react.client.reference");
  function Fe(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === mt ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case Qe:
        return "Fragment";
      case gt:
        return "Profiler";
      case ct:
        return "StrictMode";
      case Oe:
        return "Suspense";
      case V:
        return "SuspenseList";
      case Bt:
        return "Activity";
      case j:
        return "ViewTransition";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case me:
          return "Portal";
        case Ye:
          return e.displayName || "Context";
        case xt:
          return (e._context.displayName || "Context") + ".Consumer";
        case pe:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case Se:
          return t = e.displayName || null, t !== null ? t : Fe(e.type) || "Memo";
        case Ze:
          t = e._payload, e = e._init;
          try {
            return Fe(e(t));
          } catch {
          }
      }
    return null;
  }
  var _t = Array.isArray, je = i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, tt = l.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, En = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Bi = [], ca = -1;
  function un(e) {
    return { current: e };
  }
  function en(e) {
    0 > ca || (e.current = Bi[ca], Bi[ca] = null, ca--);
  }
  function Nt(e, t) {
    ca++, Bi[ca] = e.current, e.current = t;
  }
  var ve = un(null), Sa = un(null), Tt = un(null), Ut = un(null);
  function ft(e, t) {
    switch (Nt(Tt, t), Nt(Sa, e), Nt(ve, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? jv(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = jv(t), e = Bv(t, e);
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
    en(ve), Nt(ve, e);
  }
  function mn() {
    en(ve), en(Sa), en(Tt);
  }
  function yi(e) {
    var t = e.memoizedState;
    t !== null && (Ws._currentValue = t.memoizedState, Nt(Ut, e)), t = ve.current;
    var n = Bv(t, e.type);
    t !== n && (Nt(Sa, e), Nt(ve, n));
  }
  function Zt(e) {
    Sa.current === e && (en(ve), en(Sa)), Ut.current === e && (en(Ut), Ws._currentValue = En);
  }
  var gi, bi;
  function na(e) {
    if (gi === void 0)
      try {
        throw Error();
      } catch (n) {
        var t = n.stack.trim().match(/\\n( *(at )?)/);
        gi = t && t[1] || "", bi = -1 < n.stack.indexOf(\`
    at\`) ? " (<anonymous>)" : -1 < n.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return \`
\` + gi + e + bi;
  }
  var Wa = !1;
  function Gn(e, t) {
    if (!e || Wa) return "";
    Wa = !0;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var se = function() {
                throw Error();
              };
              if (Object.defineProperty(se.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(se, []);
                } catch (ke) {
                  var U = ke;
                }
                Reflect.construct(e, [], se);
              } else {
                try {
                  se.call();
                } catch (ke) {
                  U = ke;
                }
                se = !1;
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
                  }), se = !0, new e();
                } finally {
                  se && (Q !== void 0 ? Object.defineProperty(e.prototype, "props", Q) : delete e.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (ke) {
                U = ke;
              }
              (se = e()) && typeof se.catch == "function" && se.catch(function() {
              });
            }
          } catch (ke) {
            if (ke && U && typeof ke.stack == "string")
              return [ke.stack, U.stack];
          }
          return [null, null];
        }
      };
      a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var s = Object.getOwnPropertyDescriptor(
        a.DetermineComponentFrameRoot,
        "name"
      );
      s && s.configurable && Object.defineProperty(
        a.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var o = a.DetermineComponentFrameRoot(), v = o[0], T = o[1];
      if (v && T) {
        var N = v.split(\`
\`), H = T.split(\`
\`);
        for (s = a = 0; a < N.length && !N[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; s < H.length && !H[s].includes(
          "DetermineComponentFrameRoot"
        ); )
          s++;
        if (a === N.length || s === H.length)
          for (a = N.length - 1, s = H.length - 1; 1 <= a && 0 <= s && N[a] !== H[s]; )
            s--;
        for (; 1 <= a && 0 <= s; a--, s--)
          if (N[a] !== H[s]) {
            if (a !== 1 || s !== 1)
              do
                if (a--, s--, 0 > s || N[a] !== H[s]) {
                  var F = \`
\` + N[a].replace(" at new ", " at ");
                  return e.displayName && F.includes("<anonymous>") && (F = F.replace("<anonymous>", e.displayName)), F;
                }
              while (1 <= a && 0 <= s);
            break;
          }
      }
    } finally {
      Wa = !1, Error.prepareStackTrace = n;
    }
    return (n = e ? e.displayName || e.name : "") ? na(n) : "";
  }
  function Mn(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return na(e.type);
      case 16:
        return na("Lazy");
      case 13:
        return e.child !== t && t !== null ? na("Suspense Fallback") : na("Suspense");
      case 19:
        return na("SuspenseList");
      case 0:
      case 15:
        return Gn(e.type, !1);
      case 11:
        return Gn(e.type.render, !1);
      case 1:
        return Gn(e.type, !0);
      case 31:
        return na("Activity");
      case 30:
        return na("ViewTransition");
      default:
        return "";
    }
  }
  function Ua(e) {
    try {
      var t = "", n = null;
      do
        t += Mn(e, n), n = e, e = e.return;
      while (e);
      return t;
    } catch (a) {
      return \`
Error generating stack: \` + a.message + \`
\` + a.stack;
    }
  }
  var xa = Object.prototype.hasOwnProperty, _i = r.unstable_scheduleCallback, ei = r.unstable_cancelCallback, jr = r.unstable_shouldYield, Si = r.unstable_requestPaint, kn = r.unstable_now, Tl = r.unstable_getCurrentPriorityLevel, La = r.unstable_ImmediatePriority, ir = r.unstable_UserBlockingPriority, rr = r.unstable_NormalPriority, xi = r.unstable_LowPriority, Ui = r.unstable_IdlePriority, aa = r.log, Xn = r.unstable_setDisableYieldValue, Zn = null, tn = null;
  function bn(e) {
    if (typeof aa == "function" && Xn(e), tn && typeof tn.setStrictMode == "function")
      try {
        tn.setStrictMode(Zn, e);
      } catch {
      }
  }
  var Ce = Math.clz32 ? Math.clz32 : lr, Li = Math.log, ti = Math.LN2;
  function lr(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (Li(e) / ti | 0) | 0;
  }
  var Te = 256, Ha = 262144, qn = 4194304;
  function Qn(e) {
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
  function ni(e, t, n) {
    var a = e.pendingLanes;
    if (a === 0) return 0;
    var s = 0, o = e.suspendedLanes, v = e.pingedLanes;
    e = e.warmLanes;
    var T = a & 134217727;
    return T !== 0 ? (a = T & ~o, a !== 0 ? s = Qn(a) : (v &= T, v !== 0 ? s = Qn(v) : n || (n = T & ~e, n !== 0 && (s = Qn(n))))) : (T = a & ~o, T !== 0 ? s = Qn(T) : v !== 0 ? s = Qn(v) : n || (n = a & ~e, n !== 0 && (s = Qn(n)))), s === 0 ? 0 : t !== 0 && t !== s && (t & o) === 0 && (o = s & -s, n = t & -t, o >= n || o === 32 && (n & 4194048) !== 0) ? t : s;
  }
  function Ti(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function Br(e, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var n = e.entangledLanes;
    if (n !== 0)
      for (e = e.entanglements, n &= t; 0 < n; ) {
        var a = 31 - Ce(n), s = 1 << a;
        t |= e[a], n &= ~s;
      }
    return t;
  }
  function ou(e, t) {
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
  function ai(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function ia(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function Al(e, t, n, a, s, o) {
    var v = e.pendingLanes;
    e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
    var T = e.entanglements, N = e.expirationTimes, H = e.hiddenUpdates;
    for (n = v & ~n; 0 < n; ) {
      var F = 31 - Ce(n), se = 1 << F;
      T[F] = 0, N[F] = -1;
      var U = H[F];
      if (U !== null)
        for (H[F] = null, F = 0; F < U.length; F++) {
          var Q = U[F];
          Q !== null && (Q.lane &= -536870913);
        }
      n &= ~se;
    }
    a !== 0 && us(e, a, 0), o !== 0 && s === 0 && e.tag !== 0 && (e.suspendedLanes |= o & ~(v & ~t));
  }
  function us(e, t, n) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var a = 31 - Ce(t);
    e.entangledLanes |= t, e.entanglements[a] = e.entanglements[a] | 1073741824 | n & 261930;
  }
  function Ai(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var a = 31 - Ce(n), s = 1 << a;
      s & t | e[a] & t && (e[a] |= t), n &= ~s;
    }
  }
  function os(e, t) {
    var n = t & -t;
    return n = (n & 42) !== 0 ? 1 : Hi(n), (n & (e.suspendedLanes | t)) !== 0 ? 0 : n;
  }
  function Hi(e) {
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
  function at(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Qt() {
    var e = tt.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : _y(e.type));
  }
  function sr(e, t) {
    var n = tt.p;
    try {
      return tt.p = e, t();
    } finally {
      tt.p = n;
    }
  }
  var ra = Math.random().toString(36).slice(2), nn = "__reactFiber$" + ra, on = "__reactProps$" + ra, Ei = "__reactContainer$" + ra, Ta = "__reactEvents$" + ra, qi = "__reactListeners$" + ra, ii = "__reactHandles$" + ra, ur = "__reactResources$" + ra, or = "__reactMarker$" + ra, fa = "__reactLoad$" + ra;
  function la(e) {
    delete e[nn], delete e[on], delete e[qi], delete e[ii];
  }
  function ri(e) {
    var t;
    if (t = e[nn]) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[Ei] || n[nn]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null)
          for (e = ey(e); e !== null; ) {
            if (n = e[nn]) return n;
            e = ey(e);
          }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function _n(e) {
    if (e = e[nn] || e[Ei]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function li(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(u(33));
  }
  function Aa(e) {
    var t = e[ur];
    return t || (t = e[ur] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function ht(e) {
    e[or] = !0;
  }
  function Yi(e) {
    e[fa] = void 0;
  }
  var El = /* @__PURE__ */ new Set(), qa = {};
  function da(e, t) {
    jn(e, t), jn(e + "Capture", t);
  }
  function jn(e, t) {
    for (qa[e] = t, e = 0; e < t.length; e++)
      El.add(t[e]);
  }
  var cs = RegExp(
    "^[:A-Z_a-z\\\\u00C0-\\\\u00D6\\\\u00D8-\\\\u00F6\\\\u00F8-\\\\u02FF\\\\u0370-\\\\u037D\\\\u037F-\\\\u1FFF\\\\u200C-\\\\u200D\\\\u2070-\\\\u218F\\\\u2C00-\\\\u2FEF\\\\u3001-\\\\uD7FF\\\\uF900-\\\\uFDCF\\\\uFDF0-\\\\uFFFD][:A-Z_a-z\\\\u00C0-\\\\u00D6\\\\u00D8-\\\\u00F6\\\\u00F8-\\\\u02FF\\\\u0370-\\\\u037D\\\\u037F-\\\\u1FFF\\\\u200C-\\\\u200D\\\\u2070-\\\\u218F\\\\u2C00-\\\\u2FEF\\\\u3001-\\\\uD7FF\\\\uF900-\\\\uFDCF\\\\uFDF0-\\\\uFFFD\\\\-.0-9\\\\u00B7\\\\u0300-\\\\u036F\\\\u203F-\\\\u2040]*$"
  ), Ml = {}, cr = {};
  function Lr(e) {
    return xa.call(cr, e) ? !0 : xa.call(Ml, e) ? !1 : cs.test(e) ? cr[e] = !0 : (Ml[e] = !0, !1);
  }
  var St = !1;
  function si() {
    var e = St;
    return St = !1, e;
  }
  function Vi(e, t, n) {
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
            var a = t.toLowerCase().slice(0, 5);
            if (a !== "data-" && a !== "aria-") {
              e.removeAttribute(t);
              return;
            }
        }
        e.setAttribute(t, n);
      }
  }
  function Ea(e, t, n) {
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
  function $n(e, t, n, a) {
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
  function nt(e) {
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
  function fs(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function cu(e, t, n) {
    var a = Object.getOwnPropertyDescriptor(
      e.constructor.prototype,
      t
    );
    if (!e.hasOwnProperty(t) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
      var s = a.get, o = a.set;
      return Object.defineProperty(e, t, {
        configurable: !0,
        get: function() {
          return s.call(this);
        },
        set: function(v) {
          n = "" + v, o.call(this, v);
        }
      }), Object.defineProperty(e, t, {
        enumerable: a.enumerable
      }), {
        getValue: function() {
          return n;
        },
        setValue: function(v) {
          n = "" + v;
        },
        stopTracking: function() {
          e._valueTracker = null, delete e[t];
        }
      };
    }
  }
  function Hr(e) {
    if (!e._valueTracker) {
      var t = fs(e) ? "checked" : "value";
      e._valueTracker = cu(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function fr(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(), a = "";
    return e && (a = fs(e) ? e.checked ? "true" : "false" : e.value), e = a, e !== n ? (t.setValue(e), !0) : !1;
  }
  var Mi = /[\\n"\\\\]/g;
  function Sn(e) {
    return e.replace(
      Mi,
      function(t) {
        return "\\\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function Ya(e, t, n, a, s, o, v, T) {
    e.name = "", v != null && typeof v != "function" && typeof v != "symbol" && typeof v != "boolean" ? e.type = v : e.removeAttribute("type"), t != null ? v === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + nt(t)) : e.value !== "" + nt(t) && (e.value = "" + nt(t)) : v !== "submit" && v !== "reset" || e.removeAttribute("value"), t != null ? v === "number" && e.value == t ? On(e, nt(e.value)) : On(e, nt(t)) : n != null ? On(e, nt(n)) : a != null && e.removeAttribute("value"), s == null && o != null && (e.defaultChecked = !!o), s != null && (e.checked = s && typeof s != "function" && typeof s != "symbol"), T != null && typeof T != "function" && typeof T != "symbol" && typeof T != "boolean" ? e.name = "" + nt(T) : e.removeAttribute("name");
  }
  function ki(e, t, n, a, s, o, v, T) {
    if (o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (e.type = o), t != null || n != null) {
      if (!(o !== "submit" && o !== "reset" || t != null)) {
        Hr(e);
        return;
      }
      n = n != null ? "" + nt(n) : "", t = t != null ? "" + nt(t) : n, T || t === e.value || (e.value = t), e.defaultValue = t;
    }
    a = a ?? s, a = typeof a != "function" && typeof a != "symbol" && !!a, e.checked = T ? e.checked : !!a, e.defaultChecked = !!a, v != null && typeof v != "function" && typeof v != "symbol" && typeof v != "boolean" && (e.name = v), Hr(e);
  }
  function On(e, t) {
    e.defaultValue !== "" + t && (e.defaultValue = "" + t);
  }
  function Ma(e, t, n, a) {
    if (e = e.options, t) {
      t = {};
      for (var s = 0; s < n.length; s++)
        t["$" + n[s]] = !0;
      for (n = 0; n < e.length; n++)
        s = t.hasOwnProperty("$" + e[n].value), e[n].selected !== s && (e[n].selected = s), s && a && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + nt(n), t = null, s = 0; s < e.length; s++) {
        if (e[s].value === n) {
          e[s].selected = !0, a && (e[s].defaultSelected = !0);
          return;
        }
        t !== null || e[s].disabled || (t = e[s]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function ds(e, t, n) {
    if (t != null && (t = "" + nt(t), t !== e.value && (e.value = t), n == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = n != null ? "" + nt(n) : "";
  }
  function ka(e, t, n, a) {
    if (t == null) {
      if (a != null) {
        if (n != null) throw Error(u(92));
        if (_t(a)) {
          if (1 < a.length) throw Error(u(93));
          a = a[0];
        }
        n = a;
      }
      n == null && (n = ""), t = n;
    }
    n = nt(t), e.defaultValue = n, a = e.textContent, a === n && a !== "" && a !== null && (e.value = a), Hr(e);
  }
  function ui(e, t) {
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
  function Ki(e, t, n) {
    var a = t.indexOf("--") === 0;
    n == null || typeof n == "boolean" || n === "" ? a ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : a ? e.setProperty(t, n) : typeof n != "number" || n === 0 || qr.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
  }
  function dr(e, t, n) {
    if (t != null && typeof t != "object")
      throw Error(u(62));
    if (e = e.style, n != null) {
      for (var a in n)
        !n.hasOwnProperty(a) || t != null && t.hasOwnProperty(a) || (a.indexOf("--") === 0 ? e.setProperty(a, "") : a === "float" ? e.cssFloat = "" : e[a] = "", St = !0);
      for (var s in t)
        a = t[s], t.hasOwnProperty(s) && n[s] !== a && (Ki(e, s, a), St = !0);
    } else
      for (var o in t)
        t.hasOwnProperty(o) && Ki(e, o, t[o]);
  }
  function hr(e) {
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
  ]), kl = /^[\\u0000-\\u001F ]*j[\\r\\n\\t]*a[\\r\\n\\t]*v[\\r\\n\\t]*a[\\r\\n\\t]*s[\\r\\n\\t]*c[\\r\\n\\t]*r[\\r\\n\\t]*i[\\r\\n\\t]*p[\\r\\n\\t]*t[\\r\\n\\t]*:/i;
  function Vr(e) {
    return kl.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function ha() {
  }
  var Kr = null;
  function Ol(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var oi = null, cn = null;
  function Va(e) {
    var t = _n(e);
    if (t && (e = t.stateNode)) {
      var n = e[on] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (Ya(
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
              var a = n[t];
              if (a !== e && a.form === e.form) {
                var s = a[on] || null;
                if (!s) throw Error(u(90));
                Ya(
                  a,
                  s.value,
                  s.defaultValue,
                  s.defaultValue,
                  s.checked,
                  s.defaultChecked,
                  s.type,
                  s.name
                );
              }
            }
            for (t = 0; t < n.length; t++)
              a = n[t], a.form === e.form && fr(a);
          }
          break e;
        case "textarea":
          ds(e, n.value, n.defaultValue);
          break e;
        case "select":
          t = n.value, t != null && Ma(e, !!n.multiple, t, !1);
      }
    }
  }
  var wl = !1;
  function be(e, t, n) {
    if (wl) return e(t, n);
    wl = !0;
    try {
      var a = e(t);
      return a;
    } finally {
      if (wl = !1, (oi !== null || cn !== null) && (wc(), oi && (t = oi, e = cn, cn = oi = null, Va(t), e)))
        for (t = 0; t < e.length; t++) Va(e[t]);
    }
  }
  function A(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var a = n[on] || null;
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
        u(231, t, typeof n)
      );
    return n;
  }
  var B = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), P = !1;
  if (B)
    try {
      var ae = {};
      Object.defineProperty(ae, "passive", {
        get: function() {
          P = !0;
        }
      }), window.addEventListener("test", ae, ae), window.removeEventListener("test", ae, ae);
    } catch {
      P = !1;
    }
  var Ee = null, $e = null, Be = null;
  function Ot() {
    if (Be) return Be;
    var e, t = $e, n = t.length, a, s = "value" in Ee ? Ee.value : Ee.textContent, o = s.length;
    for (e = 0; e < n && t[e] === s[e]; e++) ;
    var v = n - e;
    for (a = 1; a <= v && t[n - a] === s[o - a]; a++) ;
    return Be = s.slice(e, 1 < a ? 1 - a : void 0);
  }
  function Bn(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Un() {
    return !0;
  }
  function pn() {
    return !1;
  }
  function an(e) {
    function t(n, a, s, o, v) {
      this._reactName = n, this._targetInst = s, this.type = a, this.nativeEvent = o, this.target = v, this.currentTarget = null;
      for (var T in e)
        e.hasOwnProperty(T) && (n = e[T], this[T] = n ? n(o) : o[T]);
      return this.isDefaultPrevented = (o.defaultPrevented != null ? o.defaultPrevented : o.returnValue === !1) ? Un : pn, this.isPropagationStopped = pn, this;
    }
    return Ae(t.prototype, {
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
  var jt = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Oa = an(jt), Gr = Ae({}, jt, { view: 0, detail: 0 }), fu = an(Gr), du, mr, pr, hs = Ae({}, Gr, {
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
    getModifierState: Rl,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== pr && (pr && e.type === "mousemove" ? (du = e.screenX - pr.screenX, mr = e.screenY - pr.screenY) : mr = du = 0, pr = e), du);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : mr;
    }
  }), hu = an(hs), yf = Ae({}, hs, { dataTransfer: 0 }), Cl = an(yf), gf = Ae({}, Gr, { relatedTarget: 0 }), mu = an(gf), bf = Ae({}, jt, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), ms = an(bf), ps = Ae({}, jt, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), pu = an(ps), _f = Ae({}, jt, { data: 0 }), Ro = an(_f), Sf = {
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
  }, xf = {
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
  }, Tf = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function vu(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = Tf[e]) ? !!t[e] : !1;
  }
  function Rl() {
    return vu;
  }
  var No = Ae({}, Gr, {
    key: function(e) {
      if (e.key) {
        var t = Sf[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = Bn(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? xf[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Rl,
    charCode: function(e) {
      return e.type === "keypress" ? Bn(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? Bn(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), Af = an(No), vs = Ae({}, hs, {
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
  }), Nl = an(vs), Ef = Ae({}, jt, { submitter: 0 }), Mf = an(Ef), ys = Ae({}, Gr, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Rl
  }), Do = an(ys), kf = Ae({}, jt, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Of = an(kf), Dl = Ae({}, hs, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), wf = an(Dl), yu = Ae({}, jt, {
    newState: 0,
    oldState: 0,
    source: 0
  }), gu = an(yu), Cf = [9, 13, 27, 32], bu = B && "CompositionEvent" in window, zl = null;
  B && "documentMode" in document && (zl = document.documentMode);
  var _u = B && "TextEvent" in window && !zl, zo = B && (!bu || zl && 8 < zl && 11 >= zl), gs = " ", bs = !1;
  function Ln(e, t) {
    switch (e) {
      case "keyup":
        return Cf.indexOf(t.keyCode) !== -1;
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
  var ci = !1;
  function Io(e, t) {
    switch (e) {
      case "compositionend":
        return Xr(t);
      case "keypress":
        return t.which !== 32 ? null : (bs = !0, gs);
      case "textInput":
        return e = t.data, e === gs && bs ? null : e;
      default:
        return null;
    }
  }
  function _s(e, t) {
    if (ci)
      return e === "compositionend" || !bu && Ln(e, t) ? (e = Ot(), Be = $e = Ee = null, ci = !1, e) : null;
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
  var jo = {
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
  function Su(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!jo[e.type] : t === "textarea";
  }
  function Il(e, t, n, a) {
    oi ? cn ? cn.push(a) : cn = [a] : oi = a, t = Ic(t, "onChange"), 0 < t.length && (n = new Oa(
      "onChange",
      "change",
      null,
      n,
      a
    ), e.push({ event: n, listeners: t }));
  }
  var vr = null, Ka = null;
  function xu(e) {
    Cv(e, 0);
  }
  function Zr(e) {
    var t = li(e);
    if (fr(t)) return e;
  }
  function jl(e, t) {
    if (e === "change") return t;
  }
  var Ss = !1;
  if (B) {
    var xs;
    if (B) {
      var Tu = "oninput" in document;
      if (!Tu) {
        var Ts = document.createElement("div");
        Ts.setAttribute("oninput", "return;"), Tu = typeof Ts.oninput == "function";
      }
      xs = Tu;
    } else xs = !1;
    Ss = xs && (!document.documentMode || 9 < document.documentMode);
  }
  function Bo() {
    vr && (vr.detachEvent("onpropertychange", Au), Ka = vr = null);
  }
  function Au(e) {
    if (e.propertyName === "value" && Zr(Ka)) {
      var t = [];
      Il(
        t,
        Ka,
        e,
        Ol(e)
      ), be(xu, t);
    }
  }
  function As(e, t, n) {
    e === "focusin" ? (Bo(), vr = t, Ka = n, vr.attachEvent("onpropertychange", Au)) : e === "focusout" && Bo();
  }
  function Rf(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return Zr(Ka);
  }
  function Nf(e, t) {
    if (e === "click") return Zr(t);
  }
  function Eu(e, t) {
    if (e === "input" || e === "change")
      return Zr(t);
  }
  function Mu(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var ma = typeof Object.is == "function" ? Object.is : Mu;
  function Bl(e, t) {
    if (ma(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var n = Object.keys(e), a = Object.keys(t);
    if (n.length !== a.length) return !1;
    for (a = 0; a < n.length; a++) {
      var s = n[a];
      if (!xa.call(t, s) || !ma(e[s], t[s]))
        return !1;
    }
    return !0;
  }
  function Es(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function Uo(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function ku(e, t) {
    var n = Uo(e);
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
      n = Uo(n);
    }
  }
  function Ou(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Ou(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Lo(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var t = Es(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = Es(e.document);
    }
    return t;
  }
  function wu(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var Ho = B && "documentMode" in document && 11 >= document.documentMode, Qr = null, Cu = null, yr = null, Ms = !1;
  function Ru(e, t, n) {
    var a = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    Ms || Qr == null || Qr !== Es(a) || (a = Qr, "selectionStart" in a && wu(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), yr && Bl(yr, a) || (yr = a, a = Ic(Cu, "onSelect"), 0 < a.length && (t = new Oa(
      "onSelect",
      "select",
      null,
      t,
      n
    ), e.push({ event: t, listeners: a }), t.target = Qr)));
  }
  function gr(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var $r = {
    animationend: gr("Animation", "AnimationEnd"),
    animationiteration: gr("Animation", "AnimationIteration"),
    animationstart: gr("Animation", "AnimationStart"),
    transitionrun: gr("Transition", "TransitionRun"),
    transitionstart: gr("Transition", "TransitionStart"),
    transitioncancel: gr("Transition", "TransitionCancel"),
    transitionend: gr("Transition", "TransitionEnd")
  }, Nu = {}, qo = {};
  B && (qo = document.createElement("div").style, "AnimationEvent" in window || (delete $r.animationend.animation, delete $r.animationiteration.animation, delete $r.animationstart.animation), "TransitionEvent" in window || delete $r.transitionend.transition);
  function br(e) {
    if (Nu[e]) return Nu[e];
    if (!$r[e]) return e;
    var t = $r[e], n;
    for (n in t)
      if (t.hasOwnProperty(n) && n in qo)
        return Nu[e] = t[n];
    return e;
  }
  var Yo = br("animationend"), Vo = br("animationiteration"), Ul = br("animationstart"), Oi = br("transitionrun"), Df = br("transitionstart"), zf = br("transitioncancel"), Ll = br("transitionend"), Du = /* @__PURE__ */ new Map(), wi = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  wi.push("scrollEnd");
  function pa(e, t) {
    Du.set(e, t), da(t, [e]);
  }
  var Gi = 0;
  function Yn(e, t) {
    if (e.name != null && e.name !== "auto") return e.name;
    if (t.autoName !== null) return t.autoName;
    e = zi.identifierPrefix;
    var n = Gi++;
    return e = "_" + e + "t_" + n.toString(32) + "_", t.autoName = e;
  }
  function ks(e) {
    if (e == null || typeof e == "string")
      return e;
    var t = null, n = Vs;
    if (n !== null)
      for (var a = 0; a < n.length; a++) {
        var s = e[n[a]];
        if (s != null) {
          if (s === "none") return "none";
          t = t == null ? s : t + (" " + s);
        }
      }
    return t ?? e.default;
  }
  function Ci(e, t) {
    return e = ks(e), t = ks(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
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
  }, wa = [], Pr = 0, c = 0;
  function f() {
    for (var e = Pr, t = c = Pr = 0; t < e; ) {
      var n = wa[t];
      wa[t++] = null;
      var a = wa[t];
      wa[t++] = null;
      var s = wa[t];
      wa[t++] = null;
      var o = wa[t];
      if (wa[t++] = null, a !== null && s !== null) {
        var v = a.pending;
        v === null ? s.next = s : (s.next = v.next, v.next = s), a.pending = s;
      }
      o !== 0 && _(n, s, o);
    }
  }
  function h(e, t, n, a) {
    wa[Pr++] = e, wa[Pr++] = t, wa[Pr++] = n, wa[Pr++] = a, c |= a, e.lanes |= a, e = e.alternate, e !== null && (e.lanes |= a);
  }
  function p(e, t, n, a) {
    return h(e, t, n, a), E(e);
  }
  function g(e, t) {
    return h(e, null, null, t), E(e);
  }
  function _(e, t, n) {
    e.lanes |= n;
    var a = e.alternate;
    a !== null && (a.lanes |= n);
    for (var s = !1, o = e.return; o !== null; )
      o.childLanes |= n, a = o.alternate, a !== null && (a.childLanes |= n), o.tag === 22 && (e = o.stateNode, e === null || e._visibility & 1 || (s = !0)), e = o, o = o.return;
    return e.tag === 3 ? (o = e.stateNode, s && t !== null && (s = 31 - Ce(n), e = o.hiddenUpdates, a = e[s], a === null ? e[s] = [t] : a.push(t), t.lane = n | 536870912), o) : null;
  }
  function E(e) {
    if (50 < eo)
      throw eo = 0, Oc = null, Error(u(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var k = {};
  function O(e, t, n, a) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function z(e, t, n, a) {
    return new O(e, t, n, a);
  }
  function Y(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Z(e, t) {
    var n = e.alternate;
    return n === null ? (n = z(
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
  function ue(e, t, n, a, s, o) {
    var v = 0;
    if (a = e, typeof a == "function") Y(a) && (v = 1);
    else if (typeof a == "string")
      v = xb(
        e,
        n,
        ve.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (a) {
        case Bt:
          return e = z(31, n, t, s), e.elementType = Bt, e.lanes = o, e;
        case Qe:
          return q(n.children, s, o, t);
        case ct:
          v = 8, s |= 24;
          break;
        case gt:
          return e = z(12, n, t, s | 2), e.elementType = gt, e.lanes = o, e;
        case Oe:
          return e = z(13, n, t, s), e.elementType = Oe, e.lanes = o, e;
        case V:
          return e = z(19, n, t, s), e.elementType = V, e.lanes = o, e;
        case Pt:
        case j:
          return e = s | 32, e = z(30, n, t, e), e.elementType = j, e.lanes = o, e.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, e;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case Ye:
                v = 10;
                break e;
              case xt:
                v = 9;
                break e;
              case pe:
                v = 11;
                break e;
              case Se:
                v = 14;
                break e;
              case Ze:
                v = 16, a = null;
                break e;
            }
          v = 29, n = Error(
            u(130, e === null ? "null" : typeof e, "")
          ), a = null;
      }
    return t = z(v, n, t, s), t.elementType = e, t.type = a, t.lanes = o, t;
  }
  function q(e, t, n, a) {
    return e = z(7, e, a, t), e.lanes = n, e;
  }
  function $(e, t, n) {
    return e = z(6, e, null, t), e.lanes = n, e;
  }
  function te(e) {
    var t = z(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function ee(e, t, n) {
    return t = z(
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
  var fe = /* @__PURE__ */ new WeakMap();
  function ie(e, t) {
    if (typeof e == "object" && e !== null) {
      var n = fe.get(e);
      return n !== void 0 ? n : (t = {
        value: e,
        source: t,
        stack: Ua(t)
      }, fe.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: Ua(t)
    };
  }
  var ne = [], re = 0, Me = null, xe = 0, ge = [], De = 0, dt = null, Ve = 1, Ue = "";
  function We(e, t) {
    ne[re++] = xe, ne[re++] = Me, Me = e, xe = t;
  }
  function it(e, t, n) {
    ge[De++] = Ve, ge[De++] = Ue, ge[De++] = dt, dt = e;
    var a = Ve;
    e = Ue;
    var s = 32 - Ce(a) - 1;
    a &= ~(1 << s), n += 1;
    var o = 32 - Ce(t) + s;
    if (30 < o) {
      var v = s - s % 5;
      o = (a & (1 << v) - 1).toString(32), a >>= v, s -= v, Ve = 1 << 32 - Ce(t) + s | n << s | a, Ue = o + e;
    } else
      Ve = 1 << o | n << s | a, Ue = e;
  }
  function Lt(e) {
    e.return !== null && (We(e, 1), it(e, 1, 0));
  }
  function Je(e) {
    for (; e === Me; )
      Me = ne[--re], ne[re] = null, xe = ne[--re], ne[re] = null;
    for (; e === dt; )
      dt = ge[--De], ge[De] = null, Ue = ge[--De], ge[De] = null, Ve = ge[--De], ge[De] = null;
  }
  function vn(e, t) {
    ge[De++] = Ve, ge[De++] = Ue, ge[De++] = dt, Ve = t.id, Ue = t.overflow, dt = e;
  }
  var Ht = null, pt = null, lt = !1, rn = null, ln = !1, xn = Error(u(519));
  function sa(e) {
    var t = Error(
      u(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw zu(ie(t, e)), xn;
  }
  function Ca(e) {
    var t = e.stateNode, n = e.type, a = e.memoizedProps;
    switch (t[nn] = e, t[on] = a, n) {
      case "dialog":
        Et("cancel", t), Et("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        Et("load", t);
        break;
      case "video":
      case "audio":
        for (n = 0; n < no.length; n++)
          Et(no[n], t);
        break;
      case "source":
        Et("error", t);
        break;
      case "img":
      case "image":
      case "link":
        Et("error", t), Et("load", t);
        break;
      case "details":
        Et("toggle", t);
        break;
      case "input":
        Et("invalid", t), ki(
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
        Et("invalid", t);
        break;
      case "textarea":
        Et("invalid", t), ka(t, a.value, a.defaultValue, a.children);
    }
    n = a.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || a.suppressHydrationWarning === !0 || zv(t.textContent, n) ? (a.popover != null && (Et("beforetoggle", t), Et("toggle", t)), a.onScroll != null && Et("scroll", t), a.onScrollEnd != null && Et("scrollend", t), a.onClick != null && (t.onclick = ha), t = !0) : t = !1, t || sa(e, !0);
  }
  function _r(e) {
    for (Ht = e.return; Ht; )
      switch (Ht.tag) {
        case 5:
        case 31:
        case 13:
          ln = !1;
          return;
        case 27:
        case 3:
          ln = !0;
          return;
        default:
          Ht = Ht.return;
      }
  }
  function Fr(e) {
    if (e !== Ht) return !1;
    if (!lt) return _r(e), lt = !0, !1;
    var t = e.tag, n;
    if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = !(n !== "form" && n !== "button") || ch(e.type, e.memoizedProps)), n = !n), n && pt && sa(e), _r(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(u(317));
      pt = Wv(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(u(317));
      pt = Wv(e);
    } else
      t === 27 ? (t = pt, hl(e.type) ? (e = bh, bh = null, pt = e) : pt = t) : pt = Ht ? di(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Hl() {
    pt = Ht = null, lt = !1;
  }
  function If() {
    var e = rn;
    return e !== null && (Da === null ? Da = e : Da.push.apply(
      Da,
      e
    ), rn = null), e;
  }
  function zu(e) {
    rn === null ? rn = [e] : rn.push(e);
  }
  var jf = un(null), ql = null, Sr = null;
  function Jr(e, t, n) {
    Nt(jf, t._currentValue), t._currentValue = n;
  }
  function xr(e) {
    e._currentValue = jf.current, en(jf);
  }
  function Ko(e, t, n) {
    for (; e !== null; ) {
      var a = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, a !== null && (a.childLanes |= t)) : a !== null && (a.childLanes & t) !== t && (a.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function Bf(e, t, n, a) {
    var s = e.child;
    for (s !== null && (s.return = e); s !== null; ) {
      var o = s.dependencies;
      if (o !== null) {
        var v = s.child;
        o = o.firstContext;
        e: for (; o !== null; ) {
          var T = o;
          o = s;
          for (var N = 0; N < t.length; N++)
            if (T.context === t[N]) {
              o.lanes |= n, T = o.alternate, T !== null && (T.lanes |= n), Ko(
                o.return,
                n,
                e
              ), a || (v = null);
              break e;
            }
          o = T.next;
        }
      } else if (s.tag === 18) {
        if (v = s.return, v === null) throw Error(u(341));
        v.lanes |= n, o = v.alternate, o !== null && (o.lanes |= n), Ko(v, n, e), v = null;
      } else
        s.tag === 13 && s.memoizedState !== null && s.memoizedState.dehydrated === null ? (s.lanes |= n, v = s.alternate, v !== null && (v.lanes |= n), Ko(
          s.return,
          n,
          e
        ), v = s.child, v = v !== null ? v.sibling : null) : v = s.child;
      if (v !== null) v.return = s;
      else
        for (v = s; v !== null; ) {
          if (v === e) {
            v = null;
            break;
          }
          if (s = v.sibling, s !== null) {
            s.return = v.return, v = s;
            break;
          }
          v = v.return;
        }
      s = v;
    }
  }
  function Yl(e, t, n, a) {
    e = null;
    for (var s = t, o = !1; s !== null; ) {
      if (!o) {
        if ((s.flags & 524288) !== 0) o = !0;
        else if ((s.flags & 262144) !== 0) break;
      }
      if (s.tag === 10) {
        var v = s.alternate;
        if (v === null) throw Error(u(387));
        if (v = v.memoizedProps, v !== null) {
          var T = s.type;
          ma(s.pendingProps.value, v.value) || (e !== null ? e.push(T) : e = [T]);
        }
      } else if (s === Ut.current) {
        if (v = s.alternate, v === null) throw Error(u(387));
        v.memoizedState.memoizedState !== s.memoizedState.memoizedState && (e !== null ? e.push(Ws) : e = [Ws]);
      }
      s = s.return;
    }
    return e !== null && Bf(
      t,
      e,
      n,
      a
    ), t.flags |= 262144, e !== null;
  }
  function Go(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!ma(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function Vl(e) {
    ql = e, Sr = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function Pn(e) {
    return mm(ql, e);
  }
  function Xo(e, t) {
    return ql === null && Vl(e), mm(e, t);
  }
  function mm(e, t) {
    var n = t._currentValue;
    if (t = { context: t, memoizedValue: n, next: null }, Sr === null) {
      if (e === null) throw Error(u(308));
      Sr = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else Sr = Sr.next = t;
    return n;
  }
  var $g = typeof AbortController < "u" ? AbortController : function() {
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
  }, Pg = r.unstable_scheduleCallback, Fg = r.unstable_NormalPriority, wn = {
    $$typeof: Ye,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Uf() {
    return {
      controller: new $g(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Iu(e) {
    e.refCount--, e.refCount === 0 && Pg(Fg, function() {
      e.controller.abort();
    });
  }
  function pm(e, t) {
    if ((e.pendingLanes & 4194048) !== 0) {
      var n = e.transitionTypes;
      for (n === null && (n = e.transitionTypes = []), e = 0; e < t.length; e++) {
        var a = t[e];
        n.indexOf(a) === -1 && n.push(a);
      }
    }
  }
  var ju = null;
  function Jg(e) {
    var t = e.transitionTypes;
    return e.transitionTypes = null, t;
  }
  var Bu = null, Lf = 0, Kl = 0, ws = null;
  function Wg(e, t) {
    if (Bu === null) {
      var n = Bu = [];
      Lf = 0, Kl = th(), ws = {
        status: "pending",
        value: void 0,
        then: function(a) {
          n.push(a);
        }
      };
    }
    return Lf++, t.then(vm, vm), t;
  }
  function vm() {
    if (--Lf === 0 && (ju = null, Bu !== null)) {
      ws !== null && (ws.status = "fulfilled");
      var e = Bu;
      Bu = null, Kl = 0, ws = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function e0(e, t) {
    var n = [], a = {
      status: "pending",
      value: null,
      reason: null,
      then: function(s) {
        n.push(s);
      }
    };
    return e.then(
      function() {
        a.status = "fulfilled", a.value = t;
        for (var s = 0; s < n.length; s++) (0, n[s])(t);
      },
      function(s) {
        for (a.status = "rejected", a.reason = s, s = 0; s < n.length; s++)
          (0, n[s])(void 0);
      }
    ), a;
  }
  var ym = je.S;
  je.S = function(e, t) {
    if (ov = kn(), typeof t == "object" && t !== null && typeof t.then == "function" && Wg(e, t), ju !== null)
      for (var n = Zs; n !== null; )
        pm(n, ju), n = n.next;
    if (n = e.types, n !== null) {
      for (var a = Zs; a !== null; )
        pm(a, n), a = a.next;
      if (Kl !== 0) {
        a = ju, a === null && (a = ju = []);
        for (var s = 0; s < n.length; s++) {
          var o = n[s];
          a.indexOf(o) === -1 && a.push(o);
        }
      }
    }
    ym !== null && ym(e, t);
  };
  var Gl = un(null);
  function Hf() {
    var e = Gl.current;
    return e !== null ? e : $t.pooledCache;
  }
  function Zo(e, t) {
    t === null ? Nt(Gl, Gl.current) : Nt(Gl, t.pool);
  }
  function gm() {
    var e = Hf();
    return e === null ? null : { parent: wn._currentValue, pool: e };
  }
  var Cs = Error(u(460)), qf = Error(u(474)), Qo = Error(u(542)), $o = { then: function() {
  } };
  function bm(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function _m(e, t, n) {
    switch (n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then(ha, ha), t = n), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, xm(e), e === void 0 && !("reason" in t) ? Error(u(600)) : e;
      default:
        if (typeof t.status == "string") t.then(ha, ha);
        else {
          if (e = $t, e !== null && 100 < e.shellSuspendCounter)
            throw Error(u(482));
          e = t, e.status = "pending", e.then(
            function(a) {
              if (t.status === "pending") {
                var s = t;
                s.status = "fulfilled", s.value = a;
              }
            },
            function(a) {
              if (t.status === "pending") {
                var s = t;
                s.status = "rejected", s.reason = a;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw e = t.reason, xm(e), e;
        }
        throw Zl = t, Cs;
    }
  }
  function Xl(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (n) {
      throw n !== null && typeof n == "object" && typeof n.then == "function" ? (Zl = n, Cs) : n;
    }
  }
  var Zl = null;
  function Sm() {
    if (Zl === null) throw Error(u(459));
    var e = Zl;
    return Zl = null, e;
  }
  function xm(e) {
    if (e === Cs || e === Qo)
      throw Error(u(483));
  }
  var Rs = null, Uu = 0;
  function Po(e) {
    var t = Uu;
    return Uu += 1, Rs === null && (Rs = []), _m(Rs, e, t);
  }
  function Wr(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function Fo(e, t) {
    throw t.$$typeof === _e ? Error(u(525)) : (e = Object.prototype.toString.call(t), Error(
      u(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function Tm(e) {
    function t(L, I) {
      if (e) {
        var X = L.deletions;
        X === null ? (L.deletions = [I], L.flags |= 16) : X.push(I);
      }
    }
    function n(L, I) {
      if (!e) return null;
      for (; I !== null; )
        t(L, I), I = I.sibling;
      return null;
    }
    function a(L) {
      for (var I = /* @__PURE__ */ new Map(); L !== null; )
        L.key === null ? I.set(L.index, L) : I.set(L.key, L), L = L.sibling;
      return I;
    }
    function s(L, I) {
      return L = Z(L, I), L.index = 0, L.sibling = null, L;
    }
    function o(L, I, X) {
      return L.index = X, e ? (X = L.alternate, X !== null ? (X = X.index, X < I ? (L.flags |= 2, I) : X) : (L.flags |= 134217730, I)) : (L.flags |= 1048576, I);
    }
    function v(L) {
      return e && L.alternate === null && (L.flags |= 134217730), L;
    }
    function T(L, I, X, le) {
      return I === null || I.tag !== 6 ? (I = $(X, L.mode, le), I.return = L, I) : (I = s(I, X), I.return = L, I);
    }
    function N(L, I, X, le) {
      var Le = X.type;
      return Le === Qe ? (L = F(
        L,
        I,
        X.props.children,
        le,
        X.key
      ), Wr(L, X), L) : I !== null && (I.elementType === Le || typeof Le == "object" && Le !== null && Le.$$typeof === Ze && Xl(Le) === I.type) ? (I = s(I, X.props), Wr(I, X), I.return = L, I) : (I = ue(
        X.type,
        X.key,
        X.props,
        null,
        L.mode,
        le
      ), Wr(I, X), I.return = L, I);
    }
    function H(L, I, X, le) {
      return I === null || I.tag !== 4 || I.stateNode.containerInfo !== X.containerInfo || I.stateNode.implementation !== X.implementation ? (I = ee(X, L.mode, le), I.return = L, I) : (I = s(I, X.children || []), I.return = L, I);
    }
    function F(L, I, X, le, Le) {
      return I === null || I.tag !== 7 ? (I = q(
        X,
        L.mode,
        le,
        Le
      ), I.return = L, I) : (I = s(I, X), I.return = L, I);
    }
    function se(L, I, X) {
      if (typeof I == "string" && I !== "" || typeof I == "number" || typeof I == "bigint")
        return I = $(
          "" + I,
          L.mode,
          X
        ), I.return = L, I;
      if (typeof I == "object" && I !== null) {
        switch (I.$$typeof) {
          case Ge:
            return X = ue(
              I.type,
              I.key,
              I.props,
              null,
              L.mode,
              X
            ), Wr(X, I), X.return = L, X;
          case me:
            return I = ee(
              I,
              L.mode,
              X
            ), I.return = L, I;
          case Ze:
            return I = Xl(I), se(L, I, X);
        }
        if (_t(I) || Ie(I))
          return I = q(
            I,
            L.mode,
            X,
            null
          ), I.return = L, I;
        if (typeof I.then == "function")
          return se(L, Po(I), X);
        if (I.$$typeof === Ye)
          return se(
            L,
            Xo(L, I),
            X
          );
        Fo(L, I);
      }
      return null;
    }
    function U(L, I, X, le) {
      var Le = I !== null ? I.key : null;
      if (typeof X == "string" && X !== "" || typeof X == "number" || typeof X == "bigint")
        return Le !== null ? null : T(L, I, "" + X, le);
      if (typeof X == "object" && X !== null) {
        switch (X.$$typeof) {
          case Ge:
            return X.key === Le ? N(L, I, X, le) : null;
          case me:
            return X.key === Le ? H(L, I, X, le) : null;
          case Ze:
            return X = Xl(X), U(L, I, X, le);
        }
        if (_t(X) || Ie(X))
          return Le !== null ? null : F(L, I, X, le, null);
        if (typeof X.then == "function")
          return U(
            L,
            I,
            Po(X),
            le
          );
        if (X.$$typeof === Ye)
          return U(
            L,
            I,
            Xo(L, X),
            le
          );
        Fo(L, X);
      }
      return null;
    }
    function Q(L, I, X, le, Le) {
      if (typeof le == "string" && le !== "" || typeof le == "number" || typeof le == "bigint")
        return L = L.get(X) || null, T(I, L, "" + le, Le);
      if (typeof le == "object" && le !== null) {
        switch (le.$$typeof) {
          case Ge:
            return L = L.get(
              le.key === null ? X : le.key
            ) || null, N(I, L, le, Le);
          case me:
            return L = L.get(
              le.key === null ? X : le.key
            ) || null, H(I, L, le, Le);
          case Ze:
            return le = Xl(le), Q(
              L,
              I,
              X,
              le,
              Le
            );
        }
        if (_t(le) || Ie(le))
          return L = L.get(X) || null, F(I, L, le, Le, null);
        if (typeof le.then == "function")
          return Q(
            L,
            I,
            X,
            Po(le),
            Le
          );
        if (le.$$typeof === Ye)
          return Q(
            L,
            I,
            X,
            Xo(I, le),
            Le
          );
        Fo(I, le);
      }
      return null;
    }
    function ke(L, I, X, le) {
      for (var Le = null, Ct = null, et = I, rt = I = 0, Nn = null; et !== null && rt < X.length; rt++) {
        et.index > rt ? (Nn = et, et = null) : Nn = et.sibling;
        var Dt = U(
          L,
          et,
          X[rt],
          le
        );
        if (Dt === null) {
          et === null && (et = Nn);
          break;
        }
        e && et && Dt.alternate === null && t(L, et), I = o(Dt, I, rt), Ct === null ? Le = Dt : Ct.sibling = Dt, Ct = Dt, et = Nn;
      }
      if (rt === X.length)
        return n(L, et), lt && We(L, rt), Le;
      if (et === null) {
        for (; rt < X.length; rt++)
          et = se(L, X[rt], le), et !== null && (I = o(
            et,
            I,
            rt
          ), Ct === null ? Le = et : Ct.sibling = et, Ct = et);
        return lt && We(L, rt), Le;
      }
      for (et = a(et); rt < X.length; rt++)
        Nn = Q(
          et,
          L,
          rt,
          X[rt],
          le
        ), Nn !== null && (e && (Dt = Nn.alternate, Dt !== null && et.delete(Dt.key === null ? rt : Dt.key)), I = o(
          Nn,
          I,
          rt
        ), Ct === null ? Le = Nn : Ct.sibling = Nn, Ct = Nn);
      return e && et.forEach(function(gl) {
        return t(L, gl);
      }), lt && We(L, rt), Le;
    }
    function Xe(L, I, X, le) {
      if (X == null) throw Error(u(151));
      for (var Le = null, Ct = null, et = I, rt = I = 0, Nn = null, Dt = X.next(); et !== null && !Dt.done; rt++, Dt = X.next()) {
        et.index > rt ? (Nn = et, et = null) : Nn = et.sibling;
        var gl = U(L, et, Dt.value, le);
        if (gl === null) {
          et === null && (et = Nn);
          break;
        }
        e && et && gl.alternate === null && t(L, et), I = o(gl, I, rt), Ct === null ? Le = gl : Ct.sibling = gl, Ct = gl, et = Nn;
      }
      if (Dt.done)
        return n(L, et), lt && We(L, rt), Le;
      if (et === null) {
        for (; !Dt.done; rt++, Dt = X.next())
          Dt = se(L, Dt.value, le), Dt !== null && (I = o(Dt, I, rt), Ct === null ? Le = Dt : Ct.sibling = Dt, Ct = Dt);
        return lt && We(L, rt), Le;
      }
      for (et = a(et); !Dt.done; rt++, Dt = X.next())
        Dt = Q(et, L, rt, Dt.value, le), Dt !== null && (e && (Nn = Dt.alternate, Nn !== null && et.delete(
          Nn.key === null ? rt : Nn.key
        )), I = o(Dt, I, rt), Ct === null ? Le = Dt : Ct.sibling = Dt, Ct = Dt);
      return e && et.forEach(function(zb) {
        return t(L, zb);
      }), lt && We(L, rt), Le;
    }
    function yt(L, I, X, le) {
      if (typeof X == "object" && X !== null && X.type === Qe && X.key === null && X.props.ref === void 0 && (X = X.props.children), typeof X == "object" && X !== null) {
        switch (X.$$typeof) {
          case Ge:
            e: {
              for (var Le = X.key; I !== null; ) {
                if (I.key === Le) {
                  if (Le = X.type, Le === Qe) {
                    if (I.tag === 7) {
                      n(
                        L,
                        I.sibling
                      ), le = s(
                        I,
                        X.props.children
                      ), Wr(le, X), le.return = L, L = le;
                      break e;
                    }
                  } else if (I.elementType === Le || typeof Le == "object" && Le !== null && Le.$$typeof === Ze && Xl(Le) === I.type) {
                    n(
                      L,
                      I.sibling
                    ), le = s(I, X.props), Wr(le, X), le.return = L, L = le;
                    break e;
                  }
                  n(L, I);
                  break;
                } else t(L, I);
                I = I.sibling;
              }
              X.type === Qe ? (le = q(
                X.props.children,
                L.mode,
                le,
                X.key
              ), Wr(le, X), le.return = L, L = le) : (le = ue(
                X.type,
                X.key,
                X.props,
                null,
                L.mode,
                le
              ), Wr(le, X), le.return = L, L = le);
            }
            return v(L);
          case me:
            e: {
              for (Le = X.key; I !== null; ) {
                if (I.key === Le)
                  if (I.tag === 4 && I.stateNode.containerInfo === X.containerInfo && I.stateNode.implementation === X.implementation) {
                    n(
                      L,
                      I.sibling
                    ), le = s(I, X.children || []), le.return = L, L = le;
                    break e;
                  } else {
                    n(L, I);
                    break;
                  }
                else t(L, I);
                I = I.sibling;
              }
              le = ee(X, L.mode, le), le.return = L, L = le;
            }
            return v(L);
          case Ze:
            return X = Xl(X), yt(
              L,
              I,
              X,
              le
            );
        }
        if (_t(X))
          return ke(
            L,
            I,
            X,
            le
          );
        if (Ie(X)) {
          if (Le = Ie(X), typeof Le != "function") throw Error(u(150));
          return X = Le.call(X), Xe(
            L,
            I,
            X,
            le
          );
        }
        if (typeof X.then == "function")
          return yt(
            L,
            I,
            Po(X),
            le
          );
        if (X.$$typeof === Ye)
          return yt(
            L,
            I,
            Xo(L, X),
            le
          );
        Fo(L, X);
      }
      return typeof X == "string" && X !== "" || typeof X == "number" || typeof X == "bigint" ? (X = "" + X, I !== null && I.tag === 6 ? (n(L, I.sibling), le = s(I, X), le.return = L, L = le) : (n(L, I), le = $(X, L.mode, le), le.return = L, L = le), v(L)) : n(L, I);
    }
    return function(L, I, X, le) {
      try {
        Uu = 0;
        var Le = yt(
          L,
          I,
          X,
          le
        );
        return Rs = null, Le;
      } catch (et) {
        if (et === Cs || et === Qo) throw et;
        var Ct = z(29, et, null, L.mode);
        return Ct.lanes = le, Ct.return = L, Ct;
      }
    };
  }
  var Ql = Tm(!0), Am = Tm(!1), el = !1;
  function Yf(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Vf(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function tl(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function nl(e, t, n) {
    var a = e.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (qt & 2) !== 0) {
      var s = a.pending;
      return s === null ? t.next = t : (t.next = s.next, s.next = t), a.pending = t, t = E(e), _(e, null, n), t;
    }
    return h(e, a, t, n), E(e);
  }
  function Lu(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194048) !== 0)) {
      var a = t.lanes;
      a &= e.pendingLanes, n |= a, t.lanes = n, Ai(e, n);
    }
  }
  function Kf(e, t) {
    var n = e.updateQueue, a = e.alternate;
    if (a !== null && (a = a.updateQueue, n === a)) {
      var s = null, o = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var v = {
            lane: n.lane,
            tag: n.tag,
            payload: n.payload,
            callback: null,
            next: null
          };
          o === null ? s = o = v : o = o.next = v, n = n.next;
        } while (n !== null);
        o === null ? s = o = t : o = o.next = t;
      } else s = o = t;
      n = {
        baseState: a.baseState,
        firstBaseUpdate: s,
        lastBaseUpdate: o,
        shared: a.shared,
        callbacks: a.callbacks
      }, e.updateQueue = n;
      return;
    }
    e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
  }
  var Gf = !1;
  function Hu() {
    if (Gf) {
      var e = ws;
      if (e !== null) throw e;
    }
  }
  function qu(e, t, n, a) {
    Gf = !1;
    var s = e.updateQueue;
    el = !1;
    var o = s.firstBaseUpdate, v = s.lastBaseUpdate, T = s.shared.pending;
    if (T !== null) {
      s.shared.pending = null;
      var N = T, H = N.next;
      N.next = null, v === null ? o = H : v.next = H, v = N;
      var F = e.alternate;
      F !== null && (F = F.updateQueue, T = F.lastBaseUpdate, T !== v && (T === null ? F.firstBaseUpdate = H : T.next = H, F.lastBaseUpdate = N));
    }
    if (o !== null) {
      var se = s.baseState;
      v = 0, F = H = N = null, T = o;
      do {
        var U = T.lane & -536870913, Q = U !== T.lane;
        if (Q ? (wt & U) === U : (a & U) === U) {
          U !== 0 && U === Kl && (Gf = !0), F !== null && (F = F.next = {
            lane: 0,
            tag: T.tag,
            payload: T.payload,
            callback: null,
            next: null
          });
          e: {
            var ke = e, Xe = T;
            U = t;
            var yt = n;
            switch (Xe.tag) {
              case 1:
                if (ke = Xe.payload, typeof ke == "function") {
                  se = ke.call(yt, se, U);
                  break e;
                }
                se = ke;
                break e;
              case 3:
                ke.flags = ke.flags & -65537 | 128;
              case 0:
                if (ke = Xe.payload, U = typeof ke == "function" ? ke.call(yt, se, U) : ke, U == null) break e;
                se = Ae({}, se, U);
                break e;
              case 2:
                el = !0;
            }
          }
          U = T.callback, U !== null && (e.flags |= 64, Q && (e.flags |= 8192), Q = s.callbacks, Q === null ? s.callbacks = [U] : Q.push(U));
        } else
          Q = {
            lane: U,
            tag: T.tag,
            payload: T.payload,
            callback: T.callback,
            next: null
          }, F === null ? (H = F = Q, N = se) : F = F.next = Q, v |= U;
        if (T = T.next, T === null) {
          if (T = s.shared.pending, T === null)
            break;
          Q = T, T = Q.next, Q.next = null, s.lastBaseUpdate = Q, s.shared.pending = null;
        }
      } while (!0);
      F === null && (N = se), s.baseState = N, s.firstBaseUpdate = H, s.lastBaseUpdate = F, o === null && (s.shared.lanes = 0), ol |= v, e.lanes = v, e.memoizedState = se;
    }
  }
  function Em(e, t) {
    if (typeof e != "function")
      throw Error(u(191, e));
    e.call(t);
  }
  function Mm(e, t) {
    var n = e.callbacks;
    if (n !== null)
      for (e.callbacks = null, e = 0; e < n.length; e++)
        Em(n[e], t);
  }
  var al = un(null), Jo = un(0);
  function km(e, t) {
    e = kr, Nt(Jo, e), Nt(al, t), kr = e | t.baseLanes;
  }
  function Xf() {
    Nt(Jo, kr), Nt(al, al.current);
  }
  function Zf() {
    kr = Jo.current, en(al), en(Jo);
  }
  var Fn = un(null), ua = null;
  function il(e) {
    var t = e.alternate;
    Nt(Jn, Jn.current & 1), Nt(Fn, e), ua === null && (t === null || al.current !== null || t.memoizedState !== null) && (ua = e);
  }
  function Qf(e) {
    Nt(Jn, Jn.current), Nt(Fn, e), ua === null && (ua = e);
  }
  function Om(e) {
    e.tag === 22 ? (Nt(Jn, Jn.current), Nt(Fn, e), ua === null && (ua = e)) : rl();
  }
  function rl() {
    Nt(Jn, Jn.current), Nt(Fn, Fn.current);
  }
  function Ga(e) {
    en(Fn), ua === e && (ua = null), en(Jn);
  }
  var Jn = un(0);
  function Yu(e, t) {
    Nt(Fn, Fn.current), Nt(Jn, t);
  }
  function $f(e) {
    en(Jn), en(Fn), ua === e && (ua = null);
  }
  function Wo(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var n = t.memoizedState;
        if (n !== null && (n = n.dehydrated, n === null || yh(n) || gh(n)))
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
  var Tr = 0, vt = null, Xt = null, Cn = null, ec = !1, Ns = !1, $l = !1, tc = 0, Vu = 0, Ds = null, t0 = 0;
  function yn() {
    throw Error(u(321));
  }
  function Pf(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++)
      if (!ma(e[n], t[n])) return !1;
    return !0;
  }
  function Ff(e, t, n, a, s, o) {
    return Tr = o, vt = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, je.H = e === null || e.memoizedState === null ? fp : dp, $l = !1, o = n(a, s), $l = !1, Ns && (o = Cm(
      t,
      n,
      a,
      s
    )), wm(e), o;
  }
  function wm(e) {
    je.H = uc;
    var t = Xt !== null && Xt.next !== null;
    if (Tr = 0, Cn = Xt = vt = null, ec = !1, Vu = 0, Ds = null, t) throw Error(u(300));
    e === null || Rn || (e = e.dependencies, e !== null && Go(e) && (Rn = !0));
  }
  function Cm(e, t, n, a) {
    vt = e;
    var s = 0;
    do {
      if (Ns && (Ds = null), Vu = 0, Ns = !1, 25 <= s) throw Error(u(301));
      if (s += 1, Cn = Xt = null, e.updateQueue != null) {
        var o = e.updateQueue;
        o.lastEffect = null, o.events = null, o.stores = null, o.memoCache != null && (o.memoCache.index = 0);
      }
      je.H = o0, o = t(n, a);
    } while (Ns);
    return o;
  }
  function n0() {
    var e = je.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? Ku(t) : t, e = e.useState()[0], (Xt !== null ? Xt.memoizedState : null) !== e && (vt.flags |= 1024), t;
  }
  function Jf() {
    var e = tc !== 0;
    return tc = 0, e;
  }
  function Wf(e, t, n) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
  }
  function ed(e) {
    if (ec) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      ec = !1;
    }
    Tr = 0, Cn = Xt = vt = null, Ns = !1, Vu = tc = 0, Ds = null;
  }
  function va() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Cn === null ? vt.memoizedState = Cn = e : Cn = Cn.next = e, Cn;
  }
  function Tn() {
    if (Xt === null) {
      var e = vt.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Xt.next;
    var t = Cn === null ? vt.memoizedState : Cn.next;
    if (t !== null)
      Cn = t, Xt = e;
    else {
      if (e === null)
        throw vt.alternate === null ? Error(u(467)) : Error(u(310));
      Xt = e, e = {
        memoizedState: Xt.memoizedState,
        baseState: Xt.baseState,
        baseQueue: Xt.baseQueue,
        queue: Xt.queue,
        next: null
      }, Cn === null ? vt.memoizedState = Cn = e : Cn = Cn.next = e;
    }
    return Cn;
  }
  function nc() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Ku(e) {
    var t = Vu;
    return Vu += 1, Ds === null && (Ds = []), e = _m(Ds, e, t), t = vt, (Cn === null ? t.memoizedState : Cn.next) === null && (t = t.alternate, je.H = t === null || t.memoizedState === null ? fp : dp), e;
  }
  function ac(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return Ku(e);
      if (e.$$typeof === de) return;
      if (e.$$typeof === Ye) return Pn(e);
    }
    throw Error(u(438, String(e)));
  }
  function td(e) {
    var t = null, n = vt.updateQueue;
    if (n !== null && (t = n.memoCache), t == null) {
      var a = vt.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (t = {
        data: a.data.map(function(s) {
          return s.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), n === null && (n = nc(), vt.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0)
      for (n = t.data[t.index] = Array(e), a = 0; a < e; a++)
        n[a] = Ft;
    return t.index++, n;
  }
  function Ar(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function ic(e) {
    var t = Tn();
    return nd(t, Xt, e);
  }
  function nd(e, t, n) {
    var a = e.queue;
    if (a === null) throw Error(u(311));
    a.lastRenderedReducer = n;
    var s = e.baseQueue, o = a.pending;
    if (o !== null) {
      if (s !== null) {
        var v = s.next;
        s.next = o.next, o.next = v;
      }
      t.baseQueue = s = o, a.pending = null;
    }
    if (o = e.baseState, s === null) e.memoizedState = o;
    else {
      t = s.next;
      var T = v = null, N = null, H = t, F = !1;
      do {
        var se = H.lane & -536870913;
        if (se !== H.lane ? (wt & se) === se : (Tr & se) === se) {
          var U = H.revertLane;
          if (U === 0)
            N !== null && (N = N.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: H.action,
              hasEagerState: H.hasEagerState,
              eagerState: H.eagerState,
              next: null
            }), se === Kl && (F = !0);
          else if ((Tr & U) === U) {
            H = H.next, U === Kl && (F = !0);
            continue;
          } else
            se = {
              lane: 0,
              revertLane: H.revertLane,
              gesture: null,
              action: H.action,
              hasEagerState: H.hasEagerState,
              eagerState: H.eagerState,
              next: null
            }, N === null ? (T = N = se, v = o) : N = N.next = se, vt.lanes |= U, ol |= U;
          se = H.action, $l && n(o, se), o = H.hasEagerState ? H.eagerState : n(o, se);
        } else
          U = {
            lane: se,
            revertLane: H.revertLane,
            gesture: H.gesture,
            action: H.action,
            hasEagerState: H.hasEagerState,
            eagerState: H.eagerState,
            next: null
          }, N === null ? (T = N = U, v = o) : N = N.next = U, vt.lanes |= se, ol |= se;
        H = H.next;
      } while (H !== null && H !== t);
      if (N === null ? v = o : N.next = T, !ma(o, e.memoizedState) && (Rn = !0, F && (n = ws, n !== null)))
        throw n;
      e.memoizedState = o, e.baseState = v, e.baseQueue = N, a.lastRenderedState = o;
    }
    return s === null && (a.lanes = 0), [e.memoizedState, a.dispatch];
  }
  function ad(e) {
    var t = Tn(), n = t.queue;
    if (n === null) throw Error(u(311));
    n.lastRenderedReducer = e;
    var a = n.dispatch, s = n.pending, o = t.memoizedState;
    if (s !== null) {
      n.pending = null;
      var v = s = s.next;
      do
        o = e(o, v.action), v = v.next;
      while (v !== s);
      ma(o, t.memoizedState) || (Rn = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
    }
    return [o, a];
  }
  function Rm(e, t, n) {
    var a = vt, s = Tn(), o = lt;
    if (o) {
      if (n === void 0) throw Error(u(407));
      n = n();
    } else n = t();
    var v = !ma(
      (Xt || s).memoizedState,
      n
    );
    if (v && (s.memoizedState = n, Rn = !0), s = s.queue, ld(zm.bind(null, a, s, e), [
      e
    ]), e = s.getSnapshot !== t || v || Cn !== null && (Cn.memoizedState.tag & 1) !== 0, zs(
      e ? 9 : 8,
      { destroy: void 0 },
      Dm.bind(null, a, s, n, t),
      null
    ), e) {
      if (a.flags |= 2048, $t === null) throw Error(u(349));
      o || (Tr & 127) !== 0 || Nm(a, t, n);
    }
    return n;
  }
  function Nm(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = vt.updateQueue, t === null ? (t = nc(), vt.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function Dm(e, t, n, a) {
    t.value = n, t.getSnapshot = a, Im(t) && jm(e);
  }
  function zm(e, t, n) {
    return n(function() {
      Im(t) && jm(e);
    });
  }
  function Im(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !ma(e, n);
    } catch {
      return !0;
    }
  }
  function jm(e) {
    var t = g(e, 2);
    t !== null && za(t, e, 2);
  }
  function id(e) {
    var t = va();
    if (typeof e == "function") {
      var n = e;
      if (e = n(), $l) {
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
      lastRenderedReducer: Ar,
      lastRenderedState: e
    }, t;
  }
  function Bm(e, t, n, a) {
    return e.baseState = n, nd(
      e,
      Xt,
      typeof a == "function" ? a : Ar
    );
  }
  function a0(e, t, n, a, s) {
    if (sc(e)) throw Error(u(485));
    if (e = t.action, e !== null) {
      var o = {
        payload: s,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(v) {
          o.listeners.push(v);
        }
      };
      je.T !== null ? n(!0) : o.isTransition = !1, a(o), n = t.pending, n === null ? (o.next = t.pending = o, Um(t, o)) : (o.next = n.next, t.pending = n.next = o);
    }
  }
  function Um(e, t) {
    var n = t.action, a = t.payload, s = e.state;
    if (t.isTransition) {
      var o = je.T, v = {};
      v.types = o !== null ? o.types : null, je.T = v;
      try {
        var T = n(s, a), N = je.S;
        N !== null && N(v, T), Lm(e, t, T);
      } catch (H) {
        rd(e, t, H);
      } finally {
        o !== null && v.types !== null && (o.types = v.types), je.T = o;
      }
    } else
      try {
        o = n(s, a), Lm(e, t, o);
      } catch (H) {
        rd(e, t, H);
      }
  }
  function Lm(e, t, n) {
    n !== null && typeof n == "object" && typeof n.then == "function" ? n.then(
      function(a) {
        Hm(e, t, a);
      },
      function(a) {
        return rd(e, t, a);
      }
    ) : Hm(e, t, n);
  }
  function Hm(e, t, n) {
    t.status = "fulfilled", t.value = n, qm(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, Um(e, n)));
  }
  function rd(e, t, n) {
    var a = e.pending;
    if (e.pending = null, a !== null) {
      a = a.next;
      do
        t.status = "rejected", t.reason = n, qm(t), t = t.next;
      while (t !== a);
    }
    e.action = null;
  }
  function qm(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function Ym(e, t) {
    return t;
  }
  function Vm(e, t) {
    if (lt) {
      var n = $t.formState;
      if (n !== null) {
        e: {
          var a = vt;
          if (lt) {
            if (pt) {
              t: {
                for (var s = pt, o = ln; s.nodeType !== 8; ) {
                  if (!o) {
                    s = null;
                    break t;
                  }
                  if (s = di(
                    s.nextSibling
                  ), s === null) {
                    s = null;
                    break t;
                  }
                }
                o = s.data, s = o === "F!" || o === "F" ? s : null;
              }
              if (s) {
                pt = di(
                  s.nextSibling
                ), a = s.data === "F!";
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
    return n = va(), n.memoizedState = n.baseState = t, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Ym,
      lastRenderedState: t
    }, n.queue = a, n = up.bind(
      null,
      vt,
      a
    ), a.dispatch = n, a = id(!1), o = fd.bind(
      null,
      vt,
      !1,
      a.queue
    ), a = va(), s = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, a.queue = s, n = a0.bind(
      null,
      vt,
      s,
      o,
      n
    ), s.dispatch = n, a.memoizedState = e, [t, n, !1];
  }
  function Km(e) {
    var t = Tn();
    return Gm(t, Xt, e);
  }
  function Gm(e, t, n) {
    if (t = nd(
      e,
      t,
      Ym
    )[0], e = ic(Ar)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var a = Ku(t);
      } catch (v) {
        throw v === Cs ? Qo : v;
      }
    else a = t;
    t = Tn();
    var s = t.queue, o = s.dispatch;
    return n !== t.memoizedState && (vt.flags |= 2048, zs(
      9,
      { destroy: void 0 },
      i0.bind(null, s, n),
      null
    )), [a, o, e];
  }
  function i0(e, t) {
    e.action = t;
  }
  function Xm(e) {
    var t = Tn(), n = Xt;
    if (n !== null)
      return Gm(t, n, e);
    Tn(), t = t.memoizedState, n = Tn();
    var a = n.queue.dispatch;
    return n.memoizedState = e, [t, a, !1];
  }
  function zs(e, t, n, a) {
    return e = { tag: e, create: n, deps: a, inst: t, next: null }, t = vt.updateQueue, t === null && (t = nc(), vt.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (a = n.next, n.next = e, e.next = a, t.lastEffect = e), e;
  }
  function Zm() {
    return Tn().memoizedState;
  }
  function rc(e, t, n, a) {
    var s = va();
    vt.flags |= e, s.memoizedState = zs(
      1 | t,
      { destroy: void 0 },
      n,
      a === void 0 ? null : a
    );
  }
  function lc(e, t, n, a) {
    var s = Tn();
    a = a === void 0 ? null : a;
    var o = s.memoizedState.inst;
    Xt !== null && a !== null && Pf(a, Xt.memoizedState.deps) ? s.memoizedState = zs(t, o, n, a) : (vt.flags |= e, s.memoizedState = zs(
      1 | t,
      o,
      n,
      a
    ));
  }
  function Qm(e, t) {
    rc(8390656, 8, e, t);
  }
  function ld(e, t) {
    lc(2048, 8, e, t);
  }
  function r0(e) {
    vt.flags |= 4;
    var t = vt.updateQueue;
    if (t === null)
      t = nc(), vt.updateQueue = t, t.events = [e];
    else {
      var n = t.events;
      n === null ? t.events = [e] : n.push(e);
    }
  }
  function $m(e) {
    var t = Tn().memoizedState;
    return r0({ ref: t, nextImpl: e }), function() {
      if ((qt & 2) !== 0) throw Error(u(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function Pm(e, t) {
    return lc(4, 2, e, t);
  }
  function Fm(e, t) {
    return lc(4, 4, e, t);
  }
  function Jm(e, t) {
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
  function Wm(e, t, n) {
    n = n != null ? n.concat([e]) : null, lc(4, 4, Jm.bind(null, t, e), n);
  }
  function sd() {
  }
  function ep(e, t) {
    var n = Tn();
    t = t === void 0 ? null : t;
    var a = n.memoizedState;
    return t !== null && Pf(t, a[1]) ? a[0] : (n.memoizedState = [e, t], e);
  }
  function tp(e, t) {
    var n = Tn();
    t = t === void 0 ? null : t;
    var a = n.memoizedState;
    if (t !== null && Pf(t, a[1]))
      return a[0];
    if (a = e(), $l) {
      bn(!0);
      try {
        e();
      } finally {
        bn(!1);
      }
    }
    return n.memoizedState = [a, t], a;
  }
  function ud(e, t, n) {
    return n === void 0 || (Tr & 1073741824) !== 0 && (wt & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = n, e = fv(), vt.lanes |= e, ol |= e, n);
  }
  function np(e, t, n, a) {
    return ma(n, t) ? n : al.current !== null ? (e = ud(e, n, a), ma(e, t) || (Rn = !0), e) : (Tr & 106) === 0 || (Tr & 1073741824) !== 0 && (wt & 261930) === 0 ? (Rn = !0, e.memoizedState = n) : (e = fv(), vt.lanes |= e, ol |= e, t);
  }
  function ap(e, t, n, a, s) {
    var o = tt.p;
    tt.p = o !== 0 && 8 > o ? o : 8;
    var v = je.T, T = {};
    T.types = v !== null ? v.types : null, je.T = T, fd(e, !1, t, n);
    try {
      var N = s(), H = je.S;
      if (H !== null && H(T, N), N !== null && typeof N == "object" && typeof N.then == "function") {
        var F = e0(
          N,
          a
        );
        Gu(
          e,
          t,
          F,
          $a(e)
        );
      } else
        Gu(
          e,
          t,
          a,
          $a(e)
        );
    } catch (se) {
      Gu(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: se },
        $a()
      );
    } finally {
      tt.p = o, v !== null && T.types !== null && (v.types = T.types), je.T = v;
    }
  }
  function l0() {
  }
  function od(e, t, n, a) {
    if (e.tag !== 5) throw Error(u(476));
    var s = ip(e).queue;
    ap(
      e,
      s,
      t,
      En,
      n === null ? l0 : function() {
        return rp(e), n(a);
      }
    );
  }
  function ip(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: En,
      baseState: En,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Ar,
        lastRenderedState: En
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
        lastRenderedReducer: Ar,
        lastRenderedState: n
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function rp(e) {
    var t = ip(e);
    t.next === null && (t = e.alternate.memoizedState), Gu(
      e,
      t.next.queue,
      {},
      $a()
    );
  }
  function cd() {
    return Pn(Ws);
  }
  function lp() {
    return Tn().memoizedState;
  }
  function sp() {
    return Tn().memoizedState;
  }
  function s0(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var n = $a();
          e = tl(n);
          var a = nl(t, e, n);
          a !== null && (za(a, t, n), Lu(a, t, n)), t = { cache: Uf() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function u0(e, t, n) {
    var a = $a();
    n = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, sc(e) ? op(t, n) : (n = p(e, t, n, a), n !== null && (za(n, e, a), cp(n, t, a)));
  }
  function up(e, t, n) {
    var a = $a();
    Gu(e, t, n, a);
  }
  function Gu(e, t, n, a) {
    var s = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (sc(e)) op(t, s);
    else {
      var o = e.alternate;
      if (e.lanes === 0 && (o === null || o.lanes === 0) && (o = t.lastRenderedReducer, o !== null))
        try {
          var v = t.lastRenderedState, T = o(v, n);
          if (s.hasEagerState = !0, s.eagerState = T, ma(T, v))
            return h(e, t, s, 0), $t === null && f(), !1;
        } catch {
        }
      if (n = p(e, t, s, a), n !== null)
        return za(n, e, a), cp(n, t, a), !0;
    }
    return !1;
  }
  function fd(e, t, n, a) {
    if (a = {
      lane: 2,
      revertLane: th(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, sc(e)) {
      if (t) throw Error(u(479));
    } else
      t = p(
        e,
        n,
        a,
        2
      ), t !== null && za(t, e, 2);
  }
  function sc(e) {
    var t = e.alternate;
    return e === vt || t !== null && t === vt;
  }
  function op(e, t) {
    Ns = ec = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function cp(e, t, n) {
    if ((n & 4194048) !== 0) {
      var a = t.lanes;
      a &= e.pendingLanes, n |= a, t.lanes = n, Ai(e, n);
    }
  }
  var uc = {
    readContext: Pn,
    use: ac,
    useCallback: yn,
    useContext: yn,
    useEffect: yn,
    useImperativeHandle: yn,
    useLayoutEffect: yn,
    useInsertionEffect: yn,
    useMemo: yn,
    useReducer: yn,
    useRef: yn,
    useState: yn,
    useDebugValue: yn,
    useDeferredValue: yn,
    useTransition: yn,
    useSyncExternalStore: yn,
    useId: yn,
    useHostTransitionStatus: yn,
    useFormState: yn,
    useActionState: yn,
    useOptimistic: yn,
    useMemoCache: yn,
    useCacheRefresh: yn,
    useEffectEvent: yn
  }, fp = {
    readContext: Pn,
    use: ac,
    useCallback: function(e, t) {
      return va().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: Pn,
    useEffect: Qm,
    useImperativeHandle: function(e, t, n) {
      n = n != null ? n.concat([e]) : null, rc(
        4194308,
        4,
        Jm.bind(null, t, e),
        n
      );
    },
    useLayoutEffect: function(e, t) {
      return rc(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      rc(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var n = va();
      t = t === void 0 ? null : t;
      var a = e();
      if ($l) {
        bn(!0);
        try {
          e();
        } finally {
          bn(!1);
        }
      }
      return n.memoizedState = [a, t], a;
    },
    useReducer: function(e, t, n) {
      var a = va();
      if (n !== void 0) {
        var s = n(t);
        if ($l) {
          bn(!0);
          try {
            n(t);
          } finally {
            bn(!1);
          }
        }
      } else s = t;
      return a.memoizedState = a.baseState = s, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: s
      }, a.queue = e, e = e.dispatch = u0.bind(
        null,
        vt,
        e
      ), [a.memoizedState, e];
    },
    useRef: function(e) {
      var t = va();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = id(e);
      var t = e.queue, n = up.bind(null, vt, t);
      return t.dispatch = n, [e.memoizedState, n];
    },
    useDebugValue: sd,
    useDeferredValue: function(e, t) {
      var n = va();
      return ud(n, e, t);
    },
    useTransition: function() {
      var e = id(!1);
      return e = ap.bind(
        null,
        vt,
        e.queue,
        !0,
        !1
      ), va().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, n) {
      var a = vt, s = va();
      if (lt) {
        if (n === void 0)
          throw Error(u(407));
        n = n();
      } else {
        if (n = t(), $t === null)
          throw Error(u(349));
        (wt & 127) !== 0 || Nm(a, t, n);
      }
      s.memoizedState = n;
      var o = { value: n, getSnapshot: t };
      return s.queue = o, Qm(zm.bind(null, a, o, e), [
        e
      ]), a.flags |= 2048, zs(
        9,
        { destroy: void 0 },
        Dm.bind(
          null,
          a,
          o,
          n,
          t
        ),
        null
      ), n;
    },
    useId: function() {
      var e = va(), t = $t.identifierPrefix;
      if (lt) {
        var n = Ue, a = Ve;
        n = (a & ~(1 << 32 - Ce(a) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = tc++, 0 < n && (t += "H" + n.toString(32)), t += "_";
      } else
        n = t0++, t = "_" + t + "r_" + n.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: cd,
    useFormState: Vm,
    useActionState: Vm,
    useOptimistic: function(e) {
      var t = va();
      t.memoizedState = t.baseState = e;
      var n = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = n, t = fd.bind(
        null,
        vt,
        !0,
        n
      ), n.dispatch = t, [e, t];
    },
    useMemoCache: td,
    useCacheRefresh: function() {
      return va().memoizedState = s0.bind(
        null,
        vt
      );
    },
    useEffectEvent: function(e) {
      var t = va(), n = { impl: e };
      return t.memoizedState = n, function() {
        if ((qt & 2) !== 0)
          throw Error(u(440));
        return n.impl.apply(void 0, arguments);
      };
    }
  }, dp = {
    readContext: Pn,
    use: ac,
    useCallback: ep,
    useContext: Pn,
    useEffect: ld,
    useImperativeHandle: Wm,
    useInsertionEffect: Pm,
    useLayoutEffect: Fm,
    useMemo: tp,
    useReducer: ic,
    useRef: Zm,
    useState: function() {
      return ic(Ar);
    },
    useDebugValue: sd,
    useDeferredValue: function(e, t) {
      var n = Tn();
      return np(
        n,
        Xt.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = ic(Ar)[0], t = Tn().memoizedState;
      return [
        typeof e == "boolean" ? e : Ku(e),
        t
      ];
    },
    useSyncExternalStore: Rm,
    useId: lp,
    useHostTransitionStatus: cd,
    useFormState: Km,
    useActionState: Km,
    useOptimistic: function(e, t) {
      var n = Tn();
      return Bm(n, Xt, e, t);
    },
    useMemoCache: td,
    useCacheRefresh: sp,
    useEffectEvent: $m
  }, o0 = {
    readContext: Pn,
    use: ac,
    useCallback: ep,
    useContext: Pn,
    useEffect: ld,
    useImperativeHandle: Wm,
    useInsertionEffect: Pm,
    useLayoutEffect: Fm,
    useMemo: tp,
    useReducer: ad,
    useRef: Zm,
    useState: function() {
      return ad(Ar);
    },
    useDebugValue: sd,
    useDeferredValue: function(e, t) {
      var n = Tn();
      return Xt === null ? ud(n, e, t) : np(
        n,
        Xt.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = ad(Ar)[0], t = Tn().memoizedState;
      return [
        typeof e == "boolean" ? e : Ku(e),
        t
      ];
    },
    useSyncExternalStore: Rm,
    useId: lp,
    useHostTransitionStatus: cd,
    useFormState: Xm,
    useActionState: Xm,
    useOptimistic: function(e, t) {
      var n = Tn();
      return Xt !== null ? Bm(n, Xt, e, t) : (n.baseState = e, [e, n.queue.dispatch]);
    },
    useMemoCache: td,
    useCacheRefresh: sp,
    useEffectEvent: $m
  };
  function dd(e, t, n, a) {
    t = e.memoizedState, n = n(a, t), n = n == null ? t : Ae({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var hd = {
    enqueueSetState: function(e, t, n) {
      e = e._reactInternals;
      var a = $a(), s = tl(a);
      s.payload = t, n != null && (s.callback = n), t = nl(e, s, a), t !== null && (za(t, e, a), Lu(t, e, a));
    },
    enqueueReplaceState: function(e, t, n) {
      e = e._reactInternals;
      var a = $a(), s = tl(a);
      s.tag = 1, s.payload = t, n != null && (s.callback = n), t = nl(e, s, a), t !== null && (za(t, e, a), Lu(t, e, a));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var n = $a(), a = tl(n);
      a.tag = 2, t != null && (a.callback = t), t = nl(e, a, n), t !== null && (za(t, e, n), Lu(t, e, n));
    }
  };
  function hp(e, t, n, a, s, o, v) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(a, o, v) : t.prototype && t.prototype.isPureReactComponent ? !Bl(n, a) || !Bl(s, o) : !0;
  }
  function mp(e, t, n, a) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, a), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, a), t.state !== e && hd.enqueueReplaceState(t, t.state, null);
  }
  function Pl(e, t) {
    var n = t;
    if ("ref" in t) {
      n = {};
      for (var a in t)
        a !== "ref" && (n[a] = t[a]);
    }
    if (e = e.defaultProps) {
      n === t && (n = Ae({}, n));
      for (var s in e)
        n[s] === void 0 && (n[s] = e[s]);
    }
    return n;
  }
  function pp(e) {
    Os(e);
  }
  function vp(e) {
    console.error(e);
  }
  function yp(e) {
    Os(e);
  }
  function oc(e, t) {
    try {
      var n = e.onUncaughtError;
      n(t.value, { componentStack: t.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function gp(e, t, n) {
    try {
      var a = e.onCaughtError;
      a(n.value, {
        componentStack: n.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (s) {
      setTimeout(function() {
        throw s;
      });
    }
  }
  function md(e, t, n) {
    return n = tl(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
      oc(e, t);
    }, n;
  }
  function bp(e) {
    return e = tl(e), e.tag = 3, e;
  }
  function _p(e, t, n, a) {
    var s = n.type.getDerivedStateFromError;
    if (typeof s == "function") {
      var o = a.value;
      e.payload = function() {
        return s(o);
      }, e.callback = function() {
        gp(t, n, a);
      };
    }
    var v = n.stateNode;
    v !== null && typeof v.componentDidCatch == "function" && (e.callback = function() {
      gp(t, n, a), typeof s != "function" && (cl === null ? cl = /* @__PURE__ */ new Set([this]) : cl.add(this));
      var T = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: T !== null ? T : ""
      });
    });
  }
  function c0(e, t, n, a, s) {
    if (n.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (t = n.alternate, t !== null && Yl(
        t,
        n,
        s,
        !0
      ), n = Fn.current, n !== null) {
        switch (n.tag) {
          case 31:
          case 13:
          case 19:
            return ua === null ? Cc() : n.alternate === null && gn === 0 && (gn = 3), n.flags &= -257, n.flags |= 65536, n.lanes = s, a === $o ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = /* @__PURE__ */ new Set([a]) : t.add(a), Jd(e, a, s)), !1;
          case 22:
            return n.flags |= 65536, a === $o ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = /* @__PURE__ */ new Set([a]) : n.add(a)), Jd(e, a, s)), !1;
        }
        throw Error(u(435, n.tag));
      }
      return Jd(e, a, s), Cc(), !1;
    }
    if (lt)
      return t = Fn.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = s, a !== xn && (e = Error(u(422), { cause: a }), zu(ie(e, n)))) : (a !== xn && (t = Error(u(423), {
        cause: a
      }), zu(
        ie(t, n)
      )), e = e.current.alternate, e.flags |= 65536, s &= -s, e.lanes |= s, a = ie(a, n), s = md(
        e.stateNode,
        a,
        s
      ), Kf(e, s), gn !== 4 && (gn = 2)), !1;
    var o = Error(u(520), { cause: a });
    if (o = ie(o, n), Wu === null ? Wu = [o] : Wu.push(o), gn !== 4 && (gn = 2), t === null) return !0;
    a = ie(a, n), n = t;
    do {
      switch (n.tag) {
        case 3:
          return n.flags |= 65536, e = s & -s, n.lanes |= e, e = md(n.stateNode, a, e), Kf(n, e), !1;
        case 1:
          if (t = n.type, o = n.stateNode, (n.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || o !== null && typeof o.componentDidCatch == "function" && (cl === null || !cl.has(o))))
            return n.flags |= 65536, s &= -s, n.lanes |= s, s = bp(s), _p(
              s,
              e,
              n,
              a
            ), Kf(n, s), !1;
          break;
        case 22:
          if (n.memoizedState !== null)
            return n.flags |= 65536, !1;
      }
      n = n.return;
    } while (n !== null);
    return !1;
  }
  var pd = Error(u(461)), Rn = !1;
  function Hn(e, t, n, a) {
    t.child = e === null ? Am(t, null, n, a) : Ql(
      t,
      e.child,
      n,
      a
    );
  }
  function Sp(e, t, n, a, s) {
    n = n.render;
    var o = t.ref;
    if ("ref" in a) {
      var v = {};
      for (var T in a)
        T !== "ref" && (v[T] = a[T]);
    } else v = a;
    return Vl(t), a = Ff(
      e,
      t,
      n,
      v,
      o,
      s
    ), T = Jf(), e !== null && !Rn ? (Wf(e, t, s), Er(e, t, s)) : (lt && T && Lt(t), t.flags |= 1, Hn(e, t, a, s), t.child);
  }
  function xp(e, t, n, a, s) {
    if (e === null) {
      var o = n.type;
      return typeof o == "function" && !Y(o) && o.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = o, Tp(
        e,
        t,
        o,
        a,
        s
      )) : (e = ue(
        n.type,
        null,
        a,
        t,
        t.mode,
        s
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (o = e.child, !Td(e, s)) {
      var v = o.memoizedProps;
      if (n = n.compare, n = n !== null ? n : Bl, n(v, a) && e.ref === t.ref)
        return Er(e, t, s);
    }
    return t.flags |= 1, e = Z(o, a), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Tp(e, t, n, a, s) {
    if (e !== null) {
      var o = e.memoizedProps;
      if (Bl(o, a) && e.ref === t.ref)
        if (Rn = !1, t.pendingProps = a = o, Td(e, s))
          (e.flags & 131072) !== 0 && (Rn = !0);
        else
          return t.lanes = e.lanes, Er(e, t, s);
    }
    return vd(
      e,
      t,
      n,
      a,
      s
    );
  }
  function Ap(e, t, n, a) {
    var s = a.children, o = e !== null ? e.memoizedState : null;
    if (e === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), a.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (o = o !== null ? o.baseLanes | n : n, e !== null) {
          for (a = t.child = e.child, s = 0; a !== null; )
            s = s | a.lanes | a.childLanes, a = a.sibling;
          a = s & ~o;
        } else a = 0, t.child = null;
        return Ep(
          e,
          t,
          o,
          n,
          a
        );
      }
      if ((n & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && Zo(
          t,
          o !== null ? o.cachePool : null
        ), o !== null ? km(t, o) : Xf(), Om(t);
      else
        return a = t.lanes = 536870912, Ep(
          e,
          t,
          o !== null ? o.baseLanes | n : n,
          n,
          a
        );
    } else
      o !== null ? (Zo(t, o.cachePool), km(t, o), rl(), t.memoizedState = null) : (e !== null && Zo(t, null), Xf(), rl());
    return Hn(e, t, s, n), t.child;
  }
  function Xu(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function Ep(e, t, n, a, s) {
    var o = Hf();
    return o = o === null ? null : { parent: wn._currentValue, pool: o }, t.memoizedState = {
      baseLanes: n,
      cachePool: o
    }, e !== null && Zo(t, null), Xf(), Om(t), e !== null && Yl(e, t, a, !0), t.childLanes = s, null;
  }
  function cc(e, t) {
    return t = fc(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function Mp(e, t, n) {
    return Ql(t, e.child, null, n), e = cc(t, t.pendingProps), e.flags |= 2, Ga(t), t.memoizedState = null, e;
  }
  function f0(e, t, n) {
    var a = t.pendingProps, s = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (lt) {
        if (a.mode === "hidden")
          return e = cc(t, a), t.lanes = 536870912, e.memoizedState = { baseLanes: 0, cachePool: null }, Xu(null, e);
        if (Qf(t), (e = pt) ? (e = Jv(
          e,
          ln
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: dt !== null ? { id: Ve, overflow: Ue } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = te(e), n.return = t, t.child = n, Ht = t, pt = null)) : e = null, e === null) throw sa(t);
        return t.lanes = 536870912, null;
      }
      return cc(t, a);
    }
    var o = e.memoizedState;
    if (o !== null) {
      var v = o.dehydrated;
      if (Qf(t), s)
        if (t.flags & 256)
          t.flags &= -257, t = Mp(
            e,
            t,
            n
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(u(558));
      else if (Rn || Yl(e, t, n, !1), s = (n & e.childLanes) !== 0, Rn || s) {
        if (al.current === null) {
          if (a = $t, a !== null && (v = os(a, n), v !== 0 && v !== o.retryLane))
            throw o.retryLane = v, g(e, v), za(a, e, v), pd;
          Cc();
        }
        t = Mp(
          e,
          t,
          n
        );
      } else
        e = o.treeContext, pt = di(v.nextSibling), Ht = t, lt = !0, rn = null, ln = !1, e !== null && vn(t, e), t = cc(t, a), t.flags |= 134221824;
      return t;
    }
    return e = Z(e.child, {
      mode: a.mode,
      children: a.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function Is(e, t) {
    var n = t.ref;
    if (n === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof n != "function" && typeof n != "object")
        throw Error(u(284));
      (e === null || e.ref !== n) && (t.flags |= 4194816);
    }
  }
  function vd(e, t, n, a, s) {
    return Vl(t), n = Ff(
      e,
      t,
      n,
      a,
      void 0,
      s
    ), a = Jf(), e !== null && !Rn ? (Wf(e, t, s), Er(e, t, s)) : (lt && a && Lt(t), t.flags |= 1, Hn(e, t, n, s), t.child);
  }
  function kp(e, t, n, a, s, o) {
    return Vl(t), t.updateQueue = null, n = Cm(
      t,
      a,
      n,
      s
    ), wm(e), a = Jf(), e !== null && !Rn ? (Wf(e, t, o), Er(e, t, o)) : (lt && a && Lt(t), t.flags |= 1, Hn(e, t, n, o), t.child);
  }
  function Op(e, t, n, a, s) {
    if (Vl(t), t.stateNode === null) {
      var o = k, v = n.contextType;
      typeof v == "object" && v !== null && (o = Pn(v)), o = new n(a, o), t.memoizedState = o.state !== null && o.state !== void 0 ? o.state : null, o.updater = hd, t.stateNode = o, o._reactInternals = t, o = t.stateNode, o.props = a, o.state = t.memoizedState, o.refs = {}, Yf(t), v = n.contextType, o.context = typeof v == "object" && v !== null ? Pn(v) : k, o.state = t.memoizedState, v = n.getDerivedStateFromProps, typeof v == "function" && (dd(
        t,
        n,
        v,
        a
      ), o.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof o.getSnapshotBeforeUpdate == "function" || typeof o.UNSAFE_componentWillMount != "function" && typeof o.componentWillMount != "function" || (v = o.state, typeof o.componentWillMount == "function" && o.componentWillMount(), typeof o.UNSAFE_componentWillMount == "function" && o.UNSAFE_componentWillMount(), v !== o.state && hd.enqueueReplaceState(o, o.state, null), qu(t, a, o, s), Hu(), o.state = t.memoizedState), typeof o.componentDidMount == "function" && (t.flags |= 4194308), a = !0;
    } else if (e === null) {
      o = t.stateNode;
      var T = t.memoizedProps, N = Pl(n, T);
      o.props = N;
      var H = o.context, F = n.contextType;
      v = k, typeof F == "object" && F !== null && (v = Pn(F));
      var se = n.getDerivedStateFromProps;
      F = typeof se == "function" || typeof o.getSnapshotBeforeUpdate == "function", T = t.pendingProps !== T, F || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (T || H !== v) && mp(
        t,
        o,
        a,
        v
      ), el = !1;
      var U = t.memoizedState;
      o.state = U, qu(t, a, o, s), Hu(), H = t.memoizedState, T || U !== H || el ? (typeof se == "function" && (dd(
        t,
        n,
        se,
        a
      ), H = t.memoizedState), (N = el || hp(
        t,
        n,
        N,
        a,
        U,
        H,
        v
      )) ? (F || typeof o.UNSAFE_componentWillMount != "function" && typeof o.componentWillMount != "function" || (typeof o.componentWillMount == "function" && o.componentWillMount(), typeof o.UNSAFE_componentWillMount == "function" && o.UNSAFE_componentWillMount()), typeof o.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof o.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = a, t.memoizedState = H), o.props = a, o.state = H, o.context = v, a = N) : (typeof o.componentDidMount == "function" && (t.flags |= 4194308), a = !1);
    } else {
      o = t.stateNode, Vf(e, t), v = t.memoizedProps, F = Pl(n, v), o.props = F, se = t.pendingProps, U = o.context, H = n.contextType, N = k, typeof H == "object" && H !== null && (N = Pn(H)), T = n.getDerivedStateFromProps, (H = typeof T == "function" || typeof o.getSnapshotBeforeUpdate == "function") || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (v !== se || U !== N) && mp(
        t,
        o,
        a,
        N
      ), el = !1, U = t.memoizedState, o.state = U, qu(t, a, o, s), Hu();
      var Q = t.memoizedState;
      v !== se || U !== Q || el || e !== null && e.dependencies !== null && Go(e.dependencies) ? (typeof T == "function" && (dd(
        t,
        n,
        T,
        a
      ), Q = t.memoizedState), (F = el || hp(
        t,
        n,
        F,
        a,
        U,
        Q,
        N
      ) || e !== null && e.dependencies !== null && Go(e.dependencies)) ? (H || typeof o.UNSAFE_componentWillUpdate != "function" && typeof o.componentWillUpdate != "function" || (typeof o.componentWillUpdate == "function" && o.componentWillUpdate(a, Q, N), typeof o.UNSAFE_componentWillUpdate == "function" && o.UNSAFE_componentWillUpdate(
        a,
        Q,
        N
      )), typeof o.componentDidUpdate == "function" && (t.flags |= 4), typeof o.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof o.componentDidUpdate != "function" || v === e.memoizedProps && U === e.memoizedState || (t.flags |= 4), typeof o.getSnapshotBeforeUpdate != "function" || v === e.memoizedProps && U === e.memoizedState || (t.flags |= 1024), t.memoizedProps = a, t.memoizedState = Q), o.props = a, o.state = Q, o.context = N, a = F) : (typeof o.componentDidUpdate != "function" || v === e.memoizedProps && U === e.memoizedState || (t.flags |= 4), typeof o.getSnapshotBeforeUpdate != "function" || v === e.memoizedProps && U === e.memoizedState || (t.flags |= 1024), a = !1);
    }
    return o = a, Is(e, t), a = (t.flags & 128) !== 0, o || a ? (o = t.stateNode, n = a && typeof n.getDerivedStateFromError != "function" ? null : o.render(), t.flags |= 1, e !== null && a ? (t.child = Ql(
      t,
      e.child,
      null,
      s
    ), t.child = Ql(
      t,
      null,
      n,
      s
    )) : Hn(e, t, n, s), t.memoizedState = o.state, e = t.child) : e = Er(
      e,
      t,
      s
    ), e;
  }
  function wp(e, t, n, a) {
    return Hl(), t.flags |= 256, Hn(e, t, n, a), t.child;
  }
  var yd = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function gd(e) {
    return { baseLanes: e, cachePool: gm() };
  }
  function bd(e, t, n) {
    return e = e !== null ? e.childLanes & ~n : 0, t && (e |= Qa), e;
  }
  function Cp(e, t, n) {
    var a = t.pendingProps, s = !1, o = (t.flags & 128) !== 0, v;
    if ((v = o) || (v = e !== null && e.memoizedState === null ? !1 : (Jn.current & 2) !== 0), v && (s = !0, t.flags &= -129), v = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (lt) {
        if (s ? il(t) : rl(), (e = pt) ? (e = Jv(
          e,
          ln
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: dt !== null ? { id: Ve, overflow: Ue } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = te(e), n.return = t, t.child = n, Ht = t, pt = null)) : e = null, e === null) throw sa(t);
        return gh(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return o = a.children, a = a.fallback, s ? (rl(), s = t.mode, o = fc(
        { mode: "hidden", children: o },
        s
      ), a = q(
        a,
        s,
        n,
        null
      ), o.return = t, a.return = t, o.sibling = a, t.child = o, a = t.child, a.memoizedState = gd(n), a.childLanes = bd(
        e,
        v,
        n
      ), t.memoizedState = yd, Xu(null, a)) : (il(t), _d(t, o));
    }
    var T = e.memoizedState;
    if (T !== null) {
      var N = T.dehydrated;
      if (N !== null)
        return d0(
          e,
          t,
          o,
          v,
          a,
          N,
          T,
          n
        );
    }
    return s ? (rl(), s = a.fallback, o = t.mode, T = e.child, N = T.sibling, a = Z(T, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = T.subtreeFlags & 1206910976, N !== null ? s = Z(N, s) : (s = q(
      s,
      o,
      n,
      null
    ), s.flags |= 2), s.return = t, a.return = t, a.sibling = s, t.child = a, Xu(null, a), a = t.child, s = e.child.memoizedState, s === null ? s = gd(n) : (o = s.cachePool, o !== null ? (T = wn._currentValue, o = o.parent !== T ? { parent: T, pool: T } : o) : o = gm(), s = {
      baseLanes: s.baseLanes | n,
      cachePool: o
    }), a.memoizedState = s, a.childLanes = bd(
      e,
      v,
      n
    ), t.memoizedState = yd, Xu(e.child, a)) : (il(t), n = e.child, e = n.sibling, n = Z(n, {
      mode: "visible",
      children: a.children
    }), n.return = t, n.sibling = null, e !== null && (v = t.deletions, v === null ? (t.deletions = [e], t.flags |= 16) : v.push(e)), t.child = n, t.memoizedState = null, n);
  }
  function _d(e, t) {
    return t = fc(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function fc(e, t) {
    return e = z(22, e, null, t), e.lanes = 0, e;
  }
  function dc(e, t, n) {
    return Ql(t, e.child, null, n), e = _d(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function d0(e, t, n, a, s, o, v, T) {
    if (n)
      return t.flags & 256 ? (il(t), t.flags &= -257, dc(
        e,
        t,
        T
      )) : t.memoizedState !== null ? (rl(), t.child = e.child, t.flags |= 128, null) : (rl(), o = s.fallback, v = t.mode, s = fc(
        { mode: "visible", children: s.children },
        v
      ), o = q(
        o,
        v,
        T,
        null
      ), o.flags |= 2, s.return = t, o.return = t, s.sibling = o, t.child = s, Ql(t, e.child, null, T), s = t.child, s.memoizedState = gd(T), s.childLanes = bd(
        e,
        a,
        T
      ), t.memoizedState = yd, Xu(null, s));
    if (il(t), gh(o)) {
      if (a = o.nextSibling && o.nextSibling.dataset, a) var N = a.dgst;
      return a = N, a !== "" && (s = Error(u(419)), s.stack = "", s.digest = a, zu({ value: s, source: null, stack: null })), dc(
        e,
        t,
        T
      );
    }
    if (Rn || Yl(e, t, T, !1), a = (T & e.childLanes) !== 0, Rn || a) {
      if (al.current !== null)
        return dc(
          e,
          t,
          T
        );
      if (a = $t, a !== null && (s = os(
        a,
        T
      ), s !== 0 && s !== v.retryLane))
        throw v.retryLane = s, g(e, s), za(a, e, s), pd;
      return yh(o) || Cc(), dc(
        e,
        t,
        T
      );
    }
    return yh(o) ? (t.flags |= 192, t.child = e.child, null) : (e = v.treeContext, pt = di(o.nextSibling), Ht = t, lt = !0, rn = null, ln = !1, e !== null && vn(t, e), t = _d(
      t,
      s.children
    ), t.flags |= 134221824, t);
  }
  function Rp(e, t, n) {
    e.lanes |= t;
    var a = e.alternate;
    a !== null && (a.lanes |= t), Ko(e.return, t, n);
  }
  function Np(e) {
    for (var t = null; e !== null; ) {
      var n = e.alternate;
      n !== null && Wo(n) === null && (t = e), e = e.sibling;
    }
    return t;
  }
  function hc(e, t, n, a, s, o) {
    var v = e.memoizedState;
    v === null ? e.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: n,
      tailMode: s,
      treeForkCount: o
    } : (v.isBackwards = t, v.rendering = null, v.renderingStartTime = 0, v.last = a, v.tail = n, v.tailMode = s, v.treeForkCount = o);
  }
  function Sd(e) {
    var t = e.child;
    for (e.child = null; t !== null; ) {
      var n = t.sibling;
      t.sibling = e.child, e.child = t, t = n;
    }
  }
  function xd(e, t, n) {
    var a = t.pendingProps, s = a.revealOrder, o = a.tail;
    a = a.children;
    var v = Jn.current;
    if (t.flags & 128)
      return Yu(t, v), null;
    var T = (v & 2) !== 0;
    if (T ? (v = v & 1 | 2, t.flags |= 128) : v &= 1, Yu(t, v), s === "backwards" && e !== null ? (Sd(e), Hn(e, t, a, n), Sd(e)) : Hn(e, t, a, n), a = lt ? xe : 0, !T && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && Rp(e, n, t);
        else if (e.tag === 19)
          Rp(e, n, t);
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
    switch (s) {
      case "backwards":
        n = Np(t.child), n === null ? (s = t.child, t.child = null) : (s = n.sibling, n.sibling = null, Sd(t)), hc(
          t,
          !0,
          s,
          null,
          o,
          a
        );
        break;
      case "unstable_legacy-backwards":
        for (n = null, s = t.child, t.child = null; s !== null; ) {
          if (e = s.alternate, e !== null && Wo(e) === null) {
            t.child = s;
            break;
          }
          e = s.sibling, s.sibling = n, n = s, s = e;
        }
        hc(
          t,
          !0,
          n,
          null,
          o,
          a
        );
        break;
      case "together":
        hc(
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
        n = Np(t.child), n === null ? (s = t.child, t.child = null) : (s = n.sibling, n.sibling = null), hc(
          t,
          !1,
          s,
          n,
          o,
          a
        );
    }
    return t.child;
  }
  function Dp(e, t, n) {
    var a = t.pendingProps;
    return Jr(t, t.type, a.value), Hn(e, t, a.children, n), t.child;
  }
  function Er(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), ol |= t.lanes, (n & t.childLanes) === 0)
      if (e !== null) {
        if (Yl(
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
  function Td(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && Go(e)));
  }
  function h0(e, t, n) {
    switch (t.tag) {
      case 3:
        ft(t, t.stateNode.containerInfo), Jr(t, wn, e.memoizedState.cache), Hl();
        break;
      case 27:
      case 5:
        yi(t);
        break;
      case 4:
        ft(t, t.stateNode.containerInfo);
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
          return t.flags |= 128, Qf(t), null;
        break;
      case 13:
        var a = t.memoizedState;
        if (a !== null) {
          if (a.dehydrated !== null)
            return il(t), t.flags |= 128, null;
          a = Yl(
            e,
            t,
            n,
            !1
          );
          var s = t.child.childLanes;
          return a || (n & s) !== 0 ? Cp(e, t, n) : (il(t), e = Er(
            e,
            t,
            n
          ), e !== null ? e.sibling : null);
        }
        il(t);
        break;
      case 19:
        if (t.flags & 128)
          return xd(
            e,
            t,
            n
          );
        if (s = (e.flags & 128) !== 0, a = (n & t.childLanes) !== 0, a || (Yl(
          e,
          t,
          n,
          !1
        ), a = (n & t.childLanes) !== 0), s) {
          if (a)
            return xd(
              e,
              t,
              n
            );
          t.flags |= 128;
        }
        if (s = t.memoizedState, s !== null && (s.rendering = null, s.tail = null, s.lastEffect = null), Yu(t, Jn.current), a) break;
        return null;
      case 22:
        return t.lanes = 0, Ap(
          e,
          t,
          n,
          t.pendingProps
        );
      case 24:
        Jr(t, wn, e.memoizedState.cache);
    }
    return Er(e, t, n);
  }
  function zp(e, t, n) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        Rn = !0;
      else {
        if (!Td(e, n) && (t.flags & 128) === 0)
          return Rn = !1, h0(
            e,
            t,
            n
          );
        Rn = (e.flags & 131072) !== 0;
      }
    else
      Rn = !1, lt && (t.flags & 1048576) !== 0 && it(t, xe, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var a = t.pendingProps;
          if (e = Xl(t.elementType), t.type = e, typeof e == "function")
            Y(e) ? (a = Pl(e, a), t.tag = 1, t = Op(
              null,
              t,
              e,
              a,
              n
            )) : (t.tag = 0, t = vd(
              null,
              t,
              e,
              a,
              n
            ));
          else {
            if (e != null) {
              var s = e.$$typeof;
              if (s === pe) {
                t.tag = 11, t = Sp(
                  null,
                  t,
                  e,
                  a,
                  n
                );
                break e;
              } else if (s === Se) {
                t.tag = 14, t = xp(
                  null,
                  t,
                  e,
                  a,
                  n
                );
                break e;
              } else if (s === Ye) {
                t.tag = 10, t.type = e, t = Dp(
                  null,
                  t,
                  n
                );
                break e;
              }
            }
            throw t = Fe(e) || e, Error(u(306, t, ""));
          }
        }
        return t;
      case 0:
        return vd(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 1:
        return a = t.type, s = Pl(
          a,
          t.pendingProps
        ), Op(
          e,
          t,
          a,
          s,
          n
        );
      case 3:
        e: {
          if (ft(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(u(387));
          a = t.pendingProps;
          var o = t.memoizedState;
          s = o.element, Vf(e, t), qu(t, a, null, n);
          var v = t.memoizedState;
          if (a = v.cache, Jr(t, wn, a), a !== o.cache && Bf(
            t,
            [wn],
            n,
            !0
          ), Hu(), a = v.element, o.isDehydrated)
            if (o = {
              element: a,
              isDehydrated: !1,
              cache: v.cache
            }, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
              t = wp(
                e,
                t,
                a,
                n
              );
              break e;
            } else if (a !== s) {
              s = ie(
                Error(u(424)),
                t
              ), zu(s), t = wp(
                e,
                t,
                a,
                n
              );
              break e;
            } else
              for (e = t.stateNode.containerInfo, e.nodeType === 9 ? e = e.body : e = e.nodeName === "HTML" ? e.ownerDocument.body : e, pt = di(e.firstChild), Ht = t, lt = !0, rn = null, ln = !0, n = Am(
                t,
                null,
                a,
                n
              ), t.child = n; n; )
                n.flags = n.flags & -3 | 134221824, n = n.sibling;
          else {
            if (Hl(), a === s) {
              t = Er(
                e,
                t,
                n
              );
              break e;
            }
            Hn(e, t, a, n);
          }
          t = t.child;
        }
        return t;
      case 26:
        return Is(e, t), e === null ? (n = ry(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = n : lt || (t.stateNode = Uv(
          t.type,
          t.pendingProps,
          Tt.current,
          t
        )) : t.memoizedState = ry(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return yi(t), e === null && lt && (a = t.stateNode = ty(
          t.type,
          t.pendingProps,
          Tt.current
        ), Ht = t, ln = !0, s = pt, hl(t.type) ? (bh = s, pt = di(a.firstChild)) : pt = s), Hn(
          e,
          t,
          t.pendingProps.children,
          n
        ), Is(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && lt && ((s = a = pt) && (a = sb(
          a,
          t.type,
          t.pendingProps,
          ln
        ), a !== null ? (t.stateNode = a, Ht = t, pt = di(a.firstChild), ln = !1, s = !0) : s = !1), s || sa(t)), yi(t), s = t.type, o = t.pendingProps, v = e !== null ? e.memoizedProps : null, a = o.children, ch(s, o) ? a = null : v !== null && ch(s, v) && (t.flags |= 32), t.memoizedState !== null && (s = Ff(
          e,
          t,
          n0,
          null,
          null,
          n
        ), Ws._currentValue = s), Is(e, t), Hn(e, t, a, n), t.child;
      case 6:
        return e === null && lt && ((e = n = pt) && (n = ub(
          n,
          t.pendingProps,
          ln
        ), n !== null ? (t.stateNode = n, Ht = t, pt = null, e = !0) : e = !1), e || sa(t)), null;
      case 13:
        return Cp(e, t, n);
      case 4:
        return ft(
          t,
          t.stateNode.containerInfo
        ), a = t.pendingProps, e === null ? t.child = Ql(
          t,
          null,
          a,
          n
        ) : Hn(e, t, a, n), t.child;
      case 11:
        return Sp(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 7:
        return a = t.pendingProps, Is(e, t), Hn(e, t, a, n), t.child;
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
        return Dp(e, t, n);
      case 9:
        return s = t.type._context, a = t.pendingProps.children, Vl(t), s = Pn(s), a = a(s), t.flags |= 1, Hn(e, t, a, n), t.child;
      case 14:
        return xp(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 15:
        return Tp(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 19:
        return xd(e, t, n);
      case 31:
        return f0(e, t, n);
      case 22:
        return Ap(
          e,
          t,
          n,
          t.pendingProps
        );
      case 24:
        return Vl(t), a = Pn(wn), e === null ? (s = Hf(), s === null && (s = $t, o = Uf(), s.pooledCache = o, o.refCount++, o !== null && (s.pooledCacheLanes |= n), s = o), t.memoizedState = { parent: a, cache: s }, Yf(t), Jr(t, wn, s)) : ((e.lanes & n) !== 0 && (Vf(e, t), qu(t, null, null, n), Hu()), s = e.memoizedState, o = t.memoizedState, s.parent !== a ? (s = { parent: a, cache: a }, t.memoizedState = s, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = s), Jr(t, wn, a)) : (a = o.cache, Jr(t, wn, a), a !== s.cache && Bf(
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
        }), a = t.pendingProps, a.name != null && a.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : lt && Lt(t), e !== null && e.memoizedProps.name !== a.name ? t.flags |= 4194816 : Is(e, t), Hn(e, t, a.children, n), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(u(156, t.tag));
  }
  function Mr(e) {
    e.flags |= 4;
  }
  function Ad(e, t, n, a, s) {
    var o;
    if ((o = (e.mode & 32) !== 0) && (o = n === null ? oy(t, a) : oy(t, a) && (a.src !== n.src || a.srcSet !== n.srcSet)), o) {
      if (e.flags |= 16777216, (s & 335544128) === s)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (pv()) e.flags |= 8192;
        else
          throw Zl = $o, qf;
    } else e.flags &= -16777217;
  }
  function Ip(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !cy(t))
      if (pv()) e.flags |= 8192;
      else
        throw Zl = $o, qf;
  }
  function mc(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? Ur() : 536870912, e.lanes |= t, Hs |= t);
  }
  function Zu(e, t) {
    if (!lt)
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
  function Jt(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, n = 0, a = 0;
    if (t)
      for (var s = e.child; s !== null; )
        n |= s.lanes | s.childLanes, a |= s.subtreeFlags & 1206910976, a |= s.flags & 1206910976, s.return = e, s = s.sibling;
    else
      for (s = e.child; s !== null; )
        n |= s.lanes | s.childLanes, a |= s.subtreeFlags, a |= s.flags, s.return = e, s = s.sibling;
    return e.subtreeFlags |= a, e.childLanes = n, t;
  }
  function m0(e, t, n) {
    var a = t.pendingProps;
    switch (Je(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Jt(t), null;
      case 1:
        return Jt(t), null;
      case 3:
        return n = t.stateNode, a = null, e !== null && (a = e.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), xr(wn), mn(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (Fr(t) ? Mr(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, If())), Jt(t), null;
      case 26:
        var s = t.type, o = t.memoizedState;
        return e === null ? (Mr(t), o !== null ? (Jt(t), Ip(t, o)) : (Jt(t), Ad(
          t,
          s,
          null,
          a,
          n
        ))) : o ? o !== e.memoizedState ? (Mr(t), Jt(t), Ip(t, o)) : (Jt(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== a && Mr(t), Jt(t), Ad(
          t,
          s,
          e,
          a,
          n
        )), null;
      case 27:
        if (Zt(t), n = Tt.current, s = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && Mr(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(u(166));
            return Jt(t), t.subtreeFlags &= -33554433, null;
          }
          e = ve.current, Fr(t) ? Ca(t) : (e = ty(s, a, n), t.stateNode = e, Mr(t));
        }
        return Jt(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (Zt(t), s = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && Mr(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(u(166));
            return Jt(t), t.subtreeFlags &= -33554433, null;
          }
          if (o = ve.current, Fr(t))
            Ca(t);
          else {
            var v = io(
              Tt.current
            );
            switch (o) {
              case 1:
                o = v.createElementNS(
                  "http://www.w3.org/2000/svg",
                  s
                );
                break;
              case 2:
                o = v.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  s
                );
                break;
              default:
                switch (s) {
                  case "svg":
                    o = v.createElementNS(
                      "http://www.w3.org/2000/svg",
                      s
                    );
                    break;
                  case "math":
                    o = v.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      s
                    );
                    break;
                  case "script":
                    o = v.createElement("div"), o.innerHTML = "<script><\\/script>", o = o.removeChild(
                      o.firstChild
                    );
                    break;
                  case "select":
                    o = typeof a.is == "string" ? v.createElement("select", {
                      is: a.is
                    }) : v.createElement("select"), a.multiple ? o.multiple = !0 : a.size && (o.size = a.size);
                    break;
                  default:
                    o = typeof a.is == "string" ? v.createElement(s, { is: a.is }) : v.createElement(s);
                }
            }
            o[nn] = t, o[on] = a;
            e: for (v = t.child; v !== null; ) {
              if (v.tag === 5 || v.tag === 6)
                o.appendChild(v.stateNode);
              else if (v.tag !== 4 && v.tag !== 27 && v.child !== null) {
                v.child.return = v, v = v.child;
                continue;
              }
              if (v === t) break e;
              for (; v.sibling === null; ) {
                if (v.return === null || v.return === t)
                  break e;
                v = v.return;
              }
              v.sibling.return = v.return, v = v.sibling;
            }
            t.stateNode = o;
            e: switch (ea(o, s, a), s) {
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
            a && Mr(t);
          }
        }
        return Jt(t), t.subtreeFlags &= -33554433, Ad(
          t,
          t.type,
          e === null ? null : e.memoizedProps,
          t.pendingProps,
          n
        ), null;
      case 6:
        if (e && t.stateNode != null)
          e.memoizedProps !== a && Mr(t);
        else {
          if (typeof a != "string" && t.stateNode === null)
            throw Error(u(166));
          if (e = Tt.current, Fr(t)) {
            if (e = t.stateNode, n = t.memoizedProps, a = null, s = Ht, s !== null)
              switch (s.tag) {
                case 27:
                case 5:
                  a = s.memoizedProps;
              }
            e[nn] = t, e = !!(e.nodeValue === n || a !== null && a.suppressHydrationWarning === !0 || zv(e.nodeValue, n)), e || sa(t, !0);
          } else
            e = io(e).createTextNode(
              a
            ), e[nn] = t, t.stateNode = e;
        }
        return Jt(t), null;
      case 31:
        if (n = t.memoizedState, e === null || e.memoizedState !== null) {
          if (a = Fr(t), n !== null) {
            if (e === null) {
              if (!a) throw Error(u(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(u(557));
              e[nn] = t;
            } else
              Hl(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Jt(t), e = !1;
          } else
            n = If(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
          if (!e)
            return t.flags & 256 ? (Ga(t), t) : (Ga(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(u(558));
        }
        return Jt(t), null;
      case 13:
        if (a = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (s = Fr(t), a !== null && a.dehydrated !== null) {
            if (e === null) {
              if (!s) throw Error(u(318));
              if (s = t.memoizedState, s = s !== null ? s.dehydrated : null, !s) throw Error(u(317));
              s[nn] = t;
            } else
              Hl(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Jt(t), s = !1;
          } else
            s = If(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = s), s = !0;
          if (!s)
            return t.flags & 256 ? (Ga(t), t) : (Ga(t), null);
        }
        return Ga(t), (t.flags & 128) !== 0 ? (t.lanes = n, t) : (n = a !== null, e = e !== null && e.memoizedState !== null, n && (a = t.child, s = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (s = a.alternate.memoizedState.cachePool.pool), o = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (o = a.memoizedState.cachePool.pool), o !== s && (a.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), mc(t, t.updateQueue), Jt(t), null);
      case 4:
        return mn(), e === null && rh(t.stateNode.containerInfo), t.flags |= 67108864, Jt(t), null;
      case 10:
        return xr(t.type), Jt(t), null;
      case 19:
        if ($f(t), a = t.memoizedState, a === null) return Jt(t), null;
        if (s = (t.flags & 128) !== 0, o = a.rendering, o === null)
          if (s) Zu(a, !1);
          else {
            if (gn !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (o = Wo(e), o !== null) {
                  for (t.flags |= 128, Zu(a, !1), e = o.updateQueue, t.updateQueue = e, mc(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null; )
                    W(n, e), n = n.sibling;
                  return Yu(
                    t,
                    Jn.current & 1 | 2
                  ), lt && We(t, a.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            a.tail !== null && kn() > Mc && (t.flags |= 128, s = !0, Zu(a, !1), t.lanes = 4194304);
          }
        else {
          if (!s)
            if (e = Wo(o), e !== null) {
              if (t.flags |= 128, s = !0, e = e.updateQueue, t.updateQueue = e, mc(t, e), Zu(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !o.alternate && !lt)
                return Jt(t), null;
            } else
              2 * kn() - a.renderingStartTime > Mc && n !== 536870912 && (t.flags |= 128, s = !0, Zu(a, !1), t.lanes = 4194304);
          a.isBackwards ? (o.sibling = t.child, t.child = o) : (e = a.last, e !== null ? e.sibling = o : t.child = o, a.last = o);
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
          return a.rendering = e, a.tail = e.sibling, a.renderingStartTime = kn(), e.sibling = null, o = Jn.current, o = s ? o & 1 | 2 : o & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !n || lt ? Yu(t, o) : (n = o, Nt(Fn, t), Nt(Jn, n), ua === null && (ua = t)), lt && We(t, a.treeForkCount), e;
        }
        return Jt(t), null;
      case 22:
      case 23:
        return Ga(t), Zf(), a = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== a && (t.flags |= 8192) : a && (t.flags |= 8192), a ? (n & 536870912) !== 0 && (t.flags & 128) === 0 && (Jt(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Jt(t), n = t.updateQueue, n !== null && mc(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), a = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), a !== n && (t.flags |= 2048), e !== null && en(Gl), null;
      case 24:
        return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), xr(wn), Jt(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, Jt(t), null;
    }
    throw Error(u(156, t.tag));
  }
  function p0(e, t) {
    switch (Je(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return xr(wn), mn(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return Zt(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (Ga(t), t.alternate === null)
            throw Error(u(340));
          Hl();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (Ga(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(u(340));
          Hl();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return $f(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
      case 4:
        return mn(), null;
      case 10:
        return xr(t.type), null;
      case 22:
      case 23:
        return Ga(t), Zf(), e !== null && en(Gl), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return xr(wn), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function jp(e, t) {
    switch (Je(t), t.tag) {
      case 3:
        xr(wn), mn();
        break;
      case 26:
      case 27:
      case 5:
        Zt(t);
        break;
      case 4:
        mn();
        break;
      case 31:
        t.memoizedState !== null && Ga(t);
        break;
      case 13:
        Ga(t);
        break;
      case 19:
        $f(t);
        break;
      case 10:
        xr(t.type);
        break;
      case 22:
      case 23:
        Ga(t), Zf(), e !== null && en(Gl);
        break;
      case 24:
        xr(wn);
    }
  }
  function Qu(e, t) {
    try {
      var n = t.updateQueue, a = n !== null ? n.lastEffect : null;
      if (a !== null) {
        var s = a.next;
        n = s;
        do {
          if ((n.tag & e) === e) {
            a = void 0;
            var o = n.create, v = n.inst;
            a = o(), v.destroy = a;
          }
          n = n.next;
        } while (n !== s);
      }
    } catch (T) {
      Kt(t, t.return, T);
    }
  }
  function ll(e, t, n) {
    try {
      var a = t.updateQueue, s = a !== null ? a.lastEffect : null;
      if (s !== null) {
        var o = s.next;
        a = o;
        do {
          if ((a.tag & e) === e) {
            var v = a.inst, T = v.destroy;
            if (T !== void 0) {
              v.destroy = void 0, s = t;
              var N = n, H = T;
              try {
                H();
              } catch (F) {
                Kt(
                  s,
                  N,
                  F
                );
              }
            }
          }
          a = a.next;
        } while (a !== o);
      }
    } catch (F) {
      Kt(t, t.return, F);
    }
  }
  function Bp(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var n = e.stateNode;
      try {
        Mm(t, n);
      } catch (a) {
        Kt(e, e.return, a);
      }
    }
  }
  function Up(e, t, n) {
    n.props = Pl(
      e.type,
      e.memoizedProps
    ), n.state = e.memoizedState;
    try {
      n.componentWillUnmount();
    } catch (a) {
      Kt(e, t, a);
    }
  }
  function Xi(e, t) {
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
            var s = e.stateNode, o = Yn(e.memoizedProps, s);
            (s.ref === null || s.ref.name !== o) && (s.ref = Gv(o)), a = s.ref;
            break;
          case 7:
            if (e.stateNode === null) {
              var v = new Pa(e);
              S(
                e.child,
                !1,
                rb,
                v,
                void 0,
                void 0
              ), e.stateNode = v;
            }
            a = e.stateNode;
            break;
          default:
            a = e.stateNode;
        }
        typeof n == "function" ? e.refCleanup = n(a) : n.current = a;
      }
    } catch (T) {
      Kt(e, t, T);
    }
  }
  function Wn(e, t) {
    var n = e.ref, a = e.refCleanup;
    if (n !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (s) {
          Kt(e, t, s);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof n == "function")
        try {
          n(null);
        } catch (s) {
          Kt(e, t, s);
        }
      else n.current = null;
  }
  function pc(e, t) {
    if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null)
      for (var n = 0; n < t.length; n++)
        Fv(
          e.stateNode,
          t[n]
        );
  }
  function Lp(e) {
    for (var t = e.return; t !== null && (Md(t) && Fv(e.stateNode, t.stateNode), !Ed(t)); )
      t = t.return;
  }
  function $u(e) {
    for (var t = e.return; t !== null && (Md(t) && lb(e.stateNode, t.stateNode), !Ed(t)); )
      t = t.return;
  }
  function Ed(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 27;
  }
  function Md(e) {
    return e && e.tag === 7 && e.stateNode !== null;
  }
  function kd(e) {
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
    } catch (s) {
      Kt(e, e.return, s);
    }
  }
  function Od(e, t, n) {
    try {
      var a = e.stateNode;
      q0(a, e.type, n, t), a[on] = t;
    } catch (s) {
      Kt(e, e.return, s);
    }
  }
  function Hp(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && hl(e.type) || e.tag === 4;
  }
  function wd(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || Hp(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && hl(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function Cd(e, t, n, a) {
    var s = e.tag;
    if (s === 5 || s === 6)
      s = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(s, t) : (t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, t.appendChild(s), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = ha)), pc(e, a), St = !0;
    else if (s !== 4 && (s === 27 && (pc(e, a), a = null, hl(e.type) && (n = e.stateNode, t = null)), e = e.child, e !== null))
      for (Cd(
        e,
        t,
        n,
        a
      ), e = e.sibling; e !== null; )
        Cd(
          e,
          t,
          n,
          a
        ), e = e.sibling;
  }
  function vc(e, t, n, a) {
    var s = e.tag;
    if (s === 5 || s === 6)
      s = e.stateNode, t ? n.insertBefore(s, t) : n.appendChild(s), pc(e, a), St = !0;
    else if (s !== 4 && (s === 27 && (pc(e, a), a = null, hl(e.type) && (n = e.stateNode)), e = e.child, e !== null))
      for (vc(
        e,
        t,
        n,
        a
      ), e = e.sibling; e !== null; )
        vc(
          e,
          t,
          n,
          a
        ), e = e.sibling;
  }
  function qp(e) {
    var t = e.stateNode, n = e.memoizedProps;
    try {
      for (var a = e.type, s = t.attributes; s.length; )
        t.removeAttributeNode(s[0]);
      ea(t, a, n), t[nn] = e, t[on] = n;
    } catch (o) {
      Kt(e, e.return, o);
    }
  }
  var yc = !1, Xa = null;
  function Yp(e) {
    (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) && (yc = !0);
  }
  var Zi = null;
  function Vp() {
    var e = Zi;
    return Zi = null, e;
  }
  var Ra = 0;
  function js(e, t, n, a, s) {
    return Ra = 0, Kp(
      e.child,
      t,
      n,
      a,
      s
    );
  }
  function Kp(e, t, n, a, s) {
    for (var o = !1; e !== null; ) {
      if (e.tag === 5) {
        var v = e.stateNode;
        if (a !== null) {
          var T = hh(v);
          a.push(T), T.view && (o = !0);
        } else
          o || hh(v).view && (o = !0);
        yc = !0, Vv(
          v,
          Ra === 0 ? t : t + "_" + Ra,
          n
        ), Ra++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && s || Kp(
        e.child,
        t,
        n,
        a,
        s
      ) && (o = !0));
      e = e.sibling;
    }
    return o;
  }
  function Qi(e, t) {
    for (; e !== null; )
      e.tag === 5 ? Kv(e.stateNode, e.memoizedProps) : (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && t || Qi(
        e.child,
        t
      )), e = e.sibling;
  }
  function gc(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if ((e.tag !== 22 || e.memoizedState === null) && (gc(e), e.tag === 30 && (e.flags & 18874368) !== 0 && e.stateNode.paired)) {
          var t = e.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(u(544));
          var n = t.name;
          t = Ci(t.default, t.share), t !== "none" && (js(
            e,
            n,
            t,
            null,
            !1
          ) || Qi(e.child, !1));
        }
        e = e.sibling;
      }
  }
  function Rd(e, t) {
    if (e.tag === 30) {
      var n = e.stateNode, a = e.memoizedProps, s = Yn(a, n), o = Ci(
        a.default,
        n.paired ? a.share : a.enter
      );
      o !== "none" ? js(e, s, o, null, !1) ? (gc(e), n.paired || t || Ks(e, a.onEnter)) : Qi(e.child, !1) : gc(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Rd(e, t), e = e.sibling;
    else gc(e);
  }
  function Nd(e) {
    if (Xa !== null && Xa.size !== 0) {
      var t = Xa;
      if ((e.subtreeFlags & 18874368) !== 0)
        for (e = e.child; e !== null; ) {
          if (e.tag !== 22 || e.memoizedState === null) {
            if (e.tag === 30 && (e.flags & 18874368) !== 0) {
              var n = e.memoizedProps, a = n.name;
              if (a != null && a !== "auto") {
                var s = t.get(a);
                if (s !== void 0) {
                  var o = Ci(
                    n.default,
                    n.share
                  );
                  if (o !== "none" && (js(
                    e,
                    a,
                    o,
                    null,
                    !1
                  ) ? (o = e.stateNode, s.paired = o, o.paired = s, Ks(e, n.onShare)) : Qi(e.child, !1)), t.delete(a), t.size === 0) break;
                }
              }
            }
            Nd(e);
          }
          e = e.sibling;
        }
    }
  }
  function Dd(e) {
    if (e.tag === 30) {
      var t = e.memoizedProps, n = Yn(t, e.stateNode), a = Xa !== null ? Xa.get(n) : void 0, s = Ci(
        t.default,
        a !== void 0 ? t.share : t.exit
      );
      s !== "none" && (js(e, n, s, null, !1) ? a !== void 0 ? (s = e.stateNode, a.paired = s, s.paired = a, Xa.delete(n), Ks(e, t.onShare)) : Ks(e, t.onExit) : Qi(e.child, !1)), Xa !== null && Nd(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Dd(e), e = e.sibling;
    else
      Xa !== null && Nd(e);
  }
  function Gp(e) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var t = e.memoizedProps, n = Yn(t, e.stateNode);
        t = Ci(t.default, t.update), e.flags &= -5, t !== "none" && js(
          e,
          n,
          t,
          e.memoizedState = [],
          !1
        );
      } else
        (e.subtreeFlags & 33554432) !== 0 && Gp(e);
      e = e.sibling;
    }
  }
  function zd(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if (e.tag !== 22 || e.memoizedState === null) {
          if (e.tag === 30 && (e.flags & 18874368) !== 0) {
            var t = e.stateNode;
            t.paired !== null && (t.paired = null, Qi(e.child, !1));
          }
          zd(e);
        }
        e = e.sibling;
      }
  }
  function bc(e) {
    if (e.tag === 30)
      e.stateNode.paired = null, Qi(e.child, !1), zd(e);
    else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        bc(e), e = e.sibling;
    else zd(e);
  }
  function Xp(e) {
    for (e = e.child; e !== null; )
      e.tag === 30 ? Qi(e.child, !1) : (e.subtreeFlags & 33554432) !== 0 && Xp(e), e = e.sibling;
  }
  function Id(e, t, n, a, s, o, v) {
    for (var T = !1; t !== null; ) {
      if (t.tag === 5) {
        var N = t.stateNode;
        if (o !== null && Ra < o.length) {
          var H = o[Ra], F = hh(N);
          (H.view || F.view) && (T = !0);
          var se;
          if (se = (e.flags & 4) === 0)
            if (F.clip) se = !0;
            else {
              se = H.rect;
              var U = F.rect;
              se = se.y !== U.y || se.x !== U.x || se.height !== U.height || se.width !== U.width;
            }
          se && (e.flags |= 4), F.abs ? F = !H.abs : (H = H.rect, F = F.rect, F = H.height !== F.height || H.width !== F.width), F && (e.flags |= 32);
        } else e.flags |= 32;
        (e.flags & 4) !== 0 && Vv(
          N,
          Ra === 0 ? n : n + "_" + Ra,
          s
        ), T && (e.flags & 4) !== 0 || (Zi === null && (Zi = []), Zi.push(
          N,
          Ra === 0 ? a : a + "_" + Ra,
          t.memoizedProps
        )), Ra++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && v ? e.flags |= t.flags & 32 : Id(
        e,
        t.child,
        n,
        a,
        s,
        o,
        v
      ) && (T = !0));
      t = t.sibling;
    }
    return T;
  }
  function Zp(e, t) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var n = e.memoizedProps, a = e.stateNode, s = Yn(n, a), o = Ci(n.default, n.update), v;
        v = e.memoizedState, e.memoizedState = null, a = e;
        var T = e.child;
        Ra = 0, s = Id(
          a,
          T,
          s,
          s,
          o,
          v,
          !1
        ), (e.flags & 4) !== 0 && s && Ks(e, n.onUpdate);
      } else
        (e.subtreeFlags & 33554432) !== 0 && Zp(e);
      e = e.sibling;
    }
  }
  var Vn = !1, Yt = !1, $i = !1, jd = !1, Qp = typeof WeakSet == "function" ? WeakSet : Set, Kn = null, Pi = !1, Pu = !1, _c = !1, Bd = !1;
  function v0(e, t, n) {
    if (e = e.containerInfo, uh = eu, e = Lo(e), wu(e)) {
      if ("selectionStart" in e)
        var a = {
          start: e.selectionStart,
          end: e.selectionEnd
        };
      else
        e: {
          a = (a = e.ownerDocument) && a.defaultView || window;
          var s = a.getSelection && a.getSelection();
          if (s && s.rangeCount !== 0) {
            a = s.anchorNode;
            var o = s.anchorOffset, v = s.focusNode;
            s = s.focusOffset;
            try {
              a.nodeType, v.nodeType;
            } catch {
              a = null;
              break e;
            }
            var T = 0, N = -1, H = -1, F = 0, se = 0, U = e, Q = null;
            t: for (; ; ) {
              for (var ke; U !== a || o !== 0 && U.nodeType !== 3 || (N = T + o), U !== v || s !== 0 && U.nodeType !== 3 || (H = T + s), U.nodeType === 3 && (T += U.nodeValue.length), (ke = U.firstChild) !== null; )
                Q = U, U = ke;
              for (; ; ) {
                if (U === e) break t;
                if (Q === a && ++F === o && (N = T), Q === v && ++se === s && (H = T), (ke = U.nextSibling) !== null) break;
                U = Q, Q = U.parentNode;
              }
              U = ke;
            }
            a = N === -1 || H === -1 ? null : { start: N, end: H };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (oh = { focusedElem: e, selectionRange: a }, eu = !1, n = (n & 335544064) === n, Kn = t, t = n ? 9270 : 1024; Kn !== null; ) {
      if (e = Kn, n && (a = e.deletions, a !== null))
        for (o = 0; o < a.length; o++)
          n && Dd(a[o]);
      if (e.alternate === null && (e.flags & 2) !== 0)
        n && Yp(e), Sc(n);
      else {
        if (e.tag === 22) {
          if (a = e.alternate, e.memoizedState !== null) {
            a !== null && a.memoizedState === null && n && Dd(a), Sc(n);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            n && Yp(e), Sc(n);
            continue;
          }
        }
        a = e.child, (e.subtreeFlags & t) !== 0 && a !== null ? (a.return = e, Kn = a) : (n && Gp(e), Sc(n));
      }
    }
    Xa = null;
  }
  function Sc(e) {
    for (; Kn !== null; ) {
      var t = Kn, n = e, a = t.alternate, s = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((s & 1024) !== 0 && a !== null) {
            n = void 0, s = a.memoizedProps, a = a.memoizedState;
            var o = t.stateNode;
            try {
              var v = Pl(
                t.type,
                s
              );
              n = o.getSnapshotBeforeUpdate(
                v,
                a
              ), o.__reactInternalSnapshotBeforeUpdate = n;
            } catch (T) {
              Kt(t, t.return, T);
            }
          }
          break;
        case 3:
          if ((s & 1024) !== 0) {
            if (a = t.stateNode.containerInfo, n = a.nodeType, n === 9)
              vh(a);
            else if (n === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  vh(a);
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
          n && a !== null && (n = Yn(
            a.memoizedProps,
            a.stateNode
          ), s = t.memoizedProps, s = Ci(s.default, s.update), s !== "none" && js(
            a,
            n,
            s,
            a.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((s & 1024) !== 0) throw Error(u(163));
      }
      if (a = t.sibling, a !== null) {
        a.return = t.return, Kn = a;
        break;
      }
      Kn = t.return;
    }
  }
  function $p(e, t, n) {
    var a = n.flags;
    switch (n.tag) {
      case 0:
      case 11:
      case 15:
        Fi(e, n), a & 4 && Qu(5, n);
        break;
      case 1:
        if (Fi(e, n), a & 4)
          if (e = n.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (v) {
              Kt(n, n.return, v);
            }
          else {
            var s = Pl(
              n.type,
              t.memoizedProps
            );
            t = t.memoizedState;
            try {
              e.componentDidUpdate(
                s,
                t,
                e.__reactInternalSnapshotBeforeUpdate
              );
            } catch (v) {
              Kt(
                n,
                n.return,
                v
              );
            }
          }
        a & 64 && Bp(n), a & 512 && Xi(n, n.return);
        break;
      case 3:
        if (Fi(e, n), a & 64 && (e = n.updateQueue, e !== null)) {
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
            Mm(e, t);
          } catch (v) {
            Kt(n, n.return, v);
          }
        }
        break;
      case 27:
        t === null && a & 4 && qp(n);
      case 26:
      case 5:
        Fi(e, n), t === null && a & 4 && kd(n), a & 512 && Xi(n, n.return);
        break;
      case 12:
        Fi(e, n);
        break;
      case 31:
        Fi(e, n), a & 4 && Wp(e, n);
        break;
      case 13:
        Fi(e, n), a & 4 && ev(e, n), a & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (n = O0.bind(
          null,
          n
        ), ob(e, n))));
        break;
      case 22:
        if (a = n.memoizedState !== null || Vn, !a) {
          var o = t !== null && t.memoizedState !== null || Yt;
          t = Vn, s = Yt, Vn = a, (Yt = o) && !s ? (a = 2, (n.subtreeFlags & 8772) !== 0 && (a |= 1), Di(
            e,
            n,
            a
          )) : Fi(e, n), Vn = t, Yt = s;
        }
        break;
      case 30:
        Fi(e, n), a & 512 && Xi(n, n.return);
        break;
      case 7:
        a & 512 && Xi(n, n.return);
      default:
        Fi(e, n);
    }
  }
  function Ud(e, t) {
    for (e = e.child; e !== null; )
      Pp(e, t), e = e.sibling;
  }
  function Pp(e, t) {
    switch (e.tag) {
      case 5:
      case 26:
        try {
          var n = e.stateNode;
          if (t) {
            var a = n.style;
            typeof a.setProperty == "function" ? a.setProperty("display", "none", "important") : a.display = "none";
          } else {
            var s = e.stateNode, o = e.memoizedProps.style, v = o != null && o.hasOwnProperty("display") ? o.display : null;
            s.style.display = v == null || typeof v == "boolean" ? "" : ("" + v).trim();
          }
        } catch (N) {
          Kt(e, e.return, N);
        }
        Ld(e, t);
        break;
      case 6:
        try {
          e.stateNode.nodeValue = t ? "" : e.memoizedProps, St = !0;
        } catch (N) {
          Kt(e, e.return, N);
        }
        break;
      case 18:
        try {
          var T = e.stateNode;
          t ? Yv(T, !0) : Yv(e.stateNode, !1);
        } catch (N) {
          Kt(e, e.return, N);
        }
        break;
      case 22:
      case 23:
        e.memoizedState === null && Ud(e, t);
        break;
      default:
        Ud(e, t);
    }
  }
  function Ld(e, t) {
    if (e.subtreeFlags & 67108864)
      for (e = e.child; e !== null; ) {
        e: {
          var n = e, a = t;
          switch (n.tag) {
            case 4:
              Pp(n, a);
              break e;
            case 22:
              n.memoizedState === null && Ld(n, a);
              break e;
            default:
              Ld(n, a);
          }
        }
        e = e.sibling;
      }
  }
  function Fp(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, Fp(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && la(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var fn = null, Na = !1;
  function Ri(e, t, n) {
    for (n = n.child; n !== null; )
      Jp(e, t, n), n = n.sibling;
  }
  function Jp(e, t, n) {
    if (tn && typeof tn.onCommitFiberUnmount == "function")
      try {
        tn.onCommitFiberUnmount(Zn, n);
      } catch {
      }
    switch (n.tag) {
      case 26:
        Yt || Wn(n, t), Ri(
          e,
          t,
          n
        ), n.memoizedState ? n.memoizedState.count-- : n.stateNode && !Yt && (n = n.stateNode, n.parentNode.removeChild(n));
        break;
      case 27:
        Yt || Wn(n, t), $u(n);
        var a = fn, s = Na;
        hl(n.type) && (fn = n.stateNode, Na = !1), Ri(
          e,
          t,
          n
        ), ny(
          n.stateNode,
          n.type,
          n.memoizedProps
        ), fn = a, Na = s;
        break;
      case 5:
        Yt || Wn(n, t), $u(n);
      case 6:
        if (n.tag === 6 && $u(n), a = fn, s = Na, fn = null, Ri(
          e,
          t,
          n
        ), fn = a, Na = s, fn !== null)
          if (Na)
            try {
              (fn.nodeType === 9 ? fn.body : fn.nodeName === "HTML" ? fn.ownerDocument.body : fn).removeChild(n.stateNode), St = !0;
            } catch (o) {
              Kt(
                n,
                t,
                o
              );
            }
          else
            try {
              fn.removeChild(n.stateNode), St = !0;
            } catch (o) {
              Kt(
                n,
                t,
                o
              );
            }
        break;
      case 18:
        fn !== null && (Na ? (e = fn, qv(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          n.stateNode
        ), tu(e)) : qv(fn, n.stateNode));
        break;
      case 4:
        a = fn, s = Na, fn = n.stateNode.containerInfo, Na = !0, Ri(
          e,
          t,
          n
        ), fn = a, Na = s;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        ll(2, n, t), Yt || ll(4, n, t), Ri(
          e,
          t,
          n
        );
        break;
      case 1:
        Yt || (Wn(n, t), a = n.stateNode, typeof a.componentWillUnmount == "function" && Up(
          n,
          t,
          a
        )), Ri(
          e,
          t,
          n
        );
        break;
      case 21:
        Ri(
          e,
          t,
          n
        );
        break;
      case 22:
        Yt = (a = Yt) || n.memoizedState !== null, Ri(
          e,
          t,
          n
        ), Yt = a;
        break;
      case 30:
        Wn(n, t), Ri(
          e,
          t,
          n
        );
        break;
      case 7:
        Yt || Wn(n, t), Ri(
          e,
          t,
          n
        );
        break;
      default:
        Ri(
          e,
          t,
          n
        );
    }
  }
  function Wp(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        tu(e);
      } catch (n) {
        Kt(t, t.return, n);
      }
    }
  }
  function ev(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        tu(e);
      } catch (n) {
        Kt(t, t.return, n);
      }
  }
  function y0(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new Qp()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new Qp()), t;
      default:
        throw Error(u(435, e.tag));
    }
  }
  function xc(e, t) {
    var n = y0(e);
    t.forEach(function(a) {
      if (!n.has(a)) {
        n.add(a);
        var s = w0.bind(null, e, a);
        a.then(s, s);
      }
    });
  }
  function ya(e, t, n) {
    var a = t.deletions;
    if (a !== null)
      for (var s = 0; s < a.length; s++) {
        var o = a[s], v = e, T = t, N = T;
        e: for (; N !== null; ) {
          switch (N.tag) {
            case 27:
              if (hl(N.type)) {
                fn = N.stateNode, Na = !1;
                break e;
              }
              break;
            case 5:
              fn = N.stateNode, Na = !1;
              break e;
            case 3:
            case 4:
              fn = N.stateNode.containerInfo, Na = !0;
              break e;
          }
          N = N.return;
        }
        if (fn === null) throw Error(u(160));
        Jp(v, T, o), fn = null, Na = !1, v = o.alternate, v !== null && (v.return = null), o.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        tv(t, e, n), t = t.sibling;
  }
  var Ni = null;
  function tv(e, t, n) {
    var a = e.alternate, s = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (s & 4 && (a = e.updateQueue, a = a !== null ? a.events : null, a !== null))
          for (var o = 0; o < a.length; o++) {
            var v = a[o];
            v.ref.impl = v.nextImpl;
          }
        ya(t, e, n), ga(e), s & 4 && (ll(3, e, e.return), Qu(3, e), ll(5, e, e.return));
        break;
      case 1:
        ya(t, e, n), ga(e), s & 512 && (Yt || a === null || Wn(a, a.return)), s & 64 && Vn && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? t : n.concat(t))));
        break;
      case 26:
        if (o = Ni, ya(t, e, n), ga(e), s & 512 && (Yt || a === null || Wn(a, a.return)), s & 4)
          if (s = a !== null ? a.memoizedState : null, n = e.memoizedState, a === null)
            if (n === null)
              if (e.stateNode === null)
                if (Vn)
                  e.stateNode = Uv(
                    e.type,
                    e.memoizedProps,
                    t.containerInfo,
                    e
                  );
                else {
                  e: {
                    t = e.type, n = e.memoizedProps, s = o.ownerDocument || o;
                    t: switch (t) {
                      case "title":
                        a = s.getElementsByTagName("title")[0], (!a || a[or] || a[nn] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = s.createElement(t), s.head.insertBefore(
                          a,
                          s.querySelector("head > title")
                        )), ea(a, t, n), a[nn] = e, ht(a), t = a;
                        break e;
                      case "link":
                        if (o = uy(
                          "link",
                          "href",
                          s
                        ).get(t + (n.href || ""))) {
                          for (v = 0; v < o.length; v++)
                            if (a = o[v], a.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && a.getAttribute("rel") === (n.rel == null ? null : n.rel) && a.getAttribute("title") === (n.title == null ? null : n.title) && a.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
                              o.splice(v, 1);
                              break t;
                            }
                        }
                        a = s.createElement(t), ea(a, t, n), s.head.appendChild(a);
                        break;
                      case "meta":
                        if (o = uy(
                          "meta",
                          "content",
                          s
                        ).get(t + (n.content || ""))) {
                          for (v = 0; v < o.length; v++)
                            if (a = o[v], a.getAttribute("content") === (n.content == null ? null : "" + n.content) && a.getAttribute("name") === (n.name == null ? null : n.name) && a.getAttribute("property") === (n.property == null ? null : n.property) && a.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && a.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
                              o.splice(v, 1);
                              break t;
                            }
                        }
                        a = s.createElement(t), ea(a, t, n), s.head.appendChild(a);
                        break;
                      default:
                        throw Error(u(468, t));
                    }
                    a[nn] = e, ht(a), t = a;
                  }
                  e.stateNode = t;
                }
              else
                Vn || Th(o, e.type, e.stateNode);
            else
              e.stateNode = sy(
                o,
                n,
                e.memoizedProps
              );
          else
            s !== n ? (s === null ? (t = a.stateNode, t === null || Yt || t.parentNode.removeChild(t)) : s.count--, n === null ? Vn || Th(o, e.type, e.stateNode) : sy(o, n, e.memoizedProps)) : n === null && e.stateNode !== null && Od(
              e,
              e.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        ya(t, e, n), ga(e), s & 512 && (Yt || a === null || Wn(a, a.return)), a !== null && s & 4 && Od(
          e,
          e.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (o = $i, $i = !1, ya(t, e, n), $i = o, ga(e), s & 512 && (Yt || a === null || Wn(a, a.return)), e.flags & 32) {
          t = e.stateNode;
          try {
            ui(t, ""), St = !0;
          } catch (F) {
            Kt(e, e.return, F);
          }
        }
        s & 4 && e.stateNode != null && (t = e.memoizedProps, Od(
          e,
          t,
          a !== null ? a.memoizedProps : t
        )), s & 1024 && (jd = !0);
        break;
      case 6:
        if (ya(t, e, n), ga(e), s & 4) {
          if (e.stateNode === null)
            throw Error(u(162));
          t = e.memoizedProps, n = e.stateNode;
          try {
            n.nodeValue = t, St = !0;
          } catch (F) {
            Kt(e, e.return, F);
          }
        }
        break;
      case 3:
        if (St = !1, Bc = null, o = Ni, Ni = ro(t.containerInfo), ya(t, e, n), Ni = o, ga(e), s & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            tu(t.containerInfo);
          } catch (F) {
            Kt(e, e.return, F);
          }
        jd && (jd = !1, nv(e)), St = !1;
        break;
      case 4:
        s = $i, $i = Vn, a = si(), o = Ni, Ni = ro(
          e.stateNode.containerInfo
        ), ya(t, e, n), ga(e), Ni = o, St && Pu && (_c = !0), St = a, $i = s;
        break;
      case 12:
        ya(t, e, n), ga(e);
        break;
      case 31:
        ya(t, e, n), ga(e), s & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, xc(e, t)));
        break;
      case 13:
        ya(t, e, n), ga(e), e.child.flags & 8192 && e.memoizedState !== null != (a !== null && a.memoizedState !== null) && (Ec = kn()), s & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, xc(e, t)));
        break;
      case 22:
        o = e.memoizedState !== null, v = a !== null && a.memoizedState !== null;
        var T = Vn, N = Yt, H = $i;
        Vn = T || o, $i = H || o, Yt = N || v, ya(t, e, n), Yt = N, $i = H, Vn = T, ga(e), s & 8192 && (t = e.stateNode, t._visibility = o ? t._visibility & -2 : t._visibility | 1, !o || a === null || v || Vn || Yt || (t = v || Yt, n = Vn, a = Yt, Vn = o || Vn, Yt = t, sl(e, 2), Vn = n, Yt = a), !o && $i || Ud(e, o)), s & 4 && (t = e.updateQueue, t !== null && (n = t.retryQueue, n !== null && (t.retryQueue = null, xc(e, n))));
        break;
      case 19:
        ya(t, e, n), ga(e), s & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, xc(e, t)));
        break;
      case 30:
        s & 512 && (Yt || a === null || Wn(a, a.return)), s = si(), o = Pu, v = (n & 335544064) === n, T = e.memoizedProps, Pu = v && Ci(
          T.default,
          T.update
        ) !== "none", ya(t, e, n), ga(e), v && a !== null && St && (e.flags |= 4), Pu = o, St = s;
        break;
      case 21:
        break;
      case 7:
        s & 512 && (Yt || a === null || Wn(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = e);
      default:
        ya(t, e, n), ga(e);
    }
  }
  function ga(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var n, a = e.return; a !== null; ) {
          if (Hp(a)) {
            n = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var s = e.return; s !== null; ) {
          if (Md(s)) {
            var o = s.stateNode;
            a === null ? a = [o] : a.push(o);
          }
          if (Ed(s)) break;
          s = s.return;
        }
        var v = a;
        if (n == null) throw Error(u(160));
        switch (n.tag) {
          case 27:
            var T = n.stateNode, N = wd(e);
            vc(
              e,
              N,
              T,
              v
            );
            break;
          case 5:
            var H = n.stateNode;
            n.flags & 32 && (ui(H, ""), n.flags &= -33);
            var F = wd(e);
            vc(
              e,
              F,
              H,
              v
            );
            break;
          case 3:
          case 4:
            var se = n.stateNode.containerInfo, U = wd(e);
            Cd(
              e,
              U,
              se,
              v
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
  function nv(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        nv(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, eu = !0, t.reset(), eu = !1), e = e.sibling;
      }
  }
  function Bs(e, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        av(t, e), t = t.sibling;
    else Zp(t);
  }
  function av(e, t) {
    var n = e.alternate;
    if (n === null) Rd(e, !1);
    else
      switch (e.tag) {
        case 3:
          if (Bd = Pi = !1, Vp(), Bs(t, e), !Pi && !_c) {
            if (e = Zi, e !== null)
              for (var a = 0; a < e.length; a += 3) {
                n = e[a];
                var s = e[a + 1];
                Kv(n, e[a + 2]), n = n.ownerDocument.documentElement, n !== null && n.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + s + ")"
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
            )), Bd = !0;
          }
          Zi = null;
          break;
        case 5:
          Bs(t, e);
          break;
        case 4:
          a = Pi, Pi = !1, Bs(t, e), Pi && (_c = !0), Pi = a;
          break;
        case 22:
          e.memoizedState === null && (n.memoizedState !== null ? Rd(e, !1) : Bs(t, e));
          break;
        case 30:
          a = Pi, s = Vp(), Pi = !1, Bs(t, e), Pi && (e.flags |= 4);
          var o = e.memoizedProps, v = e.stateNode;
          t = Yn(o, v), v = Yn(n.memoizedProps, v);
          var T = Ci(o.default, o.update);
          T === "none" ? t = !1 : (o = n.memoizedState, n.memoizedState = null, n = e.child, Ra = 0, t = Id(
            e,
            n,
            t,
            v,
            T,
            o,
            !0
          ), Ra !== (o === null ? 0 : o.length) && (e.flags |= 32)), (e.flags & 4) !== 0 && t ? (Ks(
            e,
            e.memoizedProps.onUpdate
          ), Zi = s) : s !== null && (s.push.apply(s, Zi), Zi = s), Pi = (e.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          Bs(t, e);
      }
  }
  function Fi(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        $p(e, t.alternate, t), t = t.sibling;
  }
  function sl(e, t) {
    for (e = e.child; e !== null; ) {
      var n = e, a = t;
      switch (n.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          ll(4, n, n.return), sl(
            n,
            a
          );
          break;
        case 1:
          Wn(n, n.return);
          var s = n.stateNode;
          typeof s.componentWillUnmount == "function" && Up(
            n,
            n.return,
            s
          ), sl(
            n,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && ny(
            n.stateNode,
            n.type,
            n.memoizedProps
          );
        case 5:
          Wn(n, n.return), n.tag !== 5 && n.tag !== 27 || $u(n), sl(
            n,
            a
          );
          break;
        case 6:
          $u(n);
          break;
        case 26:
          Wn(n, n.return), s = n.stateNode, n.memoizedState !== null || s === null || Yt || s.parentNode.removeChild(s), sl(
            n,
            a
          );
          break;
        case 22:
          n.memoizedState === null && sl(
            n,
            a
          );
          break;
        case 30:
          Wn(n, n.return), sl(
            n,
            a
          );
          break;
        case 7:
          Wn(n, n.return);
        default:
          sl(
            n,
            a
          );
      }
      e = e.sibling;
    }
  }
  function Di(e, t, n) {
    for (n = (t.subtreeFlags & 8772) !== 0 ? n : n & -2, t = t.child; t !== null; ) {
      var a = t.alternate, s = e, o = t, v = o.flags, T = (n & 1) !== 0;
      switch (o.tag) {
        case 0:
        case 11:
        case 15:
          Di(
            s,
            o,
            n
          ), Qu(4, o);
          break;
        case 1:
          if (Di(
            s,
            o,
            n
          ), a = o, s = a.stateNode, typeof s.componentDidMount == "function")
            try {
              s.componentDidMount();
            } catch (F) {
              Kt(a, a.return, F);
            }
          if (a = o, s = a.updateQueue, s !== null) {
            var N = a.stateNode;
            try {
              var H = s.shared.hiddenCallbacks;
              if (H !== null)
                for (s.shared.hiddenCallbacks = null, s = 0; s < H.length; s++)
                  Em(H[s], N);
            } catch (F) {
              Kt(a, a.return, F);
            }
          }
          T && v & 64 && Bp(o), Xi(o, o.return);
          break;
        case 27:
          (n & 2) !== 0 && qp(o);
        case 5:
          o.tag !== 5 && o.tag !== 27 || Lp(o), Di(
            s,
            o,
            n
          ), T && a === null && v & 4 && kd(o), Xi(o, o.return);
          break;
        case 6:
          Lp(o);
          break;
        case 26:
          N = o.stateNode, o.memoizedState !== null || N === null || Vn || Th(
            ro(N.ownerDocument),
            o.type,
            N
          ), Di(
            s,
            o,
            n
          ), T && a === null && v & 4 && kd(o), Xi(o, o.return);
          break;
        case 12:
          Di(
            s,
            o,
            n
          );
          break;
        case 31:
          Di(
            s,
            o,
            n
          ), T && v & 4 && Wp(s, o);
          break;
        case 13:
          Di(
            s,
            o,
            n
          ), T && v & 4 && ev(s, o);
          break;
        case 22:
          o.memoizedState === null && Di(
            s,
            o,
            n
          ), Xi(o, o.return);
          break;
        case 30:
          Di(
            s,
            o,
            n
          ), Xi(o, o.return);
          break;
        case 7:
          Xi(o, o.return);
        default:
          Di(
            s,
            o,
            n
          );
      }
      t = t.sibling;
    }
  }
  function Hd(e, t) {
    var n = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && Iu(n));
  }
  function qd(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Iu(e));
  }
  function fi(e, t, n, a) {
    var s = (n & 335544064) === n;
    if (t.subtreeFlags & (s ? 10262 : 10256))
      for (t = t.child; t !== null; )
        iv(
          e,
          t,
          n,
          a
        ), t = t.sibling;
    else s && Xp(t);
  }
  function iv(e, t, n, a) {
    var s = (n & 335544064) === n;
    s && t.alternate === null && t.return !== null && t.return.alternate !== null && bc(t);
    var o = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        fi(
          e,
          t,
          n,
          a
        ), o & 2048 && Qu(9, t);
        break;
      case 1:
        fi(
          e,
          t,
          n,
          a
        );
        break;
      case 3:
        fi(
          e,
          t,
          n,
          a
        ), s && Bd && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), o & 2048 && (o = null, t.alternate !== null && (o = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== o && (t.refCount++, o != null && Iu(o)));
        break;
      case 12:
        if (o & 2048) {
          fi(
            e,
            t,
            n,
            a
          ), o = t.stateNode;
          try {
            var v = t.memoizedProps, T = v.id, N = v.onPostCommit;
            typeof N == "function" && N(
              T,
              t.alternate === null ? "mount" : "update",
              o.passiveEffectDuration,
              -0
            );
          } catch (H) {
            Kt(t, t.return, H);
          }
        } else
          fi(
            e,
            t,
            n,
            a
          );
        break;
      case 31:
        fi(
          e,
          t,
          n,
          a
        );
        break;
      case 13:
        fi(
          e,
          t,
          n,
          a
        );
        break;
      case 23:
        break;
      case 22:
        v = t.stateNode, T = t.alternate, t.memoizedState !== null ? (s && T !== null && T.memoizedState === null && bc(T), v._visibility & 2 ? fi(
          e,
          t,
          n,
          a
        ) : Fu(
          e,
          t
        )) : (s && T !== null && T.memoizedState !== null && bc(t), v._visibility & 2 ? fi(
          e,
          t,
          n,
          a
        ) : (v._visibility |= 2, Us(
          e,
          t,
          n,
          a,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), o & 2048 && Hd(T, t);
        break;
      case 24:
        fi(
          e,
          t,
          n,
          a
        ), o & 2048 && qd(t.alternate, t);
        break;
      case 30:
        s && (o = t.alternate, o !== null && (Qi(o.child, !0), Qi(t.child, !0))), fi(
          e,
          t,
          n,
          a
        );
        break;
      default:
        fi(
          e,
          t,
          n,
          a
        );
    }
  }
  function Us(e, t, n, a, s) {
    for (s = s && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var o = e, v = t, T = n, N = a, H = v.flags;
      switch (v.tag) {
        case 0:
        case 11:
        case 15:
          Us(
            o,
            v,
            T,
            N,
            s
          ), Qu(8, v);
          break;
        case 23:
          break;
        case 22:
          var F = v.stateNode;
          v.memoizedState !== null ? F._visibility & 2 ? Us(
            o,
            v,
            T,
            N,
            s
          ) : Fu(
            o,
            v
          ) : (F._visibility |= 2, Us(
            o,
            v,
            T,
            N,
            s
          )), s && H & 2048 && Hd(
            v.alternate,
            v
          );
          break;
        case 24:
          Us(
            o,
            v,
            T,
            N,
            s
          ), s && H & 2048 && qd(v.alternate, v);
          break;
        default:
          Us(
            o,
            v,
            T,
            N,
            s
          );
      }
      t = t.sibling;
    }
  }
  function Fu(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var n = e, a = t, s = a.flags;
        switch (a.tag) {
          case 22:
            Fu(n, a), s & 2048 && Hd(
              a.alternate,
              a
            );
            break;
          case 24:
            Fu(n, a), s & 2048 && qd(a.alternate, a);
            break;
          default:
            Fu(n, a);
        }
        t = t.sibling;
      }
  }
  var Fl = 8192;
  function Jl(e, t, n) {
    if (e.subtreeFlags & Fl)
      for (e = e.child; e !== null; )
        rv(
          e,
          t,
          n
        ), e = e.sibling;
  }
  function rv(e, t, n) {
    switch (e.tag) {
      case 26:
        Jl(
          e,
          t,
          n
        ), e.flags & Fl && (e.memoizedState !== null ? Tb(
          n,
          Ni,
          e.memoizedState,
          e.memoizedProps
        ) : (e = e.stateNode, (t & 335544128) === t && dy(n, e)));
        break;
      case 5:
        Jl(
          e,
          t,
          n
        ), e.flags & Fl && (e = e.stateNode, (t & 335544128) === t && dy(n, e));
        break;
      case 3:
      case 4:
        var a = Ni;
        Ni = ro(e.stateNode.containerInfo), Jl(
          e,
          t,
          n
        ), Ni = a;
        break;
      case 22:
        e.memoizedState === null && (a = e.alternate, a !== null && a.memoizedState !== null ? (a = Fl, Fl = 16777216, Jl(
          e,
          t,
          n
        ), Fl = a) : Jl(
          e,
          t,
          n
        ));
        break;
      case 30:
        if ((e.flags & Fl) !== 0 && (a = e.memoizedProps.name, a != null && a !== "auto")) {
          var s = e.stateNode;
          s.paired = null, Xa === null && (Xa = /* @__PURE__ */ new Map()), Xa.set(a, s);
        }
        Jl(
          e,
          t,
          n
        );
        break;
      default:
        Jl(
          e,
          t,
          n
        );
    }
  }
  function lv(e) {
    var t = e.alternate;
    if (t !== null && (e = t.child, e !== null)) {
      t.child = null;
      do
        t = e.sibling, e.sibling = null, e = t;
      while (e !== null);
    }
  }
  function Ju(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var n = 0; n < t.length; n++) {
          var a = t[n];
          Kn = a, uv(
            a,
            e
          );
        }
      lv(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        sv(e), e = e.sibling;
  }
  function sv(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        Ju(e), e.flags & 2048 && ll(9, e, e.return);
        break;
      case 3:
        Ju(e);
        break;
      case 12:
        Ju(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, Tc(e)) : Ju(e);
        break;
      default:
        Ju(e);
    }
  }
  function Tc(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var n = 0; n < t.length; n++) {
          var a = t[n];
          Kn = a, uv(
            a,
            e
          );
        }
      lv(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          ll(8, t, t.return), Tc(t);
          break;
        case 22:
          n = t.stateNode, n._visibility & 2 && (n._visibility &= -3, Tc(t));
          break;
        default:
          Tc(t);
      }
      e = e.sibling;
    }
  }
  function uv(e, t) {
    for (; Kn !== null; ) {
      var n = Kn;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          ll(8, n, t);
          break;
        case 23:
        case 22:
          if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
            var a = n.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          Iu(n.memoizedState.cache);
      }
      if (a = n.child, a !== null) a.return = n, Kn = a;
      else
        e: for (n = e; Kn !== null; ) {
          a = Kn;
          var s = a.sibling, o = a.return;
          if (Fp(a), a === n) {
            Kn = null;
            break e;
          }
          if (s !== null) {
            s.return = o, Kn = s;
            break e;
          }
          Kn = o;
        }
    }
  }
  var g0 = {
    getCacheForType: function(e) {
      var t = Pn(wn), n = t.data.get(e);
      return n === void 0 && (n = e(), t.data.set(e, n)), n;
    },
    cacheSignal: function() {
      return Pn(wn).controller.signal;
    }
  }, b0 = typeof WeakMap == "function" ? WeakMap : Map, qt = 0, $t = null, At = null, wt = 0, Vt = 0, Za = null, ul = !1, Ls = !1, Yd = !1, kr = 0, gn = 0, ol = 0, Wl = 0, Ac = 0, Qa = 0, Hs = 0, Wu = null, Da = null, Vd = !1, Ec = 0, ov = 0, Mc = 1 / 0, kc = null, cl = null, dn = 0, zi = null, es = null, Ji = 0, Kd = 0, Gd = null, cv = null, qs = null, Ys = null, Vs = null, eo = 0, Oc = null;
  function $a() {
    return (qt & 2) !== 0 && wt !== 0 ? wt & -wt : je.T !== null ? th() : Qt();
  }
  function fv() {
    if (Qa === 0)
      if ((wt & 536870912) === 0 || lt) {
        var e = Ha;
        Ha <<= 1, (Ha & 3932160) === 0 && (Ha = 262144), Qa = e;
      } else Qa = 536870912;
    return e = Fn.current, e !== null && (e.flags |= 32), Qa;
  }
  function Ks(e, t) {
    if (t != null) {
      var n = e.stateNode, a = n.ref;
      a === null && (a = n.ref = Gv(
        Yn(e.memoizedProps, n)
      )), Ys === null && (Ys = []), Ys.push(t.bind(null, a));
    }
  }
  function za(e, t, n) {
    (e === $t && (Vt === 2 || Vt === 9) || e.cancelPendingCommit !== null) && (Gs(e, 0), fl(
      e,
      wt,
      Qa,
      !1
    )), ia(e, n), ((qt & 2) === 0 || e !== $t) && (e === $t && ((qt & 2) === 0 && (Wl |= n), gn === 4 && fl(
      e,
      wt,
      Qa,
      !1
    )), Wi(e));
  }
  function dv(e, t, n) {
    if ((qt & 6) !== 0) throw Error(u(327));
    var a = !n && (t & 127) === 0 && (t & e.expiredLanes) === 0 || Ti(e, t), s = a ? x0(e, t) : Zd(e, t, !0), o = a;
    do {
      if (s === 0) {
        Ls && !a && fl(e, t, 0, !1);
        break;
      } else {
        if (n = e.current.alternate, o && !_0(n)) {
          s = Zd(e, t, !1), o = !1;
          continue;
        }
        if (s === 2) {
          if (o = t, e.errorRecoveryDisabledLanes & o)
            var v = 0;
          else
            v = e.pendingLanes & -536870913, v = v !== 0 ? v : v & 536870912 ? 536870912 : 0;
          if (v !== 0) {
            t = v;
            e: {
              var T = e;
              s = Wu;
              var N = T.current.memoizedState.isDehydrated;
              if (N && (Gs(T, v).flags |= 256), v = Zd(
                T,
                v,
                !1
              ), v !== 2 && v !== 6) {
                if (Yd && !N) {
                  T.errorRecoveryDisabledLanes |= o, Wl |= o, s = 4;
                  break e;
                }
                o = Da, Da = s, o !== null && (Da === null ? Da = o : Da.push.apply(
                  Da,
                  o
                ));
              }
              s = v;
            }
            if (o = !1, s !== 2) continue;
          }
        }
        if (s === 1) {
          Gs(e, 0), fl(e, t, 0, !0);
          break;
        }
        e: {
          switch (a = e, o = s, o) {
            case 0:
            case 1:
              throw Error(u(345));
            case 4:
              if ((t & 4194048) !== t && (t & 62914560) !== t)
                break;
            case 6:
              fl(
                a,
                t,
                Qa,
                !ul
              );
              break e;
            case 2:
              Da = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(u(329));
          }
          if ((t & 62914560) === t && (s = Ec + 300 - kn(), 10 < s)) {
            if (fl(
              a,
              t,
              Qa,
              !ul
            ), ni(a, 0, !0) !== 0) break e;
            Ji = t, a.timeoutHandle = dh(
              hv.bind(
                null,
                a,
                n,
                Da,
                kc,
                Vd,
                t,
                Qa,
                Wl,
                Hs,
                ul,
                o,
                "Throttled",
                -0,
                0
              ),
              s
            );
            break e;
          }
          hv(
            a,
            n,
            Da,
            kc,
            Vd,
            t,
            Qa,
            Wl,
            Hs,
            ul,
            o,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    Wi(e);
  }
  function hv(e, t, n, a, s, o, v, T, N, H, F, se, U, Q) {
    e.timeoutHandle = -1;
    var ke = t.subtreeFlags, Xe = (o & 335544064) === o;
    if (se = null, (Xe || ke & 8192 || (ke & 16785408) === 16785408) && (se = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: ha
    }, Xa = null, rv(
      t,
      o,
      se
    ), Xe && (ke = se, Xe = e.containerInfo, Xe = (Xe.nodeType === 9 ? Xe : Xe.ownerDocument).__reactViewTransition, Xe != null && (ke.count++, ke.waitingForViewTransition = !0, ke = uo.bind(ke), Xe.finished.then(ke, ke))), ke = (o & 62914560) === o ? Ec - kn() : (o & 4194048) === o ? ov - kn() : 0, ke = Ab(
      se,
      ke
    ), ke !== null)) {
      Ji = o, e.cancelPendingCommit = ke(
        Sv.bind(
          null,
          e,
          t,
          o,
          n,
          a,
          s,
          v,
          T,
          N,
          H,
          F,
          se,
          null,
          U,
          Q
        )
      ), fl(e, o, v, !H);
      return;
    }
    Sv(
      e,
      t,
      o,
      n,
      a,
      s,
      v,
      T,
      N,
      H,
      F,
      se
    );
  }
  function _0(e) {
    for (var t = e; ; ) {
      var n = t.tag;
      if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null)))
        for (var a = 0; a < n.length; a++) {
          var s = n[a], o = s.getSnapshot;
          s = s.value;
          try {
            if (!ma(o(), s)) return !1;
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
  function fl(e, t, n, a) {
    t = Br(e, t), t &= ~Ac, t &= ~Wl, e.suspendedLanes |= t, e.pingedLanes &= ~t, a && (e.warmLanes |= t), a = e.expirationTimes;
    for (var s = t; 0 < s; ) {
      var o = 31 - Ce(s), v = 1 << o;
      a[o] = -1, s &= ~v;
    }
    n !== 0 && us(e, n, t);
  }
  function wc() {
    return (qt & 6) === 0 ? (to(0), !1) : !0;
  }
  function Xd() {
    if (At !== null) {
      if (Vt === 0)
        var e = At.return;
      else
        e = At, Sr = ql = null, ed(e), Rs = null, Uu = 0, e = At;
      for (; e !== null; )
        jp(e.alternate, e), e = e.return;
      At = null;
    }
  }
  function Gs(e, t) {
    var n = e.timeoutHandle;
    return n !== -1 && (e.timeoutHandle = -1, K0(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), Ji = 0, Xd(), $t = e, At = n = Z(e.current, null), wt = t, Vt = 0, Za = null, ul = !1, Ls = Ti(e, t), Yd = !1, Hs = Qa = Ac = Wl = ol = gn = 0, Da = Wu = null, Vd = !1, kr = Br(e, t), f(), n;
  }
  function mv(e, t) {
    vt = null, je.H = uc, t === Cs || t === Qo ? (t = Sm(), Vt = 3) : t === qf ? (t = Sm(), Vt = 4) : Vt = t === pd ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, Za = t, At === null && (gn = 1, oc(
      e,
      ie(t, e.current)
    ));
  }
  function pv() {
    var e = Fn.current;
    return e === null ? !0 : (wt & 4194048) === wt ? ua === null : (wt & 62914560) === wt || (wt & 536870912) !== 0 ? e === ua : !1;
  }
  function vv() {
    var e = je.H;
    return je.H = uc, e === null ? uc : e;
  }
  function yv() {
    var e = je.A;
    return je.A = g0, e;
  }
  function Cc() {
    gn = 4, ul || (wt & 4194048) !== wt && Fn.current !== null || (Ls = !0), (ol & 134217727) === 0 && (Wl & 134217727) === 0 || $t === null || fl(
      $t,
      wt,
      Qa,
      !1
    );
  }
  function Zd(e, t, n) {
    var a = qt;
    qt |= 2;
    var s = vv(), o = yv();
    ($t !== e || wt !== t) && (kc = null, Gs(e, t)), t = !1;
    var v = gn;
    e: do
      try {
        if (Vt !== 0 && At !== null) {
          var T = At, N = Za;
          switch (Vt) {
            case 8:
              Xd(), v = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              Fn.current === null && (t = !0);
              var H = Vt;
              if (Vt = 0, Za = null, Xs(e, T, N, H), n && Ls) {
                v = 0;
                break e;
              }
              break;
            default:
              H = Vt, Vt = 0, Za = null, Xs(e, T, N, H);
          }
        }
        S0(), v = gn;
        break;
      } catch (F) {
        mv(e, F);
      }
    while (!0);
    return t && e.shellSuspendCounter++, Sr = ql = null, qt = a, je.H = s, je.A = o, At === null && ($t = null, wt = 0, f()), v;
  }
  function S0() {
    for (; At !== null; ) gv(At);
  }
  function x0(e, t) {
    var n = qt;
    qt |= 2;
    var a = vv(), s = yv();
    $t !== e || wt !== t ? (kc = null, Mc = kn() + 500, Gs(e, t)) : Ls = Ti(
      e,
      t
    );
    e: do
      try {
        if (Vt !== 0 && At !== null) {
          t = At;
          var o = Za;
          t: switch (Vt) {
            case 1:
              Vt = 0, Za = null, Xs(e, t, o, 1);
              break;
            case 2:
            case 9:
              if (bm(o)) {
                Vt = 0, Za = null, bv(t);
                break;
              }
              t = function() {
                Vt !== 2 && Vt !== 9 || $t !== e || (Vt = 7), Wi(e);
              }, o.then(t, t);
              break e;
            case 3:
              Vt = 7;
              break e;
            case 4:
              Vt = 5;
              break e;
            case 7:
              bm(o) ? (Vt = 0, Za = null, bv(t)) : (Vt = 0, Za = null, Xs(e, t, o, 7));
              break;
            case 5:
              var v = null;
              switch (At.tag) {
                case 26:
                  v = At.memoizedState;
                case 5:
                case 27:
                  var T = At;
                  if (v ? cy(v) : T.stateNode.complete) {
                    Vt = 0, Za = null;
                    var N = T.sibling;
                    if (N !== null) At = N;
                    else {
                      var H = T.return;
                      H !== null ? (At = H, Rc(H)) : At = null;
                    }
                    break t;
                  }
              }
              Vt = 0, Za = null, Xs(e, t, o, 5);
              break;
            case 6:
              Vt = 0, Za = null, Xs(e, t, o, 6);
              break;
            case 8:
              Xd(), gn = 6;
              break e;
            default:
              throw Error(u(462));
          }
        }
        T0();
        break;
      } catch (F) {
        mv(e, F);
      }
    while (!0);
    return Sr = ql = null, je.H = a, je.A = s, qt = n, At !== null ? 0 : ($t = null, wt = 0, f(), gn);
  }
  function T0() {
    for (; At !== null && !jr(); )
      gv(At);
  }
  function gv(e) {
    var t = zp(e.alternate, e, kr);
    e.memoizedProps = e.pendingProps, t === null ? Rc(e) : At = t;
  }
  function bv(e) {
    var t = e, n = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = kp(
          n,
          t,
          t.pendingProps,
          t.type,
          void 0,
          wt
        );
        break;
      case 11:
        t = kp(
          n,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          wt
        );
        break;
      case 5:
        ed(t);
        var a = t;
        a === Ht && (lt ? (_r(a), a.tag === 5 && a.stateNode != null && (pt = a.stateNode)) : (_r(a), lt = !0));
      default:
        jp(n, t), t = At = W(t, kr), t = zp(n, t, kr);
    }
    e.memoizedProps = e.pendingProps, t === null ? Rc(e) : At = t;
  }
  function Xs(e, t, n, a) {
    Sr = ql = null, ed(t), Rs = null, Uu = 0;
    var s = t.return;
    try {
      if (c0(
        e,
        s,
        t,
        n,
        wt
      )) {
        gn = 1, oc(
          e,
          ie(n, e.current)
        ), At = null;
        return;
      }
    } catch (o) {
      if (s !== null) throw At = s, o;
      gn = 1, oc(
        e,
        ie(n, e.current)
      ), At = null;
      return;
    }
    t.flags & 32768 ? (lt || a === 1 ? e = !0 : Ls || (wt & 536870912) !== 0 ? e = !1 : (ul = e = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = Fn.current, a !== null && a.tag === 13 && (a.flags |= 16384))), _v(t, e)) : Rc(t);
  }
  function Rc(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        _v(
          t,
          ul
        );
        return;
      }
      e = t.return;
      var n = m0(
        t.alternate,
        t,
        kr
      );
      if (n !== null) {
        At = n;
        return;
      }
      if (t = t.sibling, t !== null) {
        At = t;
        return;
      }
      At = t = e;
    } while (t !== null);
    gn === 0 && (gn = 5);
  }
  function _v(e, t) {
    do {
      var n = p0(e.alternate, e);
      if (n !== null) {
        n.flags &= 32767, At = n;
        return;
      }
      if (n = e.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling, e !== null)) {
        At = e;
        return;
      }
      At = e = n;
    } while (e !== null);
    gn = 6, At = null;
  }
  function Sv(e, t, n, a, s, o, v, T, N, H, F, se) {
    e.cancelPendingCommit = null;
    do
      Nc();
    while (dn !== 0);
    if ((qt & 6) !== 0) throw Error(u(327));
    if (t !== null) {
      if (t === e.current) throw Error(u(177));
      e === $t && (At = $t = null, wt = 0), es = t, zi = e, Ji = n, Gd = s, cv = a, A0(
        e,
        t,
        n,
        v,
        T,
        N,
        se
      );
    }
  }
  function A0(e, t, n, a, s, o, v) {
    var T = t.lanes | t.childLanes;
    if (Kd = T, T |= c, Al(
      e,
      n,
      T,
      a,
      s,
      o
    ), Ys = null, (n & 335544064) === n ? (Vs = Jg(e), a = 10262) : (Vs = null, a = 10256), (t.subtreeFlags & a) !== 0 || (t.flags & a) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, C0(rr, function() {
      return Fd(), null;
    })) : (e.callbackNode = null, e.callbackPriority = 0), yc = !1, a = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || a) {
      a = je.T, je.T = null, s = tt.p, tt.p = 2, o = qt, qt |= 4;
      try {
        v0(e, t, n);
      } finally {
        qt = o, tt.p = s, je.T = a;
      }
    }
    dn = 1, yc ? qs = P0(
      v,
      e.containerInfo,
      Vs,
      Qd,
      $d,
      M0,
      Pd,
      Fd,
      E0
    ) : (Qd(), $d(), Pd());
  }
  function E0(e) {
    if (dn !== 0) {
      var t = zi.onRecoverableError;
      t(e, { componentStack: null });
    }
  }
  function M0() {
    dn === 3 && (dn = 0, av(es, zi), dn = 4);
  }
  function Qd() {
    if (dn === 1) {
      dn = 0;
      var e = zi, t = es, n = Ji, a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        a = je.T, je.T = null;
        var s = tt.p;
        tt.p = 2;
        var o = qt;
        qt |= 4;
        try {
          Pu = _c = !1, tv(t, e, n), n = oh;
          var v = Lo(e.containerInfo), T = n.focusedElem, N = n.selectionRange;
          if (v !== T && T && T.ownerDocument && Ou(
            T.ownerDocument.documentElement,
            T
          )) {
            if (N !== null && wu(T)) {
              var H = N.start, F = N.end;
              if (F === void 0 && (F = H), "selectionStart" in T)
                T.selectionStart = H, T.selectionEnd = Math.min(
                  F,
                  T.value.length
                );
              else {
                var se = T.ownerDocument || document, U = se && se.defaultView || window;
                if (U.getSelection) {
                  var Q = U.getSelection(), ke = T.textContent.length, Xe = Math.min(N.start, ke), yt = N.end === void 0 ? Xe : Math.min(N.end, ke);
                  !Q.extend && Xe > yt && (v = yt, yt = Xe, Xe = v);
                  var L = ku(
                    T,
                    Xe
                  ), I = ku(
                    T,
                    yt
                  );
                  if (L && I && (Q.rangeCount !== 1 || Q.anchorNode !== L.node || Q.anchorOffset !== L.offset || Q.focusNode !== I.node || Q.focusOffset !== I.offset)) {
                    var X = se.createRange();
                    X.setStart(L.node, L.offset), Q.removeAllRanges(), Xe > yt ? (Q.addRange(X), Q.extend(I.node, I.offset)) : (X.setEnd(I.node, I.offset), Q.addRange(X));
                  }
                }
              }
            }
            for (se = [], Q = T; Q = Q.parentNode; )
              Q.nodeType === 1 && se.push({
                element: Q,
                left: Q.scrollLeft,
                top: Q.scrollTop
              });
            for (typeof T.focus == "function" && T.focus(), T = 0; T < se.length; T++) {
              var le = se[T];
              le.element.scrollLeft = le.left, le.element.scrollTop = le.top;
            }
          }
          eu = !!uh, oh = uh = null;
        } finally {
          qt = o, tt.p = s, je.T = a;
        }
      }
      e.current = t, dn = 2;
    }
  }
  function $d() {
    if (dn === 2) {
      dn = 0;
      var e = zi, t = es, n = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || n) {
        n = je.T, je.T = null;
        var a = tt.p;
        tt.p = 2;
        var s = qt;
        qt |= 4;
        try {
          $p(e, t.alternate, t);
        } finally {
          qt = s, tt.p = a, je.T = n;
        }
      }
      dn = 3;
    }
  }
  function Pd() {
    if (dn === 4 || dn === 3) {
      dn = 0;
      var e = qs;
      qs = null, Si();
      var t = zi, n = es, a = Ji, s = cv, o = (a & 335544064) === a ? 10262 : 10256;
      if ((n.subtreeFlags & o) !== 0 || (n.flags & o) !== 0 ? dn = 5 : (dn = 0, es = zi = null, xv(t, t.pendingLanes)), o = t.pendingLanes, o === 0 && (cl = null), at(a), n = n.stateNode, tn && typeof tn.onCommitFiberRoot == "function")
        try {
          tn.onCommitFiberRoot(
            Zn,
            n,
            void 0,
            (n.current.flags & 128) === 128
          );
        } catch {
        }
      if (s !== null) {
        n = je.T, o = tt.p, tt.p = 2, je.T = null;
        try {
          for (var v = t.onRecoverableError, T = 0; T < s.length; T++) {
            var N = s[T];
            v(N.value, {
              componentStack: N.stack
            });
          }
        } finally {
          je.T = n, tt.p = o;
        }
      }
      if (s = Ys, v = Vs, Vs = null, s !== null && (Ys = null, v === null && (v = []), e !== null))
        for (N = 0; N < s.length; N++)
          n = (0, s[N])(
            v
          ), n !== void 0 && e.finished.finally(n);
      (Ji & 3) !== 0 && Nc(), Wi(t), o = t.pendingLanes, (a & 261930) !== 0 && (o & 42) !== 0 ? t === Oc ? eo++ : (eo = 0, Oc = t) : (eo = 0, Oc = null), to(0);
    }
  }
  function xv(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, Iu(t)));
  }
  function Nc() {
    return qs !== null && (qs.skipTransition(), qs = null), Qd(), $d(), Pd(), Fd();
  }
  function Fd() {
    if (dn !== 5) return !1;
    var e = zi, t = Kd;
    Kd = 0;
    var n = at(Ji), a = je.T, s = tt.p;
    try {
      tt.p = 32 > n ? 32 : n, je.T = null, n = Gd, Gd = null;
      var o = zi, v = Ji;
      if (dn = 0, es = zi = null, Ji = 0, (qt & 6) !== 0) throw Error(u(331));
      var T = qt;
      if (qt |= 4, sv(o.current), iv(
        o,
        o.current,
        v,
        n
      ), qt = T, to(0, !1), tn && typeof tn.onPostCommitFiberRoot == "function")
        try {
          tn.onPostCommitFiberRoot(Zn, o);
        } catch {
        }
      return !0;
    } finally {
      tt.p = s, je.T = a, xv(e, t);
    }
  }
  function Tv(e, t, n) {
    t = ie(n, t), t = md(e.stateNode, t, 2), e = nl(e, t, 2), e !== null && (ia(e, 2), Wi(e));
  }
  function Kt(e, t, n) {
    if (e.tag === 3)
      Tv(e, e, n);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          Tv(
            t,
            e,
            n
          );
          break;
        } else if (t.tag === 1) {
          var a = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (cl === null || !cl.has(a))) {
            e = ie(n, e), n = bp(2), a = nl(t, n, 2), a !== null && (_p(
              n,
              a,
              t,
              e
            ), ia(a, 2), Wi(a));
            break;
          }
        }
        t = t.return;
      }
  }
  function Jd(e, t, n) {
    var a = e.pingCache;
    if (a === null) {
      a = e.pingCache = new b0();
      var s = /* @__PURE__ */ new Set();
      a.set(t, s);
    } else
      s = a.get(t), s === void 0 && (s = /* @__PURE__ */ new Set(), a.set(t, s));
    s.has(n) || (Yd = !0, s.add(n), e = k0.bind(null, e, t, n), t.then(e, e));
  }
  function k0(e, t, n) {
    var a = e.pingCache;
    a !== null && a.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, $t === e && (wt & n) === n && ((gn === 4 || gn === 3 && (wt & 62914560) === wt && 300 > kn() - Ec) && (qt & 2) === 0 ? Gs(e, 0) : Ac |= n, Hs === wt && (Hs = 0)), Wi(e);
  }
  function Av(e, t) {
    t === 0 && (t = Ur()), e = g(e, t), e !== null && (ia(e, t), Wi(e));
  }
  function O0(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), Av(e, n);
  }
  function w0(e, t) {
    var n = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var a = e.stateNode, s = e.memoizedState;
        s !== null && (n = s.retryLane);
        break;
      case 19:
        a = e.stateNode;
        break;
      case 22:
        a = e.stateNode._retryCache;
        break;
      default:
        throw Error(u(314));
    }
    a !== null && a.delete(t), Av(e, n);
  }
  function C0(e, t) {
    return _i(e, t);
  }
  var Zs = null, Qs = null, Wd = !1, Dc = !1, eh = !1, dl = 0;
  function Wi(e) {
    e !== Qs && e.next === null && (Qs === null ? Zs = Qs = e : Qs = Qs.next = e), Dc = !0, Wd || (Wd = !0, N0());
  }
  function to(e, t) {
    if (!eh && Dc) {
      eh = !0;
      do
        for (var n = !1, a = Zs; a !== null; ) {
          if (e !== 0) {
            var s = a.pendingLanes;
            if (s === 0) var o = 0;
            else {
              var v = a.suspendedLanes, T = a.pingedLanes;
              o = (1 << 31 - Ce(42 | e) + 1) - 1, o &= s & ~(v & ~T), o = o & 201326741 ? o & 201326741 | 1 : o ? o | 2 : 0;
            }
            o !== 0 && (n = !0, Ov(a, o));
          } else
            o = wt, o = ni(
              a,
              a === $t ? o : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (o & 3) === 0 || Ti(a, o) || (n = !0, Ov(a, o));
          a = a.next;
        }
      while (n);
      eh = !1;
    }
  }
  function R0() {
    Ev();
  }
  function Ev() {
    Dc = Wd = !1;
    var e = 0;
    dl !== 0 && V0() && (e = dl);
    for (var t = kn(), n = null, a = Zs; a !== null; ) {
      var s = a.next, o = Mv(a, t);
      o === 0 ? (a.next = null, n === null ? Zs = s : n.next = s, s === null && (Qs = n)) : (n = a, (e !== 0 || (o & 3) !== 0) && (Dc = !0)), a = s;
    }
    dn !== 0 && dn !== 5 || to(e), dl !== 0 && (dl = 0);
  }
  function Mv(e, t) {
    for (var n = e.suspendedLanes, a = e.pingedLanes, s = e.expirationTimes, o = e.pendingLanes & -62914561; 0 < o; ) {
      var v = 31 - Ce(o), T = 1 << v, N = s[v];
      N === -1 ? ((T & n) === 0 || (T & a) !== 0) && (s[v] = ou(T, t)) : N <= t && (e.expiredLanes |= T), o &= ~T;
    }
    if (t = $t, n = wt, n = ni(
      e,
      e === t ? n : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a = e.callbackNode, n === 0 || e === t && (Vt === 2 || Vt === 9) || e.cancelPendingCommit !== null)
      return a !== null && a !== null && ei(a), e.callbackNode = null, e.callbackPriority = 0;
    if ((n & 3) === 0 || Ti(e, n)) {
      if (t = n & -n, t === e.callbackPriority) return t;
      switch (a !== null && ei(a), at(n)) {
        case 2:
        case 8:
          n = ir;
          break;
        case 32:
          n = rr;
          break;
        case 268435456:
          n = Ui;
          break;
        default:
          n = rr;
      }
      return a = kv.bind(null, e), n = _i(n, a), e.callbackPriority = t, e.callbackNode = n, t;
    }
    return a !== null && a !== null && ei(a), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function kv(e, t) {
    if (dn !== 0 && dn !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var n = e.callbackNode;
    if (Nc() && e.callbackNode !== n)
      return null;
    var a = wt;
    return a = ni(
      e,
      e === $t ? a : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a === 0 ? null : (dv(e, a, t), Mv(e, kn()), e.callbackNode != null && e.callbackNode === n ? kv.bind(null, e) : null);
  }
  function Ov(e, t) {
    if (Nc()) return null;
    dv(e, t, !0);
  }
  function N0() {
    G0(function() {
      (qt & 6) !== 0 ? _i(
        La,
        R0
      ) : Ev();
    });
  }
  function th() {
    if (dl === 0) {
      var e = Kl;
      e === 0 && (e = Te, Te <<= 1, (Te & 261888) === 0 && (Te = 256)), dl = e;
    }
    return dl;
  }
  function wv(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : Vr(e);
  }
  function D0(e, t, n, a, s) {
    if (t === "submit" && n && n.stateNode === s) {
      var o = wv(
        (s[on] || null).action
      ), v = a.submitter;
      v && (t = (t = v[on] || null) ? wv(t.formAction) : v.getAttribute("formAction"), t !== null && (o = t, v = null));
      var T = new Oa(
        "action",
        "action",
        null,
        a,
        s
      );
      e.push({
        event: T,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (dl !== 0) {
                  var N = new FormData(s, v);
                  od(
                    n,
                    {
                      pending: !0,
                      data: N,
                      method: s.method,
                      action: o
                    },
                    null,
                    N
                  );
                }
              } else
                typeof o == "function" && (T.preventDefault(), N = new FormData(s, v), od(
                  n,
                  {
                    pending: !0,
                    data: N,
                    method: s.method,
                    action: o
                  },
                  o,
                  N
                ));
            },
            currentTarget: s
          }
        ]
      });
    }
  }
  for (var nh = 0; nh < wi.length; nh++) {
    var ah = wi[nh], z0 = ah.toLowerCase(), I0 = ah[0].toUpperCase() + ah.slice(1);
    pa(
      z0,
      "on" + I0
    );
  }
  pa(Yo, "onAnimationEnd"), pa(Vo, "onAnimationIteration"), pa(Ul, "onAnimationStart"), pa("dblclick", "onDoubleClick"), pa("focusin", "onFocus"), pa("focusout", "onBlur"), pa(Oi, "onTransitionRun"), pa(Df, "onTransitionStart"), pa(zf, "onTransitionCancel"), pa(Ll, "onTransitionEnd"), jn("onMouseEnter", ["mouseout", "mouseover"]), jn("onMouseLeave", ["mouseout", "mouseover"]), jn("onPointerEnter", ["pointerout", "pointerover"]), jn("onPointerLeave", ["pointerout", "pointerover"]), da(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), da(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), da("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), da(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), da(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), da(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var no = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), j0 = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(no)
  );
  function Cv(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var a = e[n], s = a.event;
      a = a.listeners;
      e: {
        var o = void 0;
        if (t)
          for (var v = a.length - 1; 0 <= v; v--) {
            var T = a[v], N = T.instance, H = T.currentTarget;
            if (T = T.listener, N !== o && s.isPropagationStopped())
              break e;
            o = T, s.currentTarget = H;
            try {
              o(s);
            } catch (F) {
              Os(F);
            }
            s.currentTarget = null, o = N;
          }
        else
          for (v = 0; v < a.length; v++) {
            if (T = a[v], N = T.instance, H = T.currentTarget, T = T.listener, N !== o && s.isPropagationStopped())
              break e;
            o = T, s.currentTarget = H;
            try {
              o(s);
            } catch (F) {
              Os(F);
            }
            s.currentTarget = null, o = N;
          }
      }
    }
  }
  function Et(e, t) {
    var n = t[Ta];
    n === void 0 && (n = t[Ta] = /* @__PURE__ */ new Set());
    var a = e + "__bubble";
    n.has(a) || (Rv(t, e, 2, !1), n.add(a));
  }
  function ih(e, t, n) {
    var a = 0;
    t && (a |= 4), Rv(
      n,
      e,
      a,
      t
    );
  }
  var zc = "_reactListening" + Math.random().toString(36).slice(2);
  function rh(e) {
    if (!e[zc]) {
      e[zc] = !0, El.forEach(function(n) {
        n !== "selectionchange" && (j0.has(n) || ih(n, !1, e), ih(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[zc] || (t[zc] = !0, ih("selectionchange", !1, t));
    }
  }
  function Rv(e, t, n, a) {
    switch (_y(t)) {
      case 2:
        var s = Ob;
        break;
      case 8:
        s = wb;
        break;
      default:
        s = Eh;
    }
    n = s.bind(
      null,
      t,
      n,
      e
    ), s = void 0, !P || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (s = !0), a ? s !== void 0 ? e.addEventListener(t, n, {
      capture: !0,
      passive: s
    }) : e.addEventListener(t, n, !0) : s !== void 0 ? e.addEventListener(t, n, {
      passive: s
    }) : e.addEventListener(t, n, !1);
  }
  function lh(e, t, n, a, s) {
    var o = a;
    if ((t & 1) === 0 && (t & 2) === 0 && a !== null)
      e: for (; ; ) {
        if (a === null) return;
        var v = a.tag;
        if (v === 3 || v === 4) {
          var T = a.stateNode.containerInfo;
          if (T === s) break;
          if (v === 4)
            for (v = a.return; v !== null; ) {
              var N = v.tag;
              if ((N === 3 || N === 4) && v.stateNode.containerInfo === s)
                return;
              v = v.return;
            }
          for (; T !== null; ) {
            if (v = ri(T), v === null) return;
            if (N = v.tag, N === 5 || N === 6 || N === 26 || N === 27) {
              a = o = v;
              continue e;
            }
            T = T.parentNode;
          }
        }
        a = a.return;
      }
    be(function() {
      var H = o, F = Ol(n), se = [];
      e: {
        var U = Du.get(e);
        if (U !== void 0) {
          var Q = Oa, ke = e;
          switch (e) {
            case "keypress":
              if (Bn(n) === 0) break e;
            case "keydown":
            case "keyup":
              Q = Af;
              break;
            case "focusin":
              ke = "focus", Q = mu;
              break;
            case "focusout":
              ke = "blur", Q = mu;
              break;
            case "beforeblur":
            case "afterblur":
              Q = mu;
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
              Q = hu;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              Q = Cl;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              Q = Do;
              break;
            case Yo:
            case Vo:
            case Ul:
              Q = ms;
              break;
            case Ll:
              Q = Of;
              break;
            case "scroll":
            case "scrollend":
              Q = fu;
              break;
            case "wheel":
              Q = wf;
              break;
            case "copy":
            case "cut":
            case "paste":
              Q = pu;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              Q = Nl;
              break;
            case "submit":
              Q = Mf;
              break;
            case "toggle":
            case "beforetoggle":
              Q = gu;
          }
          var Xe = (t & 4) !== 0, yt = !Xe && (e === "scroll" || e === "scrollend"), L = Xe ? U !== null ? U + "Capture" : null : U;
          Xe = [];
          for (var I = H, X; I !== null; ) {
            var le = I;
            if (X = le.stateNode, le = le.tag, le !== 5 && le !== 26 && le !== 27 || X === null || L === null || (le = A(I, L), le != null && Xe.push(
              ao(I, le, X)
            )), yt) break;
            I = I.return;
          }
          0 < Xe.length && (U = new Q(
            U,
            ke,
            null,
            n,
            F
          ), se.push({ event: U, listeners: Xe }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (Q = e === "mouseover" || e === "pointerover", U = e === "mouseout" || e === "pointerout", Q && n !== Kr && (ke = n.relatedTarget || n.fromElement) && (ri(ke) || ke[Ei]))
            break e;
          (U || Q) && (ke = F.window === F ? F : (Q = F.ownerDocument) ? Q.defaultView || Q.parentWindow : window, U ? (Q = n.relatedTarget || n.toElement, U = H, Q = Q ? ri(Q) : null, Q !== null && (yt = m(Q), Xe = Q.tag, Q !== yt || Xe !== 5 && Xe !== 27 && Xe !== 6) && (Q = null)) : (U = null, Q = H), U !== Q && (Xe = hu, le = "onMouseLeave", L = "onMouseEnter", I = "mouse", (e === "pointerout" || e === "pointerover") && (Xe = Nl, le = "onPointerLeave", L = "onPointerEnter", I = "pointer"), yt = U == null ? ke : li(U), X = Q == null ? ke : li(Q), ke = new Xe(
            le,
            I + "leave",
            U,
            n,
            F
          ), ke.target = yt, ke.relatedTarget = X, le = null, ri(F) === H && (Xe = new Xe(
            L,
            I + "enter",
            Q,
            n,
            F
          ), Xe.target = X, Xe.relatedTarget = yt, le = Xe), yt = le, Xe = U && Q ? ze(
            U,
            Q,
            B0
          ) : null, U !== null && Nv(
            se,
            ke,
            U,
            Xe,
            !1
          ), Q !== null && yt !== null && Nv(
            se,
            yt,
            Q,
            Xe,
            !0
          )));
        }
        e: {
          if (U = H ? li(H) : window, Q = U.nodeName && U.nodeName.toLowerCase(), Q === "select" || Q === "input" && U.type === "file")
            var Le = jl;
          else if (Su(U))
            if (Ss)
              Le = Eu;
            else {
              Le = Rf;
              var Ct = As;
            }
          else
            Q = U.nodeName, !Q || Q.toLowerCase() !== "input" || U.type !== "checkbox" && U.type !== "radio" ? H && hr(H.elementType) && (Le = jl) : Le = Nf;
          if (Le && (Le = Le(e, H))) {
            Il(
              se,
              Le,
              n,
              F
            );
            break e;
          }
          Ct && Ct(e, U, H);
        }
        switch (Ct = H ? li(H) : window, e) {
          case "focusin":
            (Su(Ct) || Ct.contentEditable === "true") && (Qr = Ct, Cu = H, yr = null);
            break;
          case "focusout":
            yr = Cu = Qr = null;
            break;
          case "mousedown":
            Ms = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Ms = !1, Ru(se, n, F);
            break;
          case "selectionchange":
            if (Ho) break;
          case "keydown":
          case "keyup":
            Ru(se, n, F);
        }
        var et;
        if (bu)
          e: {
            switch (e) {
              case "compositionstart":
                var rt = "onCompositionStart";
                break e;
              case "compositionend":
                rt = "onCompositionEnd";
                break e;
              case "compositionupdate":
                rt = "onCompositionUpdate";
                break e;
            }
            rt = void 0;
          }
        else
          ci ? Ln(e, n) && (rt = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (rt = "onCompositionStart");
        rt && (zo && n.locale !== "ko" && (ci || rt !== "onCompositionStart" ? rt === "onCompositionEnd" && ci && (et = Ot()) : (Ee = F, $e = "value" in Ee ? Ee.value : Ee.textContent, ci = !0)), Ct = Ic(H, rt), 0 < Ct.length && (rt = new Ro(
          rt,
          e,
          null,
          n,
          F
        ), se.push({ event: rt, listeners: Ct }), et ? rt.data = et : (et = Xr(n), et !== null && (rt.data = et)))), (et = _u ? Io(e, n) : _s(e, n)) && (rt = Ic(H, "onBeforeInput"), 0 < rt.length && (Ct = new Ro(
          "onBeforeInput",
          "beforeinput",
          null,
          n,
          F
        ), se.push({
          event: Ct,
          listeners: rt
        }), Ct.data = et)), D0(
          se,
          e,
          H,
          n,
          F
        );
      }
      Cv(se, t);
    });
  }
  function ao(e, t, n) {
    return {
      instance: e,
      listener: t,
      currentTarget: n
    };
  }
  function Ic(e, t) {
    for (var n = t + "Capture", a = []; e !== null; ) {
      var s = e, o = s.stateNode;
      if (s = s.tag, s !== 5 && s !== 26 && s !== 27 || o === null || (s = A(e, n), s != null && a.unshift(
        ao(e, s, o)
      ), s = A(e, t), s != null && a.push(
        ao(e, s, o)
      )), e.tag === 3) return a;
      e = e.return;
    }
    return [];
  }
  function B0(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function Nv(e, t, n, a, s) {
    for (var o = t._reactName, v = []; n !== null && n !== a; ) {
      var T = n, N = T.alternate, H = T.stateNode;
      if (T = T.tag, N !== null && N === a) break;
      T !== 5 && T !== 26 && T !== 27 || H === null || (N = H, s ? (H = A(n, o), H != null && v.unshift(
        ao(n, H, N)
      )) : s || (H = A(n, o), H != null && v.push(
        ao(n, H, N)
      ))), n = n.return;
    }
    v.length !== 0 && e.push({ event: t, listeners: v });
  }
  var U0 = /\\r\\n?/g, L0 = /\\u0000|\\uFFFD/g;
  function Dv(e) {
    return (typeof e == "string" ? e : "" + e).replace(U0, \`
\`).replace(L0, "");
  }
  function zv(e, t) {
    return t = Dv(t), Dv(e) === t;
  }
  function Gt(e, t, n, a, s, o) {
    switch (n) {
      case "children":
        if (typeof a == "string")
          t === "body" || t === "textarea" && a === "" || ui(e, a);
        else if (typeof a == "number" || typeof a == "bigint")
          t !== "body" && ui(e, "" + a);
        else return;
        break;
      case "className":
        Ea(e, "class", a);
        break;
      case "tabIndex":
        Ea(e, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Ea(e, n, a);
        break;
      case "style":
        dr(e, a, o);
        return;
      case "data":
        if (t !== "object") {
          Ea(e, "data", a);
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
        a = Vr(a), e.setAttribute(n, a);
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
          typeof o == "function" && (n === "formAction" ? (t !== "input" && Gt(e, t, "name", s.name, s, null), Gt(
            e,
            t,
            "formEncType",
            s.formEncType,
            s,
            null
          ), Gt(
            e,
            t,
            "formMethod",
            s.formMethod,
            s,
            null
          ), Gt(
            e,
            t,
            "formTarget",
            s.formTarget,
            s,
            null
          )) : (Gt(e, t, "encType", s.encType, s, null), Gt(e, t, "method", s.method, s, null), Gt(e, t, "target", s.target, s, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          e.removeAttribute(n);
          break;
        }
        a = Vr(a), e.setAttribute(n, a);
        break;
      case "onClick":
        a != null && (e.onclick = ha);
        return;
      case "onScroll":
        a != null && Et("scroll", e);
        return;
      case "onScrollEnd":
        a != null && Et("scrollend", e);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(u(61));
          if (n = a.__html, n != null) {
            if (s.children != null) throw Error(u(60));
            o?.__html !== n && (e.innerHTML = n);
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
        n = Vr(a), e.setAttributeNS(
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
        Et("beforetoggle", e), Et("toggle", e), Vi(e, "popover", a);
        break;
      case "xlinkActuate":
        $n(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        $n(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        $n(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        $n(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        $n(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        $n(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        $n(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        $n(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        $n(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          a
        );
        break;
      case "is":
        Vi(e, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N")
          n = Yr.get(n) || n, Vi(e, n, a);
        else return;
    }
    St = !0;
  }
  function sh(e, t, n, a, s, o) {
    switch (n) {
      case "style":
        dr(e, a, o);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(u(61));
          if (n = a.__html, n != null) {
            if (s.children != null) throw Error(u(60));
            o?.__html !== n && (e.innerHTML = n);
          }
        }
        break;
      case "children":
        if (typeof a == "string") ui(e, a);
        else if (typeof a == "number" || typeof a == "bigint")
          ui(e, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && Et("scroll", e);
        return;
      case "onScrollEnd":
        a != null && Et("scrollend", e);
        return;
      case "onClick":
        a != null && (e.onclick = ha);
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
        if (!qa.hasOwnProperty(n))
          e: {
            if (n[0] === "o" && n[1] === "n" && (s = n.endsWith("Capture"), o = n.slice(2, s ? n.length - 7 : void 0), t = e[on] || null, t = t != null ? t[n] : null, typeof t == "function" && e.removeEventListener(o, t, s), typeof a == "function")) {
              typeof t != "function" && t !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(o, a, s);
              break e;
            }
            St = !0, n in e ? e[n] = a : a === !0 ? e.setAttribute(n, "") : Vi(e, n, a);
          }
        return;
    }
    St = !0;
  }
  function ea(e, t, n) {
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
        Et("error", e), Et("load", e);
        var a = !1, s = !1, o;
        for (o in n)
          if (n.hasOwnProperty(o)) {
            var v = n[o];
            if (v != null)
              switch (o) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  s = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(u(137, t));
                default:
                  Gt(e, t, o, v, n, null);
              }
          }
        s && Gt(e, t, "srcSet", n.srcSet, n, null), a && Gt(e, t, "src", n.src, n, null);
        return;
      case "input":
        Et("invalid", e);
        var T = o = v = s = null, N = null, H = null;
        for (a in n)
          if (n.hasOwnProperty(a)) {
            var F = n[a];
            if (F != null)
              switch (a) {
                case "name":
                  s = F;
                  break;
                case "type":
                  v = F;
                  break;
                case "checked":
                  N = F;
                  break;
                case "defaultChecked":
                  H = F;
                  break;
                case "value":
                  o = F;
                  break;
                case "defaultValue":
                  T = F;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (F != null)
                    throw Error(u(137, t));
                  break;
                default:
                  Gt(e, t, a, F, n, null);
              }
          }
        ki(
          e,
          o,
          T,
          N,
          H,
          v,
          s,
          !1
        );
        return;
      case "select":
        Et("invalid", e), a = v = o = null;
        for (s in n)
          if (n.hasOwnProperty(s) && (T = n[s], T != null))
            switch (s) {
              case "value":
                o = T;
                break;
              case "defaultValue":
                v = T;
                break;
              case "multiple":
                a = T;
              default:
                Gt(e, t, s, T, n, null);
            }
        t = o, n = v, e.multiple = !!a, t != null ? Ma(e, !!a, t, !1) : n != null && Ma(e, !!a, n, !0);
        return;
      case "textarea":
        Et("invalid", e), o = s = a = null;
        for (v in n)
          if (n.hasOwnProperty(v) && (T = n[v], T != null))
            switch (v) {
              case "value":
                a = T;
                break;
              case "defaultValue":
                s = T;
                break;
              case "children":
                o = T;
                break;
              case "dangerouslySetInnerHTML":
                if (T != null) throw Error(u(91));
                break;
              default:
                Gt(e, t, v, T, n, null);
            }
        ka(e, a, s, o);
        return;
      case "option":
        for (N in n)
          n.hasOwnProperty(N) && (a = n[N], a != null) && (N === "selected" ? e.selected = a && typeof a != "function" && typeof a != "symbol" : Gt(e, t, N, a, n, null));
        return;
      case "dialog":
        Et("beforetoggle", e), Et("toggle", e), Et("cancel", e), Et("close", e);
        break;
      case "iframe":
      case "object":
        Et("load", e);
        break;
      case "video":
      case "audio":
        for (a = 0; a < no.length; a++)
          Et(no[a], e);
        break;
      case "image":
        Et("error", e), Et("load", e);
        break;
      case "details":
        Et("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        Et("error", e), Et("load", e);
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
        for (H in n)
          if (n.hasOwnProperty(H) && (a = n[H], a != null))
            switch (H) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(u(137, t));
              default:
                Gt(e, t, H, a, n, null);
            }
        return;
      default:
        if (hr(t)) {
          for (F in n)
            n.hasOwnProperty(F) && (a = n[F], a !== void 0 && sh(
              e,
              t,
              F,
              a,
              n,
              void 0
            ));
          return;
        }
    }
    for (T in n)
      n.hasOwnProperty(T) && (a = n[T], a != null && Gt(e, t, T, a, n, null));
  }
  var H0 = {};
  function q0(e, t, n, a) {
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
        var s = null, o = null, v = null, T = null, N = null, H = null, F = null;
        for (Q in n) {
          var se = n[Q];
          if (n.hasOwnProperty(Q) && se != null)
            switch (Q) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                N = se;
              default:
                a.hasOwnProperty(Q) || Gt(e, t, Q, null, a, se);
            }
        }
        for (var U in a) {
          var Q = a[U];
          if (se = n[U], a.hasOwnProperty(U) && (Q != null || se != null))
            switch (U) {
              case "type":
                Q !== se && (St = !0), o = Q;
                break;
              case "name":
                Q !== se && (St = !0), s = Q;
                break;
              case "checked":
                Q !== se && (St = !0), H = Q;
                break;
              case "defaultChecked":
                Q !== se && (St = !0), F = Q;
                break;
              case "value":
                Q !== se && (St = !0), v = Q;
                break;
              case "defaultValue":
                Q !== se && (St = !0), T = Q;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (Q != null)
                  throw Error(u(137, t));
                break;
              default:
                Q !== se && Gt(
                  e,
                  t,
                  U,
                  Q,
                  a,
                  se
                );
            }
        }
        Ya(
          e,
          v,
          T,
          N,
          H,
          F,
          o,
          s
        );
        return;
      case "select":
        Q = v = T = U = null;
        for (o in n)
          if (N = n[o], n.hasOwnProperty(o) && N != null)
            switch (o) {
              case "value":
                break;
              case "multiple":
                Q = N;
              default:
                a.hasOwnProperty(o) || Gt(
                  e,
                  t,
                  o,
                  null,
                  a,
                  N
                );
            }
        for (s in a)
          if (o = a[s], N = n[s], a.hasOwnProperty(s) && (o != null || N != null))
            switch (s) {
              case "value":
                o !== N && (St = !0), U = o;
                break;
              case "defaultValue":
                o !== N && (St = !0), T = o;
                break;
              case "multiple":
                o !== N && (St = !0), v = o;
              default:
                o !== N && Gt(
                  e,
                  t,
                  s,
                  o,
                  a,
                  N
                );
            }
        t = T, n = v, a = Q, U != null ? Ma(e, !!n, U, !1) : !!a != !!n && (t != null ? Ma(e, !!n, t, !0) : Ma(e, !!n, n ? [] : "", !1));
        return;
      case "textarea":
        Q = U = null;
        for (T in n)
          if (s = n[T], n.hasOwnProperty(T) && s != null && !a.hasOwnProperty(T))
            switch (T) {
              case "value":
                break;
              case "children":
                break;
              default:
                Gt(e, t, T, null, a, s);
            }
        for (v in a)
          if (s = a[v], o = n[v], a.hasOwnProperty(v) && (s != null || o != null))
            switch (v) {
              case "value":
                s !== o && (St = !0), U = s;
                break;
              case "defaultValue":
                s !== o && (St = !0), Q = s;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (s != null) throw Error(u(91));
                break;
              default:
                s !== o && Gt(e, t, v, s, a, o);
            }
        ds(e, U, Q);
        return;
      case "option":
        for (var ke in n)
          U = n[ke], n.hasOwnProperty(ke) && U != null && !a.hasOwnProperty(ke) && (ke === "selected" ? e.selected = !1 : Gt(
            e,
            t,
            ke,
            null,
            a,
            U
          ));
        for (N in a)
          U = a[N], Q = n[N], a.hasOwnProperty(N) && U !== Q && (U != null || Q != null) && (N === "selected" ? (U !== Q && (St = !0), e.selected = U && typeof U != "function" && typeof U != "symbol") : Gt(
            e,
            t,
            N,
            U,
            a,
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
        for (var Xe in n)
          U = n[Xe], n.hasOwnProperty(Xe) && U != null && !a.hasOwnProperty(Xe) && Gt(e, t, Xe, null, a, U);
        for (H in a)
          if (U = a[H], Q = n[H], a.hasOwnProperty(H) && U !== Q && (U != null || Q != null))
            switch (H) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (U != null)
                  throw Error(u(137, t));
                break;
              default:
                Gt(
                  e,
                  t,
                  H,
                  U,
                  a,
                  Q
                );
            }
        return;
      default:
        if (hr(t)) {
          for (var yt in n)
            U = n[yt], n.hasOwnProperty(yt) && U !== void 0 && !a.hasOwnProperty(yt) && sh(
              e,
              t,
              yt,
              void 0,
              a,
              U
            );
          for (F in a)
            U = a[F], Q = n[F], !a.hasOwnProperty(F) || U === Q || U === void 0 && Q === void 0 || sh(
              e,
              t,
              F,
              U,
              a,
              Q
            );
          return;
        }
    }
    for (var L in n)
      U = n[L], n.hasOwnProperty(L) && U != null && !a.hasOwnProperty(L) && Gt(e, t, L, null, a, U);
    for (se in a)
      U = a[se], Q = n[se], !a.hasOwnProperty(se) || U === Q || U == null && Q == null || Gt(e, t, se, U, a, Q);
  }
  function Iv(e) {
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
  function Y0() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), a = 0; a < n.length; a++) {
        var s = n[a], o = s.transferSize, v = s.initiatorType, T = s.duration;
        if (o && T && Iv(v)) {
          for (v = 0, T = s.responseEnd, a += 1; a < n.length; a++) {
            var N = n[a], H = N.startTime;
            if (H > T) break;
            var F = N.transferSize, se = N.initiatorType;
            F && Iv(se) && (N = N.responseEnd, v += F * (N < T ? 1 : (T - H) / (N - H)));
          }
          if (--a, t += 8 * (o + v) / (s.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var uh = null, oh = null;
  function io(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function jv(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Bv(e, t) {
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
  function Uv(e, t, n, a) {
    return n = io(
      n
    ).createElement(e), n[nn] = a, n[on] = t, ea(n, e, t), ht(n), n;
  }
  function ch(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var fh = null;
  function V0() {
    var e = window.event;
    return e && e.type === "popstate" ? e === fh ? !1 : (fh = e, !0) : (fh = null, !1);
  }
  var dh = typeof setTimeout == "function" ? setTimeout : void 0, K0 = typeof clearTimeout == "function" ? clearTimeout : void 0, Lv = typeof Promise == "function" ? Promise : void 0, Hv = typeof requestAnimationFrame == "function" ? requestAnimationFrame : dh, G0 = typeof queueMicrotask == "function" ? queueMicrotask : typeof Lv < "u" ? function(e) {
    return Lv.resolve(null).then(e).catch(X0);
  } : dh;
  function X0(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function hl(e) {
    return e === "head";
  }
  function qv(e, t) {
    var n = t, a = 0;
    do {
      var s = n.nextSibling;
      if (e.removeChild(n), s && s.nodeType === 8)
        if (n = s.data, n === "/$" || n === "/&") {
          if (a === 0) {
            e.removeChild(s), tu(t);
            return;
          }
          a--;
        } else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&")
          a++;
        else if (n === "html")
          _h(
            e.ownerDocument.documentElement
          );
        else if (n === "head") {
          n = e.ownerDocument.head, _h(n);
          for (var o = n.firstChild; o; ) {
            var v = o.nextSibling, T = o.nodeName;
            o[or] || T === "SCRIPT" || T === "STYLE" || T === "LINK" && o.rel.toLowerCase() === "stylesheet" || n.removeChild(o), o = v;
          }
        } else
          n === "body" && _h(e.ownerDocument.body);
      n = s;
    } while (n);
    tu(t);
  }
  function Yv(e, t) {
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
  function Vv(e, t, n) {
    if (t = CSS.escape(t) !== t ? "r-" + btoa(t).replace(/=/g, "") : t, e.style.viewTransitionName = t, n != null && (e.style.viewTransitionClass = n), n = getComputedStyle(e), n.display === "inline") {
      if (t = e.getClientRects(), t.length === 1) var a = 1;
      else
        for (var s = a = 0; s < t.length; s++) {
          var o = t[s];
          0 < o.width && 0 < o.height && a++;
        }
      a === 1 && (e = e.style, e.display = t.length === 1 ? "inline-block" : "block", e.marginTop = "-" + n.paddingTop, e.marginBottom = "-" + n.paddingBottom);
    }
  }
  function Kv(e, t) {
    e = e.style, t = t.style;
    var n = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    e.viewTransitionName = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), n = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, e.viewTransitionClass = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (n = t.display, e.display = n == null || typeof n == "boolean" ? "" : n, n = t.margin, n != null ? e.margin = n : (n = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = n == null || typeof n == "boolean" ? "" : n, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function Z0(e, t, n) {
    return n = n.ownerDocument.defaultView, {
      rect: e,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= e.bottom && 0 <= e.right && e.top <= n.innerHeight && e.left <= n.innerWidth
    };
  }
  function hh(e) {
    var t = e.getBoundingClientRect(), n = getComputedStyle(e);
    return Z0(t, n, e);
  }
  function Q0(e) {
    return e.documentElement.clientHeight;
  }
  function $0(e) {
    this.addEventListener("load", e), this.addEventListener("error", e);
  }
  function P0(e, t, n, a, s, o, v, T, N) {
    var H = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var F = H.startViewTransition({
        update: function() {
          var U = H.defaultView, Q = U.navigation && U.navigation.transition, ke = H.fonts.status;
          a();
          var Xe = [];
          if (ke === "loaded" && (Q0(H), H.fonts.status === "loading" && Xe.push(H.fonts.ready)), ke = Xe.length, e !== null)
            for (var yt = e.suspenseyImages, L = 0, I = 0; I < yt.length; I++) {
              var X = yt[I];
              if (!X.complete) {
                var le = X.getBoundingClientRect();
                if (0 < le.bottom && 0 < le.right && le.top < U.innerHeight && le.left < U.innerWidth) {
                  if (L += fy(X), L > Uc) {
                    Xe.length = ke;
                    break;
                  }
                  X = new Promise(
                    $0.bind(X)
                  ), Xe.push(X);
                }
              }
            }
          if (0 < Xe.length)
            return U = Promise.race([
              Promise.all(Xe),
              new Promise(function(Le) {
                return setTimeout(Le, 500);
              })
            ]).then(s, s), (Q ? Promise.allSettled([Q.finished, U]) : U).then(o, o);
          if (s(), Q)
            return Q.finished.then(
              o,
              o
            );
          o();
        },
        types: n
      });
      H.__reactViewTransition = F;
      var se = [];
      return F.ready.then(
        function() {
          for (var U = H.documentElement.getAnimations({
            subtree: !0
          }), Q = 0; Q < U.length; Q++) {
            var ke = U[Q], Xe = ke.effect, yt = Xe.pseudoElement;
            if (yt != null && yt.startsWith("::view-transition")) {
              se.push(ke), ke = Xe.getKeyframes();
              for (var L = yt = void 0, I = !0, X = 0; X < ke.length; X++) {
                var le = ke[X], Le = le.width;
                if (yt === void 0) yt = Le;
                else if (yt !== Le) {
                  I = !1;
                  break;
                }
                if (Le = le.height, L === void 0) L = Le;
                else if (L !== Le) {
                  I = !1;
                  break;
                }
                delete le.width, delete le.height, le.transform === "none" && delete le.transform;
              }
              I && yt !== void 0 && L !== void 0 && (Xe.setKeyframes(ke), I = getComputedStyle(
                Xe.target,
                Xe.pseudoElement
              ), I.width !== yt || I.height !== L) && (I = ke[0], I.width = yt, I.height = L, I = ke[ke.length - 1], I.width = yt, I.height = L, Xe.setKeyframes(ke));
            }
          }
          v();
        },
        function(U) {
          H.__reactViewTransition === F && (H.__reactViewTransition = null);
          try {
            typeof U == "object" && U !== null && U.name === "InvalidStateError" && (U.message === "View transition was skipped because document visibility state is hidden." || U.message === "Skipping view transition because document visibility state has become hidden." || U.message === "Skipping view transition because viewport size changed." || U.message === "Transition was aborted because of invalid state") && (U = null), U !== null && N(U);
          } finally {
            a(), s(), v();
          }
        }
      ), F.finished.finally(function() {
        for (var U = 0; U < se.length; U++)
          se[U].cancel();
        H.__reactViewTransition === F && (H.__reactViewTransition = null), T();
      }), F;
    } catch {
      return a(), s(), v(), null;
    }
  }
  function ts(e, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
  }
  ts.prototype.animate = function(e, t) {
    return t = typeof t == "number" ? { duration: t } : Ae({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
  }, ts.prototype.getAnimations = function() {
    for (var e = this._scope, t = this._selector, n = e.getAnimations({ subtree: !0 }), a = [], s = 0; s < n.length; s++) {
      var o = n[s].effect;
      o !== null && o.target === e && o.pseudoElement === t && a.push(n[s]);
    }
    return a;
  }, ts.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function Gv(e) {
    return {
      name: e,
      group: new ts("group", e),
      imagePair: new ts("image-pair", e),
      old: new ts("old", e),
      new: new ts("new", e)
    };
  }
  function Pa(e) {
    this._fragmentFiber = e, this._observers = this._eventListeners = null;
  }
  Pa.prototype.addEventListener = function(e, t, n) {
    var a = null, s = null;
    if (!(n != null && typeof n != "boolean" && (a = n.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var o = this._eventListeners;
      if (Zv(o, e, t, n) === -1) {
        var v = this, T = t;
        n != null && typeof n != "boolean" && n.once === !0 && (T = function(N) {
          v.removeEventListener(
            e,
            t,
            n
          ), typeof t == "function" ? t.call(this, N) : t.handleEvent(N);
        }), a !== null && (s = v.removeEventListener.bind(
          v,
          e,
          t,
          n
        ), a.addEventListener("abort", s, { once: !0 }), s = a.removeEventListener.bind(a, "abort", s)), a = $s(n), o.push({
          type: e,
          listener: t,
          optionsOrUseCapture: n,
          attachedListener: T,
          cleanup: s
        }), S(
          this._fragmentFiber.child,
          !1,
          F0,
          e,
          T,
          a
        );
      }
      this._eventListeners = o;
    }
  };
  function F0(e, t, n, a) {
    return ce(e).addEventListener(
      t,
      n,
      a
    ), !1;
  }
  Pa.prototype.removeEventListener = function(e, t, n) {
    var a = this._eventListeners;
    if (a !== null && (t = Zv(
      a,
      e,
      t,
      n
    ), t !== -1)) {
      var s = a[t];
      n = s.attachedListener;
      var o = s.cleanup;
      s = $s(s.optionsOrUseCapture), S(
        this._fragmentFiber.child,
        !1,
        J0,
        e,
        n,
        s
      ), a.splice(t, 1), o !== null && o();
    }
  };
  function J0(e, t, n, a) {
    return ce(e).removeEventListener(
      t,
      n,
      a
    ), !1;
  }
  function $s(e) {
    return e != null && typeof e != "boolean" && (e.once === !0 || e.signal instanceof AbortSignal) ? { capture: e.capture, passive: e.passive } : e;
  }
  function Xv(e) {
    return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
  }
  function Zv(e, t, n, a) {
    if (e.length === 0) return -1;
    a = Xv(a);
    for (var s = 0; s < e.length; s++) {
      var o = e[s];
      if (o.type === t && o.listener === n && Xv(o.optionsOrUseCapture) === a)
        return s;
    }
    return -1;
  }
  Pa.prototype.dispatchEvent = function(e) {
    var t = C(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = ce(t);
    var n = this._eventListeners;
    if (n !== null && 0 < n.length || !e.bubbles) {
      var a = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (n)
        for (var s = 0; s < n.length; s++) {
          var o = n[s];
          a.addEventListener(
            o.type,
            o.attachedListener,
            $s(o.optionsOrUseCapture)
          );
        }
      if (t.appendChild(a), e = a.dispatchEvent(e), n)
        for (s = 0; s < n.length; s++)
          o = n[s], a.removeEventListener(
            o.type,
            o.attachedListener,
            $s(o.optionsOrUseCapture)
          );
      return t.removeChild(a), e;
    }
    return t.dispatchEvent(e);
  }, Pa.prototype.focus = function(e) {
    S(
      this._fragmentFiber.child,
      !0,
      Qv,
      e,
      void 0,
      void 0
    );
  };
  function Qv(e, t) {
    return e.tag === 6 ? !1 : (e = ce(e), cb(e, t));
  }
  Pa.prototype.focusLast = function(e) {
    var t = [];
    S(
      this._fragmentFiber.child,
      !0,
      mh,
      t,
      void 0,
      void 0
    );
    for (var n = t.length - 1; 0 <= n && !Qv(t[n], e); n--) ;
  };
  function mh(e, t) {
    return t.push(e), !1;
  }
  Pa.prototype.blur = function() {
    var e = C(
      this._fragmentFiber
    );
    e !== null && (e = ce(e), e = io(e).activeElement, e !== null && S(
      this._fragmentFiber.child,
      !1,
      W0,
      e,
      void 0,
      void 0
    ));
  };
  function W0(e, t) {
    return e.tag === 6 ? !1 : (e = ce(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
  }
  Pa.prototype.observeUsing = function(e) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), S(
      this._fragmentFiber.child,
      !1,
      eb,
      e,
      void 0,
      void 0
    );
  };
  function eb(e, t) {
    return e.tag === 6 || (e = ce(e), t.observe(e)), !1;
  }
  Pa.prototype.unobserveUsing = function(e) {
    var t = this._observers;
    if (t !== null && t.has(e)) {
      t.delete(e), S(
        this._fragmentFiber.child,
        !1,
        tb,
        e,
        void 0,
        void 0
      );
      for (var n = t = 0; n < Ii.length; n++) {
        var a = Ii[n];
        a.fragmentInstance === this && a.observer === e ? e.unobserve(a.instance) : Ii[t++] = a;
      }
      Ii.length = t;
    }
  };
  function tb(e, t) {
    return e.tag === 6 || (e = ce(e), t.unobserve(e)), !1;
  }
  var Ii = [], ph = !1;
  function nb(e, t, n) {
    Ii.push({
      fragmentInstance: e,
      observer: t,
      instance: n
    }), ph || (ph = !0, fb(function() {
      ph = !1;
      var a = Ii;
      Ii = [];
      for (var s = 0; s < a.length; s++) {
        var o = a[s];
        o.observer.unobserve(o.instance);
      }
    }));
  }
  Pa.prototype.getClientRects = function() {
    var e = [];
    return S(
      this._fragmentFiber.child,
      !1,
      ab,
      e,
      void 0,
      void 0
    ), e;
  };
  function ab(e, t) {
    if (e.tag === 6) {
      e = e.stateNode;
      var n = e.ownerDocument.createRange();
      n.selectNodeContents(e), t.push.apply(t, n.getClientRects());
    } else
      e = ce(e), t.push.apply(t, e.getClientRects());
    return !1;
  }
  Pa.prototype.getRootNode = function(e) {
    var t = C(
      this._fragmentFiber
    );
    return t === null ? this : ce(t).getRootNode(e);
  }, Pa.prototype.compareDocumentPosition = function(e) {
    var t = C(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var n = [];
    S(
      this._fragmentFiber.child,
      !1,
      mh,
      n,
      void 0,
      void 0
    );
    var a = ce(t);
    if (n.length === 0) {
      if (n = a, D(this._fragmentFiber)) {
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
      var s = a = n.compareDocumentPosition(e);
      return n === e ? s = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (n = w(t)[1], n === null ? s = Node.DOCUMENT_POSITION_PRECEDING : (e = ce(n).compareDocumentPosition(
        e
      ), s = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), s |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = ce(n[0]), s = ce(n[n.length - 1]);
    var o = D(this._fragmentFiber) ? t.parentElement : a;
    if (o == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = o.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, o = o.compareDocumentPosition(s) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var v = t.compareDocumentPosition(e), T = s.compareDocumentPosition(e), N = v & Node.DOCUMENT_POSITION_CONTAINED_BY || T & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return T = a && o && v & Node.DOCUMENT_POSITION_FOLLOWING && T & Node.DOCUMENT_POSITION_PRECEDING, t = a && t === e || o && s === e || N || T ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && t === e || !o && s === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : v, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || ib(
      t,
      this._fragmentFiber,
      n[0],
      n[n.length - 1],
      e
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function ib(e, t, n, a, s) {
    var o = ri(s);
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
        return o = s.ownerDocument, s === o || s === o.documentElement || s === o.body;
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
    return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!o) && !(t = o === n) && (t = ze(
      n,
      o,
      qe
    ), t === null ? t = !1 : (S(
      t,
      !0,
      J,
      o,
      n
    ), o = he, he = null, t = o !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!o) && !(t = o === a) && (t = ze(
      a,
      o,
      qe
    ), t === null ? t = !1 : (S(
      t,
      !0,
      we,
      o,
      a
    ), o = he, oe = he = null, t = o !== null)), t) : !1;
  }
  function $v(e, t) {
    var n = e.ownerDocument.createRange();
    n.selectNodeContents(e), e = n.getBoundingClientRect(), window.scrollTo(
      window.scrollX + e.left,
      t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight
    );
  }
  Pa.prototype.scrollIntoView = function(e) {
    if (typeof e == "object") throw Error(u(566));
    var t = [];
    S(
      this._fragmentFiber.child,
      !1,
      mh,
      t,
      void 0,
      void 0
    );
    var n = e !== !1;
    if (t.length === 0) {
      var a = w(
        this._fragmentFiber
      );
      if (a = n ? a[1] || a[0] || C(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        e = ce(a), $v(e, n);
        return;
      }
      if (a = ce(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          n = "host" in a ? a.host : null, n !== null && n.scrollIntoView(e);
          return;
        }
        a.scrollIntoView(e);
      }
    }
    for (a = n ? t.length - 1 : 0; a !== (n ? -1 : t.length); ) {
      var s = t[a];
      s.tag === 6 ? (s = ce(s), $v(s, n)) : ce(s).scrollIntoView(e), a += n ? -1 : 1;
    }
  };
  function rb(e, t) {
    return e = ce(e), Pv(e, t), !1;
  }
  function Pv(e, t) {
    e.reactFragments == null && (e.reactFragments = /* @__PURE__ */ new Set()), e.reactFragments.add(t);
  }
  function Fv(e, t) {
    var n = t._eventListeners;
    if (n !== null)
      for (var a = 0; a < n.length; a++) {
        var s = n[a];
        e.addEventListener(
          s.type,
          s.attachedListener,
          $s(s.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(o) {
      for (var v = 0, T = 0; T < Ii.length; T++) {
        var N = Ii[T];
        (N.fragmentInstance !== t || N.observer !== o || N.instance !== e) && (Ii[v++] = N);
      }
      Ii.length = v, o.observe(e);
    }), Pv(e, t));
  }
  function lb(e, t) {
    var n = t._eventListeners;
    if (n !== null)
      for (var a = 0; a < n.length; a++) {
        var s = n[a];
        e.removeEventListener(
          s.type,
          s.attachedListener,
          $s(s.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(o) {
      typeof o.rootMargin == "string" ? nb(
        t,
        o,
        e
      ) : o.unobserve(e);
    }), e.reactFragments != null && e.reactFragments.delete(t));
  }
  function vh(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var n = t;
      switch (t = t.nextSibling, n.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          vh(n), la(n);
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
  function sb(e, t, n, a) {
    for (; e.nodeType === 1; ) {
      var s = n;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!a && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (a) {
        if (!e[or])
          switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (o = e.getAttribute("rel"), o === "stylesheet" && e.hasAttribute("data-precedence"))
                break;
              if (o !== s.rel || e.getAttribute("href") !== (s.href == null || s.href === "" ? null : s.href) || e.getAttribute("crossorigin") !== (s.crossOrigin == null ? null : s.crossOrigin) || e.getAttribute("title") !== (s.title == null ? null : s.title))
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (o = e.getAttribute("src"), (o !== (s.src == null ? null : s.src) || e.getAttribute("type") !== (s.type == null ? null : s.type) || e.getAttribute("crossorigin") !== (s.crossOrigin == null ? null : s.crossOrigin)) && o && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var o = s.name == null ? null : "" + s.name;
        if (s.type === "hidden" && e.getAttribute("name") === o)
          return e;
      } else return e;
      if (e = di(e.nextSibling), e === null) break;
    }
    return null;
  }
  function ub(e, t, n) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = di(e.nextSibling), e === null)) return null;
    return e;
  }
  function Jv(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = di(e.nextSibling), e === null)) return null;
    return e;
  }
  function yh(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function gh(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function ob(e, t) {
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
  function di(e) {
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
  var bh = null;
  function Wv(e) {
    e = e.nextSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var n = e.data;
        if (n === "/$" || n === "/&") {
          if (t === 0)
            return di(e.nextSibling);
          t--;
        } else
          n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function ey(e) {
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
  function cb(e, t) {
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
  function fb(e) {
    Hv(function() {
      Hv(function(t) {
        return e(t);
      });
    });
  }
  function ty(e, t, n) {
    switch (t = io(n), e) {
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
  function ny(e, t, n) {
    for (var a in n) {
      var s = n[a];
      n.hasOwnProperty(a) && s != null && Gt(e, t, a, null, H0, s);
    }
    n.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === ha && (e.onclick = null), la(e);
  }
  function _h(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    la(e);
  }
  var hi = /* @__PURE__ */ new Map(), ay = /* @__PURE__ */ new Set();
  function ro(e) {
    if (typeof e.getRootNode == "function") {
      var t = e.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  var Or = tt.d;
  tt.d = {
    f: db,
    r: hb,
    D: mb,
    C: pb,
    L: vb,
    m: yb,
    X: bb,
    S: gb,
    M: _b
  };
  function db() {
    var e = Or.f(), t = wc();
    return e || t;
  }
  function hb(e) {
    var t = _n(e);
    t !== null && t.tag === 5 && t.type === "form" ? rp(t) : Or.r(e);
  }
  var Ps = typeof document > "u" ? null : document;
  function iy(e, t, n) {
    var a = Ps;
    if (a && typeof t == "string" && t) {
      var s = Sn(t);
      s = 'link[rel="' + e + '"][href="' + s + '"]', typeof n == "string" && (s += '[crossorigin="' + n + '"]'), ay.has(s) || (ay.add(s), e = { rel: e, crossOrigin: n, href: t }, a.querySelector(s) === null && (t = a.createElement("link"), ea(t, "link", e), ht(t), a.head.appendChild(t)));
    }
  }
  function mb(e) {
    Or.D(e), iy("dns-prefetch", e, null);
  }
  function pb(e, t) {
    Or.C(e, t), iy("preconnect", e, t);
  }
  function vb(e, t, n) {
    Or.L(e, t, n);
    var a = Ps;
    if (a && e && t) {
      var s = 'link[rel="preload"][as="' + Sn(t) + '"]';
      t === "image" && n && n.imageSrcSet ? (s += '[imagesrcset="' + Sn(
        n.imageSrcSet
      ) + '"]', typeof n.imageSizes == "string" && (s += '[imagesizes="' + Sn(
        n.imageSizes
      ) + '"]')) : s += '[href="' + Sn(e) + '"]';
      var o = s;
      switch (t) {
        case "style":
          o = Fs(e);
          break;
        case "script":
          o = Js(e);
      }
      if (!(hi.has(o) || (e = Ae(
        {
          rel: "preload",
          href: t === "image" && n && n.imageSrcSet ? void 0 : e,
          as: t
        },
        n
      ), hi.set(o, e), a.querySelector(s) !== null || t === "style" && a.querySelector(lo(o)) || t === "script" && a.querySelector(so(o))))) {
        var v = a.createElement("link");
        ea(v, "link", e), t === "style" && (v[fa] = !0, v.onload = v.onerror = function() {
          Yi(v);
        }), ht(v), a.head.appendChild(v);
      }
    }
  }
  function yb(e, t) {
    Or.m(e, t);
    var n = Ps;
    if (n && e) {
      var a = t && typeof t.as == "string" ? t.as : "script", s = 'link[rel="modulepreload"][as="' + Sn(a) + '"][href="' + Sn(e) + '"]', o = s;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          o = Js(e);
      }
      if (!hi.has(o) && (e = Ae({ rel: "modulepreload", href: e }, t), hi.set(o, e), n.querySelector(s) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (n.querySelector(so(o)))
              return;
        }
        a = n.createElement("link"), ea(a, "link", e), ht(a), n.head.appendChild(a);
      }
    }
  }
  function gb(e, t, n) {
    Or.S(e, t, n);
    var a = Ps;
    if (a && e) {
      var s = Aa(a).hoistableStyles, o = Fs(e);
      t = t || "default";
      var v = s.get(o);
      if (!v) {
        var T = { loading: 0, preload: null };
        if (v = a.querySelector(
          lo(o)
        ))
          T.loading = 5;
        else {
          e = Ae(
            { rel: "stylesheet", href: e, "data-precedence": t },
            n
          ), (n = hi.get(o)) && Sh(e, n);
          var N = v = a.createElement("link");
          ht(N), ea(N, "link", e), N._p = new Promise(function(H, F) {
            N.onload = H, N.onerror = F;
          }), N.addEventListener("load", function() {
            T.loading |= 1;
          }), N.addEventListener("error", function() {
            T.loading |= 2;
          }), T.loading |= 4, jc(v, t, a);
        }
        v = {
          type: "stylesheet",
          instance: v,
          count: 1,
          state: T
        }, s.set(o, v);
      }
    }
  }
  function bb(e, t) {
    Or.X(e, t);
    var n = Ps;
    if (n && e) {
      var a = Aa(n).hoistableScripts, s = Js(e), o = a.get(s);
      o || (o = n.querySelector(so(s)), o || (e = Ae({ src: e, async: !0 }, t), (t = hi.get(s)) && xh(e, t), o = n.createElement("script"), ht(o), ea(o, "link", e), n.head.appendChild(o)), o = {
        type: "script",
        instance: o,
        count: 1,
        state: null
      }, a.set(s, o));
    }
  }
  function _b(e, t) {
    Or.M(e, t);
    var n = Ps;
    if (n && e) {
      var a = Aa(n).hoistableScripts, s = Js(e), o = a.get(s);
      o || (o = n.querySelector(so(s)), o || (e = Ae({ src: e, async: !0, type: "module" }, t), (t = hi.get(s)) && xh(e, t), o = n.createElement("script"), ht(o), ea(o, "link", e), n.head.appendChild(o)), o = {
        type: "script",
        instance: o,
        count: 1,
        state: null
      }, a.set(s, o));
    }
  }
  function ry(e, t, n, a) {
    var s = (s = Tt.current) ? ro(s) : null;
    if (!s) throw Error(u(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof n.precedence == "string" && typeof n.href == "string" ? (n = Fs(n.href), t = Aa(
          s
        ).hoistableStyles, a = t.get(n), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(n, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
          e = Fs(n.href);
          var o = Aa(
            s
          ).hoistableStyles, v = o.get(e);
          if (v || (s = s.ownerDocument || s, v = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, o.set(e, v), (o = s.querySelector(
            lo(e)
          )) ? o._p || (v.instance = o, v.state.loading = 5) : (o = hi.get(e), o || (o = {
            rel: "preload",
            as: "style",
            href: n.href,
            crossOrigin: n.crossOrigin,
            integrity: n.integrity,
            media: n.media,
            hrefLang: n.hrefLang,
            referrerPolicy: n.referrerPolicy
          }, hi.set(e, o)), Sb(
            s,
            e,
            o,
            v.state
          ))), t && a === null)
            throw Error(u(528, ""));
          return v;
        }
        if (t && a !== null)
          throw Error(u(529, ""));
        return null;
      case "script":
        return t = n.async, n = n.src, typeof n == "string" && t && typeof t != "function" && typeof t != "symbol" ? (n = Js(n), t = Aa(
          s
        ).hoistableScripts, a = t.get(n), a || (a = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, t.set(n, a)), a) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(u(444, e));
    }
  }
  function Fs(e) {
    return 'href="' + Sn(e) + '"';
  }
  function lo(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function ly(e) {
    return Ae({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function Sb(e, t, n, a) {
    if (t = e.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[fa] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      t = e.createElement("link"), t[fa] = !0, t.onload = t.onerror = Yi.bind(null, t), ea(t, "link", n), ht(t), e.head.appendChild(t);
    a.preload = t, t.addEventListener("load", function() {
      return a.loading |= 1;
    }), t.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function Js(e) {
    return '[src="' + Sn(e) + '"]';
  }
  function so(e) {
    return "script[async]" + e;
  }
  function sy(e, t, n) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var a = e.querySelector(
            'style[data-href~="' + Sn(n.href) + '"]'
          );
          if (a)
            return t.instance = a, ht(a), a;
          var s = Ae({}, n, {
            "data-href": n.href,
            "data-precedence": n.precedence,
            href: null,
            precedence: null
          });
          return a = (e.ownerDocument || e).createElement(
            "style"
          ), ht(a), ea(a, "style", s), jc(a, n.precedence, e), t.instance = a;
        case "stylesheet":
          s = Fs(n.href);
          var o = e.querySelector(
            lo(s)
          );
          if (o)
            return t.state.loading |= 4, t.instance = o, ht(o), o;
          a = ly(n), (s = hi.get(s)) && Sh(a, s), o = (e.ownerDocument || e).createElement("link"), ht(o);
          var v = o;
          return v._p = new Promise(function(T, N) {
            v.onload = T, v.onerror = N;
          }), ea(o, "link", a), t.state.loading |= 4, jc(o, n.precedence, e), t.instance = o;
        case "script":
          return o = Js(n.src), (s = e.querySelector(
            so(o)
          )) ? (t.instance = s, ht(s), s) : (a = n, (s = hi.get(o)) && (a = Ae({}, n), xh(a, s)), e = e.ownerDocument || e, s = e.createElement("script"), ht(s), ea(s, "link", a), e.head.appendChild(s), t.instance = s);
        case "void":
          return null;
        default:
          throw Error(u(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (a = t.instance, t.state.loading |= 4, jc(a, n.precedence, e));
    return t.instance;
  }
  function jc(e, t, n) {
    for (var a = n.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), s = a.length ? a[a.length - 1] : null, o = s, v = 0; v < a.length; v++) {
      var T = a[v];
      if (T.dataset.precedence === t) o = T;
      else if (o !== s) break;
    }
    o ? o.parentNode.insertBefore(e, o.nextSibling) : (t = n.nodeType === 9 ? n.head : n, t.insertBefore(e, t.firstChild));
  }
  function Sh(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function xh(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var Bc = null;
  function uy(e, t, n) {
    if (Bc === null) {
      var a = /* @__PURE__ */ new Map(), s = Bc = /* @__PURE__ */ new Map();
      s.set(n, a);
    } else
      s = Bc, a = s.get(n), a || (a = /* @__PURE__ */ new Map(), s.set(n, a));
    if (a.has(e)) return a;
    for (a.set(e, null), n = n.getElementsByTagName(e), s = 0; s < n.length; s++) {
      var o = n[s];
      if (!(o[or] || o[nn] || e === "link" && o.getAttribute("rel") === "stylesheet") && o.namespaceURI !== "http://www.w3.org/2000/svg") {
        var v = o.getAttribute(t) || "";
        v = e + v;
        var T = a.get(v);
        T ? T.push(o) : a.set(v, [o]);
      }
    }
    return a;
  }
  function Th(e, t, n) {
    e = e.ownerDocument || e, e.head.insertBefore(
      n,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function xb(e, t, n) {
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
  function oy(e, t) {
    return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function cy(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function fy(e) {
    return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function dy(e, t) {
    typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += fy(t), e.suspenseyImages.push(t)), e = Eb.bind(e), t.decode().then(e, e));
  }
  function Tb(e, t, n, a) {
    if (n.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (n.state.loading & 4) === 0) {
      if (n.instance === null) {
        var s = Fs(a.href), o = t.querySelector(
          lo(s)
        );
        if (o) {
          t = o._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = uo.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = o, ht(o);
          return;
        }
        o = t.ownerDocument || t, a = ly(a), (s = hi.get(s)) && Sh(a, s), o = o.createElement("link"), ht(o);
        var v = o;
        v._p = new Promise(function(T, N) {
          v.onload = T, v.onerror = N;
        }), ea(o, "link", a), n.instance = o;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && (n.state.loading & 3) === 0 && (e.count++, n = uo.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
    }
  }
  var Uc = 0;
  function Ab(e, t) {
    return e.stylesheets && e.count === 0 && Hc(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
      var a = setTimeout(function() {
        if (e.stylesheets && Hc(e, e.stylesheets), e.unsuspend) {
          var o = e.unsuspend;
          e.unsuspend = null, o();
        }
      }, 6e4 + t);
      0 < e.imgBytes && Uc === 0 && (Uc = 62500 * Y0());
      var s = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && Hc(e, e.stylesheets), e.unsuspend)) {
            var o = e.unsuspend;
            e.unsuspend = null, o();
          }
        },
        (e.imgBytes > Uc ? 50 : 800) + t
      );
      return e.unsuspend = n, function() {
        e.unsuspend = null, clearTimeout(a), clearTimeout(s);
      };
    } : null;
  }
  function hy(e) {
    if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
      if (e.stylesheets) Hc(e, e.stylesheets);
      else if (e.unsuspend) {
        var t = e.unsuspend;
        e.unsuspend = null, t();
      }
    }
  }
  function uo() {
    this.count--, hy(this);
  }
  function Eb() {
    this.imgCount--, hy(this);
  }
  var Lc = null;
  function Hc(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, Lc = /* @__PURE__ */ new Map(), t.forEach(Mb, e), Lc = null, uo.call(e));
  }
  function Mb(e, t) {
    if (!(t.state.loading & 4)) {
      var n = Lc.get(e);
      if (n) var a = n.get(null);
      else {
        n = /* @__PURE__ */ new Map(), Lc.set(e, n);
        for (var s = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), o = 0; o < s.length; o++) {
          var v = s[o];
          (v.nodeName === "LINK" || v.getAttribute("media") !== "not all") && (n.set(v.dataset.precedence, v), a = v);
        }
        a && n.set(null, a);
      }
      s = t.instance, v = s.getAttribute("data-precedence"), o = n.get(v) || a, o === a && n.set(null, s), n.set(v, s), this.count++, a = uo.bind(this), s.addEventListener("load", a), s.addEventListener("error", a), o ? o.parentNode.insertBefore(s, o.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(s, e.firstChild)), t.state.loading |= 4;
    }
  }
  var Ws = {
    $$typeof: Ye,
    Provider: null,
    Consumer: null,
    _currentValue: En,
    _currentValue2: En,
    _threadCount: 0
  };
  function kb(e, t, n, a, s, o, v, T, N) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = ai(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = ai(0), this.hiddenUpdates = ai(null), this.identifierPrefix = a, this.onUncaughtError = s, this.onCaughtError = o, this.onRecoverableError = v, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = N, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function my(e, t, n, a, s, o, v, T, N, H, F, se) {
    return e = new kb(
      e,
      t,
      n,
      v,
      N,
      H,
      F,
      se,
      T
    ), t = 1, o === !0 && (t |= 24), o = z(3, null, null, t), e.current = o, o.stateNode = e, t = Uf(), t.refCount++, e.pooledCache = t, t.refCount++, o.memoizedState = {
      element: a,
      isDehydrated: n,
      cache: t
    }, Yf(o), e;
  }
  function py(e) {
    return e ? (e = k, e) : k;
  }
  function vy(e, t, n, a, s, o) {
    s = py(s), a.context === null ? a.context = s : a.pendingContext = s, a = tl(t), a.payload = { element: n }, o = o === void 0 ? null : o, o !== null && (a.callback = o), n = nl(e, a, t), n !== null && (za(n, e, t), Lu(n, e, t));
  }
  function yy(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function Ah(e, t) {
    yy(e, t), (e = e.alternate) && yy(e, t);
  }
  function gy(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = g(e, 67108864);
      t !== null && za(t, e, 67108864), Ah(e, 67108864);
    }
  }
  function by(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = $a();
      t = Hi(t);
      var n = g(e, t);
      n !== null && za(n, e, t), Ah(e, t);
    }
  }
  var eu = !0;
  function Ob(e, t, n, a) {
    var s = je.T;
    je.T = null;
    var o = tt.p;
    try {
      tt.p = 2, Eh(e, t, n, a);
    } finally {
      tt.p = o, je.T = s;
    }
  }
  function wb(e, t, n, a) {
    var s = je.T;
    je.T = null;
    var o = tt.p;
    try {
      tt.p = 8, Eh(e, t, n, a);
    } finally {
      tt.p = o, je.T = s;
    }
  }
  function Eh(e, t, n, a) {
    if (eu) {
      var s = Mh(a);
      if (s === null)
        lh(
          e,
          t,
          a,
          qc,
          n
        ), Sy(e, a);
      else if (Rb(
        s,
        e,
        t,
        n,
        a
      ))
        a.stopPropagation();
      else if (Sy(e, a), t & 4 && -1 < Cb.indexOf(e)) {
        for (; s !== null; ) {
          var o = _n(s);
          if (o !== null)
            switch (o.tag) {
              case 3:
                if (o = o.stateNode, o.current.memoizedState.isDehydrated) {
                  var v = Qn(o.pendingLanes);
                  if (v !== 0) {
                    var T = o;
                    for (T.pendingLanes |= 2, T.entangledLanes |= 2; v; ) {
                      var N = 1 << 31 - Ce(v);
                      T.entanglements[1] |= N, v &= ~N;
                    }
                    Wi(o), (qt & 6) === 0 && (Mc = kn() + 500, to(0));
                  }
                }
                break;
              case 31:
              case 13:
                T = g(o, 2), T !== null && za(T, o, 2), wc(), Ah(o, 2);
            }
          if (o = Mh(a), o === null && lh(
            e,
            t,
            a,
            qc,
            n
          ), o === s) break;
          s = o;
        }
        s !== null && a.stopPropagation();
      } else
        lh(
          e,
          t,
          a,
          null,
          n
        );
    }
  }
  function Mh(e) {
    return e = Ol(e), kh(e);
  }
  var qc = null;
  function kh(e) {
    if (qc = null, e = ri(e), e !== null) {
      var t = m(e);
      if (t === null) e = null;
      else {
        var n = t.tag;
        if (n === 13) {
          if (e = y(t), e !== null) return e;
          e = null;
        } else if (n === 31) {
          if (e = b(t), e !== null) return e;
          e = null;
        } else if (n === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          e = null;
        } else t !== e && (e = null);
      }
    }
    return qc = e, null;
  }
  function _y(e) {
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
        switch (Tl()) {
          case La:
            return 2;
          case ir:
            return 8;
          case rr:
          case xi:
            return 32;
          case Ui:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Oh = !1, ml = null, pl = null, vl = null, oo = /* @__PURE__ */ new Map(), co = /* @__PURE__ */ new Map(), yl = [], Cb = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Sy(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        ml = null;
        break;
      case "dragenter":
      case "dragleave":
        pl = null;
        break;
      case "mouseover":
      case "mouseout":
        vl = null;
        break;
      case "pointerover":
      case "pointerout":
        oo.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        co.delete(t.pointerId);
    }
  }
  function fo(e, t, n, a, s, o) {
    return e === null || e.nativeEvent !== o ? (e = {
      blockedOn: t,
      domEventName: n,
      eventSystemFlags: a,
      nativeEvent: o,
      targetContainers: [s]
    }, t !== null && (t = _n(t), t !== null && gy(t)), e) : (e.eventSystemFlags |= a, t = e.targetContainers, s !== null && t.indexOf(s) === -1 && t.push(s), e);
  }
  function Rb(e, t, n, a, s) {
    switch (t) {
      case "focusin":
        return ml = fo(
          ml,
          e,
          t,
          n,
          a,
          s
        ), !0;
      case "dragenter":
        return pl = fo(
          pl,
          e,
          t,
          n,
          a,
          s
        ), !0;
      case "mouseover":
        return vl = fo(
          vl,
          e,
          t,
          n,
          a,
          s
        ), !0;
      case "pointerover":
        var o = s.pointerId;
        return oo.set(
          o,
          fo(
            oo.get(o) || null,
            e,
            t,
            n,
            a,
            s
          )
        ), !0;
      case "gotpointercapture":
        return o = s.pointerId, co.set(
          o,
          fo(
            co.get(o) || null,
            e,
            t,
            n,
            a,
            s
          )
        ), !0;
    }
    return !1;
  }
  function xy(e) {
    var t = ri(e.target);
    if (t !== null) {
      var n = m(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = y(n), t !== null) {
            e.blockedOn = t, sr(e.priority, function() {
              by(n);
            });
            return;
          }
        } else if (t === 31) {
          if (t = b(n), t !== null) {
            e.blockedOn = t, sr(e.priority, function() {
              by(n);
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
  function Yc(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = Mh(e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var a = new n.constructor(
          n.type,
          n
        );
        Kr = a, n.target.dispatchEvent(a), Kr = null;
      } else
        return t = _n(n), t !== null && gy(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function Ty(e, t, n) {
    Yc(e) && n.delete(t);
  }
  function Nb() {
    Oh = !1, ml !== null && Yc(ml) && (ml = null), pl !== null && Yc(pl) && (pl = null), vl !== null && Yc(vl) && (vl = null), oo.forEach(Ty), co.forEach(Ty);
  }
  function Vc(e, t) {
    e.blockedOn === t && (e.blockedOn = null, Oh || (Oh = !0, r.unstable_scheduleCallback(
      r.unstable_NormalPriority,
      Nb
    )));
  }
  var Kc = null;
  function Ay(e) {
    Kc !== e && (Kc = e, r.unstable_scheduleCallback(
      r.unstable_NormalPriority,
      function() {
        Kc === e && (Kc = null);
        for (var t = 0; t < e.length; t += 3) {
          var n = e[t], a = e[t + 1], s = e[t + 2];
          if (typeof a != "function") {
            if (kh(a || n) === null)
              continue;
            break;
          }
          var o = _n(n);
          o !== null && (e.splice(t, 3), t -= 3, od(
            o,
            {
              pending: !0,
              data: s,
              method: n.method,
              action: a
            },
            a,
            s
          ));
        }
      }
    ));
  }
  function tu(e) {
    function t(N) {
      return Vc(N, e);
    }
    ml !== null && Vc(ml, e), pl !== null && Vc(pl, e), vl !== null && Vc(vl, e), oo.forEach(t), co.forEach(t);
    for (var n = 0; n < yl.length; n++) {
      var a = yl[n];
      a.blockedOn === e && (a.blockedOn = null);
    }
    for (; 0 < yl.length && (n = yl[0], n.blockedOn === null); )
      xy(n), n.blockedOn === null && yl.shift();
    if (n = (e.ownerDocument || e).$$reactFormReplay, n != null)
      for (a = 0; a < n.length; a += 3) {
        var s = n[a], o = n[a + 1], v = s[on] || null;
        if (typeof o == "function")
          v || Ay(n);
        else if (v) {
          var T = null;
          if (o && o.hasAttribute("formAction")) {
            if (s = o, v = o[on] || null)
              T = v.formAction;
            else if (kh(s) !== null) continue;
          } else T = v.action;
          typeof T == "function" ? n[a + 1] = T : (n.splice(a, 3), a -= 3), Ay(n);
        }
      }
  }
  function Ey() {
    function e(o) {
      o.canIntercept && o.info === "react-transition" && o.intercept({
        handler: function() {
          return new Promise(function(v) {
            return s = v;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function t() {
      s !== null && (s(), s = null), a || setTimeout(n, 20);
    }
    function n() {
      if (!a && !navigation.transition) {
        var o = navigation.currentEntry;
        o && o.url != null && navigation.navigate(o.url, {
          state: o.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var a = !1, s = null;
      return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(n, 100), function() {
        a = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), s !== null && (s(), s = null);
      };
    }
  }
  function wh(e) {
    this._internalRoot = e;
  }
  Gc.prototype.render = wh.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(u(409));
    var n = t.current, a = $a();
    vy(n, a, e, t, null, null);
  }, Gc.prototype.unmount = wh.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      vy(e.current, 2, null, e, null, null), wc(), t[Ei] = null;
    }
  };
  function Gc(e) {
    this._internalRoot = e;
  }
  Gc.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = Qt();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < yl.length && t !== 0 && t < yl[n].priority; n++) ;
      yl.splice(n, 0, e), n === 0 && xy(e);
    }
  };
  var My = i.version;
  if (My !== "19.3.1")
    throw Error(
      u(
        527,
        My,
        "19.3.1"
      )
    );
  tt.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(u(188)) : (e = Object.keys(e).join(","), Error(u(268, e)));
    return e = M(t), e = e !== null ? R(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var Db = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: je,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Xc = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Xc.isDisabled && Xc.supportsFiber)
      try {
        Zn = Xc.inject(
          Db
        ), tn = Xc;
      } catch {
      }
  }
  return mo.createRoot = function(e, t) {
    if (!d(e)) throw Error(u(299));
    var n = !1, a = "", s = pp, o = vp, v = yp;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (a = t.identifierPrefix), t.onUncaughtError !== void 0 && (s = t.onUncaughtError), t.onCaughtError !== void 0 && (o = t.onCaughtError), t.onRecoverableError !== void 0 && (v = t.onRecoverableError)), t = my(
      e,
      1,
      !1,
      null,
      null,
      n,
      a,
      null,
      s,
      o,
      v,
      Ey
    ), e[Ei] = t.current, rh(e), new wh(t);
  }, mo.hydrateRoot = function(e, t, n) {
    if (!d(e)) throw Error(u(299));
    var a = !1, s = "", o = pp, v = vp, T = yp, N = null;
    return n != null && (n.unstable_strictMode === !0 && (a = !0), n.identifierPrefix !== void 0 && (s = n.identifierPrefix), n.onUncaughtError !== void 0 && (o = n.onUncaughtError), n.onCaughtError !== void 0 && (v = n.onCaughtError), n.onRecoverableError !== void 0 && (T = n.onRecoverableError), n.formState !== void 0 && (N = n.formState)), t = my(
      e,
      1,
      !0,
      t,
      n ?? null,
      a,
      s,
      N,
      o,
      v,
      T,
      Ey
    ), t.context = py(null), n = t.current, a = $a(), a = Hi(a), s = tl(a), s.callback = null, nl(n, s, a), n = a, t.current.lanes = n, ia(t, n), Wi(t), e[Ei] = t.current, rh(e), new Gc(t);
  }, mo.version = "19.3.1", mo;
}
var jy;
function Kb() {
  if (jy) return Rh.exports;
  jy = 1;
  function r() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r);
      } catch (i) {
        console.error(i);
      }
  }
  return r(), Rh.exports = Vb(), Rh.exports;
}
var Gb = Kb();
const To = 1;
var It;
(function(r) {
  r.assertEqual = (d) => {
  };
  function i(d) {
  }
  r.assertIs = i;
  function l(d) {
    throw new Error();
  }
  r.assertNever = l, r.arrayToEnum = (d) => {
    const m = {};
    for (const y of d)
      m[y] = y;
    return m;
  }, r.getValidEnumValues = (d) => {
    const m = r.objectKeys(d).filter((b) => typeof d[d[b]] != "number"), y = {};
    for (const b of m)
      y[b] = d[b];
    return r.objectValues(y);
  }, r.objectValues = (d) => r.objectKeys(d).map(function(m) {
    return d[m];
  }), r.objectKeys = typeof Object.keys == "function" ? (d) => Object.keys(d) : (d) => {
    const m = [];
    for (const y in d)
      Object.prototype.hasOwnProperty.call(d, y) && m.push(y);
    return m;
  }, r.find = (d, m) => {
    for (const y of d)
      if (m(y))
        return y;
  }, r.isInteger = typeof Number.isInteger == "function" ? (d) => Number.isInteger(d) : (d) => typeof d == "number" && Number.isFinite(d) && Math.floor(d) === d;
  function u(d, m = " | ") {
    return d.map((y) => typeof y == "string" ? \`'\${y}'\` : y).join(m);
  }
  r.joinValues = u, r.jsonStringifyReplacer = (d, m) => typeof m == "bigint" ? m.toString() : m;
})(It || (It = {}));
var By;
(function(r) {
  r.mergeShapes = (i, l) => ({
    ...i,
    ...l
    // second overwrites first
  });
})(By || (By = {}));
const Ke = It.arrayToEnum([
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
]), _l = (r) => {
  switch (typeof r) {
    case "undefined":
      return Ke.undefined;
    case "string":
      return Ke.string;
    case "number":
      return Number.isNaN(r) ? Ke.nan : Ke.number;
    case "boolean":
      return Ke.boolean;
    case "function":
      return Ke.function;
    case "bigint":
      return Ke.bigint;
    case "symbol":
      return Ke.symbol;
    case "object":
      return Array.isArray(r) ? Ke.array : r === null ? Ke.null : r.then && typeof r.then == "function" && r.catch && typeof r.catch == "function" ? Ke.promise : typeof Map < "u" && r instanceof Map ? Ke.map : typeof Set < "u" && r instanceof Set ? Ke.set : typeof Date < "u" && r instanceof Date ? Ke.date : Ke.object;
    default:
      return Ke.unknown;
  }
}, ye = It.arrayToEnum([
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
class Ir extends Error {
  get errors() {
    return this.issues;
  }
  constructor(i) {
    super(), this.issues = [], this.addIssue = (u) => {
      this.issues = [...this.issues, u];
    }, this.addIssues = (u = []) => {
      this.issues = [...this.issues, ...u];
    };
    const l = new.target.prototype;
    Object.setPrototypeOf ? Object.setPrototypeOf(this, l) : this.__proto__ = l, this.name = "ZodError", this.issues = i;
  }
  format(i) {
    const l = i || function(m) {
      return m.message;
    }, u = { _errors: [] }, d = (m) => {
      for (const y of m.issues)
        if (y.code === "invalid_union")
          y.unionErrors.map(d);
        else if (y.code === "invalid_return_type")
          d(y.returnTypeError);
        else if (y.code === "invalid_arguments")
          d(y.argumentsError);
        else if (y.path.length === 0)
          u._errors.push(l(y));
        else {
          let b = u, x = 0;
          for (; x < y.path.length; ) {
            const M = y.path[x];
            x === y.path.length - 1 ? (b[M] = b[M] || { _errors: [] }, b[M]._errors.push(l(y))) : b[M] = b[M] || { _errors: [] }, b = b[M], x++;
          }
        }
    };
    return d(this), u;
  }
  static assert(i) {
    if (!(i instanceof Ir))
      throw new Error(\`Not a ZodError: \${i}\`);
  }
  toString() {
    return this.message;
  }
  get message() {
    return JSON.stringify(this.issues, It.jsonStringifyReplacer, 2);
  }
  get isEmpty() {
    return this.issues.length === 0;
  }
  flatten(i = (l) => l.message) {
    const l = {}, u = [];
    for (const d of this.issues)
      if (d.path.length > 0) {
        const m = d.path[0];
        l[m] = l[m] || [], l[m].push(i(d));
      } else
        u.push(i(d));
    return { formErrors: u, fieldErrors: l };
  }
  get formErrors() {
    return this.flatten();
  }
}
Ir.create = (r) => new Ir(r);
const Fh = (r, i) => {
  let l;
  switch (r.code) {
    case ye.invalid_type:
      r.received === Ke.undefined ? l = "Required" : l = \`Expected \${r.expected}, received \${r.received}\`;
      break;
    case ye.invalid_literal:
      l = \`Invalid literal value, expected \${JSON.stringify(r.expected, It.jsonStringifyReplacer)}\`;
      break;
    case ye.unrecognized_keys:
      l = \`Unrecognized key(s) in object: \${It.joinValues(r.keys, ", ")}\`;
      break;
    case ye.invalid_union:
      l = "Invalid input";
      break;
    case ye.invalid_union_discriminator:
      l = \`Invalid discriminator value. Expected \${It.joinValues(r.options)}\`;
      break;
    case ye.invalid_enum_value:
      l = \`Invalid enum value. Expected \${It.joinValues(r.options)}, received '\${r.received}'\`;
      break;
    case ye.invalid_arguments:
      l = "Invalid function arguments";
      break;
    case ye.invalid_return_type:
      l = "Invalid function return type";
      break;
    case ye.invalid_date:
      l = "Invalid date";
      break;
    case ye.invalid_string:
      typeof r.validation == "object" ? "includes" in r.validation ? (l = \`Invalid input: must include "\${r.validation.includes}"\`, typeof r.validation.position == "number" && (l = \`\${l} at one or more positions greater than or equal to \${r.validation.position}\`)) : "startsWith" in r.validation ? l = \`Invalid input: must start with "\${r.validation.startsWith}"\` : "endsWith" in r.validation ? l = \`Invalid input: must end with "\${r.validation.endsWith}"\` : It.assertNever(r.validation) : r.validation !== "regex" ? l = \`Invalid \${r.validation}\` : l = "Invalid";
      break;
    case ye.too_small:
      r.type === "array" ? l = \`Array must contain \${r.exact ? "exactly" : r.inclusive ? "at least" : "more than"} \${r.minimum} element(s)\` : r.type === "string" ? l = \`String must contain \${r.exact ? "exactly" : r.inclusive ? "at least" : "over"} \${r.minimum} character(s)\` : r.type === "number" ? l = \`Number must be \${r.exact ? "exactly equal to " : r.inclusive ? "greater than or equal to " : "greater than "}\${r.minimum}\` : r.type === "bigint" ? l = \`Number must be \${r.exact ? "exactly equal to " : r.inclusive ? "greater than or equal to " : "greater than "}\${r.minimum}\` : r.type === "date" ? l = \`Date must be \${r.exact ? "exactly equal to " : r.inclusive ? "greater than or equal to " : "greater than "}\${new Date(Number(r.minimum))}\` : l = "Invalid input";
      break;
    case ye.too_big:
      r.type === "array" ? l = \`Array must contain \${r.exact ? "exactly" : r.inclusive ? "at most" : "less than"} \${r.maximum} element(s)\` : r.type === "string" ? l = \`String must contain \${r.exact ? "exactly" : r.inclusive ? "at most" : "under"} \${r.maximum} character(s)\` : r.type === "number" ? l = \`Number must be \${r.exact ? "exactly" : r.inclusive ? "less than or equal to" : "less than"} \${r.maximum}\` : r.type === "bigint" ? l = \`BigInt must be \${r.exact ? "exactly" : r.inclusive ? "less than or equal to" : "less than"} \${r.maximum}\` : r.type === "date" ? l = \`Date must be \${r.exact ? "exactly" : r.inclusive ? "smaller than or equal to" : "smaller than"} \${new Date(Number(r.maximum))}\` : l = "Invalid input";
      break;
    case ye.custom:
      l = "Invalid input";
      break;
    case ye.invalid_intersection_types:
      l = "Intersection results could not be merged";
      break;
    case ye.not_multiple_of:
      l = \`Number must be a multiple of \${r.multipleOf}\`;
      break;
    case ye.not_finite:
      l = "Number must be finite";
      break;
    default:
      l = i.defaultError, It.assertNever(r);
  }
  return { message: l };
};
let Xb = Fh;
function Zb() {
  return Xb;
}
const Qb = (r) => {
  const { data: i, path: l, errorMaps: u, issueData: d } = r, m = [...l, ...d.path || []], y = {
    ...d,
    path: m
  };
  if (d.message !== void 0)
    return {
      ...d,
      path: m,
      message: d.message
    };
  let b = "";
  const x = u.filter((M) => !!M).slice().reverse();
  for (const M of x)
    b = M(y, { data: i, defaultError: b }).message;
  return {
    ...d,
    path: m,
    message: b
  };
};
function Ne(r, i) {
  const l = Zb(), u = Qb({
    issueData: i,
    data: r.data,
    path: r.path,
    errorMaps: [
      r.common.contextualErrorMap,
      // contextual error map is first priority
      r.schemaErrorMap,
      // then schema-bound map if available
      l,
      // then global override map
      l === Fh ? void 0 : Fh
      // then global default map
    ].filter((d) => !!d)
  });
  r.common.issues.push(u);
}
class _a {
  constructor() {
    this.value = "valid";
  }
  dirty() {
    this.value === "valid" && (this.value = "dirty");
  }
  abort() {
    this.value !== "aborted" && (this.value = "aborted");
  }
  static mergeArray(i, l) {
    const u = [];
    for (const d of l) {
      if (d.status === "aborted")
        return st;
      d.status === "dirty" && i.dirty(), u.push(d.value);
    }
    return { status: i.value, value: u };
  }
  static async mergeObjectAsync(i, l) {
    const u = [];
    for (const d of l) {
      const m = await d.key, y = await d.value;
      u.push({
        key: m,
        value: y
      });
    }
    return _a.mergeObjectSync(i, u);
  }
  static mergeObjectSync(i, l) {
    const u = {};
    for (const d of l) {
      const { key: m, value: y } = d;
      if (m.status === "aborted" || y.status === "aborted")
        return st;
      m.status === "dirty" && i.dirty(), y.status === "dirty" && i.dirty(), m.value !== "__proto__" && (typeof y.value < "u" || d.alwaysSet) && (u[m.value] = y.value);
    }
    return { status: i.value, value: u };
  }
}
const st = Object.freeze({
  status: "aborted"
}), So = (r) => ({ status: "dirty", value: r }), vi = (r) => ({ status: "valid", value: r }), Uy = (r) => r.status === "aborted", Ly = (r) => r.status === "dirty", su = (r) => r.status === "valid", ef = (r) => typeof Promise < "u" && r instanceof Promise;
var Pe;
(function(r) {
  r.errToObj = (i) => typeof i == "string" ? { message: i } : i || {}, r.toString = (i) => typeof i == "string" ? i : i?.message;
})(Pe || (Pe = {}));
class ar {
  constructor(i, l, u, d) {
    this._cachedPath = [], this.parent = i, this.data = l, this._path = u, this._key = d;
  }
  get path() {
    return this._cachedPath.length || (Array.isArray(this._key) ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath;
  }
}
const Hy = (r, i) => {
  if (su(i))
    return { success: !0, data: i.value };
  if (!r.common.issues.length)
    throw new Error("Validation failed but no issues detected.");
  return {
    success: !1,
    get error() {
      if (this._error)
        return this._error;
      const l = new Ir(r.common.issues);
      return this._error = l, this._error;
    }
  };
};
function bt(r) {
  if (!r)
    return {};
  const { errorMap: i, invalid_type_error: l, required_error: u, description: d } = r;
  if (i && (l || u))
    throw new Error(\`Can't use "invalid_type_error" or "required_error" in conjunction with custom error map.\`);
  return i ? { errorMap: i, description: d } : { errorMap: (y, b) => {
    const { message: x } = r;
    return y.code === "invalid_enum_value" ? { message: x ?? b.defaultError } : typeof b.data > "u" ? { message: x ?? u ?? b.defaultError } : y.code !== "invalid_type" ? { message: b.defaultError } : { message: x ?? l ?? b.defaultError };
  }, description: d };
}
class Rt {
  get description() {
    return this._def.description;
  }
  _getType(i) {
    return _l(i.data);
  }
  _getOrReturnCtx(i, l) {
    return l || {
      common: i.parent.common,
      data: i.data,
      parsedType: _l(i.data),
      schemaErrorMap: this._def.errorMap,
      path: i.path,
      parent: i.parent
    };
  }
  _processInputParams(i) {
    return {
      status: new _a(),
      ctx: {
        common: i.parent.common,
        data: i.data,
        parsedType: _l(i.data),
        schemaErrorMap: this._def.errorMap,
        path: i.path,
        parent: i.parent
      }
    };
  }
  _parseSync(i) {
    const l = this._parse(i);
    if (ef(l))
      throw new Error("Synchronous parse encountered promise.");
    return l;
  }
  _parseAsync(i) {
    const l = this._parse(i);
    return Promise.resolve(l);
  }
  parse(i, l) {
    const u = this.safeParse(i, l);
    if (u.success)
      return u.data;
    throw u.error;
  }
  safeParse(i, l) {
    const u = {
      common: {
        issues: [],
        async: l?.async ?? !1,
        contextualErrorMap: l?.errorMap
      },
      path: l?.path || [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data: i,
      parsedType: _l(i)
    }, d = this._parseSync({ data: i, path: u.path, parent: u });
    return Hy(u, d);
  }
  "~validate"(i) {
    const l = {
      common: {
        issues: [],
        async: !!this["~standard"].async
      },
      path: [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data: i,
      parsedType: _l(i)
    };
    if (!this["~standard"].async)
      try {
        const u = this._parseSync({ data: i, path: [], parent: l });
        return su(u) ? {
          value: u.value
        } : {
          issues: l.common.issues
        };
      } catch (u) {
        u?.message?.toLowerCase()?.includes("encountered") && (this["~standard"].async = !0), l.common = {
          issues: [],
          async: !0
        };
      }
    return this._parseAsync({ data: i, path: [], parent: l }).then((u) => su(u) ? {
      value: u.value
    } : {
      issues: l.common.issues
    });
  }
  async parseAsync(i, l) {
    const u = await this.safeParseAsync(i, l);
    if (u.success)
      return u.data;
    throw u.error;
  }
  async safeParseAsync(i, l) {
    const u = {
      common: {
        issues: [],
        contextualErrorMap: l?.errorMap,
        async: !0
      },
      path: l?.path || [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data: i,
      parsedType: _l(i)
    }, d = this._parse({ data: i, path: u.path, parent: u }), m = await (ef(d) ? d : Promise.resolve(d));
    return Hy(u, m);
  }
  refine(i, l) {
    const u = (d) => typeof l == "string" || typeof l > "u" ? { message: l } : typeof l == "function" ? l(d) : l;
    return this._refinement((d, m) => {
      const y = i(d), b = () => m.addIssue({
        code: ye.custom,
        ...u(d)
      });
      return typeof Promise < "u" && y instanceof Promise ? y.then((x) => x ? !0 : (b(), !1)) : y ? !0 : (b(), !1);
    });
  }
  refinement(i, l) {
    return this._refinement((u, d) => i(u) ? !0 : (d.addIssue(typeof l == "function" ? l(u, d) : l), !1));
  }
  _refinement(i) {
    return new rs({
      schema: this,
      typeName: ut.ZodEffects,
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
      validate: (l) => this["~validate"](l)
    };
  }
  optional() {
    return zr.create(this, this._def);
  }
  nullable() {
    return ls.create(this, this._def);
  }
  nullish() {
    return this.nullable().optional();
  }
  array() {
    return nr.create(this);
  }
  promise() {
    return sf.create(this, this._def);
  }
  or(i) {
    return nf.create([this, i], this._def);
  }
  and(i) {
    return af.create(this, i, this._def);
  }
  transform(i) {
    return new rs({
      ...bt(this._def),
      schema: this,
      typeName: ut.ZodEffects,
      effect: { type: "transform", transform: i }
    });
  }
  default(i) {
    const l = typeof i == "function" ? i : () => i;
    return new uf({
      ...bt(this._def),
      innerType: this,
      defaultValue: l,
      typeName: ut.ZodDefault
    });
  }
  brand() {
    return new Ig({
      typeName: ut.ZodBranded,
      type: this,
      ...bt(this._def)
    });
  }
  catch(i) {
    const l = typeof i == "function" ? i : () => i;
    return new of({
      ...bt(this._def),
      innerType: this,
      catchValue: l,
      typeName: ut.ZodCatch
    });
  }
  describe(i) {
    const l = this.constructor;
    return new l({
      ...this._def,
      description: i
    });
  }
  pipe(i) {
    return dm.create(this, i);
  }
  readonly() {
    return cf.create(this);
  }
  isOptional() {
    return this.safeParse(void 0).success;
  }
  isNullable() {
    return this.safeParse(null).success;
  }
}
const $b = /^c[^\\s-]{8,}$/i, Pb = /^[0-9a-z]+$/, Fb = /^[0-9A-HJKMNP-TV-Z]{26}$/i, Jb = /^[0-9a-fA-F]{8}\\b-[0-9a-fA-F]{4}\\b-[0-9a-fA-F]{4}\\b-[0-9a-fA-F]{4}\\b-[0-9a-fA-F]{12}$/i, Wb = /^[a-z0-9_-]{21}$/i, e_ = /^[A-Za-z0-9-_]+\\.[A-Za-z0-9-_]+\\.[A-Za-z0-9-_]*$/, t_ = /^[-+]?P(?!$)(?:(?:[-+]?\\d+Y)|(?:[-+]?\\d+[.,]\\d+Y$))?(?:(?:[-+]?\\d+M)|(?:[-+]?\\d+[.,]\\d+M$))?(?:(?:[-+]?\\d+W)|(?:[-+]?\\d+[.,]\\d+W$))?(?:(?:[-+]?\\d+D)|(?:[-+]?\\d+[.,]\\d+D$))?(?:T(?=[\\d+-])(?:(?:[-+]?\\d+H)|(?:[-+]?\\d+[.,]\\d+H$))?(?:(?:[-+]?\\d+M)|(?:[-+]?\\d+[.,]\\d+M$))?(?:[-+]?\\d+(?:[.,]\\d+)?S)?)??$/, n_ = /^(?!\\.)(?!.*\\.\\.)([A-Z0-9_'+\\-\\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\\-]*\\.)+[A-Z]{2,}$/i, a_ = "^(\\\\p{Extended_Pictographic}|\\\\p{Emoji_Component})+$";
let jh;
const i_ = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/, r_ = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\/(3[0-2]|[12]?[0-9])$/, l_ = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/, s_ = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/, u_ = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/, o_ = /^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/, Ng = "((\\\\d\\\\d[2468][048]|\\\\d\\\\d[13579][26]|\\\\d\\\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\\\d|30)|(02)-(0[1-9]|1\\\\d|2[0-8])))", c_ = new RegExp(\`^\${Ng}$\`);
function Dg(r) {
  let i = "[0-5]\\\\d";
  r.precision ? i = \`\${i}\\\\.\\\\d{\${r.precision}}\` : r.precision == null && (i = \`\${i}(\\\\.\\\\d+)?\`);
  const l = r.precision ? "+" : "?";
  return \`([01]\\\\d|2[0-3]):[0-5]\\\\d(:\${i})\${l}\`;
}
function f_(r) {
  return new RegExp(\`^\${Dg(r)}$\`);
}
function d_(r) {
  let i = \`\${Ng}T\${Dg(r)}\`;
  const l = [];
  return l.push(r.local ? "Z?" : "Z"), r.offset && l.push("([+-]\\\\d{2}:?\\\\d{2})"), i = \`\${i}(\${l.join("|")})\`, new RegExp(\`^\${i}$\`);
}
function h_(r, i) {
  return !!((i === "v4" || !i) && i_.test(r) || (i === "v6" || !i) && l_.test(r));
}
function m_(r, i) {
  if (!e_.test(r))
    return !1;
  try {
    const [l] = r.split(".");
    if (!l)
      return !1;
    const u = l.replace(/-/g, "+").replace(/_/g, "/").padEnd(l.length + (4 - l.length % 4) % 4, "="), d = JSON.parse(atob(u));
    return !(typeof d != "object" || d === null || "typ" in d && d?.typ !== "JWT" || !d.alg || i && d.alg !== i);
  } catch {
    return !1;
  }
}
function p_(r, i) {
  return !!((i === "v4" || !i) && r_.test(r) || (i === "v6" || !i) && s_.test(r));
}
class Dr extends Rt {
  _parse(i) {
    if (this._def.coerce && (i.data = String(i.data)), this._getType(i) !== Ke.string) {
      const m = this._getOrReturnCtx(i);
      return Ne(m, {
        code: ye.invalid_type,
        expected: Ke.string,
        received: m.parsedType
      }), st;
    }
    const u = new _a();
    let d;
    for (const m of this._def.checks)
      if (m.kind === "min")
        i.data.length < m.value && (d = this._getOrReturnCtx(i, d), Ne(d, {
          code: ye.too_small,
          minimum: m.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: m.message
        }), u.dirty());
      else if (m.kind === "max")
        i.data.length > m.value && (d = this._getOrReturnCtx(i, d), Ne(d, {
          code: ye.too_big,
          maximum: m.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: m.message
        }), u.dirty());
      else if (m.kind === "length") {
        const y = i.data.length > m.value, b = i.data.length < m.value;
        (y || b) && (d = this._getOrReturnCtx(i, d), y ? Ne(d, {
          code: ye.too_big,
          maximum: m.value,
          type: "string",
          inclusive: !0,
          exact: !0,
          message: m.message
        }) : b && Ne(d, {
          code: ye.too_small,
          minimum: m.value,
          type: "string",
          inclusive: !0,
          exact: !0,
          message: m.message
        }), u.dirty());
      } else if (m.kind === "email")
        n_.test(i.data) || (d = this._getOrReturnCtx(i, d), Ne(d, {
          validation: "email",
          code: ye.invalid_string,
          message: m.message
        }), u.dirty());
      else if (m.kind === "emoji")
        jh || (jh = new RegExp(a_, "u")), jh.test(i.data) || (d = this._getOrReturnCtx(i, d), Ne(d, {
          validation: "emoji",
          code: ye.invalid_string,
          message: m.message
        }), u.dirty());
      else if (m.kind === "uuid")
        Jb.test(i.data) || (d = this._getOrReturnCtx(i, d), Ne(d, {
          validation: "uuid",
          code: ye.invalid_string,
          message: m.message
        }), u.dirty());
      else if (m.kind === "nanoid")
        Wb.test(i.data) || (d = this._getOrReturnCtx(i, d), Ne(d, {
          validation: "nanoid",
          code: ye.invalid_string,
          message: m.message
        }), u.dirty());
      else if (m.kind === "cuid")
        $b.test(i.data) || (d = this._getOrReturnCtx(i, d), Ne(d, {
          validation: "cuid",
          code: ye.invalid_string,
          message: m.message
        }), u.dirty());
      else if (m.kind === "cuid2")
        Pb.test(i.data) || (d = this._getOrReturnCtx(i, d), Ne(d, {
          validation: "cuid2",
          code: ye.invalid_string,
          message: m.message
        }), u.dirty());
      else if (m.kind === "ulid")
        Fb.test(i.data) || (d = this._getOrReturnCtx(i, d), Ne(d, {
          validation: "ulid",
          code: ye.invalid_string,
          message: m.message
        }), u.dirty());
      else if (m.kind === "url")
        try {
          new URL(i.data);
        } catch {
          d = this._getOrReturnCtx(i, d), Ne(d, {
            validation: "url",
            code: ye.invalid_string,
            message: m.message
          }), u.dirty();
        }
      else m.kind === "regex" ? (m.regex.lastIndex = 0, m.regex.test(i.data) || (d = this._getOrReturnCtx(i, d), Ne(d, {
        validation: "regex",
        code: ye.invalid_string,
        message: m.message
      }), u.dirty())) : m.kind === "trim" ? i.data = i.data.trim() : m.kind === "includes" ? i.data.includes(m.value, m.position) || (d = this._getOrReturnCtx(i, d), Ne(d, {
        code: ye.invalid_string,
        validation: { includes: m.value, position: m.position },
        message: m.message
      }), u.dirty()) : m.kind === "toLowerCase" ? i.data = i.data.toLowerCase() : m.kind === "toUpperCase" ? i.data = i.data.toUpperCase() : m.kind === "startsWith" ? i.data.startsWith(m.value) || (d = this._getOrReturnCtx(i, d), Ne(d, {
        code: ye.invalid_string,
        validation: { startsWith: m.value },
        message: m.message
      }), u.dirty()) : m.kind === "endsWith" ? i.data.endsWith(m.value) || (d = this._getOrReturnCtx(i, d), Ne(d, {
        code: ye.invalid_string,
        validation: { endsWith: m.value },
        message: m.message
      }), u.dirty()) : m.kind === "datetime" ? d_(m).test(i.data) || (d = this._getOrReturnCtx(i, d), Ne(d, {
        code: ye.invalid_string,
        validation: "datetime",
        message: m.message
      }), u.dirty()) : m.kind === "date" ? c_.test(i.data) || (d = this._getOrReturnCtx(i, d), Ne(d, {
        code: ye.invalid_string,
        validation: "date",
        message: m.message
      }), u.dirty()) : m.kind === "time" ? f_(m).test(i.data) || (d = this._getOrReturnCtx(i, d), Ne(d, {
        code: ye.invalid_string,
        validation: "time",
        message: m.message
      }), u.dirty()) : m.kind === "duration" ? t_.test(i.data) || (d = this._getOrReturnCtx(i, d), Ne(d, {
        validation: "duration",
        code: ye.invalid_string,
        message: m.message
      }), u.dirty()) : m.kind === "ip" ? h_(i.data, m.version) || (d = this._getOrReturnCtx(i, d), Ne(d, {
        validation: "ip",
        code: ye.invalid_string,
        message: m.message
      }), u.dirty()) : m.kind === "jwt" ? m_(i.data, m.alg) || (d = this._getOrReturnCtx(i, d), Ne(d, {
        validation: "jwt",
        code: ye.invalid_string,
        message: m.message
      }), u.dirty()) : m.kind === "cidr" ? p_(i.data, m.version) || (d = this._getOrReturnCtx(i, d), Ne(d, {
        validation: "cidr",
        code: ye.invalid_string,
        message: m.message
      }), u.dirty()) : m.kind === "base64" ? u_.test(i.data) || (d = this._getOrReturnCtx(i, d), Ne(d, {
        validation: "base64",
        code: ye.invalid_string,
        message: m.message
      }), u.dirty()) : m.kind === "base64url" ? o_.test(i.data) || (d = this._getOrReturnCtx(i, d), Ne(d, {
        validation: "base64url",
        code: ye.invalid_string,
        message: m.message
      }), u.dirty()) : It.assertNever(m);
    return { status: u.value, value: i.data };
  }
  _regex(i, l, u) {
    return this.refinement((d) => i.test(d), {
      validation: l,
      code: ye.invalid_string,
      ...Pe.errToObj(u)
    });
  }
  _addCheck(i) {
    return new Dr({
      ...this._def,
      checks: [...this._def.checks, i]
    });
  }
  email(i) {
    return this._addCheck({ kind: "email", ...Pe.errToObj(i) });
  }
  url(i) {
    return this._addCheck({ kind: "url", ...Pe.errToObj(i) });
  }
  emoji(i) {
    return this._addCheck({ kind: "emoji", ...Pe.errToObj(i) });
  }
  uuid(i) {
    return this._addCheck({ kind: "uuid", ...Pe.errToObj(i) });
  }
  nanoid(i) {
    return this._addCheck({ kind: "nanoid", ...Pe.errToObj(i) });
  }
  cuid(i) {
    return this._addCheck({ kind: "cuid", ...Pe.errToObj(i) });
  }
  cuid2(i) {
    return this._addCheck({ kind: "cuid2", ...Pe.errToObj(i) });
  }
  ulid(i) {
    return this._addCheck({ kind: "ulid", ...Pe.errToObj(i) });
  }
  base64(i) {
    return this._addCheck({ kind: "base64", ...Pe.errToObj(i) });
  }
  base64url(i) {
    return this._addCheck({
      kind: "base64url",
      ...Pe.errToObj(i)
    });
  }
  jwt(i) {
    return this._addCheck({ kind: "jwt", ...Pe.errToObj(i) });
  }
  ip(i) {
    return this._addCheck({ kind: "ip", ...Pe.errToObj(i) });
  }
  cidr(i) {
    return this._addCheck({ kind: "cidr", ...Pe.errToObj(i) });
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
      ...Pe.errToObj(i?.message)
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
      ...Pe.errToObj(i?.message)
    });
  }
  duration(i) {
    return this._addCheck({ kind: "duration", ...Pe.errToObj(i) });
  }
  regex(i, l) {
    return this._addCheck({
      kind: "regex",
      regex: i,
      ...Pe.errToObj(l)
    });
  }
  includes(i, l) {
    return this._addCheck({
      kind: "includes",
      value: i,
      position: l?.position,
      ...Pe.errToObj(l?.message)
    });
  }
  startsWith(i, l) {
    return this._addCheck({
      kind: "startsWith",
      value: i,
      ...Pe.errToObj(l)
    });
  }
  endsWith(i, l) {
    return this._addCheck({
      kind: "endsWith",
      value: i,
      ...Pe.errToObj(l)
    });
  }
  min(i, l) {
    return this._addCheck({
      kind: "min",
      value: i,
      ...Pe.errToObj(l)
    });
  }
  max(i, l) {
    return this._addCheck({
      kind: "max",
      value: i,
      ...Pe.errToObj(l)
    });
  }
  length(i, l) {
    return this._addCheck({
      kind: "length",
      value: i,
      ...Pe.errToObj(l)
    });
  }
  /**
   * Equivalent to \`.min(1)\`
   */
  nonempty(i) {
    return this.min(1, Pe.errToObj(i));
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
    for (const l of this._def.checks)
      l.kind === "min" && (i === null || l.value > i) && (i = l.value);
    return i;
  }
  get maxLength() {
    let i = null;
    for (const l of this._def.checks)
      l.kind === "max" && (i === null || l.value < i) && (i = l.value);
    return i;
  }
}
Dr.create = (r) => new Dr({
  checks: [],
  typeName: ut.ZodString,
  coerce: r?.coerce ?? !1,
  ...bt(r)
});
function v_(r, i) {
  const l = (r.toString().split(".")[1] || "").length, u = (i.toString().split(".")[1] || "").length, d = l > u ? l : u, m = Number.parseInt(r.toFixed(d).replace(".", "")), y = Number.parseInt(i.toFixed(d).replace(".", ""));
  return m % y / 10 ** d;
}
class uu extends Rt {
  constructor() {
    super(...arguments), this.min = this.gte, this.max = this.lte, this.step = this.multipleOf;
  }
  _parse(i) {
    if (this._def.coerce && (i.data = Number(i.data)), this._getType(i) !== Ke.number) {
      const m = this._getOrReturnCtx(i);
      return Ne(m, {
        code: ye.invalid_type,
        expected: Ke.number,
        received: m.parsedType
      }), st;
    }
    let u;
    const d = new _a();
    for (const m of this._def.checks)
      m.kind === "int" ? It.isInteger(i.data) || (u = this._getOrReturnCtx(i, u), Ne(u, {
        code: ye.invalid_type,
        expected: "integer",
        received: "float",
        message: m.message
      }), d.dirty()) : m.kind === "min" ? (m.inclusive ? i.data < m.value : i.data <= m.value) && (u = this._getOrReturnCtx(i, u), Ne(u, {
        code: ye.too_small,
        minimum: m.value,
        type: "number",
        inclusive: m.inclusive,
        exact: !1,
        message: m.message
      }), d.dirty()) : m.kind === "max" ? (m.inclusive ? i.data > m.value : i.data >= m.value) && (u = this._getOrReturnCtx(i, u), Ne(u, {
        code: ye.too_big,
        maximum: m.value,
        type: "number",
        inclusive: m.inclusive,
        exact: !1,
        message: m.message
      }), d.dirty()) : m.kind === "multipleOf" ? v_(i.data, m.value) !== 0 && (u = this._getOrReturnCtx(i, u), Ne(u, {
        code: ye.not_multiple_of,
        multipleOf: m.value,
        message: m.message
      }), d.dirty()) : m.kind === "finite" ? Number.isFinite(i.data) || (u = this._getOrReturnCtx(i, u), Ne(u, {
        code: ye.not_finite,
        message: m.message
      }), d.dirty()) : It.assertNever(m);
    return { status: d.value, value: i.data };
  }
  gte(i, l) {
    return this.setLimit("min", i, !0, Pe.toString(l));
  }
  gt(i, l) {
    return this.setLimit("min", i, !1, Pe.toString(l));
  }
  lte(i, l) {
    return this.setLimit("max", i, !0, Pe.toString(l));
  }
  lt(i, l) {
    return this.setLimit("max", i, !1, Pe.toString(l));
  }
  setLimit(i, l, u, d) {
    return new uu({
      ...this._def,
      checks: [
        ...this._def.checks,
        {
          kind: i,
          value: l,
          inclusive: u,
          message: Pe.toString(d)
        }
      ]
    });
  }
  _addCheck(i) {
    return new uu({
      ...this._def,
      checks: [...this._def.checks, i]
    });
  }
  int(i) {
    return this._addCheck({
      kind: "int",
      message: Pe.toString(i)
    });
  }
  positive(i) {
    return this._addCheck({
      kind: "min",
      value: 0,
      inclusive: !1,
      message: Pe.toString(i)
    });
  }
  negative(i) {
    return this._addCheck({
      kind: "max",
      value: 0,
      inclusive: !1,
      message: Pe.toString(i)
    });
  }
  nonpositive(i) {
    return this._addCheck({
      kind: "max",
      value: 0,
      inclusive: !0,
      message: Pe.toString(i)
    });
  }
  nonnegative(i) {
    return this._addCheck({
      kind: "min",
      value: 0,
      inclusive: !0,
      message: Pe.toString(i)
    });
  }
  multipleOf(i, l) {
    return this._addCheck({
      kind: "multipleOf",
      value: i,
      message: Pe.toString(l)
    });
  }
  finite(i) {
    return this._addCheck({
      kind: "finite",
      message: Pe.toString(i)
    });
  }
  safe(i) {
    return this._addCheck({
      kind: "min",
      inclusive: !0,
      value: Number.MIN_SAFE_INTEGER,
      message: Pe.toString(i)
    })._addCheck({
      kind: "max",
      inclusive: !0,
      value: Number.MAX_SAFE_INTEGER,
      message: Pe.toString(i)
    });
  }
  get minValue() {
    let i = null;
    for (const l of this._def.checks)
      l.kind === "min" && (i === null || l.value > i) && (i = l.value);
    return i;
  }
  get maxValue() {
    let i = null;
    for (const l of this._def.checks)
      l.kind === "max" && (i === null || l.value < i) && (i = l.value);
    return i;
  }
  get isInt() {
    return !!this._def.checks.find((i) => i.kind === "int" || i.kind === "multipleOf" && It.isInteger(i.value));
  }
  get isFinite() {
    let i = null, l = null;
    for (const u of this._def.checks) {
      if (u.kind === "finite" || u.kind === "int" || u.kind === "multipleOf")
        return !0;
      u.kind === "min" ? (l === null || u.value > l) && (l = u.value) : u.kind === "max" && (i === null || u.value < i) && (i = u.value);
    }
    return Number.isFinite(l) && Number.isFinite(i);
  }
}
uu.create = (r) => new uu({
  checks: [],
  typeName: ut.ZodNumber,
  coerce: r?.coerce || !1,
  ...bt(r)
});
class Mo extends Rt {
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
    if (this._getType(i) !== Ke.bigint)
      return this._getInvalidInput(i);
    let u;
    const d = new _a();
    for (const m of this._def.checks)
      m.kind === "min" ? (m.inclusive ? i.data < m.value : i.data <= m.value) && (u = this._getOrReturnCtx(i, u), Ne(u, {
        code: ye.too_small,
        type: "bigint",
        minimum: m.value,
        inclusive: m.inclusive,
        message: m.message
      }), d.dirty()) : m.kind === "max" ? (m.inclusive ? i.data > m.value : i.data >= m.value) && (u = this._getOrReturnCtx(i, u), Ne(u, {
        code: ye.too_big,
        type: "bigint",
        maximum: m.value,
        inclusive: m.inclusive,
        message: m.message
      }), d.dirty()) : m.kind === "multipleOf" ? i.data % m.value !== BigInt(0) && (u = this._getOrReturnCtx(i, u), Ne(u, {
        code: ye.not_multiple_of,
        multipleOf: m.value,
        message: m.message
      }), d.dirty()) : It.assertNever(m);
    return { status: d.value, value: i.data };
  }
  _getInvalidInput(i) {
    const l = this._getOrReturnCtx(i);
    return Ne(l, {
      code: ye.invalid_type,
      expected: Ke.bigint,
      received: l.parsedType
    }), st;
  }
  gte(i, l) {
    return this.setLimit("min", i, !0, Pe.toString(l));
  }
  gt(i, l) {
    return this.setLimit("min", i, !1, Pe.toString(l));
  }
  lte(i, l) {
    return this.setLimit("max", i, !0, Pe.toString(l));
  }
  lt(i, l) {
    return this.setLimit("max", i, !1, Pe.toString(l));
  }
  setLimit(i, l, u, d) {
    return new Mo({
      ...this._def,
      checks: [
        ...this._def.checks,
        {
          kind: i,
          value: l,
          inclusive: u,
          message: Pe.toString(d)
        }
      ]
    });
  }
  _addCheck(i) {
    return new Mo({
      ...this._def,
      checks: [...this._def.checks, i]
    });
  }
  positive(i) {
    return this._addCheck({
      kind: "min",
      value: BigInt(0),
      inclusive: !1,
      message: Pe.toString(i)
    });
  }
  negative(i) {
    return this._addCheck({
      kind: "max",
      value: BigInt(0),
      inclusive: !1,
      message: Pe.toString(i)
    });
  }
  nonpositive(i) {
    return this._addCheck({
      kind: "max",
      value: BigInt(0),
      inclusive: !0,
      message: Pe.toString(i)
    });
  }
  nonnegative(i) {
    return this._addCheck({
      kind: "min",
      value: BigInt(0),
      inclusive: !0,
      message: Pe.toString(i)
    });
  }
  multipleOf(i, l) {
    return this._addCheck({
      kind: "multipleOf",
      value: i,
      message: Pe.toString(l)
    });
  }
  get minValue() {
    let i = null;
    for (const l of this._def.checks)
      l.kind === "min" && (i === null || l.value > i) && (i = l.value);
    return i;
  }
  get maxValue() {
    let i = null;
    for (const l of this._def.checks)
      l.kind === "max" && (i === null || l.value < i) && (i = l.value);
    return i;
  }
}
Mo.create = (r) => new Mo({
  checks: [],
  typeName: ut.ZodBigInt,
  coerce: r?.coerce ?? !1,
  ...bt(r)
});
class Jh extends Rt {
  _parse(i) {
    if (this._def.coerce && (i.data = !!i.data), this._getType(i) !== Ke.boolean) {
      const u = this._getOrReturnCtx(i);
      return Ne(u, {
        code: ye.invalid_type,
        expected: Ke.boolean,
        received: u.parsedType
      }), st;
    }
    return vi(i.data);
  }
}
Jh.create = (r) => new Jh({
  typeName: ut.ZodBoolean,
  coerce: r?.coerce || !1,
  ...bt(r)
});
class tf extends Rt {
  _parse(i) {
    if (this._def.coerce && (i.data = new Date(i.data)), this._getType(i) !== Ke.date) {
      const m = this._getOrReturnCtx(i);
      return Ne(m, {
        code: ye.invalid_type,
        expected: Ke.date,
        received: m.parsedType
      }), st;
    }
    if (Number.isNaN(i.data.getTime())) {
      const m = this._getOrReturnCtx(i);
      return Ne(m, {
        code: ye.invalid_date
      }), st;
    }
    const u = new _a();
    let d;
    for (const m of this._def.checks)
      m.kind === "min" ? i.data.getTime() < m.value && (d = this._getOrReturnCtx(i, d), Ne(d, {
        code: ye.too_small,
        message: m.message,
        inclusive: !0,
        exact: !1,
        minimum: m.value,
        type: "date"
      }), u.dirty()) : m.kind === "max" ? i.data.getTime() > m.value && (d = this._getOrReturnCtx(i, d), Ne(d, {
        code: ye.too_big,
        message: m.message,
        inclusive: !0,
        exact: !1,
        maximum: m.value,
        type: "date"
      }), u.dirty()) : It.assertNever(m);
    return {
      status: u.value,
      value: new Date(i.data.getTime())
    };
  }
  _addCheck(i) {
    return new tf({
      ...this._def,
      checks: [...this._def.checks, i]
    });
  }
  min(i, l) {
    return this._addCheck({
      kind: "min",
      value: i.getTime(),
      message: Pe.toString(l)
    });
  }
  max(i, l) {
    return this._addCheck({
      kind: "max",
      value: i.getTime(),
      message: Pe.toString(l)
    });
  }
  get minDate() {
    let i = null;
    for (const l of this._def.checks)
      l.kind === "min" && (i === null || l.value > i) && (i = l.value);
    return i != null ? new Date(i) : null;
  }
  get maxDate() {
    let i = null;
    for (const l of this._def.checks)
      l.kind === "max" && (i === null || l.value < i) && (i = l.value);
    return i != null ? new Date(i) : null;
  }
}
tf.create = (r) => new tf({
  checks: [],
  coerce: r?.coerce || !1,
  typeName: ut.ZodDate,
  ...bt(r)
});
class qy extends Rt {
  _parse(i) {
    if (this._getType(i) !== Ke.symbol) {
      const u = this._getOrReturnCtx(i);
      return Ne(u, {
        code: ye.invalid_type,
        expected: Ke.symbol,
        received: u.parsedType
      }), st;
    }
    return vi(i.data);
  }
}
qy.create = (r) => new qy({
  typeName: ut.ZodSymbol,
  ...bt(r)
});
class Wh extends Rt {
  _parse(i) {
    if (this._getType(i) !== Ke.undefined) {
      const u = this._getOrReturnCtx(i);
      return Ne(u, {
        code: ye.invalid_type,
        expected: Ke.undefined,
        received: u.parsedType
      }), st;
    }
    return vi(i.data);
  }
}
Wh.create = (r) => new Wh({
  typeName: ut.ZodUndefined,
  ...bt(r)
});
class em extends Rt {
  _parse(i) {
    if (this._getType(i) !== Ke.null) {
      const u = this._getOrReturnCtx(i);
      return Ne(u, {
        code: ye.invalid_type,
        expected: Ke.null,
        received: u.parsedType
      }), st;
    }
    return vi(i.data);
  }
}
em.create = (r) => new em({
  typeName: ut.ZodNull,
  ...bt(r)
});
class Yy extends Rt {
  constructor() {
    super(...arguments), this._any = !0;
  }
  _parse(i) {
    return vi(i.data);
  }
}
Yy.create = (r) => new Yy({
  typeName: ut.ZodAny,
  ...bt(r)
});
class Vy extends Rt {
  constructor() {
    super(...arguments), this._unknown = !0;
  }
  _parse(i) {
    return vi(i.data);
  }
}
Vy.create = (r) => new Vy({
  typeName: ut.ZodUnknown,
  ...bt(r)
});
class xl extends Rt {
  _parse(i) {
    const l = this._getOrReturnCtx(i);
    return Ne(l, {
      code: ye.invalid_type,
      expected: Ke.never,
      received: l.parsedType
    }), st;
  }
}
xl.create = (r) => new xl({
  typeName: ut.ZodNever,
  ...bt(r)
});
class Ky extends Rt {
  _parse(i) {
    if (this._getType(i) !== Ke.undefined) {
      const u = this._getOrReturnCtx(i);
      return Ne(u, {
        code: ye.invalid_type,
        expected: Ke.void,
        received: u.parsedType
      }), st;
    }
    return vi(i.data);
  }
}
Ky.create = (r) => new Ky({
  typeName: ut.ZodVoid,
  ...bt(r)
});
class nr extends Rt {
  _parse(i) {
    const { ctx: l, status: u } = this._processInputParams(i), d = this._def;
    if (l.parsedType !== Ke.array)
      return Ne(l, {
        code: ye.invalid_type,
        expected: Ke.array,
        received: l.parsedType
      }), st;
    if (d.exactLength !== null) {
      const y = l.data.length > d.exactLength.value, b = l.data.length < d.exactLength.value;
      (y || b) && (Ne(l, {
        code: y ? ye.too_big : ye.too_small,
        minimum: b ? d.exactLength.value : void 0,
        maximum: y ? d.exactLength.value : void 0,
        type: "array",
        inclusive: !0,
        exact: !0,
        message: d.exactLength.message
      }), u.dirty());
    }
    if (d.minLength !== null && l.data.length < d.minLength.value && (Ne(l, {
      code: ye.too_small,
      minimum: d.minLength.value,
      type: "array",
      inclusive: !0,
      exact: !1,
      message: d.minLength.message
    }), u.dirty()), d.maxLength !== null && l.data.length > d.maxLength.value && (Ne(l, {
      code: ye.too_big,
      maximum: d.maxLength.value,
      type: "array",
      inclusive: !0,
      exact: !1,
      message: d.maxLength.message
    }), u.dirty()), l.common.async)
      return Promise.all([...l.data].map((y, b) => d.type._parseAsync(new ar(l, y, l.path, b)))).then((y) => _a.mergeArray(u, y));
    const m = [...l.data].map((y, b) => d.type._parseSync(new ar(l, y, l.path, b)));
    return _a.mergeArray(u, m);
  }
  get element() {
    return this._def.type;
  }
  min(i, l) {
    return new nr({
      ...this._def,
      minLength: { value: i, message: Pe.toString(l) }
    });
  }
  max(i, l) {
    return new nr({
      ...this._def,
      maxLength: { value: i, message: Pe.toString(l) }
    });
  }
  length(i, l) {
    return new nr({
      ...this._def,
      exactLength: { value: i, message: Pe.toString(l) }
    });
  }
  nonempty(i) {
    return this.min(1, i);
  }
}
nr.create = (r, i) => new nr({
  type: r,
  minLength: null,
  maxLength: null,
  exactLength: null,
  typeName: ut.ZodArray,
  ...bt(i)
});
function au(r) {
  if (r instanceof Dn) {
    const i = {};
    for (const l in r.shape) {
      const u = r.shape[l];
      i[l] = zr.create(au(u));
    }
    return new Dn({
      ...r._def,
      shape: () => i
    });
  } else return r instanceof nr ? new nr({
    ...r._def,
    type: au(r.element)
  }) : r instanceof zr ? zr.create(au(r.unwrap())) : r instanceof ls ? ls.create(au(r.unwrap())) : r instanceof as ? as.create(r.items.map((i) => au(i))) : r;
}
class Dn extends Rt {
  constructor() {
    super(...arguments), this._cached = null, this.nonstrict = this.passthrough, this.augment = this.extend;
  }
  _getCached() {
    if (this._cached !== null)
      return this._cached;
    const i = this._def.shape(), l = It.objectKeys(i);
    return this._cached = { shape: i, keys: l }, this._cached;
  }
  _parse(i) {
    if (this._getType(i) !== Ke.object) {
      const M = this._getOrReturnCtx(i);
      return Ne(M, {
        code: ye.invalid_type,
        expected: Ke.object,
        received: M.parsedType
      }), st;
    }
    const { status: u, ctx: d } = this._processInputParams(i), { shape: m, keys: y } = this._getCached(), b = [];
    if (!(this._def.catchall instanceof xl && this._def.unknownKeys === "strip"))
      for (const M in d.data)
        y.includes(M) || b.push(M);
    const x = [];
    for (const M of y) {
      const R = m[M], S = d.data[M];
      x.push({
        key: { status: "valid", value: M },
        value: R._parse(new ar(d, S, d.path, M)),
        alwaysSet: M in d.data
      });
    }
    if (this._def.catchall instanceof xl) {
      const M = this._def.unknownKeys;
      if (M === "passthrough")
        for (const R of b)
          x.push({
            key: { status: "valid", value: R },
            value: { status: "valid", value: d.data[R] }
          });
      else if (M === "strict")
        b.length > 0 && (Ne(d, {
          code: ye.unrecognized_keys,
          keys: b
        }), u.dirty());
      else if (M !== "strip") throw new Error("Internal ZodObject error: invalid unknownKeys value.");
    } else {
      const M = this._def.catchall;
      for (const R of b) {
        const S = d.data[R];
        x.push({
          key: { status: "valid", value: R },
          value: M._parse(
            new ar(d, S, d.path, R)
            //, ctx.child(key), value, getParsedType(value)
          ),
          alwaysSet: R in d.data
        });
      }
    }
    return d.common.async ? Promise.resolve().then(async () => {
      const M = [];
      for (const R of x) {
        const S = await R.key, C = await R.value;
        M.push({
          key: S,
          value: C,
          alwaysSet: R.alwaysSet
        });
      }
      return M;
    }).then((M) => _a.mergeObjectSync(u, M)) : _a.mergeObjectSync(u, x);
  }
  get shape() {
    return this._def.shape();
  }
  strict(i) {
    return Pe.errToObj, new Dn({
      ...this._def,
      unknownKeys: "strict",
      ...i !== void 0 ? {
        errorMap: (l, u) => {
          const d = this._def.errorMap?.(l, u).message ?? u.defaultError;
          return l.code === "unrecognized_keys" ? {
            message: Pe.errToObj(i).message ?? d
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
  extend(i) {
    return new Dn({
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
    return new Dn({
      unknownKeys: i._def.unknownKeys,
      catchall: i._def.catchall,
      shape: () => ({
        ...this._def.shape(),
        ...i._def.shape()
      }),
      typeName: ut.ZodObject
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
  setKey(i, l) {
    return this.augment({ [i]: l });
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
    return new Dn({
      ...this._def,
      catchall: i
    });
  }
  pick(i) {
    const l = {};
    for (const u of It.objectKeys(i))
      i[u] && this.shape[u] && (l[u] = this.shape[u]);
    return new Dn({
      ...this._def,
      shape: () => l
    });
  }
  omit(i) {
    const l = {};
    for (const u of It.objectKeys(this.shape))
      i[u] || (l[u] = this.shape[u]);
    return new Dn({
      ...this._def,
      shape: () => l
    });
  }
  /**
   * @deprecated
   */
  deepPartial() {
    return au(this);
  }
  partial(i) {
    const l = {};
    for (const u of It.objectKeys(this.shape)) {
      const d = this.shape[u];
      i && !i[u] ? l[u] = d : l[u] = d.optional();
    }
    return new Dn({
      ...this._def,
      shape: () => l
    });
  }
  required(i) {
    const l = {};
    for (const u of It.objectKeys(this.shape))
      if (i && !i[u])
        l[u] = this.shape[u];
      else {
        let m = this.shape[u];
        for (; m instanceof zr; )
          m = m._def.innerType;
        l[u] = m;
      }
    return new Dn({
      ...this._def,
      shape: () => l
    });
  }
  keyof() {
    return zg(It.objectKeys(this.shape));
  }
}
Dn.create = (r, i) => new Dn({
  shape: () => r,
  unknownKeys: "strip",
  catchall: xl.create(),
  typeName: ut.ZodObject,
  ...bt(i)
});
Dn.strictCreate = (r, i) => new Dn({
  shape: () => r,
  unknownKeys: "strict",
  catchall: xl.create(),
  typeName: ut.ZodObject,
  ...bt(i)
});
Dn.lazycreate = (r, i) => new Dn({
  shape: r,
  unknownKeys: "strip",
  catchall: xl.create(),
  typeName: ut.ZodObject,
  ...bt(i)
});
class nf extends Rt {
  _parse(i) {
    const { ctx: l } = this._processInputParams(i), u = this._def.options;
    function d(m) {
      for (const b of m)
        if (b.result.status === "valid")
          return b.result;
      for (const b of m)
        if (b.result.status === "dirty")
          return l.common.issues.push(...b.ctx.common.issues), b.result;
      const y = m.map((b) => new Ir(b.ctx.common.issues));
      return Ne(l, {
        code: ye.invalid_union,
        unionErrors: y
      }), st;
    }
    if (l.common.async)
      return Promise.all(u.map(async (m) => {
        const y = {
          ...l,
          common: {
            ...l.common,
            issues: []
          },
          parent: null
        };
        return {
          result: await m._parseAsync({
            data: l.data,
            path: l.path,
            parent: y
          }),
          ctx: y
        };
      })).then(d);
    {
      let m;
      const y = [];
      for (const x of u) {
        const M = {
          ...l,
          common: {
            ...l.common,
            issues: []
          },
          parent: null
        }, R = x._parseSync({
          data: l.data,
          path: l.path,
          parent: M
        });
        if (R.status === "valid")
          return R;
        R.status === "dirty" && !m && (m = { result: R, ctx: M }), M.common.issues.length && y.push(M.common.issues);
      }
      if (m)
        return l.common.issues.push(...m.ctx.common.issues), m.result;
      const b = y.map((x) => new Ir(x));
      return Ne(l, {
        code: ye.invalid_union,
        unionErrors: b
      }), st;
    }
  }
  get options() {
    return this._def.options;
  }
}
nf.create = (r, i) => new nf({
  options: r,
  typeName: ut.ZodUnion,
  ...bt(i)
});
const Cr = (r) => r instanceof nm ? Cr(r.schema) : r instanceof rs ? Cr(r.innerType()) : r instanceof lf ? [r.value] : r instanceof is ? r.options : r instanceof am ? It.objectValues(r.enum) : r instanceof uf ? Cr(r._def.innerType) : r instanceof Wh ? [void 0] : r instanceof em ? [null] : r instanceof zr ? [void 0, ...Cr(r.unwrap())] : r instanceof ls ? [null, ...Cr(r.unwrap())] : r instanceof Ig || r instanceof cf ? Cr(r.unwrap()) : r instanceof of ? Cr(r._def.innerType) : [];
class fm extends Rt {
  _parse(i) {
    const { ctx: l } = this._processInputParams(i);
    if (l.parsedType !== Ke.object)
      return Ne(l, {
        code: ye.invalid_type,
        expected: Ke.object,
        received: l.parsedType
      }), st;
    const u = this.discriminator, d = l.data[u], m = this.optionsMap.get(d);
    return m ? l.common.async ? m._parseAsync({
      data: l.data,
      path: l.path,
      parent: l
    }) : m._parseSync({
      data: l.data,
      path: l.path,
      parent: l
    }) : (Ne(l, {
      code: ye.invalid_union_discriminator,
      options: Array.from(this.optionsMap.keys()),
      path: [u]
    }), st);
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
  static create(i, l, u) {
    const d = /* @__PURE__ */ new Map();
    for (const m of l) {
      const y = Cr(m.shape[i]);
      if (!y.length)
        throw new Error(\`A discriminator value for key \\\`\${i}\\\` could not be extracted from all schema options\`);
      for (const b of y) {
        if (d.has(b))
          throw new Error(\`Discriminator property \${String(i)} has duplicate value \${String(b)}\`);
        d.set(b, m);
      }
    }
    return new fm({
      typeName: ut.ZodDiscriminatedUnion,
      discriminator: i,
      options: l,
      optionsMap: d,
      ...bt(u)
    });
  }
}
function tm(r, i) {
  const l = _l(r), u = _l(i);
  if (r === i)
    return { valid: !0, data: r };
  if (l === Ke.object && u === Ke.object) {
    const d = It.objectKeys(i), m = It.objectKeys(r).filter((b) => d.indexOf(b) !== -1), y = { ...r, ...i };
    for (const b of m) {
      const x = tm(r[b], i[b]);
      if (!x.valid)
        return { valid: !1 };
      y[b] = x.data;
    }
    return { valid: !0, data: y };
  } else if (l === Ke.array && u === Ke.array) {
    if (r.length !== i.length)
      return { valid: !1 };
    const d = [];
    for (let m = 0; m < r.length; m++) {
      const y = r[m], b = i[m], x = tm(y, b);
      if (!x.valid)
        return { valid: !1 };
      d.push(x.data);
    }
    return { valid: !0, data: d };
  } else return l === Ke.date && u === Ke.date && +r == +i ? { valid: !0, data: r } : { valid: !1 };
}
class af extends Rt {
  _parse(i) {
    const { status: l, ctx: u } = this._processInputParams(i), d = (m, y) => {
      if (Uy(m) || Uy(y))
        return st;
      const b = tm(m.value, y.value);
      return b.valid ? ((Ly(m) || Ly(y)) && l.dirty(), { status: l.value, value: b.data }) : (Ne(u, {
        code: ye.invalid_intersection_types
      }), st);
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
    ]).then(([m, y]) => d(m, y)) : d(this._def.left._parseSync({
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
af.create = (r, i, l) => new af({
  left: r,
  right: i,
  typeName: ut.ZodIntersection,
  ...bt(l)
});
class as extends Rt {
  _parse(i) {
    const { status: l, ctx: u } = this._processInputParams(i);
    if (u.parsedType !== Ke.array)
      return Ne(u, {
        code: ye.invalid_type,
        expected: Ke.array,
        received: u.parsedType
      }), st;
    if (u.data.length < this._def.items.length)
      return Ne(u, {
        code: ye.too_small,
        minimum: this._def.items.length,
        inclusive: !0,
        exact: !1,
        type: "array"
      }), st;
    !this._def.rest && u.data.length > this._def.items.length && (Ne(u, {
      code: ye.too_big,
      maximum: this._def.items.length,
      inclusive: !0,
      exact: !1,
      type: "array"
    }), l.dirty());
    const m = [...u.data].map((y, b) => {
      const x = this._def.items[b] || this._def.rest;
      return x ? x._parse(new ar(u, y, u.path, b)) : null;
    }).filter((y) => !!y);
    return u.common.async ? Promise.all(m).then((y) => _a.mergeArray(l, y)) : _a.mergeArray(l, m);
  }
  get items() {
    return this._def.items;
  }
  rest(i) {
    return new as({
      ...this._def,
      rest: i
    });
  }
}
as.create = (r, i) => {
  if (!Array.isArray(r))
    throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
  return new as({
    items: r,
    typeName: ut.ZodTuple,
    rest: null,
    ...bt(i)
  });
};
class rf extends Rt {
  get keySchema() {
    return this._def.keyType;
  }
  get valueSchema() {
    return this._def.valueType;
  }
  _parse(i) {
    const { status: l, ctx: u } = this._processInputParams(i);
    if (u.parsedType !== Ke.object)
      return Ne(u, {
        code: ye.invalid_type,
        expected: Ke.object,
        received: u.parsedType
      }), st;
    const d = [], m = this._def.keyType, y = this._def.valueType;
    for (const b in u.data)
      d.push({
        key: m._parse(new ar(u, b, u.path, b)),
        value: y._parse(new ar(u, u.data[b], u.path, b)),
        alwaysSet: b in u.data
      });
    return u.common.async ? _a.mergeObjectAsync(l, d) : _a.mergeObjectSync(l, d);
  }
  get element() {
    return this._def.valueType;
  }
  static create(i, l, u) {
    return l instanceof Rt ? new rf({
      keyType: i,
      valueType: l,
      typeName: ut.ZodRecord,
      ...bt(u)
    }) : new rf({
      keyType: Dr.create(),
      valueType: i,
      typeName: ut.ZodRecord,
      ...bt(l)
    });
  }
}
class Gy extends Rt {
  get keySchema() {
    return this._def.keyType;
  }
  get valueSchema() {
    return this._def.valueType;
  }
  _parse(i) {
    const { status: l, ctx: u } = this._processInputParams(i);
    if (u.parsedType !== Ke.map)
      return Ne(u, {
        code: ye.invalid_type,
        expected: Ke.map,
        received: u.parsedType
      }), st;
    const d = this._def.keyType, m = this._def.valueType, y = [...u.data.entries()].map(([b, x], M) => ({
      key: d._parse(new ar(u, b, u.path, [M, "key"])),
      value: m._parse(new ar(u, x, u.path, [M, "value"]))
    }));
    if (u.common.async) {
      const b = /* @__PURE__ */ new Map();
      return Promise.resolve().then(async () => {
        for (const x of y) {
          const M = await x.key, R = await x.value;
          if (M.status === "aborted" || R.status === "aborted")
            return st;
          (M.status === "dirty" || R.status === "dirty") && l.dirty(), b.set(M.value, R.value);
        }
        return { status: l.value, value: b };
      });
    } else {
      const b = /* @__PURE__ */ new Map();
      for (const x of y) {
        const M = x.key, R = x.value;
        if (M.status === "aborted" || R.status === "aborted")
          return st;
        (M.status === "dirty" || R.status === "dirty") && l.dirty(), b.set(M.value, R.value);
      }
      return { status: l.value, value: b };
    }
  }
}
Gy.create = (r, i, l) => new Gy({
  valueType: i,
  keyType: r,
  typeName: ut.ZodMap,
  ...bt(l)
});
class ko extends Rt {
  _parse(i) {
    const { status: l, ctx: u } = this._processInputParams(i);
    if (u.parsedType !== Ke.set)
      return Ne(u, {
        code: ye.invalid_type,
        expected: Ke.set,
        received: u.parsedType
      }), st;
    const d = this._def;
    d.minSize !== null && u.data.size < d.minSize.value && (Ne(u, {
      code: ye.too_small,
      minimum: d.minSize.value,
      type: "set",
      inclusive: !0,
      exact: !1,
      message: d.minSize.message
    }), l.dirty()), d.maxSize !== null && u.data.size > d.maxSize.value && (Ne(u, {
      code: ye.too_big,
      maximum: d.maxSize.value,
      type: "set",
      inclusive: !0,
      exact: !1,
      message: d.maxSize.message
    }), l.dirty());
    const m = this._def.valueType;
    function y(x) {
      const M = /* @__PURE__ */ new Set();
      for (const R of x) {
        if (R.status === "aborted")
          return st;
        R.status === "dirty" && l.dirty(), M.add(R.value);
      }
      return { status: l.value, value: M };
    }
    const b = [...u.data.values()].map((x, M) => m._parse(new ar(u, x, u.path, M)));
    return u.common.async ? Promise.all(b).then((x) => y(x)) : y(b);
  }
  min(i, l) {
    return new ko({
      ...this._def,
      minSize: { value: i, message: Pe.toString(l) }
    });
  }
  max(i, l) {
    return new ko({
      ...this._def,
      maxSize: { value: i, message: Pe.toString(l) }
    });
  }
  size(i, l) {
    return this.min(i, l).max(i, l);
  }
  nonempty(i) {
    return this.min(1, i);
  }
}
ko.create = (r, i) => new ko({
  valueType: r,
  minSize: null,
  maxSize: null,
  typeName: ut.ZodSet,
  ...bt(i)
});
class nm extends Rt {
  get schema() {
    return this._def.getter();
  }
  _parse(i) {
    const { ctx: l } = this._processInputParams(i);
    return this._def.getter()._parse({ data: l.data, path: l.path, parent: l });
  }
}
nm.create = (r, i) => new nm({
  getter: r,
  typeName: ut.ZodLazy,
  ...bt(i)
});
class lf extends Rt {
  _parse(i) {
    if (i.data !== this._def.value) {
      const l = this._getOrReturnCtx(i);
      return Ne(l, {
        received: l.data,
        code: ye.invalid_literal,
        expected: this._def.value
      }), st;
    }
    return { status: "valid", value: i.data };
  }
  get value() {
    return this._def.value;
  }
}
lf.create = (r, i) => new lf({
  value: r,
  typeName: ut.ZodLiteral,
  ...bt(i)
});
function zg(r, i) {
  return new is({
    values: r,
    typeName: ut.ZodEnum,
    ...bt(i)
  });
}
class is extends Rt {
  _parse(i) {
    if (typeof i.data != "string") {
      const l = this._getOrReturnCtx(i), u = this._def.values;
      return Ne(l, {
        expected: It.joinValues(u),
        received: l.parsedType,
        code: ye.invalid_type
      }), st;
    }
    if (this._cache || (this._cache = new Set(this._def.values)), !this._cache.has(i.data)) {
      const l = this._getOrReturnCtx(i), u = this._def.values;
      return Ne(l, {
        received: l.data,
        code: ye.invalid_enum_value,
        options: u
      }), st;
    }
    return vi(i.data);
  }
  get options() {
    return this._def.values;
  }
  get enum() {
    const i = {};
    for (const l of this._def.values)
      i[l] = l;
    return i;
  }
  get Values() {
    const i = {};
    for (const l of this._def.values)
      i[l] = l;
    return i;
  }
  get Enum() {
    const i = {};
    for (const l of this._def.values)
      i[l] = l;
    return i;
  }
  extract(i, l = this._def) {
    return is.create(i, {
      ...this._def,
      ...l
    });
  }
  exclude(i, l = this._def) {
    return is.create(this.options.filter((u) => !i.includes(u)), {
      ...this._def,
      ...l
    });
  }
}
is.create = zg;
class am extends Rt {
  _parse(i) {
    const l = It.getValidEnumValues(this._def.values), u = this._getOrReturnCtx(i);
    if (u.parsedType !== Ke.string && u.parsedType !== Ke.number) {
      const d = It.objectValues(l);
      return Ne(u, {
        expected: It.joinValues(d),
        received: u.parsedType,
        code: ye.invalid_type
      }), st;
    }
    if (this._cache || (this._cache = new Set(It.getValidEnumValues(this._def.values))), !this._cache.has(i.data)) {
      const d = It.objectValues(l);
      return Ne(u, {
        received: u.data,
        code: ye.invalid_enum_value,
        options: d
      }), st;
    }
    return vi(i.data);
  }
  get enum() {
    return this._def.values;
  }
}
am.create = (r, i) => new am({
  values: r,
  typeName: ut.ZodNativeEnum,
  ...bt(i)
});
class sf extends Rt {
  unwrap() {
    return this._def.type;
  }
  _parse(i) {
    const { ctx: l } = this._processInputParams(i);
    if (l.parsedType !== Ke.promise && l.common.async === !1)
      return Ne(l, {
        code: ye.invalid_type,
        expected: Ke.promise,
        received: l.parsedType
      }), st;
    const u = l.parsedType === Ke.promise ? l.data : Promise.resolve(l.data);
    return vi(u.then((d) => this._def.type.parseAsync(d, {
      path: l.path,
      errorMap: l.common.contextualErrorMap
    })));
  }
}
sf.create = (r, i) => new sf({
  type: r,
  typeName: ut.ZodPromise,
  ...bt(i)
});
class rs extends Rt {
  innerType() {
    return this._def.schema;
  }
  sourceType() {
    return this._def.schema._def.typeName === ut.ZodEffects ? this._def.schema.sourceType() : this._def.schema;
  }
  _parse(i) {
    const { status: l, ctx: u } = this._processInputParams(i), d = this._def.effect || null, m = {
      addIssue: (y) => {
        Ne(u, y), y.fatal ? l.abort() : l.dirty();
      },
      get path() {
        return u.path;
      }
    };
    if (m.addIssue = m.addIssue.bind(m), d.type === "preprocess") {
      const y = d.transform(u.data, m);
      if (u.common.async)
        return Promise.resolve(y).then(async (b) => {
          if (l.value === "aborted")
            return st;
          const x = await this._def.schema._parseAsync({
            data: b,
            path: u.path,
            parent: u
          });
          return x.status === "aborted" ? st : x.status === "dirty" || l.value === "dirty" ? So(x.value) : x;
        });
      {
        if (l.value === "aborted")
          return st;
        const b = this._def.schema._parseSync({
          data: y,
          path: u.path,
          parent: u
        });
        return b.status === "aborted" ? st : b.status === "dirty" || l.value === "dirty" ? So(b.value) : b;
      }
    }
    if (d.type === "refinement") {
      const y = (b) => {
        const x = d.refinement(b, m);
        if (u.common.async)
          return Promise.resolve(x);
        if (x instanceof Promise)
          throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
        return b;
      };
      if (u.common.async === !1) {
        const b = this._def.schema._parseSync({
          data: u.data,
          path: u.path,
          parent: u
        });
        return b.status === "aborted" ? st : (b.status === "dirty" && l.dirty(), y(b.value), { status: l.value, value: b.value });
      } else
        return this._def.schema._parseAsync({ data: u.data, path: u.path, parent: u }).then((b) => b.status === "aborted" ? st : (b.status === "dirty" && l.dirty(), y(b.value).then(() => ({ status: l.value, value: b.value }))));
    }
    if (d.type === "transform")
      if (u.common.async === !1) {
        const y = this._def.schema._parseSync({
          data: u.data,
          path: u.path,
          parent: u
        });
        if (!su(y))
          return st;
        const b = d.transform(y.value, m);
        if (b instanceof Promise)
          throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");
        return { status: l.value, value: b };
      } else
        return this._def.schema._parseAsync({ data: u.data, path: u.path, parent: u }).then((y) => su(y) ? Promise.resolve(d.transform(y.value, m)).then((b) => ({
          status: l.value,
          value: b
        })) : st);
    It.assertNever(d);
  }
}
rs.create = (r, i, l) => new rs({
  schema: r,
  typeName: ut.ZodEffects,
  effect: i,
  ...bt(l)
});
rs.createWithPreprocess = (r, i, l) => new rs({
  schema: i,
  effect: { type: "preprocess", transform: r },
  typeName: ut.ZodEffects,
  ...bt(l)
});
class zr extends Rt {
  _parse(i) {
    return this._getType(i) === Ke.undefined ? vi(void 0) : this._def.innerType._parse(i);
  }
  unwrap() {
    return this._def.innerType;
  }
}
zr.create = (r, i) => new zr({
  innerType: r,
  typeName: ut.ZodOptional,
  ...bt(i)
});
class ls extends Rt {
  _parse(i) {
    return this._getType(i) === Ke.null ? vi(null) : this._def.innerType._parse(i);
  }
  unwrap() {
    return this._def.innerType;
  }
}
ls.create = (r, i) => new ls({
  innerType: r,
  typeName: ut.ZodNullable,
  ...bt(i)
});
class uf extends Rt {
  _parse(i) {
    const { ctx: l } = this._processInputParams(i);
    let u = l.data;
    return l.parsedType === Ke.undefined && (u = this._def.defaultValue()), this._def.innerType._parse({
      data: u,
      path: l.path,
      parent: l
    });
  }
  removeDefault() {
    return this._def.innerType;
  }
}
uf.create = (r, i) => new uf({
  innerType: r,
  typeName: ut.ZodDefault,
  defaultValue: typeof i.default == "function" ? i.default : () => i.default,
  ...bt(i)
});
class of extends Rt {
  _parse(i) {
    const { ctx: l } = this._processInputParams(i), u = {
      ...l,
      common: {
        ...l.common,
        issues: []
      }
    }, d = this._def.innerType._parse({
      data: u.data,
      path: u.path,
      parent: {
        ...u
      }
    });
    return ef(d) ? d.then((m) => ({
      status: "valid",
      value: m.status === "valid" ? m.value : this._def.catchValue({
        get error() {
          return new Ir(u.common.issues);
        },
        input: u.data
      })
    })) : {
      status: "valid",
      value: d.status === "valid" ? d.value : this._def.catchValue({
        get error() {
          return new Ir(u.common.issues);
        },
        input: u.data
      })
    };
  }
  removeCatch() {
    return this._def.innerType;
  }
}
of.create = (r, i) => new of({
  innerType: r,
  typeName: ut.ZodCatch,
  catchValue: typeof i.catch == "function" ? i.catch : () => i.catch,
  ...bt(i)
});
class Xy extends Rt {
  _parse(i) {
    if (this._getType(i) !== Ke.nan) {
      const u = this._getOrReturnCtx(i);
      return Ne(u, {
        code: ye.invalid_type,
        expected: Ke.nan,
        received: u.parsedType
      }), st;
    }
    return { status: "valid", value: i.data };
  }
}
Xy.create = (r) => new Xy({
  typeName: ut.ZodNaN,
  ...bt(r)
});
class Ig extends Rt {
  _parse(i) {
    const { ctx: l } = this._processInputParams(i), u = l.data;
    return this._def.type._parse({
      data: u,
      path: l.path,
      parent: l
    });
  }
  unwrap() {
    return this._def.type;
  }
}
class dm extends Rt {
  _parse(i) {
    const { status: l, ctx: u } = this._processInputParams(i);
    if (u.common.async)
      return (async () => {
        const m = await this._def.in._parseAsync({
          data: u.data,
          path: u.path,
          parent: u
        });
        return m.status === "aborted" ? st : m.status === "dirty" ? (l.dirty(), So(m.value)) : this._def.out._parseAsync({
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
      return d.status === "aborted" ? st : d.status === "dirty" ? (l.dirty(), {
        status: "dirty",
        value: d.value
      }) : this._def.out._parseSync({
        data: d.value,
        path: u.path,
        parent: u
      });
    }
  }
  static create(i, l) {
    return new dm({
      in: i,
      out: l,
      typeName: ut.ZodPipeline
    });
  }
}
class cf extends Rt {
  _parse(i) {
    const l = this._def.innerType._parse(i), u = (d) => (su(d) && (d.value = Object.freeze(d.value)), d);
    return ef(l) ? l.then((d) => u(d)) : u(l);
  }
  unwrap() {
    return this._def.innerType;
  }
}
cf.create = (r, i) => new cf({
  innerType: r,
  typeName: ut.ZodReadonly,
  ...bt(i)
});
var ut;
(function(r) {
  r.ZodString = "ZodString", r.ZodNumber = "ZodNumber", r.ZodNaN = "ZodNaN", r.ZodBigInt = "ZodBigInt", r.ZodBoolean = "ZodBoolean", r.ZodDate = "ZodDate", r.ZodSymbol = "ZodSymbol", r.ZodUndefined = "ZodUndefined", r.ZodNull = "ZodNull", r.ZodAny = "ZodAny", r.ZodUnknown = "ZodUnknown", r.ZodNever = "ZodNever", r.ZodVoid = "ZodVoid", r.ZodArray = "ZodArray", r.ZodObject = "ZodObject", r.ZodUnion = "ZodUnion", r.ZodDiscriminatedUnion = "ZodDiscriminatedUnion", r.ZodIntersection = "ZodIntersection", r.ZodTuple = "ZodTuple", r.ZodRecord = "ZodRecord", r.ZodMap = "ZodMap", r.ZodSet = "ZodSet", r.ZodFunction = "ZodFunction", r.ZodLazy = "ZodLazy", r.ZodLiteral = "ZodLiteral", r.ZodEnum = "ZodEnum", r.ZodEffects = "ZodEffects", r.ZodNativeEnum = "ZodNativeEnum", r.ZodOptional = "ZodOptional", r.ZodNullable = "ZodNullable", r.ZodDefault = "ZodDefault", r.ZodCatch = "ZodCatch", r.ZodPromise = "ZodPromise", r.ZodBranded = "ZodBranded", r.ZodPipeline = "ZodPipeline", r.ZodReadonly = "ZodReadonly";
})(ut || (ut = {}));
const Nr = Dr.create, pi = uu.create, iu = Jh.create;
xl.create;
const Ao = nr.create, Ba = Dn.create;
nf.create;
const im = fm.create;
af.create;
as.create;
const Ia = rf.create, ns = lf.create, ff = is.create;
sf.create;
zr.create;
ls.create;
const Oo = pi().int().nonnegative().finite(), Bh = Ba({
  x: pi().finite(),
  y: pi().finite()
}), jg = Ba({
  width: pi().positive().finite(),
  height: pi().positive().finite()
}), Zc = Ba({
  startMs: Oo,
  endMs: Oo
}).refine((r) => r.endMs > r.startMs, {
  message: "TimeRange endMs must be strictly greater than startMs"
}), y_ = Ba({
  position: Bh,
  size: jg,
  scale: Bh.optional(),
  rotationDeg: pi().finite(),
  flipX: iu(),
  flipY: iu(),
  anchor: Bh
}), g_ = Ba({
  canvas: jg,
  frameRate: Ba({
    numerator: pi().int().positive(),
    denominator: pi().int().positive()
  }),
  language: Nr().min(1),
  titleSafeGuides: iu()
}), ja = Nr().min(1), ba = Ba({ id: ja }), Pc = ba.extend({ name: Nr() }), df = Ao(ja), b_ = ff(["visual", "interactive", "audio"]), __ = Pc.extend({
  duration: im("mode", [
    Ba({ mode: ns("auto") }),
    Ba({ mode: ns("fixed"), endMs: Oo.gt(0) })
  ]),
  background: im("kind", [
    Ba({ kind: ns("solid"), color: Nr() }),
    Ba({ kind: ns("asset"), assetId: ja, fit: ff(["fit", "fill", "stretch"]) })
  ]),
  trackOrder: df,
  scheduledActionOrder: df,
  markers: Ao(ba)
}), S_ = im("kind", [
  ba.extend({ kind: ns("visual"), trackId: ja, objectId: ja, range: Zc, indefinite: iu().optional() }),
  ba.extend({ kind: ns("interactive"), trackId: ja, activityId: ja, range: Zc }),
  ba.extend({
    kind: ns("audio"),
    trackId: ja,
    assetId: ja,
    range: Zc,
    settings: Ba({
      sourceRange: Zc,
      playbackRate: pi().positive().finite(),
      volume: pi().finite(),
      muted: iu(),
      loop: iu(),
      fadeInMs: Oo,
      fadeOutMs: Oo
    })
  })
]), Zy = ba.extend({ mode: ff(["sequence", "parallel"]), actionIds: df, wait: ff(["none", "all"]) }), x_ = Ba({
  schemaVersion: pi().int().positive(),
  id: Nr().min(1),
  revision: pi().int().nonnegative(),
  name: Nr().min(1).max(120),
  createdAt: Nr().min(1),
  updatedAt: Nr().min(1),
  settings: g_,
  sceneOrder: Ao(Nr()),
  scenes: Ia(__),
  assets: Ia(ba),
  artworks: Ia(ba),
  poses: Ia(ba),
  animations: Ia(ba),
  objects: Ia(Pc.extend({ sceneId: ja, transform: y_, kind: ja })),
  tracks: Ia(Pc.extend({ sceneId: ja, kind: b_, clipOrder: df })),
  clips: Ia(S_),
  activities: Ia(ba),
  actions: Ia(ba),
  rules: Ia(Pc.extend({ sceneId: ja, trigger: Ba({ kind: ja }), then: Ao(Zy), otherwise: Ao(Zy) })),
  variables: Ia(ba),
  lists: Ia(ba),
  timers: Ia(ba)
});
function T_(r) {
  const i = [], l = x_.safeParse(r);
  if (!l.success) {
    for (const d of l.error.issues)
      i.push({
        code: "SCHEMA_ENVELOPE_INVALID",
        severity: "error",
        message: d.message,
        fieldPath: d.path.join(".")
      });
    return i;
  }
  r.schemaVersion > To && i.push({
    code: "UNSUPPORTED_FUTURE_SCHEMA",
    severity: "error",
    message: \`Schema version \${r.schemaVersion} is newer than supported version \${To}\`
  });
  for (const d of r.sceneOrder) {
    const m = r.scenes[d];
    if (!m) {
      i.push({
        code: "MISSING_SCENE",
        severity: "error",
        message: \`Scene \${d} in sceneOrder does not exist in scenes map\`,
        entityId: d
      });
      continue;
    }
    m.duration.mode === "fixed" && (!Number.isInteger(m.duration.endMs) || m.duration.endMs <= 0) && i.push({
      code: "INVALID_SCENE_DURATION",
      severity: "error",
      message: \`Scene "\${m.name}" has invalid fixed duration\`,
      entityId: d
    });
    for (const y of m.trackOrder) {
      const b = r.tracks[y];
      if (!b) {
        i.push({
          code: "MISSING_TRACK",
          severity: "error",
          message: \`Track \${y} missing in scene "\${m.name}"\`,
          entityId: y
        });
        continue;
      }
      for (const x of b.clipOrder) {
        const M = r.clips[x];
        if (!M) {
          i.push({
            code: "MISSING_CLIP",
            severity: "error",
            message: \`Clip \${x} missing in track "\${b.name}"\`,
            entityId: x
          });
          continue;
        }
        M.kind !== b.kind && i.push({
          code: "TRACK_CLIP_KIND_MISMATCH",
          severity: "error",
          message: \`Clip \${x} (\${M.kind}) does not match track \${y} (\${b.kind})\`,
          entityId: x
        }), (!Number.isInteger(M.range.startMs) || !Number.isInteger(M.range.endMs) || M.range.endMs <= M.range.startMs) && i.push({
          code: "INVALID_CLIP_RANGE",
          severity: "error",
          message: \`Clip \${x} has invalid range [\${M.range.startMs}, \${M.range.endMs})\`,
          entityId: x
        });
      }
    }
  }
  const u = (d, m) => {
    for (const [y, b] of Object.entries(d))
      b && b.id !== y && i.push({
        code: "ENTITY_KEY_MISMATCH",
        severity: "error",
        message: \`\${m} key \${y} does not match record id \${b.id}\`,
        entityId: y
      });
  };
  return u(r.scenes, "Scene"), u(r.assets, "Asset"), u(r.artworks, "Artwork"), u(r.poses, "Pose"), u(r.animations, "Animation"), u(r.objects, "Object"), u(r.tracks, "Track"), u(r.clips, "Clip"), u(r.activities, "Activity"), u(r.actions, "Action"), u(r.rules, "Rule"), u(r.variables, "Variable"), u(r.lists, "List"), u(r.timers, "Timer"), i;
}
function A_(r) {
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
  const i = structuredClone(r), l = typeof i.schemaVersion == "number" ? i.schemaVersion : 0;
  if (l > To)
    return {
      ok: !1,
      diagnostics: [
        {
          code: "UNSUPPORTED_FUTURE_SCHEMA",
          severity: "error",
          message: \`Project schemaVersion \${l} is newer than supported \${To}\`
        }
      ]
    };
  l < 1 && (i.schemaVersion = 1, i.scenes = i.scenes ?? {}, i.assets = i.assets ?? {}, i.artworks = i.artworks ?? {}, i.poses = i.poses ?? {}, i.animations = i.animations ?? {}, i.objects = i.objects ?? {}, i.tracks = i.tracks ?? {}, i.clips = i.clips ?? {}, i.activities = i.activities ?? {}, i.actions = i.actions ?? {}, i.rules = i.rules ?? {}, i.variables = i.variables ?? {}, i.lists = i.lists ?? {}, i.timers = i.timers ?? {});
  const u = T_(i);
  return u.some((m) => m.severity === "error") ? { ok: !1, diagnostics: u } : {
    ok: !0,
    document: i,
    migratedFrom: l !== To ? l : void 0,
    diagnostics: u
  };
}
var kt = cm();
const Fc = /* @__PURE__ */ Rg(kt);
function E_({ states: r, width: i, height: l, included: u }) {
  const d = kt.useId();
  let m;
  for (const K of u) {
    const ce = r[K];
    ce?.highlight?.style === "spotlight" && ce.visible && ce.inClipLifetime && ce.opacity > 0 && ce.highlight.priority > (m?.highlight?.priority ?? -1) && (m = ce);
  }
  if (!m?.highlight) return null;
  const { transform: y, highlight: b } = m, { x, y: M } = y.position, R = y.size.width, S = y.size.height, C = x + R / 2, D = M + S / 2, w = \`translate(\${m.offsetX} \${m.offsetY}) rotate(\${y.rotationDeg + m.offsetRotationDeg} \${C} \${D}) translate(\${C} \${D}) scale(\${m.squashX} \${m.squashY}) translate(\${-C} \${-D})\`;
  return /* @__PURE__ */ G.jsxs("g", { "data-highlight": "spotlight", pointerEvents: "none", "aria-hidden": "true", children: [
    /* @__PURE__ */ G.jsx("defs", { children: /* @__PURE__ */ G.jsxs("mask", { id: d, maskUnits: "userSpaceOnUse", x: 0, y: 0, width: i, height: l, children: [
      /* @__PURE__ */ G.jsx("rect", { width: i, height: l, fill: "white" }),
      /* @__PURE__ */ G.jsx(
        "rect",
        {
          x: x - b.width,
          y: M - b.width,
          width: R + 2 * b.width,
          height: S + 2 * b.width,
          rx: b.width,
          transform: w,
          fill: "black"
        }
      )
    ] }) }),
    /* @__PURE__ */ G.jsx("rect", { width: i, height: l, fill: b.color, opacity: b.intensity, mask: "url(#" + d + ")" })
  ] });
}
function M_({ effect: r, transform: i }) {
  const l = kt.useId();
  if (r.style === "spotlight") return null;
  const { x: u, y: d } = i.position, { width: m, height: y } = i.size, b = Math.max(3, r.width), x = { x: u - b, y: d - b, width: m + 2 * b, height: y + 2 * b }, M = /* @__PURE__ */ G.jsx("rect", { ...x, rx: Math.min(b * 2, m / 4, y / 4) });
  return /* @__PURE__ */ G.jsx("g", { "data-highlight": r.style, pointerEvents: "none", "aria-hidden": "true", opacity: r.intensity, stroke: r.color, strokeWidth: r.width, fill: "none", children: r.style === "circle" ? /* @__PURE__ */ G.jsx("ellipse", { cx: u + m / 2, cy: d + y / 2, rx: m / 2 + b, ry: y / 2 + b }) : r.style === "underline" ? /* @__PURE__ */ G.jsx("path", { d: \`M \${u} \${d + y + b} h \${m}\`, strokeLinecap: "round" }) : r.style === "fill" ? /* @__PURE__ */ G.jsx("rect", { ...x, rx: b, stroke: "none", fill: r.color, fillOpacity: 0.38 }) : r.style === "glow" ? /* @__PURE__ */ G.jsxs(G.Fragment, { children: [
    /* @__PURE__ */ G.jsx("defs", { children: /* @__PURE__ */ G.jsx("filter", { id: l, x: "-60%", y: "-60%", width: "220%", height: "220%", children: /* @__PURE__ */ G.jsx("feGaussianBlur", { stdDeviation: b }) }) }),
    /* @__PURE__ */ G.jsx("g", { strokeWidth: r.width * 2, filter: "url(#" + l + ")", children: M }),
    M
  ] }) : r.style === "box" ? /* @__PURE__ */ G.jsx("rect", { ...x }) : M });
}
function k_({
  activity: r,
  run: i,
  region: l,
  submit: u
}) {
  const d = kt.useRef(null), [m, y] = kt.useState([]), { position: b, size: x } = l.transform, M = (C) => {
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
    }), y([...d.current]);
  }, { color: R, width: S } = r.config.brush;
  return /* @__PURE__ */ G.jsxs("g", { transform: \`translate(\${b.x} \${b.y})\`, children: [
    [...i.strokes.map((C) => C.points), m].map((C, D) => /* @__PURE__ */ G.jsx(
      "polyline",
      {
        points: C.map((w) => w.x + "," + w.y).join(" "),
        fill: "none",
        stroke: R,
        strokeWidth: S,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        pointerEvents: "none"
      },
      D
    )),
    /* @__PURE__ */ G.jsx(
      "rect",
      {
        width: x.width,
        height: x.height,
        fill: "transparent",
        className: "cs-player__drawing-area",
        onPointerDown: (C) => {
          C.isPrimary && (d.current = [], C.currentTarget.setPointerCapture(C.pointerId), M(C));
        },
        onPointerMove: M,
        onPointerUp: (C) => {
          M(C), d.current?.length && u({ points: d.current }), d.current = null, y([]);
        },
        onPointerCancel: () => {
          d.current = null, y([]);
        }
      }
    )
  ] });
}
const Qy = 5e3;
function O_(r, i) {
  const l = r.scenes[i];
  if (!l) return Qy;
  let u = 0, d = !1;
  const m = /* @__PURE__ */ new Map();
  for (const y of l.trackOrder) {
    const b = r.tracks[y];
    if (!(!b || !b.enabled))
      for (const x of b.clipOrder) {
        const M = r.clips[x];
        if (M) {
          if (d = !0, M.kind === "visual" && (m.set(M.objectId, M.range.startMs), M.indefinite)) {
            M.range.startMs > u && (u = M.range.startMs);
            continue;
          }
          M.range.endMs > u && (u = M.range.endMs);
        }
      }
  }
  for (const y of l.scheduledActionOrder) {
    const b = r.actions[y];
    if (!b || !b.enabled) continue;
    const x = b.name.startsWith("Property:") || b.name.startsWith("Effect:");
    if (b.schedule.kind === "sceneTime") {
      if (d = !0, !x) {
        const M = b.schedule.timing.kind === "range" ? b.schedule.timing.range.endMs : b.schedule.timing.atMs;
        M > u && (u = M);
      }
      for (const M of b.channelTracks)
        for (const R of M.keyframes)
          R.timeMs > u && (u = R.timeMs);
    } else if (b.schedule.kind === "objectTime") {
      const M = m.get(b.schedule.ownerObjectId) ?? 0;
      if (d = !0, !x) {
        const R = b.schedule.timing.kind === "range" ? b.schedule.timing.range.endMs : b.schedule.timing.atMs;
        M + R > u && (u = M + R);
      }
      for (const R of b.channelTracks)
        for (const S of R.keyframes)
          M + S.timeMs > u && (u = M + S.timeMs);
    }
  }
  return l.duration.mode === "fixed" ? Math.max(33, Math.round(l.duration.endMs), u) : d && u > 0 ? u : Qy;
}
function hf(r, i) {
  const l = r.scenes[i];
  if (!l) return null;
  const u = O_(r, i), d = [], m = [], y = [], b = /* @__PURE__ */ new Set([0, u]), x = l.trackOrder.map((w) => r.tracks[w]).filter((w) => !!(w && w.kind === "visual" && w.enabled));
  let M = 0;
  for (let w = x.length - 1; w >= 0; w--) {
    const K = x[w];
    for (const ce of K.clipOrder) {
      const he = r.clips[ce];
      !he || he.kind !== "visual" || (d.push({
        objectId: he.objectId,
        clipId: he.id,
        trackId: K.id,
        range: { ...he.range },
        stackIndex: M++
      }), b.add(he.range.startMs), he.indefinite || b.add(he.range.endMs));
    }
  }
  let R = 0;
  for (const w of l.trackOrder) {
    const K = r.tracks[w];
    if (!(!K || !K.enabled)) {
      if (K.kind === "interactive")
        for (const ce of K.clipOrder) {
          const he = r.clips[ce];
          if (!he || he.kind !== "interactive") continue;
          const oe = r.activities[he.activityId];
          !oe || !oe.enabled || (y.push({
            clipId: he.id,
            trackId: K.id,
            activityId: oe.id,
            activity: oe,
            range: { ...he.range },
            orderIndex: R++
          }), b.add(he.range.startMs), b.add(he.range.endMs));
        }
      else if (K.kind === "audio")
        for (const ce of K.clipOrder) {
          const he = r.clips[ce];
          !he || he.kind !== "audio" || (m.push({ clipId: he.id, trackId: K.id, clip: he, track: K }), b.add(he.range.startMs), b.add(he.range.endMs));
        }
    }
  }
  const S = [];
  for (const w of l.scheduledActionOrder) {
    const K = r.actions[w];
    !K || !K.enabled || S.push(K);
  }
  const C = Object.values(r.rules).filter((w) => !!(w && w.sceneId === i && w.enabled)).sort((w, K) => K.priority !== w.priority ? K.priority - w.priority : w.id.localeCompare(K.id)), D = Array.from(b).filter((w) => w >= 0 && w <= u).sort((w, K) => w - K);
  return {
    id: i,
    durationMs: u,
    visualItems: d,
    audioItems: m,
    interactiveItems: y,
    scheduledActions: S,
    rules: C,
    boundaries: D
  };
}
function w_(r) {
  const i = {};
  for (const l of r.sceneOrder) {
    const u = hf(r, l);
    u && (i[l] = u);
  }
  return {
    projectId: r.id,
    revision: r.revision,
    sceneOrder: [...r.sceneOrder],
    scenes: i
  };
}
function Uh(r, i) {
  return Object.values(r.clips).find((l) => l?.kind === "visual" && l.objectId === i);
}
async function C_(r) {
  return typeof r.arrayBuffer == "function" ? r.arrayBuffer() : new Promise((i, l) => {
    const u = new FileReader();
    u.onload = () => i(u.result), u.onerror = () => l(u.error ?? new Error("Failed to read audio blob")), u.readAsArrayBuffer(r);
  });
}
class R_ {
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
    const i = this.ensureGraph();
    if (!i) return "unavailable";
    if (i.state === "suspended")
      try {
        await i.resume();
      } catch {
      }
    return i.state;
  }
  getContextState() {
    return typeof window > "u" || !("AudioContext" in window) ? "unavailable" : this.ctx ? this.ctx.state : "uninitialized";
  }
  setMasterVolume(i) {
    this.masterVolume = Math.max(0, Math.min(2, i)), this.masterGain && this.ctx && this.masterGain.gain.setValueAtTime(
      this.masterMuted ? 0 : this.masterVolume,
      this.ctx.currentTime
    );
  }
  setMasterMuted(i) {
    this.masterMuted = i, this.masterGain && this.ctx && this.masterGain.gain.setValueAtTime(
      this.masterMuted ? 0 : this.masterVolume,
      this.ctx.currentTime
    );
  }
  measureOutputSignal() {
    if (!this.analyser) return { peak: 0, rms: 0, hasSignal: !1 };
    const i = new Float32Array(this.analyser.fftSize);
    this.analyser.getFloatTimeDomainData(i);
    let l = 0, u = 0;
    for (let m = 0; m < i.length; m++) {
      const y = Math.abs(i[m]);
      y > l && (l = y), u += y * y;
    }
    const d = Math.sqrt(u / Math.max(1, i.length));
    return { peak: l, rms: d, hasSignal: l > 1e-5 };
  }
  async playDiagnosticTone(i = 250, l = 440, u = 0.12) {
    const d = await this.unlock(), m = this.ctx;
    if (!m || !this.masterGain || d !== "running")
      return { state: d, started: !1 };
    const y = m.createOscillator(), b = m.createGain();
    return y.type = "sine", y.frequency.setValueAtTime(l, m.currentTime), b.gain.setValueAtTime(Math.max(0, Math.min(1, u)), m.currentTime), y.connect(b), b.connect(this.masterGain), y.start(m.currentTime), y.stop(m.currentTime + Math.max(0.05, i / 1e3)), y.onended = () => {
      y.disconnect(), b.disconnect();
    }, { state: d, started: !0 };
  }
  async decodeAndVerifyBlob(i, l) {
    const u = this.decodedCache.get(i), d = this.diagnosticsCache.get(i);
    if (u && d)
      return { buffer: u, diagnostics: d };
    const m = this.ensureGraph();
    if (!m)
      throw new Error("Web Audio API is unavailable in this environment");
    if (!l || l.size === 0)
      throw new Error("Audio file is empty (0 bytes)");
    const y = await C_(l), b = await m.decodeAudioData(y);
    if (!b || b.length === 0 || b.duration <= 0)
      throw new Error("Decoded audio buffer is empty");
    let x = 0;
    for (let R = 0; R < b.numberOfChannels; R++) {
      const S = b.getChannelData(R), C = Math.max(1, Math.floor(S.length / 8192));
      for (let D = 0; D < S.length; D += C) {
        const w = Math.abs(S[D]);
        w > x && (x = w);
      }
    }
    const M = {
      durationSec: b.duration,
      sampleRate: b.sampleRate,
      numberOfChannels: b.numberOfChannels,
      length: b.length,
      peakAmplitude: x,
      hasNonSilentSamples: x > 1e-5
    };
    return this.decodedCache.set(i, b), this.diagnosticsCache.set(i, M), { buffer: b, diagnostics: M };
  }
  async playBlob(i, l, u, d = 1, m = 0) {
    const y = typeof d == "number" ? { gainValue: d, offsetSec: m } : d, b = await this.unlock(), x = this.ctx;
    if (!x || !this.masterGain)
      return { ok: !1, error: "Web Audio API is unavailable" };
    if (b === "suspended")
      return { ok: !1, error: "AudioContext is suspended (user interaction required)" };
    this.stopChannel(i);
    let M, R;
    try {
      const w = await this.decodeAndVerifyBlob(l, u);
      M = w.buffer, R = w.diagnostics;
    } catch (w) {
      return { ok: !1, error: w instanceof Error ? w.message : String(w) };
    }
    const S = x.createBufferSource();
    S.buffer = M, S.playbackRate.value = Math.max(0.25, Math.min(4, y.playbackRate ?? 1));
    const C = Math.max(0, Math.min(M.duration - 1e-3, y.offsetSec ?? 0));
    y.loop && (S.loop = !0, y.loopStartSec !== void 0 && (S.loopStart = Math.max(0, y.loopStartSec)), y.loopEndSec !== void 0 && y.loopEndSec > (y.loopStartSec ?? 0) && (S.loopEnd = Math.min(M.duration, y.loopEndSec)));
    const D = x.createGain();
    return D.gain.setValueAtTime(
      Math.max(0, Math.min(2, y.gainValue ?? 1)),
      x.currentTime
    ), S.connect(D), D.connect(this.masterGain), !y.loop && y.durationSec !== void 0 && y.durationSec > 0 ? S.start(0, C, y.durationSec) : S.start(0, C), this.activeSources.set(i, {
      source: S,
      gain: D,
      startedAt: x.currentTime
    }), S.onended = () => {
      this.activeSources.get(i)?.source === S && (S.disconnect(), D.disconnect(), this.activeSources.delete(i));
    }, { ok: !0, diagnostics: R };
  }
  hasChannel(i) {
    return this.activeSources.has(i);
  }
  updateChannelGain(i, l) {
    const u = this.activeSources.get(i);
    !u || !this.ctx || u.gain.gain.setValueAtTime(
      Math.max(0, Math.min(2, l)),
      this.ctx.currentTime
    );
  }
  updateChannelRate(i, l) {
    const u = this.activeSources.get(i);
    u && (u.source.playbackRate.value = Math.max(0.25, Math.min(4, l)));
  }
  stopChannel(i) {
    const l = this.activeSources.get(i);
    if (l) {
      l.source.onended = null;
      try {
        l.source.stop();
      } catch {
      }
      l.source.disconnect(), l.gain.disconnect(), this.activeSources.delete(i);
    }
  }
  stopChannelsByPrefix(i) {
    for (const l of Array.from(this.activeSources.keys()))
      l.startsWith(i) && this.stopChannel(l);
  }
  stopAll() {
    for (const i of Array.from(this.activeSources.keys()))
      this.stopChannel(i);
  }
  dispose() {
    this.stopAll(), this.ctx && (this.ctx.close(), this.ctx = null, this.masterGain = null, this.analyser = null);
  }
}
const mi = new R_(), Bg = kt.createContext(null), Eo = /* @__PURE__ */ new Map(), Lh = /* @__PURE__ */ new Map();
async function N_(r, i) {
  const l = Eo.get(r);
  if (l) return l;
  if (!i) return "./assets/" + encodeURIComponent(r);
  const u = Lh.get(r);
  if (u) return u;
  const d = i.get(r).then((m) => {
    if (!m) return;
    const y = URL.createObjectURL(m);
    return Eo.set(r, y), y;
  }).catch(() => {
  }).finally(() => {
    Lh.delete(r);
  });
  return Lh.set(r, d), d;
}
function D_(r) {
  const i = kt.useContext(Bg), l = r ? Eo.get(r) : void 0, [u, d] = kt.useState(
    () => r && l ? { id: r, url: l } : void 0
  );
  if (kt.useEffect(() => {
    if (!r || !i) return;
    const m = Eo.get(r);
    if (m) {
      d({ id: r, url: m });
      return;
    }
    let y = !1;
    return N_(r, i).then((b) => {
      b && !y && d({ id: r, url: b });
    }), () => {
      y = !0;
    };
  }, [r, i]), !!r)
    return i ? Eo.get(r) ?? (u && u.id === r ? u.url : void 0) : "./assets/" + encodeURIComponent(r);
}
function z_(r, i, l, u) {
  const d = kt.useContext(Bg), m = kt.useRef(/* @__PURE__ */ new Map()), y = kt.useRef(l), b = kt.useRef(i);
  kt.useEffect(() => {
    const x = m.current;
    return () => {
      mi.stopChannelsByPrefix("timeline:"), x.clear();
    };
  }, []), kt.useEffect(() => {
    if (!r || !i || !d) return;
    const x = hf(r, i);
    if (x)
      for (const M of x.audioItems) {
        const R = r.assets[M.clip.assetId];
        R?.kind === "audio" && d.get(R.source.blobId).then((S) => {
          if (S)
            return mi.decodeAndVerifyBlob(R.source.blobId, S);
        }).catch(() => {
        });
      }
  }, [r, i, d]), kt.useEffect(() => {
    const x = m.current, M = b.current !== i;
    if (b.current = i, !u || !r || !i || !d || M) {
      x.size > 0 && (mi.stopChannelsByPrefix("timeline:"), x.clear()), y.current = l;
      return;
    }
    const R = hf(r, i);
    if (!R) {
      mi.stopChannelsByPrefix("timeline:"), x.clear(), y.current = l;
      return;
    }
    const S = l - y.current, C = S < -5 || S > 300;
    y.current = l;
    const D = R.audioItems.some((K) => K.track.audio?.solo), w = /* @__PURE__ */ new Set();
    for (const K of R.audioItems) {
      const ce = r.assets[K.clip.assetId];
      if (!ce || ce.kind !== "audio") continue;
      const { range: he, settings: oe } = K.clip, J = l - he.startMs, we = he.endMs - l, qe = oe.sourceRange.endMs - oe.sourceRange.startMs, ze = J * oe.playbackRate, Ae = K.track.enabled && !K.track.audio?.muted && (!D || !!K.track.audio?.solo);
      if (!(J >= 0 && we > 0 && qe > 0 && (oe.loop || ze < qe) && !oe.muted && Ae)) continue;
      w.add(K.clipId);
      const Ge = \`timeline:\${K.clipId}\`, me = Math.min(
        1,
        oe.fadeInMs > 0 ? Math.max(0, J / oe.fadeInMs) : 1,
        oe.fadeOutMs > 0 ? Math.max(0, we / oe.fadeOutMs) : 1
      ), Qe = Math.max(0, Math.min(2, oe.volume * me)), ct = x.get(K.clipId);
      if (!(!ct || ct.blobId !== ce.source.blobId || ct.loop !== oe.loop || C || !ct.starting && !mi.hasChannel(Ge)) && ct) {
        Math.abs(ct.playbackRate - oe.playbackRate) > 1e-3 && (mi.updateChannelRate(Ge, oe.playbackRate), ct.playbackRate = oe.playbackRate), mi.updateChannelGain(Ge, Qe), ct.lastSceneTimeMs = l;
        continue;
      }
      const xt = oe.sourceRange.startMs + (oe.loop ? ze % qe : ze), Ye = Math.max(0, xt / 1e3), pe = Math.max(
        0.01,
        (oe.sourceRange.endMs - xt) / 1e3 / Math.max(0.25, oe.playbackRate)
      ), Oe = Math.max(0.01, we / 1e3), V = oe.loop ? Oe : Math.min(Oe, pe), Se = {
        clipId: K.clipId,
        blobId: ce.source.blobId,
        playbackRate: oe.playbackRate,
        loop: oe.loop,
        lastSceneTimeMs: l,
        starting: !0
      };
      x.set(K.clipId, Se), d.get(ce.source.blobId).then((Ze) => {
        const Bt = x.get(K.clipId);
        !Ze || !Bt || Bt !== Se || mi.playBlob(Ge, ce.source.blobId, Ze, {
          offsetSec: Ye,
          durationSec: V,
          gainValue: Qe,
          playbackRate: oe.playbackRate,
          loop: oe.loop,
          loopStartSec: oe.sourceRange.startMs / 1e3,
          loopEndSec: oe.sourceRange.endMs / 1e3
        }).finally(() => {
          x.get(K.clipId) === Se && (Se.starting = !1);
        });
      });
    }
    for (const K of Array.from(x.keys()))
      w.has(K) || (mi.stopChannel(\`timeline:\${K}\`), x.delete(K));
  }, [r, i, l, u, d]);
}
const I_ = (r) => r.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), Ug = (...r) => r.filter((i, l, u) => !!i && i.trim() !== "" && u.indexOf(i) === l).join(" ").trim();
var j_ = {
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
const B_ = kt.forwardRef(
  ({
    color: r = "currentColor",
    size: i = 24,
    strokeWidth: l = 2,
    absoluteStrokeWidth: u,
    className: d = "",
    children: m,
    iconNode: y,
    ...b
  }, x) => kt.createElement(
    "svg",
    {
      ref: x,
      ...j_,
      width: i,
      height: i,
      stroke: r,
      strokeWidth: u ? Number(l) * 24 / Number(i) : l,
      className: Ug("lucide", d),
      ...b
    },
    [
      ...y.map(([M, R]) => kt.createElement(M, R)),
      ...Array.isArray(m) ? m : [m]
    ]
  )
);
const Co = (r, i) => {
  const l = kt.forwardRef(
    ({ className: u, ...d }, m) => kt.createElement(B_, {
      ref: m,
      iconNode: i,
      className: Ug(\`lucide-\${I_(r)}\`, u),
      ...d
    })
  );
  return l.displayName = \`\${r}\`, l;
};
const U_ = [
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
], L_ = Co("Bug", U_);
const H_ = [
  ["path", { d: "M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z", key: "131961" }],
  ["path", { d: "M19 10v2a7 7 0 0 1-14 0v-2", key: "1vc78b" }],
  ["line", { x1: "12", x2: "12", y1: "19", y2: "22", key: "x3vr5v" }]
], q_ = Co("Mic", H_);
const Y_ = [
  ["rect", { x: "14", y: "4", width: "4", height: "16", rx: "1", key: "zuxfzm" }],
  ["rect", { x: "6", y: "4", width: "4", height: "16", rx: "1", key: "1okwgv" }]
], V_ = Co("Pause", Y_);
const K_ = [["polygon", { points: "6 3 20 12 6 21 6 3", key: "1oa8hb" }]], G_ = Co("Play", K_);
const X_ = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
], $y = Co("RotateCcw", X_), Z_ = 12, Q_ = 1e3;
function $_(r, i) {
  if (!r)
    return { ok: !1, code: "unavailable", message: \`Activity run not initialized for built-in key \${i}\` };
  switch (i) {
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
function wo(r, i, l) {
  switch (r.kind) {
    case "literal":
      return { ok: !0, value: r.value };
    case "variable": {
      const u = i.variables[r.variableId];
      return u ? { ok: !0, value: l.variables[r.variableId] ?? u.initial } : { ok: !1, code: "missing-reference", message: \`Variable \${r.variableId} missing\` };
    }
    case "list": {
      const u = i.lists[r.listId];
      if (!u) return { ok: !1, code: "missing-reference", message: \`List \${r.listId} missing\` };
      const d = l.lists[r.listId] ?? u.initial;
      return { ok: !0, value: r.read === "length" ? d.length : d };
    }
    case "timer": {
      const u = i.timers[r.timerId];
      if (!u) return { ok: !1, code: "missing-reference", message: \`Timer \${r.timerId} missing\` };
      const d = l.timers[r.timerId] ?? { running: !1, elapsedMs: 0 };
      if (r.read === "running") return { ok: !0, value: d.running };
      if (r.read === "elapsed") return { ok: !0, value: d.elapsedMs };
      const m = u.endMs ?? u.initialMs;
      return { ok: !0, value: Math.max(0, m - d.elapsedMs) };
    }
    case "builtIn":
      return $_(l.activities[r.activityId], r.key);
  }
}
function ru(r, i, l, u = 0) {
  if (u > Z_)
    return { ok: !1, code: "limit-exceeded", message: "Condition nesting exceeds limit" };
  switch (r.kind) {
    case "not": {
      const d = ru(r.child, i, l, u + 1);
      return d.ok ? { ok: !0, value: !d.value } : d;
    }
    case "all": {
      if (r.children.length === 0)
        return { ok: !1, code: "unsupported-operation", message: "Empty ALL condition group" };
      for (const d of r.children) {
        const m = ru(d, i, l, u + 1);
        if (!m.ok) return m;
        if (!m.value) return { ok: !0, value: !1 };
      }
      return { ok: !0, value: !0 };
    }
    case "any": {
      if (r.children.length === 0)
        return { ok: !1, code: "unsupported-operation", message: "Empty ANY condition group" };
      for (const d of r.children) {
        const m = ru(d, i, l, u + 1);
        if (!m.ok) return m;
        if (m.value) return { ok: !0, value: !0 };
      }
      return { ok: !0, value: !1 };
    }
    case "compare": {
      const d = wo(r.left, i, l);
      if (!d.ok) return d;
      const m = wo(r.right, i, l);
      if (!m.ok) return m;
      const y = d.value, b = m.value;
      if (r.op === "contains")
        return Array.isArray(y) ? { ok: !0, value: y.includes(b) } : typeof y == "string" && typeof b == "string" ? { ok: !0, value: y.includes(b) } : { ok: !1, code: "type-mismatch", message: "contains requires list or string" };
      if (typeof y != typeof b)
        return { ok: !1, code: "type-mismatch", message: \`Cannot compare \${typeof y} with \${typeof b}\` };
      switch (r.op) {
        case "eq":
          return { ok: !0, value: y === b };
        case "neq":
          return { ok: !0, value: y !== b };
        case "gt":
          return typeof y == "number" && typeof b == "number" ? { ok: !0, value: y > b } : { ok: !1, code: "type-mismatch", message: "gt requires numbers" };
        case "gte":
          return typeof y == "number" && typeof b == "number" ? { ok: !0, value: y >= b } : { ok: !1, code: "type-mismatch", message: "gte requires numbers" };
        case "lt":
          return typeof y == "number" && typeof b == "number" ? { ok: !0, value: y < b } : { ok: !1, code: "type-mismatch", message: "lt requires numbers" };
        case "lte":
          return typeof y == "number" && typeof b == "number" ? { ok: !0, value: y <= b } : { ok: !1, code: "type-mismatch", message: "lte requires numbers" };
      }
    }
  }
}
function P_(r, i, l) {
  switch (r.type) {
    case "modifyVariable": {
      const u = i.variables[r.variableId];
      if (!u) return { ok: !1, code: "missing-reference", message: \`Variable \${r.variableId} not found\` };
      const d = l.variables[r.variableId] ?? u.initial, m = wo(r.value, i, l);
      if (!m.ok) return m;
      const y = m.value;
      if (r.op === "set") {
        if (typeof y != typeof u.initial)
          return { ok: !1, code: "type-mismatch", message: "Operand type mismatch" };
        let M = y;
        if (u.valueType === "number" && typeof M == "number") {
          if (!Number.isFinite(M)) return { ok: !1, code: "invalid-number", message: "Non-finite number" };
          u.min !== void 0 && (M = Math.max(u.min, M)), u.max !== void 0 && (M = Math.min(u.max, M));
        }
        return l.variables[r.variableId] = M, {
          ok: !0,
          value: {
            changed: d !== M,
            dataId: r.variableId,
            previous: d,
            next: M,
            reason: d === M ? "same-value" : void 0
          }
        };
      }
      if (u.valueType !== "number" || typeof d != "number" || typeof y != "number")
        return { ok: !1, code: "type-mismatch", message: "Arithmetic requires number variable and operand" };
      if (!Number.isFinite(y))
        return { ok: !1, code: "invalid-number", message: "Non-finite operand" };
      let b = d;
      if (r.op === "increase") b = d + y;
      else if (r.op === "decrease") b = d - y;
      else if (r.op === "multiply") b = d * y;
      else if (r.op === "divide") {
        if (y === 0) return { ok: !1, code: "division-by-zero", message: "Cannot divide by zero" };
        b = d / y;
      }
      if (!Number.isFinite(b) || Math.abs(b) > 1e12)
        return { ok: !1, code: "invalid-number", message: "Numeric overflow" };
      let x = b;
      return u.min !== void 0 && (x = Math.max(u.min, x)), u.max !== void 0 && (x = Math.min(u.max, x)), l.variables[r.variableId] = x, {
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
      const u = i.variables[r.variableId];
      if (!u) return { ok: !1, code: "missing-reference", message: "Variable not found" };
      const d = l.variables[r.variableId] ?? u.initial;
      return l.variables[r.variableId] = u.initial, {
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
      const u = i.variables[r.variableId];
      if (!u || u.valueType !== "boolean")
        return { ok: !1, code: "type-mismatch", message: "Toggle requires boolean variable" };
      const d = !!(l.variables[r.variableId] ?? u.initial), m = !d;
      return l.variables[r.variableId] = m, { ok: !0, value: { changed: !0, dataId: r.variableId, previous: d, next: m } };
    }
    case "modifyList": {
      const u = i.lists[r.listId];
      if (!u) return { ok: !1, code: "missing-reference", message: "List not found" };
      const d = [...l.lists[r.listId] ?? u.initial], m = [...d];
      if (r.op === "removeAt")
        return r.index < 0 || r.index >= d.length ? { ok: !1, code: "invalid-index", message: "List index out of bounds" } : (d.splice(r.index, 1), l.lists[r.listId] = d, { ok: !0, value: { changed: !0, dataId: r.listId, previous: m, next: d } });
      const y = wo(r.value, i, l);
      if (!y.ok) return y;
      const b = y.value;
      if (r.op === "append") {
        if (!u.allowDuplicates && d.includes(b))
          return { ok: !0, value: { changed: !1, dataId: r.listId, previous: m, next: d, reason: "duplicate-item" } };
        if (d.length >= Q_)
          return { ok: !1, code: "limit-exceeded", message: "List item limit reached" };
        d.push(b);
      } else if (r.op === "removeValue") {
        const x = d.indexOf(b);
        if (x === -1)
          return { ok: !0, value: { changed: !1, dataId: r.listId, previous: m, next: d, reason: "missing-item" } };
        d.splice(x, 1);
      } else if (r.op === "insert") {
        if (r.index < 0 || r.index > d.length)
          return { ok: !1, code: "invalid-index", message: "Insert index out of bounds" };
        if (!u.allowDuplicates && d.includes(b))
          return { ok: !0, value: { changed: !1, dataId: r.listId, previous: m, next: d, reason: "duplicate-item" } };
        d.splice(r.index, 0, b);
      } else if (r.op === "replace") {
        if (r.index < 0 || r.index >= d.length)
          return { ok: !1, code: "invalid-index", message: "Replace index out of bounds" };
        d[r.index] = b;
      }
      return l.lists[r.listId] = d, { ok: !0, value: { changed: !0, dataId: r.listId, previous: m, next: d } };
    }
    case "clearList": {
      const u = i.lists[r.listId];
      if (!u) return { ok: !1, code: "missing-reference", message: "List not found" };
      const d = l.lists[r.listId] ?? u.initial;
      return l.lists[r.listId] = [], { ok: !0, value: { changed: d.length > 0, dataId: r.listId, previous: d, next: [] } };
    }
    case "resetList": {
      const u = i.lists[r.listId];
      if (!u) return { ok: !1, code: "missing-reference", message: "List not found" };
      const d = l.lists[r.listId] ?? u.initial;
      return l.lists[r.listId] = [...u.initial], { ok: !0, value: { changed: !0, dataId: r.listId, previous: d, next: [...u.initial] } };
    }
    case "timerControl": {
      if (!i.timers[r.timerId]) return { ok: !1, code: "missing-reference", message: "Timer not found" };
      const d = l.timers[r.timerId] ?? { running: !1, elapsedMs: 0 }, m = { ...d };
      return r.op === "start" || r.op === "resume" ? d.running = !0 : r.op === "pause" || r.op === "stop" ? d.running = !1 : r.op === "reset" && (d.running = !1, d.elapsedMs = 0), l.timers[r.timerId] = d, { ok: !0, value: { changed: !0, dataId: r.timerId, previous: m, next: { ...d } } };
    }
  }
}
function F_(r, i = "", l = "") {
  return r === void 0 ? \`\${i}—\${l}\` : Array.isArray(r) ? \`\${i}\${r.join(", ")}\${l}\` : \`\${i}\${String(r)}\${l}\`;
}
function Ja(r) {
  if (typeof crypto < "u" && typeof crypto.randomUUID == "function")
    return \`\${r}_\${crypto.randomUUID().replace(/-/g, "").slice(0, 12)}\`;
  const i = Math.random().toString(36).slice(2, 10), l = Date.now().toString(36);
  return \`\${r}_\${l}\${i}\`;
}
function tr(r, i, l) {
  return Math.max(i, Math.min(l, r));
}
function Re(r, i, l) {
  return r + (i - r) * l;
}
function rm(r) {
  let i = r + 1831565813 | 0;
  return i = Math.imul(i ^ i >>> 15, i | 1), i ^= i + Math.imul(i ^ i >>> 7, i | 61), ((i ^ i >>> 14) >>> 0) / 4294967296;
}
function Mt(r, i) {
  const l = tr(i, 0, 1);
  if (r.length === 0) return 0;
  if (l <= r[0][0]) return r[0][1];
  for (let u = 1; u < r.length; u++) {
    const [d, m] = r[u - 1], [y, b] = r[u];
    if (l <= y) {
      const x = (l - d) / Math.max(1e-4, y - d), M = x * x * (3 - 2 * x);
      return Re(m, b, M);
    }
  }
  return r[r.length - 1][1];
}
function J_(r, i) {
  if (!r) return [];
  const l = r.split(\`
\`), u = [];
  for (let d = 0; d < l.length; d++) {
    const m = l[d] ?? "";
    if (i === "line") {
      u.push({ text: m || " ", lineIndex: d });
      continue;
    }
    if (typeof Intl < "u" && "Segmenter" in Intl) {
      const y = new Intl.Segmenter(void 0, {
        granularity: i === "word" ? "word" : "grapheme"
      });
      for (const b of y.segment(m))
        u.push({ text: b.segment, lineIndex: d });
    } else if (i === "word")
      for (const y of m.split(/(\\s+)/))
        y && u.push({ text: y, lineIndex: d });
    else
      for (const y of Array.from(m))
        u.push({ text: y, lineIndex: d });
  }
  return u;
}
function W_(r, i, l) {
  const u = Array.from({ length: r }, (d, m) => m);
  if (i === "reverse") return u.reverse();
  if (i === "random")
    for (let d = u.length - 1; d > 0; d--) {
      const m = Math.floor(rm(l + d * 31) * (d + 1)), y = u[d];
      u[d] = u[m], u[m] = y;
    }
  return u;
}
function e1(r, i, l, u, d) {
  switch (u.channel) {
    case "position": {
      const m = u.distance;
      if (u.mode === "custom")
        (u.axis === "x" || u.axis === "both") && (r.transform.position.x = Re(u.startX, u.endX, d)), (u.axis === "y" || u.axis === "both") && (r.transform.position.y = Re(u.startY, u.endY, d));
      else {
        const y = u.direction === "left" ? -m : u.direction === "right" ? m : 0, b = u.direction === "top" ? -m : u.direction === "bottom" ? m : 0, x = u.mode === "in" ? 1 - d : d;
        r.offsetX += y * x, r.offsetY += b * x;
      }
      break;
    }
    case "scale": {
      if (u.mode === "custom") {
        const m = Re(u.startX / 100, u.endX / 100, d), y = Re(u.startY / 100, u.endY / 100, d), b = i.scale?.x ?? 1, x = i.scale?.y ?? 1;
        r.transform.scale = {
          x: u.axis === "y" ? b : m,
          y: u.axis === "x" ? x : y
        };
      } else {
        const m = u.amountPct / 100, y = u.mode === "in" ? Re(m, 1, d) : Re(1, m, d);
        r.squashX *= y, r.squashY *= y;
      }
      break;
    }
    case "rotation": {
      if (u.mode === "custom")
        r.transform.rotationDeg = Re(u.startDeg, u.endDeg, d);
      else {
        const m = u.direction === "ccw" ? -1 : 1, y = u.mode === "in" ? Re(-m * u.amountDeg, 0, d) : Re(0, m * u.amountDeg, d);
        r.offsetRotationDeg += y;
      }
      break;
    }
    case "size": {
      if (u.mode === "custom")
        r.transform.size = {
          width: u.axis === "y" ? i.size.width : Math.max(16, Re(u.startW, u.endW, d)),
          height: u.axis === "x" ? i.size.height : Math.max(16, Re(u.startH, u.endH, d))
        };
      else {
        const m = Math.max(0, u.amountPx), y = Math.max(16, i.size.width - m), b = Math.max(16, i.size.height - m);
        r.transform.size = {
          width: u.mode === "in" ? Re(y, i.size.width, d) : Re(i.size.width, y, d),
          height: u.mode === "in" ? Re(b, i.size.height, d) : Re(i.size.height, b, d)
        };
      }
      break;
    }
    case "opacity": {
      if (u.mode === "custom")
        r.opacity = tr(Re(u.startPct / 100, u.endPct / 100, d), 0, 1);
      else {
        const m = tr(u.amountPct / 100, 0, 1), y = u.mode === "in" ? Re(m, 1, d) : Re(1, m, d);
        r.opacity = tr(l * y, 0, 1);
      }
      break;
    }
  }
}
function t1(r, i, l) {
  const u = i.distance ?? 200, d = i.amount ?? 1, m = i.presetId.split(".").pop() ?? "";
  if (i.category === "enter") {
    switch (m) {
      case "burst":
        r.squashX *= Mt([[0, 0.35], [0.65, 1.15 * d], [1, 1]], l), r.squashY *= Mt([[0, 0.35], [0.65, 1.15 * d], [1, 1]], l), r.opacity *= Mt([[0, 0], [0.4, 1], [1, 1]], l);
        break;
      case "ignite":
        r.squashX *= Mt([[0, 0.85], [0.5, 1.08 * d], [1, 1]], l), r.squashY *= Mt([[0, 0.85], [0.5, 1.08 * d], [1, 1]], l), r.offsetRotationDeg += Math.sin(l * Math.PI * 3) * (1 - l) * 6 * d, r.opacity *= Mt([[0, 0], [0.45, 0.65], [1, 1]], l);
        break;
      case "sweep":
        r.offsetX += Re(-u, 0, l), r.opacity *= l;
        break;
      case "slam":
        r.offsetY += Mt([[0, -u], [0.7, 0], [1, 0]], l), r.squashY *= Mt([[0, 1], [0.7, 0.85], [1, 1]], l), r.squashX *= Mt([[0, 1], [0.7, 1.1], [1, 1]], l);
        break;
      case "descend":
        r.offsetY += Re(-u, 0, l), r.opacity *= l;
        break;
      case "magnify":
        r.squashX *= Re(1.5 * d, 1, l), r.squashY *= Re(1.5 * d, 1, l), r.opacity *= l;
        break;
      case "glide":
        r.offsetX += Re(-u, 0, l), r.opacity *= l;
        break;
      case "drop":
        r.offsetY += Mt([[0, -u], [0.6, 0], [0.8, -0.12 * u], [1, 0]], l);
        break;
      case "reveal":
        r.squashX *= Re(0.95, 1, l), r.squashY *= Re(0.95, 1, l), r.opacity *= l;
        break;
      case "rise":
        r.offsetY += Re(u, 0, l), r.opacity *= l;
        break;
      case "tip":
        r.offsetRotationDeg += Re(-25 * d, 0, l), r.opacity *= l;
        break;
      case "feather":
        r.offsetX += Mt([[0, -0.2 * u], [0.5, 0.1 * u], [1, 0]], l), r.offsetY += Mt([[0, -0.5 * u], [0.5, -0.2 * u], [1, 0]], l), r.offsetRotationDeg += Mt([[0, -8], [0.5, 4], [1, 0]], l), r.opacity *= l;
        break;
    }
    return;
  }
  if (i.category === "cycle") {
    const y = Math.max(1, Math.round(i.repeatCount ?? 1)), b = l * y % 1 === 0 && l > 0 ? l >= 1 ? 1 : 0 : l * y % 1;
    switch (m) {
      case "crank":
        r.offsetRotationDeg += Mt([[0, 0], [0.35, 20 * d], [0.7, -10 * d], [1, 0]], b);
        break;
      case "press":
        r.squashX *= Mt([[0, 1], [0.5, 0.9], [1, 1]], b), r.squashY *= Mt([[0, 1], [0.5, 0.85], [1, 1]], b);
        break;
      case "pop":
        r.squashX *= Mt([[0, 1], [0.4, 1.2 * d], [0.75, 0.96], [1, 1]], b), r.squashY *= Mt([[0, 1], [0.4, 1.2 * d], [0.75, 0.96], [1, 1]], b);
        break;
      case "scoot":
        r.offsetX += Mt([[0, 0], [0.5, 0.25 * u], [1, 0]], b);
        break;
      case "spin":
        r.offsetRotationDeg += 360 * y * l;
        break;
      case "flip":
        r.squashX *= Mt([[0, 1], [0.5, -1], [1, 1]], b);
        break;
      case "tick":
        r.offsetRotationDeg += Mt([[0, 0], [0.25, 12 * d], [0.5, 0], [0.75, -12 * d], [1, 0]], b);
        break;
      case "creep":
        r.offsetX += Mt([[0, 0], [0.4, 0.15 * u], [0.7, 0.2 * u], [1, 0]], b);
        break;
      case "float":
        r.offsetY += Mt([[0, 0], [0.5, -0.25 * u], [1, 0]], b);
        break;
      case "orbit": {
        const x = 0.25 * u, M = b * Math.PI * 2;
        r.offsetX += Math.sin(M) * x, r.offsetY += (1 - Math.cos(M)) * x;
        break;
      }
      case "breathe": {
        const x = Mt([[0, 1], [0.5, 1.06 * d], [1, 1]], b);
        r.squashX *= x, r.squashY *= x, r.opacity *= Mt([[0, 1], [0.5, 0.85], [1, 1]], b);
        break;
      }
      case "pulse": {
        const x = Mt([[0, 1], [0.5, 1.12 * d], [1, 1]], b);
        r.squashX *= x, r.squashY *= x;
        break;
      }
    }
    return;
  }
  if (i.category === "exit")
    switch (m) {
      case "launch":
        r.offsetY += Re(0, -u, l), r.squashX *= Re(1, 0.8, l), r.squashY *= Re(1, 0.8, l), r.opacity *= 1 - l;
        break;
      case "vanish":
        r.opacity *= 1 - l;
        break;
      case "flick":
        r.offsetRotationDeg += Mt([[0, 0], [0.35, -12], [1, 35]], l), r.offsetX += Re(0, 0.5 * u, l), r.offsetY += Re(0, -0.2 * u, l), r.opacity *= 1 - l;
        break;
      case "swipe":
        r.offsetX += Re(0, u, l), r.opacity *= 1 - l;
        break;
      case "poof":
        r.squashX *= Re(1, 1.3 * d, l), r.squashY *= Re(1, 1.3 * d, l), r.opacity *= 1 - l;
        break;
      case "deflate":
        r.squashX *= Re(1, 0.35, l), r.squashY *= Re(1, 0.15, l), r.opacity *= 1 - l;
        break;
      case "fling":
        r.offsetX += Re(0, u, l), r.offsetY += Re(0, -0.5 * u, l), r.offsetRotationDeg += Re(0, 90, l), r.opacity *= 1 - l;
        break;
      case "splat":
        r.squashX *= Re(1, 1.25, l), r.squashY *= Re(1, 0.15, l), r.opacity *= 1 - l;
        break;
      case "evaporate":
        r.offsetY += Re(0, -0.3 * u, l), r.squashX *= Re(1, 1.12, l), r.squashY *= Re(1, 1.12, l), r.opacity *= 1 - l;
        break;
      case "recede":
        r.squashX *= Re(1, 0.4, l), r.squashY *= Re(1, 0.4, l), r.opacity *= 1 - l;
        break;
      case "sink":
        r.offsetY += Re(0, u, l), r.opacity *= 1 - l;
        break;
      case "tumble":
        r.offsetX += Re(0, 0.5 * u, l), r.offsetY += Re(0, 0.5 * u, l), r.offsetRotationDeg += Re(0, 180, l), r.opacity *= 1 - l;
        break;
    }
}
function n1(r, i, l, u) {
  const d = l.animateBy ?? "character", m = l.order ?? (l.category === "text-exit" ? "reverse" : "forward"), y = tr(l.stagger ?? 0.55, 0, 0.85), b = l.amount ?? 1, x = l.presetId.split(".").pop() ?? "", M = l.category === "text-exit", R = J_(r, d);
  if (R.length === 0) return [];
  const S = W_(R.length, m, l.seed), C = Math.max(1, R.length - 1), D = Math.max(10, i);
  return R.map((w, K) => {
    const ce = S[K], he = R.length === 1 ? 0 : ce / C * y, oe = tr((u - he) / Math.max(0.01, 1 - y), 0, 1), J = M ? 1 - oe : oe, we = rm(l.seed + K * 97);
    let qe = 0, ze = 0, Ae = 0, _e = 1, Ge = J;
    switch (x) {
      case "typewriter":
      case "scritto":
        Ge = J >= 0.5 ? 1 : 0;
        break;
      case "magnify":
        _e = Re(1.6 * b, 1, J);
        break;
      case "rise":
        ze = Re(0.7 * D * b, 0, J);
        break;
      case "glitch-rise":
        ze = Re(0.7 * D * b, 0, J), qe = J < 0.85 ? (we - 0.5) * 0.4 * D * (1 - J) : 0, Ge = J < 0.3 && we > 0.5 ? 0.2 : J;
        break;
      case "arc":
        qe = Math.sin(J * Math.PI) * 0.5 * D * (1 - J), ze = Re(0.8 * D, 0, J), Ae = Re(-18, 0, J);
        break;
      case "cartoon":
        _e = Mt([[0, 0.4], [0.65, 1.2], [1, 1]], J), Ae = Re(-12, 0, J), Ge = tr(J * 2, 0, 1);
        break;
      case "error":
        qe = Math.sin(J * Math.PI * 4) * 0.25 * D * (1 - J), Ge = J;
        break;
      case "focus":
      case "soft-focus":
      case "random-focus":
        _e = Re(0.9, 1, J);
        break;
      case "slide":
        qe = Re(-0.8 * D * b, 0, J);
        break;
      case "twist":
        Ae = Re(-65 * b, 0, J), _e = Re(0.7, 1, J);
        break;
      case "spring":
        ze = Mt([[0, 0.9 * D], [0.6, -0.15 * D], [0.85, 0.05 * D], [1, 0]], J);
        break;
      case "domino":
        Ae = Re(-80 * b, 0, J);
        break;
      case "domino-glide":
        Ae = Re(-80 * b, 0, J), qe = Re(-0.4 * D, 0, J);
        break;
      case "swoop":
        qe = Re(-1.2 * D, 0, J), ze = Math.sin(J * Math.PI) * -0.5 * D;
        break;
      case "glitch":
        qe = J < 0.9 ? (we - 0.5) * 0.5 * D * (1 - J) : 0, ze = J < 0.9 ? (rm(l.seed + K * 53) - 0.5) * 0.3 * D * (1 - J) : 0;
        break;
      case "rain":
      case "random-rain":
        ze = Re(-1.5 * D * b, 0, J);
        break;
      case "word-spin":
      case "spin":
        Ae = Re(x === "word-spin" ? 180 : 360, 0, J);
        break;
      case "pivot":
        Ae = Re(-45, 0, J);
        break;
      case "popcorn":
        _e = Mt([[0, 0.2], [0.65, 1.3], [1, 1]], J);
        break;
      case "vortex":
        qe = Math.cos(J * Math.PI * 2) * 0.8 * D * (1 - J), ze = Math.sin(J * Math.PI * 2) * 0.8 * D * (1 - J), Ae = Re(240, 0, J);
        break;
      case "moonwalk":
        qe = Mt([[0, 0.8 * D], [0.7, -0.15 * D], [1, 0]], J);
        break;
      case "evaporate":
        ze = Re(0.5 * D, 0, J), _e = Re(1.15, 1, J);
        break;
      case "snap-zoom":
        _e = Mt([[0, 2], [0.7, 0.9], [1, 1]], J);
        break;
      case "typequake":
        ze = Math.sin(J * Math.PI * 3) * 0.25 * D * (1 - J), Ae = Math.cos(J * Math.PI * 3) * 10 * (1 - J);
        break;
      case "grand-finale":
        _e = Mt([[0, 0.3], [0.6, 1.25], [1, 1]], J), Ae = Re((we - 0.5) * 40, 0, J);
        break;
      case "spotlight":
        _e = Mt([[0, 0.85], [0.5, 1.15], [1, 1]], J);
        break;
      case "pulse-train":
        _e = Mt([[0, 1], [0.5, 1.25], [1, 1]], J), Ge = 1;
        break;
      case "aftershock":
        qe = Math.sin(J * Math.PI * 4) * 0.3 * D * (1 - J), ze = Math.cos(J * Math.PI * 3) * 0.2 * D * (1 - J);
        break;
      case "scootch":
        qe = Mt([[0, -0.6 * D], [0.5, -0.2 * D], [1, 0]], J);
        break;
      case "fall":
        ze = Mt([[0, -1 * D], [0.75, 0.1 * D], [1, 0]], J);
        break;
    }
    return {
      text: w.text,
      lineIndex: w.lineIndex,
      offsetX: qe,
      offsetY: ze,
      rotationDeg: Ae,
      scale: _e,
      opacity: tr(Ge, 0, 1)
    };
  });
}
function a1(r, i, l, u, d, m, y, b, x = 24) {
  const M = u.kind === "preset" && u.category === "cycle" ? tr(d, 0, 1) : y(m, tr(d, 0, 1));
  if (u.kind === "basic") {
    e1(r, i, l, u, M);
    return;
  }
  if (u.category === "text-enter" || u.category === "text-exit") {
    b !== void 0 && (r.textUnits = n1(b, x, u, M));
    return;
  }
  t1(r, u, M);
}
const i1 = [
  { id: "easeIn", label: "Ease in", x1: 0.42, y1: 0, x2: 1, y2: 1 },
  { id: "easeOut", label: "Ease out", x1: 0, y1: 0, x2: 0.58, y2: 1 },
  { id: "easeInOut", label: "Ease in and out", x1: 0.42, y1: 0, x2: 0.58, y2: 1 },
  { id: "easeInBack", label: "Ease in back", x1: 0.36, y1: 0, x2: 0.66, y2: -0.56 },
  { id: "easeOutBack", label: "Ease out back", x1: 0.34, y1: 1.56, x2: 0.64, y2: 1 },
  { id: "easeInOutBack", label: "Ease in and out back", x1: 0.68, y1: -0.6, x2: 0.32, y2: 1.6 }
];
function Lg(r) {
  if (!r) return { kind: "linear" };
  if (typeof r != "string") return r;
  if (r === "hold") return { kind: "hold" };
  if (r === "linear") return { kind: "linear" };
  const i = i1.find((l) => l.id === r);
  return i ? {
    kind: "bezier",
    x1: i.x1,
    y1: i.y1,
    x2: i.x2,
    y2: i.y2,
    presetId: i.id
  } : { kind: "linear" };
}
function r1(r, i, l, u, d) {
  const m = Math.max(0, Math.min(1, d));
  if (m === 0) return 0;
  if (m === 1) return 1;
  if (r === i && l === u) return m;
  const y = Math.max(0, Math.min(1, r)), b = Math.max(0, Math.min(1, l)), x = (w) => {
    const K = 1 - w;
    return 3 * K * K * w * y + 3 * K * w * w * b + w * w * w;
  }, M = (w) => {
    const K = 1 - w;
    return 3 * K * K * y + 6 * K * w * (b - y) + 3 * w * w * (1 - b);
  }, R = (w) => {
    const K = 1 - w;
    return 3 * K * K * w * i + 3 * K * w * w * u + w * w * w;
  };
  let S = m, C = 0, D = 1;
  for (let w = 0; w < 8; w++) {
    const ce = x(S) - m;
    if (Math.abs(ce) < 1e-6) return R(S);
    ce < 0 ? C = S : D = S;
    const he = M(S);
    if (Math.abs(he) > 1e-5) {
      const oe = S - ce / he;
      if (oe > C && oe < D) {
        S = oe;
        continue;
      }
    }
    S = 0.5 * (C + D);
  }
  for (let w = 0; w < 16; w++) {
    const ce = x(S) - m;
    if (Math.abs(ce) < 1e-6) break;
    ce < 0 ? C = S : D = S, S = 0.5 * (C + D);
  }
  return R(S);
}
function Py(r, i, l, u, d) {
  const m = Math.max(0.1, r), y = Math.max(1, i), b = Math.max(0, l), x = Number.isFinite(u) ? u : 0, M = Math.max(0, d);
  if (M === 0) return 0;
  const R = Math.sqrt(y / m), S = b / (2 * Math.sqrt(y * m)), C = -1;
  let D = 0;
  if (S < 1 - 1e-4) {
    const w = R * Math.sqrt(1 - S * S), K = C, ce = (x + S * R * C) / w;
    D = Math.exp(-S * R * M) * (K * Math.cos(w * M) + ce * Math.sin(w * M));
  } else if (Math.abs(S - 1) <= 1e-4) {
    const w = C, K = x + R * C;
    D = Math.exp(-R * M) * (w + K * M);
  } else {
    const w = Math.sqrt(S * S - 1), K = -R * (S - w), ce = -R * (S + w), he = (x - K * C) / (ce - K);
    D = (C - he) * Math.exp(K * M) + he * Math.exp(ce * M);
  }
  return 1 + D;
}
function l1(r, i, l) {
  const u = Math.max(0, Math.min(1, i));
  if (u <= 0) return 0;
  if (u >= 1) return 1;
  const d = Math.max(1e-3, l), m = Py(r.mass, r.stiffness, r.damping, r.initialVelocity, u * d), y = Py(r.mass, r.stiffness, r.damping, r.initialVelocity, d), b = 3 * u * u - 2 * u * u * u, x = m + (1 - y) * b;
  return Number.isFinite(x) ? x : u;
}
function s1(r, i, l = 1) {
  const u = Math.max(0, Math.min(1, i)), d = Lg(r);
  switch (d.kind) {
    case "hold":
      return u >= 1 ? 1 : 0;
    case "linear":
      return u;
    case "bezier":
      return r1(d.x1, d.y1, d.x2, d.y2, u);
    case "spring":
      return l1(d, u, l);
  }
}
const u1 = {
  slow: 4,
  normal: 8,
  fast: 12
};
function lm(r, i) {
  const l = r.frames?.length ? r.frames : r.sequence.map((x, M) => ({ id: \`\${M}\`, poseId: x, weight: 1 }));
  if (l.length === 0) return;
  const u = l.reduce((x, M) => x + Math.max(0.1, M.weight), 0), d = u1[r.speed] ?? 8, m = Math.max(200, l.length * 1e3 / d), y = Math.max(0, i) % m / m * u;
  let b = 0;
  for (const x of l)
    if (b += Math.max(0.1, x.weight), y < b) return x.poseId;
  return l[l.length - 1].poseId;
}
const o1 = {
  slow: 1,
  normal: 2,
  fast: 3
}, c1 = {
  slow: 3,
  normal: 6,
  fast: 9
};
function ss(r, i, l) {
  return s1(r, i, l);
}
function zn(r, i, l) {
  return r + (i - r) * l;
}
function po(r, i) {
  const l = r.filter((d) => typeof d.value == "number" && Number.isFinite(d.value)).sort((d, m) => d.timeMs - m.timeMs), u = l[0];
  if (!(!u || i < u.timeMs)) {
    if (i === u.timeMs) return Number(u.value);
    for (let d = 1; d < l.length; d++) {
      const m = l[d - 1], y = l[d];
      if (i <= y.timeMs) {
        const b = Math.max(1e-3, (y.timeMs - m.timeMs) / 1e3), x = ss(
          m.easingToNext,
          (i - m.timeMs) / Math.max(1, y.timeMs - m.timeMs),
          b
        );
        return zn(Number(m.value), Number(y.value), x);
      }
    }
    return Number(l[l.length - 1].value);
  }
}
function Fy(r, i) {
  const l = r.filter((d) => typeof d.value == "string" && d.value.startsWith("{")).sort((d, m) => d.timeMs - m.timeMs), u = l[0];
  if (!(!u || i < u.timeMs))
    try {
      if (i === u.timeMs) return JSON.parse(String(u.value));
      for (let d = 1; d < l.length; d++) {
        const m = l[d - 1], y = l[d];
        if (i <= y.timeMs) {
          if (Lg(m.easingToNext).kind === "hold")
            return i >= y.timeMs ? JSON.parse(String(y.value)) : JSON.parse(String(m.value));
          const b = Math.max(1e-3, (y.timeMs - m.timeMs) / 1e3), x = ss(
            m.easingToNext,
            (i - m.timeMs) / Math.max(1, y.timeMs - m.timeMs),
            b
          ), M = JSON.parse(String(m.value)), R = JSON.parse(String(y.value));
          if (m.spatial?.outgoingSegmentMode === "cubic") {
            const S = m.spatial.outgoing ?? { x: 0, y: 0 }, C = y.spatial?.incoming ?? { x: 0, y: 0 }, D = { x: M.x + S.x, y: M.y + S.y }, w = { x: R.x + C.x, y: R.y + C.y }, K = 1 - x;
            return {
              x: K ** 3 * M.x + 3 * K ** 2 * x * D.x + 3 * K * x ** 2 * w.x + x ** 3 * R.x,
              y: K ** 3 * M.y + 3 * K ** 2 * x * D.y + 3 * K * x ** 2 * w.y + x ** 3 * R.y
            };
          }
          return { x: zn(M.x, R.x, x), y: zn(M.y, R.y, x) };
        }
      }
      return JSON.parse(String(l[l.length - 1].value));
    } catch {
      return;
    }
}
function f1(r, i, l) {
  return !/^#[0-9a-f]{6}$/i.test(r) || !/^#[0-9a-f]{6}$/i.test(i) ? l >= 1 ? i : r : "#" + [1, 3, 5].map(
    (u) => Math.round(zn(parseInt(r.slice(u, u + 2), 16), parseInt(i.slice(u, u + 2), 16), l)).toString(16).padStart(2, "0")
  ).join("").toUpperCase();
}
function Jy(r, i) {
  const l = r.filter((d) => typeof d.value == "string" && d.value.startsWith("{")).sort((d, m) => d.timeMs - m.timeMs), u = l[0];
  if (!(!u || i < u.timeMs))
    try {
      if (i === u.timeMs)
        return JSON.parse(String(u.value));
      for (let d = 1; d < l.length; d++) {
        const m = l[d - 1], y = l[d];
        if (i <= y.timeMs) {
          const b = Math.max(1e-3, (y.timeMs - m.timeMs) / 1e3), x = ss(
            m.easingToNext,
            (i - m.timeMs) / Math.max(1, y.timeMs - m.timeMs),
            b
          ), M = JSON.parse(String(m.value)), R = JSON.parse(String(y.value));
          return {
            color: f1(M.color, R.color, x),
            opacity: Math.max(0, Math.min(1, zn(M.opacity, R.opacity, x))),
            width: M.width !== void 0 && R.width !== void 0 ? Math.max(0, zn(M.width, R.width, x)) : M.width ?? R.width
          };
        }
      }
      return JSON.parse(String(l[l.length - 1].value));
    } catch {
      return;
    }
}
function d1(r, i) {
  const l = r.filter((d) => typeof d.value == "number" && Number.isFinite(d.value)).sort((d, m) => d.timeMs - m.timeMs), u = l[0];
  if (u) {
    if (i <= u.timeMs) return Number(u.value);
    for (let d = 1; d < l.length; d++) {
      const m = l[d], y = l[d - 1];
      if (i <= m.timeMs) return zn(Number(y.value), Number(m.value), ss(y.easingToNext, (i - y.timeMs) / Math.max(1, m.timeMs - y.timeMs), Math.max(1e-3, (m.timeMs - y.timeMs) / 1e3)));
    }
    return Number(l[l.length - 1].value);
  }
}
function sm(r, i, l) {
  if (typeof r == "number" && typeof i == "number")
    return Number.isFinite(r) && Number.isFinite(i) ? zn(r, i, l) : l >= 1 ? i : r;
  if (Array.isArray(r) && Array.isArray(i))
    return r.map(
      (u, d) => d < i.length ? sm(u, i[d], l) : u
    );
  if (r && i && typeof r == "object" && typeof i == "object") {
    const u = {}, d = r, m = i;
    for (const y of Object.keys(d))
      u[y] = y in m ? sm(d[y], m[y], l) : d[y];
    return u;
  }
  return l >= 1 ? i : r;
}
function h1(r, i) {
  const l = r.filter((d) => typeof d.value == "string" && d.value.startsWith("{")).sort((d, m) => d.timeMs - m.timeMs), u = l[0];
  if (u)
    try {
      if (i <= u.timeMs) return JSON.parse(String(u.value));
      for (let d = 1; d < l.length; d++) {
        const m = l[d - 1], y = l[d];
        if (i <= y.timeMs) {
          const b = Math.max(1e-3, (y.timeMs - m.timeMs) / 1e3), x = ss(
            m.easingToNext,
            (i - m.timeMs) / Math.max(1, y.timeMs - m.timeMs),
            b
          ), M = JSON.parse(String(m.value)), R = JSON.parse(String(y.value));
          return sm(M, R, x);
        }
      }
      return JSON.parse(String(l[l.length - 1].value));
    } catch {
      return;
    }
}
function m1(r, i) {
  const l = r.filter((d) => typeof d.value == "string" && d.value.length > 0).sort((d, m) => d.timeMs - m.timeMs);
  let u;
  for (const d of l)
    if (d.timeMs <= i) u = String(d.value);
    else break;
  return u;
}
function p1(r, i) {
  const l = [];
  for (const D of r)
    if (D.command.kind === "M" || D.command.kind === "L")
      l.push(D.command.to);
    else if (D.command.kind === "Q") {
      const w = l[l.length - 1] ?? { x: 0, y: 0 }, K = D.command.control, ce = D.command.to;
      for (let he = 1; he <= 8; he++) {
        const oe = he / 8, J = 1 - oe;
        l.push({
          x: J * J * w.x + 2 * J * oe * K.x + oe * oe * ce.x,
          y: J * J * w.y + 2 * J * oe * K.y + oe * oe * ce.y
        });
      }
    } else if (D.command.kind === "C") {
      const w = l[l.length - 1] ?? { x: 0, y: 0 }, { control1: K, control2: ce, to: he } = D.command;
      for (let oe = 1; oe <= 12; oe++) {
        const J = oe / 12, we = 1 - J;
        l.push({
          x: we ** 3 * w.x + 3 * we ** 2 * J * K.x + 3 * we * J ** 2 * ce.x + J ** 3 * he.x,
          y: we ** 3 * w.y + 3 * we ** 2 * J * K.y + 3 * we * J ** 2 * ce.y + J ** 3 * he.y
        });
      }
    }
  if (l.length === 0) return { point: { x: 0, y: 0 }, angleDeg: 0 };
  if (l.length === 1) return { point: l[0], angleDeg: 0 };
  const u = [0];
  let d = 0;
  for (let D = 1; D < l.length; D++)
    d += Math.hypot(l[D].x - l[D - 1].x, l[D].y - l[D - 1].y), u.push(d);
  if (d <= 0) return { point: l[0], angleDeg: 0 };
  const m = Math.max(0, Math.min(1, i)) * d;
  let y = 0;
  for (let D = 1; D < u.length; D++)
    if (u[D] >= m) {
      y = D - 1;
      break;
    }
  const b = l[y], x = l[Math.min(l.length - 1, y + 1)], M = u[y], R = Math.max(1e-4, u[Math.min(u.length - 1, y + 1)] - M), S = (m - M) / R, C = Math.atan2(x.y - b.y, x.x - b.x) * 180 / Math.PI;
  return {
    point: { x: zn(b.x, x.x, S), y: zn(b.y, x.y, S) },
    angleDeg: C
  };
}
function v1(r, i) {
  if (i >= 1) return r;
  if (i <= 0) return "";
  if (typeof Intl < "u" && "Segmenter" in Intl) {
    const u = new Intl.Segmenter(void 0, { granularity: "grapheme" }), d = Array.from(u.segment(r), (y) => y.segment), m = Math.floor(d.length * i);
    return d.slice(0, m).join("");
  }
  const l = Array.from(r);
  return l.slice(0, Math.floor(l.length * i)).join("");
}
function Qc(r, i, l, u, d, m, y, b) {
  const x = d > 0 ? Math.max(0, Math.min(1, u / d)) : 1, M = l.schedule.timing.kind === "range" ? l.schedule.timing.easing : "linear", R = ss(M, x, Math.max(1e-3, d / 1e3));
  if (!(m && l.endBehavior === "restore"))
    switch (l.category) {
      case "motion": {
        const S = l.spec;
        if (S.type === "move") {
          let C = r.transform.position.x, D = r.transform.position.y;
          if (S.destination.kind === "point")
            C = S.destination.position.x, D = S.destination.position.y;
          else if (S.destination.kind === "object") {
            const w = y.objects[S.destination.objectId];
            w && (C = w.transform.position.x + S.destination.offset.x, D = w.transform.position.y + S.destination.offset.y);
          } else if (S.destination.kind === "direction") {
            const w = S.destination.angleDeg * Math.PI / 180;
            C += Math.cos(w) * S.destination.distance, D += Math.sin(w) * S.destination.distance;
          }
          if (r.transform.position = {
            x: zn(r.transform.position.x, C, R),
            y: zn(r.transform.position.y, D, R)
          }, S.animationId && !m) {
            const w = y.animations[S.animationId];
            if (w && w.sequence.length >= 2) {
              const K = lm(w, u);
              K && (r.appearanceBlend = void 0, r.poseId = K);
            }
          }
        } else if (S.type === "rotate") {
          const C = S.direction === "ccw" ? -1 : 1, D = S.mode === "by" ? r.transform.rotationDeg + C * S.angleDeg : S.angleDeg;
          r.transform.rotationDeg = zn(r.transform.rotationDeg, D, R);
        } else if (S.type === "scale") {
          const C = S.mode === "by" ? r.transform.size.width * S.scaleX : i.size.width * S.scaleX, D = S.mode === "by" ? r.transform.size.height * S.scaleY : i.size.height * S.scaleY;
          r.transform.size = {
            width: zn(r.transform.size.width, C, R),
            height: zn(r.transform.size.height, D, R)
          };
        } else if (S.type === "flip")
          R >= 0.5 && (S.axis === "horizontal" ? r.transform.flipX = !r.transform.flipX : r.transform.flipY = !r.transform.flipY);
        else if (S.type === "returnToPosition") {
          const C = S.targetKind === "point" && S.point ? S.point : i.position;
          r.transform.position = {
            x: zn(r.transform.position.x, C.x, R),
            y: zn(r.transform.position.y, C.y, R)
          };
        } else if (S.type === "bounce" && !m) {
          const C = o1[S.speed], D = u * C / 1e3;
          if (S.direction === "horizontal") {
            if (r.offsetX += Math.sin(2 * Math.PI * D) * S.distance, S.squashStretch) {
              const w = 1 - 0.12 * Math.cos(2 * Math.PI * D);
              r.squashX *= w, r.squashY *= 1 / w;
            }
          } else {
            const w = S.direction === "down" ? 1 : -1;
            if (r.offsetY += w * Math.abs(Math.sin(Math.PI * D)) * S.distance, S.squashStretch) {
              const K = 1 - 0.12 * Math.cos(2 * Math.PI * D);
              r.squashY *= K, r.squashX *= 1 / K;
            }
          }
        } else if (S.type === "shake" && !m) {
          const C = c1[S.speed], D = u * C / 1e3, w = Math.min(1, u / 50, Math.max(0, (d - u) / 100)), K = Math.sin(2 * Math.PI * D) * S.distance * w;
          (S.axis === "horizontal" || S.axis === "both") && (r.offsetX += K), (S.axis === "vertical" || S.axis === "both") && (r.offsetY += K), S.axis === "rotation" && (r.offsetRotationDeg += K * 0.5);
        } else if (S.type === "moveAlongPath") {
          const C = p1(S.segments, R);
          r.transform.position = C.point, S.orientToPath && (r.transform.rotationDeg = C.angleDeg);
        }
        break;
      }
      case "appearance": {
        const S = l.spec;
        if (S.type === "show" || S.type === "hide") {
          const C = S.type === "show", D = C ? R : 1 - R;
          if (r.visible = C || !m && S.transition.kind !== "instant", !m && S.transition.kind === "fade" && (r.opacity *= D), !m && (S.transition.kind === "scale" || S.transition.kind === "pop")) {
            const w = S.transition.kind === "pop" ? Math.max(0.01, D + Math.sin(D * Math.PI) * 0.38) : zn(0.05, 1, D);
            r.squashX *= w, r.squashY *= w;
          }
          if (!m && S.transition.kind === "slide") {
            const w = 1 - D, K = S.transition.direction;
            K === "left" || K === "right" ? r.offsetX += w * i.size.width * (K === "left" ? -1 : 1) : r.offsetY += w * i.size.height * (K === "up" ? -1 : 1);
          }
        } else if (S.type === "changeOpacity") {
          const C = l.channelTracks.find((K) => K.property === "opacity")?.keyframes, D = l.schedule.timing, w = C && d1(C, (D.kind === "range" ? D.range.startMs : D.atMs) + u);
          r.opacity = w === void 0 ? S.transition.kind === "instant" ? S.opacity : zn(r.opacity, S.opacity, R) : Math.max(0, Math.min(1, w));
        } else if (S.type === "changeColor") {
          const C = y.objects[r.objectId], D = C && (C.kind === "text" || C.kind === "shape") ? C.appearance.fills.find((K) => K.enabled)?.paint : void 0, w = r.overrideColor ?? (D?.kind === "solid" ? D.color : void 0);
          S.transition.kind === "fade" && !m && w && /^#[0-9a-f]{6}$/i.test(w) && /^#[0-9a-f]{6}$/i.test(S.color) ? r.overrideColor = "#" + [1, 3, 5].map((K) => Math.round(zn(parseInt(w.slice(K, K + 2), 16), parseInt(S.color.slice(K, K + 2), 16), R)).toString(16).padStart(2, "0")).join("") : (S.transition.kind === "instant" || R >= 0.5 || m) && (r.overrideColor = S.color);
        } else if (S.type === "changeImage") {
          const C = y.objects[r.objectId], D = r.overrideAssetId ?? (C?.kind === "image" ? C.assetId : void 0);
          S.transition.kind === "fade" && D && D !== S.assetId && !m ? (r.appearanceBlend = { kind: "image", from: D, progress: R }, r.overrideAssetId = S.assetId) : (S.transition.kind === "instant" || R >= 0.5 || m) && (r.appearanceBlend = void 0, r.overrideAssetId = S.assetId);
        } else if (S.type === "changePose") {
          const C = l.channelTracks.find((D) => D.property === "pose")?.keyframes;
          if (C && C.length > 0) {
            const D = l.schedule.timing, w = (D.kind === "range" ? D.range.startMs : D.atMs) + u, K = m1(C, w);
            if (K)
              if (r.appearanceBlend = void 0, y.poses[K])
                r.poseId = K;
              else {
                const ce = y.objects[r.objectId], he = ce && (ce.kind === "character" || ce.kind === "artwork" || ce.kind === "image") ? y.assets[ce.assetId] : void 0;
                he && (he.kind === "character" || he.kind === "artwork" || he.kind === "image") && he.defaultPoseId && (r.poseId = he.defaultPoseId);
              }
          } else {
            const D = r.poseId;
            S.transition.kind === "fade" && D && D !== S.poseId && !m ? (r.appearanceBlend = { kind: "pose", from: D, progress: R }, r.poseId = S.poseId) : (S.transition.kind === "instant" || R >= 0.5 || m) && (r.appearanceBlend = void 0, r.poseId = S.poseId);
          }
        } else S.type === "changeText" ? r.overrideText = S.transition.kind === "reveal" ? v1(S.text, R) : S.text : S.type === "highlight" && !m && (r.highlight = {
          priority: b,
          style: S.style,
          color: S.color,
          intensity: S.intensity * (S.style === "pulse" ? 0.6 + 0.4 * Math.cos(2 * Math.PI * u / 800) : 1),
          width: S.width ?? 4
        });
        break;
      }
      case "character": {
        const S = y.animations[l.spec.animationId];
        if (S && S.sequence.length >= 2)
          if (m) {
            if (l.endBehavior === "hold") {
              const C = S.frames?.length ? S.frames : null;
              r.appearanceBlend = void 0, r.poseId = C ? C[C.length - 1].poseId : S.sequence[S.sequence.length - 1];
            }
          } else {
            const C = Math.max(0.25, Math.min(3, l.spec.speedMultiplier ?? 1)), D = lm(S, u * C);
            D && (r.appearanceBlend = void 0, r.poseId = D);
          }
        break;
      }
      case "style": {
        const S = y.objects[r.objectId], C = S?.kind === "text" ? S.text : void 0, D = S?.kind === "text" ? S.style.fontSize : 24;
        a1(
          r,
          i,
          S?.opacity ?? 1,
          l.spec,
          x,
          M,
          ss,
          C,
          D
        );
        break;
      }
    }
}
function y1(r, i, l, u = 0, d = []) {
  const m = r.scenes[i];
  if (!m) return {};
  const y = {};
  for (const x of Object.values(r.objects)) {
    if (!x || x.sceneId !== i) continue;
    const M = Uh(r, x.id), R = M ? M.kind === "visual" && M.indefinite ? l >= M.range.startMs : l >= M.range.startMs && l < M.range.endMs : !0;
    let S;
    if (x.kind === "character" || x.kind === "artwork" || x.kind === "image") {
      const C = r.assets[x.assetId], D = C && (C.kind === "character" || C.kind === "artwork" || C.kind === "image") ? C.defaultPoseId : void 0;
      S = x.poseOverrideId ?? D;
    }
    y[x.id] = {
      objectId: x.id,
      visible: x.initiallyVisible && R,
      inClipLifetime: R,
      transform: structuredClone(x.transform),
      opacity: x.opacity,
      offsetX: 0,
      offsetY: 0,
      offsetRotationDeg: 0,
      squashX: 1,
      squashY: 1,
      poseId: S
    };
  }
  let b = 0;
  for (const x of m.scheduledActionOrder) {
    const M = r.actions[x];
    if (!M || !M.enabled || M.target.kind !== "object" || !M.name.startsWith("Property:")) continue;
    const R = M.target.objectId, S = y[R];
    if (!S || !S.inClipLifetime) continue;
    let C = l;
    if (M.schedule.kind === "objectTime") {
      const D = Uh(r, M.schedule.ownerObjectId);
      if (!D) continue;
      C = l - D.range.startMs;
    }
    for (const D of M.channelTracks)
      if (D.keyframes.length !== 0) {
        if (D.property === "position") {
          const w = Fy(D.keyframes, C);
          w && (S.transform.position = w);
        } else if (D.property === "scale") {
          const w = Fy(D.keyframes, C);
          w && (S.transform.scale = w);
        } else if (D.property === "rotation") {
          const w = po(D.keyframes, C);
          w !== void 0 && (S.transform.rotationDeg = w);
        } else if (D.property === "width") {
          const w = po(D.keyframes, C);
          w !== void 0 && (S.transform.size = { ...S.transform.size, width: Math.max(16, w) });
        } else if (D.property === "height") {
          const w = po(D.keyframes, C);
          w !== void 0 && (S.transform.size = { ...S.transform.size, height: Math.max(16, w) });
        } else if (D.property === "opacity") {
          const w = po(D.keyframes, C);
          w !== void 0 && (S.opacity = Math.max(0, Math.min(1, w)));
        } else if (D.property === "cornerRadius") {
          const w = po(D.keyframes, C);
          w !== void 0 && (S.overrideCornerRadius = Math.max(0, w));
        } else if (D.property === "fill") {
          const w = Jy(D.keyframes, C);
          w && (S.overrideColor = w.color);
        } else if (D.property === "stroke") {
          const w = Jy(D.keyframes, C);
          w && (S.overrideStrokeColor = w.color, w.width !== void 0 && (S.overrideStrokeWidth = w.width));
        }
      }
  }
  for (const x of m.scheduledActionOrder) {
    const M = r.actions[x];
    if (!M || !M.enabled || M.target.kind !== "object" || M.name.startsWith("Property:")) continue;
    const R = M.target.objectId, S = y[R], C = r.objects[R];
    if (!S || !C || !S.inClipLifetime) continue;
    let D = l;
    if (M.schedule.kind === "objectTime") {
      const w = Uh(r, M.schedule.ownerObjectId);
      if (!w) continue;
      D = l - w.range.startMs;
    }
    if (M.schedule.timing.kind === "instant")
      D >= M.schedule.timing.atMs && Qc(S, C.transform, M, 1, 1, !0, r, ++b);
    else {
      const { startMs: w, endMs: K } = M.schedule.timing.range, ce = M.category === "style" && (M.spec.kind === "basic" && M.spec.mode === "in" || M.spec.kind === "preset" && (M.spec.category === "enter" || M.spec.category === "text-enter"));
      if (D >= w) {
        const oe = Math.min(D - w, K - w), J = Math.max(1, K - w), we = D >= K;
        Qc(S, C.transform, M, oe, J, we, r, ++b);
      } else if (ce) {
        const oe = Math.max(1, K - w);
        Qc(S, C.transform, M, 0, oe, !1, r, ++b);
      }
      const he = Math.max(w, D);
      for (const oe of M.channelTracks) {
        if (!oe.property.startsWith("effect:") || oe.keyframes.length === 0) continue;
        const J = oe.property.slice(7);
        if (!J) continue;
        const we = h1(oe.keyframes, he);
        we && (S.effectParamOverrides ??= {}, S.effectParamOverrides[J] = we);
      }
    }
  }
  for (const x of d) {
    const M = x.targetObjectId ?? (x.action.target.kind === "object" ? x.action.target.objectId : void 0);
    if (!M) continue;
    const R = y[M], S = r.objects[M];
    if (!R || !S) continue;
    const C = Math.max(0, u - x.startedAtFeedbackMs), D = Math.max(1, x.endAtFeedbackMs - x.startedAtFeedbackMs), w = u >= x.endAtFeedbackMs;
    Qc(R, S.transform, x.action, C, D, w, r, ++b);
  }
  return y;
}
function g1(r, i, l) {
  const u = r.scenes[i];
  if (!u || u.background.kind !== "asset") return;
  const d = r.assets[u.background.assetId], m = d && (d.kind === "character" || d.kind === "artwork" || d.kind === "image") ? d.defaultPoseId : void 0;
  let y = u.background.poseOverrideId ?? m;
  for (const b of u.scheduledActionOrder) {
    const x = r.actions[b];
    if (!x || !x.enabled || x.target.kind !== "scene" || x.target.sceneId !== i || x.schedule.timing.kind !== "range") continue;
    const { startMs: M, endMs: R } = x.schedule.timing.range;
    if (l < M) continue;
    const S = l >= R, C = Math.min(l - M, R - M);
    if (x.category === "character" && x.spec.type === "playAnimation") {
      const D = r.animations[x.spec.animationId];
      if (D && D.sequence.length >= 2)
        if (S) {
          if (x.endBehavior === "hold") {
            const w = D.frames?.length ? D.frames : null;
            y = w ? w[w.length - 1].poseId : D.sequence[D.sequence.length - 1];
          }
        } else {
          const w = Math.max(0.25, Math.min(3, x.spec.speedMultiplier ?? 1));
          y = lm(D, C * w) ?? y;
        }
    } else x.category === "appearance" && x.spec.type === "changePose" && (!S || x.endBehavior === "hold") && (y = x.spec.poseId);
  }
  return y;
}
const Wy = 32, eg = 256;
function b1(r, i) {
  if (r.kind !== i.kind) return !1;
  switch (r.kind) {
    case "sceneStarted":
    case "sceneEnded":
      return !0;
    case "objectTapped":
      return i.kind === "objectTapped" && r.objectId === i.objectId;
    case "activityActivated":
    case "answerSubmitted":
    case "activityCompleted":
    case "hintRequested":
    case "activityReset":
    case "activityRetried":
      return "activityId" in i && r.activityId === i.activityId;
    case "validationResult":
      return i.kind === "validationResult" && r.activityId === i.activityId && r.result === i.result;
    case "activityInput":
      return i.kind === "activityInput" && r.activityId === i.activityId && r.event === i.event;
    case "timerElapsed":
      return i.kind === "timerElapsed" && r.timerId === i.timerId;
    case "variableChanged":
      return i.kind === "variableChanged" && r.variableId === i.variableId;
  }
}
function _1(r, i) {
  switch (r.execution) {
    case "everyEvent":
      return null;
    case "oncePerAttempt":
      return \`attempt:\${r.id}:\${i.attemptId ?? i.activationId ?? i.sceneId}\`;
    case "oncePerActivation":
      return \`activation:\${r.id}:\${i.activationId ?? i.sceneId}\`;
    case "oncePerSession":
      return \`session:\${r.id}\`;
  }
}
function wr(r, i, l, u = {}) {
  if (l.generation !== i.generation)
    return { blockingFeedbackPending: !1, admittedActions: 0 };
  if (l.depth > Wy)
    return u.onTrace?.({
      timestampMs: l.feedbackTimeMs,
      kind: "error",
      summary: \`Causal depth limit (\${Wy}) reached for \${l.payload.kind}\`
    }), { blockingFeedbackPending: !1, admittedActions: 0 };
  u.onTrace?.({
    timestampMs: l.feedbackTimeMs,
    kind: "event",
    summary: \`Event \${l.payload.kind} (depth \${l.depth})\`
  });
  const d = Object.values(r.rules).filter((b) => !!(b && b.sceneId === l.sceneId && b.enabled)).sort((b, x) => x.priority !== b.priority ? x.priority - b.priority : b.id.localeCompare(x.id));
  let m = 0, y = !1;
  for (const b of d) {
    if (m >= eg) break;
    if (!b1(b.trigger, l.payload)) continue;
    const x = _1(b, l);
    if (x) {
      if (i.completedExecutionKeys.includes(x)) continue;
      i.completedExecutionKeys.push(x);
    }
    let M = !0;
    if (b.condition) {
      const S = ru(b.condition, r, i);
      if (!S.ok) {
        u.onTrace?.({
          timestampMs: l.feedbackTimeMs,
          kind: "error",
          summary: \`Rule "\${b.name}" condition error: \${S.message}\`
        });
        continue;
      }
      M = S.value;
    }
    u.onTrace?.({
      timestampMs: l.feedbackTimeMs,
      kind: "rule",
      summary: \`Rule "\${b.name}" -> \${M ? "then" : "otherwise"}\`
    });
    const R = M ? b.then : b.otherwise;
    for (const S of R) {
      let C = 0;
      for (const D of S.actionIds) {
        if (m >= eg) break;
        const w = r.actions[D];
        if (!w || !w.enabled) continue;
        m += 1;
        const K = w.schedule.kind === "event" ? w.schedule.delayMs : 0, ce = w.schedule.timing.kind === "range" ? w.schedule.timing.range.endMs - w.schedule.timing.range.startMs : 0, he = l.feedbackTimeMs + K + (S.mode === "sequence" ? C : 0), oe = he + ce;
        if (S.wait === "all" && ce > 0 && (y = !0), S.mode === "sequence" && (C += K + ce), w.category === "data") {
          const J = P_(w.spec, r, i);
          J.ok && J.value.changed && w.spec.type === "modifyVariable" && u.onVariableChanged?.(w.spec.variableId, l.sceneId, l.depth + 1);
        } else if (w.category === "audio")
          u.onAudioAction?.(w);
        else if (w.category === "navigation")
          u.onNavigationAction?.(w);
        else if (w.category === "activity")
          u.onActivityAction?.(w, l.activityId);
        else {
          const J = w.target.kind === "eventObject" ? l.objectId : w.target.kind === "object" ? w.target.objectId : void 0;
          u.onSpawnVisualAction?.(
            {
              action: w,
              targetObjectId: J,
              startedAtFeedbackMs: he,
              endAtFeedbackMs: oe
            },
            S.wait
          );
        }
        u.onTrace?.({
          timestampMs: l.feedbackTimeMs,
          kind: "action",
          summary: \`Admitted \${w.category}:\${w.name}\`
        });
      }
    }
  }
  return { blockingFeedbackPending: y, admittedActions: m };
}
function tg(r, i) {
  const l = [...r];
  let u = i || 1;
  for (let d = l.length - 1; d > 0; d--) {
    u = u * 1664525 + 1013904223 >>> 0;
    const m = u % (d + 1), y = l[d];
    l[d] = l[m], l[m] = y;
  }
  return l;
}
function ng(r, i) {
  let l = i.normalizeUnicode !== !1 ? r.normalize("NFC") : r;
  return i.ignoreWhitespace ? l = l.trim().replace(/\\s+/g, " ") : l = l.trim(), i.caseSensitive || (l = l.toLocaleLowerCase(i.language || void 0), i.normalizeUnicode !== !1 && (l = l.normalize("NFC"))), l;
}
function S1(r) {
  const i = r.trim();
  if (!/^-?[0-9]+(?:\\.[0-9]+)?$/u.test(i)) return null;
  const l = Number(i);
  return Number.isFinite(l) ? l : null;
}
function ag(r, i, l) {
  for (const u of i)
    if (u.kind === "number") {
      const d = S1(r);
      if (d !== null && Math.abs(d - u.value) <= u.tolerance) return !0;
    } else {
      const d = ng(r, l), m = ng(u.value, l);
      if (d === m) return !0;
    }
  return !1;
}
function Hg(r, i) {
  const l = (r % 360 + 360) % 360, u = (i % 360 + 360) % 360, d = Math.abs(l - u);
  return Math.min(d, 360 - d);
}
function ig(r, i, l) {
  const u = {
    activityId: r.id,
    activationId: Ja("actv"),
    attemptId: Ja("att"),
    status: "active",
    attempts: 0,
    correctCount: 0,
    incorrectCount: 0,
    enabledObjectIds: [...r.questionObjectIds],
    startedAtFeedbackMs: l
  };
  switch (r.kind) {
    case "tapClick":
      return { ...u, kind: "tapClick", selectedIds: [], tapHistory: [], exploredIds: [] };
    case "multipleChoice": {
      const d = r.config.options.map((m) => m.id);
      return {
        ...u,
        kind: "multipleChoice",
        selectedOptionIds: [],
        optionOrder: r.config.shuffle ? tg(d, i) : d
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
        currentOrder: r.config.shuffle ? tg(r.config.itemIds, i) : [...r.config.itemIds]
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
function x1(r, i, l) {
  const u = [];
  for (const b of i)
    for (const x of b.segments)
      x.command.to && u.push(x.command.to);
  const d = r.flatMap((b) => b.points);
  if (u.length === 0 || d.length === 0)
    return { coverage: 0, accuracy: 0 };
  let m = 0;
  for (const b of u)
    d.some((M) => Math.hypot(M.x - b.x, M.y - b.y) <= l * 2) && m++;
  let y = 0;
  for (const b of d)
    u.some((M) => Math.hypot(b.x - M.x, b.y - M.y) <= l * 2) && y++;
  return {
    coverage: m / u.length,
    accuracy: y / d.length
  };
}
function T1(r, i, l) {
  if (i.status !== "active" && i.status !== "feedback") return i;
  if (r.kind === "tapClick" && i.kind === "tapClick" && l.kind === "tapObject") {
    if (!r.config.objectIds.includes(l.objectId)) return i;
    const u = [...i.tapHistory, l.objectId], d = i.exploredIds.includes(l.objectId) ? i.exploredIds : [...i.exploredIds, l.objectId];
    let m = [...i.selectedIds];
    if (r.config.selection.mode === "single")
      m = r.config.selection.allowDeselect && m.includes(l.objectId) ? [] : [l.objectId];
    else if (r.config.selection.mode === "multiple") {
      if (m.includes(l.objectId) && r.config.selection.allowDeselect)
        m = m.filter((y) => y !== l.objectId);
      else if (!m.includes(l.objectId)) {
        const y = r.config.selection.limit;
        (!y || m.length < y) && m.push(l.objectId);
      }
    }
    return { ...i, selectedIds: m, tapHistory: u, exploredIds: d, lastAnswer: l.objectId };
  }
  if (r.kind === "multipleChoice" && i.kind === "multipleChoice" && l.kind === "selectOption") {
    if (!r.config.options.some((m) => m.id === l.optionId)) return i;
    let d = [...i.selectedOptionIds];
    if (r.config.selection.mode === "single")
      d = r.config.selection.allowDeselect && d.includes(l.optionId) ? [] : [l.optionId];
    else if (d.includes(l.optionId) && r.config.selection.allowDeselect)
      d = d.filter((m) => m !== l.optionId);
    else if (!d.includes(l.optionId)) {
      const m = r.config.selection.limit;
      (!m || d.length < m) && d.push(l.optionId);
    }
    return { ...i, selectedOptionIds: d, lastAnswer: l.optionId };
  }
  if (r.kind === "dragDrop" && i.kind === "dragDrop") {
    if (l.kind === "placeDraggable") {
      if (!r.config.draggableIds.includes(l.draggableId)) return i;
      const u = r.config.targets.find((y) => y.objectId === l.targetId);
      if (!u) return i;
      const d = i.placements.filter((y) => y.targetId === l.targetId);
      if (u.capacity !== void 0 && d.length >= u.capacity)
        return i;
      const m = i.placements.filter((y) => y.sourceId !== l.draggableId);
      return {
        ...i,
        placements: [...m, { sourceId: l.draggableId, targetId: l.targetId }],
        lastAnswer: \`\${l.draggableId}->\${l.targetId}\`
      };
    }
    if (l.kind === "removePlacement")
      return {
        ...i,
        placements: i.placements.filter((u) => u.sourceId !== l.draggableId)
      };
  }
  if (r.kind === "matchPairs" && i.kind === "matchPairs") {
    if (l.kind === "connectPair") {
      if (!r.config.sourceIds.includes(l.sourceId) || !r.config.targetIds.includes(l.targetId) || i.connections.some(
        (m) => m.sourceId === l.sourceId && m.targetId === l.targetId
      )) return i;
      let d = [...i.connections];
      return r.config.allowMultiplePerSource || (d = d.filter((m) => m.sourceId !== l.sourceId)), r.config.allowMultiplePerTarget || (d = d.filter((m) => m.targetId !== l.targetId)), d.push({ sourceId: l.sourceId, targetId: l.targetId }), { ...i, connections: d };
    }
    if (l.kind === "removePair" && r.config.allowRemove)
      return {
        ...i,
        connections: i.connections.filter(
          (u) => !(u.sourceId === l.sourceId && u.targetId === l.targetId)
        )
      };
  }
  if (r.kind === "arrangeOrder" && i.kind === "arrangeOrder" && l.kind === "reorderItem") {
    const u = [...i.currentOrder];
    if (l.fromIndex < 0 || l.fromIndex >= u.length || l.toIndex < 0 || l.toIndex >= u.length)
      return i;
    const [d] = u.splice(l.fromIndex, 1);
    return d && u.splice(l.toIndex, 0, d), { ...i, currentOrder: u };
  }
  if (r.kind === "fillBlanks" && i.kind === "fillBlanks" && l.kind === "setBlank")
    return {
      ...i,
      responses: { ...i.responses, [l.blankId]: l.value },
      lastAnswer: l.value
    };
  if (r.kind === "counting" && i.kind === "counting") {
    if (l.kind === "countTap") {
      if (!r.config.countableIds.includes(l.objectId) || r.config.preventDuplicates && i.countedIds.includes(l.objectId))
        return i;
      const u = i.count + r.config.step;
      return r.config.max !== void 0 && u > r.config.max ? i : {
        ...i,
        count: u,
        countedIds: i.countedIds.includes(l.objectId) ? i.countedIds : [...i.countedIds, l.objectId],
        lastAnswer: u
      };
    }
    if (l.kind === "countDelta") {
      const u = i.count + l.delta;
      return u < r.config.min || r.config.max !== void 0 && u > r.config.max ? i : { ...i, count: u, lastAnswer: u };
    }
  }
  if (r.kind === "drawingTracing" && i.kind === "drawingTracing") {
    if (l.kind === "addStroke") {
      const u = [...i.strokes, l.stroke], d = x1(
        u,
        r.config.referenceStrokes,
        r.config.tolerancePx
      );
      return { ...i, strokes: u, ...d };
    }
    if (l.kind === "clearStrokes")
      return { ...i, strokes: [], coverage: 0, accuracy: 0 };
  }
  if (r.kind === "coloring" && i.kind === "coloring" && l.kind === "colorRegion")
    return {
      ...i,
      regionColors: { ...i.regionColors, [l.regionId]: l.color.toUpperCase() },
      lastAnswer: l.color.toUpperCase()
    };
  if (r.kind === "voiceAnswer" && i.kind === "voiceAnswer" && l.kind === "voicePhase")
    return {
      ...i,
      phase: l.phase,
      transcript: l.transcript ?? i.transcript,
      errorReason: l.errorReason,
      lastAnswer: l.transcript ?? i.lastAnswer
    };
  if (r.kind === "puzzle" && i.kind === "puzzle" && l.kind === "placePuzzlePiece") {
    const u = r.config.pieces.find((M) => M.objectId === l.objectId);
    if (!u || i.placements.some((M) => M.objectId === l.objectId && M.locked)) return i;
    const d = Math.hypot(
      l.position.x - u.targetPosition.x,
      l.position.y - u.targetPosition.y
    ), m = Hg(l.rotationDeg, u.targetRotationDeg), y = d <= r.config.snapDistance && m <= r.config.rotationToleranceDeg, b = y ? { ...u.targetPosition } : l.position, x = y ? u.targetRotationDeg : l.rotationDeg;
    return {
      ...i,
      placements: i.placements.map(
        (M) => M.objectId === l.objectId ? {
          ...M,
          position: b,
          rotationDeg: x,
          locked: r.config.lockCompleted && y
        } : M
      )
    };
  }
  return r.kind === "interactiveStory" && i.kind === "interactiveStory" && l.kind === "chooseStory" ? {
    ...i,
    selectedChoiceIds: [l.choiceId],
    lastAnswer: l.choiceId
  } : i;
}
function nu(r, i) {
  switch (r.kind) {
    case "tapClick": {
      if (i.kind !== "tapClick") return { grade: "incorrect", requiredSatisfied: !1 };
      const l = r.config.validation;
      if (l.kind === "none") {
        const u = r.config.requiredObjectIds;
        return { grade: "ungraded", requiredSatisfied: u ? u.every((m) => i.exploredIds.includes(m)) : !0 };
      }
      if (l.kind === "correctObjects") {
        if (l.match === "any") {
          const b = i.selectedIds.length === 1 && l.correctObjectIds.includes(i.selectedIds[0]);
          return { grade: b ? "correct" : "incorrect", requiredSatisfied: b };
        }
        const u = new Set(l.correctObjectIds), d = new Set(i.selectedIds), m = i.selectedIds.some((b) => !u.has(b));
        return u.size === d.size && !m ? { grade: "correct", requiredSatisfied: !0 } : !m && d.size > 0 ? { grade: "partial", requiredSatisfied: !1 } : { grade: "incorrect", requiredSatisfied: !1 };
      }
      if (l.kind === "sequence") {
        const u = l.objectIds, d = i.tapHistory;
        if (d.length === 0) return { grade: "incorrect", requiredSatisfied: !1 };
        for (let m = 0; m < d.length; m++)
          if (d[m] !== u[m]) return { grade: "incorrect", requiredSatisfied: !1 };
        return d.length === u.length ? { grade: "correct", requiredSatisfied: !0 } : { grade: "partial", requiredSatisfied: !1 };
      }
      if (l.kind === "tapCount") {
        const d = (l.unique ? i.exploredIds.length : i.tapHistory.length) >= l.requiredCount;
        return { grade: d ? "correct" : "incorrect", requiredSatisfied: d };
      }
      return { grade: "ungraded", requiredSatisfied: !0 };
    }
    case "multipleChoice": {
      if (i.kind !== "multipleChoice") return { grade: "incorrect", requiredSatisfied: !1 };
      if (r.config.grading.kind === "ungraded")
        return { grade: "ungraded", requiredSatisfied: i.selectedOptionIds.length > 0 };
      const l = new Set(r.config.grading.correctOptionIds), u = new Set(i.selectedOptionIds), d = i.selectedOptionIds.some((m) => !l.has(m));
      return !d && u.size === l.size ? { grade: "correct", requiredSatisfied: !0 } : !d && u.size > 0 && u.size < l.size ? { grade: "partial", requiredSatisfied: !1 } : { grade: "incorrect", requiredSatisfied: !1 };
    }
    case "dragDrop": {
      if (i.kind !== "dragDrop") return { grade: "incorrect", requiredSatisfied: !1 };
      if (r.config.grading === "free") {
        const d = i.placements.length >= r.config.requiredPlacements;
        return { grade: d ? "ungraded" : "partial", requiredSatisfied: d };
      }
      let l = 0, u = 0;
      for (const d of i.placements) {
        const m = r.config.targets.find((y) => y.objectId === d.targetId);
        m && m.acceptedObjectIds.includes(d.sourceId) ? l++ : u++;
      }
      return u === 0 && l >= r.config.requiredPlacements ? { grade: "correct", requiredSatisfied: !0 } : u > 0 ? { grade: "incorrect", requiredSatisfied: !1 } : { grade: "partial", requiredSatisfied: !1 };
    }
    case "matchPairs": {
      if (i.kind !== "matchPairs") return { grade: "incorrect", requiredSatisfied: !1 };
      const l = (m) => r.config.correctPairs.some(
        (y) => y.sourceId === m.sourceId && y.targetId === m.targetId
      );
      if (i.connections.some((m) => !l(m))) return { grade: "incorrect", requiredSatisfied: !1 };
      const d = i.connections.length >= r.config.requiredPairs;
      return { grade: d ? "correct" : "partial", requiredSatisfied: d };
    }
    case "arrangeOrder": {
      if (i.kind !== "arrangeOrder") return { grade: "incorrect", requiredSatisfied: !1 };
      const l = r.config.correctOrder, u = i.currentOrder;
      if (l.length === u.length && l.every((y, b) => u[b] === y)) return { grade: "correct", requiredSatisfied: !0 };
      const m = u.filter((y, b) => l[b] === y).length;
      return r.config.partialCorrectness && m > 0 ? { grade: "partial", requiredSatisfied: !1 } : { grade: "incorrect", requiredSatisfied: !1 };
    }
    case "fillBlanks": {
      if (i.kind !== "fillBlanks") return { grade: "incorrect", requiredSatisfied: !1 };
      if (!r.config.graded)
        return { grade: "ungraded", requiredSatisfied: r.config.blanks.every((m) => (i.responses[m.id] ?? "").trim().length > 0) };
      let l = !0, u = !1;
      for (const d of r.config.blanks) {
        const m = i.responses[d.id] ?? "";
        ag(m, d.acceptedAnswers, {
          caseSensitive: r.config.caseSensitive,
          ignoreWhitespace: r.config.ignoreWhitespace,
          normalizeUnicode: r.config.normalizeUnicode,
          language: r.config.language
        }) ? u = !0 : l = !1;
      }
      return l ? { grade: "correct", requiredSatisfied: !0 } : u ? { grade: "partial", requiredSatisfied: !1 } : { grade: "incorrect", requiredSatisfied: !1 };
    }
    case "counting": {
      if (i.kind !== "counting") return { grade: "incorrect", requiredSatisfied: !1 };
      const l = i.count === r.config.targetCount;
      return { grade: l ? "correct" : "incorrect", requiredSatisfied: l };
    }
    case "drawingTracing": {
      if (i.kind !== "drawingTracing") return { grade: "incorrect", requiredSatisfied: !1 };
      if (r.config.mode === "free")
        return { grade: "ungraded", requiredSatisfied: i.strokes.length > 0 };
      const l = i.coverage >= r.config.requiredCoverage, u = r.config.requiredAccuracy === void 0 || i.accuracy >= r.config.requiredAccuracy, d = l && u;
      return { grade: d ? "correct" : "incorrect", requiredSatisfied: d };
    }
    case "coloring": {
      if (i.kind !== "coloring") return { grade: "incorrect", requiredSatisfied: !1 };
      if (r.config.mode === "free")
        return { grade: "ungraded", requiredSatisfied: Object.keys(i.regionColors).length > 0 };
      const l = r.config.regions.every((u) => {
        const d = i.regionColors[u.id];
        return d ? u.expectedColors.map((m) => m.toUpperCase()).includes(d.toUpperCase()) : !1;
      });
      return { grade: l ? "correct" : "incorrect", requiredSatisfied: l };
    }
    case "voiceAnswer": {
      if (i.kind !== "voiceAnswer") return { grade: "incorrect", requiredSatisfied: !1 };
      if (r.config.grading === "pronunciation") return { grade: "ungraded", requiredSatisfied: !1, reasonCode: "assessment-unavailable" };
      if (r.config.grading === "ungraded")
        return { grade: "ungraded", requiredSatisfied: !!i.transcript?.trim() };
      const l = i.transcript ?? "";
      if (!l.trim()) return { grade: "incorrect", requiredSatisfied: !1 };
      const u = ag(l, r.config.acceptedAnswers, {
        caseSensitive: !1,
        ignoreWhitespace: !0,
        normalizeUnicode: !0,
        language: r.config.language
      });
      return { grade: u ? "correct" : "incorrect", requiredSatisfied: u };
    }
    case "puzzle": {
      if (i.kind !== "puzzle") return { grade: "incorrect", requiredSatisfied: !1 };
      const l = r.config.pieces.every((u) => {
        const d = i.placements.find((b) => b.objectId === u.objectId);
        if (!d) return !1;
        const m = Math.hypot(
          d.position.x - u.targetPosition.x,
          d.position.y - u.targetPosition.y
        ), y = Hg(d.rotationDeg, u.targetRotationDeg);
        return m <= r.config.snapDistance && y <= r.config.rotationToleranceDeg;
      });
      return { grade: l ? "correct" : "incorrect", requiredSatisfied: l };
    }
    case "interactiveStory":
      return i.kind !== "interactiveStory" ? { grade: "incorrect", requiredSatisfied: !1 } : { grade: "ungraded", requiredSatisfied: i.selectedChoiceIds.length > 0 };
  }
}
function qg(r, i, l, u) {
  const d = l.activities[r.id], m = d?.kind === "interactiveStory" ? d.selectedChoiceIds : [];
  return r.config.choices.filter((y) => {
    if (!i.scenes[y.destinationSceneId] || y.destinationSceneId === u && !r.config.allowPreviousChoices || !r.config.allowPreviousChoices && m.includes(y.id)) return !1;
    if (y.condition) {
      const b = ru(y.condition, i, l);
      if (!b.ok || !b.value) return !1;
    }
    return !0;
  });
}
const A1 = 500, E1 = 32;
class M1 {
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
  constructor(i, l = {}) {
    this.onlyScene = !!(l.onlyScene || l.testActivityId), this.doc = structuredClone(i), this.compiled = w_(this.doc), this.onAudioCallback = l.onAudioAction;
    const u = l.startSceneId && this.doc.scenes[l.startSceneId] ? l.startSceneId : this.doc.sceneOrder[0] ?? "";
    this.firstScene = u, this.testActivity = l.mode === "test" ? l.testActivityId : void 0, this.session = {
      id: Ja("sess"),
      projectId: this.doc.id,
      projectRevision: this.doc.revision,
      generation: 1,
      mode: l.mode ?? "preview",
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
      randomSeed: l.randomSeed ?? 42
    }, this.initScopeData("session"), u && this.enterScene(u);
  }
  initScopeData(i, l) {
    for (const u of Object.values(this.doc.variables))
      u && (i === "session" || u.reset === "sceneEntry" && u.scope.kind === "scene" && u.scope.sceneId === l) && (this.session.variables[u.id] = u.initial);
    for (const u of Object.values(this.doc.lists))
      u && (i === "session" || u.reset === "sceneEntry" && u.scope.kind === "scene" && u.scope.sceneId === l) && (this.session.lists[u.id] = [...u.initial]);
    for (const u of Object.values(this.doc.timers))
      u && (i === "session" || u.reset === "sceneEntry" && u.scope.kind === "scene" && u.scope.sceneId === l) && (this.session.timers[u.id] = { running: !1, elapsedMs: 0 });
  }
  pushTrace(i) {
    this.debugTrace.push(i), this.debugTrace.length > A1 && this.debugTrace.shift();
  }
  getEventHooks() {
    return {
      onSpawnVisualAction: (i, l) => {
        this.activeEventActions.push({ ...i, wait: l });
      },
      onAudioAction: (i) => {
        this.onAudioCallback?.(i);
      },
      onNavigationAction: (i) => {
        if (i.category === "navigation")
          if (i.spec.type === "goToScene")
            this.requestNavigation(i.spec.sceneId);
          else if (i.spec.type === "nextScene") {
            const l = this.doc.sceneOrder.indexOf(this.session.sceneId), u = this.doc.sceneOrder[l + 1];
            u ? this.requestNavigation(u) : this.finishLesson();
          } else if (i.spec.type === "previousScene") {
            const l = this.session.sceneHistory[this.session.sceneHistory.length - 2];
            l && this.requestNavigation(l);
          } else i.spec.type === "finishLesson" && this.finishLesson();
      },
      onVariableChanged: (i, l, u) => {
        wr(
          this.doc,
          this.session,
          {
            id: Ja("evt"),
            sessionId: this.session.id,
            generation: this.session.generation,
            sceneId: l,
            sceneTimeMs: this.session.sceneTimeMs,
            feedbackTimeMs: this.session.feedbackTimeMs,
            payload: { kind: "variableChanged", variableId: i },
            depth: u
          },
          this.getEventHooks()
        );
      },
      onTrace: (i) => this.pushTrace(i)
    };
  }
  enterScene(i) {
    for (const u of Object.values(this.session.activities))
      u && u.status !== "completed" && (u.status = "cancelled");
    this.session.generation += 1, this.session.sceneId = i, this.session.sceneTimeMs = 0, this.session.status = "playing", this.activatedClipIds.clear(), this.activeBlockingActivityId = null, this.pendingBarrier = null, this.activeEventActions = [], this.sceneEndedEmitted = !1, this.initScopeData("sceneEntry", i), wr(
      this.doc,
      this.session,
      {
        id: Ja("evt"),
        sessionId: this.session.id,
        generation: this.session.generation,
        sceneId: i,
        feedbackTimeMs: this.session.feedbackTimeMs,
        payload: { kind: "sceneStarted" },
        depth: 0
      },
      this.getEventHooks()
    );
    const l = this.testActivity && this.compiled.scenes[i]?.interactiveItems.find((u) => u.activityId === this.testActivity);
    this.session.sceneTimeMs = l ? l.range.startMs : 0, this.processBoundariesAt(this.session.sceneTimeMs);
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
    if (this.autoNavCount += 1, this.autoNavCount > E1) {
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
    return this.activeBlockingActivityId ? this.activeBlockingActivityId : this.getCompiledScene()?.interactiveItems.filter((l) => l.activity.activation === "nonBlocking" && this.session.activities[l.activityId]?.status === "active" && this.session.sceneTimeMs >= l.range.startMs && this.session.sceneTimeMs < l.range.endMs)?.[0]?.activityId ?? null;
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
    const l = this.session.status;
    if (l === "paused" || l === "ended" || l === "error" || l === "disposed")
      return;
    const u = this.session.feedbackTimeMs;
    this.session.feedbackTimeMs += i;
    let d = i;
    for (const M of Object.values(this.doc.timers)) {
      if (!M || M.clock !== "feedback") continue;
      const R = this.session.timers[M.id];
      R?.running && (R.elapsedMs += i);
    }
    if (this.pendingBarrier?.pendingCompletion && this.session.feedbackTimeMs >= this.pendingBarrier.requiredActionEndMs) {
      const M = this.pendingBarrier;
      if (d = Math.max(0, this.session.feedbackTimeMs - Math.max(u, M.requiredActionEndMs)), this.pendingBarrier = null, M.pendingCompletion) {
        const R = this.session.activities[M.activityId];
        if (R && (R.status = "completed"), this.activeBlockingActivityId = null, this.session.status = "playing", M.pendingNavigationSceneId === "finish") {
          this.finishLesson();
          return;
        } else if (M.pendingNavigationSceneId) {
          this.requestNavigation(M.pendingNavigationSceneId);
          return;
        }
      }
    }
    if (this.activeEventActions = this.activeEventActions.filter(
      (M) => !(M.action.endBehavior === "restore" && this.session.feedbackTimeMs >= M.endAtFeedbackMs)
    ), this.session.status !== "playing")
      return;
    const m = this.getCompiledScene();
    if (!m) {
      this.finishLesson();
      return;
    }
    const y = (M) => {
      const R = M - this.session.sceneTimeMs;
      this.session.sceneTimeMs = M;
      for (const S of Object.values(this.doc.timers)) {
        if (!S || S.clock !== "scene") continue;
        const C = this.session.timers[S.id];
        C?.running && (C.elapsedMs += R);
      }
    }, b = Math.min(m.durationMs, this.session.sceneTimeMs + d), x = m.boundaries.filter(
      (M) => M > this.session.sceneTimeMs && M <= b
    );
    for (const M of x)
      if (y(M), this.processBoundariesAt(M), this.session.status !== "playing")
        return;
    if (y(b), this.session.sceneTimeMs >= m.durationMs && !this.sceneEndedEmitted) {
      this.sceneEndedEmitted = !0;
      const M = this.session.generation;
      if (wr(
        this.doc,
        this.session,
        {
          id: Ja("evt"),
          sessionId: this.session.id,
          generation: this.session.generation,
          sceneId: m.id,
          sceneTimeMs: this.session.sceneTimeMs,
          feedbackTimeMs: this.session.feedbackTimeMs,
          payload: { kind: "sceneEnded" },
          depth: 0
        },
        this.getEventHooks()
      ), this.session.status === "playing" && this.session.generation === M) {
        const S = this.doc.scenes[m.id]?.nextSceneId ?? this.doc.sceneOrder[this.doc.sceneOrder.indexOf(m.id) + 1];
        S && this.doc.scenes[S] ? this.requestNavigation(S) : this.finishLesson();
      }
    }
  }
  processBoundariesAt(i) {
    const l = this.getCompiledScene();
    if (l)
      for (const u of l.interactiveItems) {
        if (u.range.endMs === i && u.activity.activation === "nonBlocking") {
          const d = this.session.activities[u.activityId];
          d?.status === "active" && (d.status = "cancelled");
        }
        if (!(this.testActivity && u.activityId !== this.testActivity) && u.range.startMs === i && !this.activatedClipIds.has(u.clipId)) {
          this.activatedClipIds.add(u.clipId);
          const d = ig(
            u.activity,
            this.session.randomSeed + u.orderIndex,
            this.session.feedbackTimeMs
          );
          if (this.session.activities[u.activityId] = d, (u.activity.activation === "blocking" || this.testActivity === u.activityId) && (this.activeBlockingActivityId = u.activityId, this.session.status = "waitingForActivity"), wr(
            this.doc,
            this.session,
            {
              id: Ja("evt"),
              sessionId: this.session.id,
              generation: this.session.generation,
              sceneId: l.id,
              feedbackTimeMs: this.session.feedbackTimeMs,
              payload: { kind: "activityActivated", activityId: u.activityId },
              activityId: u.activityId,
              activationId: d.activationId,
              attemptId: d.attemptId,
              depth: 0
            },
            this.getEventHooks()
          ), this.session.status === "waitingForActivity")
            return;
        }
      }
  }
  submitActivityInput(i, l) {
    if (this.session.status === "paused" || this.session.status === "ended") return;
    const u = this.doc.activities[i], d = this.session.activities[i];
    if (!(!u || !d || u.sceneId !== this.session.sceneId || d.status !== "active") && !(this.activeBlockingActivityId && this.activeBlockingActivityId !== i) && !(u.kind === "interactiveStory" && l.kind === "chooseStory" && !qg(u, this.doc, this.session, u.sceneId).some((m) => m.id === l.choiceId)))
      if (this.autoNavCount = 0, l.kind !== "submit") {
        const m = T1(u, d, l);
        if (m === d) return;
        this.session.activities[i] = m;
        const y = l.kind === "placeDraggable" ? "drop" : l.kind === "connectPair" ? "connect" : l.kind === "addStroke" ? "stroke" : l.kind === "countTap" || l.kind === "countDelta" ? "count" : "tap";
        if (wr(
          this.doc,
          this.session,
          {
            id: Ja("evt"),
            sessionId: this.session.id,
            generation: this.session.generation,
            sceneId: this.session.sceneId,
            sceneTimeMs: this.session.sceneTimeMs,
            feedbackTimeMs: this.session.feedbackTimeMs,
            payload: { kind: "activityInput", activityId: i, event: y },
            activityId: i,
            activationId: m.activationId,
            attemptId: m.attemptId,
            objectId: "objectId" in l ? l.objectId : void 0,
            depth: 0
          },
          this.getEventHooks()
        ), u.kind === "interactiveStory" && l.kind === "chooseStory") {
          const b = u.config.choices.find((x) => x.id === l.choiceId);
          if (b) {
            this.validateAndComplete(u, m, "objectId" in l ? l.objectId : void 0, b.destinationSceneId);
            return;
          }
        }
        u.submission.mode === "instant" && this.shouldAutoValidateOnInstant(u, m, l) && this.validateAndComplete(
          u,
          m,
          "objectId" in l ? l.objectId : void 0
        );
      } else
        this.validateAndComplete(u, d);
  }
  shouldAutoValidateOnInstant(i, l, u) {
    if (i.kind === "tapClick") return !0;
    if (i.kind === "multipleChoice") return i.config.selection.mode === "single";
    if (i.kind === "counting" && l.kind === "counting")
      return l.count >= i.config.targetCount;
    if (i.kind === "puzzle" && l.kind === "puzzle")
      return nu(i, l).requiredSatisfied;
    if (i.kind === "dragDrop" && u.kind === "placeDraggable")
      return nu(i, l).grade !== "partial";
    if (i.kind === "matchPairs" && u.kind === "connectPair") {
      const d = nu(i, l);
      return d.grade === "correct" || d.grade === "incorrect";
    }
    return i.kind === "drawingTracing" && u.kind === "addStroke" || i.kind === "coloring" && u.kind === "colorRegion" ? nu(i, l).requiredSatisfied : !1;
  }
  validateAndComplete(i, l, u, d) {
    l.status = "validating", l.attempts += 1, wr(
      this.doc,
      this.session,
      {
        id: Ja("evt"),
        sessionId: this.session.id,
        generation: this.session.generation,
        sceneId: this.session.sceneId,
        sceneTimeMs: this.session.sceneTimeMs,
        feedbackTimeMs: this.session.feedbackTimeMs,
        payload: { kind: "answerSubmitted", activityId: i.id },
        activityId: i.id,
        activationId: l.activationId,
        attemptId: l.attemptId,
        objectId: u,
        depth: 0
      },
      this.getEventHooks()
    );
    const m = nu(i, l);
    l.lastResult = m.grade, m.grade === "correct" ? l.correctCount += 1 : m.grade === "incorrect" && (l.incorrectCount += 1);
    const y = this.activeEventActions.length;
    wr(
      this.doc,
      this.session,
      {
        id: Ja("evt"),
        sessionId: this.session.id,
        generation: this.session.generation,
        sceneId: this.session.sceneId,
        sceneTimeMs: this.session.sceneTimeMs,
        feedbackTimeMs: this.session.feedbackTimeMs,
        payload: { kind: "validationResult", activityId: i.id, result: m.grade },
        activityId: i.id,
        activationId: l.activationId,
        attemptId: l.attemptId,
        objectId: u,
        depth: 0
      },
      this.getEventHooks()
    );
    const x = this.activeEventActions.slice(y).filter((R) => R.wait === "all").reduce((R, S) => Math.max(R, S.endAtFeedbackMs), this.session.feedbackTimeMs);
    if (i.completion.kind === "submitted" || i.completion.kind === "correct" && (m.grade === "correct" || m.grade === "ungraded" && m.requiredSatisfied) || i.completion.kind === "allRequired" && m.requiredSatisfied || i.completion.kind === "manual" && m.requiredSatisfied || i.completion.kind === "condition" && (() => {
      const R = ru(i.completion.condition, this.doc, this.session);
      return R.ok && R.value;
    })()) {
      l.status = "feedback", wr(
        this.doc,
        this.session,
        {
          id: Ja("evt"),
          sessionId: this.session.id,
          generation: this.session.generation,
          sceneId: this.session.sceneId,
          sceneTimeMs: this.session.sceneTimeMs,
          feedbackTimeMs: this.session.feedbackTimeMs,
          payload: { kind: "activityCompleted", activityId: i.id },
          activityId: i.id,
          activationId: l.activationId,
          attemptId: l.attemptId,
          depth: 0
        },
        this.getEventHooks()
      );
      const R = this.activeEventActions.slice(y).filter((S) => S.wait === "all").reduce((S, C) => Math.max(S, C.endAtFeedbackMs), x);
      this.activeBlockingActivityId === i.id && (i.feedbackBarrier === "manualContinue" || i.feedbackBarrier === "afterBlockingActions" && R > this.session.feedbackTimeMs) ? this.pendingBarrier = {
        activityId: i.id,
        requiredActionEndMs: R,
        pendingCompletion: i.feedbackBarrier !== "manualContinue",
        pendingNavigationSceneId: d
      } : (l.status = "completed", this.activeBlockingActivityId = null, this.session.status = "playing", d && this.requestNavigation(d));
    } else {
      const R = i.retries.maximumAttempts;
      if (i.retries.allowed && (R === void 0 || l.attempts < R)) {
        if (l.status = "active", l.attemptId = Ja("att"), i.retries.resetSelection) {
          const S = ig(i, this.session.randomSeed, l.startedAtFeedbackMs);
          this.session.activities[i.id] = {
            ...S,
            activationId: l.activationId,
            attemptId: l.attemptId,
            attempts: l.attempts,
            correctCount: l.correctCount,
            incorrectCount: l.incorrectCount,
            lastResult: l.lastResult
          };
        }
      } else
        l.status = "completed", this.activeBlockingActivityId = null, this.session.status = "playing";
    }
  }
  tapObject(i) {
    if (this.session.status === "paused" || this.session.status === "ended") return;
    this.autoNavCount = 0, wr(
      this.doc,
      this.session,
      {
        id: Ja("evt"),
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
    const l = this.activeInputActivityId;
    if (l) {
      const u = this.doc.activities[l];
      if (u?.kind === "tapClick")
        this.submitActivityInput(u.id, { kind: "tapObject", objectId: i });
      else if (u?.kind === "counting")
        this.submitActivityInput(u.id, { kind: "countTap", objectId: i });
      else if (u?.kind === "multipleChoice") {
        const d = u.config.options.find((m) => m.objectId === i);
        d && this.submitActivityInput(u.id, { kind: "selectOption", optionId: d.id });
      } else if (u?.kind === "interactiveStory") {
        const d = u.config.choices.find((m) => m.objectId === i);
        d && this.submitActivityInput(u.id, { kind: "chooseStory", choiceId: d.id });
      }
    }
  }
  evaluateVisuals() {
    return y1(
      this.doc,
      this.session.sceneId,
      this.session.sceneTimeMs,
      this.session.feedbackTimeMs,
      this.activeEventActions
    );
  }
}
function rg(r, i) {
  (i == null || i > r.length) && (i = r.length);
  for (var l = 0, u = Array(i); l < i; l++) u[l] = r[l];
  return u;
}
function k1(r) {
  if (Array.isArray(r)) return r;
}
function O1(r, i) {
  var l = r == null ? null : typeof Symbol < "u" && r[Symbol.iterator] || r["@@iterator"];
  if (l != null) {
    var u, d, m, y, b = [], x = !0, M = !1;
    try {
      if (m = (l = l.call(r)).next, i !== 0) for (; !(x = (u = m.call(l)).done) && (b.push(u.value), b.length !== i); x = !0) ;
    } catch (R) {
      M = !0, d = R;
    } finally {
      try {
        if (!x && l.return != null && (y = l.return(), Object(y) !== y)) return;
      } finally {
        if (M) throw d;
      }
    }
    return b;
  }
}
function w1() {
  throw new TypeError(\`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.\`);
}
function C1(r, i) {
  return k1(r) || O1(r, i) || R1(r, i) || w1();
}
function R1(r, i) {
  if (r) {
    if (typeof r == "string") return rg(r, i);
    var l = {}.toString.call(r).slice(8, -1);
    return l === "Object" && r.constructor && (l = r.constructor.name), l === "Map" || l === "Set" ? Array.from(r) : l === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(l) ? rg(r, i) : void 0;
  }
}
const Yg = Object.entries, N1 = Object.keys, lg = Object.setPrototypeOf, D1 = Object.isFrozen, Vg = Object.getPrototypeOf, Kg = Object.getOwnPropertyDescriptor;
let In = Object.freeze, hn = Object.seal, Sl = Object.create, Gg = typeof Reflect < "u" && Reflect, mf = Gg.apply, um = Gg.construct;
In || (In = function(i) {
  return i;
});
hn || (hn = function(i) {
  return i;
});
mf || (mf = function(i, l) {
  for (var u = arguments.length, d = new Array(u > 2 ? u - 2 : 0), m = 2; m < u; m++) d[m - 2] = arguments[m];
  return i.apply(l, d);
});
um || (um = function(i) {
  for (var l = arguments.length, u = new Array(l > 1 ? l - 1 : 0), d = 1; d < l; d++) u[d - 1] = arguments[d];
  return new i(...u);
});
const ji = Wt(Array.prototype.forEach), z1 = Wt(Array.prototype.lastIndexOf), sg = Wt(Array.prototype.pop), vo = Wt(Array.prototype.push), ug = Wt(Array.prototype.slice), I1 = Wt(Array.prototype.splice), lu = Array.isArray, Hh = hm(Set), qh = Wt(Set.prototype.add), yo = Wt(Set.prototype.has), j1 = Wt(Set.prototype.delete), B1 = hm(Map), og = Wt(Map.prototype.get), cg = Wt(Map.prototype.set), Rr = Wt(String.prototype.toLowerCase), Yh = Wt(String.prototype.toString), U1 = Wt(String.prototype.match), go = Wt(String.prototype.replace), Vh = Wt(String.prototype.indexOf), L1 = Wt(String.prototype.trim), H1 = Wt(Number.prototype.toString), q1 = Wt(Boolean.prototype.toString), fg = typeof BigInt > "u" ? null : Wt(BigInt.prototype.toString), dg = typeof Symbol > "u" ? null : Wt(Symbol.prototype.toString), oa = Wt(Object.prototype.hasOwnProperty), bo = Wt(Object.prototype.toString), Y1 = RegExp.prototype.test, An = function(i, l) {
  return i instanceof RegExp && (i.lastIndex = 0), mf(Y1, i, [l]);
}, er = hm(TypeError);
function Wt(r) {
  return function(i) {
    for (var l = arguments.length, u = new Array(l > 1 ? l - 1 : 0), d = 1; d < l; d++) u[d - 1] = arguments[d];
    return mf(r, i, u);
  };
}
function hm(r) {
  return function() {
    for (var i = arguments.length, l = new Array(i), u = 0; u < i; u++) l[u] = arguments[u];
    return um(r, l);
  };
}
function zt(r, i) {
  let l = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : Rr;
  if (lg && lg(r, null), !lu(i)) return r;
  let u = i.length;
  for (; u--; ) {
    let d = i[u];
    if (typeof d == "string") {
      const m = l(d);
      m !== d && (D1(i) || (i[u] = m), d = m);
    }
    r[d] = !0;
  }
  return r;
}
function V1(r) {
  for (let i = 0; i < r.length; i++) oa(r, i) || (r[i] = null);
  return r;
}
function pf(r) {
  const i = Sl(null);
  for (const u of Yg(r)) {
    var l = C1(u, 2);
    const d = l[0], m = l[1];
    oa(r, d) && (lu(m) ? i[d] = V1(m) : m && typeof m == "object" && m.constructor === Object ? i[d] = pf(m) : i[d] = m);
  }
  return i;
}
function xo(r) {
  const i = Sl(null), l = N1(r);
  let u = l.length;
  for (; u--; ) i[l[u]] = r[l[u]];
  return i;
}
function K1(r) {
  switch (typeof r) {
    case "string":
      return r;
    case "number":
      return H1(r);
    case "boolean":
      return q1(r);
    case "bigint":
      return fg ? fg(r) : "0";
    case "symbol":
      return dg ? dg(r) : "Symbol()";
    case "undefined":
      return bo(r);
    case "function":
    case "object": {
      if (r === null) return bo(r);
      const i = r, l = Fa(i, "toString");
      if (typeof l == "function") {
        const u = l(i);
        return typeof u == "string" ? u : bo(u);
      }
      return bo(r);
    }
    default:
      return bo(r);
  }
}
function Fa(r, i) {
  for (; r !== null; ) {
    const u = Kg(r, i);
    if (u) {
      if (u.get) return Wt(u.get);
      if (typeof u.value == "function") return Wt(u.value);
    }
    r = Vg(r);
  }
  function l() {
    return null;
  }
  return l;
}
function G1(r, i) {
  for (; r !== null; ) {
    const l = Kg(r, i);
    if (l) return l.get ? Wt(l.get) : null;
    r = Vg(r);
  }
  return null;
}
function X1(r) {
  if (!r) return !1;
  try {
    return An(r, ""), !0;
  } catch {
    return !1;
  }
}
const hg = In([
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
]), Kh = In([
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
]), Gh = In([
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
]), Z1 = In([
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
]), Xh = In([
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
]), Q1 = In([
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
]), mg = In(["#text"]), pg = In([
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
]), Zh = In([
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
]), vg = In([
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
]), $c = In([
  "xlink:href",
  "xml:id",
  "xlink:title",
  "xml:space",
  "xmlns:xlink"
]), $1 = hn(/{{[\\w\\W]*|^[\\w\\W]*}}/g), P1 = hn(/<%[\\w\\W]*|^[\\w\\W]*%>/g), F1 = hn(/\\\${[\\w\\W]*/g), yg = hn(/{{|}}|\\\${|<%|%>/), J1 = hn(/[^\\t\\n\\f\\r ]/), gg = hn(/\\u0000/g), W1 = hn(/^data-[\\-\\w.\\u00B7-\\uFFFF]+$/), eS = hn(/^aria-[\\-\\w]+$/), bg = hn(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\\-]+(?:[^a-z+.\\-:]|$))/i), tS = hn(/^(?:\\w+script|data):/i), nS = hn(/[\\u0000-\\u0020\\u00A0\\u1680\\u180E\\u2000-\\u2029\\u205F\\u3000]/g), aS = hn(/^html$/i), iS = hn(/^[a-z][.\\w]*(-[.\\w]+)+$/i), Qh = hn(/<[/\\w!]/g), rS = hn(/<[/\\w]/g), lS = hn(/<[/\\w]|^-?>|--!?>|<!-$/g), sS = hn(/<\\/no(script|embed|frames)/i), _g = hn(/\\/>/i), uS = hn(/((--!?|])>)|<\\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i), oS = hn(/^[\\r\\n\\t ]+/), sn = {
  element: 1,
  text: 3,
  processingInstruction: 7,
  comment: 8,
  document: 9,
  documentFragment: 11
}, cS = In(zt({}, [
  "style",
  "script",
  "xmp",
  "iframe",
  "noembed",
  "noframes",
  "plaintext",
  "noscript"
])), fS = In(zt({}, ["textarea", "title"])), dS = In(zt({}, [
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
])), hS = function() {
  return typeof window > "u" ? null : window;
}, mS = function(i, l) {
  if (typeof i != "object" || typeof i.createPolicy != "function") return null;
  let u = null;
  const d = "data-tt-policy-suffix";
  l && l.hasAttribute(d) && (u = l.getAttribute(d));
  const m = "dompurify" + (u ? "#" + u : "");
  try {
    return i.createPolicy(m, {
      createHTML(y) {
        return y;
      },
      createScriptURL(y) {
        return y;
      }
    });
  } catch {
    return console.warn("TrustedTypes policy " + m + " could not be created."), null;
  }
}, Sg = function() {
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
}, bl = function(i, l, u, d) {
  return oa(i, l) && lu(i[l]) ? zt(d.base ? xo(d.base) : {}, i[l], d.transform) : u;
}, $h = function(i, l, u) {
  const d = oa(i, l) ? i[l] : void 0;
  return d && typeof d == "object" ? pf(d) : u;
};
function Xg() {
  let r = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : hS();
  const i = (be) => Xg(be);
  if (i.version = "3.5.0", i.removed = [], !r || !r.document || r.document.nodeType !== sn.document || !r.Element)
    return i.isSupported = !1, i;
  let l = r.document;
  const u = l, d = u.currentScript, m = r.HTMLTemplateElement, y = r.Node, b = r.Element, x = r.NodeFilter, M = r.DOMParser, R = r.trustedTypes, S = b.prototype, C = Fa(S, "cloneNode"), D = Fa(S, "remove"), w = Fa(S, "removeChild"), K = Fa(S, "removeAttributeNode"), ce = Fa(S, "nextSibling"), he = Fa(S, "childNodes"), oe = Fa(S, "parentNode"), J = Fa(S, "shadowRoot"), we = Fa(S, "attributes"), qe = y && y.prototype ? Fa(y.prototype, "nodeType") : null, ze = y && y.prototype ? Fa(y.prototype, "nodeName") : null, Ae = y && y.prototype ? Fa(y.prototype, "ownerDocument") : null, _e = function(A) {
    return qe ? qe(A) : A.nodeType;
  }, Ge = function(A) {
    return ze ? ze(A) : A.nodeName;
  }, me = G1(S, "namespaceURI"), Qe = function(A) {
    return me ? me(A) : A.namespaceURI;
  }, ct = function(A) {
    return _e(A) === sn.element ? we(A) : null;
  };
  if (typeof m == "function") {
    const be = l.createElement("template");
    be.content && be.content.ownerDocument && (l = be.content.ownerDocument);
  }
  let gt, xt = "", Ye, pe = !1, Oe = 0;
  const V = function() {
    if (Oe > 0) throw er('A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.');
  }, Se = function(A) {
    V(), Oe++;
    try {
      return gt.createHTML(A);
    } finally {
      Oe--;
    }
  }, Ze = function(A) {
    return gt && Tl ? Se(A) : A;
  }, Bt = function(A) {
    V(), Oe++;
    try {
      return gt.createScriptURL(A);
    } finally {
      Oe--;
    }
  }, Pt = function() {
    return pe || (Ye = mS(R, d), pe = !0), Ye;
  }, Ft = l, j = Ft.implementation, de = Ft.createNodeIterator, He = Ft.createDocumentFragment, Ie = Ft.getElementsByTagName, mt = u.importNode;
  let Fe = Sg();
  i.isSupported = typeof Yg == "function" && typeof oe == "function" && j && j.createHTMLDocument !== void 0;
  const _t = $1, je = P1, tt = F1, En = W1, Bi = eS, ca = tS, un = nS, en = iS;
  let Nt = bg, ve = null;
  const Sa = zt({}, [
    ...hg,
    ...Kh,
    ...Gh,
    ...Xh,
    ...mg
  ]);
  let Tt = null;
  const Ut = zt({}, [
    ...pg,
    ...Zh,
    ...vg,
    ...$c
  ]);
  let ft = null, mn = null, yi = null;
  const Zt = Object.seal(Sl(null, {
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
  let gi = !0, bi = !0, na = !1, Wa = !0, Gn = !1, Mn = !0, Ua = !1, xa = !1, _i = null, ei = null, jr = !1, Si = !1, kn = !1, Tl = !1, La = !0, ir = !1;
  const rr = "user-content-";
  let xi = !0, Ui = !1, aa = null, Xn = null, Zn = !1, tn = null;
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
  let Ce = null;
  const Li = zt({}, [
    "audio",
    "video",
    "img",
    "source",
    "image",
    "track"
  ]);
  let ti = null;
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
  ]), Te = "http://www.w3.org/1998/Math/MathML", Ha = "http://www.w3.org/2000/svg", qn = "http://www.w3.org/1999/xhtml";
  let Qn = qn, ni = !1, Ti = null;
  const Br = zt({}, [
    Te,
    Ha,
    qn
  ], Yh), ou = In(zt({}, [
    "mi",
    "mo",
    "mn",
    "ms",
    "mtext"
  ]));
  let Ur = null;
  const ai = In(zt({}, ["annotation-xml"]));
  let ia = null;
  const Al = In(Sl(null)), us = zt({}, [
    "title",
    "style",
    "font",
    "a",
    "script"
  ]);
  let Ai = null;
  const os = ["application/xhtml+xml", "text/html"], Hi = "text/html";
  let at = null, Qt = null, sr = null;
  const ra = l.createElement("form"), nn = function(A) {
    return A instanceof RegExp || A instanceof Function;
  }, on = function() {
    let A = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    (!A || typeof A != "object") && (A = {}), A = pf(A), Ai = os.indexOf(A.PARSER_MEDIA_TYPE) === -1 ? Hi : A.PARSER_MEDIA_TYPE, at = Ai === "application/xhtml+xml" ? Yh : Rr, ve = bl(A, "ALLOWED_TAGS", Sa, { transform: at }), Tt = bl(A, "ALLOWED_ATTR", Ut, { transform: at }), Ti = bl(A, "ALLOWED_NAMESPACES", Br, { transform: Yh }), ti = bl(A, "ADD_URI_SAFE_ATTR", lr, {
      transform: at,
      base: lr
    }), Ce = bl(A, "ADD_DATA_URI_TAGS", Li, {
      transform: at,
      base: Li
    }), tn = bl(A, "FORBID_CONTENTS", bn, { transform: at }), mn = bl(A, "FORBID_TAGS", Sl(null), { transform: at }), yi = bl(A, "FORBID_ATTR", Sl(null), { transform: at }), Zn = oa(A, "USE_PROFILES") ? A.USE_PROFILES && typeof A.USE_PROFILES == "object" ? pf(A.USE_PROFILES) : A.USE_PROFILES : !1, gi = A.ALLOW_ARIA_ATTR !== !1, bi = A.ALLOW_DATA_ATTR !== !1, na = A.ALLOW_UNKNOWN_PROTOCOLS || !1, Wa = A.ALLOW_SELF_CLOSE_IN_ATTR !== !1, Gn = A.SAFE_FOR_TEMPLATES || !1, Mn = A.SAFE_FOR_XML !== !1, Ua = A.WHOLE_DOCUMENT || !1, Si = A.RETURN_DOM || !1, kn = A.RETURN_DOM_FRAGMENT || !1, Tl = A.RETURN_TRUSTED_TYPE || !1, jr = A.FORCE_BODY || !1, La = A.SANITIZE_DOM !== !1, ir = A.SANITIZE_NAMED_PROPS || !1, xi = A.KEEP_CONTENT !== !1, Ui = A.IN_PLACE || !1, Nt = X1(A.ALLOWED_URI_REGEXP) ? A.ALLOWED_URI_REGEXP : bg, Qn = typeof A.NAMESPACE == "string" ? A.NAMESPACE : qn, Ur = $h(A, "MATHML_TEXT_INTEGRATION_POINTS", ou), ia = $h(A, "HTML_INTEGRATION_POINTS", ai);
    const B = $h(A, "CUSTOM_ELEMENT_HANDLING", Al);
    if (ft = Sl(null), oa(B, "tagNameCheck") && nn(B.tagNameCheck) && (ft.tagNameCheck = B.tagNameCheck), oa(B, "attributeNameCheck") && nn(B.attributeNameCheck) && (ft.attributeNameCheck = B.attributeNameCheck), oa(B, "allowCustomizedBuiltInElements") && typeof B.allowCustomizedBuiltInElements == "boolean" && (ft.allowCustomizedBuiltInElements = B.allowCustomizedBuiltInElements), hn(ft), Gn && (bi = !1), kn && (Si = !0), Zn && ((oa(A, "ALLOWED_TAGS") || oa(A, "ALLOWED_ATTR")) && typeof console < "u" && typeof console.warn == "function" && console.warn("DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together."), ve = zt({}, mg), Tt = Sl(null), Zn.html === !0 && (zt(ve, hg), zt(Tt, pg)), Zn.svg === !0 && (zt(ve, Kh), zt(Tt, Zh), zt(Tt, $c)), Zn.svgFilters === !0 && (zt(ve, Gh), zt(Tt, Zh), zt(Tt, $c)), Zn.mathMl === !0 && (zt(ve, Xh), zt(Tt, vg), zt(Tt, $c))), Zt.tagCheck = null, Zt.attributeCheck = null, oa(A, "ADD_TAGS") && (typeof A.ADD_TAGS == "function" ? Zt.tagCheck = A.ADD_TAGS : lu(A.ADD_TAGS) && (ve === Sa && (ve = xo(ve)), zt(ve, A.ADD_TAGS, at))), oa(A, "ADD_ATTR") && (typeof A.ADD_ATTR == "function" ? Zt.attributeCheck = A.ADD_ATTR : lu(A.ADD_ATTR) && (Tt === Ut && (Tt = xo(Tt)), zt(Tt, A.ADD_ATTR, at))), oa(A, "ADD_FORBID_CONTENTS") && lu(A.ADD_FORBID_CONTENTS) && (tn === bn && (tn = xo(tn)), zt(tn, A.ADD_FORBID_CONTENTS, at)), xi && (ve["#text"] = !0), Ua && zt(ve, [
      "html",
      "head",
      "body"
    ]), ve.table && (ve.tbody = !0, delete mn.tbody), A.TRUSTED_TYPES_POLICY) {
      if (typeof A.TRUSTED_TYPES_POLICY.createHTML != "function") throw er('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');
      if (typeof A.TRUSTED_TYPES_POLICY.createScriptURL != "function") throw er('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');
      const P = gt;
      gt = A.TRUSTED_TYPES_POLICY;
      try {
        xt = Se("");
      } catch (ae) {
        throw gt = P, ae;
      }
    } else A.TRUSTED_TYPES_POLICY === null ? (gt = void 0, xt = "") : (gt === void 0 && (gt = Pt()), gt && typeof xt == "string" && (xt = Se("")));
    Qt = In(A);
  }, Ei = zt({}, [
    ...Kh,
    ...Gh,
    ...Z1
  ]), Ta = zt({}, [...Xh, ...Q1]), qi = function(A, B, P) {
    return B === qn ? A === "svg" : B === Te ? A === "svg" && (P === "annotation-xml" || Ur[P]) : !!Ei[A];
  }, ii = function(A, B, P) {
    return B === qn ? A === "math" : B === Ha ? A === "math" && ia[P] : !!Ta[A];
  }, ur = function(A, B, P) {
    return B === Ha && !ia[P] || B === Te && !Ur[P] ? !1 : !Ta[A] && (us[A] || !Ei[A]);
  }, or = function(A) {
    const B = Qe(A), P = Rr(Ge(A)), ae = oe(A);
    let Ee = Qn, $e = "template";
    return ae && _e(ae) === sn.element && (Ee = Qe(ae), $e = Rr(Ge(ae))), Ti[B] ? B === Ha ? qi(P, Ee, $e) : B === Te ? ii(P, Ee, $e) : B === qn ? ur(P, Ee, $e) : Ai === "application/xhtml+xml" : !1;
  }, fa = function(A) {
    vo(i.removed, { element: A }), Lr(A);
    try {
      oe(A).removeChild(A);
    } catch {
      if (D(A), !oe(A)) throw er("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place");
    }
  }, la = function(A, B, P) {
    try {
      K(A, B);
    } catch {
      try {
        A.removeAttribute(P);
      } catch {
      }
    }
  }, ri = function(A) {
    ht(A);
    const B = he(A);
    B && ji(ug(B), (P) => {
      try {
        w(A, P);
      } catch {
      }
    }), _e(A) === sn.element && li(A, !1);
  }, _n = function(A, B, P) {
    if (!P) try {
      P = B.getAttributeNode(A);
    } catch {
      P = null;
    }
    if (vo(i.removed, {
      attribute: P || null,
      from: B
    }), P) la(B, P, A);
    else try {
      B.removeAttribute(A);
    } catch {
    }
    if (A === "is")
      if (Si || kn) try {
        fa(B);
      } catch {
      }
      else try {
        B.setAttribute(A, "");
      } catch {
      }
  }, li = function(A, B) {
    const P = we(A);
    if (P)
      for (let ae = P.length - 1; ae >= 0; --ae) {
        const Ee = P[ae], $e = Ee && Ee.name;
        typeof $e == "string" && !(B && Tt[at($e)]) && la(A, Ee, $e);
      }
  }, Aa = function(A, B) {
    let P = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !1;
    const ae = [A];
    for (; ae.length > 0; ) {
      const Ee = ae.pop();
      if (B(Ee) === !1) continue;
      if (P && _e(Ee) === sn.element) {
        const Be = J(Ee);
        Ya(Be) && ae.push(Be);
      }
      const $e = he(Ee);
      if ($e) for (let Be = $e.length - 1; Be >= 0; --Be) ae.push($e[Be]);
    }
  }, ht = function(A) {
    Aa(A, (B) => {
      _e(B) === sn.element && li(B, !0);
    });
  }, Yi = function(A) {
    const B = [];
    return Aa(A, (P) => {
      B.push(P);
    }, !0), B;
  }, El = function(A, B) {
    const P = Hh();
    ji(Yi(A), (ae) => {
      _e(ae) === sn.element && qh(P, ae);
    }), ji(B, (ae) => {
      _e(ae) === sn.element && !yo(P, ae) && li(ae, !0);
    });
  }, qa = function(A, B) {
    let P = !1;
    return ji(i.removed, (ae) => {
      ae.element && (P = P || ae.element === A, ht(ae.element));
    }), El(A, B), P;
  }, da = function(A, B) {
    ri(A), qa(A, B);
  }, jn = 8, cs = function(A, B) {
    const P = aa;
    let ae = null;
    const Ee = () => (ae || (ae = Hh(), ji(B, ($e) => {
      qh(ae, $e);
    })), ae);
    for (let $e = 0; ; $e++) {
      const Be = Yi(A), Ot = [A];
      let Bn = !1;
      if (ji(Be, (Un) => {
        _e(Un) === sn.documentFragment ? vo(Ot, Un) : !Bn && !yo(P, Un) && (Bn = yo(Ee(), Un));
      }), !Bn) return;
      if ($e >= jn) throw er("the tree kept changing during in-place sanitization; refusing to return it");
      ji(Ot, (Un, pn) => {
        Ml(Un, pn > 0, A, Ee());
      });
    }
  }, Ml = function(A, B, P, ae) {
    const Ee = Ea(A);
    let $e;
    for (; $e = Ee.nextNode(); )
      !yo(ae, $e) || yo(aa, $e) || (B && On(Fe.uponSanitizeShadowNode, $e, null), oi($e, P));
  }, cr = function(A) {
    if (!aa) return;
    qh(aa, A);
    const B = og(Xn, A);
    if (B !== void 0) {
      if (B >= jn) throw er("the tree kept changing during in-place sanitization; refusing to return it");
      cg(Xn, A, B + 1);
    }
  }, Lr = function(A) {
    aa && (j1(aa, A), og(Xn, A) === void 0 && cg(Xn, A, 0));
  }, St = function(A, B) {
    return Mn ? A === "patchsrc" ? !0 : A === "for" && B !== "label" && B !== "output" : !1;
  }, si = function(A) {
    Mn && Aa(A, (B) => {
      const P = _e(B);
      if (P === sn.processingInstruction || P === sn.comment && An(rS, B.data)) {
        try {
          D(B);
        } catch {
        }
        return !1;
      }
      if (P === sn.element) {
        const ae = B, Ee = at(Ge(B));
        try {
          ae.hasAttribute && ae.hasAttribute("patchsrc") && ae.removeAttribute("patchsrc"), ae.hasAttribute && ae.hasAttribute("for") && St("for", Ee) && ae.removeAttribute("for");
        } catch {
        }
      }
      return !0;
    });
  }, Vi = function(A) {
    let B = null, P = null;
    if (jr) A = "<remove></remove>" + A;
    else {
      const $e = U1(A, oS);
      P = $e && $e[0];
    }
    Ai === "application/xhtml+xml" && Qn === qn && (A = '<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>' + A + "</body></html>");
    const ae = gt ? Se(A) : A;
    if (Qn === qn) try {
      B = new M().parseFromString(ae, Ai);
    } catch {
    }
    if (!B || !B.documentElement) {
      B = j.createDocument(Qn, "template", null);
      try {
        B.documentElement.innerHTML = ni ? xt : ae;
      } catch {
      }
    }
    const Ee = B.body || B.documentElement;
    return A && P && Ee.insertBefore(l.createTextNode(P), Ee.childNodes[0] || null), Qn === qn ? Ie.call(B, Ua ? "html" : "body")[0] : Ua ? B.documentElement : Ee;
  }, Ea = function(A) {
    let B = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
    const P = Ae ? Ae(A) : A.ownerDocument;
    return de.call(P || A, A, (B ? 0 : x.SHOW_ELEMENT) | x.SHOW_COMMENT | x.SHOW_TEXT | x.SHOW_PROCESSING_INSTRUCTION | x.SHOW_CDATA_SECTION, null);
  }, $n = function(A) {
    return A = go(A, _t, " "), A = go(A, je, " "), A = go(A, tt, " "), A;
  }, nt = function(A) {
    var B;
    fr(A);
    const P = (B = A.querySelectorAll) === null || B === void 0 ? void 0 : B.call(A, "template");
    P && ji(P, (ae) => {
      Ya(ae.content) && nt(ae.content);
    });
  }, fs = "table,tbody,thead,tfoot,tr,colgroup", cu = zt({}, [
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
  ]), Hr = function(A) {
    var B;
    if (Ai === "application/xhtml+xml") return;
    const P = (B = A.querySelectorAll) === null || B === void 0 ? void 0 : B.call(A, fs);
    !P || P.length === 0 || ji(P, (ae) => {
      ji(ug(he(ae)), (Ee) => {
        const $e = _e(Ee);
        if (!($e === sn.text ? An(J1, Ee.data) : $e === sn.element && !cu[Rr(Ge(Ee))])) return;
        let Be = ae;
        for (; Be && Rr(Ge(Be)) !== "table"; ) Be = Be === A ? null : oe(Be);
        const Ot = Be && Be !== A ? oe(Be) : null;
        if (Ot) try {
          Ot.insertBefore(Ee, Be);
        } catch {
        }
      });
    });
  }, fr = function(A) {
    Hr(A), A.normalize();
    const B = Ea(A, !0);
    let P = null, ae = B.nextNode();
    for (; ae; ) {
      let Ee = ae.data;
      if (An(gg, Ee) && (Ee = go(Ee, gg, ""), ae.data = Ee), An(yg, Ee) && (Ee = $n(Ee), ae.data = Ee), Ee && _e(ae) === sn.text) {
        if (P) {
          const $e = P.data, Be = $e[$e.length - 1] + Ee[0];
          An(yg, Be) && (P.data = $n($e + Ee[0]));
        }
        P = ae;
      }
      ae = B.nextNode();
    }
  }, Mi = function(A) {
    const B = ze ? ze(A) : null;
    return typeof B != "string" || at(B) !== "form" ? !1 : typeof A.nodeName != "string" || typeof A.textContent != "string" || typeof A.removeChild != "function" || A.attributes !== we(A) || typeof A.removeAttribute != "function" || typeof A.removeAttributeNode != "function" || typeof A.getAttributeNode != "function" || typeof A.setAttribute != "function" || typeof A.namespaceURI != "string" || typeof A.insertBefore != "function" || typeof A.hasChildNodes != "function" || A.nodeType !== qe(A) || A.childNodes !== he(A);
  }, Sn = function(A) {
    if (!qe || typeof A != "object" || A === null) return null;
    try {
      const B = qe(A);
      return typeof B == "number" ? B : null;
    } catch {
      return null;
    }
  }, Ya = function(A) {
    return Sn(A) === sn.documentFragment;
  }, ki = function(A) {
    return Sn(A) !== null;
  };
  function On(be, A, B) {
    be.length !== 0 && ji(be, (P) => {
      P.call(i, A, B, Qt);
    });
  }
  const Ma = function(A, B) {
    const P = !!dS[B], ae = !!cS[B];
    return !P && !ae && !fS[B] || Qe(A) !== qn ? !1 : P ? A.hasChildNodes() : ki(A.firstElementChild) ? !0 : ae && typeof A.textContent == "string" && An(Qh, A.textContent);
  }, ds = function(A, B, P) {
    return !!(Mn && P === sn.element && A.hasChildNodes() && !ki(A.firstElementChild) && An(Qh, A.textContent) && An(Qh, A.innerHTML) || Mn && P === sn.element && Ma(A, B) || P === sn.processingInstruction || Mn && P === sn.comment && An(lS, A.data));
  }, ka = function(A, B) {
    if (A instanceof RegExp) return An(A, B);
    if (A instanceof Function) {
      for (var P = arguments.length, ae = new Array(P > 2 ? P - 2 : 0), Ee = 2; Ee < P; Ee++) ae[Ee - 2] = arguments[Ee];
      return !!A(B, ...ae);
    }
    return !1;
  }, ui = function(A, B, P) {
    if (!mn[B] && kl(B) && ka(ft.tagNameCheck, B)) return !1;
    if (xi && !tn[B] && !tn[Rr(B)]) {
      const ae = oe(A), Ee = he(A);
      if (Ee && ae) {
        const $e = Ee.length;
        for (let Be = $e - 1; Be >= 0; --Be) {
          const Ot = A === P ? C(Ee[Be], !0) : Ee[Be];
          ae.insertBefore(Ot, ce(A));
        }
      }
    }
    return fa(A), !0;
  }, qr = function(A, B, P, ae) {
    return A.length === 0 ? B : B === P || B === ae ? xo(B) : B;
  }, Ki = function(A, B) {
    return A === B || oe(A) !== null ? !1 : (Ui && ht(A), Lr(A), !0);
  }, dr = function(A, B) {
    if (cr(A), On(Fe.beforeSanitizeElements, A, null), Ki(A, B)) return !0;
    if (Mi(A))
      return fa(A), !0;
    const P = at(Ge(A)), ae = _e(A);
    if (ve = qr(Fe.uponSanitizeElement, ve, Sa, _i), On(Fe.uponSanitizeElement, A, {
      tagName: P,
      allowedTags: ve
    }), Ki(A, B)) return !0;
    if (ds(A, P, ae))
      return fa(A), !0;
    if ((mn[P] || !(Zt.tagCheck instanceof Function && Zt.tagCheck(P)) && !ve[P]) && ui(A, P, B)) return !0;
    if (ae === sn.element && !or(A) || (P === "noscript" || P === "noembed" || P === "noframes") && An(sS, A.innerHTML))
      return fa(A), !0;
    if (Gn && ae === sn.text) {
      const Ee = A.textContent, $e = $n(Ee);
      Ee !== $e && (vo(i.removed, { element: A.cloneNode() }), A.textContent = $e);
    }
    return On(Fe.afterSanitizeElements, A, null), Ki(A, B);
  }, hr = function(A, B, P) {
    if (yi[B] || St(B, A) || La && (B === "id" || B === "name") && (P in l || P in ra)) return !1;
    const ae = Tt[B] || Zt.attributeCheck instanceof Function && Zt.attributeCheck(B, A);
    if (bi && An(En, B) || gi && An(Bi, B)) return !0;
    if (!ae) return kl(A) && ka(ft.tagNameCheck, A) && ka(ft.attributeNameCheck, B, A) || B === "is" && ft.allowCustomizedBuiltInElements && ka(ft.tagNameCheck, P);
    if (ti[B]) return !0;
    const Ee = go(P, un, "");
    return An(Nt, Ee) || (B === "src" || B === "xlink:href" || B === "href") && A !== "script" && Vh(P, "data:") === 0 && Ce[A] || na && !An(ca, Ee) ? !0 : !P;
  }, Yr = zt({}, [
    "annotation-xml",
    "color-profile",
    "font-face",
    "font-face-format",
    "font-face-name",
    "font-face-src",
    "font-face-uri",
    "missing-glyph"
  ]), kl = function(A) {
    return !Yr[Rr(A)] && An(en, A);
  }, Vr = function(A, B, P, ae) {
    if (gt && typeof R == "object" && typeof R.getAttributeType == "function" && !P) switch (R.getAttributeType(A, B)) {
      case "TrustedHTML":
        return Se(ae);
      case "TrustedScriptURL":
        return Bt(ae);
    }
    return ae;
  }, ha = function(A, B, P, ae) {
    try {
      return P ? A.setAttributeNS(P, B, ae) : A.setAttribute(B, ae), Mi(A) ? (fa(A), !1) : !0;
    } catch {
      return _n(B, A), !1;
    }
  }, Kr = function(A, B) {
    return Mn && An(uS, B) ? !0 : Rr(A) === "attributename" && Vh(B, "href") !== -1;
  }, Ol = function(A, B) {
    if (On(Fe.beforeSanitizeAttributes, A, null), Ki(A, B)) return;
    const P = ct(A);
    if (!P || Mi(A)) return;
    Tt = qr(Fe.uponSanitizeAttribute, Tt, Ut, ei);
    const ae = {
      attrName: "",
      attrValue: "",
      keepAttr: !0,
      allowedAttributes: Tt,
      forceKeepAttr: void 0
    };
    let Ee = P.length;
    const $e = at(Ge(A));
    for (; Ee--; ) {
      const Be = P[Ee];
      if (!Be) continue;
      const Ot = Be.name, Bn = Be.namespaceURI, Un = Be.value, pn = at(Ot), an = Un;
      let jt = Ot === "value" ? an : L1(an), Oa = !1;
      if (ae.attrName = pn, ae.attrValue = jt, ae.keepAttr = !0, ae.forceKeepAttr = void 0, On(Fe.uponSanitizeAttribute, A, ae), jt = ae.attrValue, ir && (pn === "id" || pn === "name") && Vh(jt, rr) !== 0 && (_n(Ot, A, Be), jt = rr + jt, Oa = !0), Kr(Ot, jt)) {
        _n(Ot, A, Be);
        continue;
      }
      if (!ae.forceKeepAttr) {
        if (!ae.keepAttr) {
          _n(Ot, A, Be);
          continue;
        }
        if (!Wa && An(_g, jt)) {
          _n(Ot, A, Be);
          continue;
        }
        if (Gn && (jt = $n(jt)), !hr($e, pn, jt)) {
          _n(Ot, A, Be);
          continue;
        }
        jt = Vr($e, pn, Bn, jt), jt !== an && ha(A, Ot, Bn, jt) && Oa && sg(i.removed);
      }
    }
    On(Fe.afterSanitizeAttributes, A, null), Ki(A, B);
  }, oi = function(A, B) {
    dr(A, B), Ol(A, B), Ya(A.content) && cn(A.content);
  }, cn = function(A) {
    let B = null;
    const P = Ea(A);
    for (On(Fe.beforeSanitizeShadowDOM, A, null); B = P.nextNode(); )
      if (On(Fe.uponSanitizeShadowNode, B, null), oi(B, A), _e(B) === sn.element) {
        const ae = J(B);
        Ya(ae) && (Va(ae), cn(ae));
      }
    Gn && fr(A), On(Fe.afterSanitizeShadowDOM, A, null);
  }, Va = function(A) {
    const B = [{
      node: A,
      shadow: null
    }];
    for (; B.length > 0; ) {
      const P = B.pop();
      if (P.shadow) {
        cn(P.shadow);
        continue;
      }
      const ae = P.node, Ee = _e(ae) === sn.element, $e = he(ae);
      if ($e) for (let Be = $e.length - 1; Be >= 0; --Be) B.push({
        node: $e[Be],
        shadow: null
      });
      if (Ee) {
        const Be = ze ? ze(ae) : null;
        if (typeof Be == "string" && at(Be) === "template") {
          const Ot = ae.content;
          Ya(Ot) && B.push({
            node: Ot,
            shadow: null
          });
        }
      }
      if (Ee) {
        const Be = J(ae);
        Ya(Be) && B.push({
          node: null,
          shadow: Be
        }, {
          node: Be,
          shadow: null
        });
      }
    }
  }, wl = function(A) {
    let B = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, P = null, ae = null, Ee = null, $e = null;
    if (ni = !A, ni && (A = "<!-->"), typeof A != "string" && !ki(A) && (A = K1(A), typeof A != "string"))
      throw er("dirty is not a string, aborting");
    if (!i.isSupported) return A;
    xa ? (ve = _i, Tt = ei) : on(B), sr = Qt, i.removed = [];
    const Be = Ui && typeof A != "string" && ki(A);
    let Ot = [];
    const Bn = aa, Un = Xn;
    if (Be) {
      si(A), Ot = Yi(A);
      const jt = Ge(A);
      if (typeof jt == "string") {
        const Oa = at(jt);
        if (!ve[Oa] || mn[Oa])
          throw da(A, Ot), er("root node is forbidden and cannot be sanitized in-place");
      }
      if (Mi(A))
        throw da(A, Ot), er("root node is clobbered and cannot be sanitized in-place");
      aa = Hh(), Xn = B1();
    } else if (ki(A))
      P = Vi("<!---->"), ae = P.ownerDocument.importNode(A, !0), ae.nodeType === sn.element && ae.nodeName === "BODY" || ae.nodeName === "HTML" ? P = ae : P.appendChild(ae), Va(P);
    else {
      if (!Si && !Gn && !Ua && A.indexOf("<") === -1) return Ze(A);
      if (P = Vi(A), !P) return Si ? null : Tl ? xt : "";
    }
    P && jr && fa(P.firstChild);
    const pn = Be ? A : P;
    try {
      Be && Va(A);
      const jt = Ea(pn);
      for (; Ee = jt.nextNode(); ) oi(Ee, pn);
      Be && cs(A, Ot);
    } catch (jt) {
      throw Be && da(A, Ot), jt;
    } finally {
      aa = Bn, Xn = Un;
    }
    if (Be) {
      if (qa(A, Ot)) throw er("a node selected for removal could not be safely returned; refusing to sanitize in place");
      return Gn && nt(A), A;
    }
    if (Si) {
      if (Gn && nt(P), kn)
        for ($e = He.call(P.ownerDocument); P.firstChild; ) $e.appendChild(P.firstChild);
      else $e = P;
      return (Tt.shadowroot || Tt.shadowrootmode) && ($e = mt.call(u, $e, !0)), $e;
    }
    Gn && fr(P);
    let an = Ua ? P.outerHTML : P.innerHTML;
    return Ua && ve["!doctype"] && P.ownerDocument && P.ownerDocument.doctype && P.ownerDocument.doctype.name && An(aS, P.ownerDocument.doctype.name) && (an = "<!DOCTYPE " + P.ownerDocument.doctype.name + \`>
\` + an), Ze(an);
  };
  return i.sanitize = function(be) {
    let A = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
    const B = sr, P = ve, ae = Tt, Ee = i.removed;
    sr = null;
    try {
      return wl(be, A);
    } finally {
      sr = B, B && (xa || on(B), ve = P, Tt = ae, i.removed = Ee);
    }
  }, i.setConfig = function() {
    let be = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    on(be), xa = !0, _i = ve, ei = Tt;
  }, i.clearConfig = function() {
    Qt = null, xa = !1, _i = null, ei = null, gt = Ye, xt = "";
  }, i.isValidAttribute = function(be, A, B) {
    Qt || on({});
    const P = at(be), ae = at(A);
    return typeof B == "string" && (Kr(A, B) || !Wa && An(_g, B)) ? !1 : hr(P, ae, B);
  }, i.addHook = function(be, A) {
    typeof A == "function" && oa(Fe, be) && vo(Fe[be], A);
  }, i.removeHook = function(be, A) {
    if (oa(Fe, be)) {
      if (A !== void 0) {
        const B = z1(Fe[be], A);
        return B === -1 ? void 0 : I1(Fe[be], B, 1)[0];
      }
      return sg(Fe[be]);
    }
  }, i.removeHooks = function(be) {
    oa(Fe, be) && (Fe[be] = []);
  }, i.removeAllHooks = function() {
    Fe = Sg();
  }, i;
}
Xg();
function pS(r, i) {
  const l = /<svg\\b([^>]*)>/i.exec(r), u = r.lastIndexOf("</svg>");
  if (!l || u < 0) return null;
  const d = l[1] ?? "";
  let m = r.slice(l.index + l[0].length, u), y = 0, b = 0;
  const x = /\\bviewBox\\s*=\\s*(['"])([^'"]+)\\1/i.exec(d);
  if (x) {
    const C = x[2].trim().split(/[\\s,]+/).map(Number);
    C.length === 4 && Number.isFinite(C[0]) && Number.isFinite(C[1]) && (y = -C[0], b = -C[1]);
  }
  const M = /* @__PURE__ */ new Set();
  if (m.replace(/\\bid\\s*=\\s*(['"])([^'"]+)\\1/gi, (C, D, w) => (M.add(w), C)), M.size > 0) {
    const C = i.replace(/[^a-zA-Z0-9_-]/g, "_");
    for (const D of M) {
      const w = D.replace(/[.*+?^\${}()|[\\]\\\\]/g, "\\\\$&"), K = \`\${C}_\${D}\`;
      m = m.replace(new RegExp(\`(\\\\bid\\\\s*=\\\\s*['"])\${w}(['"])\`, "g"), \`$1\${K}$2\`).replace(new RegExp(\`url\\\\(\\\\s*#\${w}\\\\s*\\\\)\`, "g"), \`url(#\${K})\`).replace(new RegExp(\`(\\\\b(?:xlink:)?href\\\\s*=\\\\s*['"])#\${w}(['"])\`, "g"), \`$1#\${K}$2\`);
    }
  }
  const R = /\\bfill\\s*=\\s*(['"])([^'"]+)\\1/i.exec(d), S = /\\bstyle\\s*=\\s*(['"])([^'"]+)\\1/i.exec(d);
  return {
    innerHtml: m,
    translateX: y,
    translateY: b,
    rootFill: R?.[2],
    rootStyle: S?.[2]
  };
}
const _o = /* @__PURE__ */ new Map();
function vS(r, i) {
  if (!r.sourceSvg) return null;
  const l = \`\${r.id}:\${r.revision}:\${i}\`;
  if (_o.has(l))
    return _o.get(l) ?? null;
  const u = pS(r.sourceSvg, i);
  return _o.size > 400 && _o.clear(), _o.set(l, u), u;
}
function yS(r, i, l, u) {
  if (i.kind !== "character" && i.kind !== "artwork" && i.kind !== "image")
    return;
  if (u && u.objectId === i.id && r.poses[u.poseId])
    return u.poseId;
  if (l?.poseId && r.poses[l.poseId])
    return l.poseId;
  if ("poseOverrideId" in i && i.poseOverrideId && r.poses[i.poseOverrideId])
    return i.poseOverrideId;
  const d = r.assets[l?.overrideAssetId ?? i.assetId];
  if (d && (d.kind === "character" || d.kind === "artwork" || d.kind === "image"))
    return d.defaultPoseId;
}
function gS(r, i, l) {
  if (l) {
    if (l.artworkId) {
      const u = r.artworks[l.artworkId];
      return u ? { kind: "artwork", artwork: u, pose: l } : { kind: "missing", reason: \`Missing artwork for pose "\${l.name}"\` };
    }
    return l.imageSource ? {
      kind: "image",
      source: l.imageSource,
      intrinsicSize: l.intrinsicSize,
      pose: l
    } : { kind: "missing", reason: \`Pose "\${l.name}" has no artwork source\` };
  }
  if (i?.kind === "character") {
    const u = r.artworks[i.originalArtworkId];
    return u ? { kind: "artwork", artwork: u } : { kind: "missing", reason: \`Missing original artwork for \${i.name}\` };
  }
  if (i?.kind === "artwork") {
    const u = r.artworks[i.artworkId];
    return u ? { kind: "artwork", artwork: u } : { kind: "missing", reason: \`Missing artwork for \${i.name}\` };
  }
  return i?.kind === "image" ? {
    kind: "image",
    source: i.source,
    intrinsicSize: i.intrinsicSize
  } : { kind: "missing", reason: "Missing asset" };
}
function xg(r, i) {
  return r ? r.kind === "solid" ? r.color : "url(#" + i + ")" : "none";
}
function Tg(r, i, l, u) {
  if (!r || r.kind === "solid") return null;
  const d = [...r.stops].sort((y, b) => y.offset - b.offset).map((y) => /* @__PURE__ */ G.jsx(
    "stop",
    {
      offset: y.offset,
      stopColor: y.color,
      stopOpacity: y.opacity
    },
    y.id
  )), m = r.units === "objectBoundingBox";
  return r.kind === "linearGradient" ? /* @__PURE__ */ G.jsx(
    "linearGradient",
    {
      id: i,
      gradientUnits: m ? "objectBoundingBox" : "userSpaceOnUse",
      x1: m ? r.start.x : l + r.start.x,
      y1: m ? r.start.y : u + r.start.y,
      x2: m ? r.end.x : l + r.end.x,
      y2: m ? r.end.y : u + r.end.y,
      children: d
    }
  ) : /* @__PURE__ */ G.jsx(
    "radialGradient",
    {
      id: i,
      gradientUnits: m ? "objectBoundingBox" : "userSpaceOnUse",
      cx: m ? r.start.x : l + r.start.x,
      cy: m ? r.start.y : u + r.start.y,
      r: Math.max(
        1e-3,
        Math.hypot(r.end.x - r.start.x, r.end.y - r.start.y)
      ),
      children: d
    }
  );
}
const Zg = ({
  artwork: r,
  onSelectNode: i,
  selectedNodeIds: l = [],
  opacity: u = 1
}) => {
  const d = Fc.useId();
  if (r.sourceSvg && r.revision === 1 && !i) {
    const y = vS(r, d);
    if (y) {
      const b = y.translateX !== 0 || y.translateY !== 0 ? \`translate(\${y.translateX} \${y.translateY})\` : void 0;
      return /* @__PURE__ */ G.jsx(
        "g",
        {
          opacity: u,
          transform: b,
          fill: y.rootFill,
          dangerouslySetInnerHTML: { __html: y.innerHtml }
        },
        \`svg-\${r.id}-\${r.revision}-\${d}\`
      );
    }
  }
  const m = (y, b = u) => {
    const x = r.nodes[y];
    if (!x || !x.visible) return null;
    const M = d + "-fill-" + x.id, R = d + "-stroke-" + x.id, S = x.appearance.fills.find((Ye) => Ye.enabled), C = S ? xg(S.paint, M) : "none", D = S ? S.paint.opacity : 1, w = x.appearance.strokes.find(
      (Ye) => Ye.enabled !== !1
    ), K = w ? xg(w.paint, R) : "none", ce = w ? w.width : 0, { x: he, y: oe } = x.transform.position, { width: J, height: we } = x.transform.size, qe = he + J / 2, ze = oe + we / 2, Ae = x.transform.rotationDeg, _e = (x.transform.flipX ? -1 : 1) * (x.transform.scale?.x ?? 1), Ge = (x.transform.flipY ? -1 : 1) * (x.transform.scale?.y ?? 1), me = [];
    x.svgTransform && me.push(x.svgTransform), Ae && me.push(\`rotate(\${Ae} \${qe} \${ze})\`), (_e !== 1 || Ge !== 1) && me.push(
      \`translate(\${qe} \${ze}) scale(\${_e} \${Ge}) translate(\${-qe} \${-ze})\`
    );
    const Qe = me.length > 0 ? me.join(" ") : void 0, ct = l.includes(x.id), gt = i ? (Ye) => {
      Ye.stopPropagation(), i(x.id, Ye);
    } : void 0;
    if (x.kind === "group")
      return /* @__PURE__ */ G.jsx(
        "g",
        {
          transform: Qe,
          opacity: x.appearance.opacity * b,
          onMouseDown: gt,
          children: x.childIds.map((Ye) => m(Ye, 1))
        },
        x.id
      );
    let xt = null;
    if (x.kind === "shape") {
      const Ye = x.geometry;
      if (Ye.kind === "rectangle")
        xt = /* @__PURE__ */ G.jsx(
          "rect",
          {
            x: he,
            y: oe,
            width: J,
            height: we,
            rx: Ye.radius,
            fill: C,
            fillOpacity: D,
            stroke: K,
            strokeWidth: ce
          }
        );
      else if (Ye.kind === "ellipse")
        xt = /* @__PURE__ */ G.jsx(
          "ellipse",
          {
            cx: qe,
            cy: ze,
            rx: J / 2,
            ry: we / 2,
            fill: C,
            fillOpacity: D,
            stroke: K,
            strokeWidth: ce
          }
        );
      else if (Ye.kind === "polygon") {
        const pe = Ye.points.map((Oe) => \`\${he + Oe.x},\${oe + Oe.y}\`).join(" ");
        xt = /* @__PURE__ */ G.jsx(
          "polygon",
          {
            points: pe,
            fill: C,
            fillOpacity: D,
            stroke: K,
            strokeWidth: ce,
            strokeLinejoin: "round"
          }
        );
      } else if (Ye.kind === "star") {
        const pe = [], Oe = Math.max(3, Ye.points), V = Math.min(J, we) / 2, Se = V * Ye.innerRatio;
        for (let Ze = 0; Ze < Oe * 2; Ze++) {
          const Bt = Ze % 2 === 0 ? V : Se, Pt = Math.PI / Oe * Ze - Math.PI / 2;
          pe.push(\`\${qe + Math.cos(Pt) * Bt},\${ze + Math.sin(Pt) * Bt}\`);
        }
        xt = /* @__PURE__ */ G.jsx(
          "polygon",
          {
            points: pe.join(" "),
            fill: C,
            fillOpacity: D,
            stroke: K,
            strokeWidth: ce,
            strokeLinejoin: "round"
          }
        );
      } else if (Ye.kind === "line")
        xt = /* @__PURE__ */ G.jsx(
          "line",
          {
            x1: he + Ye.from.x,
            y1: oe + Ye.from.y,
            x2: he + Ye.to.x,
            y2: oe + Ye.to.y,
            stroke: K !== "none" ? K : C,
            strokeWidth: ce || 4,
            strokeLinecap: "round"
          }
        );
      else if (Ye.kind === "path") {
        const pe = Ye.segments.map((Oe) => {
          const V = Oe.command;
          return V.kind === "M" ? \`M \${he + V.to.x} \${oe + V.to.y}\` : V.kind === "L" ? \`L \${he + V.to.x} \${oe + V.to.y}\` : V.kind === "Q" ? \`Q \${he + V.control.x} \${oe + V.control.y} \${he + V.to.x} \${oe + V.to.y}\` : V.kind === "C" ? \`C \${he + V.control1.x} \${oe + V.control1.y} \${he + V.control2.x} \${oe + V.control2.y} \${he + V.to.x} \${oe + V.to.y}\` : "Z";
        }).join(" ");
        xt = /* @__PURE__ */ G.jsx(
          "path",
          {
            d: pe,
            fill: C,
            fillOpacity: D,
            fillRule: Ye.fillRule,
            stroke: K,
            strokeWidth: ce,
            strokeLinecap: w?.cap ?? "round",
            strokeLinejoin: w?.join ?? "round"
          }
        );
      }
    } else x.kind === "text" && (xt = /* @__PURE__ */ G.jsx(
      "text",
      {
        x: qe,
        y: ze,
        textAnchor: "middle",
        dominantBaseline: "central",
        fontFamily: x.style.fontFamily,
        fontSize: x.style.fontSize,
        fontWeight: x.style.fontWeight,
        fill: C,
        children: x.text.split(\`
\`).map((Ye, pe, Oe) => /* @__PURE__ */ G.jsx(
          "tspan",
          {
            x: qe,
            dy: pe ? x.style.fontSize * x.style.lineHeight : -(Oe.length - 1) * x.style.fontSize * x.style.lineHeight / 2,
            children: Ye || " "
          },
          pe
        ))
      }
    ));
    return /* @__PURE__ */ G.jsxs(
      "g",
      {
        transform: Qe,
        opacity: x.appearance.opacity * b,
        strokeOpacity: w?.paint.opacity,
        onMouseDown: gt,
        children: [
          (S?.paint.kind && S.paint.kind !== "solid" || w?.paint.kind && w.paint.kind !== "solid") && /* @__PURE__ */ G.jsxs("defs", { children: [
            Tg(S?.paint, M, he, oe),
            Tg(w?.paint, R, he, oe)
          ] }),
          xt,
          ct && /* @__PURE__ */ G.jsx(
            "rect",
            {
              x: he - 2,
              y: oe - 2,
              width: J + 4,
              height: we + 4,
              fill: "none",
              stroke: "var(--cs-accent)",
              strokeWidth: 2,
              strokeDasharray: "4 3"
            }
          )
        ]
      },
      x.id
    );
  };
  return /* @__PURE__ */ G.jsx("g", { children: r.rootNodeIds.map((y) => m(y, u)) });
}, Ag = (r) => {
  let i;
  const l = /* @__PURE__ */ new Set(), u = (M, R) => {
    const S = typeof M == "function" ? M(i) : M;
    if (!Object.is(S, i)) {
      const C = i;
      i = R ?? (typeof S != "object" || S === null) ? S : Object.assign({}, i, S), l.forEach((D) => D(i, C));
    }
  }, d = () => i, b = { setState: u, getState: d, getInitialState: () => x, subscribe: (M) => (l.add(M), () => l.delete(M)) }, x = i = r(u, d, b);
  return b;
}, bS = ((r) => r ? Ag(r) : Ag), _S = (r) => r;
function SS(r, i = _S) {
  const l = Fc.useSyncExternalStore(
    r.subscribe,
    Fc.useCallback(() => i(r.getState()), [r, i]),
    () => i(r.getInitialState())
  );
  return Fc.useDebugValue(l), l;
}
const Eg = (r) => {
  const i = bS(r), l = (u) => SS(i, u);
  return Object.assign(l, i), l;
}, xS = ((r) => r ? Eg(r) : Eg);
var Jc = { exports: {} }, TS = Jc.exports, Mg;
function AS() {
  return Mg || (Mg = 1, (function(r, i) {
    (function(l, u) {
      r.exports = u();
    })(TS, (function() {
      var l = function(c, f) {
        return l = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(h, p) {
          h.__proto__ = p;
        } || function(h, p) {
          for (var g in p) Object.prototype.hasOwnProperty.call(p, g) && (h[g] = p[g]);
        }, l(c, f);
      };
      function u(c, f) {
        if (typeof f != "function" && f !== null)
          throw new TypeError("Class extends value " + String(f) + " is not a constructor or null");
        l(c, f);
        function h() {
          this.constructor = c;
        }
        c.prototype = f === null ? Object.create(f) : (h.prototype = f.prototype, new h());
      }
      var d = function() {
        return d = Object.assign || function(f) {
          for (var h, p = 1, g = arguments.length; p < g; p++) {
            h = arguments[p];
            for (var _ in h) Object.prototype.hasOwnProperty.call(h, _) && (f[_] = h[_]);
          }
          return f;
        }, d.apply(this, arguments);
      };
      function m(c, f, h) {
        for (var p = 0, g = f.length, _; p < g; p++)
          (_ || !(p in f)) && (_ || (_ = Array.prototype.slice.call(f, 0, p)), _[p] = f[p]);
        return c.concat(_ || Array.prototype.slice.call(f));
      }
      typeof SuppressedError == "function" && SuppressedError;
      var y = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : Ib, b = Object.keys, x = Array.isArray;
      typeof Promise < "u" && !y.Promise && (y.Promise = Promise);
      function M(c, f) {
        return typeof f != "object" || b(f).forEach(function(h) {
          c[h] = f[h];
        }), c;
      }
      var R = Object.getPrototypeOf, S = {}.hasOwnProperty;
      function C(c, f) {
        return S.call(c, f);
      }
      function D(c, f) {
        typeof f == "function" && (f = f(R(c))), (typeof Reflect > "u" ? b : Reflect.ownKeys)(f).forEach(function(h) {
          K(c, h, f[h]);
        });
      }
      var w = Object.defineProperty;
      function K(c, f, h, p) {
        w(c, f, M(h && C(h, "get") && typeof h.get == "function" ? {
          get: h.get,
          set: h.set,
          configurable: !0
        } : { value: h, configurable: !0, writable: !0 }, p));
      }
      function ce(c) {
        return {
          from: function(f) {
            return c.prototype = Object.create(f.prototype), K(c.prototype, "constructor", c), {
              extend: D.bind(null, c.prototype)
            };
          }
        };
      }
      var he = Object.getOwnPropertyDescriptor;
      function oe(c, f) {
        var h = he(c, f), p;
        return h || (p = R(c)) && oe(p, f);
      }
      var J = [].slice;
      function we(c, f, h) {
        return J.call(c, f, h);
      }
      function qe(c, f) {
        return f(c);
      }
      function ze(c) {
        if (!c)
          throw new Error("Assertion Failed");
      }
      function Ae(c) {
        y.setImmediate ? setImmediate(c) : setTimeout(c, 0);
      }
      function _e(c, f) {
        return c.reduce(function(h, p, g) {
          var _ = f(p, g);
          return _ && (h[_[0]] = _[1]), h;
        }, {});
      }
      function Ge(c, f) {
        if (typeof f == "string" && C(c, f))
          return c[f];
        if (!f)
          return c;
        if (typeof f != "string") {
          for (var h = [], p = 0, g = f.length; p < g; ++p) {
            var _ = Ge(c, f[p]);
            h.push(_);
          }
          return h;
        }
        var E = f.indexOf(".");
        if (E !== -1) {
          var k = c[f.substr(0, E)];
          return k == null ? void 0 : Ge(k, f.substr(E + 1));
        }
      }
      function me(c, f, h) {
        if (!(!c || f === void 0) && !("isFrozen" in Object && Object.isFrozen(c)))
          if (typeof f != "string" && "length" in f) {
            ze(typeof h != "string" && "length" in h);
            for (var p = 0, g = f.length; p < g; ++p)
              me(c, f[p], h[p]);
          } else {
            var _ = f.indexOf(".");
            if (_ !== -1) {
              var E = f.substr(0, _), k = f.substr(_ + 1);
              if (k === "")
                h === void 0 ? x(c) && !isNaN(parseInt(E)) ? c.splice(E, 1) : delete c[E] : c[E] = h;
              else {
                var O = c[E];
                if (!O || !C(c, E)) {
                  if (h === void 0)
                    return;
                  O = c[E] = {};
                }
                me(O, k, h);
              }
            } else
              h === void 0 ? x(c) && !isNaN(parseInt(f)) ? c.splice(f, 1) : delete c[f] : c[f] = h;
          }
      }
      function Qe(c, f) {
        typeof f == "string" ? me(c, f, void 0) : "length" in f && [].map.call(f, function(h) {
          me(c, h, void 0);
        });
      }
      function ct(c) {
        var f = {};
        for (var h in c)
          C(c, h) && (f[h] = c[h]);
        return f;
      }
      var gt = [].concat;
      function xt(c) {
        return gt.apply([], c);
      }
      var Ye = "BigUint64Array,BigInt64Array,Array,Boolean,String,Date,RegExp,Blob,File,FileList,FileSystemFileHandle,FileSystemDirectoryHandle,ArrayBuffer,DataView,Uint8ClampedArray,ImageBitmap,ImageData,Map,Set,CryptoKey".split(",").concat(xt([8, 16, 32, 64].map(function(c) {
        return ["Int", "Uint", "Float"].map(function(f) {
          return f + c + "Array";
        });
      }))).filter(function(c) {
        return y[c];
      }), pe = new Set(Ye.map(function(c) {
        return y[c];
      }));
      function Oe(c) {
        var f = {};
        for (var h in c)
          if (C(c, h)) {
            var p = c[h];
            f[h] = !p || typeof p != "object" || pe.has(p.constructor) ? p : Oe(p);
          }
        return f;
      }
      var V = null;
      function Se(c) {
        V = /* @__PURE__ */ new WeakMap();
        var f = Ze(c);
        return V = null, f;
      }
      function Ze(c) {
        if (!c || typeof c != "object")
          return c;
        var f = V.get(c);
        if (f)
          return f;
        if (x(c)) {
          f = [], V.set(c, f);
          for (var h = 0, p = c.length; h < p; ++h)
            f.push(Ze(c[h]));
        } else if (pe.has(c.constructor))
          f = c;
        else {
          var g = R(c);
          f = g === Object.prototype ? {} : Object.create(g), V.set(c, f);
          for (var _ in c)
            C(c, _) && (f[_] = Ze(c[_]));
        }
        return f;
      }
      var Bt = {}.toString;
      function Pt(c) {
        return Bt.call(c).slice(8, -1);
      }
      var Ft = typeof Symbol < "u" ? Symbol.iterator : "@@iterator", j = typeof Ft == "symbol" ? function(c) {
        var f;
        return c != null && (f = c[Ft]) && f.apply(c);
      } : function() {
        return null;
      };
      function de(c, f) {
        var h = c.indexOf(f);
        return h >= 0 && c.splice(h, 1), h >= 0;
      }
      var He = {};
      function Ie(c) {
        var f, h, p, g;
        if (arguments.length === 1) {
          if (x(c))
            return c.slice();
          if (this === He && typeof c == "string")
            return [c];
          if (g = j(c)) {
            for (h = []; p = g.next(), !p.done; )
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
      var mt = typeof Symbol < "u" ? function(c) {
        return c[Symbol.toStringTag] === "AsyncFunction";
      } : function() {
        return !1;
      }, Fe = [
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
      ], je = Fe.concat(_t), tt = {
        VersionChanged: "Database version changed by other database connection",
        DatabaseClosed: "Database has been closed",
        Abort: "Transaction aborted",
        TransactionInactive: "Transaction has already completed or failed",
        MissingAPI: "IndexedDB API missing. Please visit https://tinyurl.com/y2uuvskb"
      };
      function En(c, f) {
        this.name = c, this.message = f;
      }
      ce(En).from(Error).extend({
        toString: function() {
          return this.name + ": " + this.message;
        }
      });
      function Bi(c, f) {
        return c + ". Errors: " + Object.keys(f).map(function(h) {
          return f[h].toString();
        }).filter(function(h, p, g) {
          return g.indexOf(h) === p;
        }).join(\`
\`);
      }
      function ca(c, f, h, p) {
        this.failures = f, this.failedKeys = p, this.successCount = h, this.message = Bi(c, f);
      }
      ce(ca).from(En);
      function un(c, f) {
        this.name = "BulkError", this.failures = Object.keys(f).map(function(h) {
          return f[h];
        }), this.failuresByPos = f, this.message = Bi(c, this.failures);
      }
      ce(un).from(En);
      var en = je.reduce(function(c, f) {
        return c[f] = f + "Error", c;
      }, {}), Nt = En, ve = je.reduce(function(c, f) {
        var h = f + "Error";
        function p(g, _) {
          this.name = h, g ? typeof g == "string" ? (this.message = "".concat(g).concat(_ ? \`
 \` + _ : ""), this.inner = _ || null) : typeof g == "object" && (this.message = "".concat(g.name, " ").concat(g.message), this.inner = g) : (this.message = tt[f] || h, this.inner = null);
        }
        return ce(p).from(Nt), c[f] = p, c;
      }, {});
      ve.Syntax = SyntaxError, ve.Type = TypeError, ve.Range = RangeError;
      var Sa = _t.reduce(function(c, f) {
        return c[f + "Error"] = ve[f], c;
      }, {});
      function Tt(c, f) {
        if (!c || c instanceof En || c instanceof TypeError || c instanceof SyntaxError || !c.name || !Sa[c.name])
          return c;
        var h = new Sa[c.name](f || c.message, c);
        return "stack" in c && K(h, "stack", {
          get: function() {
            return this.inner.stack;
          }
        }), h;
      }
      var Ut = je.reduce(function(c, f) {
        return ["Syntax", "Type", "Range"].indexOf(f) === -1 && (c[f + "Error"] = ve[f]), c;
      }, {});
      Ut.ModifyError = ca, Ut.DexieError = En, Ut.BulkError = un;
      function ft() {
      }
      function mn(c) {
        return c;
      }
      function yi(c, f) {
        return c == null || c === mn ? f : function(h) {
          return f(c(h));
        };
      }
      function Zt(c, f) {
        return function() {
          c.apply(this, arguments), f.apply(this, arguments);
        };
      }
      function gi(c, f) {
        return c === ft ? f : function() {
          var h = c.apply(this, arguments);
          h !== void 0 && (arguments[0] = h);
          var p = this.onsuccess, g = this.onerror;
          this.onsuccess = null, this.onerror = null;
          var _ = f.apply(this, arguments);
          return p && (this.onsuccess = this.onsuccess ? Zt(p, this.onsuccess) : p), g && (this.onerror = this.onerror ? Zt(g, this.onerror) : g), _ !== void 0 ? _ : h;
        };
      }
      function bi(c, f) {
        return c === ft ? f : function() {
          c.apply(this, arguments);
          var h = this.onsuccess, p = this.onerror;
          this.onsuccess = this.onerror = null, f.apply(this, arguments), h && (this.onsuccess = this.onsuccess ? Zt(h, this.onsuccess) : h), p && (this.onerror = this.onerror ? Zt(p, this.onerror) : p);
        };
      }
      function na(c, f) {
        return c === ft ? f : function() {
          var h = c.apply(this, arguments), p = arguments[0];
          M(p, h);
          var g = this.onsuccess, _ = this.onerror;
          this.onsuccess = null, this.onerror = null;
          var E = f.apply(this, arguments);
          return g && (this.onsuccess = this.onsuccess ? Zt(g, this.onsuccess) : g), _ && (this.onerror = this.onerror ? Zt(_, this.onerror) : _), h === void 0 ? E === void 0 ? void 0 : E : M(h, E);
        };
      }
      function Wa(c, f) {
        return c === ft ? f : function() {
          return f.apply(this, arguments) === !1 ? !1 : c.apply(this, arguments);
        };
      }
      function Gn(c, f) {
        return c === ft ? f : function() {
          var h = c.apply(this, arguments);
          if (h && typeof h.then == "function") {
            for (var p = this, g = arguments.length, _ = new Array(g); g--; )
              _[g] = arguments[g];
            return h.then(function() {
              return f.apply(p, _);
            });
          }
          return f.apply(this, arguments);
        };
      }
      var Mn = typeof location < "u" && /^(http|https):\\/\\/(localhost|127\\.0\\.0\\.1)/.test(location.href);
      function Ua(c, f) {
        Mn = c;
      }
      var xa = {}, _i = 100, ei = typeof Promise > "u" ? [] : (function() {
        var c = Promise.resolve();
        if (typeof crypto > "u" || !crypto.subtle)
          return [c, R(c), c];
        var f = crypto.subtle.digest("SHA-512", new Uint8Array([0]));
        return [f, R(f), c];
      })(), jr = ei[0], Si = ei[1], kn = ei[2], Tl = Si && Si.then, La = jr && jr.constructor, ir = !!kn;
      function rr() {
        queueMicrotask(Ur);
      }
      var xi = function(c, f) {
        Li.push([c, f]), aa && (rr(), aa = !1);
      }, Ui = !0, aa = !0, Xn = [], Zn = [], tn = mn, bn = {
        id: "global",
        global: !0,
        ref: 0,
        unhandleds: [],
        onunhandled: ft,
        pgp: !1,
        env: {},
        finalize: ft
      }, Ce = bn, Li = [], ti = 0, lr = [];
      function Te(c) {
        if (typeof this != "object")
          throw new TypeError("Promises must be constructed via new");
        this._listeners = [], this._lib = !1;
        var f = this._PSD = Ce;
        if (typeof c != "function") {
          if (c !== xa)
            throw new TypeError("Not a function");
          this._state = arguments[1], this._value = arguments[2], this._state === !1 && ni(this, this._value);
          return;
        }
        this._state = null, this._value = null, ++f.ref, Qn(this, c);
      }
      var Ha = {
        get: function() {
          var c = Ce, f = on;
          function h(p, g) {
            var _ = this, E = !c.global && (c !== Ce || f !== on), k = E && !ii(), O = new Te(function(z, Y) {
              Br(_, new qn(li(p, c, E, k), li(g, c, E, k), z, Y, c));
            });
            return this._consoleTask && (O._consoleTask = this._consoleTask), O;
          }
          return h.prototype = xa, h;
        },
        set: function(c) {
          K(this, "then", c && c.prototype === xa ? Ha : {
            get: function() {
              return c;
            },
            set: Ha.set
          });
        }
      };
      D(Te.prototype, {
        then: Ha,
        _then: function(c, f) {
          Br(this, new qn(null, null, c, f, Ce));
        },
        catch: function(c) {
          if (arguments.length === 1)
            return this.then(null, c);
          var f = arguments[0], h = arguments[1];
          return typeof f == "function" ? this.then(null, function(p) {
            return p instanceof f ? h(p) : Hi(p);
          }) : this.then(null, function(p) {
            return p && p.name === f ? h(p) : Hi(p);
          });
        },
        finally: function(c) {
          return this.then(function(f) {
            return Te.resolve(c()).then(function() {
              return f;
            });
          }, function(f) {
            return Te.resolve(c()).then(function() {
              return Hi(f);
            });
          });
        },
        timeout: function(c, f) {
          var h = this;
          return c < 1 / 0 ? new Te(function(p, g) {
            var _ = setTimeout(function() {
              return g(new ve.Timeout(f));
            }, c);
            h.then(p, g).finally(clearTimeout.bind(null, _));
          }) : this;
        }
      }), typeof Symbol < "u" && Symbol.toStringTag && K(Te.prototype, Symbol.toStringTag, "Dexie.Promise"), bn.env = ri();
      function qn(c, f, h, p, g) {
        this.onFulfilled = typeof c == "function" ? c : null, this.onRejected = typeof f == "function" ? f : null, this.resolve = h, this.reject = p, this.psd = g;
      }
      D(Te, {
        all: function() {
          var c = Ie.apply(null, arguments).map(ur);
          return new Te(function(f, h) {
            c.length === 0 && f([]);
            var p = c.length;
            c.forEach(function(g, _) {
              return Te.resolve(g).then(function(E) {
                c[_] = E, --p || f(c);
              }, h);
            });
          });
        },
        resolve: function(c) {
          if (c instanceof Te)
            return c;
          if (c && typeof c.then == "function")
            return new Te(function(h, p) {
              c.then(h, p);
            });
          var f = new Te(xa, !0, c);
          return f;
        },
        reject: Hi,
        race: function() {
          var c = Ie.apply(null, arguments).map(ur);
          return new Te(function(f, h) {
            c.map(function(p) {
              return Te.resolve(p).then(f, h);
            });
          });
        },
        PSD: {
          get: function() {
            return Ce;
          },
          set: function(c) {
            return Ce = c;
          }
        },
        totalEchoes: { get: function() {
          return on;
        } },
        newPSD: Ta,
        usePSD: _n,
        scheduler: {
          get: function() {
            return xi;
          },
          set: function(c) {
            xi = c;
          }
        },
        rejectionMapper: {
          get: function() {
            return tn;
          },
          set: function(c) {
            tn = c;
          }
        },
        follow: function(c, f) {
          return new Te(function(h, p) {
            return Ta(function(g, _) {
              var E = Ce;
              E.unhandleds = [], E.onunhandled = _, E.finalize = Zt(function() {
                var k = this;
                us(function() {
                  k.unhandleds.length === 0 ? g() : _(k.unhandleds[0]);
                });
              }, E.finalize), c();
            }, f, h, p);
          });
        }
      }), La && (La.allSettled && K(Te, "allSettled", function() {
        var c = Ie.apply(null, arguments).map(ur);
        return new Te(function(f) {
          c.length === 0 && f([]);
          var h = c.length, p = new Array(h);
          c.forEach(function(g, _) {
            return Te.resolve(g).then(function(E) {
              return p[_] = { status: "fulfilled", value: E };
            }, function(E) {
              return p[_] = { status: "rejected", reason: E };
            }).then(function() {
              return --h || f(p);
            });
          });
        });
      }), La.any && typeof AggregateError < "u" && K(Te, "any", function() {
        var c = Ie.apply(null, arguments).map(ur);
        return new Te(function(f, h) {
          c.length === 0 && h(new AggregateError([]));
          var p = c.length, g = new Array(p);
          c.forEach(function(_, E) {
            return Te.resolve(_).then(function(k) {
              return f(k);
            }, function(k) {
              g[E] = k, --p || h(new AggregateError(g));
            });
          });
        });
      }), La.withResolvers && (Te.withResolvers = La.withResolvers));
      function Qn(c, f) {
        try {
          f(function(h) {
            if (c._state === null) {
              if (h === c)
                throw new TypeError("A promise cannot be resolved with itself.");
              var p = c._lib && ai();
              h && typeof h.then == "function" ? Qn(c, function(g, _) {
                h instanceof Te ? h._then(g, _) : h.then(g, _);
              }) : (c._state = !0, c._value = h, Ti(c)), p && ia();
            }
          }, ni.bind(null, c));
        } catch (h) {
          ni(c, h);
        }
      }
      function ni(c, f) {
        if (Zn.push(f), c._state === null) {
          var h = c._lib && ai();
          f = tn(f), c._state = !1, c._value = f, Ai(c), Ti(c), h && ia();
        }
      }
      function Ti(c) {
        var f = c._listeners;
        c._listeners = [];
        for (var h = 0, p = f.length; h < p; ++h)
          Br(c, f[h]);
        var g = c._PSD;
        --g.ref || g.finalize(), ti === 0 && (++ti, xi(function() {
          --ti === 0 && Al();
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
        ++f.psd.ref, ++ti, xi(ou, [h, c, f]);
      }
      function ou(c, f, h) {
        try {
          var p, g = f._value;
          !f._state && Zn.length && (Zn = []), p = Mn && f._consoleTask ? f._consoleTask.run(function() {
            return c(g);
          }) : c(g), !f._state && Zn.indexOf(g) === -1 && os(f), h.resolve(p);
        } catch (_) {
          h.reject(_);
        } finally {
          --ti === 0 && Al(), --h.psd.ref || h.psd.finalize();
        }
      }
      function Ur() {
        _n(bn, function() {
          ai() && ia();
        });
      }
      function ai() {
        var c = Ui;
        return Ui = !1, aa = !1, c;
      }
      function ia() {
        var c, f, h;
        do
          for (; Li.length > 0; )
            for (c = Li, Li = [], h = c.length, f = 0; f < h; ++f) {
              var p = c[f];
              p[0].apply(null, p[1]);
            }
        while (Li.length > 0);
        Ui = !0, aa = !0;
      }
      function Al() {
        var c = Xn;
        Xn = [], c.forEach(function(p) {
          p._PSD.onunhandled.call(null, p._value, p);
        });
        for (var f = lr.slice(0), h = f.length; h; )
          f[--h]();
      }
      function us(c) {
        function f() {
          c(), lr.splice(lr.indexOf(f), 1);
        }
        lr.push(f), ++ti, xi(function() {
          --ti === 0 && Al();
        }, []);
      }
      function Ai(c) {
        Xn.some(function(f) {
          return f._value === c._value;
        }) || Xn.push(c);
      }
      function os(c) {
        for (var f = Xn.length; f; )
          if (Xn[--f]._value === c._value) {
            Xn.splice(f, 1);
            return;
          }
      }
      function Hi(c) {
        return new Te(xa, !1, c);
      }
      function at(c, f) {
        var h = Ce;
        return function() {
          var p = ai(), g = Ce;
          try {
            return la(h, !0), c.apply(this, arguments);
          } catch (_) {
            f && f(_);
          } finally {
            la(g, !1), p && ia();
          }
        };
      }
      var Qt = { awaits: 0, echoes: 0, id: 0 }, sr = 0, ra = [], nn = 0, on = 0, Ei = 0;
      function Ta(c, f, h, p) {
        var g = Ce, _ = Object.create(g);
        _.parent = g, _.ref = 0, _.global = !1, _.id = ++Ei, bn.env, _.env = ir ? {
          Promise: Te,
          PromiseProp: {
            value: Te,
            configurable: !0,
            writable: !0
          },
          all: Te.all,
          race: Te.race,
          allSettled: Te.allSettled,
          any: Te.any,
          resolve: Te.resolve,
          reject: Te.reject
        } : {}, f && M(_, f), ++g.ref, _.finalize = function() {
          --this.parent.ref || this.parent.finalize();
        };
        var E = _n(_, c, h, p);
        return _.ref === 0 && _.finalize(), E;
      }
      function qi() {
        return Qt.id || (Qt.id = ++sr), ++Qt.awaits, Qt.echoes += _i, Qt.id;
      }
      function ii() {
        return Qt.awaits ? (--Qt.awaits === 0 && (Qt.id = 0), Qt.echoes = Qt.awaits * _i, !0) : !1;
      }
      ("" + Tl).indexOf("[native code]") === -1 && (qi = ii = ft);
      function ur(c) {
        return Qt.echoes && c && c.constructor === La ? (qi(), c.then(function(f) {
          return ii(), f;
        }, function(f) {
          return ii(), ht(f);
        })) : c;
      }
      function or(c) {
        ++on, (!Qt.echoes || --Qt.echoes === 0) && (Qt.echoes = Qt.awaits = Qt.id = 0), ra.push(Ce), la(c, !0);
      }
      function fa() {
        var c = ra[ra.length - 1];
        ra.pop(), la(c, !1);
      }
      function la(c, f) {
        var h = Ce;
        if ((f ? Qt.echoes && (!nn++ || c !== Ce) : nn && (!--nn || c !== Ce)) && queueMicrotask(f ? or.bind(null, c) : fa), c !== Ce && (Ce = c, h === bn && (bn.env = ri()), ir)) {
          var p = bn.env.Promise, g = c.env;
          (h.global || c.global) && (Object.defineProperty(y, "Promise", g.PromiseProp), p.all = g.all, p.race = g.race, p.resolve = g.resolve, p.reject = g.reject, g.allSettled && (p.allSettled = g.allSettled), g.any && (p.any = g.any));
        }
      }
      function ri() {
        var c = y.Promise;
        return ir ? {
          Promise: c,
          PromiseProp: Object.getOwnPropertyDescriptor(y, "Promise"),
          all: c.all,
          race: c.race,
          allSettled: c.allSettled,
          any: c.any,
          resolve: c.resolve,
          reject: c.reject
        } : {};
      }
      function _n(c, f, h, p, g) {
        var _ = Ce;
        try {
          return la(c, !0), f(h, p, g);
        } finally {
          la(_, !1);
        }
      }
      function li(c, f, h, p) {
        return typeof c != "function" ? c : function() {
          var g = Ce;
          h && qi(), la(f, !0);
          try {
            return c.apply(this, arguments);
          } finally {
            la(g, !1), p && queueMicrotask(ii);
          }
        };
      }
      function Aa(c) {
        Promise === La && Qt.echoes === 0 ? nn === 0 ? c() : enqueueNativeMicroTask(c) : setTimeout(c, 0);
      }
      var ht = Te.reject;
      function Yi(c, f, h, p) {
        if (!c.idbdb || !c._state.openComplete && !Ce.letThrough && !c._vip) {
          if (c._state.openComplete)
            return ht(new ve.DatabaseClosed(c._state.dbOpenError));
          if (!c._state.isBeingOpened) {
            if (!c._state.autoOpen)
              return ht(new ve.DatabaseClosed());
            c.open().catch(ft);
          }
          return c._state.dbReadyPromise.then(function() {
            return Yi(c, f, h, p);
          });
        } else {
          var g = c._createTransaction(f, h, c._dbSchema);
          try {
            g.create(), c._state.PR1398_maxLoop = 3;
          } catch (_) {
            return _.name === en.InvalidState && c.isOpen() && --c._state.PR1398_maxLoop > 0 ? (console.warn("Dexie: Need to reopen db"), c.close({ disableAutoOpen: !1 }), c.open().then(function() {
              return Yi(c, f, h, p);
            })) : ht(_);
          }
          return g._promise(f, function(_, E) {
            return Ta(function() {
              return Ce.trans = g, p(_, E, g);
            });
          }).then(function(_) {
            if (f === "readwrite")
              try {
                g.idbtrans.commit();
              } catch {
              }
            return f === "readonly" ? _ : g._completion.then(function() {
              return _;
            });
          });
        }
      }
      var El = "4.4.7", qa = "￿", da = -1 / 0, jn = "Invalid key provided. Keys must be of type string, number, Date or Array<string | number | Date>.", cs = "String expected.", Ml = 1e3, cr = "__dbnames", Lr = "readonly", St = "readwrite";
      function si(c, f) {
        return c ? f ? function() {
          return c.apply(this, arguments) && f.apply(this, arguments);
        } : c : f;
      }
      var Vi = {
        type: 3,
        lower: -1 / 0,
        lowerOpen: !1,
        upper: [[]],
        upperOpen: !1
      };
      function Ea(c) {
        return typeof c == "string" && !/\\./.test(c) ? function(f) {
          return f[c] === void 0 && c in f && (f = Se(f), delete f[c]), f;
        } : function(f) {
          return f;
        };
      }
      function $n() {
        throw ve.Type("Entity instances must never be new:ed. Instances are generated by the framework bypassing the constructor.");
      }
      function nt(c, f) {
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
              return cu(fr(c), fr(f));
            case "Array":
              return fs(c, f);
          }
        } catch {
        }
        return NaN;
      }
      function fs(c, f) {
        for (var h = c.length, p = f.length, g = h < p ? h : p, _ = 0; _ < g; ++_) {
          var E = nt(c[_], f[_]);
          if (E !== 0)
            return E;
        }
        return h === p ? 0 : h < p ? -1 : 1;
      }
      function cu(c, f) {
        for (var h = c.length, p = f.length, g = h < p ? h : p, _ = 0; _ < g; ++_)
          if (c[_] !== f[_])
            return c[_] < f[_] ? -1 : 1;
        return h === p ? 0 : h < p ? -1 : 1;
      }
      function Hr(c) {
        var f = typeof c;
        if (f !== "object")
          return f;
        if (ArrayBuffer.isView(c))
          return "binary";
        var h = Pt(c);
        return h === "ArrayBuffer" ? "binary" : h;
      }
      function fr(c) {
        return c instanceof Uint8Array ? c : ArrayBuffer.isView(c) ? new Uint8Array(c.buffer, c.byteOffset, c.byteLength) : new Uint8Array(c);
      }
      function Mi(c, f, h) {
        var p = c.schema.yProps;
        return p ? (f && h.numFailures > 0 && (f = f.filter(function(g, _) {
          return !h.failures[_];
        })), Promise.all(p.map(function(g) {
          var _ = g.updatesTable;
          return f ? c.db.table(_).where("k").anyOf(f).delete() : c.db.table(_).clear();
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
            var g = p.add;
            if (x(g))
              return m(m([], x(f) ? f : [], !0), g).sort();
            if (typeof g == "number")
              return (Number(f) || 0) + g;
            if (typeof g == "bigint")
              try {
                return BigInt(f) + g;
              } catch {
                return BigInt(0) + g;
              }
            throw new TypeError("Invalid term ".concat(g));
          }
          if (p.remove !== void 0) {
            var _ = p.remove;
            if (x(_))
              return x(f) ? f.filter(function(k) {
                return !_.includes(k);
              }).sort() : [];
            if (typeof _ == "number")
              return Number(f) - _;
            if (typeof _ == "bigint")
              try {
                return BigInt(f) - _;
              } catch {
                return BigInt(0) - _;
              }
            throw new TypeError("Invalid subtrahend ".concat(_));
          }
          var E = (h = p.replacePrefix) === null || h === void 0 ? void 0 : h[0];
          return E && typeof f == "string" && f.startsWith(E) ? p.replacePrefix[1] + f.substring(E.length) : f;
        }, c;
      })();
      function Ya(c, f) {
        for (var h = b(f), p = h.length, g = !1, _ = 0; _ < p; ++_) {
          var E = h[_], k = f[E], O = Ge(c, E);
          k instanceof Sn ? (me(c, E, k.execute(O)), g = !0) : O !== k && (me(c, E, k), g = !0);
        }
        return g;
      }
      var ki = (function() {
        function c() {
        }
        return c.prototype._trans = function(f, h, p) {
          var g = this._tx || Ce.trans, _ = this.name, E = Mn && typeof console < "u" && console.createTask && console.createTask("Dexie: ".concat(f === "readonly" ? "read" : "write", " ").concat(this.name));
          function k(Y, Z, W) {
            if (!W.schema[_])
              throw new ve.NotFound("Table " + _ + " not part of transaction");
            return h(W.idbtrans, W);
          }
          var O = ai();
          try {
            var z = g && g.db._novip === this.db._novip ? g === Ce.trans ? g._promise(f, k, p) : Ta(function() {
              return g._promise(f, k, p);
            }, { trans: g, transless: Ce.transless || Ce }) : Yi(this.db, f, [this.name], k);
            return E && (z._consoleTask = E, z = z.catch(function(Y) {
              return console.trace(Y), ht(Y);
            })), z;
          } finally {
            O && ia();
          }
        }, c.prototype.get = function(f, h) {
          var p = this;
          return f && f.constructor === Object ? this.where(f).first(h) : f == null ? ht(new ve.Type("Invalid argument to Table.get()")) : this._trans("readonly", function(g) {
            return p.core.get({ trans: g, key: f }).then(function(_) {
              return p.hook.reading.fire(_);
            });
          }).then(h);
        }, c.prototype.where = function(f) {
          if (typeof f == "string")
            return new this.db.WhereClause(this, f);
          if (x(f))
            return new this.db.WhereClause(this, "[".concat(f.join("+"), "]"));
          var h = b(f);
          if (h.length === 1)
            return this.where(h[0]).equals(f[h[0]]);
          var p = this.schema.indexes.concat(this.schema.primKey).filter(function(Y) {
            if (Y.compound && h.every(function(W) {
              return Y.keyPath.indexOf(W) >= 0;
            })) {
              for (var Z = 0; Z < h.length; ++Z)
                if (h.indexOf(Y.keyPath[Z]) === -1)
                  return !1;
              return !0;
            }
            return !1;
          }).sort(function(Y, Z) {
            return Y.keyPath.length - Z.keyPath.length;
          })[0];
          if (p && this.db._maxKey !== qa) {
            var g = p.keyPath.slice(0, h.length);
            return this.where(g).equals(g.map(function(Y) {
              return f[Y];
            }));
          }
          !p && Mn && console.warn("The query ".concat(JSON.stringify(f), " on ").concat(this.name, " would benefit from a ") + "compound index [".concat(h.join("+"), "]"));
          var _ = this.schema.idxByName;
          function E(Y, Z) {
            return nt(Y, Z) === 0;
          }
          var k = h.reduce(function(Y, Z) {
            var W = Y[0], ue = Y[1], q = _[Z], $ = f[Z];
            return [
              W || q,
              W || !q ? si(ue, q && q.multi ? function(te) {
                var ee = Ge(te, Z);
                return x(ee) && ee.some(function(fe) {
                  return E($, fe);
                });
              } : function(te) {
                return E($, Ge(te, Z));
              }) : ue
            ];
          }, [null, null]), O = k[0], z = k[1];
          return O ? this.where(O.name).equals(f[O.keyPath]).filter(z) : p ? this.filter(z) : this.where(h).equals("");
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
          var h = this, p = h.db, g = h.name;
          this.schema.mappedClass = f, f.prototype instanceof $n && (f = (function(O) {
            u(z, O);
            function z() {
              return O !== null && O.apply(this, arguments) || this;
            }
            return Object.defineProperty(z.prototype, "db", {
              get: function() {
                return p;
              },
              enumerable: !1,
              configurable: !0
            }), z.prototype.table = function() {
              return g;
            }, z;
          })(f));
          for (var _ = /* @__PURE__ */ new Set(), E = f.prototype; E; E = R(E))
            Object.getOwnPropertyNames(E).forEach(function(O) {
              return _.add(O);
            });
          var k = function(O) {
            if (!O)
              return O;
            var z = Object.create(f.prototype);
            for (var Y in O)
              if (!_.has(Y))
                try {
                  z[Y] = O[Y];
                } catch {
                }
            return z;
          };
          return this.schema.readHook && this.hook.reading.unsubscribe(this.schema.readHook), this.schema.readHook = k, this.hook("reading", k), f;
        }, c.prototype.defineClass = function() {
          function f(h) {
            M(this, h);
          }
          return this.mapToClass(f);
        }, c.prototype.add = function(f, h) {
          var p = this, g = this.schema.primKey, _ = g.auto, E = g.keyPath, k = f;
          return E && _ && (k = Ea(E)(f)), this._trans("readwrite", function(O) {
            return p.core.mutate({
              trans: O,
              type: "add",
              keys: h != null ? [h] : null,
              values: [k]
            });
          }).then(function(O) {
            return O.numFailures ? Te.reject(O.failures[0]) : O.lastResult;
          }).then(function(O) {
            if (E)
              try {
                me(f, E, O);
              } catch {
              }
            return O;
          });
        }, c.prototype.upsert = function(f, h) {
          var p = this, g = this.schema.primKey.keyPath;
          return this._trans("readwrite", function(_) {
            return p.core.get({ trans: _, key: f }).then(function(E) {
              var k = E ?? {};
              return Ya(k, h), g && me(k, g, f), p.core.mutate({
                trans: _,
                type: "put",
                values: [k],
                keys: [f],
                upsert: !0,
                updates: { keys: [f], changeSpecs: [h] }
              }).then(function(O) {
                return O.numFailures ? Te.reject(O.failures[0]) : !!E;
              });
            });
          });
        }, c.prototype.update = function(f, h) {
          if (typeof f == "object" && !x(f)) {
            var p = Ge(f, this.schema.primKey.keyPath);
            return p === void 0 ? ht(new ve.InvalidArgument("Given object does not contain its primary key")) : this.where(":id").equals(p).modify(h);
          } else
            return this.where(":id").equals(f).modify(h);
        }, c.prototype.put = function(f, h) {
          var p = this, g = this.schema.primKey, _ = g.auto, E = g.keyPath, k = f;
          return E && _ && (k = Ea(E)(f)), this._trans("readwrite", function(O) {
            return p.core.mutate({
              trans: O,
              type: "put",
              values: [k],
              keys: h != null ? [h] : null
            });
          }).then(function(O) {
            return O.numFailures ? Te.reject(O.failures[0]) : O.lastResult;
          }).then(function(O) {
            if (E)
              try {
                me(f, E, O);
              } catch {
              }
            return O;
          });
        }, c.prototype.delete = function(f) {
          var h = this;
          return this._trans("readwrite", function(p) {
            return h.core.mutate({ trans: p, type: "delete", keys: [f] }).then(function(g) {
              return Mi(h, [f], g);
            }).then(function(g) {
              return g.numFailures ? Te.reject(g.failures[0]) : void 0;
            });
          });
        }, c.prototype.clear = function() {
          var f = this;
          return this._trans("readwrite", function(h) {
            return f.core.mutate({ trans: h, type: "deleteRange", range: Vi }).then(function(p) {
              return Mi(f, null, p);
            });
          }).then(function(h) {
            return h.numFailures ? Te.reject(h.failures[0]) : void 0;
          });
        }, c.prototype.bulkGet = function(f) {
          var h = this;
          return this._trans("readonly", function(p) {
            return h.core.getMany({
              keys: f,
              trans: p
            }).then(function(g) {
              return g.map(function(_) {
                return h.hook.reading.fire(_);
              });
            });
          });
        }, c.prototype.bulkAdd = function(f, h, p) {
          var g = this, _ = Array.isArray(h) ? h : void 0;
          p = p || (_ ? void 0 : h);
          var E = p ? p.allKeys : void 0;
          return this._trans("readwrite", function(k) {
            var O = g.schema.primKey, z = O.auto, Y = O.keyPath;
            if (Y && _)
              throw new ve.InvalidArgument("bulkAdd(): keys argument invalid on tables with inbound keys");
            if (_ && _.length !== f.length)
              throw new ve.InvalidArgument("Arguments objects and keys must have the same length");
            var Z = f.length, W = Y && z ? f.map(Ea(Y)) : f;
            return g.core.mutate({
              trans: k,
              type: "add",
              keys: _,
              values: W,
              wantResults: E
            }).then(function(ue) {
              var q = ue.numFailures, $ = ue.results, te = ue.lastResult, ee = ue.failures, fe = E ? $ : te;
              if (q === 0)
                return fe;
              throw new un("".concat(g.name, ".bulkAdd(): ").concat(q, " of ").concat(Z, " operations failed"), ee);
            });
          });
        }, c.prototype.bulkPut = function(f, h, p) {
          var g = this, _ = Array.isArray(h) ? h : void 0;
          p = p || (_ ? void 0 : h);
          var E = p ? p.allKeys : void 0;
          return this._trans("readwrite", function(k) {
            var O = g.schema.primKey, z = O.auto, Y = O.keyPath;
            if (Y && _)
              throw new ve.InvalidArgument("bulkPut(): keys argument invalid on tables with inbound keys");
            if (_ && _.length !== f.length)
              throw new ve.InvalidArgument("Arguments objects and keys must have the same length");
            var Z = f.length, W = Y && z ? f.map(Ea(Y)) : f;
            return g.core.mutate({
              trans: k,
              type: "put",
              keys: _,
              values: W,
              wantResults: E
            }).then(function(ue) {
              var q = ue.numFailures, $ = ue.results, te = ue.lastResult, ee = ue.failures, fe = E ? $ : te;
              if (q === 0)
                return fe;
              throw new un("".concat(g.name, ".bulkPut(): ").concat(q, " of ").concat(Z, " operations failed"), ee);
            });
          });
        }, c.prototype.bulkUpdate = function(f) {
          var h = this, p = f.map(function(E) {
            return E.key;
          }), g = f.map(function(E) {
            return E.changes;
          }), _ = [];
          return this._trans("readwrite", function(E) {
            var k = h.core;
            return k.getMany({ trans: E, keys: p, cache: "clone" }).then(function(O) {
              var z = k.schema.primaryKey, Y = z.outbound, Z = z.extractKey, W = [], ue = [];
              f.forEach(function($, te) {
                var ee = $.key, fe = $.changes, ie = O[te];
                if (ie) {
                  for (var ne = 0, re = Object.keys(fe); ne < re.length; ne++) {
                    var Me = re[ne];
                    me(ie, Me, fe[Me]);
                  }
                  if (!Y && nt(Z(ie), ee) !== 0)
                    throw new ve.Constraint("Cannot update primary key in bulkUpdate()");
                  _.push(te), W.push(ee), ue.push(ie);
                }
              });
              var q = W.length;
              return k.mutate({
                trans: E,
                type: "put",
                keys: W,
                values: ue,
                updates: {
                  keys: p,
                  changeSpecs: g
                }
              }).then(function($) {
                var te = $.numFailures, ee = $.failures;
                if (te === 0)
                  return q;
                for (var fe = 0, ie = Object.keys(ee); fe < ie.length; fe++) {
                  var ne = ie[fe], re = _[Number(ne)];
                  if (re != null) {
                    var Me = ee[ne];
                    delete ee[ne], ee[re] = Me;
                  }
                }
                throw new un("".concat(h.name, ".bulkUpdate(): ").concat(te, " of ").concat(q, " operations failed"), ee);
              });
            });
          });
        }, c.prototype.bulkDelete = function(f) {
          var h = this, p = f.length;
          return this._trans("readwrite", function(g) {
            return h.core.mutate({ trans: g, type: "delete", keys: f }).then(function(_) {
              return Mi(h, f, _);
            });
          }).then(function(g) {
            var _ = g.numFailures, E = g.lastResult, k = g.failures;
            if (_ === 0)
              return E;
            throw new un("".concat(h.name, ".bulkDelete(): ").concat(_, " of ").concat(p, " operations failed"), k);
          });
        }, c;
      })();
      function On(c) {
        var f = {}, h = function(k, O) {
          if (O) {
            for (var z = arguments.length, Y = new Array(z - 1); --z; )
              Y[z - 1] = arguments[z];
            return f[k].subscribe.apply(null, Y), c;
          } else if (typeof k == "string")
            return f[k];
        };
        h.addEventType = _;
        for (var p = 1, g = arguments.length; p < g; ++p)
          _(arguments[p]);
        return h;
        function _(k, O, z) {
          if (typeof k == "object")
            return E(k);
          O || (O = Wa), z || (z = ft);
          var Y = {
            subscribers: [],
            fire: z,
            subscribe: function(Z) {
              Y.subscribers.indexOf(Z) === -1 && (Y.subscribers.push(Z), Y.fire = O(Y.fire, Z));
            },
            unsubscribe: function(Z) {
              Y.subscribers = Y.subscribers.filter(function(W) {
                return W !== Z;
              }), Y.fire = Y.subscribers.reduce(O, z);
            }
          };
          return f[k] = h[k] = Y, Y;
        }
        function E(k) {
          b(k).forEach(function(O) {
            var z = k[O];
            if (x(z))
              _(O, k[O][0], k[O][1]);
            else if (z === "asap")
              var Y = _(O, mn, function() {
                for (var W = arguments.length, ue = new Array(W); W--; )
                  ue[W] = arguments[W];
                Y.subscribers.forEach(function(q) {
                  Ae(function() {
                    q.apply(null, ue);
                  });
                });
              });
            else
              throw new ve.InvalidArgument("Invalid event config");
          });
        }
      }
      function Ma(c, f) {
        return ce(f).from({ prototype: c }), f;
      }
      function ds(c) {
        return Ma(ki.prototype, function(h, p, g) {
          this.db = c, this._tx = g, this.name = h, this.schema = p, this.hook = c._allTables[h] ? c._allTables[h].hook : On(null, {
            creating: [gi, ft],
            reading: [yi, mn],
            updating: [na, ft],
            deleting: [bi, ft]
          });
        });
      }
      function ka(c, f) {
        return !(c.filter || c.algorithm || c.or) && (f ? c.justLimit : !c.replayFilter);
      }
      function ui(c, f) {
        c.filter = si(c.filter, f);
      }
      function qr(c, f, h) {
        var p = c.replayFilter;
        c.replayFilter = p ? function() {
          return si(p(), f());
        } : f, c.justLimit = h && !p;
      }
      function Ki(c, f) {
        c.isMatch = si(c.isMatch, f);
      }
      function dr(c, f) {
        if (c.isPrimKey)
          return f.primaryKey;
        var h = f.getIndexByKeyPath(c.index);
        if (!h)
          throw new ve.Schema("KeyPath " + c.index + " on object store " + f.name + " is not indexed");
        return h;
      }
      function hr(c, f, h) {
        var p = dr(c, f.schema);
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
        var g = c.replayFilter ? si(c.filter, c.replayFilter()) : c.filter;
        if (c.or) {
          var _ = {}, E = function(k, O, z) {
            if (!g || g(O, z, function(W) {
              return O.stop(W);
            }, function(W) {
              return O.fail(W);
            })) {
              var Y = O.primaryKey, Z = "" + Y;
              Z === "[object ArrayBuffer]" && (Z = "" + new Uint8Array(Y)), C(_, Z) || (_[Z] = !0, f(k, O, z));
            }
          };
          return Promise.all([
            c.or._iterate(E, h),
            kl(hr(c, p, h), c.algorithm, E, !c.keysOnly && c.valueMapper)
          ]);
        } else
          return kl(hr(c, p, h), si(c.algorithm, g), f, !c.keysOnly && c.valueMapper);
      }
      function kl(c, f, h, p) {
        var g = p ? function(E, k, O) {
          return h(p(E), k, O);
        } : h, _ = at(g);
        return c.then(function(E) {
          if (E)
            return E.start(function() {
              var k = function() {
                return E.continue();
              };
              (!f || f(E, function(O) {
                return k = O;
              }, function(O) {
                E.stop(O), k = ft;
              }, function(O) {
                E.fail(O), k = ft;
              })) && _(E.value, E, function(O) {
                return k = O;
              }), k();
            });
        });
      }
      var Vr = (function() {
        function c() {
        }
        return c.prototype._read = function(f, h) {
          var p = this._ctx;
          return p.error ? p.table._trans(null, ht.bind(null, p.error)) : p.table._trans("readonly", f).then(h);
        }, c.prototype._write = function(f) {
          var h = this._ctx;
          return h.error ? h.table._trans(null, ht.bind(null, h.error)) : h.table._trans("readwrite", f, "locked");
        }, c.prototype._addAlgorithm = function(f) {
          var h = this._ctx;
          h.algorithm = si(h.algorithm, f);
        }, c.prototype._iterate = function(f, h) {
          return Yr(this._ctx, f, h, this._ctx.table.core);
        }, c.prototype.clone = function(f) {
          var h = Object.create(this.constructor.prototype), p = Object.create(this._ctx);
          return f && M(p, f), h._ctx = p, h;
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
            var g = h._ctx, _ = g.table.core;
            if (ka(g, !0))
              return _.count({
                trans: p,
                query: {
                  index: dr(g, _.schema),
                  range: g.range
                }
              }).then(function(k) {
                return Math.min(k, g.limit);
              });
            var E = 0;
            return Yr(g, function() {
              return ++E, !1;
            }, p, _).then(function() {
              return E;
            });
          }).then(f);
        }, c.prototype.sortBy = function(f, h) {
          var p = f.split(".").reverse(), g = p[0], _ = p.length - 1;
          function E(z, Y) {
            return Y ? E(z[p[Y]], Y - 1) : z[g];
          }
          var k = this._ctx.dir === "next" ? 1 : -1;
          function O(z, Y) {
            var Z = E(z, _), W = E(Y, _);
            return nt(Z, W) * k;
          }
          return this.toArray(function(z) {
            return z.slice().sort(O);
          }).then(h);
        }, c.prototype.toArray = function(f) {
          var h = this;
          return this._read(function(p) {
            var g = h._ctx;
            if (ka(g, !0) && g.limit > 0) {
              var _ = g.valueMapper, E = dr(g, g.table.core.schema);
              return g.table.core.query({
                trans: p,
                limit: g.limit,
                values: !0,
                direction: g.dir === "prev" ? "prev" : void 0,
                query: {
                  index: E,
                  range: g.range
                }
              }).then(function(O) {
                var z = O.result;
                return _ ? z.map(_) : z;
              });
            } else {
              var k = [];
              return Yr(g, function(O) {
                return k.push(O);
              }, p, g.table.core).then(function() {
                return k;
              });
            }
          }, f);
        }, c.prototype.offset = function(f) {
          var h = this._ctx;
          return f <= 0 ? this : (h.offset += f, ka(h) ? qr(h, function() {
            var p = f;
            return function(g, _) {
              return p === 0 ? !0 : p === 1 ? (--p, !1) : (_(function() {
                g.advance(p), p = 0;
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
            return function(p, g, _) {
              return --h <= 0 && g(_), h >= 0;
            };
          }, !0), this;
        }, c.prototype.until = function(f, h) {
          return ui(this._ctx, function(p, g, _) {
            return f(p.value) ? (g(_), h) : !0;
          }), this;
        }, c.prototype.first = function(f) {
          return this.limit(1).toArray(function(h) {
            return h[0];
          }).then(f);
        }, c.prototype.last = function(f) {
          return this.reverse().first(f);
        }, c.prototype.filter = function(f) {
          return ui(this._ctx, function(h) {
            return f(h.value);
          }), Ki(this._ctx, f), this;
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
          return h.keysOnly = !h.isMatch, this.each(function(p, g) {
            f(g.key, g);
          });
        }, c.prototype.eachUniqueKey = function(f) {
          return this._ctx.unique = "unique", this.eachKey(f);
        }, c.prototype.eachPrimaryKey = function(f) {
          var h = this._ctx;
          return h.keysOnly = !h.isMatch, this.each(function(p, g) {
            f(g.primaryKey, g);
          });
        }, c.prototype.keys = function(f) {
          var h = this._ctx;
          h.keysOnly = !h.isMatch;
          var p = [];
          return this.each(function(g, _) {
            p.push(_.key);
          }).then(function() {
            return p;
          }).then(f);
        }, c.prototype.primaryKeys = function(f) {
          var h = this._ctx;
          if (ka(h, !0) && h.limit > 0)
            return this._read(function(g) {
              var _ = dr(h, h.table.core.schema);
              return h.table.core.query({
                trans: g,
                values: !1,
                limit: h.limit,
                direction: h.dir === "prev" ? "prev" : void 0,
                query: {
                  index: _,
                  range: h.range
                }
              });
            }).then(function(g) {
              var _ = g.result;
              return _;
            }).then(f);
          h.keysOnly = !h.isMatch;
          var p = [];
          return this.each(function(g, _) {
            p.push(_.primaryKey);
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
          return ui(this._ctx, function(g) {
            var _ = g.primaryKey.toString(), E = C(p, _);
            return p[_] = !0, !E;
          }), this;
        }, c.prototype.modify = function(f) {
          var h = this, p = this._ctx;
          return this._write(function(g) {
            var _;
            typeof f == "function" ? _ = f : _ = function(ee) {
              return Ya(ee, f);
            };
            var E = p.table.core, k = E.schema.primaryKey, O = k.outbound, z = k.extractKey, Y = 200, Z = h.db._options.modifyChunkSize;
            Z && (typeof Z == "object" ? Y = Z[E.name] || Z["*"] || 200 : Y = Z);
            var W = [], ue = 0, q = [], $ = function(ee, fe) {
              var ie = fe.failures, ne = fe.numFailures;
              ue += ee - ne;
              for (var re = 0, Me = b(ie); re < Me.length; re++) {
                var xe = Me[re];
                W.push(ie[xe]);
              }
            }, te = f === ha;
            return h.clone().primaryKeys().then(function(ee) {
              var fe = ka(p) && p.limit === 1 / 0 && (typeof f != "function" || te) && {
                index: p.index,
                range: p.range
              }, ie = function(ne) {
                var re = Math.min(Y, ee.length - ne), Me = ee.slice(ne, ne + re);
                return (te ? Promise.resolve([]) : E.getMany({
                  trans: g,
                  keys: Me,
                  cache: "immutable"
                })).then(function(xe) {
                  var ge = [], De = [], dt = O ? [] : null, Ve = te ? Me : [];
                  if (!te)
                    for (var Ue = 0; Ue < re; ++Ue) {
                      var We = xe[Ue], it = {
                        value: Se(We),
                        primKey: ee[ne + Ue]
                      };
                      _.call(it, it.value, it) !== !1 && (it.value == null ? Ve.push(ee[ne + Ue]) : !O && nt(z(We), z(it.value)) !== 0 ? (Ve.push(ee[ne + Ue]), ge.push(it.value)) : (De.push(it.value), O && dt.push(ee[ne + Ue])));
                    }
                  return Promise.resolve(ge.length > 0 && E.mutate({ trans: g, type: "add", values: ge }).then(function(Lt) {
                    for (var Je in Lt.failures)
                      Ve.splice(parseInt(Je), 1);
                    $(ge.length, Lt);
                  })).then(function() {
                    return (De.length > 0 || fe && typeof f == "object") && E.mutate({
                      trans: g,
                      type: "put",
                      keys: dt,
                      values: De,
                      criteria: fe,
                      changeSpec: typeof f != "function" && f,
                      isAdditionalChunk: ne > 0
                    }).then(function(Lt) {
                      return $(De.length, Lt);
                    });
                  }).then(function() {
                    return (Ve.length > 0 || fe && te) && E.mutate({
                      trans: g,
                      type: "delete",
                      keys: Ve,
                      criteria: fe,
                      isAdditionalChunk: ne > 0
                    }).then(function(Lt) {
                      return Mi(p.table, Ve, Lt);
                    }).then(function(Lt) {
                      return $(Ve.length, Lt);
                    });
                  }).then(function() {
                    return ee.length > ne + re && ie(ne + Y);
                  });
                });
              };
              return ie(0).then(function() {
                if (W.length > 0)
                  throw new ca("Error modifying one or more objects", W, ue, q);
                return ee.length;
              });
            });
          });
        }, c.prototype.delete = function() {
          var f = this._ctx, h = f.range;
          return ka(f) && !f.table.schema.yProps && (f.isPrimKey || h.type === 3) ? this._write(function(p) {
            var g = f.table.core.schema.primaryKey, _ = h;
            return f.table.core.count({ trans: p, query: { index: g, range: _ } }).then(function(E) {
              return f.table.core.mutate({ trans: p, type: "deleteRange", range: _ }).then(function(k) {
                var O = k.failures, z = k.numFailures;
                if (z)
                  throw new ca("Could not delete some values", Object.keys(O).map(function(Y) {
                    return O[Y];
                  }), E - z);
                return E - z;
              });
            });
          }) : this.modify(ha);
        }, c;
      })(), ha = function(c, f) {
        return f.value = null;
      };
      function Kr(c) {
        return Ma(Vr.prototype, function(h, p) {
          this.db = c;
          var g = Vi, _ = null;
          if (p)
            try {
              g = p();
            } catch (z) {
              _ = z;
            }
          var E = h._ctx, k = E.table, O = k.hook.reading.fire;
          this._ctx = {
            table: k,
            index: E.index,
            isPrimKey: !E.index || k.schema.primKey.keyPath && E.index === k.schema.primKey.name,
            range: g,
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
            error: _,
            or: E.or,
            valueMapper: O !== mn ? O : null
          };
        });
      }
      function Ol(c, f) {
        return c < f ? -1 : c === f ? 0 : 1;
      }
      function oi(c, f) {
        return c > f ? -1 : c === f ? 0 : 1;
      }
      function cn(c, f, h) {
        var p = c instanceof Ee ? new c.Collection(c) : c;
        return p._ctx.error = h ? new h(f) : new TypeError(f), p;
      }
      function Va(c) {
        var f = new c.Collection(c, function() {
          return ae("");
        });
        return f._addAlgorithm(function() {
          return !1;
        }), f;
      }
      function wl(c) {
        return c === "next" ? function(f) {
          return f.toUpperCase();
        } : function(f) {
          return f.toLowerCase();
        };
      }
      function be(c) {
        return c === "next" ? function(f) {
          return f.toLowerCase();
        } : function(f) {
          return f.toUpperCase();
        };
      }
      function A(c, f, h, p, g, _) {
        for (var E = Math.min(c.length, p.length), k = -1, O = 0; O < E; ++O) {
          var z = f[O];
          if (z !== p[O])
            return g(c[O], h[O]) < 0 ? c.substr(0, O) + h[O] + h.substr(O + 1) : g(c[O], p[O]) < 0 ? c.substr(0, O) + p[O] + h.substr(O + 1) : k >= 0 ? c.substr(0, k) + f[k] + h.substr(k + 1) : null;
          g(c[O], z) < 0 && (k = O);
        }
        return E < p.length && _ === "next" ? c + h.substr(c.length) : E < c.length && _ === "prev" ? c.substr(0, h.length) : k < 0 ? null : c.substr(0, k) + p[k] + h.substr(k + 1);
      }
      function B(c, f, h, p) {
        var g, _, E, k, O, z, Y, Z = h.length;
        if (!h.every(function($) {
          return typeof $ == "string";
        }))
          return cn(c, cs);
        function W($) {
          g = wl($), _ = be($), E = $ === "next" ? Ol : oi;
          var te = h.map(function(ee) {
            return { lower: _(ee), upper: g(ee) };
          }).sort(function(ee, fe) {
            return E(ee.lower, fe.lower);
          });
          k = te.map(function(ee) {
            return ee.upper;
          }), O = te.map(function(ee) {
            return ee.lower;
          }), z = $, Y = $ === "next" ? "" : p;
        }
        W("next");
        var ue = new c.Collection(c, function() {
          return P(k[0], O[Z - 1] + p);
        });
        ue._ondirectionchange = function($) {
          W($);
        };
        var q = 0;
        return ue._addAlgorithm(function($, te, ee) {
          var fe = $.key;
          if (typeof fe != "string")
            return !1;
          var ie = _(fe);
          if (f(ie, O, q))
            return !0;
          for (var ne = null, re = q; re < Z; ++re) {
            var Me = A(fe, ie, k[re], O[re], E, z);
            Me === null && ne === null ? q = re + 1 : (ne === null || E(ne, Me) > 0) && (ne = Me);
          }
          return te(ne !== null ? function() {
            $.continue(ne + Y);
          } : ee), !1;
        }), ue;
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
      function ae(c) {
        return {
          type: 1,
          lower: c,
          upper: c
        };
      }
      var Ee = (function() {
        function c() {
        }
        return Object.defineProperty(c.prototype, "Collection", {
          get: function() {
            return this._ctx.table.db.Collection;
          },
          enumerable: !1,
          configurable: !0
        }), c.prototype.between = function(f, h, p, g) {
          p = p !== !1, g = g === !0;
          try {
            return this._cmp(f, h) > 0 || this._cmp(f, h) === 0 && (p || g) && !(p && g) ? Va(this) : new this.Collection(this, function() {
              return P(f, h, !p, !g);
            });
          } catch {
            return cn(this, jn);
          }
        }, c.prototype.equals = function(f) {
          return f == null ? cn(this, jn) : new this.Collection(this, function() {
            return ae(f);
          });
        }, c.prototype.above = function(f) {
          return f == null ? cn(this, jn) : new this.Collection(this, function() {
            return P(f, void 0, !0);
          });
        }, c.prototype.aboveOrEqual = function(f) {
          return f == null ? cn(this, jn) : new this.Collection(this, function() {
            return P(f, void 0, !1);
          });
        }, c.prototype.below = function(f) {
          return f == null ? cn(this, jn) : new this.Collection(this, function() {
            return P(void 0, f, !1, !0);
          });
        }, c.prototype.belowOrEqual = function(f) {
          return f == null ? cn(this, jn) : new this.Collection(this, function() {
            return P(void 0, f);
          });
        }, c.prototype.startsWith = function(f) {
          return typeof f != "string" ? cn(this, cs) : this.between(f, f + qa, !0, !0);
        }, c.prototype.startsWithIgnoreCase = function(f) {
          return f === "" ? this.startsWith(f) : B(this, function(h, p) {
            return h.indexOf(p[0]) === 0;
          }, [f], qa);
        }, c.prototype.equalsIgnoreCase = function(f) {
          return B(this, function(h, p) {
            return h === p[0];
          }, [f], "");
        }, c.prototype.anyOfIgnoreCase = function() {
          var f = Ie.apply(He, arguments);
          return f.length === 0 ? Va(this) : B(this, function(h, p) {
            return p.indexOf(h) !== -1;
          }, f, "");
        }, c.prototype.startsWithAnyOfIgnoreCase = function() {
          var f = Ie.apply(He, arguments);
          return f.length === 0 ? Va(this) : B(this, function(h, p) {
            return p.some(function(g) {
              return h.indexOf(g) === 0;
            });
          }, f, qa);
        }, c.prototype.anyOf = function() {
          var f = this, h = Ie.apply(He, arguments), p = this._cmp;
          try {
            h.sort(p);
          } catch {
            return cn(this, jn);
          }
          if (h.length === 0)
            return Va(this);
          var g = new this.Collection(this, function() {
            return P(h[0], h[h.length - 1]);
          });
          g._ondirectionchange = function(E) {
            p = E === "next" ? f._ascending : f._descending, h.sort(p);
          };
          var _ = 0;
          return g._addAlgorithm(function(E, k, O) {
            for (var z = E.key; p(z, h[_]) > 0; )
              if (++_, _ === h.length)
                return k(O), !1;
            return p(z, h[_]) === 0 ? !0 : (k(function() {
              E.continue(h[_]);
            }), !1);
          }), g;
        }, c.prototype.notEqual = function(f) {
          return this.inAnyRange([
            [da, f],
            [f, this.db._maxKey]
          ], { includeLowers: !1, includeUppers: !1 });
        }, c.prototype.noneOf = function() {
          var f = Ie.apply(He, arguments);
          if (f.length === 0)
            return new this.Collection(this);
          try {
            f.sort(this._ascending);
          } catch {
            return cn(this, jn);
          }
          var h = f.reduce(function(p, g) {
            return p ? p.concat([[p[p.length - 1][1], g]]) : [[da, g]];
          }, null);
          return h.push([f[f.length - 1], this.db._maxKey]), this.inAnyRange(h, {
            includeLowers: !1,
            includeUppers: !1
          });
        }, c.prototype.inAnyRange = function(f, h) {
          var p = this, g = this._cmp, _ = this._ascending, E = this._descending, k = this._min, O = this._max;
          if (f.length === 0)
            return Va(this);
          if (!f.every(function(re) {
            return re[0] !== void 0 && re[1] !== void 0 && _(re[0], re[1]) <= 0;
          }))
            return cn(this, "First argument to inAnyRange() must be an Array of two-value Arrays [lower,upper] where upper must not be lower than lower", ve.InvalidArgument);
          var z = !h || h.includeLowers !== !1, Y = h && h.includeUppers === !0;
          function Z(re, Me) {
            for (var xe = 0, ge = re.length; xe < ge; ++xe) {
              var De = re[xe];
              if (g(Me[0], De[1]) < 0 && g(Me[1], De[0]) > 0) {
                De[0] = k(De[0], Me[0]), De[1] = O(De[1], Me[1]);
                break;
              }
            }
            return xe === ge && re.push(Me), re;
          }
          var W = _;
          function ue(re, Me) {
            return W(re[0], Me[0]);
          }
          var q;
          try {
            q = f.reduce(Z, []), q.sort(ue);
          } catch {
            return cn(this, jn);
          }
          var $ = 0, te = Y ? function(re) {
            return _(re, q[$][1]) > 0;
          } : function(re) {
            return _(re, q[$][1]) >= 0;
          }, ee = z ? function(re) {
            return E(re, q[$][0]) > 0;
          } : function(re) {
            return E(re, q[$][0]) >= 0;
          };
          function fe(re) {
            return !te(re) && !ee(re);
          }
          var ie = te, ne = new this.Collection(this, function() {
            return P(q[0][0], q[q.length - 1][1], !z, !Y);
          });
          return ne._ondirectionchange = function(re) {
            re === "next" ? (ie = te, W = _) : (ie = ee, W = E), q.sort(ue);
          }, ne._addAlgorithm(function(re, Me, xe) {
            for (var ge = re.key; ie(ge); )
              if (++$, $ === q.length)
                return Me(xe), !1;
            return fe(ge) ? !0 : (p._cmp(ge, q[$][1]) === 0 || p._cmp(ge, q[$][0]) === 0 || Me(function() {
              W === _ ? re.continue(q[$][0]) : re.continue(q[$][1]);
            }), !1);
          }), ne;
        }, c.prototype.startsWithAnyOf = function() {
          var f = Ie.apply(He, arguments);
          return f.every(function(h) {
            return typeof h == "string";
          }) ? f.length === 0 ? Va(this) : this.inAnyRange(f.map(function(h) {
            return [h, h + qa];
          })) : cn(this, "startsWithAnyOf() only works with strings");
        }, c;
      })();
      function $e(c) {
        return Ma(Ee.prototype, function(h, p, g) {
          if (this.db = c, this._ctx = {
            table: h,
            index: p === ":id" ? null : p,
            or: g
          }, this._cmp = this._ascending = nt, this._descending = function(_, E) {
            return nt(E, _);
          }, this._max = function(_, E) {
            return nt(_, E) > 0 ? _ : E;
          }, this._min = function(_, E) {
            return nt(_, E) < 0 ? _ : E;
          }, this._IDBKeyRange = c._deps.IDBKeyRange, !this._IDBKeyRange)
            throw new ve.MissingAPI();
        });
      }
      function Be(c) {
        return at(function(f) {
          return Ot(f), c(f.target.error), !1;
        });
      }
      function Ot(c) {
        c.stopPropagation && c.stopPropagation(), c.preventDefault && c.preventDefault();
      }
      var Bn = "storagemutated", Un = "x-storagemutated-1", pn = On(null, Bn), an = (function() {
        function c() {
        }
        return c.prototype._lock = function() {
          return ze(!Ce.global), ++this._reculock, this._reculock === 1 && !Ce.global && (Ce.lockOwnerFor = this), this;
        }, c.prototype._unlock = function() {
          if (ze(!Ce.global), --this._reculock === 0)
            for (Ce.global || (Ce.lockOwnerFor = null); this._blockedFuncs.length > 0 && !this._locked(); ) {
              var f = this._blockedFuncs.shift();
              try {
                _n(f[1], f[0]);
              } catch {
              }
            }
          return this;
        }, c.prototype._locked = function() {
          return this._reculock && Ce.lockOwnerFor !== this;
        }, c.prototype.create = function(f) {
          var h = this;
          if (!this.mode)
            return this;
          var p = this.db.idbdb, g = this.db._state.dbOpenError;
          if (ze(!this.idbtrans), !f && !p)
            switch (g && g.name) {
              case "DatabaseClosedError":
                throw new ve.DatabaseClosed(g);
              case "MissingAPIError":
                throw new ve.MissingAPI(g.message, g);
              default:
                throw new ve.OpenFailed(g);
            }
          if (!this.active)
            throw new ve.TransactionInactive();
          return ze(this._completion._state === null), f = this.idbtrans = f || (this.db.core ? this.db.core.transaction(this.storeNames, this.mode, { durability: this.chromeTransactionDurability }) : p.transaction(this.storeNames, this.mode, {
            durability: this.chromeTransactionDurability
          })), f.onerror = at(function(_) {
            Ot(_), h._reject(f.error);
          }), f.onabort = at(function(_) {
            Ot(_), h.active && h._reject(new ve.Abort(f.error)), h.active = !1, h.on("abort").fire(_);
          }), f.oncomplete = at(function() {
            h.active = !1, h._resolve(), "mutatedParts" in f && pn.storagemutated.fire(f.mutatedParts);
          }), this;
        }, c.prototype._promise = function(f, h, p) {
          var g = this;
          if (f === "readwrite" && this.mode !== "readwrite")
            return ht(new ve.ReadOnly("Transaction is readonly"));
          if (!this.active)
            return ht(new ve.TransactionInactive());
          if (this._locked())
            return new Te(function(E, k) {
              g._blockedFuncs.push([
                function() {
                  g._promise(f, h, p).then(E, k);
                },
                Ce
              ]);
            });
          if (p)
            return Ta(function() {
              var E = new Te(function(k, O) {
                g._lock();
                var z = h(k, O, g);
                z && z.then && z.then(k, O);
              });
              return E.finally(function() {
                return g._unlock();
              }), E._lib = !0, E;
            });
          var _ = new Te(function(E, k) {
            var O = h(E, k, g);
            O && O.then && O.then(E, k);
          });
          return _._lib = !0, _;
        }, c.prototype._root = function() {
          return this.parent ? this.parent._root() : this;
        }, c.prototype.waitFor = function(f) {
          var h = this._root(), p = Te.resolve(f);
          if (h._waitingFor)
            h._waitingFor = h._waitingFor.then(function() {
              return p;
            });
          else {
            h._waitingFor = p, h._waitingQueue = [];
            var g = h.idbtrans.objectStore(h.storeNames[0]);
            (function E() {
              for (++h._spinCount; h._waitingQueue.length; )
                h._waitingQueue.shift()();
              h._waitingFor && (g.get(-1 / 0).onsuccess = E);
            })();
          }
          var _ = h._waitingFor;
          return new Te(function(E, k) {
            p.then(function(O) {
              return h._waitingQueue.push(at(E.bind(null, O)));
            }, function(O) {
              return h._waitingQueue.push(at(k.bind(null, O)));
            }).finally(function() {
              h._waitingFor === _ && (h._waitingFor = null);
            });
          });
        }, c.prototype.abort = function() {
          this.active && (this.active = !1, this.idbtrans && this.idbtrans.abort(), this._reject(new ve.Abort()));
        }, c.prototype.table = function(f) {
          var h = this._memoizedTables || (this._memoizedTables = {});
          if (C(h, f))
            return h[f];
          var p = this.schema[f];
          if (!p)
            throw new ve.NotFound("Table " + f + " not part of transaction");
          var g = new this.db.Table(f, p, this);
          return g.core = this.db.core.table(f), h[f] = g, g;
        }, c;
      })();
      function jt(c) {
        return Ma(an.prototype, function(h, p, g, _, E) {
          var k = this;
          h !== "readonly" && p.forEach(function(O) {
            var z, Y = (z = g[O]) === null || z === void 0 ? void 0 : z.yProps;
            Y && (p = p.concat(Y.map(function(Z) {
              return Z.updatesTable;
            })));
          }), this.db = c, this.mode = h, this.storeNames = p, this.schema = g, this.chromeTransactionDurability = _, this.idbtrans = null, this.on = On(this, "complete", "error", "abort"), this.parent = E || null, this.active = !0, this._reculock = 0, this._blockedFuncs = [], this._resolve = null, this._reject = null, this._waitingFor = null, this._waitingQueue = null, this._spinCount = 0, this._completion = new Te(function(O, z) {
            k._resolve = O, k._reject = z;
          }), this._completion.then(function() {
            k.active = !1, k.on.complete.fire();
          }, function(O) {
            var z = k.active;
            return k.active = !1, k.on.error.fire(O), k.parent ? k.parent._reject(O) : z && k.idbtrans && k.idbtrans.abort(), ht(O);
          });
        });
      }
      function Oa(c, f, h, p, g, _, E, k) {
        return {
          name: c,
          keyPath: f,
          unique: h,
          multi: p,
          auto: g,
          compound: _,
          src: (h && !E ? "&" : "") + (p ? "*" : "") + (g ? "++" : "") + Gr(f),
          type: k
        };
      }
      function Gr(c) {
        return typeof c == "string" ? c : c ? "[" + [].join.call(c, "+") + "]" : "";
      }
      function fu(c, f, h) {
        return {
          name: c,
          primKey: f,
          indexes: h,
          mappedClass: null,
          idxByName: _e(h, function(p) {
            return [p.name, p];
          })
        };
      }
      function du(c) {
        return c.length === 1 ? c[0] : c;
      }
      var mr = function(c) {
        try {
          return c.only([[]]), mr = function() {
            return [[]];
          }, [[]];
        } catch {
          return mr = function() {
            return qa;
          }, qa;
        }
      };
      function pr(c) {
        return c == null ? function() {
        } : typeof c == "string" ? hs(c) : function(f) {
          return Ge(f, c);
        };
      }
      function hs(c) {
        var f = c.split(".");
        return f.length === 1 ? function(h) {
          return h[c];
        } : function(h) {
          return Ge(h, c);
        };
      }
      function hu(c) {
        return [].slice.call(c);
      }
      var yf = 0;
      function Cl(c) {
        return c == null ? ":id" : typeof c == "string" ? c : "[".concat(c.join("+"), "]");
      }
      function gf(c, f, h) {
        function p(W, ue) {
          var q = hu(W.objectStoreNames), $ = q.length > 0 ? ue.objectStore(q[0]) : {};
          return {
            schema: {
              name: W.name,
              tables: q.map(function(te) {
                return ue.objectStore(te);
              }).map(function(te) {
                var ee = te.keyPath, fe = te.autoIncrement, ie = x(ee), ne = ee == null, re = {}, Me = {
                  name: te.name,
                  primaryKey: {
                    name: null,
                    isPrimaryKey: !0,
                    outbound: ne,
                    compound: ie,
                    keyPath: ee,
                    autoIncrement: fe,
                    unique: !0,
                    extractKey: pr(ee)
                  },
                  indexes: hu(te.indexNames).map(function(xe) {
                    return te.index(xe);
                  }).map(function(xe) {
                    var ge = xe.name, De = xe.unique, dt = xe.multiEntry, Ve = xe.keyPath, Ue = x(Ve), We = {
                      name: ge,
                      compound: Ue,
                      keyPath: Ve,
                      unique: De,
                      multiEntry: dt,
                      extractKey: pr(Ve)
                    };
                    return re[Cl(Ve)] = We, We;
                  }),
                  getIndexByKeyPath: function(xe) {
                    return re[Cl(xe)];
                  }
                };
                return re[":id"] = Me.primaryKey, ee != null && (re[Cl(ee)] = Me.primaryKey), Me;
              })
            },
            hasGetAll: q.length > 0 && "getAll" in $ && !(typeof navigator < "u" && /Safari/.test(navigator.userAgent) && !/(Chrome\\/|Edge\\/)/.test(navigator.userAgent) && [].concat(navigator.userAgent.match(/Safari\\/(\\d*)/))[1] < 604),
            hasIdb3Features: "getAllRecords" in $
          };
        }
        function g(W) {
          if (W.type === 3)
            return null;
          if (W.type === 4)
            throw new Error("Cannot convert never type to IDBKeyRange");
          var ue = W.lower, q = W.upper, $ = W.lowerOpen, te = W.upperOpen, ee = ue === void 0 ? q === void 0 ? null : f.upperBound(q, !!te) : q === void 0 ? f.lowerBound(ue, !!$) : f.bound(ue, q, !!$, !!te);
          return ee;
        }
        function _(W) {
          var ue = W.name;
          function q(ee) {
            var fe = ee.trans, ie = ee.type, ne = ee.keys, re = ee.values, Me = ee.range;
            return new Promise(function(xe, ge) {
              xe = at(xe);
              var De = fe.objectStore(ue), dt = De.keyPath == null, Ve = ie === "put" || ie === "add";
              if (!Ve && ie !== "delete" && ie !== "deleteRange")
                throw new Error("Invalid operation type: " + ie);
              var Ue = (ne || re || { length: 1 }).length;
              if (ne && re && ne.length !== re.length)
                throw new Error("Given keys array must have same length as given values array.");
              if (Ue === 0)
                return xe({
                  numFailures: 0,
                  failures: {},
                  results: [],
                  lastResult: void 0
                });
              var We, it = [], Lt = [], Je = 0, vn = function(xn) {
                ++Je, Ot(xn);
              };
              if (ie === "deleteRange") {
                if (Me.type === 4)
                  return xe({
                    numFailures: Je,
                    failures: Lt,
                    results: [],
                    lastResult: void 0
                  });
                Me.type === 3 ? it.push(We = De.clear()) : it.push(We = De.delete(g(Me)));
              } else {
                var Ht = Ve ? dt ? [re, ne] : [re, null] : [ne, null], pt = Ht[0], lt = Ht[1];
                if (Ve)
                  for (var rn = 0; rn < Ue; ++rn)
                    it.push(We = lt && lt[rn] !== void 0 ? De[ie](pt[rn], lt[rn]) : De[ie](pt[rn])), We.onerror = vn;
                else
                  for (var rn = 0; rn < Ue; ++rn)
                    it.push(We = De[ie](pt[rn])), We.onerror = vn;
              }
              var ln = function(xn) {
                var sa = xn.target.result;
                it.forEach(function(Ca, _r) {
                  return Ca.error != null && (Lt[_r] = Ca.error);
                }), xe({
                  numFailures: Je,
                  failures: Lt,
                  results: ie === "delete" ? ne : it.map(function(Ca) {
                    return Ca.result;
                  }),
                  lastResult: sa
                });
              };
              We.onerror = function(xn) {
                vn(xn), ln(xn);
              }, We.onsuccess = ln;
            });
          }
          function $(ee) {
            var fe = ee.trans, ie = ee.values, ne = ee.query, re = ee.reverse, Me = ee.unique;
            return new Promise(function(xe, ge) {
              xe = at(xe);
              var De = ne.index, dt = ne.range, Ve = fe.objectStore(ue), Ue = De.isPrimaryKey ? Ve : Ve.index(De.name), We = re ? Me ? "prevunique" : "prev" : Me ? "nextunique" : "next", it = ie || !("openKeyCursor" in Ue) ? Ue.openCursor(g(dt), We) : Ue.openKeyCursor(g(dt), We);
              it.onerror = Be(ge), it.onsuccess = at(function(Lt) {
                var Je = it.result;
                if (!Je) {
                  xe(null);
                  return;
                }
                Je.___id = ++yf, Je.done = !1;
                var vn = Je.continue.bind(Je), Ht = Je.continuePrimaryKey;
                Ht && (Ht = Ht.bind(Je));
                var pt = Je.advance.bind(Je), lt = function() {
                  throw new Error("Cursor not started");
                }, rn = function() {
                  throw new Error("Cursor not stopped");
                };
                Je.trans = fe, Je.stop = Je.continue = Je.continuePrimaryKey = Je.advance = lt, Je.fail = at(ge), Je.next = function() {
                  var ln = this, xn = 1;
                  return this.start(function() {
                    return xn-- ? ln.continue() : ln.stop();
                  }).then(function() {
                    return ln;
                  });
                }, Je.start = function(ln) {
                  var xn = new Promise(function(Ca, _r) {
                    Ca = at(Ca), it.onerror = Be(_r), Je.fail = _r, Je.stop = function(Fr) {
                      Je.stop = Je.continue = Je.continuePrimaryKey = Je.advance = rn, Ca(Fr);
                    };
                  }), sa = function() {
                    if (it.result)
                      try {
                        ln();
                      } catch (Ca) {
                        Je.fail(Ca);
                      }
                    else
                      Je.done = !0, Je.start = function() {
                        throw new Error("Cursor behind last entry");
                      }, Je.stop();
                  };
                  return it.onsuccess = at(function(Ca) {
                    it.onsuccess = sa, sa();
                  }), Je.continue = vn, Je.continuePrimaryKey = Ht, Je.advance = pt, sa(), xn;
                }, xe(Je);
              }, ge);
            });
          }
          function te(ee, fe) {
            return function(ie) {
              return new Promise(function(ne, re) {
                var Me;
                ne = at(ne);
                var xe = ie.trans, ge = ie.values, De = ie.limit, dt = ie.query, Ve = (Me = ie.direction) !== null && Me !== void 0 ? Me : "next", Ue = De === 1 / 0 ? void 0 : De, We = dt.index, it = dt.range, Lt = xe.objectStore(ue), Je = We.isPrimaryKey ? Lt : Lt.index(We.name), vn = g(it);
                if (De === 0)
                  return ne({ result: [] });
                if (fe) {
                  var Ht = {
                    query: vn,
                    count: Ue,
                    direction: Ve
                  }, pt = ge ? Je.getAll(Ht) : Je.getAllKeys(Ht);
                  pt.onsuccess = function(xn) {
                    return ne({ result: xn.target.result });
                  }, pt.onerror = Be(re);
                } else if (ee && Ve === "next") {
                  var pt = ge ? Je.getAll(vn, Ue) : Je.getAllKeys(vn, Ue);
                  pt.onsuccess = function(sa) {
                    return ne({ result: sa.target.result });
                  }, pt.onerror = Be(re);
                } else {
                  var lt = 0, rn = ge || !("openKeyCursor" in Je) ? Je.openCursor(vn, Ve) : Je.openKeyCursor(vn, Ve), ln = [];
                  rn.onsuccess = function() {
                    var xn = rn.result;
                    if (!xn)
                      return ne({ result: ln });
                    if (ln.push(ge ? xn.value : xn.primaryKey), ++lt === De)
                      return ne({ result: ln });
                    xn.continue();
                  }, rn.onerror = Be(re);
                }
              });
            };
          }
          return {
            name: ue,
            schema: W,
            mutate: q,
            getMany: function(ee) {
              var fe = ee.trans, ie = ee.keys;
              return new Promise(function(ne, re) {
                ne = at(ne);
                for (var Me = fe.objectStore(ue), xe = ie.length, ge = new Array(xe), De = 0, dt = 0, Ve, Ue = function(Je) {
                  var vn = Je.target;
                  (ge[vn._pos] = vn.result) != null, ++dt === De && ne(ge);
                }, We = Be(re), it = 0; it < xe; ++it) {
                  var Lt = ie[it];
                  Lt != null && (Ve = Me.get(ie[it]), Ve._pos = it, Ve.onsuccess = Ue, Ve.onerror = We, ++De);
                }
                De === 0 && ne(ge);
              });
            },
            get: function(ee) {
              var fe = ee.trans, ie = ee.key;
              return new Promise(function(ne, re) {
                ne = at(ne);
                var Me = fe.objectStore(ue), xe = Me.get(ie);
                xe.onsuccess = function(ge) {
                  return ne(ge.target.result);
                }, xe.onerror = Be(re);
              });
            },
            query: te(O, z),
            openCursor: $,
            count: function(ee) {
              var fe = ee.query, ie = ee.trans, ne = fe.index, re = fe.range;
              return new Promise(function(Me, xe) {
                var ge = ie.objectStore(ue), De = ne.isPrimaryKey ? ge : ge.index(ne.name), dt = g(re), Ve = dt ? De.count(dt) : De.count();
                Ve.onsuccess = at(function(Ue) {
                  return Me(Ue.target.result);
                }), Ve.onerror = Be(xe);
              });
            }
          };
        }
        var E = p(c, h), k = E.schema, O = E.hasGetAll, z = E.hasIdb3Features, Y = k.tables.map(function(W) {
          return _(W);
        }), Z = {};
        return Y.forEach(function(W) {
          return Z[W.name] = W;
        }), {
          stack: "dbcore",
          transaction: c.transaction.bind(c),
          table: function(W) {
            var ue = Z[W];
            if (!ue)
              throw new Error("Table '".concat(W, "' not found"));
            return Z[W];
          },
          MIN_KEY: -1 / 0,
          MAX_KEY: mr(f),
          schema: k
        };
      }
      function mu(c, f) {
        return f.reduce(function(h, p) {
          var g = p.create;
          return d(d({}, h), g(h));
        }, c);
      }
      function bf(c, f, h, p) {
        var g = h.IDBKeyRange;
        h.indexedDB;
        var _ = mu(gf(f, g, p), c.dbcore);
        return {
          dbcore: _
        };
      }
      function ms(c, f) {
        var h = f.db, p = bf(c._middlewares, h, c._deps, f);
        c.core = p.dbcore, c.tables.forEach(function(g) {
          var _ = g.name;
          c.core.schema.tables.some(function(E) {
            return E.name === _;
          }) && (g.core = c.core.table(_), c[_] instanceof c.Table && (c[_].core = g.core));
        });
      }
      function ps(c, f, h, p) {
        h.forEach(function(g) {
          var _ = p[g];
          f.forEach(function(E) {
            var k = oe(E, g);
            (!k || "value" in k && k.value === void 0) && (E === c.Transaction.prototype || E instanceof c.Transaction ? K(E, g, {
              get: function() {
                return this.table(g);
              },
              set: function(O) {
                w(this, g, {
                  value: O,
                  writable: !0,
                  configurable: !0,
                  enumerable: !0
                });
              }
            }) : E[g] = new c.Table(g, _));
          });
        });
      }
      function pu(c, f) {
        f.forEach(function(h) {
          for (var p in h)
            h[p] instanceof c.Table && delete h[p];
        });
      }
      function _f(c, f) {
        return c._cfg.version - f._cfg.version;
      }
      function Ro(c, f, h, p) {
        var g = c._dbSchema;
        h.objectStoreNames.contains("$meta") && !g.$meta && (g.$meta = fu("$meta", Do("")[0], []), c._storeNames.push("$meta"));
        var _ = c._createTransaction("readwrite", c._storeNames, g);
        _.create(h), _._completion.catch(p);
        var E = _._reject.bind(_), k = Ce.transless || Ce;
        Ta(function() {
          if (Ce.trans = _, Ce.transless = k, f === 0)
            b(g).forEach(function(O) {
              Rl(h, O, g[O].primKey, g[O].indexes);
            }), ms(c, h), Te.follow(function() {
              return c.on.populate.fire(_);
            }).catch(E);
          else
            return ms(c, h), xf(c, _, f).then(function(O) {
              return Tf(c, O, _, h);
            }).catch(E);
        });
      }
      function Sf(c, f) {
        No(c._dbSchema, f), f.db.version % 10 === 0 && !f.objectStoreNames.contains("$meta") && f.db.createObjectStore("$meta").add(Math.ceil(f.db.version / 10 - 1), "version");
        var h = Nl(c, c.idbdb, f);
        ys(c, c._dbSchema, f);
        for (var p = vu(h, c._dbSchema), g = function(z) {
          if (z.change.length || z.recreate)
            return console.warn("Unable to patch indexes of table ".concat(z.name, " because it has changes on the type of index or primary key.")), { value: void 0 };
          var Y = f.objectStore(z.name);
          z.add.forEach(function(Z) {
            Mn && console.debug("Dexie upgrade patch: Creating missing index ".concat(z.name, ".").concat(Z.src)), vs(Y, Z);
          });
        }, _ = 0, E = p.change; _ < E.length; _++) {
          var k = E[_], O = g(k);
          if (typeof O == "object")
            return O.value;
        }
      }
      function xf(c, f, h) {
        return f.storeNames.includes("$meta") ? f.table("$meta").get("version").then(function(p) {
          return p ?? h;
        }) : Te.resolve(h);
      }
      function Tf(c, f, h, p) {
        var g = [], _ = c._versions, E = c._dbSchema = Nl(c, c.idbdb, p), k = _.filter(function(z) {
          return z._cfg.version >= f;
        });
        if (k.length === 0)
          return Te.resolve();
        k.forEach(function(z) {
          g.push(function() {
            var Y = E, Z = z._cfg.dbschema;
            ys(c, Y, p), ys(c, Z, p), E = c._dbSchema = Z;
            var W = vu(Y, Z);
            W.add.forEach(function(fe) {
              Rl(p, fe[0], fe[1].primKey, fe[1].indexes);
            }), W.change.forEach(function(fe) {
              if (fe.recreate)
                throw new ve.Upgrade("Not yet support for changing primary key");
              var ie = p.objectStore(fe.name);
              fe.add.forEach(function(ne) {
                return vs(ie, ne);
              }), fe.change.forEach(function(ne) {
                ie.deleteIndex(ne.name), vs(ie, ne);
              }), fe.del.forEach(function(ne) {
                return ie.deleteIndex(ne);
              });
            });
            var ue = z._cfg.contentUpgrade;
            if (ue && z._cfg.version > f) {
              ms(c, p), h._memoizedTables = {};
              var q = ct(Z);
              W.del.forEach(function(fe) {
                q[fe] = Y[fe];
              }), pu(c, [c.Transaction.prototype]), ps(c, [c.Transaction.prototype], b(q), q), h.schema = q;
              var $ = mt(ue);
              $ && qi();
              var te, ee = Te.follow(function() {
                if (te = ue(h), te && $) {
                  var fe = ii.bind(null, null);
                  te.then(fe, fe);
                }
              });
              return te && typeof te.then == "function" ? Te.resolve(te) : ee.then(function() {
                return te;
              });
            }
          }), g.push(function(Y) {
            var Z = z._cfg.dbschema;
            Af(Z, Y), pu(c, [c.Transaction.prototype]), ps(c, [c.Transaction.prototype], c._storeNames, c._dbSchema), h.schema = c._dbSchema;
          }), g.push(function(Y) {
            c.idbdb.objectStoreNames.contains("$meta") && (Math.ceil(c.idbdb.version / 10) === z._cfg.version ? (c.idbdb.deleteObjectStore("$meta"), delete c._dbSchema.$meta, c._storeNames = c._storeNames.filter(function(Z) {
              return Z !== "$meta";
            })) : Y.objectStore("$meta").put(z._cfg.version, "version"));
          });
        });
        function O() {
          return g.length ? Te.resolve(g.shift()(h.idbtrans)).then(O) : Te.resolve();
        }
        return O().then(function() {
          No(E, p);
        });
      }
      function vu(c, f) {
        var h = {
          del: [],
          add: [],
          change: []
        }, p;
        for (p in c)
          f[p] || h.del.push(p);
        for (p in f) {
          var g = c[p], _ = f[p];
          if (!g)
            h.add.push([p, _]);
          else {
            var E = {
              name: p,
              def: _,
              recreate: !1,
              del: [],
              add: [],
              change: []
            };
            if ("" + (g.primKey.keyPath || "") != "" + (_.primKey.keyPath || "") || g.primKey.auto !== _.primKey.auto)
              E.recreate = !0, h.change.push(E);
            else {
              var k = g.idxByName, O = _.idxByName, z = void 0;
              for (z in k)
                O[z] || E.del.push(z);
              for (z in O) {
                var Y = k[z], Z = O[z];
                Y ? Y.src !== Z.src && E.change.push(Z) : E.add.push(Z);
              }
              (E.del.length > 0 || E.add.length > 0 || E.change.length > 0) && h.change.push(E);
            }
          }
        }
        return h;
      }
      function Rl(c, f, h, p) {
        var g = c.db.createObjectStore(f, h.keyPath ? { keyPath: h.keyPath, autoIncrement: h.auto } : { autoIncrement: h.auto });
        return p.forEach(function(_) {
          return vs(g, _);
        }), g;
      }
      function No(c, f) {
        b(c).forEach(function(h) {
          f.db.objectStoreNames.contains(h) || (Mn && console.debug("Dexie: Creating missing table", h), Rl(f, h, c[h].primKey, c[h].indexes));
        });
      }
      function Af(c, f) {
        [].slice.call(f.db.objectStoreNames).forEach(function(h) {
          return c[h] == null && f.db.deleteObjectStore(h);
        });
      }
      function vs(c, f) {
        c.createIndex(f.name, f.keyPath, {
          unique: f.unique,
          multiEntry: f.multi
        });
      }
      function Nl(c, f, h) {
        var p = {}, g = we(f.objectStoreNames, 0);
        return g.forEach(function(_) {
          for (var E = h.objectStore(_), k = E.keyPath, O = Oa(Gr(k), k || "", !0, !1, !!E.autoIncrement, k && typeof k != "string", !0), z = [], Y = 0; Y < E.indexNames.length; ++Y) {
            var Z = E.index(E.indexNames[Y]);
            k = Z.keyPath;
            var W = Oa(Z.name, k, !!Z.unique, !!Z.multiEntry, !1, k && typeof k != "string", !1);
            z.push(W);
          }
          p[_] = fu(_, O, z);
        }), p;
      }
      function Ef(c, f, h) {
        c.verno = f.version / 10;
        var p = c._dbSchema = Nl(c, f, h);
        c._storeNames = we(f.objectStoreNames, 0), ps(c, [c._allTables], b(p), p);
      }
      function Mf(c, f) {
        var h = Nl(c, c.idbdb, f), p = vu(h, c._dbSchema);
        return !(p.add.length || p.change.some(function(g) {
          return g.add.length || g.change.length;
        }));
      }
      function ys(c, f, h) {
        for (var p = h.db.objectStoreNames, g = 0; g < p.length; ++g) {
          var _ = p[g], E = h.objectStore(_);
          c._hasGetAll = "getAll" in E;
          for (var k = 0; k < E.indexNames.length; ++k) {
            var O = E.indexNames[k], z = E.index(O).keyPath, Y = typeof z == "string" ? z : "[" + we(z).join("+") + "]";
            if (f[_]) {
              var Z = f[_].idxByName[Y];
              Z && (Z.name = O, delete f[_].idxByName[Y], f[_].idxByName[O] = Z);
            }
          }
        }
        typeof navigator < "u" && /Safari/.test(navigator.userAgent) && !/(Chrome\\/|Edge\\/)/.test(navigator.userAgent) && y.WorkerGlobalScope && y instanceof y.WorkerGlobalScope && [].concat(navigator.userAgent.match(/Safari\\/(\\d*)/))[1] < 604 && (c._hasGetAll = !1);
      }
      function Do(c) {
        return c.split(",").map(function(f, h) {
          var p, g = f.split(":"), _ = (p = g[1]) === null || p === void 0 ? void 0 : p.trim();
          f = g[0].trim();
          var E = f.replace(/([&*]|\\+\\+)/g, ""), k = /^\\[/.test(E) ? E.match(/^\\[(.*)\\]$/)[1].split("+") : E;
          return Oa(E, k || null, /\\&/.test(f), /\\*/.test(f), /\\+\\+/.test(f), x(k), h === 0, _);
        });
      }
      var kf = (function() {
        function c() {
        }
        return c.prototype._createTableSchema = function(f, h, p) {
          return fu(f, h, p);
        }, c.prototype._parseIndexSyntax = function(f) {
          return Do(f);
        }, c.prototype._parseStoresSpec = function(f, h) {
          var p = this;
          b(f).forEach(function(g) {
            if (f[g] !== null) {
              var _ = p._parseIndexSyntax(f[g]), E = _.shift();
              if (!E)
                throw new ve.Schema("Invalid schema for table " + g + ": " + f[g]);
              if (E.unique = !0, E.multi)
                throw new ve.Schema("Primary key cannot be multiEntry*");
              _.forEach(function(O) {
                if (O.auto)
                  throw new ve.Schema("Only primary key can be marked as autoIncrement (++)");
                if (!O.keyPath)
                  throw new ve.Schema("Index must have a name and cannot be an empty string");
              });
              var k = p._createTableSchema(g, E, _);
              h[g] = k;
            }
          });
        }, c.prototype.stores = function(f) {
          var h = this.db;
          this._cfg.storesSource = this._cfg.storesSource ? M(this._cfg.storesSource, f) : f;
          var p = h._versions, g = {}, _ = {};
          return p.forEach(function(E) {
            M(g, E._cfg.storesSource), _ = E._cfg.dbschema = {}, E._parseStoresSpec(g, _);
          }), h._dbSchema = _, pu(h, [h._allTables, h, h.Transaction.prototype]), ps(h, [h._allTables, h, h.Transaction.prototype, this._cfg.tables], b(_), _), h._storeNames = b(_), this;
        }, c.prototype.upgrade = function(f) {
          return this._cfg.contentUpgrade = Gn(this._cfg.contentUpgrade || ft, f), this;
        }, c;
      })();
      function Of(c) {
        return Ma(kf.prototype, function(h) {
          this.db = c, this._cfg = {
            version: h,
            storesSource: null,
            dbschema: {},
            tables: {},
            contentUpgrade: null
          };
        });
      }
      var Dl = wf();
      function wf() {
        if (typeof FinalizationRegistry < "u" && typeof WeakRef < "u") {
          var c = /* @__PURE__ */ new Set(), f = new FinalizationRegistry(function(E) {
            c.delete(E);
          }), h = function() {
            return Array.from(c).map(function(E) {
              return E.deref();
            }).filter(function(E) {
              return E !== void 0;
            });
          }, p = function(E) {
            var k = new WeakRef(E._novip);
            if (c.add(k), f.register(E._novip, k, k), c.size > E._options.maxConnections) {
              var O = c.values().next().value;
              c.delete(O), f.unregister(O);
            }
          }, g = function(E) {
            if (E)
              for (var k = c.values(), O = k.next(); !O.done; ) {
                var z = O.value;
                if (z.deref() === E._novip) {
                  c.delete(z), f.unregister(z);
                  return;
                }
                O = k.next();
              }
          };
          return { toArray: h, add: p, remove: g };
        } else {
          var _ = [], h = function() {
            return _;
          }, p = function(z) {
            _.push(z._novip);
          }, g = function(z) {
            if (z) {
              var Y = _.indexOf(z._novip);
              Y !== -1 && _.splice(Y, 1);
            }
          };
          return { toArray: h, add: p, remove: g };
        }
      }
      function yu(c, f) {
        var h = c._dbNamesDB;
        return h || (h = c._dbNamesDB = new Oi(cr, {
          addons: [],
          indexedDB: c,
          IDBKeyRange: f
        }), h.version(1).stores({ dbnames: "name" })), h.table("dbnames");
      }
      function gu(c) {
        return c && typeof c.databases == "function";
      }
      function Cf(c) {
        var f = c.indexedDB, h = c.IDBKeyRange;
        return gu(f) ? Promise.resolve(f.databases()).then(function(p) {
          return p.map(function(g) {
            return g.name;
          }).filter(function(g) {
            return g !== cr;
          });
        }) : yu(f, h).toCollection().primaryKeys();
      }
      function bu(c, f) {
        var h = c.indexedDB, p = c.IDBKeyRange;
        !gu(h) && f !== cr && yu(h, p).put({ name: f }).catch(ft);
      }
      function zl(c, f) {
        var h = c.indexedDB, p = c.IDBKeyRange;
        !gu(h) && f !== cr && yu(h, p).delete(f).catch(ft);
      }
      function _u(c) {
        return Ta(function() {
          return Ce.letThrough = !0, c();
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
      var gs;
      function bs(c) {
        return !("from" in c);
      }
      var Ln = function(c, f) {
        if (this)
          M(this, arguments.length ? { d: 1, from: c, to: arguments.length > 1 ? f : c } : { d: 0 });
        else {
          var h = new Ln();
          return c && "d" in c && M(h, c), h;
        }
      };
      D(Ln.prototype, (gs = {
        add: function(c) {
          return ci(this, c), this;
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
          var f = _s(this).next(c).value;
          return f && nt(f.from, c) <= 0 && nt(f.to, c) >= 0;
        }
      }, gs[Ft] = function() {
        return _s(this);
      }, gs));
      function Xr(c, f, h) {
        var p = nt(f, h);
        if (!isNaN(p)) {
          if (p > 0)
            throw RangeError();
          if (bs(c))
            return M(c, { from: f, to: h, d: 1 });
          var g = c.l, _ = c.r;
          if (nt(h, c.from) < 0)
            return g ? Xr(g, f, h) : c.l = { from: f, to: h, d: 1, l: null, r: null }, jo(c);
          if (nt(f, c.to) > 0)
            return _ ? Xr(_, f, h) : c.r = { from: f, to: h, d: 1, l: null, r: null }, jo(c);
          nt(f, c.from) < 0 && (c.from = f, c.l = null, c.d = _ ? _.d + 1 : 1), nt(h, c.to) > 0 && (c.to = h, c.r = null, c.d = c.l ? c.l.d + 1 : 1);
          var E = !c.r;
          g && !c.l && ci(c, g), _ && E && ci(c, _);
        }
      }
      function ci(c, f) {
        function h(p, g) {
          var _ = g.from, E = g.to, k = g.l, O = g.r;
          Xr(p, _, E), k && h(p, k), O && h(p, O);
        }
        bs(f) || h(c, f);
      }
      function Io(c, f) {
        var h = _s(f), p = h.next();
        if (p.done)
          return !1;
        for (var g = p.value, _ = _s(c), E = _.next(g.from), k = E.value; !p.done && !E.done; ) {
          if (nt(k.from, g.to) <= 0 && nt(k.to, g.from) >= 0)
            return !0;
          nt(g.from, k.from) < 0 ? g = (p = h.next(k.from)).value : k = (E = _.next(g.from)).value;
        }
        return !1;
      }
      function _s(c) {
        var f = bs(c) ? null : { s: 0, n: c };
        return {
          next: function(h) {
            for (var p = arguments.length > 0; f; )
              switch (f.s) {
                case 0:
                  if (f.s = 1, p)
                    for (; f.n.l && nt(h, f.n.from) < 0; )
                      f = { up: f, n: f.n.l, s: 1 };
                  else
                    for (; f.n.l; )
                      f = { up: f, n: f.n.l, s: 1 };
                case 1:
                  if (f.s = 2, !p || nt(h, f.n.to) <= 0)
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
      function jo(c) {
        var f, h, p = (((f = c.r) === null || f === void 0 ? void 0 : f.d) || 0) - (((h = c.l) === null || h === void 0 ? void 0 : h.d) || 0), g = p > 1 ? "r" : p < -1 ? "l" : "";
        if (g) {
          var _ = g === "r" ? "l" : "r", E = d({}, c), k = c[g];
          c.from = k.from, c.to = k.to, c[g] = k[g], E[g] = k[_], c[_] = E, E.d = Su(E);
        }
        c.d = Su(c);
      }
      function Su(c) {
        var f = c.r, h = c.l;
        return (f ? h ? Math.max(f.d, h.d) : f.d : h ? h.d : 0) + 1;
      }
      function Il(c, f) {
        return b(f).forEach(function(h) {
          c[h] ? ci(c[h], f[h]) : c[h] = Oe(f[h]);
        }), c;
      }
      function vr(c, f) {
        return c.all || f.all || Object.keys(c).some(function(h) {
          return f[h] && Io(f[h], c[h]);
        });
      }
      var Ka = {}, xu = {}, Zr = !1;
      function jl(c, f) {
        Il(xu, c), Zr || (Zr = !0, setTimeout(function() {
          Zr = !1;
          var h = xu;
          xu = {}, Ss(h, !1);
        }, 0));
      }
      function Ss(c, f) {
        f === void 0 && (f = !1);
        var h = /* @__PURE__ */ new Set();
        if (c.all)
          for (var p = 0, g = Object.values(Ka); p < g.length; p++) {
            var _ = g[p];
            xs(_, c, h, f);
          }
        else
          for (var E in c) {
            var k = /^idb\\:\\/\\/(.*)\\/(.*)\\//.exec(E);
            if (k) {
              var O = k[1], z = k[2], _ = Ka["idb://".concat(O, "/").concat(z)];
              _ && xs(_, c, h, f);
            }
          }
        h.forEach(function(Y) {
          return Y();
        });
      }
      function xs(c, f, h, p) {
        for (var g = [], _ = 0, E = Object.entries(c.queries.query); _ < E.length; _++) {
          for (var k = E[_], O = k[0], z = k[1], Y = [], Z = 0, W = z; Z < W.length; Z++) {
            var ue = W[Z];
            vr(f, ue.obsSet) ? ue.subscribers.forEach(function(ee) {
              return h.add(ee);
            }) : p && Y.push(ue);
          }
          p && g.push([O, Y]);
        }
        if (p)
          for (var q = 0, $ = g; q < $.length; q++) {
            var te = $[q], O = te[0], Y = te[1];
            c.queries.query[O] = Y;
          }
      }
      function Tu(c) {
        var f = c._state, h = c._deps.indexedDB;
        if (f.isBeingOpened || c.idbdb)
          return f.dbReadyPromise.then(function() {
            return f.dbOpenError ? ht(f.dbOpenError) : c;
          });
        f.isBeingOpened = !0, f.dbOpenError = null, f.openComplete = !1;
        var p = f.openCanceller, g = Math.round(c.verno * 10), _ = !1;
        function E() {
          if (f.openCanceller !== p)
            throw new ve.DatabaseClosed("db.open() was cancelled");
        }
        var k = f.dbReadyResolve, O = null, z = !1, Y = function() {
          return new Te(function(W, ue) {
            if (E(), !h)
              throw new ve.MissingAPI();
            var q = c.name, $ = f.autoSchema || !g ? h.open(q) : h.open(q, g);
            if (!$)
              throw new ve.MissingAPI();
            $.onerror = Be(ue), $.onblocked = at(c._fireOnBlocked), $.onupgradeneeded = at(function(te) {
              if (O = $.transaction, f.autoSchema && !c._options.allowEmptyDB) {
                $.onerror = Ot, O.abort(), $.result.close();
                var ee = h.deleteDatabase(q);
                ee.onsuccess = ee.onerror = at(function() {
                  ue(new ve.NoSuchDatabase("Database ".concat(q, " doesnt exist")));
                });
              } else {
                O.onerror = Be(ue);
                var fe = te.oldVersion > Math.pow(2, 62) ? 0 : te.oldVersion;
                z = fe < 1, c.idbdb = $.result, _ && Sf(c, O), Ro(c, fe / 10, O, ue);
              }
            }, ue), $.onsuccess = at(function() {
              O = null;
              var te = c.idbdb = $.result, ee = we(te.objectStoreNames);
              if (ee.length > 0)
                try {
                  var fe = te.transaction(du(ee), "readonly");
                  if (f.autoSchema)
                    Ef(c, te, fe);
                  else if (ys(c, c._dbSchema, fe), !Mf(c, fe) && !_)
                    return console.warn("Dexie SchemaDiff: Schema was extended without increasing the number passed to db.version(). Dexie will add missing parts and increment native version number to workaround this."), te.close(), g = te.version + 1, _ = !0, W(Y());
                  ms(c, fe);
                } catch {
                }
              Dl.add(c), te.onversionchange = at(function(ie) {
                f.vcFired = !0, c.on("versionchange").fire(ie);
              }), te.onclose = at(function() {
                c.close({ disableAutoOpen: !1 });
              }), z && bu(c._deps, q), W();
            }, ue);
          }).catch(function(W) {
            switch (W?.name) {
              case "UnknownError":
                if (f.PR1398_maxLoop > 0)
                  return f.PR1398_maxLoop--, console.warn("Dexie: Workaround for Chrome UnknownError on open()"), Y();
                break;
              case "VersionError":
                if (g > 0)
                  return g = 0, Y();
                break;
            }
            return Te.reject(W);
          });
        }, Z = typeof navigator < "u" && !!h && h === y.indexedDB;
        return Te.race([
          p,
          (Z ? zo() : Te.resolve()).then(Y)
        ]).then(function() {
          return E(), f.onReadyBeingFired = [], Te.resolve(_u(function() {
            return c.on.ready.fire(c.vip);
          })).then(function W() {
            if (f.onReadyBeingFired.length > 0) {
              var ue = f.onReadyBeingFired.reduce(Gn, ft);
              return f.onReadyBeingFired = [], Te.resolve(_u(function() {
                return ue(c.vip);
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
          return p === f.openCanceller && c._close(), ht(W);
        }).finally(function() {
          f.openComplete = !0, k();
        }).then(function() {
          if (z) {
            var W = {};
            c.tables.forEach(function(ue) {
              ue.schema.indexes.forEach(function(q) {
                q.name && (W["idb://".concat(c.name, "/").concat(ue.name, "/").concat(q.name)] = new Ln(-1 / 0, [[[]]]));
              }), W["idb://".concat(c.name, "/").concat(ue.name, "/")] = W["idb://".concat(c.name, "/").concat(ue.name, "/:dels")] = new Ln(-1 / 0, [[[]]]);
            }), pn(Bn).fire(W), Ss(W, !0);
          }
          return c;
        });
      }
      function Ts(c) {
        var f = function(E) {
          return c.next(E);
        }, h = function(E) {
          return c.throw(E);
        }, p = _(f), g = _(h);
        function _(E) {
          return function(k) {
            var O = E(k), z = O.value;
            return O.done ? z : !z || typeof z.then != "function" ? x(z) ? Promise.all(z).then(p, g) : p(z) : z.then(p, g);
          };
        }
        return _(f)();
      }
      function Bo(c, f, h) {
        var p = arguments.length;
        if (p < 2)
          throw new ve.InvalidArgument("Too few arguments");
        for (var g = new Array(p - 1); --p; )
          g[p - 1] = arguments[p];
        h = g.pop();
        var _ = xt(g);
        return [c, _, h];
      }
      function Au(c, f, h, p, g) {
        return Te.resolve().then(function() {
          var _ = Ce.transless || Ce, E = c._createTransaction(f, h, c._dbSchema, p);
          E.explicit = !0;
          var k = {
            trans: E,
            transless: _
          };
          if (p)
            E.idbtrans = p.idbtrans;
          else
            try {
              E.create(), E.idbtrans._explicit = !0, c._state.PR1398_maxLoop = 3;
            } catch (Z) {
              return Z.name === en.InvalidState && c.isOpen() && --c._state.PR1398_maxLoop > 0 ? (console.warn("Dexie: Need to reopen db"), c.close({ disableAutoOpen: !1 }), c.open().then(function() {
                return Au(c, f, h, null, g);
              })) : ht(Z);
            }
          var O = mt(g);
          O && qi();
          var z, Y = Te.follow(function() {
            if (z = g.call(E, E), z)
              if (O) {
                var Z = ii.bind(null, null);
                z.then(Z, Z);
              } else typeof z.next == "function" && typeof z.throw == "function" && (z = Ts(z));
          }, k);
          return (z && typeof z.then == "function" ? Te.resolve(z).then(function(Z) {
            return E.active ? Z : ht(new ve.PrematureCommit("Transaction committed too early. See http://bit.ly/2kdckMn"));
          }) : Y.then(function() {
            return z;
          })).then(function(Z) {
            return p && E._resolve(), E._completion.then(function() {
              return Z;
            });
          }).catch(function(Z) {
            return E._reject(Z), ht(Z);
          });
        });
      }
      function As(c, f, h) {
        for (var p = x(c) ? c.slice() : [c], g = 0; g < h; ++g)
          p.push(f);
        return p;
      }
      function Rf(c) {
        return d(d({}, c), { table: function(f) {
          var h = c.table(f), p = h.schema, g = /* @__PURE__ */ Object.create(null), _ = [];
          function E($, te, ee) {
            var fe = Cl($), ie = g[fe] = g[fe] || [], ne = $ == null ? 0 : typeof $ == "string" ? 1 : $.length, re = te > 0, Me = d(d({}, ee), { name: re ? "".concat(fe, "(virtual-from:").concat(ee.name, ")") : ee.name, lowLevelIndex: ee, isVirtual: re, keyTail: te, keyLength: ne, extractKey: pr($), unique: !re && ee.unique });
            if (ie.push(Me), Me.isPrimaryKey || _.push(Me), ne > 1) {
              var xe = ne === 2 ? $[0] : $.slice(0, ne - 1);
              E(xe, te + 1, ee);
            }
            return ie.sort(function(ge, De) {
              return ge.keyTail - De.keyTail;
            }), Me;
          }
          var k = E(p.primaryKey.keyPath, 0, p.primaryKey);
          g[":id"] = [k];
          for (var O = 0, z = p.indexes; O < z.length; O++) {
            var Y = z[O];
            E(Y.keyPath, 0, Y);
          }
          function Z($) {
            var te = g[Cl($)];
            return te && te[0];
          }
          function W($, te) {
            return {
              type: $.type === 1 ? 2 : $.type,
              lower: As($.lower, $.lowerOpen ? c.MAX_KEY : c.MIN_KEY, te),
              lowerOpen: !0,
              upper: As($.upper, $.upperOpen ? c.MIN_KEY : c.MAX_KEY, te),
              upperOpen: !0
            };
          }
          function ue($) {
            var te = $.query.index;
            return te.isVirtual ? d(d({}, $), { query: {
              index: te.lowLevelIndex,
              range: W($.query.range, te.keyTail)
            } }) : $;
          }
          var q = d(d({}, h), { schema: d(d({}, p), { primaryKey: k, indexes: _, getIndexByKeyPath: Z }), count: function($) {
            return h.count(ue($));
          }, query: function($) {
            return h.query(ue($));
          }, openCursor: function($) {
            var te = $.query.index, ee = te.keyTail, fe = te.isVirtual, ie = te.keyLength;
            if (!fe)
              return h.openCursor($);
            function ne(re) {
              function Me(ge) {
                ge != null ? re.continue(As(ge, $.reverse ? c.MAX_KEY : c.MIN_KEY, ee)) : $.unique ? re.continue(re.key.slice(0, ie).concat($.reverse ? c.MIN_KEY : c.MAX_KEY, ee)) : re.continue();
              }
              var xe = Object.create(re, {
                continue: { value: Me },
                continuePrimaryKey: {
                  value: function(ge, De) {
                    re.continuePrimaryKey(As(ge, c.MAX_KEY, ee), De);
                  }
                },
                primaryKey: {
                  get: function() {
                    return re.primaryKey;
                  }
                },
                key: {
                  get: function() {
                    var ge = re.key;
                    return ie === 1 ? ge[0] : ge.slice(0, ie);
                  }
                },
                value: {
                  get: function() {
                    return re.value;
                  }
                }
              });
              return xe;
            }
            return h.openCursor(ue($)).then(function(re) {
              return re && ne(re);
            });
          } });
          return q;
        } });
      }
      var Nf = {
        stack: "dbcore",
        name: "VirtualIndexMiddleware",
        level: 1,
        create: Rf
      };
      function Eu(c, f, h, p) {
        return h = h || {}, p = p || "", b(c).forEach(function(g) {
          if (!C(f, g))
            h[p + g] = void 0;
          else {
            var _ = c[g], E = f[g];
            if (typeof _ == "object" && typeof E == "object" && _ && E) {
              var k = Pt(_), O = Pt(E);
              k !== O ? h[p + g] = f[g] : k === "Object" ? Eu(_, E, h, p + g + ".") : _ !== E && (h[p + g] = f[g]);
            } else _ !== E && (h[p + g] = f[g]);
          }
        }), b(f).forEach(function(g) {
          C(c, g) || (h[p + g] = f[g]);
        }), h;
      }
      function Mu(c, f) {
        return f.type === "delete" ? f.keys : f.keys || f.values.map(c.extractKey);
      }
      var ma = {
        stack: "dbcore",
        name: "HooksMiddleware",
        level: 2,
        create: function(c) {
          return d(d({}, c), { table: function(f) {
            var h = c.table(f), p = h.schema.primaryKey, g = d(d({}, h), { mutate: function(_) {
              var E = Ce.trans, k = E.table(f).hook, O = k.deleting, z = k.creating, Y = k.updating;
              switch (_.type) {
                case "add":
                  if (z.fire === ft)
                    break;
                  return E._promise("readwrite", function() {
                    return Z(_);
                  }, !0);
                case "put":
                  if (z.fire === ft && Y.fire === ft)
                    break;
                  return E._promise("readwrite", function() {
                    return Z(_);
                  }, !0);
                case "delete":
                  if (O.fire === ft)
                    break;
                  return E._promise("readwrite", function() {
                    return Z(_);
                  }, !0);
                case "deleteRange":
                  if (O.fire === ft)
                    break;
                  return E._promise("readwrite", function() {
                    return W(_);
                  }, !0);
              }
              return h.mutate(_);
              function Z(q) {
                var $ = Ce.trans, te = q.keys || Mu(p, q);
                if (!te)
                  throw new Error("Keys missing");
                return q = q.type === "add" || q.type === "put" ? d(d({}, q), { keys: te }) : d({}, q), q.type !== "delete" && (q.values = m([], q.values)), q.keys && (q.keys = m([], q.keys)), Bl(h, q, te).then(function(ee) {
                  var fe = te.map(function(ie, ne) {
                    var re = ee[ne], Me = { onerror: null, onsuccess: null };
                    if (q.type === "delete")
                      O.fire.call(Me, ie, re, $);
                    else if (q.type === "add" || re === void 0) {
                      var xe = z.fire.call(Me, ie, q.values[ne], $);
                      ie == null && xe != null && (ie = xe, q.keys[ne] = ie, p.outbound || me(q.values[ne], p.keyPath, ie));
                    } else {
                      var ge = Eu(re, q.values[ne]), De = Y.fire.call(Me, ge, ie, re, $);
                      if (De) {
                        var dt = q.values[ne];
                        Object.keys(De).forEach(function(Ve) {
                          C(dt, Ve) ? dt[Ve] = De[Ve] : me(dt, Ve, De[Ve]);
                        });
                      }
                    }
                    return Me;
                  });
                  return h.mutate(q).then(function(ie) {
                    for (var ne = ie.failures, re = ie.results, Me = ie.numFailures, xe = ie.lastResult, ge = 0; ge < te.length; ++ge) {
                      var De = re ? re[ge] : te[ge], dt = fe[ge];
                      De == null ? dt.onerror && dt.onerror(ne[ge]) : dt.onsuccess && dt.onsuccess(
                        q.type === "put" && ee[ge] ? q.values[ge] : De
                      );
                    }
                    return { failures: ne, results: re, numFailures: Me, lastResult: xe };
                  }).catch(function(ie) {
                    return fe.forEach(function(ne) {
                      return ne.onerror && ne.onerror(ie);
                    }), Promise.reject(ie);
                  });
                });
              }
              function W(q) {
                return ue(q.trans, q.range, 1e4);
              }
              function ue(q, $, te) {
                return h.query({
                  trans: q,
                  values: !1,
                  query: { index: p, range: $ },
                  limit: te
                }).then(function(ee) {
                  var fe = ee.result;
                  return Z({
                    type: "delete",
                    keys: fe,
                    trans: q
                  }).then(function(ie) {
                    return ie.numFailures > 0 ? Promise.reject(ie.failures[0]) : fe.length < te ? {
                      failures: [],
                      numFailures: 0,
                      lastResult: void 0
                    } : ue(q, d(d({}, $), { lower: fe[fe.length - 1], lowerOpen: !0 }), te);
                  });
                });
              }
            } });
            return g;
          } });
        }
      };
      function Bl(c, f, h) {
        return f.type === "add" ? Promise.resolve([]) : c.getMany({
          trans: f.trans,
          keys: h,
          cache: "immutable"
        });
      }
      function Es(c, f, h) {
        try {
          if (!f || f.keys.length < c.length)
            return null;
          for (var p = [], g = 0, _ = 0; g < f.keys.length && _ < c.length; ++g)
            nt(f.keys[g], c[_]) === 0 && (p.push(h ? Se(f.values[g]) : f.values[g]), ++_);
          return p.length === c.length ? p : null;
        } catch {
          return null;
        }
      }
      var Uo = {
        stack: "dbcore",
        level: -1,
        create: function(c) {
          return {
            table: function(f) {
              var h = c.table(f);
              return d(d({}, h), { getMany: function(p) {
                if (!p.cache)
                  return h.getMany(p);
                var g = Es(p.keys, p.trans._cache, p.cache === "clone");
                return g ? Te.resolve(g) : h.getMany(p).then(function(_) {
                  return p.trans._cache = {
                    keys: p.keys,
                    values: p.cache === "clone" ? Se(_) : _
                  }, _;
                });
              }, mutate: function(p) {
                return p.type !== "add" && (p.trans._cache = null), h.mutate(p);
              } });
            }
          };
        }
      };
      function ku(c, f) {
        return c.trans.mode === "readonly" && !!c.subscr && !c.trans.explicit && c.trans.db._options.cache !== "disabled" && !f.schema.primaryKey.outbound;
      }
      function Ou(c, f) {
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
      var Lo = {
        stack: "dbcore",
        level: 0,
        name: "Observability",
        create: function(c) {
          var f = c.schema.name, h = new Ln(c.MIN_KEY, c.MAX_KEY);
          return d(d({}, c), { transaction: function(p, g, _) {
            if (Ce.subscr && g !== "readonly")
              throw new ve.ReadOnly("Readwrite transaction in liveQuery context. Querier source: ".concat(Ce.querier));
            return c.transaction(p, g, _);
          }, table: function(p) {
            var g = c.table(p), _ = g.schema, E = _.primaryKey, k = _.indexes, O = E.extractKey, z = E.outbound, Y = E.autoIncrement && k.filter(function(q) {
              return q.compound && q.keyPath.includes(E.keyPath);
            }), Z = d(d({}, g), { mutate: function(q) {
              var $, te, ee = q.trans, fe = q.mutatedParts || (q.mutatedParts = {}), ie = function(We) {
                var it = "idb://".concat(f, "/").concat(p, "/").concat(We);
                return fe[it] || (fe[it] = new Ln());
              }, ne = ie(""), re = ie(":dels"), Me = q.type, xe = q.type === "deleteRange" ? [q.range] : q.type === "delete" ? [q.keys] : q.values.length < 50 ? [
                Mu(E, q).filter(function(We) {
                  return We != null;
                }),
                q.values
              ] : [], ge = xe[0], De = xe[1], dt = q.trans._cache;
              if (x(ge)) {
                ne.addKeys(ge);
                var Ve = Me === "delete" || ge.length === De.length ? Es(ge, dt) : null;
                Ve || re.addKeys(ge), (Ve || De) && wu(ie, _, Ve, De);
              } else if (ge) {
                var Ue = {
                  from: ($ = ge.lower) !== null && $ !== void 0 ? $ : c.MIN_KEY,
                  to: (te = ge.upper) !== null && te !== void 0 ? te : c.MAX_KEY
                };
                re.add(Ue), ne.add(Ue);
              } else
                ne.add(h), re.add(h), _.indexes.forEach(function(We) {
                  return ie(We.name).add(h);
                });
              return g.mutate(q).then(function(We) {
                return ge && (q.type === "add" || q.type === "put") && (ne.addKeys(We.results), Y && Y.forEach(function(it) {
                  for (var Lt = q.values.map(function(pt) {
                    return it.extractKey(pt);
                  }), Je = it.keyPath.findIndex(function(pt) {
                    return pt === E.keyPath;
                  }), vn = 0, Ht = We.results.length; vn < Ht; ++vn)
                    Lt[vn][Je] = We.results[vn];
                  ie(it.name).addKeys(Lt);
                })), ee.mutatedParts = Il(ee.mutatedParts || {}, fe), We;
              });
            } }), W = function(q) {
              var $, te, ee = q.query, fe = ee.index, ie = ee.range;
              return [
                fe,
                new Ln(($ = ie.lower) !== null && $ !== void 0 ? $ : c.MIN_KEY, (te = ie.upper) !== null && te !== void 0 ? te : c.MAX_KEY)
              ];
            }, ue = {
              get: function(q) {
                return [E, new Ln(q.key)];
              },
              getMany: function(q) {
                return [E, new Ln().addKeys(q.keys)];
              },
              count: W,
              query: W,
              openCursor: W
            };
            return b(ue).forEach(function(q) {
              Z[q] = function($) {
                var te = Ce.subscr, ee = !!te, fe = ku(Ce, g) && Ou(q, $), ie = fe ? $.obsSet = {} : te;
                if (ee) {
                  var ne = function(Ve) {
                    var Ue = "idb://".concat(f, "/").concat(p, "/").concat(Ve);
                    return ie[Ue] || (ie[Ue] = new Ln());
                  }, re = ne(""), Me = ne(":dels"), xe = ue[q]($), ge = xe[0], De = xe[1];
                  if (q === "query" && ge.isPrimaryKey && !$.values ? Me.add(De) : ne(ge.name || "").add(De), !ge.isPrimaryKey)
                    if (q === "count")
                      Me.add(h);
                    else {
                      var dt = q === "query" && z && $.values && g.query(d(d({}, $), { values: !1 }));
                      return g[q].apply(this, arguments).then(function(Ve) {
                        if (q === "query") {
                          if (z && $.values)
                            return dt.then(function(Lt) {
                              var Je = Lt.result;
                              return re.addKeys(Je), Ve;
                            });
                          var Ue = $.values ? Ve.result.map(O) : Ve.result;
                          $.values ? re.addKeys(Ue) : Me.addKeys(Ue);
                        } else if (q === "openCursor") {
                          var We = Ve, it = $.values;
                          return We && Object.create(We, {
                            key: {
                              get: function() {
                                return Me.addKey(We.primaryKey), We.key;
                              }
                            },
                            primaryKey: {
                              get: function() {
                                var Lt = We.primaryKey;
                                return Me.addKey(Lt), Lt;
                              }
                            },
                            value: {
                              get: function() {
                                return it && re.addKey(We.primaryKey), We.value;
                              }
                            }
                          });
                        }
                        return Ve;
                      });
                    }
                }
                return g[q].apply(this, arguments);
              };
            }), Z;
          } });
        }
      };
      function wu(c, f, h, p) {
        function g(_) {
          var E = c(_.name || "");
          function k(z) {
            return z != null ? _.extractKey(z) : null;
          }
          var O = function(z) {
            return _.multiEntry && x(z) ? z.forEach(function(Y) {
              return E.addKey(Y);
            }) : E.addKey(z);
          };
          (h || p).forEach(function(z, Y) {
            var Z = h && k(h[Y]), W = p && k(p[Y]);
            nt(Z, W) !== 0 && (Z != null && O(Z), W != null && O(W));
          });
        }
        f.indexes.forEach(g);
      }
      function Ho(c, f, h) {
        if (h.numFailures === 0)
          return f;
        if (f.type === "deleteRange")
          return null;
        var p = f.keys ? f.keys.length : "values" in f && f.values ? f.values.length : 1;
        if (h.numFailures === p)
          return null;
        var g = d({}, f);
        return x(g.keys) && (g.keys = g.keys.filter(function(_, E) {
          return !(E in h.failures);
        })), "values" in g && x(g.values) && (g.values = g.values.filter(function(_, E) {
          return !(E in h.failures);
        })), g;
      }
      function Qr(c, f) {
        return f.lower === void 0 ? !0 : f.lowerOpen ? nt(c, f.lower) > 0 : nt(c, f.lower) >= 0;
      }
      function Cu(c, f) {
        return f.upper === void 0 ? !0 : f.upperOpen ? nt(c, f.upper) < 0 : nt(c, f.upper) <= 0;
      }
      function yr(c, f) {
        return Qr(c, f) && Cu(c, f);
      }
      function Ms(c, f, h, p, g, _) {
        if (!h || h.length === 0)
          return c;
        var E = f.query.index, k = E.multiEntry, O = f.query.range, z = p.schema.primaryKey, Y = z.extractKey, Z = E.extractKey, W = (E.lowLevelIndex || E).extractKey, ue = h.reduce(function($, te) {
          var ee = $, fe = [];
          if (te.type === "add" || te.type === "put")
            for (var ie = new Ln(), ne = te.values.length - 1; ne >= 0; --ne) {
              var re = te.values[ne], Me = Y(re);
              if (!ie.hasKey(Me)) {
                var xe = Z(re);
                (k && x(xe) ? xe.some(function(Ue) {
                  return yr(Ue, O);
                }) : yr(xe, O)) && (ie.addKey(Me), fe.push(re));
              }
            }
          switch (te.type) {
            case "add": {
              var ge = new Ln().addKeys(f.values ? $.map(function(Ue) {
                return Y(Ue);
              }) : $);
              ee = $.concat(f.values ? fe.filter(function(Ue) {
                var We = Y(Ue);
                return ge.hasKey(We) ? !1 : (ge.addKey(We), !0);
              }) : fe.map(function(Ue) {
                return Y(Ue);
              }).filter(function(Ue) {
                return ge.hasKey(Ue) ? !1 : (ge.addKey(Ue), !0);
              }));
              break;
            }
            case "put": {
              var De = new Ln().addKeys(te.values.map(function(Ue) {
                return Y(Ue);
              }));
              ee = $.filter(
                function(Ue) {
                  return !De.hasKey(f.values ? Y(Ue) : Ue);
                }
              ).concat(
                f.values ? fe : fe.map(function(Ue) {
                  return Y(Ue);
                })
              );
              break;
            }
            case "delete":
              var dt = new Ln().addKeys(te.keys);
              ee = $.filter(function(Ue) {
                return !dt.hasKey(f.values ? Y(Ue) : Ue);
              });
              break;
            case "deleteRange":
              var Ve = te.range;
              ee = $.filter(function(Ue) {
                return !yr(Y(Ue), Ve);
              });
              break;
          }
          return ee;
        }, c);
        if (ue === c)
          return c;
        var q = function($, te) {
          return nt(W($), W(te)) || nt(Y($), Y(te));
        };
        return ue.sort(f.direction === "prev" || f.direction === "prevunique" ? function($, te) {
          return q(te, $);
        } : q), f.limit && f.limit < 1 / 0 && (ue.length > f.limit ? ue.length = f.limit : c.length === f.limit && ue.length < f.limit && (g.dirty = !0)), _ ? Object.freeze(ue) : ue;
      }
      function Ru(c, f) {
        return nt(c.lower, f.lower) === 0 && nt(c.upper, f.upper) === 0 && !!c.lowerOpen == !!f.lowerOpen && !!c.upperOpen == !!f.upperOpen;
      }
      function gr(c, f, h, p) {
        if (c === void 0)
          return f !== void 0 ? -1 : 0;
        if (f === void 0)
          return 1;
        var g = nt(c, f);
        if (g === 0) {
          if (h && p)
            return 0;
          if (h)
            return 1;
          if (p)
            return -1;
        }
        return g;
      }
      function $r(c, f, h, p) {
        if (c === void 0)
          return f !== void 0 ? 1 : 0;
        if (f === void 0)
          return -1;
        var g = nt(c, f);
        if (g === 0) {
          if (h && p)
            return 0;
          if (h)
            return -1;
          if (p)
            return 1;
        }
        return g;
      }
      function Nu(c, f) {
        return gr(c.lower, f.lower, c.lowerOpen, f.lowerOpen) <= 0 && $r(c.upper, f.upper, c.upperOpen, f.upperOpen) >= 0;
      }
      function qo(c, f, h, p) {
        var g, _ = Ka["idb://".concat(c, "/").concat(f)];
        if (!_)
          return [];
        var E = _.queries[h];
        if (!E)
          return [null, !1, _, null];
        var k = p.query ? p.query.index.name : null, O = E[k || ""];
        if (!O)
          return [null, !1, _, null];
        switch (h) {
          case "query":
            var z = (g = p.direction) !== null && g !== void 0 ? g : "next", Y = O.find(function(ue) {
              var q;
              return ue.req.limit === p.limit && ue.req.values === p.values && ((q = ue.req.direction) !== null && q !== void 0 ? q : "next") === z && Ru(ue.req.query.range, p.query.range);
            });
            if (Y)
              return [
                Y,
                !0,
                _,
                O
              ];
            var Z = O.find(function(ue) {
              var q, $ = "limit" in ue.req ? ue.req.limit : 1 / 0;
              return $ >= p.limit && ((q = ue.req.direction) !== null && q !== void 0 ? q : "next") === z && (p.values ? ue.req.values : !0) && Nu(ue.req.query.range, p.query.range);
            });
            return [Z, !1, _, O];
          case "count":
            var W = O.find(function(ue) {
              return Ru(ue.req.query.range, p.query.range);
            });
            return [W, !!W, _, O];
        }
      }
      function br(c, f, h, p) {
        c.subscribers.add(h), p.addEventListener("abort", function() {
          c.subscribers.delete(h), c.subscribers.size === 0 && Yo(c, f);
        });
      }
      function Yo(c, f) {
        setTimeout(function() {
          c.subscribers.size === 0 && de(f, c);
        }, 3e3);
      }
      var Vo = {
        stack: "dbcore",
        level: 0,
        name: "Cache",
        create: function(c) {
          var f = c.schema.name, h = d(d({}, c), { transaction: function(p, g, _) {
            var E = c.transaction(p, g, _);
            if (g === "readwrite") {
              var k = new AbortController(), O = k.signal, z = function(Y) {
                return function() {
                  if (k.abort(), g === "readwrite") {
                    for (var Z = /* @__PURE__ */ new Set(), W = 0, ue = p; W < ue.length; W++) {
                      var q = ue[W], $ = Ka["idb://".concat(f, "/").concat(q)];
                      if ($) {
                        var te = c.table(q), ee = $.optimisticOps.filter(function(it) {
                          return it.trans === E;
                        });
                        if (E._explicit && Y && E.mutatedParts)
                          for (var fe = 0, ie = Object.values($.queries.query); fe < ie.length; fe++)
                            for (var ne = ie[fe], re = 0, Me = ne.slice(); re < Me.length; re++) {
                              var xe = Me[re];
                              vr(xe.obsSet, E.mutatedParts) && (de(ne, xe), xe.subscribers.forEach(function(it) {
                                return Z.add(it);
                              }));
                            }
                        else if (ee.length > 0) {
                          $.optimisticOps = $.optimisticOps.filter(function(it) {
                            return it.trans !== E;
                          });
                          for (var ge = 0, De = Object.values($.queries.query); ge < De.length; ge++)
                            for (var ne = De[ge], dt = 0, Ve = ne.slice(); dt < Ve.length; dt++) {
                              var xe = Ve[dt];
                              if (xe.res != null && E.mutatedParts)
                                if (Y && !xe.dirty) {
                                  var Ue = Object.isFrozen(xe.res), We = Ms(xe.res, xe.req, ee, te, xe, Ue);
                                  xe.dirty ? (de(ne, xe), xe.subscribers.forEach(function(Je) {
                                    return Z.add(Je);
                                  })) : We !== xe.res && (xe.res = We, xe.promise = Te.resolve({
                                    result: We
                                  }));
                                } else
                                  xe.dirty && de(ne, xe), xe.subscribers.forEach(function(Je) {
                                    return Z.add(Je);
                                  });
                            }
                        }
                      }
                    }
                    Z.forEach(function(it) {
                      return it();
                    });
                  }
                };
              };
              E.addEventListener("abort", z(!1), {
                signal: O
              }), E.addEventListener("error", z(!1), {
                signal: O
              }), E.addEventListener("complete", z(!0), {
                signal: O
              });
            }
            return E;
          }, table: function(p) {
            var g = c.table(p), _ = g.schema.primaryKey, E = d(d({}, g), { mutate: function(k) {
              var O = Ce.trans;
              if (_.outbound || O.db._options.cache === "disabled" || O.explicit || O.idbtrans.mode !== "readwrite")
                return g.mutate(k);
              var z = Ka["idb://".concat(f, "/").concat(p)];
              if (!z)
                return g.mutate(k);
              var Y = g.mutate(k);
              return (k.type === "add" || k.type === "put") && (k.values.length >= 50 || Mu(_, k).some(function(Z) {
                return Z == null;
              })) ? Y.then(function(Z) {
                var W = d(d({}, k), { values: k.values.map(function(q, $) {
                  var te;
                  if (Z.failures[$])
                    return q;
                  var ee = !((te = _.keyPath) === null || te === void 0) && te.includes(".") ? Se(q) : d({}, q);
                  return me(ee, _.keyPath, Z.results[$]), ee;
                }) }), ue = Ho(z, W, Z);
                z.optimisticOps.push(ue), queueMicrotask(function() {
                  return k.mutatedParts && jl(k.mutatedParts);
                });
              }) : (z.optimisticOps.push(k), k.mutatedParts && jl(k.mutatedParts), Y.then(function(Z) {
                if (Z.numFailures > 0) {
                  de(z.optimisticOps, k);
                  var W = Ho(z, k, Z);
                  W && z.optimisticOps.push(W), k.mutatedParts && jl(k.mutatedParts);
                }
              }), Y.catch(function() {
                de(z.optimisticOps, k), k.mutatedParts && jl(k.mutatedParts);
              })), Y;
            }, query: function(k) {
              var O;
              if (!ku(Ce, g) || !Ou("query", k))
                return g.query(k);
              var z = ((O = Ce.trans) === null || O === void 0 ? void 0 : O.db._options.cache) === "immutable", Y = Ce, Z = Y.requery, W = Y.signal, ue = qo(f, p, "query", k), q = ue[0], $ = ue[1], te = ue[2], ee = ue[3];
              if (q && $)
                q.obsSet = k.obsSet;
              else {
                var fe = g.query(k).then(function(ie) {
                  var ne = ie.result;
                  if (q && (q.res = ne), z) {
                    for (var re = 0, Me = ne.length; re < Me; ++re)
                      Object.freeze(ne[re]);
                    Object.freeze(ne);
                  }
                  return ie;
                }).catch(function(ie) {
                  return ee && q && de(ee, q), Promise.reject(ie);
                });
                q = {
                  obsSet: k.obsSet,
                  promise: fe,
                  subscribers: /* @__PURE__ */ new Set(),
                  type: "query",
                  req: k,
                  dirty: !1
                }, ee ? ee.push(q) : (ee = [q], te || (te = Ka["idb://".concat(f, "/").concat(p)] = {
                  queries: {
                    query: {},
                    count: {}
                  },
                  objs: /* @__PURE__ */ new Map(),
                  optimisticOps: [],
                  unsignaledParts: {}
                }), te.queries.query[k.query.index.name || ""] = ee);
              }
              return br(q, ee, Z, W), q.promise.then(function(ie) {
                var ne = Ms(ie.result, k, te?.optimisticOps, g, q, z);
                return {
                  result: z ? ne : Se(ne)
                };
              });
            } });
            return E;
          } });
          return h;
        }
      };
      function Ul(c, f) {
        return new Proxy(c, {
          get: function(h, p, g) {
            return p === "db" ? f : Reflect.get(h, p, g);
          }
        });
      }
      var Oi = (function() {
        function c(f, h) {
          var p = this;
          this._middlewares = {}, this.verno = 0;
          var g = c.dependencies;
          this._options = h = d({
            addons: c.addons,
            autoOpen: !0,
            indexedDB: g.indexedDB,
            IDBKeyRange: g.IDBKeyRange,
            cache: "cloned",
            maxConnections: Ml
          }, h), this._deps = {
            indexedDB: h.indexedDB,
            IDBKeyRange: h.IDBKeyRange
          };
          var _ = h.addons;
          this._dbSchema = {}, this._versions = [], this._storeNames = [], this._allTables = {}, this.idbdb = null, this._novip = this;
          var E = {
            dbOpenError: null,
            isBeingOpened: !1,
            onReadyBeingFired: null,
            openComplete: !1,
            dbReadyResolve: ft,
            dbReadyPromise: null,
            cancelOpen: ft,
            openCanceller: null,
            autoSchema: !0,
            PR1398_maxLoop: 3,
            autoOpen: h.autoOpen
          };
          E.dbReadyPromise = new Te(function(O) {
            E.dbReadyResolve = O;
          }), E.openCanceller = new Te(function(O, z) {
            E.cancelOpen = z;
          }), this._state = E, this.name = f, this.on = On(this, "populate", "blocked", "versionchange", "close", {
            ready: [Gn, ft]
          }), this.once = function(O, z) {
            var Y = function() {
              for (var Z = [], W = 0; W < arguments.length; W++)
                Z[W] = arguments[W];
              p.on(O).unsubscribe(Y), z.apply(p, Z);
            };
            return p.on(O, Y);
          }, this.on.ready.subscribe = qe(this.on.ready.subscribe, function(O) {
            return function(z, Y) {
              c.vip(function() {
                var Z = p._state;
                if (Z.openComplete)
                  Z.dbOpenError || Te.resolve().then(z), Y && O(z);
                else if (Z.onReadyBeingFired)
                  Z.onReadyBeingFired.push(z), Y && O(z);
                else {
                  O(z);
                  var W = p;
                  Y || O(function ue() {
                    W.on.ready.unsubscribe(z), W.on.ready.unsubscribe(ue);
                  });
                }
              });
            };
          }), this.Collection = Kr(this), this.Table = ds(this), this.Transaction = jt(this), this.Version = Of(this), this.WhereClause = $e(this), this.on("versionchange", function(O) {
            O.newVersion > 0 ? console.warn("Another connection wants to upgrade database '".concat(p.name, "'. Closing db now to resume the upgrade.")) : console.warn("Another connection wants to delete database '".concat(p.name, "'. Closing db now to resume the delete request.")), p.close({ disableAutoOpen: !1 });
          }), this.on("blocked", function(O) {
            !O.newVersion || O.newVersion < O.oldVersion ? console.warn("Dexie.delete('".concat(p.name, "') was blocked")) : console.warn("Upgrade '".concat(p.name, "' blocked by other connection holding version ").concat(O.oldVersion / 10));
          }), this._maxKey = mr(h.IDBKeyRange), this._createTransaction = function(O, z, Y, Z) {
            return new p.Transaction(O, z, Y, p._options.chromeTransactionDurability, Z);
          }, this._fireOnBlocked = function(O) {
            p.on("blocked").fire(O), Dl.toArray().filter(function(z) {
              return z.name === p.name && z !== p && !z._state.vcFired;
            }).map(function(z) {
              return z.on("versionchange").fire(O);
            });
          }, this.use(Uo), this.use(Vo), this.use(Lo), this.use(Nf), this.use(ma);
          var k = new Proxy(this, {
            get: function(O, z, Y) {
              if (z === "_vip")
                return !0;
              if (z === "table")
                return function(W) {
                  return Ul(p.table(W), k);
                };
              var Z = Reflect.get(O, z, Y);
              return Z instanceof ki ? Ul(Z, k) : z === "tables" ? Z.map(function(W) {
                return Ul(W, k);
              }) : z === "_createTransaction" ? function() {
                var W = Z.apply(this, arguments);
                return Ul(W, k);
              } : Z;
            }
          });
          this.vip = k, _.forEach(function(O) {
            return O(p);
          });
        }
        return c.prototype.version = function(f) {
          if (isNaN(f) || f < 0.1)
            throw new ve.Type("Given version is not a positive number");
          if (f = Math.round(f * 10) / 10, this.idbdb || this._state.isBeingOpened)
            throw new ve.Schema("Cannot add version when database is open");
          this.verno = Math.max(this.verno, f);
          var h = this._versions, p = h.filter(function(g) {
            return g._cfg.version === f;
          })[0];
          return p || (p = new this.Version(f), h.push(p), h.sort(_f), p.stores({}), this._state.autoSchema = !1, p);
        }, c.prototype._whenReady = function(f) {
          var h = this;
          return this.idbdb && (this._state.openComplete || Ce.letThrough || this._vip) ? f() : new Te(function(p, g) {
            if (h._state.openComplete)
              return g(new ve.DatabaseClosed(h._state.dbOpenError));
            if (!h._state.isBeingOpened) {
              if (!h._state.autoOpen) {
                g(new ve.DatabaseClosed());
                return;
              }
              h.open().catch(ft);
            }
            h._state.dbReadyPromise.then(p, g);
          }).then(f);
        }, c.prototype.use = function(f) {
          var h = f.stack, p = f.create, g = f.level, _ = f.name;
          _ && this.unuse({ stack: h, name: _ });
          var E = this._middlewares[h] || (this._middlewares[h] = []);
          return E.push({
            stack: h,
            create: p,
            level: g ?? 10,
            name: _
          }), E.sort(function(k, O) {
            return k.level - O.level;
          }), this;
        }, c.prototype.unuse = function(f) {
          var h = f.stack, p = f.name, g = f.create;
          return h && this._middlewares[h] && (this._middlewares[h] = this._middlewares[h].filter(function(_) {
            return g ? _.create !== g : p ? _.name !== p : !1;
          })), this;
        }, c.prototype.open = function() {
          var f = this;
          return _n(
            bn,
            function() {
              return Tu(f);
            }
          );
        }, c.prototype._close = function() {
          this.on.close.fire(new CustomEvent("close"));
          var f = this._state;
          if (Dl.remove(this), this.idbdb) {
            try {
              this.idbdb.close();
            } catch {
            }
            this.idbdb = null;
          }
          f.isBeingOpened || (f.dbReadyPromise = new Te(function(h) {
            f.dbReadyResolve = h;
          }), f.openCanceller = new Te(function(h, p) {
            f.cancelOpen = p;
          }));
        }, c.prototype.close = function(f) {
          var h = f === void 0 ? { disableAutoOpen: !0 } : f, p = h.disableAutoOpen, g = this._state;
          p ? (g.isBeingOpened && g.cancelOpen(new ve.DatabaseClosed()), this._close(), g.autoOpen = !1, g.dbOpenError = new ve.DatabaseClosed()) : (this._close(), g.autoOpen = this._options.autoOpen || g.isBeingOpened, g.openComplete = !1, g.dbOpenError = null);
        }, c.prototype.delete = function(f) {
          var h = this;
          f === void 0 && (f = { disableAutoOpen: !0 });
          var p = arguments.length > 0 && typeof arguments[0] != "object", g = this._state;
          return new Te(function(_, E) {
            var k = function() {
              h.close(f);
              var O = h._deps.indexedDB.deleteDatabase(h.name);
              O.onsuccess = at(function() {
                zl(h._deps, h.name), _();
              }), O.onerror = Be(E), O.onblocked = h._fireOnBlocked;
            };
            if (p)
              throw new ve.InvalidArgument("Invalid closeOptions argument to db.delete()");
            g.isBeingOpened ? g.dbReadyPromise.then(k) : k();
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
            return b(this._allTables).map(function(h) {
              return f._allTables[h];
            });
          },
          enumerable: !1,
          configurable: !0
        }), c.prototype.transaction = function() {
          var f = Bo.apply(this, arguments);
          return this._transaction.apply(this, f);
        }, c.prototype._transaction = function(f, h, p) {
          var g = this, _ = Ce.trans;
          (!_ || _.db !== this || f.indexOf("!") !== -1) && (_ = null);
          var E = f.indexOf("?") !== -1;
          f = f.replace("!", "").replace("?", "");
          var k, O;
          try {
            if (O = h.map(function(Y) {
              var Z = Y instanceof g.Table ? Y.name : Y;
              if (typeof Z != "string")
                throw new TypeError("Invalid table argument to Dexie.transaction(). Only Table or String are allowed");
              return Z;
            }), f == "r" || f === Lr)
              k = Lr;
            else if (f == "rw" || f == St)
              k = St;
            else
              throw new ve.InvalidArgument("Invalid transaction mode: " + f);
            if (_) {
              if (_.mode === Lr && k === St)
                if (E)
                  _ = null;
                else
                  throw new ve.SubTransaction("Cannot enter a sub-transaction with READWRITE mode when parent transaction is READONLY");
              _ && O.forEach(function(Y) {
                if (_ && _.storeNames.indexOf(Y) === -1)
                  if (E)
                    _ = null;
                  else
                    throw new ve.SubTransaction("Table " + Y + " not included in parent transaction.");
              }), E && _ && !_.active && (_ = null);
            }
          } catch (Y) {
            return _ ? _._promise(null, function(Z, W) {
              W(Y);
            }) : ht(Y);
          }
          var z = Au.bind(null, this, k, O, _, p);
          return _ ? _._promise(k, z, "lock") : Ce.trans ? _n(Ce.transless, function() {
            return g._whenReady(z);
          }) : this._whenReady(z);
        }, c.prototype.table = function(f) {
          if (!C(this._allTables, f))
            throw new ve.InvalidTable("Table ".concat(f, " does not exist"));
          return this._allTables[f];
        }, c;
      })(), Df = typeof Symbol < "u" && "observable" in Symbol ? Symbol.observable : "@@observable", zf = (function() {
        function c(f) {
          this._subscribe = f;
        }
        return c.prototype.subscribe = function(f, h, p) {
          return this._subscribe(!f || typeof f == "function" ? { next: f, error: h, complete: p } : f);
        }, c.prototype[Df] = function() {
          return this;
        }, c;
      })(), Ll;
      try {
        Ll = {
          indexedDB: y.indexedDB || y.mozIndexedDB || y.webkitIndexedDB || y.msIndexedDB,
          IDBKeyRange: y.IDBKeyRange || y.webkitIDBKeyRange
        };
      } catch {
        Ll = { indexedDB: null, IDBKeyRange: null };
      }
      function Du(c) {
        var f = !1, h, p = new zf(function(g) {
          var _ = mt(c);
          function E(ee) {
            var fe = ai();
            try {
              _ && qi();
              var ie = Ta(c, ee);
              return _ && (ie = ie.finally(ii)), ie;
            } finally {
              fe && ia();
            }
          }
          var k = !1, O, z = {}, Y = {}, Z = {
            get closed() {
              return k;
            },
            unsubscribe: function() {
              k || (k = !0, O && O.abort(), W && pn.storagemutated.unsubscribe($));
            }
          };
          g.start && g.start(Z);
          var W = !1, ue = function() {
            return Aa(te);
          };
          function q() {
            return vr(Y, z);
          }
          var $ = function(ee) {
            Il(z, ee), q() && ue();
          }, te = function() {
            if (!(k || !Ll.indexedDB)) {
              z = {};
              var ee = {};
              O && O.abort(), O = new AbortController();
              var fe = {
                subscr: ee,
                signal: O.signal,
                requery: ue,
                querier: c,
                trans: null
              }, ie = E(fe);
              W || (pn.storagemutated.subscribe($), W = !0), Promise.resolve(ie).then(function(ne) {
                f = !0, h = ne, !(k || fe.signal.aborted) && (q() ? ue() : (Y = ee, q() ? ue() : (z = {}, Aa(function() {
                  return !k && g.next && g.next(ne);
                }))));
              }, function(ne) {
                k || fe.signal.aborted || (f = !1, ["DatabaseClosedError", "AbortError"].includes(ne?.name) || k || Aa(function() {
                  k || g.error && g.error(ne);
                }));
              });
            }
          };
          return setTimeout(ue, 0), Z;
        });
        return p.hasValue = function() {
          return f;
        }, p.getValue = function() {
          return h;
        }, p;
      }
      var wi = Oi;
      D(wi, d(d({}, Ut), {
        delete: function(c) {
          var f = new wi(c, { addons: [] });
          return f.delete();
        },
        exists: function(c) {
          return new wi(c, { addons: [] }).open().then(function(f) {
            return f.close(), !0;
          }).catch("NoSuchDatabaseError", function() {
            return !1;
          });
        },
        getDatabaseNames: function(c) {
          try {
            return Cf(wi.dependencies).then(c);
          } catch {
            return ht(new ve.MissingAPI());
          }
        },
        defineClass: function() {
          function c(f) {
            M(this, f);
          }
          return c;
        },
        ignoreTransaction: function(c) {
          return Ce.trans ? _n(Ce.transless || bn, c) : c();
        },
        vip: _u,
        async: function(c) {
          return function() {
            try {
              var f = Ts(c.apply(this, arguments));
              return !f || typeof f.then != "function" ? Te.resolve(f) : f;
            } catch (h) {
              return ht(h);
            }
          };
        },
        spawn: function(c, f, h) {
          try {
            var p = Ts(c.apply(h, f || []));
            return !p || typeof p.then != "function" ? Te.resolve(p) : p;
          } catch (g) {
            return ht(g);
          }
        },
        currentTransaction: {
          get: function() {
            return Ce.trans || null;
          }
        },
        waitFor: function(c, f) {
          var h = Te.resolve(typeof c == "function" ? wi.ignoreTransaction(c) : c).timeout(f || 6e4);
          return Ce.trans ? Ce.trans.waitFor(h) : h;
        },
        Promise: Te,
        debug: {
          get: function() {
            return Mn;
          },
          set: function(c) {
            Ua(c);
          }
        },
        derive: ce,
        extend: M,
        props: D,
        override: qe,
        Events: On,
        on: pn,
        liveQuery: Du,
        extendObservabilitySet: Il,
        getByKeyPath: Ge,
        setByKeyPath: me,
        delByKeyPath: Qe,
        shallowClone: ct,
        deepClone: Se,
        getObjectDiff: Eu,
        cmp: nt,
        asap: Ae,
        minKey: da,
        addons: [],
        connections: {
          get: Dl.toArray
        },
        errnames: en,
        dependencies: Ll,
        cache: Ka,
        semVer: El,
        version: El.split(".").map(function(c) {
          return parseInt(c);
        }).reduce(function(c, f, h) {
          return c + f / Math.pow(10, h * 2);
        })
      })), wi.maxKey = mr(wi.dependencies.IDBKeyRange), typeof dispatchEvent < "u" && typeof addEventListener < "u" && (pn(Bn, function(c) {
        if (!Gi) {
          var f;
          f = new CustomEvent(Un, {
            detail: c
          }), Gi = !0, dispatchEvent(f), Gi = !1;
        }
      }), addEventListener(Un, function(c) {
        var f = c.detail;
        Gi || pa(f);
      }));
      function pa(c) {
        var f = Gi;
        try {
          Gi = !0, pn.storagemutated.fire(c), Ss(c, !0);
        } finally {
          Gi = f;
        }
      }
      var Gi = !1, Yn, ks = function() {
      };
      typeof BroadcastChannel < "u" && (ks = function() {
        Yn = new BroadcastChannel(Un), Yn.onmessage = function(c) {
          return c.data && pa(c.data);
        };
      }, ks(), typeof Yn.unref == "function" && Yn.unref(), pn(Bn, function(c) {
        Gi || Yn.postMessage(c);
      })), typeof addEventListener < "u" && (addEventListener("pagehide", function(c) {
        if (!Oi.disableBfCache && c.persisted) {
          Mn && console.debug("Dexie: handling persisted pagehide"), Yn?.close();
          for (var f = 0, h = Dl.toArray(); f < h.length; f++) {
            var p = h[f];
            p.close({ disableAutoOpen: !1 });
          }
        }
      }), addEventListener("pageshow", function(c) {
        !Oi.disableBfCache && c.persisted && (Mn && console.debug("Dexie: handling persisted pageshow"), ks(), pa({ all: new Ln(-1 / 0, [[]]) }));
      }));
      function Ci(c) {
        return new Sn({ add: c });
      }
      function Os(c) {
        return new Sn({ remove: c });
      }
      function wa(c, f) {
        return new Sn({ replacePrefix: [c, f] });
      }
      Te.rejectionMapper = Tt, Ua(Mn);
      var Pr = /* @__PURE__ */ Object.freeze({
        __proto__: null,
        DEFAULT_MAX_CONNECTIONS: Ml,
        Dexie: Oi,
        Entity: $n,
        PropModification: Sn,
        RangeSet: Ln,
        add: Ci,
        cmp: nt,
        default: Oi,
        liveQuery: Du,
        mergeRanges: ci,
        rangesOverlap: Io,
        remove: Os,
        replacePrefix: wa
      });
      return d(Oi, Pr, { default: Oi }), Oi;
    }));
  })(Jc)), Jc.exports;
}
var ES = AS();
const om = /* @__PURE__ */ Rg(ES), kg = /* @__PURE__ */ Symbol.for("Dexie"), vf = globalThis[kg] || (globalThis[kg] = om);
if (om.semVer !== vf.semVer)
  throw new Error(\`Two different versions of Dexie loaded in the same app: \${om.semVer} and \${vf.semVer}\`);
const {
  liveQuery: US,
  mergeRanges: LS,
  rangesOverlap: HS,
  RangeSet: qS,
  cmp: YS,
  Entity: VS,
  PropModification: KS,
  replacePrefix: GS,
  add: XS,
  remove: ZS,
  DexieYProvider: QS
} = vf;
class MS extends vf {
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
new MS();
const Og = "canopy_studio_prefs_v1", Wc = {
  leftPanelWidth: 320,
  timelineHeight: 260,
  collapsedPanels: [],
  timelineZoom: 0.12,
  // px per ms (120px = 1 second)
  trackHeights: {},
  guidesVisible: !0,
  gridVisible: !1
};
class kS {
  load() {
    try {
      const i = localStorage.getItem(Og);
      if (!i) return { ...Wc };
      const l = JSON.parse(i);
      return {
        ...Wc,
        ...l
      };
    } catch {
      return { ...Wc };
    }
  }
  save(i) {
    try {
      localStorage.setItem(Og, JSON.stringify(i));
    } catch {
    }
  }
}
const wg = new kS(), OS = xS((r, i) => ({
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
  autoKeyframe: !1,
  scaleLinked: !0,
  dimLinked: !1,
  selectedKeys: [],
  copiedKeys: [],
  preferences: typeof window < "u" ? wg.load() : { ...Wc },
  canvasPickRequest: null,
  setMode: (l) => r({ mode: l, hoverPreview: null, timelinePlaying: !1 }),
  setActiveScene: (l) => r({
    activeSceneId: l,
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
  selectObjects: (l, u = !1) => {
    const d = i().selectedObjectIds, m = u ? Array.from(/* @__PURE__ */ new Set([...d, ...l])) : l;
    r({
      selectedObjectIds: m,
      selectedActivityId: m.length > 0 ? null : i().selectedActivityId,
      selectedClipId: m.length > 0 ? null : i().selectedClipId,
      selectedActionId: null,
      selectedPropertyTrack: null,
      selectedRuleId: null,
      selectedKeys: m.length === 0 ? [] : i().selectedKeys,
      hoverPreview: null,
      leftPanel: m.length > 0 ? "properties" : i().leftPanel,
      leftPanelCollapsed: m.length > 0 ? !1 : i().leftPanelCollapsed
    });
  },
  selectActivity: (l) => r({
    selectedActivityId: l,
    selectedObjectIds: [],
    selectedClipId: null,
    selectedActionId: null,
    selectedPropertyTrack: null,
    selectedRuleId: null,
    leftPanel: l ? "properties" : i().leftPanel,
    leftPanelCollapsed: l ? !1 : i().leftPanelCollapsed
  }),
  selectClip: (l) => r(
    l ? {
      selectedClipId: l,
      selectedObjectIds: [],
      selectedActivityId: null,
      selectedActionId: null,
      selectedPropertyTrack: null,
      selectedRuleId: null,
      leftPanel: "properties",
      leftPanelCollapsed: !1
    } : { selectedClipId: null }
  ),
  selectAction: (l) => r(
    l ? {
      selectedActionId: l,
      selectedPropertyTrack: null,
      selectedRuleId: null,
      selectedClipId: null,
      selectedActivityId: null,
      leftPanel: "properties",
      leftPanelCollapsed: !1
    } : { selectedActionId: null }
  ),
  selectPropertyTrack: (l) => r(
    l ? {
      selectedPropertyTrack: l,
      selectedObjectIds: [l.ownerId],
      selectedActionId: null,
      selectedRuleId: null,
      selectedClipId: null,
      selectedActivityId: null,
      leftPanel: "properties",
      leftPanelCollapsed: !1
    } : { selectedPropertyTrack: null }
  ),
  selectRule: (l, u) => r(
    l ? {
      selectedRuleId: l,
      selectedObjectIds: u ? [u] : i().selectedObjectIds,
      selectedActionId: null,
      selectedPropertyTrack: null,
      selectedClipId: null,
      selectedActivityId: null
    } : { selectedRuleId: null }
  ),
  setInteractionState: (l) => r({ selectedInteractionState: l }),
  setActiveTool: (l) => r({ activeToolId: l }),
  setActiveShapeKind: (l) => r({ activeShapeKind: l }),
  setLeftPanel: (l) => r({ leftPanel: l, leftPanelCollapsed: !1 }),
  toggleLeftPanelCollapsed: () => r((l) => ({ leftPanelCollapsed: !l.leftPanelCollapsed })),
  setMappingExpanded: (l) => r({ mappingExpanded: l }),
  openObjectTimeline: (l) => r({ timeline: { kind: "object", objectId: l }, timelineCollapsed: !1 }),
  closeObjectTimeline: () => r({ timeline: { kind: "scene" } }),
  toggleTimelineCollapsed: () => r((l) => ({ timelineCollapsed: !l.timelineCollapsed })),
  toggleLayerExpanded: (l) => r((u) => ({
    expandedLayerIds: {
      ...u.expandedLayerIds,
      [l]: !u.expandedLayerIds[l]
    }
  })),
  setLayerExpanded: (l, u) => r((d) => ({
    expandedLayerIds: {
      ...d.expandedLayerIds,
      [l]: u
    }
  })),
  setTimelineLoop: (l) => r({ timelineLoop: l }),
  setTimelinePlaying: (l) => {
    l && mi.unlock(), r((u) => ({
      timelinePlaying: l,
      manualPoseInspection: l ? null : u.manualPoseInspection
    }));
  },
  toggleTimelinePlaying: () => r((l) => {
    const u = !l.timelinePlaying;
    return u && mi.unlock(), {
      timelinePlaying: u,
      manualPoseInspection: u ? null : l.manualPoseInspection
    };
  }),
  setTimelineSnap: (l) => r({ timelineSnap: l }),
  setShowMotionPath: (l) => r({ showMotionPath: l }),
  setMotionPathEditMode: (l) => r({ motionPathEditMode: l }),
  setPlayheadMs: (l) => r({ playheadMs: Math.max(0, Math.round(l)), manualPoseInspection: null }),
  setViewport: (l) => r((u) => ({ viewport: { ...u.viewport, ...l } })),
  setTransientTransform: (l, u) => r((d) => {
    const m = { ...d.transientTransforms };
    return u ? m[l] = u : delete m[l], { transientTransforms: m };
  }),
  clearTransientTransforms: () => r({ transientTransforms: {} }),
  setHoverPreview: (l) => r({ hoverPreview: l }),
  setManualPoseInspection: (l) => r({ manualPoseInspection: l }),
  setAutoKeyframe: (l) => r({ autoKeyframe: l }),
  setScaleLinked: (l) => r({ scaleLinked: l }),
  setDimLinked: (l) => r({ dimLinked: l }),
  setSelectedKeys: (l) => r({ selectedKeys: l }),
  toggleKeySelection: (l, u) => r((d) => {
    const m = d.selectedKeys.some(
      (y) => y.actionId === l.actionId && y.property === l.property && y.keyId === l.keyId
    );
    return u ? m ? {
      selectedKeys: d.selectedKeys.filter(
        (y) => !(y.actionId === l.actionId && y.property === l.property && y.keyId === l.keyId)
      )
    } : { selectedKeys: [...d.selectedKeys, l] } : { selectedKeys: [l] };
  }),
  setCopiedKeys: (l) => r({ copiedKeys: l }),
  updatePreferences: (l) => r((u) => {
    const d = { ...u.preferences, ...l };
    return wg.save(d), { preferences: d };
  }),
  startCanvasPick: (l) => r({ canvasPickRequest: l }),
  cancelCanvasPick: () => r({ canvasPickRequest: null })
}));
function wS(r) {
  const { ev: i } = r, l = i?.appearanceBlend;
  if (!i || !l) return /* @__PURE__ */ G.jsx(Ph, { ...r });
  const u = l.kind === "pose" ? { ...i, poseId: l.from } : { ...i, overrideAssetId: l.from };
  return /* @__PURE__ */ G.jsxs("g", { "data-transition": "crossfade", children: [
    /* @__PURE__ */ G.jsx("g", { opacity: 1 - l.progress, children: /* @__PURE__ */ G.jsx(Ph, { ...r, ev: u }) }),
    /* @__PURE__ */ G.jsx("g", { opacity: l.progress, children: /* @__PURE__ */ G.jsx(Ph, { ...r }) })
  ] });
}
function Ph({ doc: r, obj: i, ev: l, transform: u, session: d }) {
  const m = OS(
    (J) => J.manualPoseInspection?.objectId === i.id ? J.manualPoseInspection : null
  ), y = i.kind === "character" || i.kind === "artwork" || i.kind === "image" ? r.assets[l?.overrideAssetId ?? i.assetId] : void 0, b = yS(r, i, l, m), x = b ? r.poses[b] : void 0, M = i.kind === "character" || i.kind === "artwork" || i.kind === "image" ? gS(r, y, x) : void 0, R = M?.kind === "image" ? M.source.blobId : void 0, S = D_(R), { x: C, y: D } = u.position, { width: w, height: K } = u.size, ce = C + w / 2, he = D + K / 2;
  let oe = null;
  if (i.kind === "character" || i.kind === "artwork" || i.kind === "image") {
    const J = x?.registration ?? { x: 0.5, y: 1 }, we = x?.offset ?? { x: 0, y: 0 }, qe = x?.scale ?? 1, ze = C + w * J.x, Ae = D + K * J.y, _e = we.x !== 0 || we.y !== 0 || qe !== 1 ? \`translate(\${we.x} \${we.y}) translate(\${ze} \${Ae}) scale(\${qe}) translate(\${-ze} \${-Ae})\` : void 0, Ge = J.y >= 0.85 ? "xMidYMax meet" : J.y <= 0.15 ? "xMidYMin meet" : "xMidYMid meet";
    if (M?.kind === "artwork") {
      const me = M.artwork;
      oe = /* @__PURE__ */ G.jsx("g", { transform: _e, children: /* @__PURE__ */ G.jsx(
        "svg",
        {
          "aria-label": x ? \`\${i.name} · \${x.name}\` : i.name,
          x: C,
          y: D,
          width: w,
          height: K,
          viewBox: \`0 0 \${me.artboard.width} \${me.artboard.height}\`,
          preserveAspectRatio: Ge,
          children: /* @__PURE__ */ G.jsx(Zg, { artwork: me }, \`\${me.id}:\${me.revision}\`)
        },
        \`\${me.id}:\${me.revision}:\${b ?? "default"}\`
      ) });
    } else if (M?.kind === "image" && S) {
      const me = i.kind === "image" && i.fit === "stretch" ? "none" : i.kind === "image" && i.fit === "fill" ? "xMidYMid slice" : x ? Ge : "xMidYMid meet";
      oe = /* @__PURE__ */ G.jsx("g", { transform: _e, children: /* @__PURE__ */ G.jsx(
        "image",
        {
          href: S,
          x: C,
          y: D,
          width: w,
          height: K,
          preserveAspectRatio: me
        },
        M.source.blobId
      ) });
    }
  } else if (i.kind === "shape") {
    const J = i.appearance.fills[0], we = l?.overrideColor ?? (J && J.enabled && J.paint.kind === "solid" ? J.paint.color : "none"), qe = i.appearance.strokes[0], ze = l?.overrideStrokeColor ?? (qe && qe.enabled !== !1 && qe.paint.kind === "solid" ? qe.paint.color : "none"), Ae = l?.overrideStrokeWidth ?? (qe && qe.enabled !== !1 ? qe.width : 0);
    if (i.geometry.kind === "ellipse")
      oe = /* @__PURE__ */ G.jsx(
        "ellipse",
        {
          cx: ce,
          cy: he,
          rx: w / 2,
          ry: K / 2,
          fill: we,
          stroke: ze,
          strokeWidth: Ae
        }
      );
    else if (i.geometry.kind === "rectangle")
      oe = /* @__PURE__ */ G.jsx(
        "rect",
        {
          x: C,
          y: D,
          width: w,
          height: K,
          rx: l?.overrideCornerRadius ?? i.geometry.radius,
          fill: we,
          stroke: ze,
          strokeWidth: Ae
        }
      );
    else if (i.geometry.kind === "star") {
      const _e = [], Ge = i.geometry.points, me = Math.min(w, K) / 2, Qe = me * i.geometry.innerRatio;
      for (let ct = 0; ct < Ge * 2; ct++) {
        const gt = ct % 2 === 0 ? me : Qe, xt = Math.PI / Ge * ct - Math.PI / 2;
        _e.push(\`\${ce + Math.cos(xt) * gt},\${he + Math.sin(xt) * gt}\`);
      }
      oe = /* @__PURE__ */ G.jsx(
        "polygon",
        {
          points: _e.join(" "),
          fill: we,
          stroke: ze,
          strokeWidth: Ae
        }
      );
    } else if (i.geometry.kind === "polygon") {
      const _e = i.geometry.points.map((Ge) => \`\${C + Ge.x},\${D + Ge.y}\`).join(" ");
      oe = /* @__PURE__ */ G.jsx("polygon", { points: _e, fill: we, stroke: ze, strokeWidth: Ae });
    }
  } else if (i.kind === "text") {
    const J = l?.overrideColor ?? (i.appearance.fills[0]?.paint.kind === "solid" ? i.appearance.fills[0].paint.color : "#1E293B"), we = l?.overrideText ?? i.text, qe = i.style.align === "left" ? C : i.style.align === "right" ? C + w : ce, ze = i.style.align === "left" ? "start" : i.style.align === "right" ? "end" : "middle";
    if (l?.textUnits && l.textUnits.length > 0 && !l.overrideText) {
      const Ae = we.split(\`
\`), _e = i.style.fontSize * i.style.lineHeight, Ge = he - (Ae.length - 1) * _e / 2, me = i.style.fontSize * 0.56 + i.style.letterSpacing, Qe = /* @__PURE__ */ new Map();
      for (const ct of l.textUnits) {
        const gt = Qe.get(ct.lineIndex) ?? [];
        gt.push(ct), Qe.set(ct.lineIndex, gt);
      }
      oe = /* @__PURE__ */ G.jsx("g", { "aria-label": we, children: Ae.map((ct, gt) => {
        const xt = Qe.get(gt) ?? [], Ye = ct.length * me;
        let pe = i.style.align === "left" ? C : i.style.align === "right" ? C + w - Ye : ce - Ye / 2;
        const Oe = Ge + gt * _e;
        return /* @__PURE__ */ G.jsx("g", { children: xt.map((V, Se) => {
          const Ze = V.text.length * me, Bt = pe + Ze / 2;
          return pe += Ze, /* @__PURE__ */ G.jsx(
            "text",
            {
              x: Bt,
              y: Oe,
              textAnchor: "middle",
              dominantBaseline: "central",
              fontFamily: i.style.fontFamily,
              fontSize: i.style.fontSize,
              fontWeight: i.style.fontWeight,
              fontStyle: i.style.italic ? "italic" : "normal",
              textDecoration: i.style.underline ? "underline" : void 0,
              letterSpacing: i.style.letterSpacing || void 0,
              fill: J,
              opacity: V.opacity,
              transform: \`translate(\${V.offsetX} \${V.offsetY}) rotate(\${V.rotationDeg} \${Bt} \${Oe}) translate(\${Bt} \${Oe}) scale(\${V.scale}) translate(\${-Bt} \${-Oe})\`,
              children: V.text
            },
            Se
          );
        }) }, gt);
      }) });
    } else
      oe = /* @__PURE__ */ G.jsx(
        "text",
        {
          x: qe,
          y: he,
          textAnchor: ze,
          dominantBaseline: "central",
          fontFamily: i.style.fontFamily,
          fontSize: i.style.fontSize,
          fontWeight: i.style.fontWeight,
          fontStyle: i.style.italic ? "italic" : "normal",
          textDecoration: i.style.underline ? "underline" : void 0,
          letterSpacing: i.style.letterSpacing || void 0,
          fill: J,
          children: we.split(\`
\`).map((Ae, _e, Ge) => /* @__PURE__ */ G.jsx(
            "tspan",
            {
              x: qe,
              dy: _e ? i.style.fontSize * i.style.lineHeight : -(Ge.length - 1) * i.style.fontSize * i.style.lineHeight / 2,
              children: Ae || " "
            },
            _e
          ))
        }
      );
  } else if (i.kind === "dataDisplay") {
    const J = i.appearance.fills[0]?.paint.kind === "solid" ? i.appearance.fills[0].paint.color : "#312E81", we = d ? wo(i.binding, r, d) : void 0, qe = i.binding.kind === "variable" ? r.variables[i.binding.variableId]?.initial : void 0, ze = F_(
      we?.ok ? we.value : qe,
      i.format.prefix,
      i.format.suffix
    );
    oe = /* @__PURE__ */ G.jsx(
      "text",
      {
        x: i.style.align === "right" ? C + w : i.style.align === "left" ? C : ce,
        y: he,
        textAnchor: i.style.align === "right" ? "end" : i.style.align === "left" ? "start" : "middle",
        dominantBaseline: "central",
        fontFamily: i.style.fontFamily,
        fontSize: i.style.fontSize,
        fontWeight: i.style.fontWeight,
        fontStyle: i.style.italic ? "italic" : "normal",
        textDecoration: i.style.underline ? "underline" : void 0,
        letterSpacing: i.style.letterSpacing || void 0,
        fill: J,
        children: ze
      }
    );
  }
  return oe;
}
function CS(r) {
  return r.kind === "shape" || r.kind === "text" || r.kind === "dataDisplay" ? r.appearance.effects : r.appearanceOverride?.effects ?? [];
}
function Cg(r) {
  const i = (l) => Math.max(0, Math.min(255, Math.round(l))).toString(16).padStart(2, "0").toUpperCase();
  return \`#\${i(r.r)}\${i(r.g)}\${i(r.b)}\`;
}
function RS(r, i) {
  const l = CS(r), u = i?.effectParamOverrides;
  return u ? l.map((d) => {
    const m = u[d.id];
    return !m || !("params" in d) ? d : { ...d, params: m };
  }) : l;
}
function NS(r, i, l) {
  if (!r || r.enabled === !1) return;
  const { rotationX: u, rotationY: d, rotationZ: m, depth: y } = r.params;
  if (u === 0 && d === 0 && m === 0 && y === 0)
    return;
  const b = (me) => me * Math.PI / 180, x = Math.cos(b(u)), M = Math.sin(b(u)), R = Math.cos(b(d)), S = Math.sin(b(d)), C = Math.cos(b(m)), D = Math.sin(b(m)), w = C * R, K = C * S * M - D * x, ce = D * R, he = D * S * M + C * x, oe = 1e3, J = oe / Math.max(100, oe - y), we = w * J, qe = ce * J, ze = K * J, Ae = he * J, _e = i - we * i - ze * l, Ge = l - qe * i - Ae * l;
  return \`matrix(\${we.toFixed(5)} \${qe.toFixed(5)} \${ze.toFixed(5)} \${Ae.toFixed(5)} \${_e.toFixed(3)} \${Ge.toFixed(3)})\`;
}
function Qg(r) {
  return r.some(
    (i) => i.enabled !== !1 && (i.kind === "innerShadow" || i.kind === "dropShadow" || i.kind === "layerBlur" || i.kind === "noise" || i.kind === "texture")
  );
}
const DS = ({ filterId: r, effects: i }) => {
  const l = i.filter((y) => y.enabled !== !1);
  if (!Qg(l)) return null;
  let u = 0, d = "SourceGraphic";
  const m = [];
  for (const y of l) {
    u += 1;
    const b = \`eff_\${u}\`;
    if (y.kind === "texture" && y.params.radius > 0) {
      const x = (0.04 / Math.max(0.1, y.params.size.x)).toFixed(4), M = (0.04 / Math.max(0.1, y.params.size.y)).toFixed(4), R = \`\${b}_tex\`, S = \`\${b}_disp\`;
      m.push(
        /* @__PURE__ */ G.jsx(
          "feTurbulence",
          {
            type: "turbulence",
            baseFrequency: \`\${x} \${M}\`,
            numOctaves: 2,
            seed: y.params.seed,
            result: R
          },
          \`\${b}_t\`
        ),
        /* @__PURE__ */ G.jsx(
          "feDisplacementMap",
          {
            in: d,
            in2: R,
            scale: y.params.radius * 2,
            xChannelSelector: "R",
            yChannelSelector: "G",
            result: y.params.clipToShape ? S : b
          },
          \`\${b}_d\`
        )
      ), y.params.clipToShape && m.push(
        /* @__PURE__ */ G.jsx(
          "feComposite",
          {
            in: S,
            in2: "SourceAlpha",
            operator: "in",
            result: b
          },
          \`\${b}_c\`
        )
      ), d = b;
    } else if (y.kind === "layerBlur") {
      const x = y.params.mode === "uniform" ? y.params.radius : (y.params.start + y.params.end) / 2;
      x > 0 && (m.push(
        /* @__PURE__ */ G.jsx(
          "feGaussianBlur",
          {
            in: d,
            stdDeviation: x / 2,
            result: b
          },
          b
        )
      ), d = b);
    } else if (y.kind === "noise" && y.params.density > 0) {
      const x = (0.35 / Math.max(0.1, y.params.size.x)).toFixed(4), M = (0.35 / Math.max(0.1, y.params.size.y)).toFixed(4), R = y.params.mode === "multi" ? y.params.opacity * y.params.density : y.params.monoColor.a * y.params.density, S = \`\${b}_n\`, C = \`\${b}_nc\`, D = \`\${b}_nm\`;
      if (m.push(
        /* @__PURE__ */ G.jsx(
          "feTurbulence",
          {
            type: "fractalNoise",
            baseFrequency: \`\${x} \${M}\`,
            numOctaves: 2,
            seed: y.params.seed,
            result: S
          },
          \`\${b}_t\`
        )
      ), y.params.mode === "multi")
        m.push(
          /* @__PURE__ */ G.jsx(
            "feColorMatrix",
            {
              in: S,
              type: "matrix",
              values: \`1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 \${R.toFixed(3)} 0\`,
              result: C
            },
            \`\${b}_m\`
          )
        );
      else {
        const w = y.params.monoColor, K = (w.r / 255).toFixed(3), ce = (w.g / 255).toFixed(3), he = (w.b / 255).toFixed(3);
        m.push(
          /* @__PURE__ */ G.jsx(
            "feColorMatrix",
            {
              in: S,
              type: "matrix",
              values: \`0 0 0 0 \${K}  0 0 0 0 \${ce}  0 0 0 0 \${he}  0 0 0 \${R.toFixed(3)} 0\`,
              result: C
            },
            \`\${b}_m\`
          )
        );
      }
      m.push(
        /* @__PURE__ */ G.jsx("feComposite", { in: C, in2: "SourceAlpha", operator: "in", result: D }, \`\${b}_clip\`),
        /* @__PURE__ */ G.jsxs("feMerge", { result: b, children: [
          /* @__PURE__ */ G.jsx("feMergeNode", { in: d }),
          /* @__PURE__ */ G.jsx("feMergeNode", { in: D })
        ] }, \`\${b}_merge\`)
      ), d = b;
    } else if (y.kind === "innerShadow") {
      const x = Cg(y.params.color), M = \`\${b}_off\`, R = \`\${b}_blur\`, S = \`\${b}_inv\`, C = \`\${b}_flood\`, D = \`\${b}_col\`, w = \`\${b}_clip\`;
      m.push(
        /* @__PURE__ */ G.jsx("feOffset", { in: "SourceAlpha", dx: y.params.offset.x, dy: y.params.offset.y, result: M }, \`\${b}_o\`),
        /* @__PURE__ */ G.jsx("feGaussianBlur", { in: M, stdDeviation: y.params.blur / 2, result: R }, \`\${b}_b\`),
        /* @__PURE__ */ G.jsx("feComposite", { in: "SourceAlpha", in2: R, operator: "out", result: S }, \`\${b}_i\`),
        /* @__PURE__ */ G.jsx("feFlood", { floodColor: x, floodOpacity: y.params.color.a, result: C }, \`\${b}_f\`),
        /* @__PURE__ */ G.jsx("feComposite", { in: C, in2: S, operator: "in", result: D }, \`\${b}_ci\`),
        /* @__PURE__ */ G.jsx("feComposite", { in: D, in2: "SourceAlpha", operator: "in", result: w }, \`\${b}_ca\`),
        /* @__PURE__ */ G.jsxs("feMerge", { result: b, children: [
          /* @__PURE__ */ G.jsx("feMergeNode", { in: d }),
          /* @__PURE__ */ G.jsx("feMergeNode", { in: w })
        ] }, \`\${b}_m\`)
      ), d = b;
    } else if (y.kind === "dropShadow") {
      const x = Cg(y.params.color), M = y.params.spread, R = M !== 0 ? \`\${b}_morph\` : "SourceAlpha";
      M !== 0 && m.push(
        /* @__PURE__ */ G.jsx(
          "feMorphology",
          {
            in: "SourceAlpha",
            operator: M > 0 ? "dilate" : "erode",
            radius: Math.abs(M),
            result: R
          },
          \`\${b}_sp\`
        )
      );
      const S = \`\${b}_off\`, C = \`\${b}_blur\`, D = \`\${b}_flood\`, w = \`\${b}_col\`, K = \`\${b}_mask\`;
      m.push(
        /* @__PURE__ */ G.jsx("feOffset", { in: R, dx: y.params.offset.x, dy: y.params.offset.y, result: S }, \`\${b}_o\`),
        /* @__PURE__ */ G.jsx("feGaussianBlur", { in: S, stdDeviation: y.params.blur / 2, result: C }, \`\${b}_b\`),
        /* @__PURE__ */ G.jsx("feFlood", { floodColor: x, floodOpacity: y.params.color.a, result: D }, \`\${b}_f\`),
        /* @__PURE__ */ G.jsx("feComposite", { in: D, in2: C, operator: "in", result: w }, \`\${b}_ci\`)
      );
      let ce = w;
      y.params.showBehindTransparentAreas || (m.push(
        /* @__PURE__ */ G.jsx("feComposite", { in: w, in2: "SourceAlpha", operator: "out", result: K }, \`\${b}_out\`)
      ), ce = K), m.push(
        /* @__PURE__ */ G.jsxs("feMerge", { result: b, children: [
          /* @__PURE__ */ G.jsx("feMergeNode", { in: ce }),
          /* @__PURE__ */ G.jsx("feMergeNode", { in: d })
        ] }, \`\${b}_m\`)
      ), d = b;
    }
  }
  return m.length === 0 ? null : /* @__PURE__ */ G.jsx("defs", { children: /* @__PURE__ */ G.jsx(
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
}, zS = ({ x: r, y: i, width: l, height: u, effects: d }) => {
  const m = kt.useRef(null), y = d.find(
    (x) => x.kind === "backgroundBlur" && x.enabled !== !1
  ), b = y ? y.params.mode === "uniform" ? y.params.radius : (y.params.start + y.params.end) / 2 : 0;
  return kt.useLayoutEffect(() => {
    const x = m.current;
    x && x.style.setProperty("--cs-bg-blur", \`\${Math.max(0, b)}px\`);
  }, [b]), !y || b <= 0 ? null : /* @__PURE__ */ G.jsx("foreignObject", { x: r, y: i, width: l, height: u, className: "cs-backdrop-blur-fo", children: /* @__PURE__ */ G.jsx("div", { ref: m, className: "cs-backdrop-blur" }) });
};
function IS({ activity: r, run: i, submit: l, paused: u }) {
  const d = kt.useRef(null), m = kt.useRef(null), [y, b] = kt.useState(""), x = () => {
    m.current && clearTimeout(m.current);
    const C = d.current;
    C && (d.current = null, C.onresult = null, C.onerror = null, C.onend = null, C.abort());
  };
  if (kt.useEffect(() => (u && x(), x), [u, i.attemptId]), r.config.grading === "pronunciation") return /* @__PURE__ */ G.jsx("div", { className: "cs-activity-hud", role: "status", children: "This lesson requires a pronunciation assessment provider." });
  const M = (C) => {
    x(), l({ kind: "voicePhase", phase: "failed", errorReason: C });
  }, R = (C) => {
    C.trim() && (x(), l({ kind: "voicePhase", phase: "finished", transcript: C }), l({ kind: "submit" }));
  }, S = () => {
    if (d.current) {
      x(), l({ kind: "voicePhase", phase: "ready" });
      return;
    }
    const C = window, D = C.SpeechRecognition ?? C.webkitSpeechRecognition;
    if (!D) {
      M("Speech recognition is unavailable in this browser.");
      return;
    }
    const w = new D();
    d.current = w, w.lang = r.config.language, w.interimResults = !1, w.onresult = (K) => {
      if (d.current !== w) return;
      const ce = Array.from(K.results).find((he) => he.isFinal);
      ce?.[0].transcript.trim() && R(ce[0].transcript);
    }, w.onerror = () => M("Could not recognize speech. Try again."), w.onend = () => M("No final transcript received.");
    try {
      w.start(), l({ kind: "voicePhase", phase: "listening" }), m.current = setTimeout(() => M("Listening timed out."), Math.max(1, Math.min(r.config.recordingLimitMs, r.config.recognitionTimeoutMs)));
    } catch {
      M("Microphone access is unavailable.");
    }
  };
  return /* @__PURE__ */ G.jsxs("div", { className: "cs-activity-hud", children: [
    /* @__PURE__ */ G.jsxs("button", { className: "cs-btn cs-btn--primary", disabled: u, onClick: S, children: [
      /* @__PURE__ */ G.jsx(q_, { size: 15 }),
      d.current ? "Stop listening" : "Speak answer"
    ] }),
    i.errorReason && /* @__PURE__ */ G.jsx("span", { role: "status", children: i.errorReason }),
    r.config.textFallback && /* @__PURE__ */ G.jsxs("form", { onSubmit: (C) => {
      C.preventDefault(), R(y);
    }, children: [
      /* @__PURE__ */ G.jsx("input", { "aria-label": "Typed answer", className: "cs-activity-hud__input", value: y, onChange: (C) => b(C.target.value) }),
      /* @__PURE__ */ G.jsx("button", { className: "cs-btn", disabled: u || !y.trim(), children: "Submit" })
    ] })
  ] });
}
const jS = ({
  project: r,
  mode: i,
  startSceneId: l,
  testActivityId: u,
  onlyScene: d,
  showDiagnosticsToggle: m = !1
}) => {
  const y = kt.useMemo(
    () => new M1(r, { mode: i, startSceneId: l, testActivityId: u, onlyScene: d }),
    [r, i, l, u, d]
  ), [, b] = kt.useState(0), [x, M] = kt.useState(!1), [R, S] = kt.useState(null), [C, D] = kt.useState(null), [w, K] = kt.useState("#EF4444"), [ce, he] = kt.useState(!1), oe = kt.useRef(0);
  kt.useEffect(() => {
    let V = performance.now();
    const Se = (Ze) => {
      const Bt = Math.min(100, Ze - V);
      V = Ze, y.step(Bt), b((Pt) => Pt + 1), oe.current = requestAnimationFrame(Se);
    };
    return oe.current = requestAnimationFrame(Se), () => cancelAnimationFrame(oe.current);
  }, [y]);
  const J = y.session, we = r.scenes[J.sceneId], qe = kt.useMemo(() => hf(r, J.sceneId), [r, J.sceneId]), ze = y.evaluateVisuals(), Ae = r.settings.canvas.width, _e = r.settings.canvas.height, Ge = y.activeInputActivityId, me = Ge ? r.activities[Ge] : void 0, Qe = Ge ? J.activities[Ge] : void 0, ct = we?.background.kind === "asset" ? r.assets[we.background.assetId] : void 0, gt = we ? g1(r, we.id, J.sceneTimeMs) : void 0, xt = gt ? r.poses[gt] : void 0, Ye = xt?.artworkId ? r.artworks[xt.artworkId] : ct?.kind === "artwork" ? r.artworks[ct.artworkId] : ct?.kind === "character" ? r.artworks[ct.originalArtworkId] : void 0, pe = (qe?.visualItems ?? []).map((V) => r.objects[V.objectId]).filter((V) => !!V), Oe = (V) => {
    const Se = ze[V.id];
    if (!Se || !Se.visible) return null;
    const Ze = Qe?.kind === "puzzle" ? Qe.placements.find((Ut) => Ut.objectId === V.id) : void 0, Bt = Qe?.kind === "dragDrop" ? Qe.placements.find((Ut) => Ut.sourceId === V.id) : void 0, Pt = Bt && ze[Bt.targetId]?.transform, Ft = Ze ? { ...Se.transform, position: Ze.position, rotationDeg: Ze.rotationDeg } : Pt ? { ...Se.transform, position: { x: Pt.position.x + (Pt.size.width - Se.transform.size.width) / 2, y: Pt.position.y + (Pt.size.height - Se.transform.size.height) / 2 } } : Se.transform, j = me?.kind === "coloring" && me.config.regions.find((Ut) => Ut.objectId === V.id), de = j && Qe?.kind === "coloring" ? Qe.regionColors[j.id] : void 0, He = () => {
      j && me ? y.submitActivityInput(me.id, { kind: "colorRegion", regionId: j.id, color: w }) : y.tapObject(V.id);
    }, { x: Ie, y: mt } = Ft.position, { width: Fe, height: _t } = Ft.size, je = Ie + Fe / 2, tt = mt + _t / 2, En = Ft.rotationDeg + Se.offsetRotationDeg, Bi = (Ft.flipX ? -1 : 1) * (Ft.scale?.x ?? 1) * Se.squashX, ca = (Ft.flipY ? -1 : 1) * (Ft.scale?.y ?? 1) * Se.squashY, un = RS(V, Se), en = un.find(
      (Ut) => Ut.kind === "transform3d"
    ), Nt = NS(en, je, tt), ve = \`cs-player-eff-\${V.id}\`, Sa = Qg(un), Tt = \`translate(\${Se.offsetX} \${Se.offsetY}) rotate(\${En} \${je} \${tt}) translate(\${je} \${tt}) scale(\${Bi} \${ca}) translate(\${-je} \${-tt})\${Nt ? \` \${Nt}\` : ""}\`;
    return /* @__PURE__ */ G.jsxs(
      "g",
      {
        transform: Tt,
        opacity: Se.opacity,
        className: "cs-player-obj",
        role: "button",
        "aria-label": V.name,
        tabIndex: 0,
        onKeyDown: (Ut) => {
          (Ut.key === "Enter" || Ut.key === " ") && (Ut.preventDefault(), He());
        },
        onPointerDown: (Ut) => {
          if (!Ze || Ze.locked || !me) return;
          const mn = Ut.currentTarget.ownerSVGElement?.getScreenCTM();
          if (!mn) return;
          const yi = new DOMPoint(Ut.clientX, Ut.clientY).matrixTransform(mn.inverse()), Zt = Ut.currentTarget;
          Zt.setPointerCapture(Ut.pointerId);
          const gi = (na) => {
            const Wa = new DOMPoint(na.clientX, na.clientY).matrixTransform(mn.inverse());
            y.submitActivityInput(me.id, { kind: "placePuzzlePiece", objectId: V.id, position: { x: Ze.position.x + Wa.x - yi.x, y: Ze.position.y + Wa.y - yi.y }, rotationDeg: Ze.rotationDeg }), Zt.removeEventListener("pointercancel", bi);
          }, bi = () => Zt.removeEventListener("pointerup", gi);
          Zt.addEventListener("pointerup", gi, { once: !0 }), Zt.addEventListener("pointercancel", bi, { once: !0 });
        },
        onClick: He,
        children: [
          /* @__PURE__ */ G.jsx(DS, { filterId: ve, effects: un }),
          /* @__PURE__ */ G.jsx(zS, { x: Ie, y: mt, width: Fe, height: _t, effects: un }),
          /* @__PURE__ */ G.jsx("g", { filter: Sa ? \`url(#\${ve})\` : void 0, children: /* @__PURE__ */ G.jsx(wS, { doc: r, obj: V, ev: de ? { ...Se, overrideColor: de } : Se, transform: Ft, session: J }) }),
          Se.highlight && /* @__PURE__ */ G.jsx(M_, { effect: Se.highlight, transform: Ft })
        ]
      },
      V.id
    );
  };
  return z_(
    r,
    we?.id,
    J.sceneTimeMs,
    J.status === "playing"
  ), /* @__PURE__ */ G.jsxs("div", { className: "cs-player", children: [
    /* @__PURE__ */ G.jsxs("div", { className: "cs-player__bar", children: [
      /* @__PURE__ */ G.jsxs("div", { className: "cs-player__controls", children: [
        /* @__PURE__ */ G.jsxs(
          "button",
          {
            type: "button",
            className: "cs-btn cs-btn--sm cs-btn--primary",
            onClick: () => {
              J.status === "paused" ? (mi.unlock(), y.resume()) : y.pause();
            },
            children: [
              J.status === "paused" ? /* @__PURE__ */ G.jsx(G_, { size: 14 }) : /* @__PURE__ */ G.jsx(V_, { size: 14 }),
              /* @__PURE__ */ G.jsx("span", { children: J.status === "paused" ? "Resume" : "Pause" })
            ]
          }
        ),
        /* @__PURE__ */ G.jsxs("button", { type: "button", className: "cs-btn cs-btn--sm", onClick: () => y.restart(), children: [
          /* @__PURE__ */ G.jsx($y, { size: 14 }),
          /* @__PURE__ */ G.jsx("span", { children: "Restart" })
        ] }),
        /* @__PURE__ */ G.jsxs("span", { className: "cs-player__status", children: [
          we?.name ?? "Ended",
          " · ",
          J.status
        ] })
      ] }),
      /* @__PURE__ */ G.jsxs("div", { className: "cs-player__controls", children: [
        /* @__PURE__ */ G.jsxs("span", { className: "cs-player__time tabular-nums", children: [
          "Scene ",
          (J.sceneTimeMs / 1e3).toFixed(1),
          "s / ",
          ((qe?.durationMs ?? 0) / 1e3).toFixed(1),
          "s"
        ] }),
        m && /* @__PURE__ */ G.jsxs(
          "button",
          {
            type: "button",
            className: \`cs-btn cs-btn--sm \${x ? "cs-btn--primary" : ""}\`,
            onClick: () => M((V) => !V),
            children: [
              /* @__PURE__ */ G.jsx(L_, { size: 14 }),
              /* @__PURE__ */ G.jsx("span", { children: "Trace" })
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ G.jsxs("div", { className: "cs-player__stage-wrap", children: [
      /* @__PURE__ */ G.jsxs("svg", { className: "cs-player__svg", viewBox: \`0 0 \${Ae} \${_e}\`, children: [
        we?.background.kind === "solid" ? /* @__PURE__ */ G.jsx("rect", { x: 0, y: 0, width: Ae, height: _e, fill: we.background.color }) : Ye ? /* @__PURE__ */ G.jsx("svg", { x: 0, y: 0, width: Ae, height: _e, viewBox: \`0 0 \${Ye.artboard.width} \${Ye.artboard.height}\`, preserveAspectRatio: "xMidYMid slice", children: /* @__PURE__ */ G.jsx(Zg, { artwork: Ye }, \`\${Ye.id}:\${Ye.revision}\`) }, \`\${Ye.id}:\${Ye.revision}\`) : /* @__PURE__ */ G.jsx("rect", { x: 0, y: 0, width: Ae, height: _e, fill: "#F8FAFC" }),
        pe.map((V) => Oe(V)),
        /* @__PURE__ */ G.jsx(E_, { states: ze, width: Ae, height: _e, included: pe.map((V) => V.id) }),
        me?.kind === "drawingTracing" && Qe?.kind === "drawingTracing" && r.objects[me.config.regionObjectId] && /* @__PURE__ */ G.jsx(
          k_,
          {
            activity: me,
            run: Qe,
            region: r.objects[me.config.regionObjectId],
            submit: (V) => y.submitActivityInput(me.id, { kind: "addStroke", stroke: V })
          },
          Qe.attemptId
        )
      ] }),
      me && Qe && Qe.status !== "completed" && /* @__PURE__ */ G.jsxs("div", { className: "cs-player__activity-overlay", children: [
        me.feedbackBarrier === "manualContinue" && Qe.status === "feedback" && /* @__PURE__ */ G.jsx(
          "button",
          {
            className: "cs-btn cs-btn--primary",
            disabled: J.feedbackTimeMs < (y.pendingBarrier?.requiredActionEndMs ?? 0),
            onClick: () => y.continueAfterFeedback(),
            children: "Continue"
          }
        ),
        me.kind === "multipleChoice" && Qe.kind === "multipleChoice" && /* @__PURE__ */ G.jsx("div", { className: "cs-activity-hud", children: Qe.optionOrder.map((V) => {
          const Se = me.config.options.find((Ze) => Ze.id === V);
          return Se && /* @__PURE__ */ G.jsx(
            "button",
            {
              className: "cs-btn",
              "aria-pressed": Qe.selectedOptionIds.includes(V),
              onClick: () => y.submitActivityInput(me.id, { kind: "selectOption", optionId: V }),
              children: r.objects[Se.objectId]?.name
            },
            V
          );
        }) }),
        Qe.kind === "counting" && /* @__PURE__ */ G.jsxs("output", { className: "cs-activity-hud", children: [
          "Count ",
          Qe.count
        ] }),
        me.kind === "puzzle" && Qe.kind === "puzzle" && me.config.allowRotation && /* @__PURE__ */ G.jsx("div", { className: "cs-activity-hud", children: Qe.placements.map((V) => /* @__PURE__ */ G.jsxs(
          "button",
          {
            className: "cs-btn",
            disabled: V.locked,
            onClick: () => y.submitActivityInput(me.id, { ...V, kind: "placePuzzlePiece", rotationDeg: (V.rotationDeg + 15) % 360 }),
            children: [
              "Rotate ",
              r.objects[V.objectId]?.name
            ]
          },
          V.objectId
        )) }),
        me.submission.mode === "manual" && !["fillBlanks", "voiceAnswer", "arrangeOrder"].includes(me.kind) && /* @__PURE__ */ G.jsx("button", { className: "cs-btn cs-btn--primary", onClick: () => y.submitActivityInput(me.id, { kind: "submit" }), children: "Check answer" }),
        me.kind === "fillBlanks" && Qe.kind === "fillBlanks" && /* @__PURE__ */ G.jsxs("div", { className: "cs-activity-hud", children: [
          me.config.blanks.map((V) => /* @__PURE__ */ G.jsx(
            "input",
            {
              type: "text",
              className: "cs-activity-hud__input",
              placeholder: V.placeholder || "Type answer…",
              value: Qe.responses[V.id] ?? "",
              onCompositionStart: () => he(!0),
              onCompositionEnd: (Se) => {
                he(!1), y.submitActivityInput(me.id, {
                  kind: "setBlank",
                  blankId: V.id,
                  value: Se.target.value
                });
              },
              onChange: (Se) => y.submitActivityInput(me.id, {
                kind: "setBlank",
                blankId: V.id,
                value: Se.target.value
              }),
              onKeyDown: (Se) => {
                Se.key === "Enter" && !ce && y.submitActivityInput(me.id, { kind: "submit" });
              }
            },
            V.id
          )),
          /* @__PURE__ */ G.jsx(
            "button",
            {
              type: "button",
              className: "cs-btn cs-btn--primary",
              onClick: () => y.submitActivityInput(me.id, { kind: "submit" }),
              children: "Check Answer"
            }
          )
        ] }),
        me.kind === "arrangeOrder" && Qe.kind === "arrangeOrder" && /* @__PURE__ */ G.jsxs("div", { className: "cs-activity-hud", children: [
          Qe.currentOrder.map((V, Se) => /* @__PURE__ */ G.jsxs(
            "button",
            {
              type: "button",
              className: "cs-btn",
              onClick: () => y.submitActivityInput(me.id, {
                kind: "reorderItem",
                fromIndex: Se,
                toIndex: (Se + 1) % Qe.currentOrder.length
              }),
              children: [
                r.objects[V]?.name ?? V,
                " ↻"
              ]
            },
            V
          )),
          /* @__PURE__ */ G.jsx(
            "button",
            {
              type: "button",
              className: "cs-btn cs-btn--primary",
              onClick: () => y.submitActivityInput(me.id, { kind: "submit" }),
              children: "Submit Order"
            }
          )
        ] }),
        me.kind === "dragDrop" && Qe.kind === "dragDrop" && /* @__PURE__ */ G.jsxs("div", { className: "cs-activity-hud", children: [
          me.config.draggableIds.map((V) => /* @__PURE__ */ G.jsxs(
            "button",
            {
              type: "button",
              className: \`cs-btn \${C === V ? "cs-btn--primary" : ""}\`,
              onClick: () => D(V),
              children: [
                "Pick: ",
                r.objects[V]?.name ?? V
              ]
            },
            V
          )),
          C && me.config.targets.map((V) => /* @__PURE__ */ G.jsxs(
            "button",
            {
              type: "button",
              className: "cs-btn",
              onClick: () => {
                y.submitActivityInput(me.id, {
                  kind: "placeDraggable",
                  draggableId: C,
                  targetId: V.objectId
                }), D(null);
              },
              children: [
                "Drop on ",
                r.objects[V.objectId]?.name ?? V.objectId
              ]
            },
            V.objectId
          ))
        ] }),
        me.kind === "matchPairs" && Qe.kind === "matchPairs" && /* @__PURE__ */ G.jsxs("div", { className: "cs-activity-hud", children: [
          me.config.sourceIds.map((V) => /* @__PURE__ */ G.jsx(
            "button",
            {
              type: "button",
              className: \`cs-btn \${R === V ? "cs-btn--primary" : ""}\`,
              onClick: () => S(V),
              children: r.objects[V]?.name ?? V
            },
            V
          )),
          R && me.config.targetIds.map((V) => /* @__PURE__ */ G.jsxs(
            "button",
            {
              type: "button",
              className: "cs-btn",
              onClick: () => {
                y.submitActivityInput(me.id, {
                  kind: "connectPair",
                  sourceId: R,
                  targetId: V
                }), S(null);
              },
              children: [
                "→ ",
                r.objects[V]?.name ?? V
              ]
            },
            V
          ))
        ] }),
        me.kind === "coloring" && Qe.kind === "coloring" && /* @__PURE__ */ G.jsxs("div", { className: "cs-activity-hud", children: [
          me.config.palette.map((V) => /* @__PURE__ */ G.jsx(
            "button",
            {
              type: "button",
              className: \`cs-btn \${w === V ? "cs-btn--primary" : ""}\`,
              onClick: () => K(V),
              children: V
            },
            V
          )),
          me.config.regions.map((V) => /* @__PURE__ */ G.jsxs(
            "button",
            {
              type: "button",
              className: "cs-btn",
              onClick: () => y.submitActivityInput(me.id, {
                kind: "colorRegion",
                regionId: V.id,
                color: w
              }),
              children: [
                "Fill ",
                V.id
              ]
            },
            V.id
          ))
        ] }),
        me.kind === "voiceAnswer" && Qe.kind === "voiceAnswer" && /* @__PURE__ */ G.jsx(
          IS,
          {
            activity: me,
            run: Qe,
            paused: J.status === "paused",
            submit: (V) => y.submitActivityInput(me.id, V)
          },
          Qe.attemptId
        ),
        me.kind === "interactiveStory" && /* @__PURE__ */ G.jsx("div", { className: "cs-activity-hud", children: qg(me, r, J, J.sceneId).map((V) => /* @__PURE__ */ G.jsx(
          "button",
          {
            type: "button",
            className: "cs-btn cs-btn--primary",
            onClick: () => y.submitActivityInput(me.id, {
              kind: "chooseStory",
              choiceId: V.id
            }),
            children: r.objects[V.objectId]?.name ?? V.id
          },
          V.id
        )) })
      ] }),
      J.status === "ended" && /* @__PURE__ */ G.jsxs("div", { className: "cs-player__ended", children: [
        /* @__PURE__ */ G.jsx("h3", { children: "Lesson Complete" }),
        /* @__PURE__ */ G.jsxs("button", { type: "button", className: "cs-btn cs-btn--primary", onClick: () => y.restart(), children: [
          /* @__PURE__ */ G.jsx($y, { size: 15 }),
          /* @__PURE__ */ G.jsx("span", { children: "Play Again" })
        ] })
      ] })
    ] }),
    x && /* @__PURE__ */ G.jsx("div", { className: "cs-player__debug", children: /* @__PURE__ */ G.jsxs("div", { className: "cs-player__debug-cols", children: [
      /* @__PURE__ */ G.jsxs("div", { children: [
        /* @__PURE__ */ G.jsx("strong", { children: "Variables:" }),
        " ",
        Object.entries(J.variables).map(([V, Se]) => \`\${r.variables[V]?.name ?? V}=\${String(Se)}\`).join(", ") || "none"
      ] }),
      /* @__PURE__ */ G.jsxs("div", { children: [
        /* @__PURE__ */ G.jsxs("strong", { children: [
          "Events (",
          y.debugTrace.length,
          "):"
        ] }),
        " ",
        y.debugTrace.slice(-5).map((V) => V.summary).join(" → ")
      ] })
    ] }) })
  ] });
};
async function BS() {
  const r = Gb.createRoot(document.getElementById("root"));
  try {
    const i = await fetch("./lesson.json");
    if (!i.ok) throw new Error("Could not load lesson.json.");
    const l = A_(await i.json());
    if (!l.ok || !l.document) throw new Error("The lesson is invalid.");
    const u = l.document;
    document.title = u.name, document.documentElement.lang = u.settings.language, r.render(/* @__PURE__ */ G.jsx(jS, { project: u, mode: "player" }));
  } catch (i) {
    r.render(/* @__PURE__ */ G.jsx("p", { role: "alert", children: i instanceof Error ? i.message : "Could not open lesson." }));
  }
}
BS();
`,e=`.cs-backdrop-blur-fo{pointer-events:none;overflow:hidden}.cs-backdrop-blur{inline-size:100%;block-size:100%;backdrop-filter:blur(var(--cs-bg-blur, 0px));-webkit-backdrop-filter:blur(var(--cs-bg-blur, 0px))}.cs-player{display:flex;flex-direction:column;inline-size:100%;block-size:100%;background:var(--cs-bg-workspace)}.cs-player__bar{display:flex;align-items:center;justify-content:space-between;padding:var(--cs-space-2) var(--cs-space-4);background:var(--cs-bg-panel);border-block-end:1px solid var(--cs-border)}.cs-player__controls{display:flex;align-items:center;gap:var(--cs-space-2)}.cs-player__status{font-size:var(--cs-text-control);color:var(--cs-text-secondary)}.cs-player__time{font-size:var(--cs-text-control);color:var(--cs-accent-strong)}.cs-player__stage-wrap{flex:1;position:relative;display:flex;align-items:center;justify-content:center;padding:var(--cs-space-4);background:var(--cs-bg-canvas);overflow:hidden}.cs-player__svg{max-inline-size:100%;max-block-size:100%;aspect-ratio:16/9;border:1px solid var(--cs-border-strong);border-radius:var(--cs-radius-md);box-shadow:0 12px 36px #00000080}.cs-player__activity-overlay{position:absolute;inset-block-end:var(--cs-space-5);inset-inline:0;display:flex;justify-content:center;pointer-events:none}.cs-player__ended{position:absolute;padding:var(--cs-space-5);background:var(--cs-bg-panel);border:1px solid var(--cs-border-strong);border-radius:var(--cs-radius-lg);box-shadow:var(--cs-shadow-dialog);display:flex;flex-direction:column;align-items:center;gap:var(--cs-space-3)}.cs-player__ended h3{margin:0}.cs-player__debug{padding:var(--cs-space-2) var(--cs-space-4);background:var(--cs-bg-elevated);border-block-start:1px solid var(--cs-border);font-size:var(--cs-text-meta);color:var(--cs-text-secondary)}.cs-player__debug-cols{display:flex;flex-direction:column;gap:4px}.cs-player-obj{cursor:pointer}.cs-activity-hud{pointer-events:auto;display:flex;flex-wrap:wrap;align-items:center;gap:var(--cs-space-2);padding:var(--cs-space-2) var(--cs-space-3);background:var(--cs-bg-panel);border:1px solid var(--cs-accent);border-radius:var(--cs-radius-lg);box-shadow:var(--cs-shadow-popover)}.cs-activity-hud__input{block-size:36px;padding-inline:var(--cs-space-3);background:var(--cs-bg-input);border:1px solid var(--cs-border);border-radius:var(--cs-radius-md);color:var(--cs-text);font-size:15px}.cs-player__drawing-area,.cs-player-obj{touch-action:none}.cs-player__drawing-area{cursor:crosshair}.cs-activity-hud button[aria-pressed=true]{outline:2px solid var(--cs-accent)}:root{--cs-bg-workspace: #181818;--cs-bg-canvas: #181818;--cs-bg-panel: #222222;--cs-bg-elevated: #262626;--cs-bg-input: #303030;--cs-bg-hover: #383838;--cs-bg-selected: #3A3A3A;--cs-bg-item-hover: #303030;--cs-bg-item-selected: #383838;--cs-border: #383838;--cs-border-strong: #4A4A4A;--cs-accent: #8CB4DC;--cs-accent-hover: #9EC2E6;--cs-accent-strong: #A8C8EA;--cs-on-accent: #181818;--cs-primary-btn-bg: #E8E8E8;--cs-primary-btn-hover: #F5F5F5;--cs-primary-btn-text: #181818;--cs-text: #E8E8E8;--cs-text-secondary: #969696;--cs-text-muted: #707070;--cs-focus: #8CB4DC;--cs-success: #56B89D;--cs-warning: #E5B65D;--cs-danger: #E57373;--cs-info: #8CB4DC;--cs-clip-visual: #3A3A3A;--cs-clip-interactive: #4A4030;--cs-clip-audio: #2E4641;--cs-clip-label: #E8E8E8;--cs-playhead: #8CB4DC;--cs-canvas-dot: rgba(255, 255, 255, .08);--cs-backdrop: rgba(16, 16, 16, .72);color-scheme:dark}:root{--cs-space-1: 4px;--cs-space-2: 8px;--cs-space-3: 12px;--cs-space-4: 16px;--cs-space-5: 24px;--cs-space-6: 32px;--cs-radius-sm: 4px;--cs-radius-md: 6px;--cs-radius-lg: 8px;--cs-shadow-popover: 0 8px 24px rgba(0, 0, 0, .45);--cs-shadow-dialog: 0 16px 40px rgba(0, 0, 0, .55);--cs-transition-fast: .12s cubic-bezier(.2, 0, 0, 1);--cs-transition-panel: .18s cubic-bezier(.2, 0, 0, 1)}:root{--cs-font-sans: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans Tamil", "Kohinoor Tamil", system-ui, sans-serif;--cs-font-mono: ui-monospace, "SFMono-Regular", Menlo, Monaco, Consolas, monospace;--cs-text-project-title: 15px;--cs-text-panel-heading: 14px;--cs-text-section-heading: 13px;--cs-text-label: 13px;--cs-text-control: 12px;--cs-text-meta: 11px;--cs-text-dialog-title: 18px}:root{--cs-topbar-height: 52px;--cs-rail-width: 52px;--cs-design-rail-width: 48px;--cs-toolbar-height: 40px;--cs-panel-width: 320px;--cs-panel-min-width: 280px;--cs-panel-max-width: 420px;--cs-timeline-height: 260px;--cs-track-height: 36px;--cs-control-height: 32px;--cs-control-height-sm: 28px;--cs-control-height-lg: 36px}*,*:before,*:after{box-sizing:border-box}html,body,#root{margin:0;padding:0;inline-size:100%;block-size:100%;background-color:var(--cs-bg-workspace);color:var(--cs-text);font-family:var(--cs-font-sans);font-size:var(--cs-text-label);line-height:1.4;-webkit-font-smoothing:antialiased;overflow:hidden}button,input,select,textarea{font-family:inherit;color:inherit}button{cursor:pointer}.tabular-nums{font-variant-numeric:tabular-nums}@media(prefers-reduced-motion:reduce){:root{--cs-transition-fast: 0ms;--cs-transition-panel: 0ms}}:focus-visible{outline:2px solid var(--cs-focus);outline-offset:2px}.cs-bottom-area:focus,.cs-bottom-area:focus-visible,.cs-timeline:focus,.cs-timeline:focus-visible,.cs-left-panel:focus,.cs-left-panel:focus-visible,.cs-panel-content:focus,.cs-panel-content:focus-visible,.property-panel:focus,.property-panel:focus-visible,.cs-canvas-area:focus,.cs-canvas-area:focus-visible,.cs-canvas-stage:focus,.cs-canvas-stage:focus-visible,.cs-motion-row-header:focus,.cs-motion-row-header:focus-visible,.cs-motion-lane:focus,.cs-motion-lane:focus-visible{outline:none}.cs-sr-only{position:absolute;inline-size:1px;block-size:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}.cs-btn{display:inline-flex;align-items:center;justify-content:center;gap:var(--cs-space-1);block-size:var(--cs-control-height);padding-inline:var(--cs-space-3);border-radius:var(--cs-radius-md);border:1px solid var(--cs-border);background:var(--cs-bg-elevated);color:var(--cs-text);font-size:var(--cs-text-control);font-weight:500;white-space:nowrap}.cs-btn:hover:not(:disabled){background:var(--cs-bg-hover)}.cs-btn:disabled{opacity:.45;cursor:not-allowed}.cs-btn--sm{block-size:var(--cs-control-height-sm);padding-inline:var(--cs-space-2)}.cs-btn--primary{background:var(--cs-primary-btn-bg);border-color:var(--cs-primary-btn-bg);color:var(--cs-primary-btn-text);font-weight:600}.cs-btn--primary:hover:not(:disabled){background:var(--cs-primary-btn-hover);border-color:var(--cs-primary-btn-hover)}.cs-btn--danger{border-color:var(--cs-danger);color:var(--cs-danger)}.cs-tool-btn{display:inline-flex;align-items:center;justify-content:center;inline-size:28px;block-size:28px;border:1px solid transparent;border-radius:var(--cs-radius-sm);background:transparent;color:var(--cs-text-secondary)}.cs-tool-btn:hover{background:var(--cs-bg-hover);color:var(--cs-text)}.cs-tool-btn--active{background:var(--cs-bg-selected);border-color:var(--cs-border-strong);color:var(--cs-text)}.cs-tool-btn--danger:hover{color:var(--cs-danger)}.cs-route-loading{display:grid;place-items:center;min-height:48px;color:var(--cs-text-secondary)}.cs-modal-backdrop{position:fixed;inset:0;z-index:1000;display:flex;align-items:center;justify-content:center;background:var(--cs-backdrop);padding:var(--cs-space-4)}.cs-modal{display:flex;flex-direction:column;max-block-size:90vh;background:var(--cs-bg-panel);border:1px solid var(--cs-border-strong);border-radius:var(--cs-radius-lg);box-shadow:var(--cs-shadow-dialog);overflow:hidden}.cs-modal--sm{inline-size:min(420px,100%)}.cs-modal--md{inline-size:min(640px,100%)}.cs-modal--lg{inline-size:min(960px,100%)}.cs-modal--xl{inline-size:min(1200px,100%);block-size:min(820px,90vh)}.cs-modal__header{display:flex;align-items:center;justify-content:space-between;padding:var(--cs-space-3) var(--cs-space-4);border-block-end:1px solid var(--cs-border)}.cs-modal__title{margin:0;font-size:var(--cs-text-dialog-title);font-weight:600;color:var(--cs-text)}.cs-modal__close{display:inline-flex;align-items:center;justify-content:center;inline-size:28px;block-size:28px;border:none;border-radius:var(--cs-radius-sm);background:transparent;color:var(--cs-text-secondary)}.cs-modal__close:hover{background:var(--cs-bg-hover);color:var(--cs-text)}.cs-modal__body{flex:1;overflow:auto;padding:var(--cs-space-4)}.cs-modal__footer{display:flex;align-items:center;justify-content:flex-end;gap:var(--cs-space-2);padding:var(--cs-space-3) var(--cs-space-4);border-block-start:1px solid var(--cs-border)}
`;export{n as javascript,e as stylesheet};
